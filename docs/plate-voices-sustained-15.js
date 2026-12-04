/* Voices for the plate: ways to hear the frequency the Chladni plate is driven at, beside the cover's plain sine.
   The rule for all of them: one continuous sound, centred on the frequency the plate is simulating. Nothing struck or
   plucked that dies away, nothing phrased with rests, no pitch that wanders by itself, and only restrained harmony
   above the note. (The first forty-one, before that rule, are kept in docs/plate-voices-all-41.js.)
   Two kinds: synthesised (oscillators, noise and filters) and recorded (clips of one held note in cover/drones/,
   listed in cover/drones/index.js by tools/make-drones.mjs, and repitched here to land on the frequency; the
   recorded cello and hum sound an octave under it, by Brian's leave, since that is where they were recorded).
   Auditioned in the Tone Lab (experiments/tone-lab/).

   PlateVoices.list            the voices, in order: { id, name, about, set }; set is 'first' (synthesised),
                               'natural' (synthesised after blown and bowed instruments) or 'recorded'
   PlateVoices.make(id, ctx, out, freq)
                               builds one into the node `out` and returns { set(freq), stop() }.
                               set() glides to a frequency; stop() ends every oscillator and timer it started.
                               The caller owns loudness and fades (a gain at `out`).
   PlateVoices.space(ctx)      a ConvolverNode holding a long, soft room made from noise, for the wet send.
   PlateVoices.saved()         { voice, room }: the voice the cover starts with and how much room it has (0 to 100),
                               as set in the Tone Lab (cover/voice-versions.js); the plain tone, dry, without it.
   PlateVoices.menu(id, pick)  the cover's Tone key and its list, beside the Materials key (whose styles it shares,
                               cover/materials.js); pick(id) is called with the voice chosen. Returns its <nav>. */
