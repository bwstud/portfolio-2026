/* Section reveal: a page's sections alternate between light and coloured grounds, and the change from one to the next is a
   soft, shaped gradient pushed up through the view by the scroll. The shape points the way the scroll goes: on the way
   down the page every edge points down, its middle trailing below its sides; on the way back up every edge points up.
   Into colour it is narrow (width), into light wide (bowlWidth): the "alternate" shape. The edge
   between them is a wide gradient with a tint in it, close to the coloured side, like light through coloured glass.

   One canvas, behind the scrolling content, paints every ground. The sections themselves are transparent; each gets
   data-tone="light" or "colour" for the page's CSS to set its ink, and is-in once the scroll has brought it far enough up,
   which fades its words in out of a blur.

   SectionReveal.mount(scroller, { sections, layer, config }) — scroller is the element that scrolls (or window), sections
   its sections in order, layer the positioned element the canvas is laid in (behind the scroller; by default the
   scroller's parent, or the page for window). It returns { apply(config), update(), go(dir), settle(), speed(k), destroy() }.
   With step on, the wheel, a swipe and the keys (arrows, Page Up/Down, Space, Home, End) carry the view from one stop to
   the next: the very top, each section's top, and stops down through a section taller than the view. to(section) glides
   to one. opts.keys is where the keys are heard (the scroller by default). The layer gets data-ground, the ground under
   the middle of the view, for words that sit over several sections. go(1) / go(-1) does the same and returns
   a promise for the trip (null when there's nowhere to go); speed(4) makes every trip four times as long.
   SectionReveal.activeConfig() is the version the Reveal Lab has put on the site (section-reveal-versions.js); CONFIG is
   what a version leaves unset. */
