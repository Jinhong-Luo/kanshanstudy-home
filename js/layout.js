/* 顶栏与页脚 */
window.SiteLayout = (function () {
  const { h, icon } = window.SiteUI, C = window.SiteCopy, Store = window.SiteStore;

  function header() {
    const themeBtn = h('button', { class: 'icon-btn' });
    const soundBtn = h('button', { class: 'icon-btn' });
    const paint = () => {
      const night = Store.theme() === 'night';
      themeBtn.replaceChildren(icon(night ? 'sun' : 'moon'));
      themeBtn.setAttribute('aria-label', night ? C.header.toDay : C.header.toNight);
      themeBtn.title = themeBtn.getAttribute('aria-label');
      soundBtn.replaceChildren(icon(Store.sound() ? 'sound' : 'mute'));
      soundBtn.setAttribute('aria-label', Store.sound() ? C.header.soundOff : C.header.soundOn);
      soundBtn.setAttribute('aria-pressed', String(Store.sound()));
      soundBtn.title = soundBtn.getAttribute('aria-label');
    };
    themeBtn.onclick = () => Store.setTheme(Store.theme() === 'night' ? 'day' : 'night');
    soundBtn.onclick = () => Store.setSound(!Store.sound());
    Store.onChange(paint); paint();

    const bar = h('header', { class: 'site-header' },
      h('div', { class: 'sh-inner' },
        h('a', { class: 'sh-brand', href: '#/' },
          h('span', { class: 'sh-logo' }, window.SiteUI.assetSlot('brand.logo', { alt: '', cover: false })),
          h('span', { class: 'sh-text' }, h('small', {}, C.brand.kicker), h('b', {}, C.brand.name))),
        h('nav', { class: 'sh-tools' },
          h('a', { class: 'sh-link', href: '#/lobby' }, C.header.lobby),
          soundBtn, themeBtn,
          h('a', { class: 'sh-link sh-login', href: '#/welcome' }, C.header.login))));
    const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return bar;
  }

  const footer = () => h('footer', { class: 'site-footer' },
    h('div', { class: 'sf-inner' },
      h('div', { class: 'sf-brand' }, h('b', {}, C.brand.name), h('span', {}, C.hero.title.join(''))),
      h('nav', { class: 'sf-links' }, C.footer.links.map((t) => h('a', { href: '#/' }, t))),
      h('small', {}, C.footer.copy)));

  return { header, footer };
})();
