export const onRequest: RequestHandler = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // Serve static assets with correct MIME types
    const accept = request.headers.get("accept") || "";
    const isBrowser = accept.includes("text/html") ? true : false;

    // For SPA routes, serve index.html
    const assets = ["/index.html", "/spa-fallback.html"];
    const assetPath = assets.find(p => url.pathname === p) || url.pathname;
    const filePath = isBrowser ? assetPath : "/index.html";

    try {
      const file = await env.ASSETS.fetch(new Request(env.ASSETS.fetch(new Request(file!))));
      const response = new Response(file.body, {
        headers: file.headers
      });
      return response;
    } catch {
      // Fallback to index.html
      return new Response("Not found", { status: 404 });
    }
  }
};
