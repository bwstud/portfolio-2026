// What the front page's plate is covered in. The cover (index.html) draws the figure; this file holds the
// materials it can draw it with, and the Materials menu, bottom left, that switches between them.
//
// Two kinds:
//   - grains: the plate's own simulation (powder, iron filings, sand). Each is a look and a few numbers for the physics.
//   - field: no grains. A shader draws the figure straight from the plate's maths, so it can be a vapour, a liquid,
//     a cloth, light. Each is the body of a GLSL function, vec3 shade(vec2 q, vec2 px): q is the point on the plate
//     (after the cursor and the pulses have pushed it about), px the point on the screen. plate(q) gives the plate's
//     movement there and its slope; line(r) the distance in px to the nearest still line, where sand would lie.
//
// Rules for this menu [confirmed 2026-12-06]:
//   - A material's name is one word. Brian: "call iron filings "Iron", call luminous filaments "Filaments", call Light
//     rays "Rays", call Sliced waves "Slices"".
//   - A material that uses flat colour takes it from Matte's tokens (body, vermilion, copper, print), not a palette of
//     its own. Brian: "change the slice colors to colors derived from Matte". Kept to flat-colour materials: Filaments
//     and Rays keep their own light.
//
// To add one: add an entry to LIST. The first entry (Ash) is the default. The choice is kept in the browser; ?material=<id> picks one for a screenshot.
(() => {
  // the figure, the same sum the cover's simulation uses: x is how far the plate moves, yz its slope per px
  const PLATE = `
    uniform vec2 uRes; uniform float uS, uW; uniform vec3 uA, uB;
    const float PI = 3.14159265;
    vec3 fig(vec3 f, vec2 p) {
      float a = f.x * PI, b = f.y * PI;
      float cax = cos(a * p.x), cby = cos(b * p.y), cbx = cos(b * p.x), cay = cos(a * p.y);
      float sax = sin(a * p.x), sby = sin(b * p.y), sbx = sin(b * p.x), say = sin(a * p.y);
      return vec3(cax * cby + f.z * cbx * cay, -a * sax * cby - f.z * b * sbx * cay, -b * cax * sby - f.z * a * cbx * say);
    }
    vec3 plate(vec2 px) {
      vec2 p = ((px - 0.5 * uRes) / uS + 1.0) * 0.5;
      vec3 r = mix(fig(uA, p), fig(uB, p), uW);
      return vec3(r.x, r.yz * (0.5 / uS));
    }`;

  const FIELD_HEAD = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    ${PLATE}
    uniform float uDpr, uTime, uDim, uFade, uGather, uQuiet;
    uniform vec4 uRect; uniform vec3 uMouse; uniform vec2 uKey; uniform vec4 uPulse[8]; uniform float uBand[8];
    uniform sampler2D uStir; uniform vec3 uStirSize;               // the air the cursor has stirred: how far it has carried each point, and the size of that map in px (z: in use)
    float line(vec3 r) { return abs(r.x) / (length(r.yz) + 0.0015); }
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return v; }
    vec2 drift(vec2 q, float scale, float speed, float seed) {      // a slow wander, -0.5 to 0.5 each way
      return vec2(fbm(q * scale + vec2(uTime * speed, seed)), fbm(q * scale + vec2(seed * 1.7 + 4.0, -uTime * speed * 0.9))) - 0.5;
    }
    // the cursor parts it, and a press sends a ring through it
    vec2 warp(vec2 q) {
      if (uStirSize.z > 0.5) q -= (texture2D(uStir, q / uStirSize.xy).rg - 128.0 / 255.0) * (255.0 / 127.0 * 150.0);   // carried along in the cursor's wake
      if (uMouse.z > 0.5) { vec2 d = q - uMouse.xy; float l = length(d) + 0.001, f = max(0.0, 1.0 - l / 170.0); q -= d / l * f * f * 70.0; }
      for (int i = 0; i < 8; i++) {
        vec4 P = uPulse[i];
        if (P.w > 0.0) { vec2 d = q - P.xy; float l = length(d) + 0.001, s = (l - P.z) / uBand[i]; if (abs(s) < 1.0) q -= d / l * P.w * (1.0 - s * s) * 26.0; }
      }
      return q;
    }`;
  const FIELD_MAIN = `
    void main() {
      vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
      vec2 q = px; float m = 1.0;
      if (uGather > 0.001) {                                        // Recent Work under the pointer: the whole plate is drawn in under the key
        q = uKey + (px - uKey) / max(1.0 - uGather, 0.002);
        vec2 e = min(q, uRes - q); m = smoothstep(0.0, 60.0, min(e.x, e.y));
      }
      vec3 col = max(shade(warp(q), px), 0.0) * m;
      float d = max(max(uRect.x - px.x, px.x - uRect.z), max(uRect.y - px.y, px.y - uRect.w));   // it goes quiet behind the sentence
      col *= mix(1.0 - uQuiet * uDim, 1.0, smoothstep(-10.0, 100.0, d)) * uFade;
      col = min(col, 1.0);
      gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));   // light over the page's ground (premultiplied): clear where the field is dark
    }`;

  // the ink's stages (see the Ink material below), up to the value v that is looked up in a gradient
  const INK = `
      #define E5(x) ((x) < 0.5 ? 16.0 * pow((x), 5.0) : 1.0 - 0.5 * pow(2.0 - 2.0 * (x), 5.0))
      vec2 st = px / uRes, dp = floor(px * uDpr);
      vec2 w = q + drift(q, 0.003, 0.05, 6.0) * 50.0;
      // their level is a wide blur, a third of the screen from vein to full ink. The plate's own movement is that already:
      // nothing on a still line, rising smoothly to the middle of each cell
      float level = smoothstep(0.19, 0.8, smoothstep(0.0, 1.0, abs(plate(w).x) * 0.95) * 0.7 + 0.1);
      float h = hash(dp * vec2(0.0173, 0.0191) + 0.31), white = hash(dp * vec2(0.0211, 0.0157) + 7.7) * 0.5;
      float inkMask = clamp(((noise(st * 1.8 + uTime * 0.06) * 2.0 - 1.0) * 1.6 + 0.6) / 2.6, 0.0, 1.0);
      float gm = 0.2 + 0.8 * clamp((noise(st * 0.8 + vec2(253.0, -290.0) + uTime * 0.1) * 2.0 - 1.0) * 1.6 + 0.6, 0.0, 1.0);
      float grainMask = E5(gm);
      // the hatching: a bump every 8px along a slanted line, and along a line that bends across the page
      float a = sin(mod(px.x + px.y * 0.1, 8.0) / 8.0 * PI), sA = E5(a);
      float b = sin(mod((st.y - 0.9) * length(uRes) * 0.5 * (st.x + 1.2), 8.0) / 8.0 * PI), sB = E5(b);
      float strokes = sA * sB * white;
      float depth = clamp(level + inkMask * 1.1, 0.0, 0.85) - h * 0.5;
      float ink = (smoothstep(strokes, strokes + 0.4, depth) + h * 0.32) / 1.32;
      float lifted = mix(0.1, 1.0, clamp(level + mix(0.32, 0.0, grainMask), 0.0, 1.0));
      float vn = lifted * mix(0.8, 1.8, h);
      float grain = (smoothstep(0.12, 1.0, vn) + h * 0.2) / 1.2;
      float v = clamp(mix(ink, grain, vn), 0.0, 1.0);
