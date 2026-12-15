/* Relief Lab: its controls, stage and saved versions (what it tunes is at the top of index.html). */
(() => {
  const $ = (id) => document.getElementById(id);
  // [key, label, min, max, step], or [key, label, 'colour'], in groups. The keys are the settings in relief.js.
  const GROUPS = [
    ['Shape', [
      ['depth', 'Depth, all of it', 0, 2.5, 0.05],
      ['land', 'Flat rim, px', 0, 10, 0.5],
      ['radius', 'Corner radius, px', 0, 24, 0.5],
    ]],
    ['Shade', [
      ['top', 'At the top', 0, 1, 0.01],
      ['floor', 'At the bottom', 0, 1, 0.01],
    ]],
    ['Upper rim’s shadow', [
      ['edge', 'How dark', 0, 1, 0.01],
      ['edgeY', 'Down, px', 0, 6, 0.5],
      ['edgeBlur', 'Softness, px', 0, 12, 0.5],
    ]],
    ['Light on the lower rim', [
      ['lip', 'How bright', 0, 1, 0.005],
      ['lipW', 'Thickness, px', 0, 3, 0.5],
    ]],
    ['Red buttons', [
      ['red', 'Shade colour', 'colour'],
      ['redTop', 'Shade at the top', 0, 1, 0.01],
      ['redFloor', 'Shade at the bottom', 0, 1, 0.01],
      ['redEdge', 'Upper rim’s shadow', 0, 1, 0.01],
      ['redLip', 'Light on the lower rim', 0, 1, 0.01],
    ]],
  ];
  const ROWS = GROUPS.flatMap(([, rows]) => rows), KEYS = ROWS.map((r) => r[0]);
  const RANGE = Object.fromEntries(ROWS.filter((r) => r[2] !== 'colour').map(([k, , min, max]) => [k, [min, max]]));
  const HEX = /^#[0-9a-f]{6}$/i;
  const copy = (c) => ({ dark: { ...c.dark }, light: { ...c.light } });
  let config = Relief.activeConfig(), base = copy(config), finish = 'dark';   // base: what the controls were last loaded with or saved as

  $('groups').innerHTML = GROUPS.map(([title, rows]) => `
    <div class="m-panel m-panel--col m-panel--flat" style="margin-bottom: 16px"><div class="m-cell group">
      <h2 class="m-legend m-legend--lg">${title}</h2>
      ${rows.map(([key, label, min, max, step]) => `
        <div class="row" id="r-${key}"><label class="m-legend m-legend--dim" for="f-${key}">${label}</label>
          <button class="row__reset" id="x-${key}" type="button" hidden aria-label="Reset ${title}: ${label.replace(/, px$/, '')}">Reset</button>
          ${min === 'colour'
            ? `<input class="row__swatch" type="color" id="f-${key}"><input class="m-input row__num" type="text" id="o-${key}" spellcheck="false" aria-label="${title}: ${label}, typed hex">`
            : `<input class="m-fader" type="range" id="f-${key}" min="${min}" max="${max}" step="${step}"><input class="m-input row__num" type="number" id="o-${key}" min="${min}" max="${max}" step="any" aria-label="${title}: ${label}, typed">`}</div>`).join('')}
    </div></div>`).join('');
  Matte.init();

  // ---- the stage ----
  const frames = [...document.querySelectorAll('.stage__view iframe')], page = $('page');
  const doc = (f) => { try { return f.contentDocument; } catch (e) { return null; } };
  const chosen = (id) => $(id).querySelector('[aria-checked="true"]');
  function push() {                                                  // the settings, on every page on the stage and on the lab's own keys
    const on = $('on').getAttribute('aria-checked') === 'true';
    const staged = on ? config : { dark: { ...config.dark, depth: 0 }, light: { ...config.light, depth: 0 } };
    Relief.apply(staged);
    for (const f of frames) { const d = doc(f); if (d && d.head && d.URL !== 'about:blank') Relief.apply(staged, d); }
  }
  function dress() {                                                 // the framed page in the finish being set: the frame only, the site's saved choice is left alone
    const d = doc(page); if (!d || d.URL === 'about:blank') return;
    if (finish === 'light') d.documentElement.dataset.theme = 'light'; else delete d.documentElement.dataset.theme;
    d.dispatchEvent(new CustomEvent('themechange'));
  }
  const zoom = () => { for (const f of frames) if (f !== page) doc(f)?.documentElement.style.setProperty('--zoom', chosen('zoom').dataset.zoom); };
  const fit = () => { const v = $('view'), k = v.clientWidth / 1440; page.style.transform = `scale(${k})`; page.style.height = v.clientHeight / k + 'px'; };
  new ResizeObserver(fit).observe($('view')); fit();
  for (const f of frames) f.addEventListener('load', () => { if (f === page) dress(); push(); zoom(); });
  $('zoom').addEventListener('change', zoom);
  $('on').addEventListener('change', push);
  const isCover = () => chosen('show').textContent === 'Cover';
  $('show').addEventListener('change', () => {
    const src = chosen('show').dataset.page;
    if (isCover() && finish === 'light') pick('finish', 'finish', 'dark');   // the cover only has a dark finish
    for (const f of frames) f.hidden = (f === page) === !src;
    $('zoom').hidden = !!src;
    if (src) { page.src = src; fit(); } else page.src = 'about:blank';       // a page put away stops running
  });
  function pick(id, name, value) { $(id).querySelector(`[data-${name}="${value}"]`).click(); }

  // ---- the controls: a control and its typed field show the same value; put() sets it from either, or from a Reset ----
  function mark(k) {
    const was = base[finish][k], off = config[finish][k] !== was;
    $('x-' + k).hidden = !off; $('x-' + k).title = off ? `Back to ${was}` : '';
    $('r-' + k).classList.toggle('is-changed', off);
  }
  function put(k, v, from) {
    config[finish][k] = v;
    if (from !== 'fader') $('f-' + k).value = v;
    if (from !== 'number') $('o-' + k).value = v;
    mark(k);
  }
  function show() { for (const k of KEYS) put(k, config[finish][k]); push(); }
  for (const k of KEYS) {
    const fader = $('f-' + k), typed = $('o-' + k), range = RANGE[k];
    if (range) {
      fader.addEventListener('input', () => { put(k, Number(fader.value), 'fader'); push(); });
      // typed: a number inside the range takes effect as it is typed; leaving the field (or Enter) tidies it, bringing
      // anything outside to its nearest end and an empty field back to the current value
      typed.addEventListener('input', () => { const v = typed.valueAsNumber; if (v >= range[0] && v <= range[1]) { put(k, v, 'number'); push(); } });
      typed.addEventListener('change', () => { const v = typed.valueAsNumber; put(k, Number.isFinite(v) ? Math.min(range[1], Math.max(range[0], v)) : config[finish][k]); push(); });
    } else {
      fader.addEventListener('input', () => { put(k, fader.value.toLowerCase(), 'fader'); push(); });
      typed.addEventListener('input', () => { const v = typed.value.trim(); if (HEX.test(v)) { put(k, v.toLowerCase(), 'number'); push(); } });
      typed.addEventListener('change', () => put(k, config[finish][k]));
    }
    $('x-' + k).addEventListener('click', () => { put(k, base[finish][k]); push(); fader.focus(); });
  }
  $('finish').addEventListener('change', () => {
    finish = chosen('finish').dataset.finish;
    if (finish === 'light' && isCover()) $('show').querySelector('[data-page=""]').click();
    show(); dress();
  });
  show();

  // ---- saved versions: kept in relief-versions.js, written by the local server. Read afresh before each write, so
  //      a version saved in another window isn't lost. ----
  const API = '/__lab/relief';
  let store = window.RELIEF_VERSIONS;
  const say = (text) => { $('status').textContent = text; };
  const read = async () => { const res = await fetch(API, { cache: 'no-store' }); if (!res.ok) throw new Error(`the server answered ${res.status}.`); return res.json(); };
  function list(selected) {
    $('versions').replaceChildren(...store.versions.map((v) => new Option(v.name + (v.id === store.active ? ' · on the site' : ''), v.id)));
    $('versions').value = selected || store.active;
  }
  async function write(change, selected, message) {
    try {
      const next = await read(); change(next);
      const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });
      if (!res.ok) throw new Error(await res.text());
      store = next; list(selected); say(message); return true;
    } catch (e) { say(`Not saved: ${e instanceof TypeError ? 'the local server has stopped. Run dvs.' : e.message}`); return false; }
  }
  const load = (c) => { config = copy(c); base = copy(c); show(); };
  $('versions').addEventListener('change', () => { const v = store.versions.find((x) => x.id === $('versions').value); load(Relief.normalize(v.config)); say(`Loaded “${v.name}”.`); });
  $('save').addEventListener('click', async () => {
    const name = $('name').value.trim() || `Version ${store.versions.length}`, saved = copy(config);
    let id = (store.versions.find((v) => v.name === name && v.id !== 'original') || {}).id || Date.now().toString(36);   // the same name overwrites
    const ok = await write((s) => {
      const v = s.versions.find((x) => x.id === id) || s.versions[s.versions.push({ id }) - 1];
      Object.assign(v, { name, savedAt: new Date().toISOString(), config: saved });
    }, id, `Saved “${name}”. Press “Use on the site” to put it on the buttons.`);
    if (ok) { $('name').value = ''; base = saved; KEYS.forEach(mark); }
  });
  $('use').addEventListener('click', () => {
    const id = $('versions').value, name = store.versions.find((v) => v.id === id).name;
    write((s) => { s.active = id; }, id, `The site’s buttons now use “${name}”.`);
  });
  $('remove').addEventListener('click', () => {
    const id = $('versions').value;
    if (id === 'original') return say('The original stays.');
    if (id === store.active) return say('That version is on the site. Put another on the site first.');
    write((s) => { s.versions = s.versions.filter((v) => v.id !== id); }, '', 'Deleted.');
  });
  $('reset').addEventListener('click', () => { config = copy(Relief.DEFAULTS); show(); say('Reset. Nothing is saved until you press Save.'); });
  read().then((s) => { store = s; list(); $('saved').hidden = false; }).catch(() => {});   // no local server: no versions, and no way to set the site's
})();
