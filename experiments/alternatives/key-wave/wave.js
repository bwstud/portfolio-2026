/* Button Lab: the Open project wave (key-wave.js). Its bench is the key on a dark ground and on paper, each with a
   stand-in for the project sheet that slides in from the right as the key is pressed, dimming the ground as it comes,
   as on the Work page. Press a key to run the wave. Slow motion and the stand-in are the bench's own and aren't saved.
   Saved versions are kept in key-wave-versions.js, written by the local server; "Use on the site" puts one on the
   Work page's keys. */
(() => {
  const stage = document.getElementById('stage'), KW = window.KeyWave, VK = window.VermilionKey;
  if (!stage || !KW || !VK) return;

  const strip = document.createElement('section');
  strip.className = 'strip kw';
  strip.innerHTML = `
    <style>
      .kw { --ground: #0d0d0e; position: relative; }
      .kw__benches { display: flex; flex-wrap: wrap; gap: 20px; padding: 8px 24px 0; }
      /* a bench: the key where it sits on a record, and the sheet's stand-in off to the right */
      .kw__bench { position: relative; width: 520px; height: 150px; overflow: hidden; border-radius: 10px; background: #0d0d0e; box-shadow: 0 0 0 1px var(--line); }
      .kw__bench.vk-light { background: #f2f1ec; }
      .kw__bench .bay__open { position: absolute; left: 150px; top: 57px; }
      .kw__dim { position: absolute; inset: 0; background: rgb(0 0 0 / 0.5); opacity: 0; pointer-events: none; transition: opacity var(--kw-sheet, 700ms) ease-out; }
      .kw__sheet { position: absolute; inset: 0 0 0 40px; border-radius: 16px 0 0 0; background: #17181a; box-shadow: -30px 0 80px rgb(0 0 0 / 0.55); translate: calc(100% + 120px) 0; pointer-events: none;
        transition: translate var(--kw-sheet, 700ms) cubic-bezier(0.42, 0, 0.58, 1); }
      .kw__bench.vk-light .kw__sheet { background: #f6f5f1; }
      .kw__bench.is-open .kw__dim { opacity: 1; }
      .kw__bench.is-open .kw__sheet { translate: 0 0; }
      .kw__bench.is-closing .kw__sheet, .kw__bench.is-closing .kw__dim { transition-duration: 300ms; transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1); }
      .kw__row { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 28px 40px; padding: 28px 24px; }
      .kw__tune { display: grid; grid-template-columns: auto 160px 5em 20px; gap: 8px 12px; align-items: center; color: var(--muted); font-size: var(--step--1); }
      .kw__tune h3 { grid-column: 1 / -1; margin: 0 0 4px; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .kw__tune h4 { grid-column: 1 / -1; margin: 10px 0 0; font-size: var(--step--1); font-weight: 600; color: var(--muted); }
      .kw__tune output { color: var(--fg); font-variant-numeric: tabular-nums; }
      .kw__reset { width: 20px; height: 20px; padding: 0; border-radius: 4px; color: var(--muted); visibility: hidden; }
      .kw__reset.is-changed { visibility: visible; }
      .kw__reset:hover { color: var(--fg); background: #222222; }
      .kw__tune label.is-changed { color: var(--accent); }
      .kw__tune input[type="number"] { width: 64px; padding: 2px 4px; text-align: right; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; color: var(--fg); font-variant-numeric: tabular-nums; }
      .kw__tune input[type="color"] { width: 44px; height: 24px; padding: 0; border: 1px solid var(--line); border-radius: 4px; background: none; }
      .kw__tune input[type="checkbox"] { justify-self: start; }
      .kw__saved { display: grid; gap: 10px; width: 280px; font-size: var(--step--1); color: var(--muted); }
      .kw__saved h3 { margin: 0; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .kw__saved select, .kw__saved input[type="text"] { width: 100%; min-width: 0; padding: 4px 6px; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; box-sizing: border-box; }
      .kw__line { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .kw__line input[type="text"] { flex: 1; width: auto; }
      .kw__saved .btn { font-size: var(--step--1); color: var(--fg); }
      .kw__status { min-height: 2.8em; margin: 0; }
    </style>
    <div class="strip__label">Open project wave</div>
    <div class="strip__body"><div class="kw__benches" id="kw-benches"></div></div>
    <div class="kw__row">
      <div class="kw__tune" id="kw-bench" role="group" aria-labelledby="kw-bench-title"><h3 id="kw-bench-title">Bench</h3></div>
      <div class="kw__tune" id="kw-tune" role="group" aria-labelledby="kw-tune-title"><h3 id="kw-tune-title">Wave</h3></div>
      <div class="kw__saved">
        <h3>Saved versions</h3>
        <select id="kw-versions" aria-label="Saved wave version"></select>
        <div class="kw__line">
          <button class="btn" id="kw-use" type="button">Use on the site</button>
          <button class="btn" id="kw-remove" type="button">Delete</button>
        </div>
        <div class="kw__line">
          <input id="kw-name" type="text" placeholder="Name for a new version" aria-label="Name for a new wave version">
          <button class="btn" id="kw-save" type="button">Save</button>
        </div>
        <p class="kw__status" id="kw-status" role="status"></p>
      </div>
    </div>`;
  stage.append(strip);
  const $ = (id) => strip.querySelector('#' + id);

  // ---- the controls: [key, label, min, max, step]; no min is a colour, 'check' a switch ----
  const GROUPS = [
    ['Timing', [
      ['ms', 'Run, ms', 80, 1500, 10],
      ['power', 'Slowing (ease-out power)', 1, 6, 0.1],
      ['start', 'Starts past the right edge, px', 0, 120, 1],
      ['end', 'Ends past the left edge, px', 0, 240, 1],
      ['hold', 'Stays lit for the sheet, ms', 0, 1500, 10],
    ]],
    ['Lens', [
      ['strip', 'Strip width, px', 1, 8, 1],
      ['reach', 'Lens half-width, px', 4, 60, 1],
      ['swell', 'Swell', 0, 0.5, 0.005],
      ['push', 'Push, px', 0, 12, 0.1],
      ['ripple', 'Trailing ripple', 0, 0.15, 0.005],
    ]],
    ['Light', [
      ['light', 'Strength', 0, 2, 0.01],
      ['width', 'Band width, ×', 0.3, 3, 0.05],
      ['halo', 'Halo, dark ground', 0, 1.5, 0.01],
      ['haloPaper', 'Halo, paper', 0, 1.5, 0.01],
      ['white', 'Front'], ['gold', 'Behind the front'], ['pale', 'Trailing wash'],
    ]],
  ];
  const BENCH = [
    ['slow', 'Slow motion, ×', 1, 10, 0.5],
    ['sheet', 'Sheet slides in', 'check'],
  ];
  const KEYS = GROUPS.flatMap(([, rows]) => rows.map((r) => r[0]));
  const cfg = KW.TUNE;                                // the live settings: changing them changes the next run
  const bench = { slow: 1, sheet: true }, BENCH_BASE = { ...bench };
  const resetKey = (label) => `<button class="kw__reset" type="button" title="Reset" aria-label="Reset ${label}">↺</button>`;
  const row = (prefix, [key, label, min, max, step]) =>
    min === 'check' ? `<label for="kw-${prefix}-${key}">${label}</label><input id="kw-${prefix}-${key}" type="checkbox"><output></output>${resetKey(label)}`
    : min === undefined ? `<label for="kw-${prefix}-${key}">${label}</label><input id="kw-${prefix}-${key}" type="color"><output></output>${resetKey(label)}`
    : `<label for="kw-${prefix}-${key}">${label}</label><input id="kw-${prefix}-${key}" type="range" min="${min}" max="${max}" step="${step}"><input type="number" min="${min}" max="${max}" step="${step}" aria-label="${label}, typed">${resetKey(label)}`;
  $('kw-tune').insertAdjacentHTML('beforeend', GROUPS.map(([group, rows]) => `<h4>${group}</h4>` + rows.map((r) => row('w', r)).join('')).join(''));
  $('kw-bench').insertAdjacentHTML('beforeend', BENCH.map((r) => row('b', r)).join(''));

  const resetOf = (input) => input.nextElementSibling.nextElementSibling;
  const readout = (input, v) => { const next = input.nextElementSibling; if (next.matches('input')) next.value = v; else if (input.type === 'color') next.textContent = v; };
  const read = (input) => input.type === 'color' ? input.value : input.type === 'checkbox' ? input.checked : Number(input.value);
  const write = (input, v) => { if (input.type === 'checkbox') input.checked = v; else input.value = v; readout(input, v); };
  // what each control was loaded with: the version on the site at first, then whichever version is loaded or saved
  let base = { ...cfg };
  // wire one control to a value in a set; base() gives the value its reset key puts back
  function wire(input, set, k, baseOf) {
    const num = input.nextElementSibling.matches('input') ? input.nextElementSibling : null;
    const mark = () => { const on = set[k] !== baseOf(); resetOf(input).classList.toggle('is-changed', on); input.labels[0].classList.toggle('is-changed', on); };
    input.addEventListener(input.type === 'checkbox' ? 'change' : 'input', () => { set[k] = read(input); readout(input, input.value); mark(); });
    resetOf(input).addEventListener('click', () => { set[k] = baseOf(); write(input, set[k]); mark(); input.focus(); });
    if (num) {
      // typed: a number inside the range takes effect as it's typed; leaving the field (or Enter) tidies it, bringing
      // anything outside the range to its nearest end and an empty field back to the current value
      const lo = Number(input.min), hi = Number(input.max);
      num.addEventListener('input', () => { const v = num.valueAsNumber; if (Number.isFinite(v) && v >= lo && v <= hi) { set[k] = v; input.value = v; mark(); } });
      num.addEventListener('change', () => { const v = num.valueAsNumber; if (Number.isFinite(v)) set[k] = Math.min(hi, Math.max(lo, v)); input.value = set[k]; num.value = set[k]; mark(); });
    }
    return { show() { write(input, set[k]); mark(); } };
  }
  const waveCtl = KEYS.map((k) => wire($(`kw-w-${k}`), cfg, k, () => base[k]));
  const benchCtl = BENCH.map(([k]) => wire($(`kw-b-${k}`), bench, k, () => BENCH_BASE[k]));
  const show = () => waveCtl.concat(benchCtl).forEach((c) => c.show());
  show();

  // ---- the benches: press the key to run the wave, with the sheet's stand-in coming in behind it ----
  for (const [finish, title] of [['dark', 'Dark mode'], ['light', 'Light mode']]) {
    const b = document.createElement('div');
    b.className = `kw__bench matte matte--${finish} vk-${finish}`;
    b.setAttribute('role', 'group'); b.setAttribute('aria-label', `${title}: press the key to run the wave`);
    const key = VK.make('Open project'), dim = document.createElement('div'), sheet = document.createElement('div');
    dim.className = 'kw__dim'; sheet.className = 'kw__sheet';
    b.append(key, dim, sheet);
    $('kw-benches').append(b);
    let timer = 0;
    const standIn = { open: true, getBoundingClientRect: () => sheet.getBoundingClientRect() };
    key.addEventListener('click', () => {
      clearTimeout(timer);
      b.classList.remove('is-open', 'is-closing');
      b.style.setProperty('--kw-sheet', 700 * bench.slow + 'ms');
      void b.offsetWidth;   // back out of view at once, so the next run starts from the edge
      // the bench runs the live settings, slowed by slow motion
      const keep = { ms: cfg.ms, hold: cfg.hold };
      cfg.ms *= bench.slow; cfg.hold *= bench.slow;
      standIn.open = true;
      KW.play(key, bench.sheet ? standIn : null);
      Object.assign(cfg, keep);
      if (bench.sheet) b.classList.add('is-open');
      // the stand-in goes back out after a moment, for the next press
      timer = setTimeout(() => { standIn.open = false; b.classList.add('is-closing'); b.classList.remove('is-open'); }, (700 + 900) * bench.slow);
    });
  }

  // ---- saved versions: kept in key-wave-versions.js, written by the local server ----
  let store = JSON.parse(JSON.stringify(window.KEY_WAVE_VERSIONS || { active: 'original', versions: [{ id: 'original', name: 'Original', savedAt: null, config: {} }] }));
  const say = (text) => { $('kw-status').textContent = text; };
  function list(selected) {
    $('kw-versions').innerHTML = store.versions.map((v) => `<option value="${v.id}">${v.name.replace(/[<&]/g, '')}${v.id === store.active ? ' · on the site' : ''}</option>`).join('');
    $('kw-versions').value = selected || store.active;
  }
  async function save(message) {
    try {
      const res = await fetch('/__lab/key-wave', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(store) });
      say(res.ok ? message : `Not saved: ${await res.text()}`);
      return res.ok;
    } catch (err) { say('Not saved: this only works on the local server (dvs).'); return false; }
  }
  $('kw-versions').addEventListener('change', () => {
    const v = store.versions.find((x) => x.id === $('kw-versions').value);
    Object.assign(cfg, KW.normalize(v.config)); base = { ...cfg }; show(); say(`Loaded “${v.name}”.`);
  });
  $('kw-save').addEventListener('click', async () => {
    const name = $('kw-name').value.trim() || `Version ${store.versions.length}`;
    const at = store.versions.find((v) => v.name === name && v.id !== 'original');   // the same name overwrites
    const v = at || { id: Date.now().toString(36), name };
    v.savedAt = new Date().toISOString(); v.config = { ...cfg };
    if (!at) store.versions.push(v);
    base = { ...cfg }; show();
    list(v.id); $('kw-name').value = '';
    await save(`Saved “${name}”. Press “Use on the site” to put it on the Work page’s keys.`);
  });
  $('kw-use').addEventListener('click', async () => {
    store.active = $('kw-versions').value; list($('kw-versions').value);
    await save(`The Work page’s keys now run “${store.versions.find((v) => v.id === store.active).name}”. Open the Work page to see it.`);
  });
  $('kw-remove').addEventListener('click', async () => {
    const id = $('kw-versions').value;
    if (id === 'original') return say('That one stays.');
    if (id === store.active) return say('That version is on the site. Put another on the site first.');
    store.versions = store.versions.filter((v) => v.id !== id); list();
    await save('Deleted.');
  });
  list();
})();