`;
  // their gradient's five stops, at their positions: paper, two mid tones, deep, darkest
  const ramp = (c) => { const v3 = (k) => `vec3(${c[k].map((x) => x.toFixed(3)).join(', ')})`; return `
      vec3 c = mix(${v3(0)}, ${v3(1)}, clamp(v / 0.217, 0.0, 1.0));
      c = mix(c, ${v3(2)}, clamp((v - 0.217) / 0.261, 0.0, 1.0));
      c = mix(c, ${v3(3)}, clamp((v - 0.478) / 0.25, 0.0, 1.0));
      return mix(c, ${v3(4)}, clamp((v - 0.728) / 0.272, 0.0, 1.0));`; };

  const LIST = [
    // ---- grains ---------------------------------------------------------------------------------
    // per: one grain for this many square px. size: [smallest, extra] in px. shape: 0 round, 1 square crystal, 2 sliver,
    // 3 a sliver under the light, 4 powder (both below).
    // wander: how much the plate tosses them. pull: how hard the slope moves them. tints: two body colours and a rare third.
    // quiet (0.93 unless given): how far it dims behind the sentence. A powder also takes puff (how dense one puff is, 0.2),
    // specks (the share that are single fine grains, 0.3) and tooth (how much each screen pixel varies it, 1).
    // All of these can be tuned in the Plate Lab (experiments/plate-lab/), whose saved version is laid over this list.
    // The default (2026-12-06): Dust's powder (below), dark. Its heaps are a charcoal grey that the light only lifts to
    // a mid grey, and white is rare. spark: the share of its fine specks that are white flecks (about one particle in 80).
    { id: 'ash', name: 'Ash', grains: { per: 9, size: [5, 4], shape: 4, wander: 1, pull: 1, spark: 0.04,
      tints: [[0.07, 0.074, 0.085], [0.25, 0.257, 0.275], [0.5, 0.51, 0.54]] } },
    // Fine chalk powder (2026-12-06). Not grains you can pick out: soft puffs that pile into a matt white heap
    // along a still line and thin to a haze at its edges, with fine specks scattered round it. Depth and light are the
    // Filings' (below): the heap is a ridge, its upper flank lit from the top of the page and its lower in shade.
    // size: a puff's width. tints: the powder in shade, in the open, and white where the light falls on it.
    { id: 'dust', name: 'Dust', grains: { per: 9, size: [5, 4], shape: 4, wander: 1, pull: 1,
      tints: [[0.3, 0.31, 0.34], [0.74, 0.75, 0.77], [1.0, 1.0, 1.0]] } },
    // Iron filings, lit (2026-12-06; the flat Iron they began beside is gone). Each sliver is a rounded bar with its upper side in the
    // light from the top of the page; one that lies across the light glints. A pile along a still line is a ridge, its
    // upper flank lit and its lower in shade, worked out from the plate's own slope. Each grain shades the ones under it.
    // tints: the steel's ramp, from shade to its lit top. Darkened by about a third (2026-12-07), the same cool steel.
    { id: 'filings', name: 'Filings', grains: { per: 12, size: [2.8, 2.6], shape: 3, wander: 0.7, pull: 0.85,
      tints: [[0.075, 0.078, 0.088], [0.245, 0.255, 0.279], [0.544, 0.554, 0.585]] } },
    { id: 'sand', name: 'Sand', grains: { per: 11, size: [1.2, 1.3], shape: 0, wander: 1, pull: 1,
      tints: [[0.78, 0.718, 0.6], [0.855, 0.894, 0.89], [0.875, 0.753, 0.424]] } },

    // ---- fields ---------------------------------------------------------------------------------
    // dpr: the most device pixels per px it is drawn at (soft ones don't need a sharp screen's full count).
    // quiet: how far it dims behind the sentence.
    // stir: the cursor drags the material along and leaves curling eddies behind it, as it does to the halftone bands
    //   (Halftone.stir, with these settings), in place of simply parting it.
    { id: 'vapor', name: 'Vapor', field: { dpr: 1.5, quiet: 0.8, stir: { cursorRadius: 64, cursorForce: 0.75, cursorSwirl: 1.3, cursorDrag: 1.3, cursorHeal: 3.2 }, body: `
      // three sheets of mist at different depths, hanging along the still lines. A slow swirl carries each one and
      // feeds smaller, quicker eddies, which tear it into thin strands; stray tendrils trail off the lines
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 a = drift(q, 0.0035, 0.09, fi * 7.0);
        vec2 b = drift(q + a * 240.0, 0.011, 0.17, fi * 3.0 + 2.0);
        vec2 w = q + a * (38.0 + 36.0 * fi) + b * (30.0 + 16.0 * fi);
        float d = line(plate(w)), wid = 10.0 + 20.0 * fi;
        float n = fbm(w * 0.014 + b * 2.2 + vec2(-uTime * 0.13, uTime * 0.06 + fi * 5.0));
        float strand = 1.0 - abs(2.0 * n - 1.0); strand *= strand * strand;
        float dens = exp(-d * d / (wid * wid)) * (0.04 + 1.5 * strand) + exp(-d / (wid * 3.0)) * strand * strand * 0.4;
        acc += mix(vec3(0.76, 0.84, 0.92), vec3(0.4, 0.5, 0.68), fi * 0.5) * dens * (0.4 - 0.1 * fi);
      }
      return acc;` } },
    // A trial (2026-12-06): Propagande's ink shader (github.com/propagande-studio/Codrops-Ink-Shader, MIT), its stages
    // rewritten here in GLSL with their numbers. Theirs starts from drifting Voronoi cells; here the plate's figure
    // stands in for them, so the still lines are the pale veins and the ink pools between. From there it is theirs:
    //   - a soft level of ink, 0 on a line and 1 in the middle of a cell (how far the plate moves there);
    //   - two big, slow patches, one where the ink lies heavier and one where the grain shows more;
    //   - a grain per screen pixel that multiplies the level before the colour is looked up, so it shows where the
    //     gradient changes fastest and vanishes in the solid ink;
    //   - two hatchings 8px apart, one slanted and one curved, multiplied, their threshold crumbled by white noise;
    //   - the result read in their gradient ("themeblue"): paper, grey-green, teal, deep teal, near black.
    { id: 'ink', name: 'Ink', field: { dpr: 2, quiet: 0.9, body: INK + ramp([[1.0, 1.0, 1.0], [0.471, 0.537, 0.502], [0.243, 0.408, 0.435], [0.051, 0.188, 0.224], [0.02, 0.035, 0.004]]) } },
    // the same ink read in a ramp of Matte's own: the cream of a display's figures, the print of a legend, copper where
    // the ink thins, copper sunk into the body's paint, the body
    { id: 'copper', name: 'Copper', field: { dpr: 2, quiet: 0.9, body: INK + ramp([[0.92, 0.91, 0.88], [0.706, 0.706, 0.714], [0.878, 0.541, 0.235], [0.3, 0.19, 0.1], [0.067, 0.067, 0.071]]) } },
    { id: 'filaments', name: 'Filaments', field: { dpr: 2, quiet: 0.85, body: `
      // four strands that wander a little apart along each still line: white-hot cores in a violet haze
      float core = 0.0, glow = 0.0;
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        vec2 w = q + (vec2(noise(q * 0.006 + vec2(uTime * 0.25, fi * 9.0)), noise(q * 0.006 + vec2(fi * 4.0, -uTime * 0.22))) - 0.5) * (14.0 + 15.0 * fi);
        float d = line(plate(w));
        float flick = 0.55 + 0.45 * noise(vec2((w.x + w.y) * 0.012, uTime * 1.4 + fi * 3.0));
        core += flick / (1.0 + d * d * 0.8);
        glow += flick / (1.0 + d * d * 0.003);
      }
      return vec3(0.5, 0.3, 1.0) * glow * 0.1 + vec3(0.85, 0.7, 1.0) * core * 0.34 + vec3(1.0) * core * core * 0.1;` } },
    { id: 'rays', name: 'Rays', field: { dpr: 1, quiet: 0.8, body: `
      // the still lines are slits in the plate with a lamp behind it, above the page: shafts of light fan out through them
      vec2 lamp = vec2(0.5 * uRes.x, -0.45 * uRes.y);
      float jit = hash(px + fract(uTime) * 61.0), acc = 0.0;
      for (int i = 0; i < 22; i++) {
        float s = (float(i) + jit) / 22.0;
        float d = line(plate(mix(q, lamp, s * 0.42)));
        acc += exp(-d * d / 30.0) * (1.0 - s);
      }
      float d0 = line(plate(q));
      float dust = 0.75 + 0.5 * fbm(q * 0.006 + vec2(uTime * 0.03, uTime * 0.05));
      return vec3(0.62, 0.72, 0.95) * acc * 0.14 * dust + vec3(0.95, 0.97, 1.0) * exp(-d0 * d0 / 5.0) * 0.9;` } },
    { id: 'sliced', name: 'Slices', field: { dpr: 2, quiet: 0.88, body: `
      // the figure seen through upright slats: each slat shows the plate at its own middle, in flat bands of colour.
      // The bands are Matte's own: the body's paint lifted to a slate, vermilion, copper, then the print of a legend
      float P = 30.0, bx = (floor(q.x / P) + 0.5) * P, fx = abs(q.x - bx) / P;
      float v = abs(plate(vec2(bx, q.y) + drift(vec2(bx, q.y), 0.003, 0.05, 5.0) * 60.0).x);
      vec3 col = v < 0.4 ? vec3(0.0) : v < 0.75 ? vec3(0.255, 0.255, 0.265) : v < 1.1 ? vec3(0.878, 0.333, 0.267) : v < 1.45 ? vec3(0.878, 0.541, 0.235) : vec3(0.706, 0.706, 0.714);
      return col * (smoothstep(0.36, 0.3, fx) + 0.16);` } },
  ];

  const fragment = (m) => `${FIELD_HEAD}\nvec3 shade(vec2 q, vec2 px) {${m.field.body}\n}\n${FIELD_MAIN}`;   // the cover sets uQuiet from the material's quiet as it draws

  // ---- the choice ---------------------------------------------------------------------------------
  const KEY = 'cover-material';
  const byId = (id) => LIST.find((m) => m.id === id);
  let current = LIST[0];
  try { current = byId(new URLSearchParams(location.search).get('material')) || byId(localStorage.getItem(KEY)) || LIST[0]; } catch (err) { /* the first: Ash */ }

  // ---- the Materials menu, bottom left: a Matte key that opens a list of the materials ---------------
  // Built from Matte's menu: a head on the rows' text edge, a seam between rows, a lamp at the left of each, lit on
  // the material in use. It is as tall as its rows, never scrolled. The cover lays iron filings over the key's face (filings.js, in index.html).
  const PILE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="19" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="20" cy="19" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="8" cy="12" r="2"/></svg>';   // Lucide's circle-pile
  function menu(onPick) {
    const css = document.createElement('style');
    css.textContent = `
      .mats { position: fixed; left: 20px; bottom: 20px; z-index: 100; transition: opacity 200ms ease; }
      .is-leaving .mats { opacity: 0; pointer-events: none; }
      .is-lab .mats { display: none; }
      .mats .mats__toggle { height: 36px; margin-bottom: 0; padding: 0 14px; font-size: var(--step--1); }   /* Recent Work's size */
      .mats .mats__toggle[aria-expanded="true"] { color: var(--m-print-hi); }
      .mats .mats__toggle svg { width: 14px; height: 14px; }
      .mats .mats__menu { position: absolute; left: 0; bottom: calc(100% + 8px); display: flex; min-width: 220px; margin: 0; list-style: none;
        opacity: 0; transform: translateY(6px); visibility: hidden; transition: opacity 150ms, transform 150ms cubic-bezier(0.23, 1, 0.32, 1), visibility 0s 150ms; }
      .mats.is-open .mats__menu { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
      .mats .mats__menu li:not(.m-menu__head) { display: block; }
      .mats .mats__menu { --m-menu-row: 38px; }   /* the rows' height (18px of text and 10px above and below), so the head matches it */
      .mats .mats__menu button { appearance: none; border: 0; background-color: transparent; font: inherit; line-height: 18px; letter-spacing: inherit; text-transform: inherit; cursor: pointer; white-space: nowrap; }
      @media (max-width: 600px), (max-height: 520px) {
        .mats { top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); bottom: auto; }
        .mats .mats__menu { top: calc(100% + 8px); bottom: auto; transform: translateY(-6px); }
      }
      @media (prefers-reduced-motion: reduce) { .mats__menu { transition: none; } }`;
    document.head.append(css);

    const nav = document.createElement('nav');
    nav.className = 'mats matte matte--dark';
    nav.setAttribute('aria-label', 'Plate controls: material');
    nav.innerHTML = `
      <ul class="mats__menu m-panel m-panel--col m-menu" id="mats-menu" role="radiogroup" aria-label="Material">
        <li class="m-menu__head m-legend m-legend--dim" role="presentation">Material</li>
        ${LIST.map((m) => `<li role="presentation"><button class="m-menu__item" type="button" role="radio" data-id="${m.id}" aria-checked="${m === current}">${m.name}</button></li>`).join('')}
      </ul>
      <button class="mats__toggle m-key" type="button" aria-expanded="false" aria-controls="mats-menu">${PILE}Materials</button>`;
    document.body.append(nav);

    const toggle = nav.querySelector('.mats__toggle');
    const set = (open) => { nav.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', open); };
    toggle.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    addEventListener('pointerdown', (e) => { if (!nav.contains(e.target)) set(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    nav.querySelector('.mats__menu').addEventListener('click', (e) => {
      const b = e.target.closest('[data-id]'); if (!b) return;
      current = byId(b.dataset.id);
      nav.querySelectorAll('[data-id]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      try { localStorage.setItem(KEY, current.id); } catch (err) { /* it just won't be remembered */ }
      onPick(current);
    });
    if (new URLSearchParams(location.search).has('controls')) set(true);   // ?controls opens it on load, for screenshots
    return nav;
  }

  window.CoverMaterials = { LIST, PLATE, fragment, menu, get current() { return current; } };
})();
