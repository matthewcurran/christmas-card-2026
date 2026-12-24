const sites = {
  kana: ["/six-katakana/", "six_kana.html"],
  welcome: ["/welcome/", "ja_welcome.html"],
  christmas: ["/christmas-2026/", "christmas_card_2026.html"]
};
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const [prefix, entry] = sites[env.PROJECT];
    const path = url.pathname;
    if (path === "/") {
      url.pathname = prefix;
      return Response.redirect(url.href, 302);
    }
    for (const [base] of Object.values(sites)) {
      if (path === base.slice(0, -1)) {
        url.pathname = base;
        return Response.redirect(url.href, 308);
      }
    }
    if (!path.startsWith(prefix)) {
      return new Response("Not found", { status: 404 });
    }
    url.pathname = "/" + (path.slice(prefix.length) || entry);
    return env.ASSETS.fetch(new Request(url.href, request));
  }
};
