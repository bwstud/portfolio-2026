/* Button Lab: the vermilion key. "Open project" on the Work page's records is drawn by vermilion-key.css from the
   settings in vermilion-key.js; this is its bench. The key on a dark ground and on paper, each with its states held
   still; a whole set of controls for the dark finish and another for the light; saved versions
   (vermilion-key-versions.js, written by the local server); and "Use on the site", which puts a version on the
   Work page's keys. */
(() => {
  const stage = document.getElementById('stage'), VK = window.VermilionKey;
  if (!stage || !VK) return;

  const strip = document.createElement('section');
  strip.className = 'strip vk';
  strip.innerHTML = `
    <style>
      .vk { --ground: #0d0d0e; position: relative; }
      .vk__benches { display: flex; flex-wrap: wrap; gap: 20px; padding: 8px 24px 0; }
      .vk__bench { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 28px; padding: 32px 32px 24px; border-radius: 10px; background: #0d0d0e; box-shadow: 0 0 0 1px var(--line); }
      /* paper; .matte--light on the bench gives it Matte's light-finish shadows, so the key sits as it does on the site in light mode */
      .vk__bench.vk-light { background: #f2f1ec; color: #3a3b3e; }
      .vk__bench figure { display: grid; justify-items: start; gap: 12px; margin: 0; }
      .vk__bench figcaption { font-size: var(--step--1); opacity: 0.6; }
      .vk__row { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 28px 40px; padding: 28px 24px; }
      .vk__tune { display: grid; grid-template-columns: auto 160px 5em 20px; gap: 8px 12px; align-items: center; color: var(--muted); font-size: var(--step--1); }
      .vk__tune h3 { grid-column: 1 / -1; margin: 0 0 4px; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .vk__tune h4 { grid-column: 1 / -1; margin: 10px 0 0; font-size: var(--step--1); font-weight: 600; color: var(--muted); }
      .vk__tune output { color: var(--fg); font-variant-numeric: tabular-nums; }
      /* a control moved off the value it was loaded with: its name lights and a reset key appears beside it */
      .vk__reset { width: 20px; height: 20px; padding: 0; border-radius: 4px; color: var(--muted); visibility: hidden; }
      .vk__reset.is-changed { visibility: visible; }
      .vk__reset:hover { color: var(--fg); background: #222222; }
      .vk__tune label.is-changed { color: var(--accent); }
      .vk__tune input[type="number"] { width: 64px; padding: 2px 4px; text-align: right; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; color: var(--fg); font-variant-numeric: tabular-nums; }   /* type a value in place of dragging */
      .vk__tune input[type="color"] { width: 44px; height: 24px; padding: 0; border: 1px solid var(--line); border-radius: 4px; background: none; }
      .vk__saved { display: grid; gap: 10px; width: 280px; font-size: var(--step--1); color: var(--muted); }
      .vk__saved h3 { margin: 0; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .vk__saved select, .vk__saved input[type="text"] { width: 100%; min-width: 0; padding: 4px 6px; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; box-sizing: border-box; }
      .vk__line { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .vk__line input[type="text"] { flex: 1; width: auto; }
      .vk__saved .btn { font-size: var(--step--1); color: var(--fg); }
      .vk__status { min-height: 2.8em; margin: 0; }
    </style>
    <div class="strip__label">Vermilion key</div>
    <div class="strip__body"><div class="vk__benches" id="vk-benches"></div></div>
    <div class="vk__row">
      <div class="vk__tune" id="vk-dark" role="group" aria-labelledby="vk-dark-title"><h3 id="vk-dark-title">Dark mode</h3></div>
      <div class="vk__tune" id="vk-light" role="group" aria-labelledby="vk-light-title"><h3 id="vk-light-title">Light mode</h3></div>
      <div class="vk__saved">
        <h3>Saved versions</h3>
        <select id="vk-versions" aria-label="Saved vermilion key version"></select>
        <div class="vk__line">
          <button class="btn" id="vk-use" type="button">Use on the site</button>
          <button class="btn" id="vk-remove" type="button">Delete</button>
        </div>
        <div class="vk__line">
          <input id="vk-name" type="text" placeholder="Name for a new version" aria-label="Name for a new version">
          <button class="btn" id="vk-save" type="button">Save</button>
        </div>
        <p class="vk__status" id="vk-status" role="status"></p>
      </div>
    </div>`;
  stage.append(strip);
  const $ = (id) => strip.querySelector('#' + id);

  // the benches: the live key, then hover and pressed held still, on each ground
  for (const [finish, title] of [['dark', 'Dark mode'], ['light', 'Light mode']]) {
    const bench = document.createElement('div');
    bench.className = `vk__bench matte matte--${finish} vk-${finish}`;
    bench.setAttribute('role', 'group'); bench.setAttribute('aria-label', title);
    for (const [state, caption] of [['', `${title}: live`], ['is-hover', 'Hover'], ['is-press', 'Pressed']]) {
      const figure = document.createElement('figure'), key = VK.make('Open project'), cap = document.createElement('figcaption');
      if (state) { key.classList.add(state); key.tabIndex = -1; key.setAttribute('aria-hidden', 'true'); key.style.pointerEvents = 'none'; }
      cap.textContent = caption;
      figure.append(key, cap); bench.append(figure);
    }
    $('vk-benches').append(bench);
  }

  // [key, label, min, max, step]. The keys are the settings in vermilion-key.js. Every one is set twice: the dark finish
  // and the light finish each have a whole set of their own.
  const GROUPS = [
    ['Key', [
      ['face', 'Face'], ['faceHover', 'Face under the pointer'], ['facePress', 'Face pressed'],
      ['legend', 'Legend at rest, opacity', 0.4, 1, 0.01],
      ['shine', 'Top edge highlight', 0, 1, 0.005],
      ['under', 'Inner bottom shade', 0, 0.6, 0.01],
      ['lip', 'Lip height, px', 0, 6, 0.5],
      ['lipColor', 'Lip'],
      ['travel', 'Press travel, px', 0, 4, 0.5],
    ]],
    ['Hover highlight', [
      ['lineRest', 'Edge line at rest, opacity', 0, 1, 0.01],
      ['lineRestW', 'Edge line at rest, px', 0, 4, 0.5],
      ['lineLitW', 'Lit edge, px', 0, 6, 0.5],
      ['spot', 'Light spot radius, px', 10, 160, 1],
      ['halo', 'Halo, opacity', 0, 1, 0.01],
      ['haloBlur', 'Halo blur, px', 0, 24, 0.5],
      ['haloW', 'Halo width, px', 0, 10, 0.5],
      ['fadeIn', 'Light comes on, ms', 0, 600, 10],
      ['fadeOut', 'Light goes off, ms', 0, 1500, 10],
      ['c1', 'Edge light, left'], ['c2', 'Edge light, left of middle'], ['c3', 'Edge light, right of middle'], ['c4', 'Edge light, right'],
    ]],
  ];
  const KEYS = GROUPS.flatMap(([, rows]) => rows.map((r) => r[0]));
  const cfg = VK.activeConfig();                                   // one live object, { dark, light }
  const SETS = [['dark', 'Dark mode', cfg.dark], ['light', 'Light mode', cfg.light]];
  const resetKey = (title, label) => `<button class="vk__reset" type="button" title="Reset" aria-label="Reset ${title}: ${label}">↺</button>`;
  for (const [mode, title] of SETS) $(`vk-${mode}`).insertAdjacentHTML('beforeend', GROUPS.map(([group, rows]) => `<h4>${group}</h4>` + rows.map(([key, label, min, max, step]) =>
    min === undefined
      ? `<label for="vk-${mode}-${key}">${label}</label><input id="vk-${mode}-${key}" type="color"><output></output>${resetKey(title, label)}`
      : `<label for="vk-${mode}-${key}">${label}</label><input id="vk-${mode}-${key}" type="range" min="${min}" max="${max}" step="${step}"><input type="number" min="${min}" max="${max}" step="${step}" aria-label="${title}: ${label}, typed">${resetKey(title, label)}`).join('')).join(''));
  // beside each slider is a number field showing the same value (beside a colour, its hex as text)
  const readout = (input, v) => { const next = input.nextElementSibling; if (next.matches('input')) next.value = v; else next.textContent = v; };
  // what each control was loaded with: the version on the site at first, then whichever version is loaded or saved.
  // A control moved off that value shows its reset key, which puts it back.
  const snapshot = () => ({ dark: { ...cfg.dark }, light: { ...cfg.light } });   // both sets whole, as a version stores them
  let base = snapshot();
  const resetOf = (input) => input.nextElementSibling.nextElementSibling;
  function mark() { for (const [mode, , set] of SETS) for (const k of KEYS) { const input = $(`vk-${mode}-${k}`), on = set[k] !== base[mode][k]; resetOf(input).classList.toggle('is-changed', on); input.labels[0].classList.toggle('is-changed', on); } }
  const paint = () => { VK.apply(cfg); mark(); };
  function show() { for (const [mode, , set] of SETS) for (const k of KEYS) { const input = $(`vk-${mode}-${k}`); input.value = set[k]; readout(input, set[k]); } paint(); }
  for (const [mode, , set] of SETS) for (const k of KEYS) {
    const input = $(`vk-${mode}-${k}`), num = input.nextElementSibling.matches('input') ? input.nextElementSibling : null;
    input.addEventListener('input', () => { set[k] = input.type === 'color' ? input.value : Number(input.value); readout(input, input.value); paint(); });
    resetOf(input).addEventListener('click', () => { set[k] = base[mode][k]; input.value = set[k]; readout(input, set[k]); paint(); input.focus(); });
    if (!num) continue;
    // typed: a number inside the slider's range takes effect as it is typed; leaving the field (or Enter) tidies it,
    // bringing anything outside the range to its nearest end and an empty field back to the current value
    const lo = Number(input.min), hi = Number(input.max);
    num.addEventListener('input', () => { const v = num.valueAsNumber; if (Number.isFinite(v) && v >= lo && v <= hi) { set[k] = v; input.value = v; paint(); } });
    num.addEventListener('change', () => { const v = num.valueAsNumber; if (Number.isFinite(v)) set[k] = Math.min(hi, Math.max(lo, v)); input.value = set[k]; num.value = set[k]; paint(); });
  }
  show();

  // ---- saved versions: kept in vermilion-key-versions.js, written by the local server ----
  let store = JSON.parse(JSON.stringify(window.VERMILION_KEY_VERSIONS || { active: 'original', versions: [{ id: 'original', name: 'Original', savedAt: null, config: {} }] }));
  const say = (text) => { $('vk-status').textContent = text; };
  function list(selected) {
    $('vk-versions').innerHTML = store.versions.map((v) => `<option value="${v.id}">${v.name.replace(/[<&]/g, '')}${v.id === store.active ? ' · on the site' : ''}</option>`).join('');
    $('vk-versions').value = selected || store.active;
  }
  async function write(message) {
    try {
      const res = await fetch('/__lab/vermilion', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(store) });
      say(res.ok ? message : `Not saved: ${await res.text()}`);
      return res.ok;
    } catch (err) { say('Not saved: this only works on the local server (dvs).'); return false; }
  }
  $('vk-versions').addEventListener('change', () => {
    const v = store.versions.find((x) => x.id === $('vk-versions').value), sets = VK.normalize(v.config);
    Object.assign(cfg.dark, sets.dark); Object.assign(cfg.light, sets.light); base = snapshot(); show(); say(`Loaded “${v.name}”.`);
  });
  $('vk-save').addEventListener('click', async () => {
    const name = $('vk-name').value.trim() || `Version ${store.versions.length}`;
    const at = store.versions.find((v) => v.name === name && v.id !== 'original');   // the same name overwrites
    const v = at || { id: Date.now().toString(36), name };
    v.savedAt = new Date().toISOString(); v.config = snapshot();
    if (!at) store.versions.push(v);
    base = snapshot(); mark();
    list(v.id); $('vk-name').value = '';
    await write(`Saved “${name}”. Press “Use on the site” to put it on the Work page’s keys.`);
  });
  $('vk-use').addEventListener('click', async () => {
    store.active = $('vk-versions').value; list($('vk-versions').value);
    await write(`The Work page’s keys now have “${store.versions.find((v) => v.id === store.active).name}”. Open the Work page to see it.`);
  });
  $('vk-remove').addEventListener('click', async () => {
    const id = $('vk-versions').value;
    if (id === 'original') return say('That one stays.');
    if (id === store.active) return say('That version is on the site. Put another on the site first.');
    store.versions = store.versions.filter((v) => v.id !== id); list();
    await write('Deleted.');
  });
  list();
})();
