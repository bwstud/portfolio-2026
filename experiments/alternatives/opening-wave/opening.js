/* Button Lab: the opening wave (page-wave.js), a prototype. The bench is the real Work page in a frame, opened with
   ?wave=page so its Open project keys run the opening wave in place of the key's own. Press Open project in the frame,
   or Run. Hold freezes the wave partway across the page (with no sheet), to look at it closely; slow motion and light
   mode are the bench's own and aren't saved. Saved versions are kept in page-wave-versions.js, written by the local
   server. "Use on the site" sets which version the Work page would use; the site only runs the opening wave once it
   replaces the key's wave there. */
(() => {
  const stage = document.getElementById('stage'), PW = window.PageWave;
  if (!stage || !PW) return;
  const W = 1440, H = 900;   // the frame's window

  const strip = document.createElement('section');
  strip.className = 'strip ow';
  strip.innerHTML = `
    <style>
      .ow { --ground: #0d0d0e; position: relative; }
      .ow__bench { position: relative; margin: 8px 24px 0; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); background: #0d0d0e; }
      .ow__bench iframe { position: absolute; top: 0; left: 0; width: ${W}px; height: ${H}px; border: 0; transform-origin: 0 0; }
      .ow__row { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 28px 40px; padding: 28px 24px; }
      .ow__tune { display: grid; grid-template-columns: auto 160px 5em 20px; gap: 8px 12px; align-items: center; color: var(--muted); font-size: var(--step--1); }
      .ow__tune h3 { grid-column: 1 / -1; margin: 0 0 4px; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .ow__tune h4 { grid-column: 1 / -1; margin: 10px 0 0; font-size: var(--step--1); font-weight: 600; color: var(--muted); }
      .ow__tune output { color: var(--fg); font-variant-numeric: tabular-nums; }
      .ow__reset { width: 20px; height: 20px; padding: 0; border-radius: 4px; color: var(--muted); visibility: hidden; }
      .ow__reset.is-changed { visibility: visible; }
      .ow__reset:hover { color: var(--fg); background: #222222; }
      .ow__tune label.is-changed { color: var(--accent); }
      .ow__tune input[type="number"] { width: 64px; padding: 2px 4px; text-align: right; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; color: var(--fg); font-variant-numeric: tabular-nums; }
      .ow__tune input[type="color"] { width: 44px; height: 24px; padding: 0; border: 1px solid var(--line); border-radius: 4px; background: none; }
      .ow__tune input[type="checkbox"] { justify-self: start; }
      .ow__run { grid-column: 1 / -1; justify-self: start; margin-bottom: 4px; }
      .ow__note { grid-column: 1 / -1; margin: 0; max-width: 32em; }
      .ow__saved { display: grid; gap: 10px; width: 280px; font-size: var(--step--1); color: var(--muted); }
      .ow__saved h3 { margin: 0; font-size: var(--step--1); font-weight: 600; color: var(--fg); }
      .ow__saved select, .ow__saved input[type="text"] { width: 100%; min-width: 0; padding: 4px 6px; background: var(--bg); border: 1px solid var(--line); border-radius: 4px; box-sizing: border-box; }
      .ow__line { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .ow__line input[type="text"] { flex: 1; width: auto; }
      .ow__saved .btn, .ow__run { font-size: var(--step--1); color: var(--fg); }
      .ow__status { min-height: 2.8em; margin: 0; }
    </style>
    <div class="strip__label">Opening wave</div>
    <div class="ow__bench" id="ow-bench"><iframe id="ow-frame" title="The Work page, running the opening wave" src="/work.html?wave=page"></iframe></div>
    <div class="ow__row">
      <div class="ow__tune" id="ow-bench-tune" role="group" aria-labelledby="ow-bench-title"><h3 id="ow-bench-title">Bench</h3>
        <button class="btn ow__run" id="ow-run" type="button">Run</button></div>
      <div class="ow__tune" id="ow-tune" role="group" aria-labelledby="ow-tune-title"><h3 id="ow-tune-title">Wave</h3></div>
      <div class="ow__saved">
        <h3>Saved versions</h3>
        <select id="ow-versions" aria-label="Saved opening wave version"></select>
        <div class="ow__line">
          <button class="btn" id="ow-use" type="button">Use on the site</button>
          <button class="btn" id="ow-remove" type="button">Delete</button>
        </div>
        <div class="ow__line">
          <input id="ow-name" type="text" placeholder="Name for a new version" aria-label="Name for a new opening wave version">
          <button class="btn" id="ow-save" type="button">Save</button>
        </div>
        <p class="ow__status" id="ow-status" role="status"></p>
      </div>
    </div>`;
  stage.append(strip);
  const $ = (id) => strip.querySelector('#' + id);
  const frame = $('ow-frame'), bench = $('ow-bench');

  // the frame keeps a 1440 × 900 window, shrunk to the bench's width
  const fit = () => { const k = bench.clientWidth / W; frame.style.transform = `scale(${k})`; bench.style.height = H * k + 'px'; };
  new ResizeObserver(fit).observe(bench); fit();

  // ---- the controls: [key, label, min, max, step]; no min is a colour, 'check' a switch ----
  const GROUPS = [
    ['Front', [
      ['travel', 'Crossing, ms', 100, 2000, 10],
      ['power', 'Slowing (ease-out power)', 1, 6, 0.1],
      ['curve', 'Ring radius, px', 300, 4000, 10],
    ]],
    ['Glass', [
      ['lens', 'Width, px', 60, 600, 1],
      ['amp', 'Bend, px', 0, 150, 1],
      ['aberration', 'Colour split', 0, 1, 0.01],
      ['wobble', 'Ripple along the front', 0, 0.6, 0.01],
      ['blur', 'Softening, px', 0, 20, 0.5],
      ['wake', 'Wake behind, px', 0, 800, 1],
      ['wakeBlur', 'Wake softening, px', 0, 12, 0.5],
    ]],
    ['Light', [
      ['glow', 'Strength', 0, 1.5, 0.01],
      ['lead', 'Ahead of the front, px', 0, 400, 1],
      ['tail', 'Behind the front, px', 0, 800, 1],
      ['sparks', 'Sparks', 0, 400, 1],
      ['sparkSize', 'Spark size, px', 0.3, 4, 0.1],
      ['white', 'Front'], ['gold', 'Behind the front'], ['pale', 'Ahead and trailing'],
    ]],
    ['The sheet’s edge', [
      ['rim', 'Colour', 0, 1.5, 0.01],
      ['rimWidth', 'Reach, px', 0, 80, 1],
      ['rimFade', 'Fades over, ms', 0, 6000, 50],
      ['hairline', 'Fine line', 0, 1, 0.01],
    ]],
  ];
  const BENCH = [
    ['slow', 'Slow motion, ×', 1, 20, 0.5],
    ['hold', 'Hold', 'check'],
    ['at', 'Held at, across', 0, 1, 0.01],
    ['light', 'Light mode', 'check'],
  ];
  const KEYS = GROUPS.flatMap(([, rows]) => rows.map((r) => r[0]));
  const cfg = PW.activeConfig();
  const bset = { slow: 1, hold: false, at: 0.25, light: false }, BENCH_BASE = { ...bset };
  const resetKey = (label) => `<button class="ow__reset" type="button" title="Reset" aria-label="Reset ${label}">↺</button>`;
  const row = (prefix, [key, label, min, max, step]) =>
    min === 'check' ? `<label for="ow-${prefix}-${key}">${label}</label><input id="ow-${prefix}-${key}" type="checkbox"><output></output>${resetKey(label)}`
    : min === undefined ? `<label for="ow-${prefix}-${key}">${label}</label><input id="ow-${prefix}-${key}" type="color"><output></output>${resetKey(label)}`
    : `<label for="ow-${prefix}-${key}">${label}</label><input id="ow-${prefix}-${key}" type="range" min="${min}" max="${max}" step="${step}"><input type="number" min="${min}" max="${max}" step="${step}" aria-label="${label}, typed">${resetKey(label)}`;
  $('ow-tune').insertAdjacentHTML('beforeend', GROUPS.map(([group, rows]) => `<h4>${group}</h4>` + rows.map((r) => row('w', r)).join('')).join(''));
  $('ow-bench-tune').insertAdjacentHTML('beforeend', BENCH.map((r) => row('b', r)).join('') +
    `<p class="ow__note">Press Open project in the page, or Run. Glass that bends works in Chrome; other browsers show the blur and the light.</p>`);

  const resetOf = (input) => input.nextElementSibling.nextElementSibling;
  const readout = (input, v) => { const next = input.nextElementSibling; if (next.matches('input')) next.value = v; else if (input.type === 'color') next.textContent = v; };
  const read = (input) => input.type === 'color' ? input.value : input.type === 'checkbox' ? input.checked : Number(input.value);
  const write = (input, v) => { if (input.type === 'checkbox') input.checked = v; else input.value = v; readout(input, v); };
  let base = { ...cfg };
  function wire(input, set, k, baseOf, changed) {
    const num = input.nextElementSibling.matches('input') ? input.nextElementSibling : null;
    const mark = () => { const on = set[k] !== baseOf(); resetOf(input).classList.toggle('is-changed', on); input.labels[0].classList.toggle('is-changed', on); };
    const after = () => { mark(); changed(); };
    input.addEventListener(input.type === 'checkbox' ? 'change' : 'input', () => { set[k] = read(input); readout(input, input.value); after(); });
    resetOf(input).addEventListener('click', () => { set[k] = baseOf(); write(input, set[k]); after(); input.focus(); });
    if (num) {
      // typed: a number inside the range takes effect as it's typed; leaving the field (or Enter) tidies it, bringing
      // anything outside the range to its nearest end and an empty field back to the current value
      const lo = Number(input.min), hi = Number(input.max);
      num.addEventListener('input', () => { const v = num.valueAsNumber; if (Number.isFinite(v) && v >= lo && v <= hi) { set[k] = v; input.value = v; after(); } });
      num.addEventListener('change', () => { const v = num.valueAsNumber; if (Number.isFinite(v)) set[k] = Math.min(hi, Math.max(lo, v)); input.value = set[k]; num.value = set[k]; after(); });
    }
    return { show() { write(input, set[k]); mark(); } };
  }

  // ---- the frame: the settings go into its PageWave as they change; a held wave is drawn again ----
  const win = () => frame.contentWindow, doc = () => frame.contentDocument;
  const pw = () => win() && win().PageWave;
  const keyOf = () => doc() && doc().querySelector('.bay .bay__open');
  let redraw = 0;
  function push() {
    if (!pw()) return;
    Object.assign(pw().TUNE, cfg);
    cancelAnimationFrame(redraw);
    redraw = requestAnimationFrame(() => { if (bset.hold) holdNow(); });
  }
  function holdNow() {
    const w = win(), key = keyOf();
    if (!pw() || !key) return;
    const sheet = doc().querySelector('dialog.sheet');
    if (sheet && sheet.open) sheet.close();
    const r = key.getBoundingClientRect();
    // no sheet coming: a stand-in that's open and off the right edge
    pw().play({ open: true, getBoundingClientRect: () => ({ left: w.innerWidth }), append() {} }, { hold: bset.at, cy: r.top + r.height / 2 });
  }
  function benchChanged() {
    if (doc()) doc().documentElement.dataset.theme = bset.light ? 'light' : 'dark';
    if (bset.hold) holdNow(); else if (pw()) pw().stop();
  }
  const waveCtl = KEYS.map((k) => wire($(`ow-w-${k}`), cfg, k, () => base[k], push));
  const benchCtl = BENCH.map(([k]) => wire($(`ow-b-${k}`), bset, k, () => BENCH_BASE[k], benchChanged));
  const show = () => waveCtl.concat(benchCtl).forEach((c) => c.show());
  show();

  // slow motion: the frame's clock for the wave, and its CSS transitions (the sheet's slide), both run slower
  let restore = 0;
  function slowly(rate) {
    const w = win();
    clearTimeout(restore);
    if (!w.__rafOwn) w.__rafOwn = w.requestAnimationFrame.bind(w);
    if (rate === 1) { w.requestAnimationFrame = w.__rafOwn; return; }
    let t0 = null;
    w.requestAnimationFrame = (cb) => w.__rafOwn((t) => { if (t0 == null) t0 = t; cb(t0 + (t - t0) * rate); });
    const ease = () => w.document.getAnimations().forEach((a) => { a.playbackRate = rate; });
    [0, 30, 100, 300].forEach((ms) => setTimeout(ease, ms));
    restore = setTimeout(() => { w.requestAnimationFrame = w.__rafOwn; }, (cfg.travel + cfg.rimFade + 600) / rate);
  }
  function run() {
    const key = keyOf(), sheet = doc() && doc().querySelector('dialog.sheet');
    if (!key) return;
    if (bset.hold) { bset.hold = false; benchCtl[1].show(); }
    pw() && pw().stop();
    const go = () => { slowly(1 / bset.slow); key.click(); };
    if (sheet && sheet.open) { sheet.close(); setTimeout(go, 700); } else go();
  }
  $('ow-run').addEventListener('click', run);
  frame.addEventListener('load', () => {
    const d = doc();
    d.querySelector('dialog[open]:not(.sheet)')?.close();   // the work-in-progress notice
    benchChanged(); push();
    // a press on the page's own key in slow motion runs slowly too
    d.addEventListener('click', (e) => { if (e.isTrusted && e.target.closest('.bay__open') && bset.slow > 1) slowly(1 / bset.slow); }, true);
  });

  // ---- saved versions: kept in page-wave-versions.js, written by the local server ----
  let store = JSON.parse(JSON.stringify(window.PAGE_WAVE_VERSIONS || { active: 'original', versions: [{ id: 'original', name: 'Original', savedAt: null, config: {} }] }));
  const say = (text) => { $('ow-status').textContent = text; };
  function list(selected) {
    $('ow-versions').innerHTML = store.versions.map((v) => `<option value="${v.id}">${v.name.replace(/[<&]/g, '')}${v.id === store.active ? ' · on the site' : ''}</option>`).join('');
    $('ow-versions').value = selected || store.active;
  }
  async function save(message) {
    try {
      const res = await fetch('/__lab/page-wave', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(store) });
      say(res.ok ? message : `Not saved: ${await res.text()}`);
      return res.ok;
    } catch (err) { say('Not saved: this only works on the local server (dvs).'); return false; }
  }
  $('ow-versions').addEventListener('change', () => {
    const v = store.versions.find((x) => x.id === $('ow-versions').value);
    Object.assign(cfg, PW.normalize(v.config)); base = { ...cfg }; show(); push(); say(`Loaded “${v.name}”.`);
  });
  $('ow-save').addEventListener('click', async () => {
    const name = $('ow-name').value.trim() || `Version ${store.versions.length}`;
    const at = store.versions.find((v) => v.name === name && v.id !== 'original');   // the same name overwrites
    const v = at || { id: Date.now().toString(36), name };
    v.savedAt = new Date().toISOString(); v.config = { ...cfg };
    if (!at) store.versions.push(v);
    base = { ...cfg }; show();
    list(v.id); $('ow-name').value = '';
    await save(`Saved “${name}”.`);
  });
  $('ow-use').addEventListener('click', async () => {
    store.active = $('ow-versions').value; list($('ow-versions').value);
    await save(`“${store.versions.find((v) => v.id === store.active).name}” is now the version the Work page would use.`);
  });
  $('ow-remove').addEventListener('click', async () => {
    const id = $('ow-versions').value;
    if (id === 'original') return say('That one stays.');
    if (id === store.active) return say('That version is on the site. Put another on the site first.');
    store.versions = store.versions.filter((v) => v.id !== id); list();
    await save('Deleted.');
  });
  list();
})();
