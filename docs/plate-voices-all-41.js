/* Voices for the plate: ways to hear the frequency the Chladni plate is driven at, beside the cover's plain sine.
   Each is built from oscillators, noise and filters (no samples), follows the frequency as it glides, and is meant to
   be left running: slow movement inside the sound, nothing that tires the ear. Auditioned in the Tone Lab
   (experiments/tone-lab/).

   PlateVoices.list            the voices, in order: { id, name, about, set }; set is 'first' (the synthesised
                               set) or 'natural' (plucked, struck, blown, bowed and found sounds)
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
  // One kit per voice: it keeps count of what was started, so stop() ends it all, and of what follows the frequency.
  function kit(ctx, out, freq) {
    const live = [], subs = [], timers = [];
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
      // something struck now and then: fn(time) is called at uneven gaps of min to max seconds
      every(fn, min, max) {
        const go = () => { if (dead) return; fn(now() + 0.02); timers.push(setTimeout(go, (min + Math.random() * (max - min)) * 1000)); };
        timers.push(setTimeout(go, 60));
      },
      // one struck partial: a sine that rings down over `decay` seconds and is then let go
      ping(hz, at, peak, decay, pan = 0, attack = 0.004, to = out) {
        const o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner();
        o.frequency.value = hz; p.pan.value = pan;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + attack); g.gain.setTargetAtTime(0, at + attack, decay / 5);
        o.connect(g).connect(p).connect(to); o.start(at); o.stop(at + decay * 1.6 + 0.1);
      },
      // ---- for the natural voices ----
      // An unsteady hand or breath: a parameter moved by slow noise, never the same twice, where an LFO would be a
      // machine's even wobble. depth is roughly how far it strays (rms), hz how quickly it wanders.
      drift(param, depth, hz = 4) {
        const src = k.noise(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        lp.type = 'lowpass'; lp.frequency.value = hz; lp.Q.value = 0.5;
        g.gain.value = depth * 110 / Math.sqrt(hz / 4);
        src.connect(lp).connect(g).connect(param);
        return g;
      },
      // a breath, a bow stroke: fn(at, seconds) for each phrase, with a rest between them
      phrases(fn, minDur, maxDur, minRest, maxRest, first = 0.05) {
        const go = () => {
          if (dead) return;
          const dur = minDur + Math.random() * (maxDur - minDur), rest = minRest + Math.random() * (maxRest - minRest);
          fn(now() + 0.03, dur);
          timers.push(setTimeout(go, (dur + rest) * 1000));
        };
        timers.push(setTimeout(go, first * 1000));
      },
      // a level that comes up, holds and falls away over one phrase
      swell(param, at, dur, peak, attack = 0.4, release = 0.6) {
        param.cancelScheduledValues(at);
        param.setTargetAtTime(peak, at, attack / 3);
        param.setTargetAtTime(0, at + Math.max(attack, dur - release), release / 3);
      },
      // A plucked or struck string, worked out the way a string behaves (Karplus-Strong): a burst of noise goes round a
      // loop one period long, losing its top a little on every pass. soft dulls what sets it going (a fingertip, a felt
      // hammer); pos is where along the string it is plucked, which hollows the tone.
      string(hz, at, { loud = 0.3, decay = 3, soft = 0.5, pos = 0.2, pan = 0, to = out } = {}) {
        const sr = ctx.sampleRate, D = sr / hz - 0.5, L = Math.max(2, Math.floor(D - 0.05)), fr = D - L, C = (1 - fr) / (1 + fr);
        const len = Math.floor(sr * Math.min(7, decay * 1.4)), buf = ctx.createBuffer(1, len, sr), o = buf.getChannelData(0);
        const ex = new Float32Array(L), line = new Float32Array(L), a = 1 - soft * 0.93;
        let lp = 0, mean = 0, peak = 0;
        for (let i = 0; i < L * 2; i++) { lp += ((Math.random() * 2 - 1) - lp) * a; if (i >= L) ex[i - L] = lp; }
        const off = Math.max(1, Math.round(L * pos));
        for (let i = 0; i < L; i++) { line[i] = ex[i] - 0.9 * ex[(i + off) % L]; mean += line[i] / L; }
        for (let i = 0; i < L; i++) { line[i] -= mean; peak = Math.max(peak, Math.abs(line[i])); }
        for (let i = 0; i < L; i++) line[i] /= peak || 1;
        const rho = Math.pow(10, -3 / (decay * hz));
        let prev = 0, apx = 0, apy = 0, idx = 0;
        for (let i = 0; i < len; i++) {
          const x = line[idx]; o[i] = x;
          const avg = 0.5 * (x + prev) * rho; prev = x;
          const y = C * avg + apx - C * apy; apx = avg; apy = y;
          line[idx] = y; idx = (idx + 1) % L;
        }
        for (let i = 0; i < 400 && i < len; i++) o[len - 1 - i] *= i / 400;
        const src = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner();
        src.buffer = buf; g.gain.value = loud; p.pan.value = pan;
        src.connect(g).connect(p).connect(to); src.start(at);
      },
      // the knock of whatever did the striking: a short burst of noise through one filter
      thump(at, hz, q, peak, dur, pan = 0, type = 'bandpass', to = out) {
        const src = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner();
        src.buffer = hiss(ctx); b.type = type; b.frequency.value = hz; b.Q.value = q; p.pan.value = pan;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + 0.003); g.gain.setTargetAtTime(0, at + 0.003, dur / 4);
        src.connect(b).connect(g).connect(p).connect(to); src.start(at, Math.random() * 4); src.stop(at + dur * 2 + 0.05);
      },
      // one sounded note with a shape and, if asked, a bend: bend is [[seconds in, ratio], ...] from the note's pitch
      tone(type, hz, at, { attack = 0.05, hold = 0.3, release = 0.3, peak = 0.2, pan = 0, bend = null, to = out } = {}) {
        const o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner();
        if (typeof type === 'string') o.type = type; else o.setPeriodicWave(type);
        p.pan.value = pan;
        if (bend) { o.frequency.setValueAtTime(hz * bend[0][1], at); bend.slice(1).forEach(([t, r]) => o.frequency.exponentialRampToValueAtTime(hz * r, at + t)); }
        else o.frequency.value = hz;
        g.gain.setValueAtTime(0, at); g.gain.setTargetAtTime(peak, at, attack / 3); g.gain.setTargetAtTime(0, at + attack + hold, release / 3);
        o.connect(g).connect(p).connect(to); o.start(at); o.stop(at + attack + hold + release * 2.5);
        return { osc: o, gain: g };
      },
      // a wave from a rule for the strength of each harmonic
      shape(count, amp) { return k.wave(Array.from({ length: count }, (_, i) => amp(i + 1))); },
    };
    return {
      k,
      set(v) { f = v; subs.forEach(s => s(v)); },
      stop() { dead = true; timers.forEach(clearTimeout); live.forEach(o => { try { o.stop(); } catch (e) {} }); },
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
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const VOICES = [
    { id: 'sine', name: 'Plain tone', about: 'The cover as it is now: one sine wave.',
      build(k) { k.chain(k.osc('sine'), k.gain(0.5), k.out); } },

    { id: 'bowl', name: 'Singing bowl', about: 'A bronze bowl rubbed at the rim: four ringing partials, each a pair a hair apart, so they beat slowly against each other.',
      build(k) {
        [[1, 1], [2.71, 0.42], [5.2, 0.16], [8.1, 0.06]].forEach(([m, a], i) => {
          [-1, 1].forEach(side => k.chain(k.osc('sine', m, side * (1.2 + i * 0.5)), k.gain(a * 0.27), k.pan(side * 0.5), k.out));
        });
      } },

    { id: 'glass', name: 'Glass harmonica', about: 'A wet finger on a turning glass: a pure tone with a breath of friction at the same pitch.',
      build(k) {
        const body = k.gain(0.4); body.connect(k.out);
        k.lfo(0.17, 0.08, body.gain);
        [[1, 1], [2, 0.1], [3, 0.035]].forEach(([m, a]) => k.chain(k.osc('sine', m), k.gain(a), body));
        k.chain(k.noise(), k.filter('bandpass', 0, 28, 1), k.gain(0.5), body);
        k.chain(k.noise(), k.filter('bandpass', 0, 30, 6), k.gain(0.05), body);
      } },

    { id: 'plate', name: 'Bowed plate', about: 'A violin bow drawn down the plate’s edge: bow noise ringing through the plate’s own uneven overtones.',
      build(k) {
        const bow = k.gain(1), sum = k.gain(0.5); sum.connect(k.out);
        k.noise().connect(bow); k.chain(k.osc('sawtooth'), k.gain(0.05), bow);
        k.lfo(0.31, 0.25, bow.gain);
        [[1, 1.6, 40], [2.32, 0.8, 55], [3.9, 0.5, 60], [5.74, 0.28, 70]].forEach(([m, a, q], i) =>
          k.chain(bow, k.filter('bandpass', 0, q, m), k.gain(a), k.pan(i % 2 ? 0.35 : -0.35), sum));
        k.chain(k.osc('sine'), k.gain(0.12), sum);
      } },

    { id: 'choir', name: 'Choir', about: 'Voices holding an open vowel, a few singers slightly apart, the vowel slowly opening and closing.',
      build(k) {
        const throat = k.gain(1), sum = k.gain(0.5);
        [-9, 0, 8].forEach((c, i) => { const o = k.osc('sawtooth', 1, c); k.lfo(4.6 + i * 0.5, 7, o.detune); k.chain(o, k.gain(0.3), throat); });
        [[700, 9, 1], [1120, 10, 0.5], [2700, 12, 0.2]].forEach(([hz, q, a], i) => {
          const b = k.filter('bandpass', hz, q);
          if (i < 2) k.lfo(0.07 + i * 0.04, hz * 0.22, b.frequency);
          k.chain(throat, b, k.gain(a), sum);
        });
        k.chain(sum, k.filter('lowpass', 5000, 0.5), k.out);
      } },

    { id: 'organ', name: 'Pipe organ', about: 'Flute stops in a stone room: the note with soft octaves stacked above it, turning slowly as if through a rotating speaker.',
      build(k) {
        const o = k.osc(k.wave([1, 0.55, 0.04, 0.28, 0, 0.1, 0, 0.05])), g = k.gain(0.3), p = k.pan(0);
        k.lfo(0.7, 0.05, g.gain); k.lfo(0.7, 0.4, p.pan); k.lfo(0.7, 2, o.detune);
        k.chain(o, g, p, k.out);
        k.chain(k.osc('sine', 0.5), k.gain(0.12), k.out);
      } },

    { id: 'harmonium', name: 'Harmonium', about: 'Two reeds a shade out of tune with each other, breathing with the bellows.',
      build(k) {
        const reed = k.wave([1, 0.5, 0.62, 0.3, 0.38, 0.16, 0.2, 0.08, 0.1, 0.04, 0.05]);
        const air = k.gain(0.2);
        k.lfo(0.13, 0.05, air.gain);
        [-6, 6].forEach(c => k.chain(k.osc(reed, 1, c), k.pan(c / 15), air));
        k.chain(k.osc(reed, 0.5, 2), k.gain(0.4), air);
        k.chain(air, k.filter('lowpass', 0, 0.7, 7), k.out);
      } },

    { id: 'tanpura', name: 'Tanpura', about: 'The drone behind Indian classical music: a buzzing string whose overtones climb and fall on their own.',
      build(k) {
        const strings = k.gain(1), sum = k.gain(0.42); sum.connect(k.out);
        [[0.5, 0.5], [1, 0.4], [0.75, 0.22]].forEach(([m, a], i) => k.chain(k.osc('sawtooth', m, i * 3 - 3), k.gain(a), strings));
        const sweep = k.filter('bandpass', 0, 7, 4.5), depth = k.lfo(0.11, 0, sweep.frequency);
        k.track(v => depth.gain.setTargetAtTime(v * 3, k.ctx.currentTime, 0.05));
        k.chain(strings, sweep, k.gain(1.5), sum);
        k.chain(strings, k.filter('lowpass', 0, 0.6, 2), k.gain(0.5), sum);
      } },

    { id: 'cello', name: 'Cello section', about: 'Three bowed strings on one note, each with its own slow vibrato, through a wooden body.',
      build(k) {
        const sum = k.gain(0.3);
        [[-9, 4.7, -0.4], [0, 5.3, 0], [8, 5.8, 0.4]].forEach(([c, rate, pan]) => {
          const o = k.osc('sawtooth', 1, c); k.lfo(rate, 8, o.detune);
          k.chain(o, k.pan(pan), sum);
        });
        k.chain(k.osc('sawtooth', 0.5), k.gain(0.35), sum);
        k.chain(sum, k.filter('lowpass', 0, 0.5, 4.5), k.filter('peaking', 260, 2, 0, 6), k.filter('peaking', 520, 2.5, 0, 4), k.filter('peaking', 1500, 2, 0, 3), k.out);
      } },

    { id: 'tape', name: 'Tape strings', about: 'A string ensemble on worn tape: wide and soft, the pitch drifting a little as the reel turns.',
      build(k) {
        const sum = k.gain(0.2);
        const oscs = [-14, -5, 5, 13].map((c, i) => { const o = k.osc('sawtooth', 1, c); k.chain(o, k.pan((i - 1.5) / 2), sum); return o; });
        oscs.forEach(o => { k.lfo(0.55, 7, o.detune); k.lfo(6.8, 1.5, o.detune); });
        k.chain(sum, k.filter('lowpass', 0, 0.4, 3.5), k.filter('highshelf', 3500, 1, 0, -8), k.out);
        k.chain(k.noise(), k.filter('lowpass', 6000, 0.3), k.gain(0.006), k.out);
      } },

    { id: 'pad', name: 'Warm pad', about: 'Soft triangle waves over an octave of low sine, a filter opening and closing like slow breath.',
      build(k) {
        const sum = k.gain(0.42);
        [-5, 0, 6].forEach((c, i) => k.chain(k.osc('triangle', 1, c), k.pan((i - 1) * 0.5), sum));
        k.chain(k.osc('sine', 0.5), k.gain(0.6), sum);
        const lp = k.filter('lowpass', 0, 0.8, 3), depth = k.lfo(0.08, 0, lp.frequency);
        k.track(v => depth.gain.setTargetAtTime(v * 1.6, k.ctx.currentTime, 0.05));
        k.chain(sum, lp, k.out);
      } },

    { id: 'fifths', name: 'Open fifths', about: 'The note, its fifth and its octaves as pure tones, each swelling and fading at its own pace.',
      build(k) {
        [[1, 0.3, 0.05], [1.5, 0.2, 0.073], [2, 0.16, 0.091], [3, 0.08, 0.117], [0.5, 0.22, 0.041]].forEach(([m, a, rate], i) => {
          const g = k.gain(a * 0.6); k.lfo(rate, a * 0.4, g.gain);
          k.chain(k.osc('sine', m), g, k.pan(((i * 2) % 5 - 2) / 3), k.out);
        });
      } },

    { id: 'beat', name: 'Beating pair', about: 'Two pure tones a fraction apart, one in each ear, so the note slowly pulses; a low octave underneath.',
      build(k) {
        [-1, 1].forEach(side => k.chain(k.osc('sine', 1, side * 2.4), k.gain(0.3), k.pan(side * 0.85), k.out));
        [-1, 1].forEach(side => k.chain(k.osc('sine', 2, side * 0.9), k.gain(0.05), k.pan(-side * 0.6), k.out));
        k.chain(k.osc('sine', 0.5), k.gain(0.22), k.out);
      } },

    { id: 'aurora', name: 'Aurora', about: 'The first eight overtones of the note, each drifting in and out by itself, so the colour never repeats.',
      build(k) {
        for (let n = 1; n <= 8; n++) {
          const a = 0.34 / Math.pow(n, 0.85), g = k.gain(n === 1 ? a : a * 0.5);
          if (n > 1) k.lfo(rnd(0.03, 0.16), a * 0.5, g.gain);
          k.chain(k.osc('sine', n), g, k.pan(n === 1 ? 0 : (n % 2 ? -1 : 1) * rnd(0.3, 0.8)), k.out);
        }
      } },

    { id: 'shimmer', name: 'Shimmer', about: 'A soft tone with octaves glinting above it and a thread of air at the top.',
      build(k) {
        k.chain(k.osc('sine'), k.gain(0.32), k.out);
        k.chain(k.osc('triangle', 1, 4), k.gain(0.08), k.out);
        [[2, 0.12, 0.09], [3, 0.06, 0.13], [4, 0.07, 0.07], [6, 0.03, 0.11], [8, 0.025, 0.05]].forEach(([m, a, rate], i) => {
          const g = k.gain(a * 0.5); k.lfo(rate, a * 0.5, g.gain);
          k.chain(k.osc('sine', m, i * 2 - 4), g, k.pan(i % 2 ? 0.6 : -0.6), k.out);
        });
        const air = k.gain(0.1); k.lfo(0.21, 0.08, air.gain);
        k.chain(k.noise(), k.filter('bandpass', 0, 45, 8), air, k.out);
      } },

    { id: 'fm-glass', name: 'Glass bells', about: 'A held bell tone made by one sine bending another: clear and slightly metallic, its brightness slowly turning.',
      build(k) {
        const car = k.osc('sine'), mod = k.osc('sine', 3.5), index = k.gain(0);
        const sway = k.lfo(0.09, 0, index.gain);
        k.track(v => { index.gain.setTargetAtTime(v * 0.45, k.ctx.currentTime, 0.05); sway.gain.setTargetAtTime(v * 0.3, k.ctx.currentTime, 0.05); });
        mod.connect(index).connect(car.frequency);
        k.chain(car, k.gain(0.36), k.out);
        k.chain(k.osc('sine', 0.5), k.gain(0.12), k.out);
      } },

    { id: 'fm-keys', name: 'Electric piano', about: 'The held chord of an old electric piano, swaying from side to side through its tremolo.',
      build(k) {
        const car = k.osc('sine'), mod = k.osc('sine', 1), index = k.gain(0);
        const sway = k.lfo(0.06, 0, index.gain);
        k.track(v => { index.gain.setTargetAtTime(v * 0.9, k.ctx.currentTime, 0.05); sway.gain.setTargetAtTime(v * 0.5, k.ctx.currentTime, 0.05); });
        mod.connect(index).connect(car.frequency);
        const p = k.pan(0), g = k.gain(0.3);
        k.lfo(1.1, 0.7, p.pan); k.lfo(1.1, 0.05, g.gain);
        k.chain(car, g, p, k.out);
        k.chain(k.osc('sine', 2, 3), k.gain(0.05), p);
      } },

    { id: 'bells', name: 'Bell cloud', about: 'Small bells struck at uneven moments, on the note and its octaves and fifths, each ringing for a long time.',
      build(k) {
        k.chain(k.osc('sine'), k.gain(0.07), k.out);   // the note itself, faintly, between the strikes
        k.every(at => {
          const m = pick([0.5, 1, 1, 1, 2, 1.5, 3, 2]), pan = rnd(-0.8, 0.8), loud = rnd(0.1, 0.2) / Math.sqrt(m);
          k.ping(k.f * m, at, loud, rnd(4, 7), pan);
          k.ping(k.f * m * 2.76, at, loud * 0.3, 2.2, pan);
          k.ping(k.f * m * 5.4, at, loud * 0.12, 0.9, pan);
        }, 0.6, 2.4);
      } },

    { id: 'kalimba', name: 'Kalimba rain', about: 'Thumb-piano tines plucked like slow rain, scattered over the note, its fifth and its octaves.',
      build(k) {
        k.chain(k.osc('sine', 0.5), k.gain(0.1), k.out);
        k.every(at => {
          const m = pick([1, 1, 1, 2, 2, 1.5, 0.5, 3]), pan = rnd(-0.7, 0.7), loud = rnd(0.12, 0.26) / Math.sqrt(m);
          k.ping(k.f * m, at, loud, rnd(1.2, 2), pan, 0.002);
          k.ping(k.f * m * 5.9, at, loud * 0.35, 0.09, pan, 0.001);
        }, 0.18, 1);
      } },

    { id: 'bottle', name: 'Bottle wind', about: 'Wind across the mouth of a bottle: air that finds the note and loses it again in gusts.',
      build(k) {
        const gust = k.gain(0.55); k.lfo(0.13, 0.3, gust.gain); k.lfo(0.31, 0.15, gust.gain);
        const wind = k.noise();
        k.chain(wind, k.filter('bandpass', 0, 45, 1), k.gain(2.2), gust);
        k.chain(wind, k.filter('bandpass', 0, 60, 2), k.gain(0.5), gust);
        k.chain(wind, k.filter('lowpass', 900, 0.3), k.gain(0.012), gust);
        k.chain(k.osc('sine'), k.gain(0.05), gust);
        gust.connect(k.out);
      } },

    { id: 'flute', name: 'Flute', about: 'A low wooden flute held on one breath, with a gentle vibrato and the air audible in it.',
      build(k) {
        const breath = k.gain(0.36); k.lfo(0.19, 0.06, breath.gain);
        [[1, 1], [2, 0.22], [3, 0.07], [4, 0.02]].forEach(([m, a]) => { const o = k.osc('sine', m); k.lfo(4.8, 9, o.detune); k.chain(o, k.gain(a), breath); });
        k.chain(k.noise(), k.filter('bandpass', 0, 1.6, 2.2), k.gain(0.045), breath);
        k.chain(k.noise(), k.filter('bandpass', 0, 20, 1), k.gain(0.25), breath);
        breath.connect(k.out);
      } },

    // ---- the natural set: plucked, struck, blown, bowed and found sounds. Strings are worked out as strings, breath
    //      comes in phrases with rests, and what wavers does so unevenly, the way a hand or a lung does. ----

    { id: 'guitar', set: 'natural', name: 'Nylon guitar', about: 'A classical guitar picking slowly through the note, its fifth and its octaves, in a small wooden body.',
      build(k) {
        const body = k.filter('lowpass', 3200, 0.5); k.chain(body, k.filter('peaking', 190, 1.5, 0, 5), k.filter('peaking', 400, 2, 0, 2), k.out);
        const run = [0.5, 1, 1.5, 2, 1.5, 1, 0.75, 1]; let i = 0;
        k.every(at => {
          const m = run[i++ % run.length];
          k.string(k.f * m, at, { loud: rnd(0.24, 0.36), decay: 2.6, soft: 0.55, pos: 0.16, pan: rnd(-0.15, 0.15), to: body });
          k.thump(at, 2200, 0.8, 0.012, 0.012, 0, 'bandpass', body);
        }, 0.42, 0.74);
      } },

    { id: 'harp', set: 'natural', name: 'Harp', about: 'A concert harp, plucked in the middle of the string, a note or two at a time and left to ring.',
      build(k) {
        const body = k.filter('lowpass', 5200, 0.5); k.chain(body, k.filter('peaking', 280, 1.2, 0, 3), k.out);
        k.every(at => {
          const notes = Math.random() < 0.4 ? 2 : 1;
          for (let n = 0; n < notes; n++) {
            const m = pick([0.5, 0.75, 1, 1, 1.5, 2, 2, 3]);
            k.string(k.f * m, at + n * rnd(0.09, 0.2), { loud: rnd(0.2, 0.32) / Math.pow(m, 0.3), decay: 4.5, soft: 0.3, pos: 0.48, pan: rnd(-0.6, 0.6), to: body });
          }
        }, 0.7, 2.1);
      } },

    { id: 'felt-piano', set: 'natural', name: 'Felt piano', about: 'An upright piano with felt laid over the strings: soft, close, a little uneven, the hammers audible.',
      build(k) {
        const body = k.filter('lowpass', 2100, 0.6); k.chain(body, k.filter('peaking', 240, 1, 0, 4), k.out);
        k.every(at => {
          const m = pick([0.5, 1, 1, 1, 2, 1.5, 0.75]), loud = rnd(0.2, 0.34), pan = rnd(-0.25, 0.25);
          [-1.6, 1.4].forEach(c => k.string(k.f * m * Math.pow(2, c / 1200), at, { loud, decay: 5.5, soft: 0.86, pos: 0.12, pan, to: body }));
          k.thump(at, 300, 0.7, loud * 0.12, 0.03, pan, 'lowpass');
          k.thump(at + rnd(0.05, 0.09), 1400, 1, 0.004, 0.02, pan);   // the key coming back up
        }, 1.1, 3);
      } },

    { id: 'marimba', set: 'natural', name: 'Marimba roll', about: 'Soft mallets rolling on one rosewood bar, the roll swelling and easing as a player would let it.',
      build(k) {
        let hand = 1;
        k.every(at => {
          hand = -hand;
          const loud = (0.1 + 0.07 * Math.sin(at * 0.45) + rnd(-0.02, 0.02));
          k.ping(k.f, at, loud, 1, hand * 0.18, 0.006);
          k.ping(k.f * 4, at, loud * 0.2, 0.22, hand * 0.18, 0.003);
          k.ping(k.f * 9.9, at, loud * 0.05, 0.05, hand * 0.18, 0.002);
          k.thump(at, 700, 0.8, loud * 0.1, 0.014, hand * 0.18);
        }, 0.105, 0.15);
        k.chain(k.osc('sine', 0.5), k.gain(0.03), k.out);   // the resonator tube under the bar
      } },

    { id: 'handpan', set: 'natural', name: 'Handpan', about: 'A steel handpan played with the fingertips: a round note with its octave and twelfth inside it, and the pat of the hand.',
      build(k) {
        k.every(at => {
          const m = pick([1, 1, 1, 2, 1.5, 0.5, 0.75]), loud = rnd(0.14, 0.26) / Math.pow(m, 0.4), pan = rnd(-0.5, 0.5);
          k.ping(k.f * m, at, loud, 2.6, pan, 0.006);
          k.ping(k.f * m * 2, at, loud * 0.42, 1.7, pan, 0.005);
          k.ping(k.f * m * 3, at, loud * 0.22, 1.1, pan, 0.004);
          k.thump(at, 170, 0.9, loud * 0.5, 0.035, pan, 'lowpass');
        }, 0.45, 1.5);
      } },

    { id: 'bamboo', set: 'natural', name: 'Bamboo chimes', about: 'Hollow bamboo tubes knocking together when the wind takes them, a few at a time.',
      build(k) {
        const clack = (at) => {
          const m = pick([0.75, 1, 1, 1.125, 1.333, 1.5, 2]) * rnd(0.99, 1.01), pan = rnd(-0.8, 0.8), loud = rnd(0.1, 0.24);
          k.ping(k.f * m, at, loud, 0.32, pan, 0.002);
          k.ping(k.f * m * 2.76, at, loud * 0.25, 0.09, pan, 0.001);
          k.thump(at, Math.min(6000, k.f * m * 3.2), 2.5, loud * 0.5, 0.02, pan);
        };
        k.every(at => { const n = Math.random() < 0.35 ? 1 + Math.floor(rnd(1, 4)) : 1; for (let i = 0; i < n; i++) clack(at + i * rnd(0.06, 0.22)); }, 0.3, 1.9);
        k.chain(k.noise(), k.filter('lowpass', 500, 0.3), k.gain(0.006), k.out);
      } },

    { id: 'temple-bell', set: 'natural', name: 'Temple bell', about: 'A large bronze bell struck with a wooden beam every little while, its hum wavering long after the stroke.',
      build(k) {
        k.every(at => {
          [[0.5, 0.2, 12], [1, 0.22, 10], [1.19, 0.1, 6.5], [1.5, 0.08, 5], [2, 0.1, 4], [2.62, 0.05, 2.6], [3.4, 0.03, 1.6], [4.3, 0.02, 1]].forEach(([m, a, d]) => {
            k.ping(k.f * m - rnd(0.15, 0.5), at, a, d, -0.3, 0.012);
            k.ping(k.f * m + rnd(0.15, 0.5), at, a, d, 0.3, 0.012);
          });
          k.thump(at, 220, 0.6, 0.2, 0.07, 0, 'lowpass');
        }, 7, 10);
      } },

    { id: 'bass', set: 'natural', name: 'Upright bass', about: 'A double bass plucked with the side of the finger, an octave under the note: round, woody, unhurried.',
      build(k) {
        const body = k.filter('lowpass', 1300, 0.6); k.chain(body, k.filter('peaking', 110, 1.2, 0, 5), k.out);
        k.every(at => {
          const m = pick([1, 1, 1, 1.5, 2, 0.75]), loud = rnd(0.4, 0.55);
          k.string(k.f * 0.5 * m, at, { loud, decay: 1.9, soft: 0.72, pos: 0.28, to: body });
          k.thump(at, 900, 0.7, 0.02, 0.02);
        }, 0.9, 2.1);
      } },

    { id: 'hum', set: 'natural', name: 'Humming', about: 'Two people humming with their mouths closed, an octave apart, each taking a breath when they need one.',
      build(k) {
        const voice = k.shape(24, n => 1 / Math.pow(n, 1.9));
        [[1, 0.25, 0], [0.5, -0.25, 2.4]].forEach(([m, pan, first]) => {
          const o = k.osc(voice, m), g = k.gain(0);
          k.lfo(4.9 + m * 0.6, 9, o.detune); k.drift(o.detune, 7, 3); k.drift(g.gain, 0.03, 2);
          k.chain(o, k.filter('lowpass', 1300, 0.7), k.filter('peaking', 280, 1.5, 0, 7), k.filter('peaking', 1000, 3, 0, 3), g, k.pan(pan), k.out);
          const air = k.gain(0); k.chain(k.noise(), k.filter('bandpass', 1800, 0.8), air, k.pan(pan), k.out);
          k.phrases((at, dur) => {
            k.swell(g.gain, at, dur, 0.34, 0.5, 0.9);
            o.detune.setValueAtTime(-45, at); o.detune.setTargetAtTime(0, at, 0.09);   // finding the note
            air.gain.setTargetAtTime(0.012, at + dur + 0.25, 0.12); air.gain.setTargetAtTime(0, at + dur + 0.8, 0.1);   // the breath in
          }, 4, 7, 1.1, 1.8, first);
        });
      } },

    { id: 'whistle', set: 'natural', name: 'Whistling', about: 'Someone whistling the note an octave up, absent-mindedly: a breath of air in it, the pitch sliding into place.',
      build(k) {
        const o = k.osc('sine', 2), g = k.gain(0), air = k.gain(0);
        k.drift(o.detune, 9, 5); k.drift(g.gain, 0.03, 6);
        const vib = k.lfo(5.4, 0, o.detune);
        k.chain(o, g, k.out);
        k.chain(k.noise(), k.filter('bandpass', 0, 14, 2), air, k.out);
        k.chain(k.noise(), k.filter('highpass', 3000, 0.5), k.gain(0.05), air);
        k.phrases((at, dur) => {
          k.swell(g.gain, at, dur, 0.26, 0.12, 0.25); k.swell(air.gain, at, dur, 0.5, 0.06, 0.2);
          o.detune.setValueAtTime(-70, at); o.detune.setTargetAtTime(0, at, 0.05);
          vib.gain.setValueAtTime(0, at); vib.gain.setTargetAtTime(14, at + dur * 0.4, 0.5);   // the vibrato arrives late in the note
        }, 1.8, 4.5, 0.9, 2);
      } },

    { id: 'shakuhachi', set: 'natural', name: 'Bamboo flute', about: 'A shakuhachi: more breath than note at first, the pitch bending up into place and falling away at the end.',
      build(k) {
        const o = k.osc(k.wave([1, 0.36, 0.2, 0.07, 0.04, 0.015])), g = k.gain(0), air = k.gain(0);
        k.drift(o.detune, 6, 3);
        const vib = k.lfo(3.9, 0, o.detune);
        k.chain(o, k.filter('lowpass', 0, 0.6, 5), g, k.out);
        const wind = k.noise();
        k.chain(wind, k.filter('bandpass', 0, 2.5, 1), k.gain(0.5), air, k.out);
        k.chain(wind, k.filter('bandpass', 0, 3, 2.02), k.gain(0.3), air);
        k.chain(wind, k.filter('highpass', 2500, 0.5), k.gain(0.03), air);
        k.drift(air.gain, 0.02, 5);
        k.phrases((at, dur) => {
          k.swell(g.gain, at + 0.08, dur - 0.08, 0.3, 0.5, 1.1);
          air.gain.cancelScheduledValues(at); air.gain.setTargetAtTime(0.5, at, 0.02); air.gain.setTargetAtTime(0.16, at + 0.12, 0.25); air.gain.setTargetAtTime(0, at + dur - 0.6, 0.3);
          o.detune.cancelScheduledValues(at); o.detune.setValueAtTime(-110, at); o.detune.setTargetAtTime(0, at, 0.16); o.detune.setTargetAtTime(-55, at + dur - 0.7, 0.4);
          vib.gain.cancelScheduledValues(at); vib.gain.setValueAtTime(0, at); vib.gain.setTargetAtTime(16, at + dur * 0.35, 0.8);
        }, 4.5, 8, 1.2, 2.4);
      } },

    { id: 'pan-pipes', set: 'natural', name: 'Pan pipes', about: 'Cane pipes blown across the top one at a time, each note starting with a puff of air.',
      build(k) {
        const pipe = k.wave([1, 0.03, 0.26, 0.01, 0.07, 0, 0.02]);
        k.every(at => {
          const m = pick([1, 1, 1.5, 2, 0.75, 1.25, 1]), hold = rnd(0.35, 1), pan = (m - 1.2) * 0.5, hz = k.f * m;
          k.tone(pipe, hz, at, { attack: 0.07, hold, release: 0.3, peak: 0.22, pan, bend: [[0, 0.985], [0.09, 1]] });
          k.thump(at, hz * 1.5, 1.2, 0.09, 0.05, pan);
          k.thump(at + 0.04, hz, 6, 0.1, hold * 0.6, pan);
        }, 0.75, 1.7);
      } },

    { id: 'clarinet', set: 'natural', name: 'Clarinet', about: 'A clarinet low in its range, played quietly: hollow and dark, in long breaths that swell and settle.',
      build(k) {
        const o = k.osc(k.shape(15, n => n % 2 ? 1 / Math.pow(n, 1.35) : 0.02 / n)), g = k.gain(0), lp = k.filter('lowpass', 0, 0.7, 4);
        k.drift(o.detune, 3, 3); k.drift(g.gain, 0.03, 1.5);
        k.chain(o, lp, k.filter('peaking', 1500, 2, 0, -4), g, k.out);
        const air = k.gain(0); k.chain(k.noise(), k.filter('bandpass', 0, 1.5, 3), air, k.out);
        k.phrases((at, dur) => {
          k.swell(g.gain, at, dur, 0.34, dur * 0.35, dur * 0.4);
          k.swell(air.gain, at, dur, 0.018, 0.1, 0.5);
        }, 5, 8.5, 1, 1.8);
      } },

    { id: 'horn', set: 'natural', name: 'French horns', about: 'Two horns in unison across a hall: mellow, growing warmer and a little brighter as they swell.',
      build(k) {
        const brass = k.shape(14, n => 1 / Math.pow(n, 1.45)), sum = k.gain(0), lp = k.filter('lowpass', 500, 0.6);
        [[-4, -0.35], [5, 0.35]].forEach(([c, pan]) => { const o = k.osc(brass, 1, c); k.drift(o.detune, 4, 2.5); k.chain(o, k.pan(pan), sum); });
        k.chain(sum, lp, k.filter('peaking', 450, 1.5, 0, 3), k.out);
        k.phrases((at, dur) => {
          k.swell(sum.gain, at, dur, 0.3, dur * 0.4, dur * 0.4);
          lp.frequency.cancelScheduledValues(at);   // brighter as it gets louder, as brass is
          lp.frequency.setTargetAtTime(Math.min(4000, k.f * 4.5), at, dur * 0.14); lp.frequency.setTargetAtTime(k.f * 1.5, at + dur * 0.6, dur * 0.14);
        }, 5, 8, 0.9, 1.6);
      } },

    { id: 'solo-cello', set: 'natural', name: 'Solo cello', about: 'One cello an octave under the note, bowed slowly: you hear the bow turn at the end of each stroke.',
      build(k) {
        const o = k.osc(k.shape(28, n => 1 / Math.pow(n, 1.1)), 0.5), g = k.gain(0), rosin = k.gain(0);
        const vib = k.lfo(5.3, 11, o.detune); k.drift(vib.gain, 4, 0.7); k.drift(o.detune, 4, 4); k.drift(g.gain, 0.03, 3);
        k.chain(o, k.filter('lowpass', 0, 0.5, 5), k.filter('peaking', 180, 2, 0, 6), k.filter('peaking', 300, 3, 0, 4), k.filter('peaking', 520, 3, 0, 3), k.filter('highshelf', 3200, 1, 0, -9), g, k.out);
        k.chain(k.noise(), k.filter('bandpass', 2600, 1), rosin, k.out);
        k.phrases((at, dur) => {
          k.swell(g.gain, at, dur, 0.36, 0.22, 0.2);
          k.swell(rosin.gain, at, dur, 0.008, 0.05, 0.15);
        }, 2.6, 4.6, 0.02, 0.12);
      } },

    { id: 'aeolian', set: 'natural', name: 'Wind harp', about: 'Strings left out in the wind: no one plays them, and the gusts pick out one overtone, then another.',
      build(k) {
        const wind = k.noise(), sum = k.gain(1.2); sum.connect(k.out);
        for (let n = 1; n <= 10; n++) {
          const g = k.gain(0.5 / Math.sqrt(n));
          k.drift(g.gain, 0.45 / Math.sqrt(n), 0.25);
          k.chain(wind, k.filter('bandpass', 0, 90 + n * 12, n / 2), g, k.pan(((n * 3) % 7 - 3) / 4), sum);
        }
        const bed = k.gain(0.012); k.drift(bed.gain, 0.008, 0.3);
        k.chain(wind, k.filter('lowpass', 700, 0.3), bed, k.out);
      } },

    { id: 'rain', set: 'natural', name: 'Rain on the plate', about: 'Rain falling on the metal plate itself: each drop rings it somewhere along its overtones.',
      build(k) {
        k.every(at => {
          const m = pick([1, 1, 2, 2, 3, 4, 1.5, 6]) * rnd(0.985, 1.015), pan = rnd(-0.9, 0.9), loud = rnd(0.03, 0.12) / Math.sqrt(m);
          k.ping(k.f * m, at, loud, rnd(0.12, 0.5), pan, 0.001);
          k.thump(at, rnd(3000, 7000), 1.5, loud * 0.5, 0.006, pan);
        }, 0.025, 0.13);
        const bed = k.gain(0.014); k.drift(bed.gain, 0.006, 0.4);
        k.chain(k.noise(), k.filter('bandpass', 2600, 0.4), bed, k.out);
      } },

    { id: 'drips', set: 'natural', name: 'Cave drips', about: 'Water dripping into a pool in a cave: each drop a small rising plop, with the cave answering on the note.',
      build(k) {
        k.every(at => {
          const m = pick([1, 1, 2, 1.5, 3, 0.5, 2]), pan = rnd(-0.7, 0.7), loud = rnd(0.12, 0.26), hz = k.f * m;
          k.tone('sine', hz, at, { attack: 0.004, hold: 0.02, release: 0.14, peak: loud, pan, bend: [[0, 0.82], [0.05, 1.22]] });
          k.ping(hz, at + 0.03, loud * 0.22, 1.8, -pan * 0.6, 0.03);
          if (Math.random() < 0.3) k.tone('sine', hz * 1.5, at + rnd(0.09, 0.16), { attack: 0.003, hold: 0.01, release: 0.09, peak: loud * 0.5, pan, bend: [[0, 0.85], [0.04, 1.2]] });
        }, 0.45, 2.4);
        k.chain(k.noise(), k.filter('lowpass', 260, 0.3), k.gain(0.02), k.out);
      } },

    { id: 'owl', set: 'natural', name: 'Owl', about: 'An owl calling from somewhere in the trees: a few soft hoots on the note, then quiet.',
      build(k) {
        const call = k.wave([1, 0.14, 0.05, 0.02]);
        k.every(at => {
          const hz = k.f > 450 ? k.f / 2 : k.f, pan = rnd(-0.5, 0.5), far = rnd(0.6, 1);
          let t = at;
          const hoots = pick([[0.3, 0.16, 0.16, 0.5], [0.4, 0.2, 0.55], [0.22, 0.22, 0.6], [0.35, 0.18, 0.18, 0.18, 0.6]]);
          hoots.forEach((d, i) => {
            const last = i === hoots.length - 1;
            k.tone(call, hz, t, { attack: 0.06, hold: d * 0.7, release: last ? 0.35 : 0.1, peak: 0.3 * far, pan, bend: [[0, 0.94], [d * 0.35, 1.012], [d + (last ? 0.3 : 0.08), last ? 0.9 : 0.97]] });
            k.thump(t, hz, 5, 0.03 * far, d * 0.5, pan);
            t += d + rnd(0.1, 0.22);
          });
        }, 4.5, 8);
        const night = k.gain(0.008); k.drift(night.gain, 0.003, 0.3);
        k.chain(k.noise(), k.filter('bandpass', 1200, 0.3), night, k.out);
      } },

    { id: 'whale', set: 'natural', name: 'Whale song', about: 'A humpback somewhere far off in deep water: long calls that slide slowly onto the note, or away from it.',
      build(k) {
        const call = k.shape(12, n => 1 / Math.pow(n, 1.25));
        const sea = k.filter('lowpass', 1100, 0.7); k.chain(sea, k.filter('peaking', 380, 1.2, 0, 5), k.out);
        k.every(at => {
          const dur = rnd(2, 4.5), away = pick([0.5, 0.667, 0.75, 1.25, 1.5]), arrive = Math.random() < 0.6;
          const t = k.tone(call, k.f, at, { attack: dur * 0.25, hold: dur * 0.45, release: dur * 0.3, peak: 0.3, pan: rnd(-0.5, 0.5), to: sea,
            bend: arrive ? [[0, away], [dur * 0.55, 1], [dur, 1.01]] : [[0, 1], [dur * 0.4, 1.005], [dur, away]] });
          if (Math.random() < 0.5) {   // a groan: the call roughened part of the way through
            const rough = k.ctx.createOscillator(), depth = k.ctx.createGain();
            rough.frequency.value = rnd(18, 32); depth.gain.setValueAtTime(0, at); depth.gain.setTargetAtTime(0.12, at + dur * 0.3, 0.3); depth.gain.setTargetAtTime(0, at + dur * 0.7, 0.3);
            rough.connect(depth).connect(t.gain.gain); rough.start(at); rough.stop(at + dur * 1.8);
          }
        }, 3.2, 6.5);
        const deep = k.gain(0.05); k.drift(deep.gain, 0.02, 0.2);
        k.chain(k.noise(), k.filter('lowpass', 180, 0.5), deep, k.out);
      } },
  ];

  // Levels: each voice measured in the Tone Lab at 220, 440 and 740 Hz and brought to about the same loudness (-14 dB
  // RMS, with the plain tone a little above), so choosing between them is a choice of colour and not of volume.
  const TRIM = { sine: 0.75, bowl: 1.25, plate: 4, choir: 6.3, organ: 1.25, harmonium: 2, tanpura: 3, cello: 0.85, tape: 1.7,
    pad: 0.65, fifths: 1.15, aurora: 1.1, 'fm-keys': 1.25, bells: 2.6, kalimba: 2.2, bottle: 9,
    // the natural set: held voices to the same loudness; plucked and struck ones by their peaks, since most of their time is quiet
    guitar: 3.2, harp: 3.5, 'felt-piano': 2.8, marimba: 2.6, handpan: 2.4, bamboo: 3.2, 'temple-bell': 2, bass: 2.8, hum: 0.55,
    whistle: 1.4, shakuhachi: 1.1, 'pan-pipes': 2.2, clarinet: 0.85, horn: 0.9, 'solo-cello': 0.75, aeolian: 12, rain: 5, drips: 3.5,
    owl: 2.6, whale: 1.2 };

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
      const SETS = { first: 'Tone', natural: 'Natural' };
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
