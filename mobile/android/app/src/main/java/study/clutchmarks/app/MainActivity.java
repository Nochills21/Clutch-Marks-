package study.clutchmarks.app;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;
import java.util.Locale;
import org.json.JSONObject;

/**
 * Two jobs Capacitor does not do for this app.
 *
 * 1. Document downloads. Capacitor opens any URL whose scheme or host differs
 *    from the app origin in the system browser (Bridge.launchIntent) — Stripe,
 *    Supabase signed URLs, Zoom. A bundled PDF shares the app origin, so it is
 *    handed to the WebView, which has no PDF viewer; this sends it out instead.
 *
 * 2. Google sign-in. The app cannot use GIS in the WebView, so the handshake
 *    runs in Chrome and comes back as study.clutchmarks.app://auth-callback.
 *    The scheme is registered in AndroidManifest.xml; here the URL is handed to
 *    the web app through window.__clutchmarksAuthRedirect, which exchanges the
 *    PKCE code with the verifier the WebView stored before leaving.
 *
 * The hardware back button is owned here too: the JS plugin bridge is not part
 * of this app's bundle, so App.addListener('backButton') never runs.
 *
 * `ApkUpdatePlugin` is registered here rather than installed as an npm plugin:
 * the web layer calls it as `Capacitor.Plugins.ApkUpdate` only from the update
 * card, and the app's bundle carries no Capacitor plugin packages.
 */
public class MainActivity extends BridgeActivity {

    private static final String[] DOCUMENT_EXTENSIONS = { ".pdf", ".zip", ".csv", ".xlsx", ".docx" };
    private static final String AUTH_SCHEME = "study.clutchmarks.app";
    private static final String AUTH_HOST = "auth-callback";

    private String pendingAuthUrl;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Before super.onCreate: the bridge builds its plugin registry there.
        registerPlugin(ApkUpdatePlugin.class);
        super.onCreate(savedInstanceState);

        captureAuthUrl(getIntent());

        Bridge appBridge = getBridge();
        if (appBridge == null) {
            return;
        }
        WebView webView = appBridge.getWebView();
        if (webView == null) {
            return;
        }

        webView.setWebViewClient(
            new BridgeWebViewClient(appBridge) {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    Uri url = request.getUrl();
                    if (isDocument(url)) {
                        openExternally(view, url);
                        return true;
                    }
                    return super.shouldOverrideUrlLoading(view, request);
                }

                @Override
                public void onPageFinished(WebView view, String url) {
                    super.onPageFinished(view, url);
                    // A cold start delivers the redirect intent before the web app
                    // exists; this is when its hook becomes callable.
                    flushAuthUrl();
                }
            }
        );
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureAuthUrl(intent);
        flushAuthUrl();
    }

    @Override
    public void onBackPressed() {
        Bridge appBridge = getBridge();
        WebView webView = appBridge == null ? null : appBridge.getWebView();
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        super.onBackPressed();
    }

    /** Remembers the redirect URL only when the intent really is our scheme. */
    private void captureAuthUrl(Intent intent) {
        if (intent == null) {
            return;
        }
        Uri data = intent.getData();
        if (data == null) {
            return;
        }
        if (!AUTH_SCHEME.equals(data.getScheme()) || !AUTH_HOST.equals(data.getHost())) {
            return;
        }
        pendingAuthUrl = data.toString();
    }

    private void flushAuthUrl() {
        if (pendingAuthUrl == null) {
            return;
        }
        Bridge appBridge = getBridge();
        WebView webView = appBridge == null ? null : appBridge.getWebView();
        if (webView == null || webView.getProgress() < 100) {
            // Not loaded yet: onPageFinished will call this again.
            return;
        }

        String url = pendingAuthUrl;
        pendingAuthUrl = null;
        String quoted = JSONObject.quote(url);
        String script =
            "if (typeof window.__clutchmarksAuthRedirect === 'function') {" +
            "  window.__clutchmarksAuthRedirect(" + quoted + ");" +
            "} else {" +
            "  window.__cmNativeAuthUrl = " + quoted + ";" +
            "}";
        webView.evaluateJavascript(script, null);
    }

    private static boolean isDocument(Uri url) {
        String path = url.getPath();
        if (path == null) {
            return false;
        }
        String lower = path.toLowerCase(Locale.ROOT);
        for (String extension : DOCUMENT_EXTENSIONS) {
            if (lower.endsWith(extension)) {
                return true;
            }
        }
        return false;
    }

    private static void openExternally(WebView view, Uri url) {
        try {
            view.getContext().startActivity(new Intent(Intent.ACTION_VIEW, url));
        } catch (ActivityNotFoundException ignored) {
            // No document handler installed: staying on the page is better than
            // replacing the app with an error screen.
        }
    }
}
