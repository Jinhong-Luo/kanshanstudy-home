/* 大厅 `/lobby`：搜索 / 房间码 / 建房 / 我的固定房
 * 待定：大厅和固定房是否保留。先保留功能，不放标签筛选——学什么、怎么学是房间里的功能，不在门口分类。 */
window.SitePages = window.SitePages || {};
window.SitePages.lobby = function () {
  const { h, icon, roomCard, modal, toast, skeleton } = window.SiteUI;
  const C = window.SiteCopy.lobby, Api = window.SiteApi;
  const state = { tab: 'public', keyword: '' };
  const grid = h('div', { class: 'room-grid', 'aria-live': 'polite' });
  const search = h('input', { class: 'field search', type: 'search', placeholder: C.searchPh, 'aria-label': C.searchPh });
  let t;
  search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.keyword = search.value; load(); }, 200); });

  const tabBtns = Object.entries(C.tabs).map(([k, label]) => {
    const b = h('button', { role: 'tab', class: 'tab', 'aria-selected': String(state.tab === k) }, label);
    b.onclick = () => { state.tab = k; tabBtns.forEach((x) => x.setAttribute('aria-selected', String(x === b))); load(); };
    return b;
  });


  let seq = 0;
  async function load() {
    const my = ++seq;
    grid.replaceChildren(...skeleton(6, 'sk-card'));
    const list = state.tab === 'mine'
      ? (await Api.getMyRooms()).filter((r) => !state.keyword || [r.name, r.code].join(' ').includes(state.keyword))
      : await Api.listRooms({ keyword: state.keyword });
    if (my !== seq) return;
    if (!list.length) {
      grid.replaceChildren(h('div', { class: 'empty' }, h('p', {}, state.tab === 'mine' ? C.mineEmpty : C.empty),
        h('button', { class: 'btn btn-primary', onclick: openCreate }, icon('plus'), C.create)));
      return;
    }
    grid.replaceChildren(...list.map((r) => roomCard(r)));
  }

  function openJoin() {
    const inp = h('input', { class: 'field code', maxlength: '6', placeholder: C.codePrompt, 'aria-label': C.codePrompt });
    const err = h('p', { class: 'wl-err', role: 'alert' });
    inp.addEventListener('input', () => { inp.value = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); err.textContent = ''; });
    const go = async () => {
      const r = await Api.findRoom(inp.value);
      if (!r) { err.textContent = window.SiteCopy.welcome.room.codeErr; return; }
      m.close(); location.hash = '#/room/' + r.code;
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    const m = modal(h('div', { class: 'dialog' }, h('h2', {}, C.joinCode), inp, err, h('div', { class: 'dlg-actions' }, h('button', { class: 'btn btn-primary', onclick: go }, '进入'))), { label: C.joinCode });
  }

  function openCreate() {
    const D = C.createDialog;
    const f = { name: '', scale: 'small', tags: [], visibility: 'public' };
    const name = h('input', { class: 'field', placeholder: D.namePh, maxlength: '20', 'aria-label': D.name });
    name.addEventListener('input', () => (f.name = name.value.trim()));
    const seg = (opts, key) => {
      const g = h('div', { class: 'seg', role: 'radiogroup' });
      Object.entries(opts).forEach(([k, label]) => {
        const b = h('button', { role: 'radio', 'aria-checked': String(f[key] === k) }, label);
        b.onclick = () => { f[key] = k; g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); };
        g.append(b);
      });
      return g;
    };
    const err = h('p', { class: 'wl-err', role: 'alert' });
    const submit = async () => {
      if (!f.name) { err.textContent = '给房间起个名字吧'; name.focus(); return; }
      const r = await Api.createRoom(f);
      m.close(); toast('已建好：' + r.name + '（' + r.code + '）');
      location.hash = '#/room/' + r.code;
    };
    const m = modal(h('div', { class: 'dialog' },
      h('h2', {}, D.title),
      h('label', { class: 'dlg-label' }, D.name), name,
      h('p', { class: 'dlg-label' }, D.scale), seg({ small: '4 人 · 极光小屋', medium: '12 人 · 研习社', large: '25 人 · 图书馆' }, 'scale'),
      h('p', { class: 'dlg-label' }, D.vis), seg(D.visOpts, 'visibility'),
      err,
      h('div', { class: 'dlg-actions' }, h('button', { class: 'btn btn-ghost', onclick: () => m.close() }, D.cancel), h('button', { class: 'btn btn-primary', onclick: submit }, D.submit))),
    { label: D.title });
  }

  load();
  return h('main', { class: 'page-lobby' },
    h('div', { class: 'lobby-inner' },
      h('div', { class: 'lobby-head' },
        h('h1', {}, C.title),
        h('div', { class: 'lobby-tools' },
          h('label', { class: 'search-wrap' }, icon('search'), search),
          h('button', { class: 'btn btn-ghost', onclick: openJoin }, C.joinCode),
          h('button', { class: 'btn btn-primary', onclick: openCreate }, icon('plus'), C.create))),
      h('div', { class: 'tabs', role: 'tablist' }, tabBtns),
      grid));
};
