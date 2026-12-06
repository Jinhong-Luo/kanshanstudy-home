/* 进入自习室 `/room/:code`：把引导里填的信息带进自习室原型（../index.html）。
 * 参数约定（自习室侧由 js/entry-bridge.js 读取）：
 *   from=site  room=<房间码，HOME 表示自己的极光小屋>  outfit=<base|hat|scholar|traveler>
 *   nick=<昵称>  task=<今日任务，可空>
 * 以后正式版自习室换地址，只改 ROOM_APP_URL。
 */
window.SitePages = window.SitePages || {};
window.SitePages.roomGate = function ({ code }) {
  const { h, icon } = window.SiteUI;
  const C = window.SiteCopy.gate, Store = window.SiteStore;
  const ROOM_APP_URL = 'https://kanshan-study-room-361134-14-1552681161.sh.run.tcloudbase.com/';
  const o = Store.onboarding();
  const q = new URLSearchParams({ from: 'site', room: code || 'HOME', outfit: o.outfit || 'base' });
  if (o.nickname) q.set('nick', o.nickname);
  if (o.task) q.set('task', o.task);
  const url = `${ROOM_APP_URL}?${q}`;
  const go = () => location.assign(url);

  if (window.innerWidth < 900) {
    return h('main', { class: 'page-gate' }, h('div', { class: 'card gate-card' },
      h('h1', {}, C.narrow), h('p', {}, C.narrowBody),
      h('div', { class: 'dlg-actions' }, h('a', { class: 'btn btn-ghost', href: '#/' }, C.back), h('button', { class: 'btn btn-primary', onclick: go }, C.goAnyway, icon('arrow')))));
  }
  setTimeout(go, 600);
  return h('main', { class: 'page-gate' }, h('div', { class: 'gate-going' }, h('span', { class: 'lamp', 'aria-hidden': 'true' }), h('p', {}, C.going)));
};

window.SitePages.notFound = function () {
  const { h } = window.SiteUI, C = window.SiteCopy.notFound;
  return h('main', { class: 'page-gate' }, h('div', { class: 'card gate-card' }, h('h1', {}, C.title), h('a', { class: 'btn btn-primary', href: '#/' }, C.back)));
};
