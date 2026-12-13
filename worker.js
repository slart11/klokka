export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/klokka' || url.pathname === '/klokka/') {
      url.pathname = '/klokka/index.html';
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
