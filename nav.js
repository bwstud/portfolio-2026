const dropdowns = [...document.querySelectorAll('.dropdown')];

function setOpen(dropdown, open) {
  dropdown.classList.toggle('is-open', open);
  dropdown.querySelector('.dropdown__toggle').setAttribute('aria-expanded', open);
}

dropdowns.forEach(dropdown => {
  dropdown.querySelector('.dropdown__toggle').addEventListener('click', () => {
    const open = !dropdown.classList.contains('is-open');
    dropdowns.forEach(d => setOpen(d, d === dropdown && open));
  });
  dropdown.querySelectorAll('.dropdown__menu a').forEach(a => a.addEventListener('click', () => setOpen(dropdown, false)));
});

document.addEventListener('click', e => dropdowns.forEach(d => { if (!d.contains(e.target)) setOpen(d, false); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') dropdowns.forEach(d => setOpen(d, false)); });

/* Light/dark switch. The choice is remembered; the page starts dark. An inline script in <head>
   applies a saved choice before first paint. Pages listen for "themechange" to redraw canvases. */
const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const root = document.documentElement;
  const sync = () => themeToggle.setAttribute('aria-pressed', root.dataset.theme === 'light');
  sync();
  themeToggle.addEventListener('click', () => {
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', light ? 'light' : 'dark');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
    sync();
    document.dispatchEvent(new CustomEvent('themechange'));
  });
}

/* Phone menu. On a phone the bar keeps only Controls and the light/dark switch;
   every link moves into a Menu button whose housing unfolds into a panel under the bar. The panel is built here
   from the links already on the page, so each page's nav stays written once. Wider than 600px, the
   button and panel are hidden by CSS and the links show as before. */
(() => {
  const nav = document.querySelector('header.nav');
  const links = nav?.querySelector('.nav__links');
  if (!nav || !links) return;
  const items = [...nav.querySelectorAll('.nav__start > a.chip, .nav__links > a.chip')];   // Work too: on a phone the menu is the only way round
  if (!items.length) return;

  // the panel is the Menu key's housing: it unfolds from the key (styles.css). The places sit on a recessed plate.
  const panel = document.createElement('div');
  panel.className = 'nav__menu';
  panel.id = 'site-menu';
  const plate = document.createElement('div');
  plate.className = 'nav__plate';
  const AWAY = '<svg class="nav__menu-away" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  items.forEach((a, n) => {
    const copy = a.cloneNode(true);
    copy.classList.add('nav__menu-link');
    copy.style.setProperty('--n', n);
    if (a.target === '_blank') copy.insertAdjacentHTML('beforeend', AWAY);
    plate.append(copy);
  });
  panel.append(plate);
  nav.append(panel);
  const scrim = document.createElement('div');
  scrim.className = 'nav__scrim';
  document.body.append(scrim);   // in the body: the bar's backdrop blur would hold a fixed child to the bar

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'chip nav__menu-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'site-menu');
  toggle.innerHTML = '<svg class="chip__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path class="nav__menu-bar nav__menu-bar--1" d="M4 7h16"/><path class="nav__menu-bar nav__menu-bar--2" d="M4 12h16"/><path class="nav__menu-bar nav__menu-bar--3" d="M4 17h16"/></svg><span>Menu</span>';
  links.insertBefore(toggle, links.querySelector('.dropdown, .theme-toggle'));
  const word = toggle.querySelector('span');

  // where the key sits in the panel: the panel's clip starts at the key's outline
  const measure = () => {
    const n = nav.getBoundingClientRect(), k = toggle.getBoundingClientRect();
    panel.style.setProperty('--menu-top', (k.top - n.top - 6) + 'px');
    const p = panel.getBoundingClientRect();
    panel.style.setProperty('--kt', (k.top - p.top) + 'px');
    panel.style.setProperty('--kl', (k.left - p.left) + 'px');
    panel.style.setProperty('--kr', (p.right - k.right) + 'px');
    panel.style.setProperty('--kb', (p.bottom - k.bottom) + 'px');
  };
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set = open => {
    if (open) measure();
    nav.classList.toggle('is-menu-open', open);
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    word.textContent = open ? 'Close' : 'Menu';
    scrim.classList.toggle('is-on', open);
  };
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-menu-open');
    if (open) dropdowns.forEach(d => setOpen(d, false));
    set(open);
  });
  // a press on a place: the row pushes in and its lamp lights, then the panel folds back and the page goes
  panel.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.target || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still()) { set(false); return; }
    e.preventDefault();
    plate.querySelectorAll('[aria-current]').forEach(x => x.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'page');
    a.classList.add('is-pressed');
    setTimeout(() => { a.classList.remove('is-pressed'); set(false); location.href = a.href; }, 160);
  });
  scrim.addEventListener('click', () => set(false));
  dropdowns.forEach(d => d.querySelector('.dropdown__toggle').addEventListener('click', () => set(false)));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-menu-open')) { set(false); toggle.focus(); } });
  addEventListener('resize', () => { if (nav.classList.contains('is-menu-open')) measure(); });
  matchMedia('(min-width: 601px)').addEventListener('change', e => { if (e.matches) set(false); });
})();

// The site's grid (matte-page.css): Shift+G, or ?grid in the address, lays its twelve columns over the page column, to check
// that things sit on them. It follows the page column's padding as the window changes.
(() => {
  const home = document.querySelector('.home');
  if (!home) return;
  let overlay = null;
  const place = () => {
    const r = home.getBoundingClientRect(), c = getComputedStyle(home);
    overlay.style.left = r.left + parseFloat(c.paddingLeft) + 'px';
    overlay.style.width = r.width - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) + 'px';
  };
  const toggle = () => {
    if (overlay) { overlay.remove(); overlay = null; removeEventListener('resize', place); return; }
    overlay = document.createElement('div'); overlay.className = 'grid-overlay'; overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<span></span>'.repeat(12);
    document.body.append(overlay); place(); addEventListener('resize', place);
  };
  document.addEventListener('keydown', e => {
    if (e.key !== 'G' || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    toggle();
  });
  if (new URLSearchParams(location.search).has('grid')) toggle();
})();
