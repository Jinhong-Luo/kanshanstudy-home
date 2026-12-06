/* Hash 路由：#/  #/welcome  #/lobby  #/room/:code
 * 用 hash 是为了双击 index.html（file://）也能用；以后迁到正式工程换成 History 路由即可。
 */
(function () {
  const P = window.SitePages, L = window.SiteLayout;
  const routes = [
    [/^\/?$/, () => P.home(), {}],
    [/^\/welcome$/, () => P.welcome(), { header: true }],
    [/^\/lobby$/, () => P.lobby(), { header: true, footer: true }],
    [/^\/room\/([A-Za-z0-9]{4,6})$/, (m) => P.roomGate({ code: m[1].toUpperCase() }), {}],
  ];
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';   // 每次进页面都从顶部开始（首页滚动叙事依赖滚动位置）
  const app = document.getElementById('app');
  const header = L.header(), footer = L.footer();

  function render() {
    const path = (location.hash || '#/').slice(1).split('?')[0];
    let page, opt = { header: true };
    for (const [re, fn, o] of routes) { const m = path.match(re); if (m) { page = fn(m); opt = o; break; } }
    if (!page) page = P.notFound();
    document.body.dataset.page = path.split('/')[1] || 'home';
    app.replaceChildren(...[opt.header ? header : null, page, opt.footer ? footer : null].filter(Boolean));
    window.scrollTo(0, 0);
    const h1 = page.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); }
  }
  window.addEventListener('hashchange', render);
  render();
})();
