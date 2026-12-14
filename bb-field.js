/* Blackbird field: Blackbird's phones flat in one plane, in columns offset by half a phone, out of focus. At random
   intervals a phone rises off the plane towards the viewer and comes into focus, holds there playing its clip, then
   settles back into the blur, so the phones rise and fall at different times, continuously. Built inside any figure
   with data-reel (the attributes the ring used):
     <figure data-reel="images/blackbird-screens/" data-clips="mazlan-intake inspection …" data-label="What it shows">
       <img …>   the still, shown until the field is built, or without the script
   Each phone shows the first frame of its clip (clips/<name>-dark|-light .webp) and plays the clip only while it is up;
   it pauses as it settles and goes on from there the next time it rises. Light and dark alternate across the plane.
   Phones rise only while the field is on screen, the tab is showing and it isn't paused. With reduced motion the plane
   is drawn in focus, at rest. The look and timings are custom properties in bb-field.css. */
(function () {
  'use strict';
  var STILL = window.matchMedia('(prefers-reduced-motion: reduce)');
  var PH = 0.34, GAP = 0.06;          // a phone's height and the gap between phones, as shares of the field's height
  var RATIO = 652 / 1356;             // the device's width over its height
  var RISE = 0.42;                    // how far a phone rises, in field heights (as --rise in bb-field.css)
  var FZ = 0.6, FILL = 0.94;           // an enlarged phone: how far it stands off the plane (field heights), and the share of the field's height it fills
  var MAX_UP = 3;                     // phones up at once, at most
  var GAP_MS = [600, 1700];           // the wait before the next phone rises
  var HOLD_MS = [1400, 2400];         // how long a phone holds, in focus, at its height
  var REST_MS = 4000;                 // a phone stays down at least this long before it can rise again

  function make(tag, cls) { var n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function mod(a, n) { return ((a % n) + n) % n; }
  function rand(r) { return r[0] + Math.random() * (r[1] - r[0]); }
  function ms(el, name) { var v = getComputedStyle(el).getPropertyValue(name).trim(); return parseFloat(v) * (/ms$/.test(v) ? 1 : 1000) || 0; }

  /* Each clip comes as AV1 and H.264, as on the drift walls: AV1 only where the browser decodes it in hardware. */
  var AV1 = false;
  try {
    if (navigator.mediaCapabilities && navigator.mediaCapabilities.decodingInfo) {
      navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.04M.08"', width: 360, height: 782, bitrate: 300000, framerate: 60 } })
        .then(function (r) { AV1 = !!(r && r.supported && r.smooth && r.powerEfficient); }, function () {});
    }
  } catch (e) {}

  function build(el) {
    var names = (el.dataset.clips || '').split(/\s+/).filter(Boolean);
    if (!names.length) return;
    var ver = el.dataset.v ? '?v=' + encodeURIComponent(el.dataset.v) : '';   // a version on every address, so a re-recorded clip isn't served from an old cache
    el.classList.add('field');
    var stage = make('div', 'field__stage'), plane = make('div', 'field__plane');
    stage.setAttribute('role', 'img'); stage.setAttribute('aria-label', el.dataset.label || '');
    plane.appendChild(make('div', 'field__dim'));
    stage.appendChild(plane); el.appendChild(stage);

    /* The clip for column c, row r: dark and light in a checkerboard. Phones are made from the centre outwards, and each
       takes an interaction no phone of its theme shows yet (the light ones starting half the list along), so the phones
       that rise, near the centre, all show something different. */
    function clip(c, r) {
      var light = mod(c + r, 2), theme = light ? '-light' : '-dark', used = {};
      Object.keys(slots).forEach(function (k) { used[slots[k].src] = (used[slots[k].src] || 0) + 1; });
      var best = null;
      for (var i = 0; i < names.length; i++) {
        var src = el.dataset.reel + 'clips/' + names[mod(i + (light ? Math.ceil(names.length / 2) : 0), names.length)] + theme;
        if (best === null || (used[src] || 0) < (used[best] || 0)) best = src;
      }
      return best;
    }

    var slots = {}, W = 0, H = 0, PW = 0, PHpx = 0;
    function slot(c, r) {
      var key = c + ',' + r;
      if (slots[key]) return slots[key];
      var s = { key: key, src: clip(c, r), el: make('div', 'field__slot'), v: null, up: false, downAt: 0 };
      var phone = make('div', 'field__phone'), bezel = make('div', 'field__bezel'), screen = make('div', 'field__screen'), img = make('img');
      img.src = s.src + '.webp' + ver; img.alt = ''; img.decoding = 'async';
      screen.append(img, make('div', 'field__island'));
      phone.append(bezel, screen);
      s.el.append(make('div', 'field__shadow'), phone);
      s.screen = screen;
      plane.appendChild(s.el);
      return slots[key] = s;
    }
    // lay the plane out for the field's size: columns offset by half a phone, cut off by the field's edges
    function layout() {
      W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
      var ph = H * PH, pw = ph * RATIO, px = pw + H * GAP, py = ph + H * GAP, seen = {};
      PW = pw; PHpx = ph;
      el.style.setProperty('--h', H + 'px'); el.style.setProperty('--ph', ph + 'px'); el.style.setProperty('--pw', pw + 'px');
      var cols = Math.ceil(W / 2 / px) + 1, rows = Math.ceil(H / 2 / py) + 1;
      var at = [];
      for (var c = -cols; c <= cols; c++) for (var r = -rows; r <= rows; r++) {
        var x = W / 2 + c * px - pw / 2, y = H / 2 + (r + (mod(c, 2) ? 0.5 : 0)) * py - ph / 2;
        if (x + pw <= 0 || x >= W || y + ph <= 0 || y >= H) continue;
        at.push({ c: c, r: r, x: x, y: y, d: Math.hypot(x + pw / 2 - W / 2, y + ph / 2 - H / 2) });
      }
      // only a phone that stays inside the field once it has risen may rise. Risen, it is magnified about the field's
      // centre by the perspective (3 field heights away, risen RISE towards the viewer).
      var k = 3 / (3 - RISE), bx = function (v) { return (v - W / 2) * k + W / 2; }, by = function (v) { return (v - H / 2) * k + H / 2; };
      at.sort(function (a, b) { return a.d - b.d; }).forEach(function (p) {
        var s = slot(p.c, p.r);
        s.el.style.left = p.x + 'px'; s.el.style.top = p.y + 'px'; s.x = p.x; s.y = p.y;
        s.free = bx(p.x) > W * 0.04 && bx(p.x + pw) < W * 0.96 && by(p.y) > H * 0.04 && by(p.y + ph) < H * 0.96;
        seen[s.key] = true;
      });
      Object.keys(slots).forEach(function (k) { if (!seen[k]) { var s = slots[k]; drop(s); s.el.remove(); delete slots[k]; } });
    }
    new ResizeObserver(layout).observe(stage);
    layout();

    /* ---- the clips: made the first time a phone rises, paused as it settles ---- */
    function play(s) {
      if (!s.v) {
        var v = s.v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.src = s.src + (AV1 ? '.av1.mp4' : '.mp4') + ver;
        v.addEventListener('playing', function () { v.classList.add('is-playing'); });
        s.screen.insertBefore(v, s.screen.lastChild);
      }
      var q = s.v.play(); if (q && q.catch) q.catch(function () {});
    }
    function hush(s) { if (s.v && !s.v.paused) s.v.pause(); }
    function drop(s) { if (s.v) { s.v.pause(); s.v.removeAttribute('src'); s.v.load(); s.v.remove(); s.v = null; } }

    /* ---- rising and settling ---- */
    function running() { return !STILL.matches && !document.hidden && !el.classList.contains('is-paused') && !el.classList.contains('is-offscreen'); }
    function lift(s) { s.up = true; s.el.classList.add('is-up'); if (running() || s.hover) play(s); }
    function settle(s) {
      s.up = false; s.el.classList.remove('is-up');
      var fall = ms(el, '--fall-ms');
      s.downAt = performance.now() + fall;
      setTimeout(function () { if (!s.up && !s.focused) hush(s); }, fall);
    }
    // a phone the field raises on its own holds a while, then settles; one under the pointer or enlarged waits
    function rise(s) {
      lift(s);
      setTimeout(function later() {
        if (!slots[s.key] || !s.up) return;
        if (!running() || s.hover || s.focused || focused) return setTimeout(later, 400);
        settle(s);
      }, ms(el, '--rise-ms') + rand(HOLD_MS));
    }
    function next() {
      setTimeout(next, rand(GAP_MS));
      if (!running() || focused) return;
      var all = Object.keys(slots).map(function (k) { return slots[k]; });
      if (all.filter(function (s) { return s.up; }).length >= MAX_UP) return;
      var now = performance.now(), pick = all.filter(function (s) { return s.free && !s.up && now - s.downAt > REST_MS; });
      if (pick.length) rise(pick[Math.floor(Math.random() * pick.length)]);
    }
    // paused, hidden or off screen, the risen phones' clips stop where they are (an enlarged one plays on while shown)
    function follow() {
      var live = running();
      Object.keys(slots).forEach(function (k) {
        var s = slots[k]; if (!s.up && !s.focused) return;
        if (s.focused ? !document.hidden && !el.classList.contains('is-offscreen') : live) play(s); else hush(s);
      });
    }

    /* ---- the pointer: hovering a phone lifts it (or keeps it lifted); pressing one enlarges it to fill the field and
       dims the rest; pressing again, Escape, or pressing the field outside it puts it back ---- */
    var FINE = window.matchMedia('(hover: hover) and (pointer: fine)'), focused = null;
    function slotOf(t) { var n = t && t.closest && t.closest('.field__slot'); if (!n) return null; for (var k in slots) if (slots[k].el === n) return slots[k]; return null; }
    plane.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse' || !FINE.matches || STILL.matches) return;
      var s = slotOf(e.target); if (!s || s.hover) return;
      s.hover = true; if (!focused && !s.up) lift(s);
    });
    plane.addEventListener('pointerout', function (e) {
      var s = slotOf(e.target); if (!s || (e.relatedTarget && s.el.contains(e.relatedTarget))) return;
      s.hover = false;
      if (s.up && !s.focused && !focused) settle(s);
    });
    function open(s) {
      if (focused || STILL.matches) return;
      focused = s;
      // risen phones go back down, so nothing stands between the viewer and the enlarged one
      Object.keys(slots).forEach(function (k) { var o = slots[k]; if (o !== s && o.up) settle(o); });
      /* Enlarged, the phone stands FZ field heights off the plane, where the perspective magnifies it (and its distance
         from the field's centre) by m. It moves so it lands centred, and scales to FILL the field's height. */
      var m = 3 / (3 - FZ);
      el.style.setProperty('--fx', (W / 2 - (s.x + PW / 2)) + 'px');
      el.style.setProperty('--fy', (H / 2 - (s.y + PHpx / 2)) + 'px');
      el.style.setProperty('--fk', FILL * H / (PHpx * m));
      s.focused = true; s.el.classList.remove('is-closing'); s.el.classList.add('is-focused'); el.classList.add('is-focused');
      play(s);
    }
    function close(now) {
      if (!focused) return;
      var s = focused; focused = null; s.focused = false;
      el.classList.remove('is-focused');
      s.el.classList.remove('is-focused');
      if (now !== true) { s.el.classList.add('is-closing'); setTimeout(function () { s.el.classList.remove('is-closing'); }, ms(el, '--close-ms')); }
      if (s.hover) lift(s); else settle(s);
    }
    stage.addEventListener('click', function (e) {
      if (focused) return close();
      var s = slotOf(e.target); if (s) open(s);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && focused) close(); });
    window.addEventListener('resize', function () { close(true); });

    var button = make('button', 'field__pause'); button.type = 'button';
    button.innerHTML = '<svg class="field__stop" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.6"/><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.6"/></svg>' +
      '<svg class="field__play" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5z"/></svg>';
    var label = function () { button.setAttribute('aria-label', el.classList.contains('is-paused') ? 'Play the moving screens' : 'Pause the moving screens'); };
    button.addEventListener('click', function () { el.classList.toggle('is-paused'); label(); follow(); });
    label(); el.appendChild(button);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { var off = !en[en.length - 1].isIntersecting; el.classList.toggle('is-offscreen', off); if (off) close(true); follow(); }).observe(el);
    }
    document.addEventListener('visibilitychange', follow);
    setTimeout(next, 400);
  }

  // the field's pictures load only as it nears the window, once the page has loaded (before then the page is shorter
  // and the field would seem nearer than it is)
  function watch() {
    document.querySelectorAll('[data-reel]').forEach(function (el) {
      if (!('IntersectionObserver' in window)) return build(el);
      var io = new IntersectionObserver(function (en) {
        if (!en[en.length - 1].isIntersecting) return;
        io.disconnect(); build(el);
      }, { rootMargin: '200px 0px' });
      io.observe(el);
    });
  }
  if (document.readyState === 'complete') watch(); else window.addEventListener('load', watch, { once: true });
})();
