export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const assetsDir = "dist-sanitized";
    const pathname = url.pathname;