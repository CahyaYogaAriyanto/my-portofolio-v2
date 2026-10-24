// Simulator extensions can add headers to HTML responses. Avoid reusing them
// between the browser tab and its iframe during local development.
export default {
  name: 'fresh-dev-html',
  apply: 'serve',
  config: () => ({ server: { headers: { 'Cache-Control': 'no-store' } } }),
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      if (request.headers.accept?.includes('text/html')) {
        delete request.headers['if-none-match'];
        delete request.headers['if-modified-since'];
      }
      next();
    });
  },
};
