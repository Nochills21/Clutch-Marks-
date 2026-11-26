package study.clutchmarks.app;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Downloads a published APK and hands it to Android's package installer.
 *
 * The student still confirms the install — an APK outside Play cannot replace
 * itself — but there is no browser round trip: the file never leaves the app,
 * and it is only ever offered to the installer after its SHA-256 matches the
 * one in the release manifest. A checksum that does not match deletes the
 * download and installs nothing.
 *
 * The verified file is kept in the app's cache directory with a sidecar digest,
 * because granting "install unknown apps" sends the student to Settings and
 * back; on return the same bytes install without a second 24 MB download. The
 * FileProvider declared in AndroidManifest.xml (`${applicationId}.fileprovider`,
 * paths in `res/xml/file_paths.xml`) is what lets the installer read it.
 *
 * Exposed to the web layer as `Capacitor.Plugins.ApkUpdate` — registered in
 * MainActivity rather than installed as an npm plugin, because the app's JS
 * never bundles a Capacitor plugin package.
 */
@CapacitorPlugin(name = "ApkUpdate")
public class ApkUpdatePlugin extends Plugin {

    private static final String EVENT_PROGRESS = "progress";
    private static final int CONNECT_TIMEOUT_MS = 20_000;
    private static final int READ_TIMEOUT_MS = 60_000;
    private static final long PROGRESS_STEP_BYTES = 256 * 1024;

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean busy = new AtomicBoolean(false);

    /**
     * True when Android will let this app's intent reach the installer.
     *
     * `{ openSettings?: true }` opens this app's "install unknown apps" screen
     * when the answer is false. The card asks before it starts the download:
     * otherwise the student fetches 24 MB and only then learns that Android
     * will not accept the file.
     */
    @PluginMethod
    public void canInstall(PluginCall call) {
        boolean allowed = canRequestInstalls();
        if (!allowed && Boolean.TRUE.equals(call.getBoolean("openSettings"))) {
            openUnknownSourcesSettings();
        }
        JSObject result = new JSObject();
        result.put("canInstall", allowed);
        call.resolve(result);
    }

    /**
     * `{ url, sha256, version, size? }` → downloads, verifies, installs.
     *
     * Resolves with `{ installing: true }` once the installer has been opened,
     * or `{ needsPermission: true }` when Android is still blocking installs
     * from this app (Settings has just been opened; calling again installs the
     * file already verified). Rejects with a code the card turns into copy:
     * `bad_url`, `no_checksum`, `busy`, `http_<status>`, `checksum_mismatch`,
     * `size_mismatch`, `io_error`, `install_unavailable`.
     */
    @PluginMethod
    public void downloadAndInstall(PluginCall call) {
        String url = call.getString("url");
        String sha256 = call.getString("sha256");
        String version = call.getString("version", "latest");
        Double size = call.getDouble("size");

        if (url == null || !url.startsWith("https://")) {
            call.reject("Only an https download can be installed", "bad_url");
            return;
        }
        if (sha256 == null || !sha256.matches("(?i)[a-f0-9]{64}")) {
            call.reject("The release does not publish a SHA-256, so nothing was downloaded", "no_checksum");
            return;
        }
        if (!busy.compareAndSet(false, true)) {
            call.reject("An update download is already running", "busy");
            return;
        }

        final String expected = sha256.toLowerCase(Locale.ROOT);
        final String safeVersion = version.replaceAll("[^A-Za-z0-9._-]", "_");
        final long expectedSize = size == null ? 0L : size.longValue();

        call.setKeepAlive(true);
        executor.execute(() -> {
            File apk = apkFile(safeVersion);
            try {
                if (!apk.isFile() || !expected.equals(readDigest(apk))) {
                    download(url, apk, expected, expectedSize, call);
                }
                busy.set(false);
                deliver(call, apk, expected);
            } catch (ChecksumMismatch mismatch) {
                busy.set(false);
                mismatch.file.delete();
                onUiThread(() -> call.reject(
                    "The download did not match the published checksum, so it was deleted",
                    "checksum_mismatch"
                ));
            } catch (IOException error) {
                busy.set(false);
                onUiThread(() -> call.reject(error.getMessage() == null ? "Download failed" : error.getMessage(), "io_error"));
            } catch (NoSuchAlgorithmException error) {
                busy.set(false);
                onUiThread(() -> call.reject("SHA-256 is unavailable on this device", "io_error"));
            } catch (RuntimeException error) {
                busy.set(false);
                onUiThread(() -> call.reject("Download failed: " + error.getMessage(), "io_error"));
            }
        });
    }

