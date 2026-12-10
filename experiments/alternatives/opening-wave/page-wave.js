/* The opening wave: a prototype, tuned in the Button Lab (Opening wave), after Distortion waves (libraries.dev/waves).
   When Open project is pressed, a wave runs across the page from right to left, just ahead of the project sheet
   sliding in. Under its front the page bends as if seen through thick, wavy glass: magnified, its colours parted at the
   edges, softened; behind the front a wake of blur trails back to the sheet's edge. A soft light rides on the front,
   white at the front, gold behind, a wash of pale yellow ahead, with fine sparks in it. The sheet's leading edge takes
   the colour and keeps it a while, fading.

   It's drawn over the live page, not a picture of it: a band whose backdrop-filter bends and blurs whatever is under
   it, moved along each frame. The bend (an SVG displacement map, once per colour channel) works in Chromium; other
   browsers get the blur, the light and the sparks. Wide windows only: on a phone the sheet comes up from below and
   this prototype doesn't run.

   PageWave.play(sheet)   run it; sheet is the dialog that's opening
   PageWave.TUNE          the live settings, the active version's (the lab changes them)
   PageWave.DEFAULTS, normalize(c), activeConfig() */
(() => {
  const DEFAULTS = {
    travel: 520,      // ms the front takes to cross the window
    power: 2.4,       // how hard the front slows as it goes (the ease-out's power)
    curve: 1100,      // px, the radius of the ring the front is part of: smaller is more curved
    lens: 240,        // px, the width of the glass under the front
    amp: 36,          // px, how far the glass bends what's under it
    aberration: 0.2,  // how far the colours part at the bend (0 none)
    wobble: 0.1,      // the glass's ripple along the front
    blur: 3,          // px, the softening under the front
    wake: 300,        // px, the trail of blur behind the front
    wakeBlur: 3,      // px, its softening at the front, easing to none
    glow: 0.55,       // the light on the front
    lead: 110,        // px of pale light ahead of the front
    tail: 300,        // px of gold light behind it
    sparks: 120,      // how many sparks
    sparkSize: 1.3,   // px
    rim: 0.85,        // the colour left on the sheet's edge
    rimWidth: 22,     // px, how far in from the edge it reaches
    rimFade: 2600,    // ms it takes to fade
    hairline: 0.8,    // the fine bright line on the sheet's edge
    white: '#ffffff', gold: '#ffc44a', pale: '#ffeea8',
  };
  const normalize = (c) => { const out = { ...DEFAULTS }; if (c && typeof c === 'object') for (const k in DEFAULTS) if (c[k] != null && typeof c[k] === typeof DEFAULTS[k]) out[k] = c[k]; return out; };
  function activeConfig() {
    const store = window.PAGE_WAVE_VERSIONS, v = store && Array.isArray(store.versions) && store.versions.find((x) => x.id === store.active);
    return normalize(v && v.config);
  }
  const TUNE = activeConfig();

  const reduce = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 760px)');
  const bends = !!(navigator.userAgentData && navigator.userAgentData.brands.some((b) => /Chromium/.test(b.brand)));   // backdrop-filter: url() is Chromium's alone
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hex = (h) => { const v = parseInt(String(h).replace('#', ''), 16) || 0; return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
  const rgba = (c, a) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${Math.min(1, Math.max(0, a)).toFixed(3)})`;
  const NS = 'http://www.w3.org/2000/svg';

  // the glass's map, for a curved front: red pushes sideways, green up and down; mid grey is no bend. Across the band
  // (along each ray from the ring's centre) what's under its middle is magnified, each side sampling nearer the middle;
  // along the band, a gentle ripple. Drawn once per run at a quarter size, for the glass's box; it moves with the box.
  function lensMap(w, h, cx0, cy0, R, lens, wobble) {
    const k = 0.25, W = Math.max(2, Math.ceil(w * k)), H = Math.max(2, Math.ceil(h * k));
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), img = g.createImageData(W, H);
    for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
      const dx = px / k - cx0, dy = py / k - cy0, r = Math.hypot(dx, dy) || 1, ux = dx / r, uy = dy / r;
      const u = (r - R) / (lens / 4), bell = Math.exp(-u * u);
      const m = -u * bell / 0.429;                                     // −1…1, across the band
      const ripple = Math.sin(Math.atan2(dy, dx) * R / 40) * bell * wobble;   // along it
      const X = m * ux - ripple * uy, Y = m * uy + ripple * ux, i = (py * W + px) * 4;
      img.data[i] = 128 + 127 * Math.max(-1, Math.min(1, X)); img.data[i + 1] = 128 + 127 * Math.max(-1, Math.min(1, Y)); img.data[i + 2] = 128; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c.toDataURL();
  }
  // a column of uneven light: a mask that's stronger in some places than others down its height, different each run
  function unevenMask() {
    const c = document.createElement('canvas'); c.width = 1; c.height = 64;
    const g = c.getContext('2d'), img = g.createImageData(1, 64);
    const waves = [0, 1, 2].map(() => [Math.random() * 6.28, 1 + Math.random() * 3]);
    for (let y = 0; y < 64; y++) {
      const n = waves.reduce((s, [ph, f]) => s + Math.sin(ph + (y / 63) * 6.28 * f), 0) / 3;
      img.data[y * 4 + 3] = 255 * (0.55 + 0.45 * (0.5 + 0.5 * n));
    }
    g.putImageData(img, 0, 0);
    return `url(${c.toDataURL()})`;
  }
  // the filter: the map applied three times, a little more for each colour channel, and the channels put back together
  function lensFilter(id, w, h, map, T) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    const f = document.createElementNS(NS, 'filter');
    f.id = id; f.setAttribute('x', '0'); f.setAttribute('y', '0'); f.setAttribute('width', w); f.setAttribute('height', h);
    f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    const el = (tag, attrs) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); f.append(n); return n; };
    el('feImage', { href: map, x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'map' });
    const keep = ['1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'];
    [1 + T.aberration, 1, 1 - T.aberration].forEach((k, i) => {
      el('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: (T.amp * k).toFixed(2), xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' + i });
      el('feColorMatrix', { in: 'd' + i, type: 'matrix', values: keep[i], result: 'c' + i });
    });
    el('feComposite', { in: 'c0', in2: 'c1', operator: 'arithmetic', k2: 1, k3: 1, result: 'rg' });
    el('feComposite', { in: 'rg', in2: 'c2', operator: 'arithmetic', k2: 1, k3: 1 });
    svg.append(f);
    return svg;
  }

  let live = null;
  // opts.hold: 0…1, freeze the run at that point of the front's crossing and keep it there (the lab's look at a moment)
  function play(sheet, opts = {}) {
    if (reduce.matches || !wide.matches || !sheet) return;
    const hold = typeof opts.hold === 'number' ? Math.min(1, Math.max(0, opts.hold)) : null;
    if (live) live();
    const T = { ...TUNE };
    const vw = innerWidth, vh = innerHeight;
    const WHITE = hex(T.white), GOLD = hex(T.gold), PALE = hex(T.pale);
    const paper = document.documentElement.dataset.theme === 'light';

    // two layers, popovers so they're above the sheet's dimming: the glass, and over it the light. Kept apart because
    // Chromium lets a backdrop filter see nothing when anything beside it blends (the light screens onto the page).
    const sheetLayer = (cls) => {
      const l = document.createElement('div');
      l.className = cls; l.setAttribute('popover', 'manual'); l.setAttribute('aria-hidden', 'true'); l.inert = true;
      l.style.cssText = 'position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden;pointer-events:none';
      return l;
    };
    const layer = sheetLayer('page-wave'), lights = sheetLayer('page-wave page-wave--light');
    const part = (css, into = layer) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;top:0;left:0;height:100%;' + css; into.append(d); return d; };

    // the front is part of a great ring, its centre off to the right at the key's height (opts.cy), so it leads at the
    // key and lags above and below it. sag(y): how far behind the front's lead a row is.
    const R = Math.max(200, T.curve), cy = typeof opts.cy === 'number' ? opts.cy : vh / 2;
    const sag = (y) => { const d = Math.abs(y - cy); return d >= R ? R : R - Math.sqrt(R * R - d * d); };
    const lag = Math.max(sag(0), sag(vh));
    const ring = (x0, inner, outer) => `radial-gradient(circle at ${x0}px ${cy}px, ${inner}, ${outer})`;
    const masked = (m) => `mask-image:${m};-webkit-mask-image:${m};`;
    const bf = (v) => `backdrop-filter:${v};-webkit-backdrop-filter:${v};`;
    // the glass under the front, and the wake of blur behind it, back toward the sheet
    const gw = T.lens + lag, gc = T.lens / 2 + R;   // the glass's box, and the ring's centre in it
    const id = 'pw-lens-' + Math.random().toString(36).slice(2, 7);
    const svg = bends ? lensFilter(id, gw, vh, lensMap(gw, vh, gc, cy, R, T.lens, T.wobble), T) : null;
    const ww = T.wake + lag;
    const wake = part(`width:${ww}px;${bf(`blur(${T.wakeBlur}px)`)}${masked(`radial-gradient(circle at ${R}px ${cy}px, transparent ${R - T.wake}px, #000 ${R - 12}px, transparent ${R + 4}px)`)}`);
    const glass = part(`width:${gw}px;${bf(bends ? `url(#${id}) blur(${T.blur}px)` : `blur(${T.blur}px)`)}${masked(`radial-gradient(circle at ${gc}px ${cy}px, transparent ${R - T.lens / 2}px, #000 ${R - T.lens * 0.2}px, #000 ${R + T.lens * 0.2}px, transparent ${R + T.lens / 2}px)`)}`);
    // the light on the front: a pale wash ahead, a soft white core, gold behind, uneven down its height
    const span = T.lead + T.tail + lag, lc = T.lead + R;
    const mask = unevenMask();
    const glow = part(`width:${span}px;mix-blend-mode:${paper ? 'normal' : 'screen'};mask-image:${mask};mask-size:100% 100%;-webkit-mask-image:${mask};-webkit-mask-size:100% 100%;
      background:radial-gradient(circle at ${lc}px ${cy}px, ${rgba(GOLD, 0)} ${R - T.tail}px, ${rgba(GOLD, 0.28)} ${R - T.tail * 0.45}px, ${rgba(GOLD, 0.6)} ${R - 40}px, ${rgba(WHITE, 0.7)} ${R - 6}px, ${rgba(PALE, 0.3)} ${R + 26}px, ${rgba(PALE, 0)} ${R + T.lead}px)`, lights);
    // the sparks
    const dpr = Math.min(2, devicePixelRatio || 1), cv = document.createElement('canvas');
    cv.width = vw * dpr; cv.height = vh * dpr; cv.style.cssText = `position:absolute;inset:0;width:${vw}px;height:${vh}px;mix-blend-mode:${paper ? 'normal' : 'screen'}`;
    lights.append(cv);
    const cx = cv.getContext('2d'); cx.scale(dpr, dpr);
    const sparks = Array.from({ length: Math.round(T.sparks) }, () => ({
      x: Math.random() * vw, y: Math.random() * vh, born: null, life: 350 + Math.random() * 650,
      vx: -(0.02 + Math.random() * 0.1), vy: (Math.random() - 0.5) * 0.05, s: T.sparkSize * (0.5 + Math.random()), c: Math.random() < 0.5 ? WHITE : PALE,
    }));
    // the colour left on the sheet's edge
    const rim = document.createElement('div');
    rim.className = 'page-wave__rim'; rim.setAttribute('aria-hidden', 'true');
    rim.style.cssText = `position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:10;opacity:0;mask-image:${mask};mask-size:100% 100%;-webkit-mask-image:${mask};-webkit-mask-size:100% 100%;
      background:linear-gradient(90deg, ${rgba(GOLD, 0.55 * T.rim)}, ${rgba(PALE, 0.22 * T.rim)} ${T.rimWidth * 0.45}px, ${rgba(PALE, 0)} ${T.rimWidth}px);
      box-shadow:inset 1.5px 0 0 ${rgba(WHITE, T.hairline)}, inset 0 1.5px 0 ${rgba(PALE, T.hairline * 0.6)}`;

    if (svg) document.body.append(svg);
    document.body.append(layer, lights);
    try { layer.showPopover(); lights.showPopover(); } catch (e) { layer.remove(); lights.remove(); svg?.remove(); return; }
    sheet.append(rim);

    let t0 = 0, raf = 0, last = 0;
    const from = vw, to = -T.lens / 2 - lag, ms = Math.max(1, T.travel);
    const ease = (t) => 1 - Math.pow(1 - t, T.power);
    const end = (keepRim) => {
      cancelAnimationFrame(raf); layer.remove(); lights.remove(); svg?.remove();
      if (!keepRim) rim.remove();
      if (live === stop) live = null;
    };
    const stop = () => end(false);
    live = stop;
    const frame = (now) => {
      if (!sheet.open) return end(false);
      if (!t0) t0 = now;
      const t = hold == null ? now - t0 : hold * ms, p = Math.min(1, t / ms), f = from + (to - from) * ease(p);
      const env = 1 - smooth(0.7, 1, p);
      // the boxes ride with the front's lead. Moved by left, not translate: Chromium lays a backdrop filter's map out
      // where the box would be untransformed, so a translated glass bends nothing
      glass.style.left = `${f - T.lens / 2}px`; wake.style.left = `${f}px`; glow.style.left = `${f - T.lead}px`;
      glass.style.opacity = env.toFixed(3); wake.style.opacity = env.toFixed(3);
      glow.style.opacity = (T.glow * env).toFixed(3);
      // sparks are born as the front reaches them, drift on after it and fade
      const dt = last ? now - last : 16; last = now;
      cx.clearRect(0, 0, vw, vh);
      for (const s of sparks) {
        if (s.born == null) { if (f + sag(s.y) <= s.x + 20) s.born = now; else continue; }
        const age = (now - s.born) / s.life;
        if (age >= 1) continue;
        s.x += s.vx * dt; s.y += s.vy * dt;
        cx.globalAlpha = Math.sin(Math.PI * age) * env; cx.fillStyle = `rgb(${s.c[0]} ${s.c[1]} ${s.c[2]})`;
        cx.beginPath(); cx.arc(s.x, s.y, s.s, 0, 6.283); cx.fill();
      }
      // the sheet's edge takes the colour as soon as it moves, and keeps it, fading after the front has gone
      rim.style.opacity = (1 - smooth(0, T.rimFade, t - ms * 0.6)).toFixed(3);
      // the wave never shows over the sheet: each part is cut off at its edge (not the layer as a whole: a clip there
      // would make the layer the glass's backdrop, and it would bend nothing)
      const left = sheet.getBoundingClientRect().left;
      const cut = (el, x, w) => { el.style.clipPath = `inset(0 ${Math.min(w, Math.max(0, x + w - left))}px 0 0)`; };
      cut(glass, f - T.lens / 2, gw); cut(wake, f, ww); cut(glow, f - T.lead, span); cut(cv, 0, vw);
      if (hold != null) { raf = requestAnimationFrame(frame); return; }   // held: stays as it is until the next run
      if (p >= 1 && t - ms * 0.6 >= T.rimFade) return end(false);
      if (p >= 1 && layer.isConnected) { layer.remove(); lights.remove(); svg?.remove(); }   // the front's gone; the rim fades on
      raf = requestAnimationFrame(frame);
    };
    frame(performance.now()); t0 = 0; last = 0;
  }
  window.PageWave = { DEFAULTS, TUNE, normalize, activeConfig, play, stop: () => live && live(), bends };
})();
