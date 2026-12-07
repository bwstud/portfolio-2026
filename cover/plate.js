/* Plate: the settings of the cover's Chladni plate, the part behind the sentence and the panel. Tuned in
   experiments/plate-lab/, which saves versions into cover/plate-versions.js; the cover (index.html) runs the one
   marked active.

   Two kinds of setting:
   - the plate's own (DEFAULTS below): how it drifts, how its grains move, what the cursor and a click do to it;
   - each material's (cover/materials.js): how many grains, their size and colours, how far it dims behind the
     sentence, and for the powders how they are made up. A version keeps only what differs from materials.js, under
     "materials", by the material's id. Colours are kept as #rrggbb.

   Plate.activeConfig() is the active version's plate settings over DEFAULTS. Loading this file also lays the active
   version's material settings over CoverMaterials.LIST, so load it after cover/materials.js. */
(() => {
  const DEFAULTS = {
    // the plate
    zoom: 1,             // how big the figures are: 1 is the usual size, above 1 each shape is bigger and fewer fit the window
    // the drift
    cycle: 4.8,          // seconds for the drift to go from one figure to the next
    idle: 3500,          // ms after the knob is let go before the drift takes over again
    // the grains
    rest: 0.11,          // how wide a band the grains rest in along a still line (a share of the plate's movement)
    damp: 0.86,          // how much of its speed a grain keeps each frame: higher glides further
    heal: 0.004,         // how hard a knocked grain is drawn back to where it lay
    // the cursor
    mouseR: 130,         // the radius the cursor clears, px
    mousePush: 3.2,      // how hard it pushes
    // a click's pulse (each sound's own rings are made from these: cover/pulses.js)
    pulse: 2.9,          // how hard a ring pushes
    pulseSpeed: 1100,    // how fast a ring spreads, px/s, for a sound of middle pitch
    pulseBand: 90,       // how wide a ring is, px
    pitchPower: 0.75,    // how much a sound's pitch quickens and narrows its rings: 0 is not at all
    // the figures the drift visits, in order of rising pitch, and the note the plate rings at for each. A figure is
    // [n, m, sign]: cos(nπu)cos(mπv) + sign · cos(mπu)cos(nπv). The notes rise, inside the knob's 200 to 800 Hz; these
    // are A major pentatonic, so the drift is easy on the ear. Between two notes the plate shows a blend of the two figures.
    figures: [[4, 7, 1], [3, 8, -1], [5, 8, -1], [6, 9, 1], [7, 9, -1], [4, 11, 1], [5, 11, -1], [7, 10, 1], [8, 10, 1], [6, 12, -1]],
    notes: [220, 247.5, 277.2, 330, 370, 440, 495, 554.4, 660, 740],
  };
  const F_MIN = 200, F_MAX = 800;   // the knob's range (index.html)
  // a material's settings, as the lab names them, and where each lives in its entry. Grains only, but for quiet.
  const hex = (c) => '#' + c.map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0')).join('');
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const POWDER = { puff: 0.2, specks: 0.3, tooth: 1, spark: 0 };   // what a powder (shape 4) is made of, when its entry doesn't say
  function read(m) {
    if (m.field) return { quiet: m.field.quiet };
    const g = m.grains, out = { per: g.per, size0: g.size[0], size1: g.size[1], wander: g.wander, pull: g.pull, quiet: g.quiet ?? 0.93,
      tint0: hex(g.tints[0]), tint1: hex(g.tints[1]), tint2: hex(g.tints[2]) };
    if (g.shape === 4) for (const k in POWDER) out[k] = g[k] ?? POWDER[k];
    return out;
  }
  function write(m, values) {
    for (const [k, v] of Object.entries(values || {})) {
      if (m.field) { if (k === 'quiet' && Number.isFinite(v)) m.field.quiet = v; continue; }
      const g = m.grains, t = /^tint([012])$/.exec(k);
      if (t) { if (/^#[0-9a-f]{6}$/i.test(v)) g.tints[t[1]] = rgb(v); }
      else if (!Number.isFinite(v)) continue;
      else if (k === 'size0') g.size[0] = v; else if (k === 'size1') g.size[1] = v;
      else if (k in POWDER ? g.shape === 4 : ['per', 'wander', 'pull', 'quiet'].includes(k)) g[k] = v;
    }
  }
  const active = () => { const s = window.PLATE_VERSIONS; return (s && s.versions && s.versions.find((v) => v.id === s.active)) || { config: {} }; };
  // a version's figures and notes are used only if they are whole: ten of each, the notes rising inside the knob's range
  const okFigures = (f) => Array.isArray(f) && f.length === DEFAULTS.figures.length && f.every((x) => Array.isArray(x) && x.length === 3 && x.every(Number.isFinite) && x[0] > 0 && x[1] > 0 && Math.abs(x[2]) === 1);
  const okNotes = (n) => Array.isArray(n) && n.length === DEFAULTS.notes.length && n.every((x, i) => Number.isFinite(x) && x > F_MIN && x < F_MAX && (i === 0 || x > n[i - 1]));
  const plateOf = (config) => Object.fromEntries(Object.keys(DEFAULTS).map((k) => [k,
    k === 'figures' ? (okFigures(config[k]) ? config[k] : DEFAULTS[k]).map((f) => [...f])
    : k === 'notes' ? [...(okNotes(config[k]) ? config[k] : DEFAULTS[k])]
    : Number.isFinite(config[k]) ? config[k] : DEFAULTS[k]]));

  const list = (window.CoverMaterials && window.CoverMaterials.LIST) || [];
  const original = Object.fromEntries(list.map((m) => [m.id, read(m)]));   // as materials.js has them, before any version
  for (const m of list) write(m, (active().config.materials || {})[m.id]);

  window.Plate = { DEFAULTS, POWDER, F_MIN, F_MAX, activeConfig: () => plateOf(active().config), plateOf, read, write, original };
})();
