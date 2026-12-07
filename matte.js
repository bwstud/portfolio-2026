/* Behaviour for the Matte system (matte.css). Call Matte.init(root) once the markup is in place.
   - .m-knob[role=slider]  data-min, data-max, data-step, data-value, data-ticks. Fires "input"; read el.value.
   - .m-switch[role=switch], .m-rocker[role=switch] flip aria-checked and fire "change".
   - .m-key[data-latch], .m-push flip aria-pressed and fire "change".
   - .m-meter               data-segments, data-hot; set its level with Matte.meter(el, 0..1).
   - .m-bank, .m-seg        role=radiogroup holding role=radio buttons; one choice at a time, arrow keys move it.
   - [role=tablist]         tabs show the panel named by aria-controls.
   - .m-knob[data-options]  a rotary select: "A|B|C"; read el.option; data-for names an element to write it to.
   - .m-pop[popover]        positioned under its popovertarget. dialog.m-dialog opens from [data-dialog=id]; [data-close] closes.
   - .m-scrub[data-for=id]  a scrubber for the video with that id: a play and pause key, a slot lit as far as the film
                            has played between two reels, a counter and a key back to zero. Matte.scrub(el, video) does the same by script and returns
                            { bind(video) } to hand it another film. Add .m-scrub--float, inside a .m-scrub-host, to lay it over the picture.
   - [data-tip]             a tooltip. .m-number [data-step] steps its input. Matte.toast(text) shows a toast.
   - Matte.show(el) / Matte.leave(el)  bring a part with .m-appear in, and send it off (matte.css, "Coming and going").
   - .m-key, .m-knob, .m-switch, .m-push, .m-rocker, .m-fader, .m-seg   the paint holds iron filings that stand up to the
                            pointer and are thrown back by a press, when filings.js (site root) is loaded before this: on
                            a plain key's face, a pad, a knob's cap, a slide switch's thumb, a push switch's cap, a rocker's
                            paddle, a fader's thumb and the chosen segment of a segmented control. A lit pad has none.
                            Coloured, quiet and disabled keys and metal knobs are left
                            alone, and so is anything with data-plain. Not run for reduced motion.
     Meter variations: --v, --dots, --stereo (Matte.meter(el, left, right), with peak hold), --needle (add --lamp to light it). */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const ARC = 300, C = 50, R_RING = 38, R_TICK = 46.5;          // in the ring's 100-unit box; the gap in the arc faces down
  const polar = (u, r) => { const a = (-ARC / 2 + u * ARC - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const arc = (u0, u1) => {
    const [x0, y0] = polar(u0, R_RING), [x1, y1] = polar(u1, R_RING);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${R_RING} ${R_RING} 0 ${(u1 - u0) * ARC > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };

  function knob(el) {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    const options = el.dataset.options ? el.dataset.options.split('|') : null;      // a rotary select: one detent per name
    const min = options ? 0 : Number(el.dataset.min ?? 0), max = options ? options.length - 1 : Number(el.dataset.max ?? 100), step = options ? 1 : Number(el.dataset.step ?? 1);
    const n = options ? options.length : Number(el.dataset.ticks ?? 0);
    el.innerHTML = '<span class="m-knob__side"></span><span class="m-knob__cap"></span><span class="m-knob__grip"><i class="m-knob__dot"></i></span>'
      + '<svg class="m-knob__ring" viewBox="0 0 100 100" aria-hidden="true"><path class="m-knob__track"/><path class="m-knob__value"/></svg>';
    const svg = el.querySelector('svg'), grip = el.querySelector('.m-knob__grip'), value = el.querySelector('.m-knob__value');
    el.querySelector('.m-knob__track').setAttribute('d', arc(0, 1));
    const ticks = Array.from({ length: n }, (_, i) => {
      const [x, y] = polar(n > 1 ? i / (n - 1) : 0.5, R_TICK);
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'm-knob__tick'); c.setAttribute('cx', x.toFixed(2)); c.setAttribute('cy', y.toFixed(2)); c.setAttribute('r', '0.95');
      svg.appendChild(c);
      return c;
    });
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
    el.setAttribute('aria-valuemin', min); el.setAttribute('aria-valuemax', max);

    let u = 0;
    function set(v, fire) {
      v = Math.min(max, Math.max(min, Math.round(v / step) * step));
      u = (v - min) / (max - min || 1);
      el.value = v;
      el.setAttribute('aria-valuenow', v);
      if (el.dataset.unit) el.setAttribute('aria-valuetext', `${v} ${el.dataset.unit}`);
      if (options) {
        el.option = options[v];
        el.setAttribute('aria-valuetext', options[v]);
        const out = el.dataset.for && document.getElementById(el.dataset.for);
        if (out) out.textContent = options[v];
      }
      grip.style.transform = `rotate(${-ARC / 2 + u * ARC}deg)`;
      value.setAttribute('d', arc(0, Math.max(0.0005, u)));
      ticks.forEach((t, i) => t.classList.toggle('is-near', n > 1 && Math.abs(i / (n - 1) - u) < 0.012));
      if (fire) el.dispatchEvent(new Event('input', { bubbles: true }));
    }
    el.setValue = (v) => set(v, false);
    set(Number(el.dataset.value ?? min), false);

    // turn it by circling it; close to the centre, where an angle means little, drag up and down instead
    let drag = null;
    el.addEventListener('pointerdown', (e) => {
      el.setPointerCapture(e.pointerId);
      const r = el.getBoundingClientRect();
      drag = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, u, a: null, y: e.clientY };
      el.focus({ preventScroll: true });
    });
    el.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.cx, dy = e.clientY - drag.cy;
      if (Math.hypot(dx, dy) > 12) {
        const a = Math.atan2(dy, dx) * 180 / Math.PI;
        if (drag.a != null) drag.u += (((a - drag.a + 540) % 360) - 180) / ARC;
        drag.a = a;
      } else {
        drag.u += (drag.y - e.clientY) / 160;
        drag.a = null;
      }
      drag.y = e.clientY;
      drag.u = Math.min(1, Math.max(0, drag.u));
      set(min + drag.u * (max - min), true);
    });
    const end = () => { drag = null; };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', (e) => { e.preventDefault(); set(el.value - e.deltaY * (max - min) / 1200, true); }, { passive: false });
    el.addEventListener('keydown', (e) => {
      const big = (max - min) / 10;
      const d = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: big, PageDown: -big }[e.key];
      if (d != null) set(el.value + d, true);
      else if (e.key === 'Home') set(min, true);
      else if (e.key === 'End') set(max, true);
      else return;
      e.preventDefault();
    });
  }

  const HOLD = 900;                                              // ms a stereo meter holds its peak
  function buildMeter(el) {
    const n = Number(el.dataset.segments ?? 12), hot = Number(el.dataset.hot ?? 2);
    const segs = Array.from({ length: n }, (_, i) => `<i${i >= n - hot ? ' class="is-hot"' : ''}></i>`).join('');
    if (el.classList.contains('m-meter--needle')) {
      // the pivot sits below the window; the scale sweeps 40° either side of straight up
      const P = [60, 86], at = (deg, r) => { const a = deg * Math.PI / 180; return [P[0] + r * Math.sin(a), P[1] - r * Math.cos(a)]; };
      const sweep = (d0, d1, r) => { const [x0, y0] = at(d0, r), [x1, y1] = at(d1, r); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
      let ticks = '';
      for (let i = 0; i <= 10; i++) {
        const d = -40 + i * 8, [x0, y0] = at(d, 62), [x1, y1] = at(d, i % 5 ? 65 : 68);
        ticks += `<path class="m-meter__scale${d > 20 ? ' m-meter__scale--hot' : ''}" d="M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}" style="stroke-width:0.8"/>`;
      }
      el.innerHTML = `<svg viewBox="0 0 120 64" aria-hidden="true"><path class="m-meter__scale" d="${sweep(-40, 20, 62)}"/><path class="m-meter__scale m-meter__scale--hot" d="${sweep(20, 40, 62)}"/>${ticks}`
        + `<text x="60" y="50">${el.dataset.label ?? 'VU'}</text><line class="m-meter__needle" x1="60" y1="86" x2="60" y2="20"/></svg>`;
    } else if (el.classList.contains('m-meter--stereo')) {
      el.innerHTML = ['L', 'R'].map((c) => `<span class="m-meter__row"><b>${c}</b>${segs}</span>`).join('');
    } else el.innerHTML = segs;
  }
  function fill(row, level, hold) {
    const items = row.querySelectorAll(':scope > i'), lit = Math.round(Math.min(1, Math.max(0, level)) * items.length);
    if (hold) {
      const now = performance.now();
      if (lit >= (row._peak ?? 0) || now - (row._at ?? 0) > HOLD) { row._peak = lit; row._at = now; }
    }
    items.forEach((it, i) => { it.classList.toggle('is-on', i < lit); if (hold) it.classList.toggle('is-peak', i === row._peak - 1 && i >= lit); });
  }
  function meter(el, level, right) {
    if (!el.dataset.ready) { el.dataset.ready = '1'; buildMeter(el); }
    if (level == null) return;
    if (el.classList.contains('m-meter--needle')) el.querySelector('.m-meter__needle').style.transform = `rotate(${-40 + Math.min(1, Math.max(0, level)) * 80}deg)`;
    else if (el.classList.contains('m-meter--stereo')) el.querySelectorAll('.m-meter__row').forEach((row, i) => fill(row, i ? right ?? level : level, true));
    else fill(el, level, false);
  }

  const ironed = new WeakSet();                                       // controls whose filings have their listeners already
  const IRON = '.m-key:not(.m-key--pad, .m-key--accent, .m-key--primary, .m-key--danger, .m-key--quiet, [disabled], [data-plain])';
  // ---- scrubber: a film's place, and a way through it ----
  const clock = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  // A reel, seen from straight overhead, in a 100-unit box: the tape pack, and over it a flange with three windows.
  // The pack's area follows the tape on it; a reel's angle goes with its pack's radius, as tape wound at a steady speed.
  const REEL_R0 = 15, REEL_RMAX = 41, REEL_K = 12 * 2 * Math.PI;   // both reels make 12 turns in the whole film, at one speed, in step
  const packR = (share) => Math.sqrt(REEL_R0 * REEL_R0 + share * (REEL_RMAX * REEL_RMAX - REEL_R0 * REEL_R0));
  // What is drawn, from the deck up: the deck seen through the windows, in the reel's shade; the pack, its windings as
  // fine rings; the flange's shadow on the pack; the flange, a disc of black anodised metal with three windows; the hub.
  // The flange turns but its light does not: the metal is a still, top-lit sheet seen through a mask that turns.
  let reels = 0;
  function reel() {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = 'm-reel-' + (++reels);
    el.setAttribute('viewBox', '-50 -50 100 100'); el.setAttribute('class', 'm-scrub__reel'); el.setAttribute('aria-hidden', 'true');
    const three = (make) => [0, 120, 240].map(make).join('');
    el.innerHTML = `<defs>
        <linearGradient id="${u}-metal" gradientUnits="userSpaceOnUse" x1="0" y1="-46" x2="0" y2="46"><stop offset="0" style="stop-color:var(--m-key-hi)"/><stop offset="1" style="stop-color:var(--m-key-lo)"/></linearGradient>
        <radialGradient id="${u}-wind" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="2.6" spreadMethod="repeat"><stop offset="0" stop-color="#735441"/><stop offset="0.5" stop-color="#553c2d"/><stop offset="1" stop-color="#735441"/></radialGradient>
        <linearGradient id="${u}-light" gradientUnits="userSpaceOnUse" x1="0" y1="-42" x2="0" y2="42"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.3"/></linearGradient>
        <linearGradient id="${u}-shine" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="-8"><stop offset="0" style="stop-color:var(--m-shine)"/><stop offset="0.35" style="stop-color:var(--m-shine)"/><stop offset="1" style="stop-color:var(--m-shine)" stop-opacity="0"/></linearGradient>
        <linearGradient id="${u}-cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--m-key-hi)"/><stop offset="1" style="stop-color:var(--m-key-lo)"/></linearGradient>
        <filter id="${u}-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
        <filter id="${u}-grain" x="-50" y="-50" width="100" height="100" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="2" seed="${reels}"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 -.42"/></filter>
        <clipPath id="${u}-round"><circle r="46"/></clipPath>
        <mask id="${u}-flange" maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100"><g class="is-turn"><circle r="46" fill="#fff"/>${three((a) => `<circle r="12.5" cy="-27.5" fill="#000" transform="rotate(${a})"/>`)}</g></mask>
      </defs>
      <circle r="46" cy="5.5" style="fill:var(--m-key-wall);stroke:var(--m-key-edge)" stroke-width="1"/>
      <circle r="45" fill="#000" opacity="0.55"/>
      <circle class="is-pack" r="${REEL_R0}" fill="url(#${u}-wind)"/><circle class="is-pack" r="${REEL_R0}" fill="url(#${u}-light)"/>
      <g clip-path="url(#${u}-round)"><rect x="-50" y="-50" width="100" height="100" transform="translate(0 3)" mask="url(#${u}-flange)" filter="url(#${u}-soft)" opacity="0.7"/></g>
      <rect x="-50" y="-50" width="100" height="100" fill="url(#${u}-metal)" mask="url(#${u}-flange)"/>
      <g class="is-turn" fill="none" stroke-width="0.9">${three((a) => `<circle r="12.5" cy="-27.5" stroke="#000" stroke-opacity="0.55" transform="rotate(${a})"/>`)}</g>
      <circle r="45.5" fill="none" style="stroke:var(--m-key-edge)" stroke-width="1"/><circle r="43.6" fill="none" stroke="url(#${u}-shine)" stroke-width="2.8"/>
      <circle r="10.5" cy="1.2" fill="#000" opacity="0.45" filter="url(#${u}-soft)"/>
      <circle r="10" fill="url(#${u}-cap)" style="stroke:var(--m-key-edge)" stroke-width="0.8"/>
      <g mask="url(#${u}-flange)" style="opacity:calc(var(--m-speckle) * var(--m-speckle-gain));filter:var(--m-speckle-ink)"><g class="is-turn"><circle r="46" filter="url(#${u}-grain)"/></g></g>
      <g class="is-turn">${three((a) => `<circle r="1.7" cy="-6" fill="#17171a" transform="rotate(${a + 60})"/>`)}</g>
      <circle r="2.6" fill="#0c0c0e"/>`;
    const packs = el.querySelectorAll('.is-pack'), turns = el.querySelectorAll('.is-turn');
    return { el, set(share, angle) {
      const r = packR(share).toFixed(2), spin = `rotate(${(angle * 180 / Math.PI % 360).toFixed(2)})`;
      packs.forEach((c) => c.setAttribute('r', r)); turns.forEach((g) => g.setAttribute('transform', spin));
    } };
  }
  function scrub(el, video) {
    if (el.scrub) { if (video) el.scrub.bind(video); return el.scrub; }
    el.classList.add('m-scrub');
    el.innerHTML = `<button class="m-key m-scrub__play" type="button"><svg class="m-scrub__go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg><svg class="m-scrub__pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg></button>
      <div class="m-scrub__track" role="slider" tabindex="0" aria-label="Place in the film" aria-valuemin="0"><span class="m-scrub__slot"><span class="m-scrub__fill"></span></span><span class="m-scrub__cap"></span><span class="m-scrub__time" aria-hidden="true"><b>0:00</b> / <span>0:00</span></span></div>
`;
    const key = el.querySelector('.m-scrub__play'), track = el.querySelector('.m-scrub__track'), slot = el.querySelector('.m-scrub__slot'), now = el.querySelector('.m-scrub__time b'), total = el.querySelector('.m-scrub__time span');
    // the counter and its zero key go before the slot, and a reel at each end of it
    const wheel = (tenths) => `<span class="m-scrub__wheel${tenths ? ' m-scrub__wheel--tenths' : ''}"><i>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].join('<br>')}</i></span>`;
    track.insertAdjacentHTML('beforebegin', `<span class="m-scrub__counter" aria-hidden="true">${wheel()}<span class="m-scrub__sep">:</span>${wheel()}${wheel()}<span class="m-scrub__sep">.</span>${wheel(true)}</span><button class="m-key m-scrub__zero" type="button" data-tip="Start over" aria-label="Start over"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"/><path d="M3 20V4"/></svg></button>`);
    const wheels = [...el.querySelectorAll('.m-scrub__wheel i')], zero = el.querySelector('.m-scrub__zero');
    ironKey(key); ironKey(zero);                                     // a scrubber built after the page was wired still gets its iron
    const supply = reel(), takeup = reel();
    track.before(supply.el); track.after(takeup.el);
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    // a wheel turns only while the one to its right goes from 9 to 0, as a mechanical counter's do
    const carry = (x, base) => Math.floor(x) + Math.max(0, (x % 1) * base - (base - 1));
    let v = null, raf = 0, drag = null;
    const length = () => (v && Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0);
    function show() {
      const d = length(), t = v ? v.currentTime : 0, playing = !!v && !v.paused && !v.ended;
      el.style.setProperty('--m-scrub-at', d ? Math.min(1, t / d).toFixed(4) : 0);
      now.textContent = clock(t); total.textContent = clock(d);
      const f = d ? Math.min(1, t / d) : 0, tt = calm.matches ? Math.floor(t * 10) / 10 : t;
      [carry(tt / 60, 600) % 10, carry((tt % 60) / 10, 100) % 6, carry(tt % 10, 10) % 10, calm.matches ? Math.floor(tt * 10) % 10 : (tt * 10) % 10]
        .forEach((x, i) => { wheels[i].style.transform = `translateY(${(-(calm.matches ? Math.round(x) : x) * 22).toFixed(1)}px)`; });
      supply.set(1 - f, REEL_K * f); takeup.set(f, REEL_K * f);
      track.setAttribute('aria-valuemax', Math.round(d)); track.setAttribute('aria-valuenow', Math.round(t)); track.setAttribute('aria-valuetext', `${clock(t)} of ${clock(d)}`);
      el.classList.toggle('is-playing', playing || !!(drag && drag.was)); el.classList.toggle('is-paused', !playing && !drag);
      key.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    }
    const tick = () => { show(); raf = v && !v.paused ? requestAnimationFrame(tick) : 0; };   // a film reports its time only a few times a second: while it plays, the light is moved every frame
    const wake = () => { if (!raf) tick(); };
    const EVENTS = ['play', 'playing', 'pause', 'ended', 'seeked', 'timeupdate', 'durationchange', 'loadedmetadata', 'emptied'];
    function bind(next) {
      if (v) EVENTS.forEach((n) => v.removeEventListener(n, wake));
      v = next || null;
      if (v) EVENTS.forEach((n) => v.addEventListener(n, wake));
      cancelAnimationFrame(raf); raf = 0; tick();
    }
    // a pause from here is the reader's: held marks it, so a page that plays films as they come into view leaves it be
    const toggle = () => { if (!v) return; if (v.paused) { delete v.dataset.held; v.play().catch(() => {}); } else { v.dataset.held = '1'; v.pause(); } };
    const seek = (t) => { const d = length(); if (!d) return; v.currentTime = Math.min(d - 0.05, Math.max(0, t)); show(); };
    const at = (e) => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / (r.width || 1))) * length(); };
    key.addEventListener('click', toggle);
    zero.addEventListener('click', () => seek(0));
    track.addEventListener('pointerdown', (e) => {
      if (e.button || !length()) return;
      e.preventDefault(); track.focus({ preventScroll: true }); track.setPointerCapture(e.pointerId);
      drag = { was: !v.paused, x: e.clientX, t: v.currentTime, wind: getComputedStyle(slot).display === 'none' }; v.pause();   // the film holds still under the hand, and carries on when let go
      el.classList.add('is-dragging'); if (!drag.wind) seek(at(e));
    });
    // with a slot, the pointer's place is the film's; as two packs there is no slot, and the drag winds from where it was (the film's length in 240px)
    track.addEventListener('pointermove', (e) => { if (drag) seek(drag.wind ? drag.t + (e.clientX - drag.x) / 240 * length() : at(e)); });
    const drop = () => { if (!drag) return; const was = drag.was; drag = null; el.classList.remove('is-dragging'); if (was) v.play().catch(() => {}); show(); };
    track.addEventListener('pointerup', drop); track.addEventListener('pointercancel', drop); track.addEventListener('lostpointercapture', drop);
    track.addEventListener('keydown', (e) => {
      if (!v || e.metaKey || e.ctrlKey || e.altKey) return;
      const step = e.shiftKey ? 5 : 1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') seek(v.currentTime + step);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') seek(v.currentTime - step);
      else if (e.key === 'Home') seek(0); else if (e.key === 'End') seek(length());
      else if (e.key === ' ' || e.key === 'Enter') toggle();
      else return;
      e.preventDefault();
    });
    el.addEventListener('click', (e) => e.stopPropagation());        // laid over a film, a press on it is not a press on the film
    el.scrub = { bind };
    bind(video);
    return el.scrub;
  }

  // iron in a key's paint (filings.js, the version tuned in the Button Lab), once for each key
  function ironKey(el) {
    if (!window.Filings || ironed.has(el) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ironed.add(el); Filings.attach(el, Filings.activeConfig());
  }
  function init(root = document) {
    wire();
    root.querySelectorAll('.m-scrub[data-for]').forEach((el) => { const v = document.getElementById(el.dataset.for); if (v) scrub(el, v); });
    if (window.Filings && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll(IRON).forEach(ironKey);
    }
    root.querySelectorAll('.m-knob').forEach(knob);
    if (window.Filings && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const iron = Filings.activeConfig(), ok = ':not([data-plain], :disabled, [aria-disabled="true"])';
      root.querySelectorAll('.m-knob:not(.m-knob--metal)' + ok).forEach((el) => {      // the cap, under the grip's mark
        const cap = el.querySelector('.m-knob__cap');
        Filings.attach(el, iron, { after: cap, z: 'auto', pulse: false, face: () => ({ x: cap.offsetLeft, y: cap.offsetTop, w: cap.offsetWidth, h: cap.offsetHeight, round: true }) });
      });
      root.querySelectorAll('.m-switch' + ok).forEach((el) => Filings.attach(el, iron, { z: 1,       // the thumb, wherever it has slid to
        face: () => ({ x: el.getAttribute('aria-checked') === 'true' ? el.offsetWidth - 25 : 3, y: 3, w: 22, h: 22, round: true }) }));
      root.querySelectorAll('.m-push' + ok).forEach((el) => {                           // the cap, raised or down
        const rise = parseFloat(getComputedStyle(el).getPropertyValue('--rise')) || 0;
        Filings.attach(el, iron, { z: 'auto', face: () => {
          const down = el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-checked') === 'true';
          return { x: 4, y: 4 - (down ? 0 : rise), w: el.offsetWidth - 8, h: el.offsetHeight - 8, round: true };
        } });
      });
      const watchAttr = (el, name, fn) => new MutationObserver(fn).observe(el, { attributes: true, attributeFilter: [name] });
      root.querySelectorAll('.m-rocker' + ok).forEach((el) => Filings.attach(el, iron, { z: 1,      // the paddle, tipped either way (over its two faces)
        face: () => ({ x: 3, y: 3, w: el.offsetWidth - 6, h: el.offsetHeight - 6 }) }));
      root.querySelectorAll('.m-key--pad' + ok).forEach((el) => {                      // the whole pad while it is dark; a lit pad holds none
        if (ironed.has(el)) return; ironed.add(el);
        const f = Filings.attach(el, iron, { face: () => el.getAttribute('aria-pressed') === 'true' ? { x: 0, y: 0, w: 0, h: 0 } : { x: 0, y: 0, w: el.offsetWidth, h: el.offsetHeight } });
        watchAttr(el, 'aria-pressed', () => f.wake());                                // the moment it lights, its filings are gone
      });
      root.querySelectorAll('.m-seg button' + ok).forEach((el) => {                   // only the chosen segment has a cap to hold iron
        if (ironed.has(el)) return; ironed.add(el);
        const f = Filings.attach(el, iron, { face: () => el.getAttribute('aria-checked') === 'true' ? { x: 0, y: 0, w: el.offsetWidth, h: el.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 } });
        watchAttr(el, 'aria-checked', () => f.wake());                                // however the choice is made, by Matte or a page's own script
      });
      root.querySelectorAll('.m-fader' + ok).forEach((el) => {                        // the thumb, wherever it has been dragged or set to
        if (ironed.has(el) || !el.parentElement) return; ironed.add(el);
        const T = { w: 36, h: 20 };                                                    // the cap's size in matte.css
        const f = Filings.attach(el, iron, { host: el.parentElement, z: 1, snap: true,   // a press throws the iron back, as on a key, and holds it off while dragging
          cut: () => ({ x: 16, y: 0, w: 4, h: T.h }),                                  // the white index line (17 to 19px across the cap) and the channel either side of it stay on top
          face: () => {
          const min = Number(el.min || 0), max = Number(el.max || 100), u = max > min ? (Number(el.value) - min) / (max - min) : 0;
          return { x: Math.min(1, Math.max(0, u)) * (el.offsetWidth - T.w), y: (el.offsetHeight - T.h) / 2, w: T.w, h: T.h };
        } });
        el.addEventListener('input', f.wake);
        // a page that sets the value from its own script (a typed number beside the fader) moves the thumb too
        for (const key of ['value', 'valueAsNumber']) {
          const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, key);
          Object.defineProperty(el, key, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); f.wake(); } });
        }
      });
    }
    root.querySelectorAll('.m-bank, .m-seg').forEach(radios);
    root.querySelectorAll('[role="tablist"]').forEach(tabs);
    root.querySelectorAll('.m-meter').forEach((el) => meter(el, Number(el.dataset.level ?? 0)));
    root.querySelectorAll('.m-switch, .m-rocker').forEach((el) => {
      if (el.dataset.ready) return;
      el.dataset.ready = '1';
      el.addEventListener('click', () => {
        el.setAttribute('aria-checked', String(el.getAttribute('aria-checked') !== 'true'));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
    root.querySelectorAll('.m-key[data-latch], .m-push:not([role="radio"])').forEach((el) => {
      if (el.dataset.ready) return;
      el.dataset.ready = '1';
      el.addEventListener('click', () => {
        el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
  }

  // ---- groups where one choice releases the others: a bank of push switches, a segmented control ----
  function radios(group) {
    if (group.dataset.ready) return;
    group.dataset.ready = '1';
    const items = () => [...group.querySelectorAll('[role="radio"]')];
    const pick = (it, focus) => {
      items().forEach((o) => { o.setAttribute('aria-checked', String(o === it)); o.tabIndex = o === it ? 0 : -1; });
      if (focus) it.focus();
      group.dispatchEvent(new Event('change', { bubbles: true }));
    };
    items().forEach((o) => { o.tabIndex = o.getAttribute('aria-checked') === 'true' ? 0 : -1; });
    if (!group.querySelector('[role="radio"][tabindex="0"]') && items()[0]) items()[0].tabIndex = 0;
    group.addEventListener('click', (e) => { const it = e.target.closest('[role="radio"]'); if (it) pick(it, false); });
    group.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      const all = items(), i = all.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      pick(all[(i + d + all.length) % all.length], true);
    });
  }

  // ---- tabs: the chosen tab shows the panel named by its aria-controls ----
  function tabs(list) {
    if (list.dataset.ready) return;
    list.dataset.ready = '1';
    const all = () => [...list.querySelectorAll('[role="tab"]')];
    const show = (tab, focus) => {
      all().forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    show(all().find((t) => t.getAttribute('aria-selected') === 'true') ?? all()[0], false);
    list.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) show(t, false); });
    list.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      const a = all(), i = a.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      show(a[(i + d + a.length) % a.length], true);
    });
  }

  // ---- page-wide behaviours, wired once: popovers, dialogs, number steppers, tooltips ----
  let wired = false;
  function wire() {
    if (wired) return;
    wired = true;
    // a popover opens under the control that opened it, and stays on screen
    document.addEventListener('toggle', (e) => {
      const pop = e.target;
      if (!pop.classList?.contains('m-pop') || e.newState !== 'open') return;
      const from = document.querySelector(`[popovertarget="${pop.id}"]`);
      if (!from) return;
      const r = from.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
      const top = r.bottom + 8 + h > innerHeight - 8 ? Math.max(8, r.top - 8 - h) : r.bottom + 8;
      pop.style.left = `${Math.max(8, Math.min(r.left, innerWidth - w - 8))}px`;
      pop.style.top = `${top}px`;
    }, true);
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-dialog]');
      if (opener) { document.getElementById(opener.dataset.dialog)?.showModal(); return; }
      const closer = e.target.closest('[data-close]');
      if (closer) { closer.closest('dialog, [popover]')?.[closer.closest('dialog') ? 'close' : 'hidePopover'](); return; }
      if (e.target.matches?.('dialog.m-dialog')) { e.target.close(); return; }       // a click on the scrim
      const step = e.target.closest('.m-number [data-step]');
      if (step) {
        const input = step.closest('.m-number').querySelector('input');
        if (Number(step.dataset.step) > 0) input.stepUp(); else input.stepDown();
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    // tooltips: shown after the pointer rests, or at once for the keyboard; never for touch
    let tip = null, timer = 0;
    const hide = () => { clearTimeout(timer); tip?.classList.remove('is-on'); };
    const showTip = (el, wait) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!tip) { tip = document.createElement('div'); tip.setAttribute('role', 'tooltip'); }
        // it lives in the page's Matte root; for a control inside an open dialog it moves into the dialog, which is drawn over everything outside it
        const over = el.closest('dialog[open]'), home = over ?? document.querySelector('.matte') ?? document.body;
        tip.className = over && !over.matches('.matte') ? 'm-tip matte' : 'm-tip';
        if (tip.parentNode !== home) home.appendChild(tip);
        tip.textContent = el.dataset.tip;
        const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
        const left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)), top = r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8;
        tip.style.left = `${left}px`; tip.style.top = `${top}px`;
        const got = tip.getBoundingClientRect();   // inside a dialog that is moved or holds its own fixed parts, "fixed" is measured from the dialog: put right by what it is out
        if (Math.abs(got.left - left) > 0.5 || Math.abs(got.top - top) > 0.5) { tip.style.left = `${2 * left - got.left}px`; tip.style.top = `${2 * top - got.top}px`; }
        tip.classList.add('is-on');
      }, wait);
    };
    document.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-tip]'); if (el && e.pointerType !== 'touch') showTip(el, 400); });
    document.addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-tip]')) hide(); });
    document.addEventListener('focusin', (e) => { const el = e.target.closest?.('[data-tip]'); if (el?.matches(':focus-visible')) showTip(el, 0); });
    document.addEventListener('focusout', hide);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  }

  // ---- toast: a line that holds for five seconds, announced politely to screen readers ----
  function toast(text, hold = 5000) {
    let stack = document.querySelector('.m-toasts');
    if (!stack) { stack = document.createElement('div'); stack.className = 'm-toasts'; stack.setAttribute('role', 'status'); stack.setAttribute('aria-live', 'polite'); (document.querySelector('.matte') ?? document.body).appendChild(stack); }
    const el = document.createElement('div');
    el.className = 'm-toast is-in';
    el.innerHTML = '<span class="m-led is-on"></span>';
    el.append(text);
    stack.appendChild(el);
    setTimeout(() => leave(el, { remove: true }), hold);
    return el;
  }

  // ---- coming and going by script, for a part that isn't a dialog or a popover (.m-appear, a toast): show(el) brings it
  // in from where it says it comes from (matte.css, "Coming and going"); leave(el) sends it back there, then hides it, or
  // removes it with { remove: true }. leave returns a promise for when it has gone. Showing a part that is still leaving
  // turns it round.
  const leaving = new WeakMap();
  function show(el) {
    leaving.get(el)?.cancel();
    el.hidden = false;
    el.classList.remove('is-leaving');
    el.classList.add('is-in');
    return el;
  }
  function leave(el, { remove = false } = {}) {
    leaving.get(el)?.cancel();
    if (!el.isConnected || el.hidden) { if (remove) el.remove(); return Promise.resolve(); }
    el.classList.remove('is-in');
    el.classList.add('is-leaving');
    const ms = Math.max(0, ...getComputedStyle(el).transitionDuration.split(',').map((d) => parseFloat(d) * 1000 || 0));
    return new Promise((done) => {
      let timer = 0;
      const stop = () => { clearTimeout(timer); el.removeEventListener('transitionend', onEnd); leaving.delete(el); };
      const finish = () => { stop(); el.classList.remove('is-leaving'); if (remove) el.remove(); else el.hidden = true; done(); };
      const onEnd = (e) => { if (e.target === el && e.propertyName === 'opacity') finish(); };
      el.addEventListener('transitionend', onEnd);
      timer = setTimeout(finish, ms + 50);   // in case no transition runs (none set, or the tab is hidden)
      leaving.set(el, { cancel: () => { stop(); done(); } });
    });
  }

  window.Matte = { init, meter, toast, show, leave, scrub };
})();
