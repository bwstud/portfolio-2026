/* The Open project key's wave. Pressed, a wave of light runs across the key from right to left, ahead of the project
   sheet sliding in behind it: white at its front, gold just behind, a wash of pale yellow trailing off. As the front
   passes, it bends the key like a lens: the strip under it swells and what's beneath is pushed out from its middle.
   It starts on the press itself, with no gathering first. After Distortion waves (libraries.dev/waves, MIT), done
   without WebGL: the key is copied into thin upright strips, and each strip is swelled and shifted on its own.

   The copies sit in a popover, so they're above the sheet's dimming; the sheet covers them as it arrives (they're
   cut off at its edge each frame). If it never reaches them, they fade back to the key beneath.

   Its numbers are tuned in the Button Lab (Open project wave) and saved in key-wave-versions.js; the version named
   "active" there is the one the site uses.

   KeyWave.play(key, sheet)    run the wave on a key; sheet is the dialog it opens, or anything with .open and
                               getBoundingClientRect() (the lab's stand-in), or nothing
   KeyWave.TUNE                the live settings, the active version's (the lab changes them as its faders move)
   KeyWave.DEFAULTS, normalize(c), activeConfig() */
(() => {
  const DEFAULTS = {
    ms: 340,          // the run: the front's crossing and the light fading
    power: 3,         // how hard the front slows as it goes (the ease-out's power; 1 is an even pace)
    start: 20,        // px past the key's right edge where the front starts
    end: 90,          // px past its left edge where it ends (room for the trailing light to clear)
    hold: 450,        // ms the key stays lit after the wave, for the sheet to cover it, before it fades to the key beneath
    strip: 3,         // px, the width of each strip the key is cut into
    reach: 16,        // px, the lens's half-width
    swell: 0.14,      // how much the key swells under the front (0.14 = 14% taller)
    push: 3,          // px, how far the lens pushes what's under it out from its middle
    ripple: 0.025,    // the swell's ripple trailing behind the front
    light: 1,         // the light's strength
    width: 1,         // the light band's width, as a multiple
    halo: 0.7,        // the light spilling past the key's edges, at the front, on a dark ground
    haloPaper: 0.35,  // the same on paper (light mode)
    white: '#ffffff', gold: '#ffc44a', pale: '#ffeea8',
  };
  const normalize = (c) => { const out = { ...DEFAULTS }; if (c && typeof c === 'object') for (const k in DEFAULTS) if (c[k] != null && typeof c[k] === typeof DEFAULTS[k]) out[k] = c[k]; return out; };
  function activeConfig() {
    const store = window.KEY_WAVE_VERSIONS, v = store && Array.isArray(store.versions) && store.versions.find((x) => x.id === store.active);
    return normalize(v && v.config);
  }
  const TUNE = activeConfig();

  const M = 24;   // px of room round the key, for its shadow, the swell and the halo
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hex = (h) => { const v = parseInt(String(h).replace('#', ''), 16) || 0; return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
  const rgba = (c, a) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${Math.min(1, Math.max(0, a)).toFixed(3)})`;

  let live = null;   // one wave at a time
  function play(key, sheet) {
    if (reduce.matches || !key || !key.isConnected) return;
    if (live) live();
    const T = { ...TUNE };   // a run keeps the settings it started with
    const r = key.getBoundingClientRect(), w = r.width, h = r.height;
    if (!w || !h) return;
    const face = key.querySelector(':scope > span') || key;
    const radius = getComputedStyle(face).borderRadius;
    const hover = key.matches(':hover');
    const paper = !!key.closest('.vk-light') || (document.documentElement.dataset.theme === 'light' && !key.closest('.vk-dark'));
    const WHITE = hex(T.white), GOLD = hex(T.gold), PALE = hex(T.pale);
    const W = w + 2 * M, H = h + 2 * M, step = Math.max(1, T.strip);

    const layer = document.createElement('div');
    layer.className = 'key-wave matte' + (paper ? ' matte--light vk-light' : '');
    layer.setAttribute('popover', 'manual');
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    layer.style.cssText = `position:fixed;inset:auto;left:${r.left - M}px;top:${r.top - M}px;width:${W}px;height:${H}px;margin:0;padding:0;border:0;background:none;overflow:visible;pointer-events:none;color:inherit`;

    // the strips: fixed windows onto the key; inside each, the key moves (the lens), so neighbours never part
    const strips = [];
    const cut = [];
    for (let x = 0; x < W; x += step) cut.push(x);
    cut.push(W);
    for (let i = 0; i < cut.length - 1; i++) {
      const x0 = cut[i], x1 = cut[i + 1];
      const win = document.createElement('div'), inner = document.createElement('div'), copy = key.cloneNode(true), glow = document.createElement('div');
      win.style.cssText = `position:absolute;inset:0;clip-path:inset(0 ${W - x1}px 0 ${x0}px)`;
      inner.style.cssText = `position:absolute;inset:0;transform-origin:0 ${M + h / 2}px;will-change:transform`;
      copy.removeAttribute('id'); copy.removeAttribute('aria-label'); copy.removeAttribute('aria-haspopup'); copy.tabIndex = -1;
      copy.classList.toggle('is-hover', hover);
      copy.style.cssText = `position:absolute;left:${M}px;top:${M}px;width:${w}px;height:${h}px;margin:0`;
      glow.style.cssText = `position:absolute;left:${M}px;top:${M}px;width:${w}px;height:${h}px;border-radius:${radius};background:var(--kw-light);mix-blend-mode:plus-lighter`;
      inner.append(copy, glow); win.append(inner); layer.append(win);
      strips.push({ inner, c: (x0 + x1) / 2 - M });   // the strip's middle, from the key's left edge
    }
    const halo = document.createElement('div');
    halo.style.cssText = `position:absolute;top:${M - 10}px;left:0;width:36px;height:${h + 20}px;margin-left:-18px;border-radius:50%;filter:blur(7px);mix-blend-mode:${paper ? 'normal' : 'plus-lighter'};background:radial-gradient(closest-side, ${rgba(WHITE, 0.9)}, ${rgba(GOLD, 0.7)} 45%, ${rgba(PALE, 0)})`;
    layer.append(halo);

    document.body.append(layer);
    try { layer.showPopover(); } catch (e) { layer.remove(); return; }

    let t0 = 0;   // set by the first frame that paints: opening the sheet can hold the page up for a frame or more
    const from = w + T.start, to = -T.end, ms = Math.max(1, T.ms), bw = T.width;
    const ease = (t) => 1 - Math.pow(1 - t, T.power);
    let raf = 0;
    const end = () => { cancelAnimationFrame(raf); layer.remove(); if (live === end) live = null; };
    live = end;
    const frame = (now) => {
      if (sheet && !sheet.open) return end();
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / ms);
      const f = from + (to - from) * ease(p);   // the front, from the key's left edge
      const env = 1 - smooth(0.55, 1, p);         // the light's strength

      for (const s of strips) {
        const d = (s.c - f) / T.reach, bulge = Math.exp(-d * d);
        const trail = s.c > f ? Math.sin((s.c - f) / 7) * Math.exp(-(s.c - f) / 28) : 0;
        const sy = 1 + (T.swell * bulge + T.ripple * trail) * env;
        const dx = T.push * 2.33 * d * bulge * env;   // d·e^(−d²) peaks at 0.43
        s.inner.style.transform = `translateX(${(-dx).toFixed(2)}px) scaleY(${sy.toFixed(4)})`;
      }
      const a = env * T.light, at = (px) => `${(f + px * bw).toFixed(1)}px`;
      layer.style.setProperty('--kw-light', `linear-gradient(90deg, ${rgba(PALE, 0)} ${at(-16)}, ${rgba(PALE, 0.45 * a)} ${at(-6)}, ${rgba(WHITE, 0.95 * a)} ${at(-1)}, ${rgba(GOLD, 0.85 * a)} ${at(5)}, ${rgba(GOLD, 0.5 * a)} ${at(14)}, ${rgba(PALE, 0.25 * a)} ${at(30)}, ${rgba(PALE, 0)} ${at(70)})`);
      halo.style.translate = `${M + f}px 0`;
      halo.style.opacity = Math.min(1, (paper ? T.haloPaper : T.halo) * env * smooth(-30, 0, f) * (1 - smooth(w, w + 20, f))).toFixed(3);
      // the key stays lit, above the dimming, until the sheet covers it; if it doesn't, it fades back to the key beneath
      const after = now - t0 - ms;
      layer.style.opacity = (1 - smooth(T.hold, T.hold + 150, after)).toFixed(3);

      // the sheet covers the wave as it arrives: from the right (wide windows) or from below (phones)
      if (sheet) {
        const sr = sheet.getBoundingClientRect(), lr = layer.getBoundingClientRect();
        const right = sr.left > 0.5 ? Math.max(0, lr.right - sr.left) : 0, bottom = sr.left > 0.5 ? 0 : Math.max(0, lr.bottom - sr.top);
        if (right >= W || bottom >= H) return end();
        layer.style.clipPath = right || bottom ? `inset(0 ${right}px ${bottom}px 0)` : '';
      }
      if (after >= T.hold + 150) return end();
      raf = requestAnimationFrame(frame);
    };
    frame(performance.now());   // laid out now, on the press; its clock starts at the first frame painted
    t0 = 0;
  }
  window.KeyWave = { DEFAULTS, TUNE, normalize, activeConfig, play };
})();