    /** Same-origin copy of what the card shows, for the not-native case. */
    private boolean canRequestInstalls() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            // Before 8.0 the permission is granted at install time.
            return true;
        }
        return getContext().getPackageManager().canRequestPackageInstalls();
    }

    private File apkFile(String version) {
        File dir = new File(getContext().getCacheDir(), "updates");
        //noinspection ResultOfMethodCallIgnored
        dir.mkdirs();
        return new File(dir, "clutchmarks-" + version + ".apk");
    }

    private File digestFile(File apk) {
        return new File(apk.getAbsolutePath() + ".sha256");
    }

    /**
     * Streams the APK to disk, hashing as it goes, so verification never needs a
     * second pass over 24 MB and a truncated download cannot be installed.
     */
    private void download(String url, File target, String expected, long expectedSize, PluginCall call)
        throws IOException, NoSuchAlgorithmException {
        File tmp = new File(target.getAbsolutePath() + ".part");
        HttpURLConnection connection = null;
        InputStream input = null;
        FileOutputStream output = null;
        long downloaded = 0;
        long reported = 0;
        try {
            connection = (HttpURLConnection) new URL(url).openConnection();
            // GitHub answers a release asset with a 302 to its object store.
            connection.setInstanceFollowRedirects(true);
            connection.setConnectTimeout(CONNECT_TIMEOUT_MS);
            connection.setReadTimeout(READ_TIMEOUT_MS);
            connection.setRequestProperty("User-Agent", "ClutchMarks-Android");
            connection.setRequestProperty("Accept", "application/vnd.android.package-archive");
            int status = connection.getResponseCode();
            if (status != HttpURLConnection.HTTP_OK) {
                throw new IOException("Download answered HTTP " + status);
            }
            long total = connection.getContentLengthLong();

            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            input = connection.getInputStream();
            output = new FileOutputStream(tmp);
            byte[] buffer = new byte[64 * 1024];
            int read;
            while ((read = input.read(buffer)) > 0) {
                output.write(buffer, 0, read);
                digest.update(buffer, 0, read);
                downloaded += read;
                if (downloaded - reported >= PROGRESS_STEP_BYTES) {
                    reported = downloaded;
                    emitProgress(downloaded, total);
                }
            }
            output.flush();
            output.close();
            output = null;

            String actual = hex(digest.digest());
            if (!expected.equals(actual)) {
                throw new ChecksumMismatch(tmp, actual);
            }
            if (expectedSize > 0 && downloaded != expectedSize) {
                throw new ChecksumMismatch(tmp, actual);
            }
            emitProgress(downloaded, total);

            //noinspection ResultOfMethodCallIgnored
            target.delete();
            if (!tmp.renameTo(target)) {
                throw new IOException("Could not store the download");
            }
            writeDigest(target, actual);
            pruneOld(target);
        } finally {
            if (output != null) {
                try {
                    output.close();
                } catch (IOException ignored) {
                    // Closing a stream we already failed on is not a second failure.
                }
            }
            if (input != null) {
                try {
                    input.close();
                } catch (IOException ignored) {
                    // Same.
                }
            }
            if (connection != null) {
                connection.disconnect();
            }
            if (tmp.exists() && !target.exists()) {
                //noinspection ResultOfMethodCallIgnored
                tmp.delete();
            }
        }
    }

    /** Resolves the call and either shows the installer or asks for the permission. */
    private void deliver(PluginCall call, File apk, String sha256) {
        if (!canRequestInstalls()) {
            JSObject result = new JSObject();
            result.put("needsPermission", true);
            result.put("sha256", sha256);
            onUiThread(() -> call.resolve(result));
            openUnknownSourcesSettings();
            return;
        }
        Uri uri;
        try {
            uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
        } catch (IllegalArgumentException error) {
            onUiThread(() -> call.reject("The downloaded file cannot be opened by the installer", "install_unavailable"));
            return;
        }
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        JSObject result = new JSObject();
        result.put("installing", true);
        result.put("sha256", sha256);
        onUiThread(() -> {
            call.resolve(result);
            try {
                getContext().startActivity(intent);
            } catch (RuntimeException error) {
                // No package installer (rare, but a device can lack one): the
                // card still has the browser route to fall back to.
            }
        });
    }

    private void openUnknownSourcesSettings() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return;
        }
        Intent intent = new Intent(
            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
            Uri.parse("package:" + getContext().getPackageName())
        );
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            getContext().startActivity(intent);
        } catch (RuntimeException ignored) {
            // A device without the Settings screen keeps the card's own copy.
        }
    }

    private void emitProgress(long bytes, long total) {
        JSObject event = new JSObject();
        event.put("bytes", bytes);
        event.put("total", total > 0 ? total : null);
        event.put("percent", total > 0 ? Math.min(100, Math.round(bytes * 100.0 / total)) : null);
        onUiThread(() -> notifyListeners(EVENT_PROGRESS, event));
    }

    private void onUiThread(Runnable action) {
        Context context = getContext();
        if (context instanceof android.app.Activity) {
            ((android.app.Activity) context).runOnUiThread(action);
        } else if (getActivity() != null) {
            getActivity().runOnUiThread(action);
        } else {
            action.run();
        }
    }

    private String readDigest(File apk) {
        try (FileInputStream in = new FileInputStream(digestFile(apk))) {
            byte[] buffer = new byte[128];
            int read = in.read(buffer);
            if (read <= 0) {
                return "";
            }
            return new String(buffer, 0, read, "UTF-8").trim().toLowerCase(Locale.ROOT);
        } catch (IOException missing) {
            return "";
        }
    }

    private void writeDigest(File apk, String sha256) {
        try (FileOutputStream out = new FileOutputStream(digestFile(apk))) {
            out.write(sha256.getBytes("UTF-8"));
        } catch (IOException ignored) {
            // Without the sidecar the next attempt downloads again; correctness
            // does not depend on it.
        }
    }

    /** Keeps one verified APK: cache space is not the student's to police. */
    private void pruneOld(File keep) {
        File dir = keep.getParentFile();
        File[] files = dir == null ? null : dir.listFiles();
        if (files == null) {
            return;
        }
        for (File file : files) {
            if (!file.equals(keep) && !file.equals(digestFile(keep))) {
                //noinspection ResultOfMethodCallIgnored
                file.delete();
            }
        }
    }

    private static String hex(byte[] bytes) {
        StringBuilder builder = new StringBuilder(bytes.length * 2);
        for (byte value : bytes) {
            builder.append(String.format(Locale.ROOT, "%02x", value));
        }
        return builder.toString();
    }

    private static final class ChecksumMismatch extends IOException {
        final File file;

        ChecksumMismatch(File file, String actual) {
            super("Downloaded SHA-256 " + actual + " does not match the published checksum");
            this.file = file;
        }
    }
}