(function () {
  'use strict';
  const CONFIG = {
    light: '#f2f1ec', colour: '#141514', tint: '#26361f',   // the two grounds, and the tint in the edge between them
    tintStrength: 1,      // 0 the edge is a plain blend of the two grounds, 1 it passes through the tint
    tintAt: 0.3,          // where the tint sits across the edge: 0 at the coloured side, 1 at the light side
    first: 'colour',      // the first section's ground; after that they alternate (a section's own data-tone wins)
    shape: 'alternate',   // alternate: a hill into colour and a bowl into light; or always 'hill', 'bowl' or 'flat'
    amp: 0.45,            // how far the middle of the shape leads (hill) or lags (bowl), at most, in view heights
    width: 0.26,          // how wide a hill is, in view widths
    bowlWidth: 0.55,      // how wide a bowl is: wider, so it reads as a basin rather than a V
    swell: 1.2,           // how the shape grows and settles on its way up: higher keeps it flat for longer at the ends
    soft: 0.4,            // how deep the gradient edge is, in view heights
    lead: 0,              // the edge runs ahead of the section's top by this many view heights (below 0, it trails)
    grain: 1.5,           // a little noise so a dark gradient doesn't band, in 1/255 steps
    words: 1,             // 1 a section's words fade in out of a blur as it comes up; 0 they are always there
    wordsAt: 0.7,         // ... once the section's top is this far up the view (0 the bottom, 1 the top)
    wordsBlur: 10,        // ... from this blur, px
    wordsMs: 700,         // ... taking this long
    step: 1,              // 1 each scroll gesture carries the view to the next or previous section, one whole change; 0 it scrolls freely
    stepMs: 1100,         // ... and the trip takes this long
    stepEase: 'inOut',    // ... easing in and out ('inOut'), or setting off at speed and settling ('out')
  };

  const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
  const MAXB = 6;
  const FRAG = `
    precision highp float;
    uniform vec2 uRes; uniform float uDpr; uniform int uN;
    uniform vec3 uCol[${MAXB + 1}];
    uniform vec4 uB[${MAXB}];          // the edge's line (px from the top), the shape's height (px, + the middle leads), its width (view widths), the coloured side (1 below, 0 above)
    uniform vec3 uTint; uniform float uTintK, uTintAt, uSoft, uGrain;
    float bump(float x, float w) { float d = (x - 0.5) / w; return exp(-d * d); }
    vec3 ramp(vec3 a, vec3 b, float u, float colourBelow) {
      float tp = colourBelow > 0.5 ? 1.0 - uTintAt : uTintAt;          // the tint's place, measured from the coloured side
      tp = clamp(tp, 0.001, 0.999);
      vec3 t = mix(mix(a, b, tp), uTint, uTintK);
      return u < tp ? mix(a, t, smoothstep(0.0, tp, u)) : mix(t, b, smoothstep(tp, 1.0, u));
    }
    void main() {
      vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
      float x = px.x / uRes.x;
      vec3 col = uCol[0];
      for (int i = 0; i < ${MAXB}; i++) {
        if (i >= uN) break;
        vec4 b = uB[i];
        float g = bump(x, b.z), dg = -2.0 * (x - 0.5) / (b.z * b.z) * g / uRes.x;   // the shape, and its slope per px
        float y = b.x - b.y * (g - 0.5), slope = -b.y * dg;
        float d = (px.y - y) / sqrt(1.0 + slope * slope);                  // across the edge, not straight down, so its sides stay as soft as its middle
        col = ramp(col, uCol[i + 1], clamp(d / uSoft + 0.5, 0.0, 1.0), b.w);
      }
      float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      gl_FragColor = vec4(col + (n - 0.5) * uGrain / 255.0, 1.0);
    }`;

  const hex = (h) => { const n = parseInt(String(h).replace('#', '').padEnd(6, '0').slice(0, 6), 16) || 0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

  let styled = false;
  function style() {
    if (styled) return; styled = true;
    const s = document.createElement('style');
    s.textContent = `
      .sr-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; z-index: 0; }
      .sr-canvas.is-fixed { position: fixed; }
      .sr-section > * { transition: opacity var(--sr-ms, 700ms) cubic-bezier(0.23, 1, 0.32, 1), filter var(--sr-ms, 700ms) cubic-bezier(0.23, 1, 0.32, 1); }
      .sr-words .sr-section:not(.is-in) > * { opacity: 0; filter: blur(var(--sr-blur, 10px)); }
      @media (prefers-reduced-motion: reduce) { .sr-words .sr-section:not(.is-in) > * { filter: none; } }`;
    document.head.appendChild(s);
  }

  function mount(scroller, opts = {}) {
    style();
    const win = scroller === window || scroller === document.documentElement;
    const layer = opts.layer || (win ? document.body : scroller.parentElement);
    const sections = Array.from(opts.sections || (win ? document : scroller).querySelectorAll('section'));
    let cfg = Object.assign({}, CONFIG, opts.config);
    const canvas = document.createElement('canvas');
    canvas.className = 'sr-canvas' + (win ? ' is-fixed' : '');
    canvas.setAttribute('aria-hidden', 'true');
    layer.insertBefore(canvas, layer.firstChild);
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
    sections.forEach((s) => s.classList.add('sr-section'));

    let prog = null, loc = {};
    if (gl) {
      const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('section-reveal', gl.getShaderInfoLog(o)); return o; };
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const ap = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
      for (const n of ['uRes', 'uDpr', 'uN', 'uCol', 'uB', 'uTint', 'uTintK', 'uTintAt', 'uSoft', 'uGrain']) loc[n] = gl.getUniformLocation(prog, n);
    }

    // each section's ground: its own data-tone, or alternating from the first
    const tones = () => sections.map((s, i) => s.dataset.srTone || (((i % 2 === 0) === (cfg.first !== 'light')) ? 'colour' : 'light'));
    let W = 0, H = 0, dpr = 1, queued = false;
    // which way the view is travelling: a hill leads the way it goes, up through the view on the way down the page, down
    // through it on the way back up. turn eases between 1 and -1 so a reversal part way through a change doesn't snap.
    let lastY = null, heading = 1, turn = 1, turnAt = 0;
    function size() {
      const r = win ? { width: innerWidth, height: innerHeight } : layer.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height); dpr = Math.min(devicePixelRatio || 1, 1.5);   // a soft gradient needs few pixels
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function draw() {
      queued = false;
      const t = tones(), top0 = win ? 0 : layer.getBoundingClientRect().top;
      const view = win ? { top: 0, h: innerHeight } : (() => { const r = scroller.getBoundingClientRect(); return { top: r.top - top0, h: r.height }; })();
      const vh = view.h, soft = cfg.soft * vh, reach = soft + cfg.amp * vh;
      const sy = win ? scrollY : scroller.scrollTop, nowT = performance.now();
      if (lastY !== null && Math.abs(sy - lastY) > 0.5) heading = sy > lastY ? 1 : -1;
      lastY = sy;
      turn += (heading - turn) * Math.min(1, Math.min(32, nowT - turnAt) / 120); turnAt = nowT;
      if (Math.abs(heading - turn) < 0.01) turn = heading; else update();
      const edges = [];
      let above = 0;
      for (let i = 1; i < sections.length; i++) {
        let b = sections[i].getBoundingClientRect().top - top0 - cfg.lead * vh;     // the edge's line, in the layer
        const y = b - view.top;                                                      // ... and in the view
        let p;
        if (cfg.step) {
          // section by section: the whole edge, gradient and all, crosses the view while the section's top rises from the
          // bottom of the view to the top, so a section at rest is all its own ground
          if (y <= 0) { above = i; continue; }
          if (y >= vh || edges.length >= MAXB) break;
          p = 1 - y / vh;
          const r = soft * 0.55;
          b = view.top + vh + r - p * (vh + 2 * r);
        } else {
          if (y < -reach) { above = i; continue; }
          if (y > vh + reach || edges.length >= MAXB) break;
          p = Math.min(1, Math.max(0, (vh + soft / 2 - y) / (vh + soft)));          // 0 as the edge comes in at the bottom, 1 as it leaves at the top
        }
        if (t[i] === t[i - 1]) continue;                                          // two of the same ground in a row: no edge to draw
        const intoColour = t[i] === 'colour';
        const kind = cfg.shape === 'alternate' ? (intoColour ? 'hill' : 'bowl') : cfg.shape;
        // alternate: whatever the grounds, the middle trails the way the view travels (points down going down, up going up);
        // a fixed 'hill' or 'bowl' keeps its own sign and only turns over with the direction
        const sign = cfg.shape === 'alternate' ? -1 : (kind === 'hill' ? 1 : -1);
        const amp = kind === 'flat' ? 0 : sign * turn * cfg.amp * vh * Math.pow(Math.sin(Math.PI * p), cfg.swell);
        edges.push([b, amp, Math.max(0.02, kind === 'bowl' ? cfg.bowlWidth : cfg.width), intoColour ? 1 : 0, i]);
      }
      // the ground under the middle of the view, for words that sit over several sections (a sticky column): data-ground on the layer
      let mid = 0;
      for (let i = 0; i < sections.length; i++) if (sections[i].getBoundingClientRect().top - top0 - view.top <= vh / 2) mid = i;
      if (layer.dataset.ground !== t[mid]) layer.dataset.ground = t[mid];
      // words: in once the section's top has come far enough up the view; out again when it drops back or leaves above
      if (cfg.words) for (let i = 0; i < sections.length; i++) {
        const r = sections[i].getBoundingClientRect(), y = r.top - top0 - view.top, bottom = r.bottom - top0 - view.top;
        sections[i].classList.toggle('is-in', y < vh * (1 - cfg.wordsAt) && bottom > vh * 0.1);
      }
      if (!gl) { layer.style.background = cfg[t[above] === 'light' ? 'light' : 'colour']; return; }
      const cols = [hex(cfg[t[above] === 'light' ? 'light' : 'colour'])];
      for (const e of edges) cols.push(hex(cfg[t[e[4]] === 'light' ? 'light' : 'colour']));
      while (cols.length < MAXB + 1) cols.push(cols[cols.length - 1]);
      const bs = new Float32Array(MAXB * 4);
      edges.forEach((e, k) => bs.set([e[0], e[1], e[2], e[3]], k * 4));
      gl.uniform2f(loc.uRes, W, H); gl.uniform1f(loc.uDpr, dpr); gl.uniform1i(loc.uN, edges.length);
      gl.uniform3fv(loc.uCol, new Float32Array(cols.flat())); gl.uniform4fv(loc.uB, bs);
      gl.uniform3fv(loc.uTint, hex(cfg.tint)); gl.uniform1f(loc.uTintK, cfg.tintStrength); gl.uniform1f(loc.uTintAt, cfg.tintAt);
      gl.uniform1f(loc.uSoft, Math.max(1, soft)); gl.uniform1f(loc.uGrain, cfg.grain);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    const update = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };

    function apply(next) {
      cfg = Object.assign({}, CONFIG, next);
      if (!cfg.step && glide) { cancelAnimationFrame(glide.raf); glide.done(); glide = null; }
      const t = tones();
      sections.forEach((s, i) => { s.dataset.tone = t[i]; });
      layer.classList.toggle('sr-words', !!cfg.words);
      layer.style.setProperty('--sr-blur', cfg.wordsBlur + 'px');
      layer.style.setProperty('--sr-ms', cfg.wordsMs + 'ms');
      if (!cfg.words) sections.forEach((s) => s.classList.remove('is-in'));
      update();
    }

    // ---- stepping: one gesture, one trip to the next stop ----
    const el = win ? document.scrollingElement : scroller;
    const target = win ? window : scroller;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const EASE = { inOut: (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out: (k) => 1 - Math.pow(1 - k, 3) };
    let glide = null, scale = 1, wheelAt = 0, wheelMag = 0, touchY = null;
    function stops() {
      const h = win ? innerHeight : scroller.clientHeight, max = el.scrollHeight - h;
      const origin = win ? -scrollY : scroller.getBoundingClientRect().top - scroller.scrollTop;
      const out = [0];
      for (const s of sections) {
        const r = s.getBoundingClientRect(), top = r.top - origin, over = r.height - h;
        out.push(top);
        if (over > 48) {   // a tall section: stops down through it, a little under a view apart, the last with its end at the bottom of the view (a sliver over is left)
          const n = Math.ceil(over / (h * 0.8));
          for (let k = 1; k <= n; k++) out.push(top + over * k / n);
        }
      }
      return [...new Set(out.map((y) => Math.round(Math.min(max, Math.max(0, y)))))].sort((a, b) => a - b);
    }
    function glideTo(y) {
      if (glide) { cancelAnimationFrame(glide.raf); glide.done(); }
      const from = el.scrollTop, ms = cfg.stepMs * scale, ease = EASE[cfg.stepEase] || EASE.inOut;
      if (still.matches || ms <= 0 || Math.abs(y - from) < 1) { el.scrollTop = y; glide = null; return Promise.resolve(); }
      return new Promise((done) => {
        const t0 = performance.now();
        let set = from;
        const tick = (now) => {
          if (Math.abs(el.scrollTop - set) > 2) { glide = null; return done(); }   // something else moved the view: give way to it
          const k = Math.min(1, (now - t0) / ms);
          el.scrollTop = set = from + (y - from) * ease(k);
          set = el.scrollTop;
          if (k < 1) glide.raf = requestAnimationFrame(tick); else { glide = null; done(); }
        };
        glide = { to: y, done, raf: requestAnimationFrame(tick) };
      });
    }
    function go(dir) {
      const at = glide ? glide.to : el.scrollTop, all = stops();
      const next = dir > 0 ? all.find((y) => y > at + 2) : all.reverse().find((y) => y < at - 2);
      return next === undefined ? null : glideTo(next);
    }
    function settle() {   // back onto the nearest stop, without a trip (after the layout changes)
      if (!cfg.step || glide) return;
      const at = el.scrollTop, near = stops().reduce((a, b) => Math.abs(b - at) < Math.abs(a - at) ? b : a, 0);
      el.scrollTop = near;
    }
    function onWheel(e) {
      if (!cfg.step || e.ctrlKey) return;
      e.preventDefault();
      const now = performance.now(), mag = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1);
      const fresh = now - wheelAt > 220 || mag > wheelMag * 1.6 + 4;   // a new gesture, not the tail of a trackpad's momentum
      wheelAt = now; wheelMag = mag;
      if (!glide && fresh && mag >= 2) go(Math.sign(e.deltaY));
    }
    const onTouchStart = (e) => { touchY = cfg.step ? e.touches[0].clientY : null; };
    const onTouchMove = (e) => { if (cfg.step && touchY !== null) e.preventDefault(); };
    const onTouchEnd = (e) => {
      if (touchY === null) return;
      const dy = touchY - e.changedTouches[0].clientY; touchY = null;
      if (!glide && Math.abs(dy) > 30) go(Math.sign(dy));
    };
    function onKey(e) {
      if (!cfg.step || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
      const k = e.key;
      let dir = 0;
      if (k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) dir = 1;
      else if (k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) dir = -1;
      else if (k === 'Home' || k === 'End') { e.preventDefault(); const all = stops(); glideTo(k === 'Home' ? all[0] : all[all.length - 1]); return; }
      if (!dir) return;
      e.preventDefault();
      if (!e.repeat || !glide) go(dir);
    }
    target.addEventListener('wheel', onWheel, { passive: false });
    target.addEventListener('touchstart', onTouchStart, { passive: true });
    target.addEventListener('touchmove', onTouchMove, { passive: false });
    target.addEventListener('touchend', onTouchEnd, { passive: true });
    const keys = opts.keys || target;   // where the keys are heard: the scroller, or something holding focus around it (a dialog)
    keys.addEventListener('keydown', onKey);
    function to(where) {   // a trip to a section (or a scroll position): stepping, it glides as a step does; otherwise it goes straight there
      const y = typeof where === 'number' ? where : where.getBoundingClientRect().top - (win ? 0 : scroller.getBoundingClientRect().top) + el.scrollTop;
      const max = el.scrollHeight - (win ? innerHeight : scroller.clientHeight);
      return glideTo(Math.round(Math.min(max, Math.max(0, y))));
    }

    const onResize = () => { size(); settle(); update(); };
    (win ? window : scroller).addEventListener('scroll', update, { passive: true });
    addEventListener('resize', onResize);
    const ro = window.ResizeObserver && !win ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(layer);
    size(); apply(cfg);

    return {
      apply, update, go, settle, to,
      speed(k) { scale = k > 0 ? k : 1; },
      destroy() {
        (win ? window : scroller).removeEventListener('scroll', update); removeEventListener('resize', onResize); ro && ro.disconnect(); canvas.remove();
        if (glide) cancelAnimationFrame(glide.raf);
        target.removeEventListener('wheel', onWheel); target.removeEventListener('touchstart', onTouchStart);
        target.removeEventListener('touchmove', onTouchMove); target.removeEventListener('touchend', onTouchEnd); keys.removeEventListener('keydown', onKey);
      },
    };
  }

  function activeConfig() {
    const store = window.SECTION_REVEAL_VERSIONS;
    const v = store && store.versions.find((x) => x.id === store.active);
    return Object.assign({}, CONFIG, v && v.config);
  }

  window.SectionReveal = { CONFIG, mount, activeConfig };
})();
