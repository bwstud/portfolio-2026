/* Dissolve: a panel crumbles into particles that fall upward, slowly at first and then in a rush.
   Used by the cover when Recent Work is pressed, and tuned in experiments/dissolve-lab/.

   The panel's upper edge gives way grain by grain, starting in a few places at random and slowly at first. No two
   places go alike: where it starts, how deep it gets and which grains hold out all come from noise, so the edge
   looks worn away and never scooped. Crumbs come off wherever a grain goes and are pulled upward, as if gravity
   had turned over; the pull strengthens as it goes. At the rush threshold nothing pops: the same crumbling speeds
   up sharply and eats through whatever is left.
   What is left of the panel is a CSS clip path, redrawn as it goes. The particles are drawn on a canvas above the page.

   Dissolve.run(panel, config, { onDone, hold }) starts it and returns { restore() }.
   Dissolve.activeConfig() is the version the Dissolve Lab marked active (dissolve-versions.js), over DEFAULTS. */
(() => {
  const DEFAULTS = {
    // the rest of the cover's exit, which the cover itself plays (index.html, "leaving"); all in ms from the press.
    // The sand has no setting: it is gone the instant the key is pressed.
    textDelay: 0,        // when the sentence starts to rise away
    keyDelay: 60,        // when the Recent Work key starts to rise away
    textOut: 320,        // how long each takes to rise and fade
    rise: 56,            // how far they rise, px
    // the panel
    delay: 0,            // when the panel starts to crumble
    bites: 7,            // about how many places the upper edge starts to crumble
    stagger: 380,        // ms over which those places begin, at random
    popAt: 820,          // ms from the press until the crumbling starts to rush
    rush: 240,           // ms the rush takes to eat through everything left
    rushCurve: 2,        // how the rush builds: 1 is steady, higher starts gently and ends fast
    curve: 3,            // how late the crumbling gathers speed: 1 is steady, higher holds back longer
    reach: 0.8,          // how deep the crumbling gets by the rush, as a share of the panel's height
    crumbs: 9,           // how many particles the panel sheds as it goes
    gravityStart: 60,    // upward pull at the press, px/s²
    gravityEnd: 5200,    // upward pull from the rush on
    gravityCurve: 3,     // how late the pull builds
    drift: 26,           // sideways wander of a crumb, px/s
    size: 1.9,           // particle size, px
    life: 680,           // how long a crumb lasts before the rush, ms. From the rush on, none fades: each is carried up and out of the window
    after: 300,          // ms from the last of the panel until it is over (the cover then opens the work page), and never before
                         // the last crumb has left the window
  };
  // the panel's own greys only: its body, its raised parts and knurling, and now and then the grey of its printed legends
  const COLOURS = ['#212122', '#262627', '#2f2f31', '#2f2f31', '#3a3a3c', '#3a3a3c', '#48484b', '#48484b', '#5a5a5e', '#8a8a8c', '#b4b4b6'];
  const PAD = 80;        // the clip reaches this far past the panel, so its shadow is not cut off
  const CELL = 2;        // the panel gives way in grains this size, px
  const SET = ['clipPath', 'webkitClipPath', 'visibility', 'pointerEvents'];

  function activeConfig() {
    const store = window.DISSOLVE_VERSIONS;
    const version = store && store.versions && store.versions.find((v) => v.id === store.active);
    return { ...DEFAULTS, ...(version ? version.config : {}) };
  }

  // value noise, 0 to 1, smooth between whole numbers; each call to noise() makes a different field
  function noise() {
    const seed = Math.random() * 1e4;
    const h = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const top = h(xi, yi) + (h(xi + 1, yi) - h(xi, yi)) * sx, bot = h(xi, yi + 1) + (h(xi + 1, yi + 1) - h(xi, yi + 1)) * sx;
      return top + (bot - top) * sy;
    };
  }

  function run(panel, config, { onDone, hold } = {}) {
    const c = { ...DEFAULTS, ...config };
    const r = panel.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const zoom = r.width / (panel.offsetWidth || r.width);           // the cover scales the panel with zoom; the clip path is in the panel's own px
    const cols = Math.max(1, Math.ceil(r.width / CELL)), rows = Math.max(1, Math.ceil(r.height / CELL)), motes = [];
    // each column: when its top starts to go, and how deep it gets by the rush. Both wander along the edge, coarsely
    // (about one start per "bite") and finely, so the edge gives way in patches of no particular shape.
    // A panel narrower than the cover's desktop one gets fewer places, so they keep their size.
    const starts = noise(), depths = noise(), places = Math.max(1, c.bites * Math.min(1, r.width / 456)), span = Math.min(c.stagger, c.popAt * 0.9);
    const delay = new Float32Array(cols), reach = new Float32Array(cols);
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < cols; i++) {
      const u = i / cols * places;
      delay[i] = 0.5 * starts(u, 0) + 0.3 * starts(u * 3.1, 9) + 0.2 * starts(u * 8.3, 21);
      lo = Math.min(lo, delay[i]); hi = Math.max(hi, delay[i]);
      const deep = 0.7 * depths(u * 1.7, 0) + 0.3 * depths(u * 4.3, 5), sharp = Math.max(0, Math.min(1, (deep - 0.25) / 0.5));
      reach[i] = r.height * c.reach * (0.15 + 1.7 * sharp * sharp * (3 - 2 * sharp));   // some places barely go, others go deep
    }
    for (let i = 0; i < cols; i++) delay[i] = span * (delay[i] - lo) / (hi - lo || 1);   // the first place goes at the press
    // each cell: how readily it gives way. Soft patches go ahead of the front and hard ones hold out behind it.
    const lumps = noise(), give = new Float32Array(cols * rows), left = new Uint8Array(cols * rows).fill(1);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i * CELL, y = j * CELL;
      give[j * cols + i] = 0.25 + 1.3 * (0.5 * lumps(x / 34, y / 34) + 0.3 * lumps(x / 11 + 40, y / 11) + 0.2 * Math.random());
    }
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    document.body.append(cv);
    const ctx = cv.getContext('2d');
    const ps = panel.style;
    ps.pointerEvents = 'none';

    let gone = false, done = false, raf = 0, last = 0;
    const start = performance.now();
    const mote = (x, y) => motes.push({
      x: r.left + x, y: r.top + y, vx: (Math.random() - 0.5) * c.drift, vy: (Math.random() - 0.3) * 14,
      size: c.size * (0.55 + Math.random() * 0.9), life: 0, span: c.life * (0.65 + Math.random() * 0.7), lift: 0.6 + Math.random() * 0.9,
      c: COLOURS[Math.random() * COLOURS.length | 0],
    });
    const px = (v) => +(v / zoom).toFixed(2);
    // what is left of the panel, as a clip path: one rectangle per run of cells in each row. Runs at the panel's
    // edges carry on outward by PAD, so its shadow stays with it.
    function clip() {
      let d = '';
      for (let j = 0; j < rows; j++) {
        const y0 = j ? j * CELL : -PAD, y1 = j === rows - 1 ? r.height + PAD : (j + 1) * CELL + 0.5;   // rows overlap a little, so no seams show
        for (let i = 0; i < cols; i++) {
          if (!left[j * cols + i]) continue;
          const from = i; while (i + 1 < cols && left[j * cols + i + 1]) i++;
          const x0 = from ? from * CELL : -PAD, x1 = i === cols - 1 ? r.width + PAD : (i + 1) * CELL;
          d += `M${px(x0)} ${px(y0)}H${px(x1)}V${px(y1)}H${px(x0)}Z`;
        }
      }
      ps.clipPath = ps.webkitClipPath = `path('${d || 'M0 0'}')`;
    }

    function step(t, dt) {                                           // t: ms since the start; dt: ms since the last step
      const u = Math.min(1, t / c.popAt);
      if (!gone) {
        const rushing = Math.max(0, Math.min(1, (t - c.popAt) / c.rush)), rushK = Math.pow(rushing, c.rushCurve);
        const shed = [];
        for (let i = 0; i < cols; i++) {
          const k = Math.max(0, Math.min(1, (t - delay[i]) / (c.popAt - delay[i])));
          const front = reach[i] * Math.pow(k, c.curve);               // the slow part: how far this column has crumbled
          if (front <= 0 && !rushK) continue;
          for (let j = 0; j < rows; j++) {
            const n = j * cols + i;
            if (!left[n]) continue;
            const depth = front * give[n];
            // the rush carries the front on from there until nothing is left
            if ((j + 0.5) * CELL < depth + (r.height + CELL - depth) * rushK) { left[n] = 0; shed.push(n); }
          }
        }
        // crumbs come off wherever the panel has just gone
        const per = c.crumbs * CELL * CELL / 50, keep = Math.min(1, 700 / (shed.length * per || 1));
        for (const n of shed) {
          for (let m = per * keep; m > 0; m--) {
            if (m < 1 && Math.random() > m) break;
            mote((n % cols + Math.random()) * CELL, ((n / cols | 0) + Math.random()) * CELL);
          }
        }
        if (shed.length) clip();
        if (rushing >= 1) { gone = true; ps.visibility = 'hidden'; }  // eaten through
      }
      const g = c.gravityStart + (c.gravityEnd - c.gravityStart) * Math.pow(u, c.gravityCurve), s = dt / 1000;
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        // before the rush a crumb fades as it goes; from the rush on it keeps the light it has and is carried out of the window
        if (t < c.popAt) m.life += dt;
        m.vy -= g * m.lift * s; m.vx *= 0.985; m.x += m.vx * s; m.y += m.vy * s;
        const out = m.y < -10 || m.x < -10 || m.x > innerWidth + 10;
        if (out || m.life > m.span) { motes[i] = motes[motes.length - 1]; motes.pop(); }
      }
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const m of motes) {
        const k = 1 - m.life / m.span, z = m.size * (0.5 + 0.5 * k);
        ctx.globalAlpha = Math.min(1, k * 2.2); ctx.fillStyle = m.c;
        ctx.fillRect(m.x - z / 2, m.y - z / 2, z, z);
      }
    }
    function frame(now) {
      const t = (now - start) * (api.rate || 1) - c.delay;
      if (t < 0) { raf = requestAnimationFrame(frame); return; }      // not yet
      step(t, Math.min(50, t - last)); last = t;
      draw();
      // over once the panel has gone, its time after has passed and every crumb has left the window (a few seconds at
      // most, if one were somehow held up). Ending with crumbs still in the air froze them there while the work page loaded.
      const end = c.popAt + c.rush + c.after;
      if (t >= end && (!motes.length || t >= end + 3000)) { done = true; onDone && onDone(); return; }
      raf = requestAnimationFrame(frame);
    }
    const api = {
      rate: 1,                                                       // the lab slows this down to study the motion
      restore() {                                                    // put the panel back as it was
        cancelAnimationFrame(raf); cv.remove();
        for (const p of SET) ps[p] = '';
      },
      get done() { return done; },
    };
    if (hold) { for (let t = 16; t <= hold - c.delay; t += 16) step(t, 16); draw(); }   // frozen partway, for screenshots
    else raf = requestAnimationFrame(frame);
    return api;
  }

  window.Dissolve = { DEFAULTS, activeConfig, run };
})();