(() => {
  const HERE = document.currentScript ? document.currentScript.src : location.href;   // recorded clips are found from here
  // One kit per voice: it keeps count of what was started, so stop() ends it all, and of what follows the frequency.
  function kit(ctx, out, freq) {
    const live = [], subs = [], timers = [], ends = [];
    let f = freq, dead = false;
    const now = () => ctx.currentTime;
    const k = {
      ctx, out,
      get f() { return f; },
      // an oscillator at a multiple of the plate's frequency, a few cents off if asked
      osc(type, mult = 1, cents = 0) {
        const o = ctx.createOscillator();
        if (typeof type === 'string') o.type = type; else o.setPeriodicWave(type);
        o.detune.value = cents; o.frequency.value = f * mult;
        subs.push(v => o.frequency.setTargetAtTime(v * mult, now(), 0.03));
        o.start(); live.push(o);
        return o;
      },
      gain(v = 1) { const g = ctx.createGain(); g.gain.value = v; return g; },
      // a filter at a fixed frequency, or (track) at a multiple of the plate's
      filter(type, hz, q = 1, track = 0, db = 0) {
        const b = ctx.createBiquadFilter(); b.type = type; b.Q.value = q; b.gain.value = db;
        b.frequency.value = track ? Math.min(f * track, 18000) : hz;
        if (track) subs.push(v => b.frequency.setTargetAtTime(Math.min(v * track, 18000), now(), 0.05));
        return b;
      },
      // a slow sine moving a parameter; returns its depth, so a voice can make the depth follow the frequency
      lfo(rate, depth, param) {
        const o = ctx.createOscillator(); o.frequency.value = rate;
        const g = ctx.createGain(); g.gain.value = depth;
        o.connect(g).connect(param); o.start(); live.push(o);
        return g;
      },
      noise() {
        const src = ctx.createBufferSource(); src.buffer = hiss(ctx); src.loop = true;
        src.loopStart = Math.random() * 2; src.start(0, Math.random() * 3); live.push(src);
        return src;
      },
      pan(v) { const p = ctx.createStereoPanner(); p.pan.value = v; return p; },
      wave(amps) {   // a periodic wave from the strengths of its harmonics, first to last
        const re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1);
        amps.forEach((a, i) => { im[i + 1] = a; });
        return ctx.createPeriodicWave(re, im);
      },
      chain(...nodes) { nodes.reduce((a, b) => (a.connect(b), b)); return nodes[nodes.length - 1]; },
      track(fn) { fn(f); subs.push(fn); },
            // An unsteady hand or breath: a parameter moved by slow noise, never the same twice, where an LFO would be a
      // machine's even wobble. depth is roughly how far it strays (rms), hz how quickly it wanders.
      drift(param, depth, hz = 4) {
        const src = k.noise(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        lp.type = 'lowpass'; lp.frequency.value = hz; lp.Q.value = 0.5;
        g.gain.value = depth * 110 / Math.sqrt(hz / 4);
        src.connect(lp).connect(g).connect(param);
        return g;
      },
      // A recorded drone: clips of one held note at a few pitches, each cut to loop without a seam (tools/make-drones.mjs:
      // the file runs a little past the loop at both ends, so the loop points sit clear of the edges). The clip nearest
      // the plate's frequency plays, sped up or slowed to land on it exactly; crossing to another clip is a short fade.
      // `octave` moves the whole voice by octaves: a cello or a hum sits an octave under the plate, where it is itself.
      sample(clips, octave = 0) {
        const shift = Math.pow(2, octave);
        const STEPS = 32, bus = ctx.createGain(); bus.connect(out);
        const ramp = (rise, peak) => Float32Array.from({ length: STEPS }, (_, i) => peak * Math.sin((rise ? i : STEPS - 1 - i) / (STEPS - 1) * Math.PI / 2));
        const nearest = v => clips.reduce((a, b) => Math.abs(Math.log(v / a.hz)) <= Math.abs(Math.log(v / b.hz)) ? a : b);
        const load = clip => clip.buf || (clip.buf = fetch(clip.url).then(r => { if (!r.ok) throw new Error(clip.url); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)));
        let playing = null, current = null;
        const swap = (clip, fade) => {
          current = clip;
          load(clip).then(buf => {
            if (dead || current !== clip) return;
            const src = ctx.createBufferSource(), rise = ctx.createGain(), fall = ctx.createGain(), t = now() + 0.02;
            src.buffer = buf; src.loop = true; src.loopStart = clip.lead; src.loopEnd = clip.lead + clip.loop;
            src.playbackRate.value = f * shift / clip.hz;
            rise.gain.setValueAtTime(0, t); rise.gain.setValueCurveAtTime(ramp(true, clip.gain || 1), t, fade);
            src.connect(rise).connect(fall).connect(bus);
            src.start(t, clip.lead + Math.random() * clip.loop);
            if (playing) { playing.fall.gain.setValueCurveAtTime(ramp(false, 1), t, fade); try { playing.src.stop(t + fade + 0.1); } catch (e) {} }
            playing = { src, fall, clip };
          }).catch(() => {});
        };
        clips.forEach(c => load(c).catch(() => {}));
        swap(nearest(f * shift), 0.4);
        subs.push(v => {
          if (playing) playing.src.playbackRate.setTargetAtTime(v * shift / playing.clip.hz, now(), 0.03);
          const want = nearest(v * shift); if (want !== current) swap(want, 0.35);
        });
        ends.push(() => { if (playing) { try { playing.src.stop(); } catch (e) {} } bus.disconnect(); });
      },
      // a wave from a rule for the strength of each harmonic
      shape(count, amp) { return k.wave(Array.from({ length: count }, (_, i) => amp(i + 1))); },
    };
    return {
      k,
      set(v) { f = v; subs.forEach(s => s(v)); },
      stop() { dead = true; timers.forEach(clearTimeout); ends.forEach(fn => fn()); live.forEach(o => { try { o.stop(); } catch (e) {} }); },
    };
  }
  let hissBuf = null;
  function hiss(ctx) {
    if (hissBuf && hissBuf.sampleRate === ctx.sampleRate) return hissBuf;
    hissBuf = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
    const ch = hissBuf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    return hissBuf;
  }

  const VOICES = [
    { id: 'sine', name: 'Plain tone', about: 'The cover as it is now: one sine wave.',
      build(k) { k.chain(k.osc('sine'), k.gain(0.5), k.out); } },

    { id: 'bowl', name: 'Singing bowl', about: 'A bronze bowl rubbed at the rim: the note, with two faint ringing partials above it.',
      build(k) {
        [[1, 1], [2.71, 0.18], [5.2, 0.05]].forEach(([m, a], i) => {
          [-1, 1].forEach(side => k.chain(k.osc('sine', m, side * (0.4 + i * 0.3)), k.gain(a * 0.27), k.pan(side * 0.5), k.out));
        });
      } },

    { id: 'glass', name: 'Glass harmonica', about: 'A wet finger on a turning glass: a pure tone with a breath of friction at the same pitch.',
      build(k) {
        const body = k.gain(0.4); body.connect(k.out);
        [[1, 1], [2, 0.1], [3, 0.035]].forEach(([m, a]) => k.chain(k.osc('sine', m), k.gain(a), body));
        k.chain(k.noise(), k.filter('bandpass', 0, 28, 1), k.gain(0.5), body);
      } },

    { id: 'plate', name: 'Bowed plate', about: 'A violin bow drawn down the plate’s edge: bow noise ringing at the note, with a trace of the plate’s own overtones.',
      build(k) {
        const bow = k.gain(1), sum = k.gain(0.5); sum.connect(k.out);
        k.noise().connect(bow); k.chain(k.osc('sawtooth'), k.gain(0.05), bow);
        k.drift(bow.gain, 0.05, 1.5);
        [[1, 1.6, 40], [2.32, 0.3, 55], [3.9, 0.12, 60]].forEach(([m, a, q], i) =>
          k.chain(bow, k.filter('bandpass', 0, q, m), k.gain(a), k.pan(i % 2 ? 0.3 : -0.3), sum));
        k.chain(k.osc('sine'), k.gain(0.2), sum);
      } },

    { id: 'choir', name: 'Choir', about: 'Voices holding one open vowel on the note, a few singers a shade apart.',
      build(k) {
        const throat = k.gain(1), sum = k.gain(0.5);
        [-7, 0, 6].forEach((c, i) => { const o = k.osc('sawtooth', 1, c); k.lfo(4.6 + i * 0.5, 2.5, o.detune); k.chain(o, k.gain(0.3), throat); });
        [[700, 9, 1], [1120, 10, 0.5], [2700, 12, 0.2]].forEach(([hz, q, a]) => k.chain(throat, k.filter('bandpass', hz, q), k.gain(a), sum));
        k.chain(sum, k.filter('lowpass', 5000, 0.5), k.out);
      } },

    { id: 'organ', name: 'Pipe organ', about: 'A flute stop: the note, with a soft octave above it.',
      build(k) { k.chain(k.osc(k.wave([1, 0.3, 0.04, 0.1, 0, 0.03])), k.gain(0.3), k.out); } },

    { id: 'harmonium', name: 'Harmonium', about: 'Two reeds on the note, a shade out of tune with each other.',
      build(k) {
        const reed = k.wave([1, 0.5, 0.62, 0.3, 0.38, 0.16, 0.2, 0.08, 0.1, 0.04, 0.05]);
        const air = k.gain(0.2);
        k.drift(air.gain, 0.012, 1);
        [-5, 5].forEach(c => k.chain(k.osc(reed, 1, c), k.pan(c / 15), air));
        k.chain(air, k.filter('lowpass', 0, 0.7, 7), k.out);
      } },

    { id: 'cello', name: 'Cello section', about: 'Three bowed strings in unison on the note, through a wooden body.',
      build(k) {
        const sum = k.gain(0.3);
        [[-7, 4.7, -0.4], [0, 5.3, 0], [6, 5.8, 0.4]].forEach(([c, rate, pan]) => {
          const o = k.osc('sawtooth', 1, c); k.lfo(rate, 3, o.detune);
          k.chain(o, k.pan(pan), sum);
        });
        k.chain(sum, k.filter('lowpass', 0, 0.5, 4.5), k.filter('peaking', 260, 2, 0, 6), k.filter('peaking', 520, 2.5, 0, 4), k.filter('peaking', 1500, 2, 0, 3), k.out);
      } },

    { id: 'pad', name: 'Warm pad', about: 'Soft triangle waves on the note, with a little low sine under them.',
      build(k) {
        const sum = k.gain(0.42);
        [-4, 0, 5].forEach((c, i) => k.chain(k.osc('triangle', 1, c), k.pan((i - 1) * 0.5), sum));
        k.chain(k.osc('sine', 0.5), k.gain(0.12), sum);
        k.chain(sum, k.filter('lowpass', 0, 0.8, 3), k.out);
      } },

    { id: 'bottle', name: 'Bottle wind', about: 'Air blown steadily across the mouth of a bottle: breath that holds the note.',
      build(k) {
        const gust = k.gain(0.55); k.drift(gust.gain, 0.04, 1.2);
        const wind = k.noise();
        k.chain(wind, k.filter('bandpass', 0, 45, 1), k.gain(2.2), gust);
        k.chain(wind, k.filter('lowpass', 900, 0.3), k.gain(0.01), gust);
        k.chain(k.osc('sine'), k.gain(0.1), gust);
        gust.connect(k.out);
      } },

    { id: 'flute', name: 'Flute', about: 'A low wooden flute held on the note, the air audible in it.',
      build(k) {
        const breath = k.gain(0.36); k.drift(breath.gain, 0.02, 1.5);
        [[1, 1], [2, 0.22], [3, 0.07], [4, 0.02]].forEach(([m, a]) => { const o = k.osc('sine', m); k.lfo(4.8, 3, o.detune); k.chain(o, k.gain(a), breath); });
        k.chain(k.noise(), k.filter('bandpass', 0, 1.6, 2.2), k.gain(0.045), breath);
        k.chain(k.noise(), k.filter('bandpass', 0, 20, 1), k.gain(0.25), breath);
        breath.connect(k.out);
      } },

    // ---- after blown and bowed instruments: held, on the note; what wavers does so slightly and unevenly, the way a
    //      hand or a lung does ----

    { id: 'hum', set: 'natural', name: 'Humming', about: 'Two people humming the note with their mouths closed.',
      build(k) {
        const voice = k.shape(24, n => 1 / Math.pow(n, 1.9));
        [[-4, 0.25], [4, -0.25]].forEach(([c, pan]) => {
          const o = k.osc(voice, 1, c), g = k.gain(0.3);
          k.lfo(4.9 + pan, 3, o.detune); k.drift(o.detune, 2.5, 3); k.drift(g.gain, 0.02, 2);
          k.chain(o, k.filter('lowpass', 1300, 0.7), k.filter('peaking', 280, 1.5, 0, 7), k.filter('peaking', 1000, 3, 0, 3), g, k.pan(pan), k.out);
        });
      } },

    { id: 'clarinet', set: 'natural', name: 'Clarinet', about: 'A clarinet low in its range, played quietly: hollow and dark.',
      build(k) {
        const o = k.osc(k.shape(15, n => n % 2 ? 1 / Math.pow(n, 1.35) : 0.02 / n)), g = k.gain(0.3);
        k.drift(o.detune, 2, 3); k.drift(g.gain, 0.02, 1.5);
        k.chain(o, k.filter('lowpass', 0, 0.7, 4), k.filter('peaking', 1500, 2, 0, -4), g, k.out);
        k.chain(k.noise(), k.filter('bandpass', 0, 1.5, 3), k.gain(0.014), k.out);
      } },

    { id: 'horn', set: 'natural', name: 'French horns', about: 'Two horns in unison across a hall: mellow and round.',
      build(k) {
        const brass = k.shape(14, n => 1 / Math.pow(n, 1.45)), sum = k.gain(0.28);
        [[-4, -0.35], [4, 0.35]].forEach(([c, pan]) => { const o = k.osc(brass, 1, c); k.drift(o.detune, 2.5, 2.5); k.chain(o, k.pan(pan), sum); });
        k.drift(sum.gain, 0.015, 1);
        k.chain(sum, k.filter('lowpass', 0, 0.6, 3), k.filter('peaking', 450, 1.5, 0, 3), k.out);
      } },

    { id: 'solo-cello', set: 'natural', name: 'Solo cello', about: 'One cello bowed slowly on the note, with a little rosin in the sound.',
      build(k) {
        const o = k.osc(k.shape(28, n => 1 / Math.pow(n, 1.1))), g = k.gain(0.32);
        k.lfo(5.3, 3.5, o.detune); k.drift(o.detune, 2.5, 4); k.drift(g.gain, 0.02, 3);
        k.chain(o, k.filter('lowpass', 0, 0.5, 5), k.filter('peaking', 300, 3, 0, 4), k.filter('peaking', 520, 3, 0, 3), k.filter('highshelf', 3200, 1, 0, -9), g, k.out);
        k.chain(k.noise(), k.filter('bandpass', 2600, 1), k.gain(0.006), k.out);
      } },

    // ---- recorded: whatever cover/drones/index.js lists ----
    ...((window.PLATE_DRONES && window.PLATE_DRONES.voices) || []).map(d => ({
      id: d.id, set: 'recorded', name: d.name, about: d.about || '',
      build(k) { k.sample(d.clips.map(c => ({ ...c, url: new URL('drones/' + c.file, HERE).href })), d.octave || 0); } })),
  ];

  // Levels: each synthesised voice measured in the Tone Lab at 220, 440 and 740 Hz and brought to about the same loudness
  // (-14 dB RMS, with the plain tone a little above), so choosing between them is a choice of colour and not of volume.
  // Recorded clips carry their own gain, measured when they are made.
  const TRIM = { sine: 0.75, bowl: 1.4, glass: 0.85, plate: 2.9, choir: 4.5, organ: 1.1, harmonium: 2.5, pad: 0.8, bottle: 5.5,
    flute: 0.92, hum: 0.8, clarinet: 0.9, 'solo-cello': 1.15 };

  window.PlateVoices = {
    list: VOICES.map(({ id, name, about, set }) => ({ id, name, about, set: set || 'first' })),
    make(id, ctx, out, freq = 440) {
      const voice = VOICES.find(v => v.id === id) || VOICES[0];
      const trim = ctx.createGain(); trim.gain.value = TRIM[voice.id] || 1; trim.connect(out);
      const made = kit(ctx, trim, freq);
      voice.build(made.k);
      return { set: made.set, stop() { made.stop(); trim.disconnect(); } };
    },
    saved() {
      const store = window.PLATE_VOICE_VERSIONS, v = store && store.versions.find(x => x.id === store.active);
      const voice = v && VOICES.some(x => x.id === v.config.voice) ? v.config.voice : 'sine';
      return { voice, room: v && Number.isFinite(v.config.room) ? Math.min(100, Math.max(0, v.config.room)) : 0 };
    },
    menu(currentId, onPick) {
      const WAVES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/></svg>';   // Lucide's audio-lines
      const SETS = { first: 'Tone', natural: 'Natural', recorded: 'Recorded' };
      const css = document.createElement('style');
      // beside the Materials key, wherever that is; the list is longer than the window is tall, so it scrolls
      css.textContent = `
        .mats.tones { left: calc(20px + var(--mats-w, 132px) + 8px); }
        .tones .mats__menu { flex-wrap: nowrap; max-height: min(520px, calc(100vh - 110px)); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
        @media (max-width: 600px), (max-height: 520px) {
          .mats.tones { left: calc(max(12px, env(safe-area-inset-left)) + var(--mats-w, 132px) + 8px); }
          .tones .mats__menu { left: calc(-1 * (var(--mats-w, 132px) + 8px)); max-height: calc(100vh - 80px); }
        }`;
      document.head.append(css);
      const nav = document.createElement('nav');
      nav.className = 'mats tones matte matte--dark';
      nav.setAttribute('aria-label', 'Plate controls: tone');
      let last = null;
      nav.innerHTML = `
        <ul class="mats__menu m-panel m-panel--col m-menu" id="tones-menu" role="radiogroup" aria-label="Tone">
          ${VOICES.map((v) => {
            const set = v.set || 'first', head = set !== last ? `<li class="m-menu__head m-legend m-legend--dim" role="presentation">${SETS[set]}</li>` : '';
            last = set;
            return head + `<li role="presentation"><button class="m-menu__item" type="button" role="radio" data-id="${v.id}" aria-checked="${v.id === currentId}">${v.name}</button></li>`;
          }).join('')}
        </ul>
        <button class="mats__toggle m-key" type="button" aria-expanded="false" aria-controls="tones-menu">${WAVES}Tone</button>`;
      document.body.append(nav);
      const mats = document.querySelector('.mats:not(.tones) .mats__toggle');
      const place = () => { if (mats) nav.style.setProperty('--mats-w', mats.offsetWidth + 'px'); };
      place(); addEventListener('resize', place);
      const toggle = nav.querySelector('.mats__toggle');
      const set = (open) => {
        nav.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', open);
        if (open) nav.querySelector('[aria-checked="true"]')?.scrollIntoView({ block: 'nearest' });
      };
      toggle.addEventListener('click', () => set(!nav.classList.contains('is-open')));
      addEventListener('pointerdown', (e) => { if (!nav.contains(e.target)) set(false); });
      addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
      nav.querySelector('.mats__menu').addEventListener('click', (e) => {
        const b = e.target.closest('[data-id]'); if (!b) return;
        nav.querySelectorAll('[data-id]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        onPick(b.dataset.id);
      });
      return nav;
    },
    // a room: three and a half seconds of noise dying away, the top of it going first
    space(ctx) {
      const len = Math.floor(ctx.sampleRate * 3.5), buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const ch = buf.getChannelData(c); let low = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len, keep = 0.08 + 0.5 * (1 - t) ** 2;   // a one-pole lowpass that closes as the tail goes
          low += ((Math.random() * 2 - 1) - low) * keep;
          ch[i] = low * Math.pow(1 - t, 2.6) * (i < 400 ? i / 400 : 1);
        }
      }
      const conv = ctx.createConvolver(); conv.buffer = buf;
      return conv;
    },
  };
})();
