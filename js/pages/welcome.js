/* 新手引导 `/welcome`：开场旁白 → 4 步（昵称 / 装扮 / 今日任务 / 去哪里学）→ 进入自习室 */
window.SitePages = window.SitePages || {};
window.SitePages.welcome = function () {
  const { h, icon, assetSlot, toast } = window.SiteUI;
  const C = window.SiteCopy.welcome, Api = window.SiteApi, Store = window.SiteStore;
  const st = Store.onboarding();
  // 分流：从首页「一个人安静学 / 和大家一起学」进来时带 mode；从「登录」等入口进来时不带，最后一步再选
  const qMode = new URLSearchParams((location.hash.split('?')[1]) || '').get('mode');
  if (qMode === 'solo' || qMode === 'together') { if (st.mode !== qMode) { st.mode = qMode; st.roomChoice = qMode === 'together' ? 'pick' : 'solo'; } }
  const mode = st.mode || 'any';
  const save = () => Store.saveOnboarding(st);
  const root = h('main', { class: 'page-welcome' });
  const bg = h('div', { class: 'wl-bg' }, assetSlot('welcome.bg', { alt: '' }), h('div', { class: 'snow', 'aria-hidden': 'true' }));

  /* 开场：漂浮便签 + 看山旁白 */
  function intro() {
    const floats = h('div', { class: 'wl-floats', 'aria-hidden': 'true' });
    Api.getLiveFeed(5).then((list) => list.forEach((a, i) => floats.append(
      h('div', { class: `wl-float f${i}` }, window.SiteUI.avatar(a.outfit), h('span', {}, h('b', {}, a.nickname), h('small', {}, `${a.doing} · ${a.minutes ? a.minutes + ' 分钟' : '刚开始'}`))))));

    const text = h('p', { class: 'kd-text' });
    let line = 0, typing;
    const type = () => {
      const s = C.lines[line]; let i = 0;
      clearInterval(typing);
      if (Store.reducedMotion()) { text.textContent = s; return; }
      text.textContent = '';
      typing = setInterval(() => { text.textContent = s.slice(0, ++i); if (i >= s.length) clearInterval(typing); }, 45);
    };
    const advance = () => {
      if (text.textContent.length < C.lines[line].length) { clearInterval(typing); text.textContent = C.lines[line]; return; }
      if (line < C.lines.length - 1) { line++; type(); } else begin();
    };
    const dialog = h('button', { class: 'kanshan-dialog', onclick: advance, 'aria-label': C.tapHint },
      h('span', { class: 'kd-name' }, C.guideName), text, h('small', { class: 'kd-hint' }, C.tapHint));
    type();
    const begin = () => { st.step = Math.max(st.step, 0); save(); render('steps'); };

    return h('div', { class: 'wl-intro' }, floats,
      h('div', { class: 'wl-guide' }, assetSlot('kanshan.guide', { alt: '刘看山', cover: false })),
      dialog,
      h('div', { class: 'wl-ctas' },
        h('button', { class: 'btn btn-primary btn-xl', onclick: begin }, C.enter),
        h('a', { class: 'link', href: '#/lobby' }, C.hasAccount)));
  }

  /* 分步表单 */
  function steps() {
    const body = h('div', { class: 'wl-step-body' });
    const dots = h('ol', { class: 'wl-dots' });
    const back = h('button', { class: 'btn btn-ghost' }, C.back);
    const next = h('button', { class: 'btn btn-primary' });
    const err = h('p', { class: 'wl-err', role: 'alert' });

    const views = [
      () => {
        const inp = h('input', { class: 'field', id: 'nick', maxlength: '12', placeholder: C.nick.ph, value: st.nickname, autocomplete: 'nickname' });
        inp.addEventListener('input', () => { st.nickname = inp.value.trim(); save(); err.textContent = ''; validate(); });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') next.click(); });
        setTimeout(() => inp.focus(), 0);
        return [h('label', { for: 'nick', class: 'wl-q' }, C.nick.label), inp];
      },
      () => {
        const names = { base: '围巾款', hat: '毛线帽款', scholar: '学者款', traveler: '旅人款' };
        const grid = h('div', { class: 'outfits', role: 'radiogroup', 'aria-label': C.outfit.label });
        Object.entries(names).forEach(([id, n]) => {
          const b = h('button', { class: 'outfit', role: 'radio', 'aria-checked': String(st.outfit === id) }, assetSlot('outfit.' + id, { alt: n, cover: false }), h('span', {}, n));
          b.onclick = () => { st.outfit = id; save(); grid.querySelectorAll('.outfit').forEach((x) => x.setAttribute('aria-checked', String(x === b))); };
          grid.append(b);
        });
        return [h('p', { class: 'wl-q' }, C.outfit.label), grid];
      },
      () => {
        const inp = h('input', { class: 'field', id: 'task', maxlength: '40', placeholder: C.task.ph, value: st.task });
        inp.addEventListener('input', () => { st.task = inp.value.trim(); save(); });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') next.click(); });
        setTimeout(() => inp.focus(), 0);
        const skip = h('button', { class: 'link', onclick: () => { st.task = ''; save(); if (last === 2) next.click(); else go(3); } }, C.task.skip);
        return [h('label', { for: 'task', class: 'wl-q' }, C.task.label), inp, skip];
      },
      () => {
        const R = C.room;
        const keys = mode === 'together' ? ['pick', 'code', 'create'] : ['solo', 'pick', 'code'];
        if (!keys.includes(st.roomChoice)) st.roomChoice = keys[0];
        const codeIn = h('input', { class: 'field code', maxlength: '6', placeholder: R.codePh, value: st.roomCode || '', hidden: st.roomChoice !== 'code' });
        codeIn.addEventListener('input', () => { codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); st.roomCode = codeIn.value; save(); err.textContent = ''; });
        const opts = h('div', { class: 'room-opts', role: 'radiogroup' });
        keys.forEach((k) => {
          const b = h('button', { class: 'room-opt', role: 'radio', 'aria-checked': String(st.roomChoice === k) }, h('b', {}, R[k].t), h('span', {}, R[k].d));
          b.onclick = () => { st.roomChoice = k; save(); opts.querySelectorAll('.room-opt').forEach((x) => x.setAttribute('aria-checked', String(x === b))); codeIn.hidden = k !== 'code'; if (k === 'code') codeIn.focus(); };
          opts.append(b);
        });
        return [h('p', { class: 'wl-q' }, mode === 'together' ? R.labelTogether : R.label), opts, codeIn];
      },
    ];

    // 一个人学：三步，不问房间；一起学 / 未选：四步
    const last = mode === 'solo' ? 2 : 3;
    const labels = mode === 'solo' ? C.stepsSolo : C.steps;
    const validate = () => { next.disabled = st.step === 0 && !(st.nickname.length >= 2 && st.nickname.length <= 12); };
    function go(i) {
      st.step = Math.max(0, Math.min(last, i)); save();
      err.textContent = '';
      dots.replaceChildren(...labels.map((t, j) => h('li', { class: j === st.step ? 'on' : j < st.step ? 'done' : '' }, h('i'), h('span', {}, t))));
      body.replaceChildren(...views[st.step]());
      // 背景随步骤换画：写任务 → 便签留白的书桌；选房间 → 冰原上的几间小屋
      const bgId = st.step === 2 ? 'welcome.task' : st.step === 3 ? 'welcome.room' : 'welcome.bg';
      const bgImg = bg.querySelector('img'); const bgSrc = (window.SiteAssets[bgId] || {}).src;
      if (bgImg && bgSrc && !bgImg.src.endsWith(bgSrc)) { bgImg.classList.remove('swap'); void bgImg.offsetWidth; bgImg.src = bgSrc; bgImg.classList.add('swap'); }
      back.hidden = st.step === 0;
      next.textContent = st.step === last ? C.done : C.next;
      validate();
    }
    back.onclick = () => go(st.step - 1);
    next.onclick = async () => {
      if (st.step === 0 && (st.nickname.length < 2 || st.nickname.length > 12)) { err.textContent = C.nick.err; return; }
      if (st.step < last) return go(st.step + 1);
      let code = 'HOME';
      if (mode === 'solo') code = 'HOME';
      else if (st.roomChoice === 'create') {
        const r = await Api.createRoom({ name: C.room.createName(st.nickname), scale: 'small', tags: ['自由学'], visibility: 'friends' });
        toast(`房间码 ${r.code}，发给朋友就能进来`);
        code = r.code;
      } else if (st.roomChoice === 'pick') {
        const list = await Api.listRooms({ featured: true });
        code = (list.find((r) => r.occupied > 0 && r.occupied < r.capacity) || list[0]).code;
      } else if (st.roomChoice === 'code') {
        const r = await Api.findRoom(st.roomCode);
        if (!r) { err.textContent = C.room.codeErr; return; }
        code = r.code;
      }
      st.done = true; save();
      toast('欢迎你，' + st.nickname);
      location.hash = '#/room/' + code;
    };
    go(Math.min(st.step || 0, last));
    const modeTag = mode === 'any' ? null : h('p', { class: 'wl-mode' }, mode === 'solo' ? window.SiteCopy.hero.solo.t : window.SiteCopy.hero.together.t,
      h('a', { href: '#/welcome?mode=' + (mode === 'solo' ? 'together' : 'solo') }, mode === 'solo' ? '改成和大家一起' : '改成一个人学'));
    return h('div', { class: 'wl-steps card' }, modeTag, dots, body, err, h('div', { class: 'wl-nav' }, back, next));
  }

  function render(view) {
    if (view !== 'steps') { const i = bg.querySelector('img'); if (i) i.src = window.SiteAssets['welcome.bg'].src; }
    root.replaceChildren(bg, view === 'steps' ? steps() : intro());
  }
  render(st.step > 0 || st.nickname ? 'steps' : 'intro');
  return root;
};
