/* Voices for the plate: ways to hear the frequency the Chladni plate is driven at.
   The rule for all of them: one continuous sound, centred on the frequency the plate is simulating. Nothing struck or
   plucked that dies away, nothing phrased with rests, no pitch that wanders by itself, and only restrained harmony
   above the note.
   The voices are recordings: clips of one held note in cover/drones/, made with ElevenLabs and cut into seamless loops
   by tools/make-drones.mjs, listed in cover/drones/index.js, and repitched here to land on the frequency (the cello
   and the hum sound an octave under it, by Brian's leave, since that is where they were recorded). Beside them is the
   plain sine the cover began with, which is what sounds until the Tone Lab (experiments/tone-lab/) names another
   as the default. The synthesised voices that came first are kept in docs/: plate-voices-all-41.js, and the fifteen
   sustained ones cut down from them, plate-voices-sustained-15.js.

   PlateVoices.list            the voices, in order: { id, name, about, set }; set is 'plain' or 'recorded'
   PlateVoices.make(id, ctx, out, freq)
                               builds one into the node `out` and returns { set(freq), stop() }.
                               set() glides to a frequency; stop() ends everything it started.
                               The caller owns loudness and fades (a gain at `out`).
   PlateVoices.space(ctx)      a ConvolverNode holding a long, soft room made from noise, for the wet send.
   PlateVoices.saved()         { voice, room }: the voice the cover starts with and how much room it has (0 to 100),
                               as set in the Tone Lab (cover/voice-versions.js); the plain tone, dry, without it.
   PlateVoices.menu(id, pick)  the cover's Tone key and its list of the recorded voices, beside the Materials key (whose
                               styles it shares, cover/materials.js); pick(id) is called with the voice chosen.
                               Returns its <nav>. */
(() => {
  const HERE = document.currentScript ? document.currentScript.src : location.href;   // recorded clips are found from here
  // One kit per voice: it keeps count of what was started, so stop() ends it all, and of what follows the frequency.
  function kit(ctx, out, freq) {
    const live = [], subs = [], ends = [];
    let f = freq, dead = false;
    const now = () => ctx.currentTime;
    const k = {
      ctx, out,
      // the plain tone: one sine at the plate's frequency
      sine(level) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f; g.gain.value = level;
        subs.push(v => o.frequency.setTargetAtTime(v, now(), 0.03));
        o.connect(g).connect(out); o.start(); live.push(o);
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
    };
    return {
      k,
      set(v) { f = v; subs.forEach(s => s(v)); },
      stop() { dead = true; ends.forEach(fn => fn()); live.forEach(o => { try { o.stop(); } catch (e) {} }); },
    };
  }

  const VOICES = [
    { id: 'sine', set: 'plain', name: 'Plain tone', about: 'The cover as it began: one sine wave.',
      build(k) { k.sine(0.375); } },
    // whatever cover/drones/index.js lists
    ...((window.PLATE_DRONES && window.PLATE_DRONES.voices) || []).map(d => ({
      id: d.id, set: 'recorded', name: d.name, about: d.about || '',
      build(k) { k.sample(d.clips.map(c => ({ ...c, url: new URL('drones/' + c.file, HERE).href })), d.octave || 0); } })),
  ];

  window.PlateVoices = {
    list: VOICES.map(({ id, name, about, set }) => ({ id, name, about, set })),
    make(id, ctx, out, freq = 440) {
      const voice = VOICES.find(v => v.id === id) || VOICES[0], made = kit(ctx, out, freq);
      voice.build(made.k);
      return { set: made.set, stop: made.stop };
    },
    saved() {
      const store = window.PLATE_VOICE_VERSIONS, v = store && store.versions.find(x => x.id === store.active);
      const voice = v && VOICES.some(x => x.id === v.config.voice) ? v.config.voice : 'sine';
      return { voice, room: v && Number.isFinite(v.config.room) ? Math.min(100, Math.max(0, v.config.room)) : 0 };
    },
    menu(currentId, onPick) {
      const WAVES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/></svg>';   // Lucide's audio-lines
      // the recorded voices, by name, A to Z. The plain tone is the default until the Tone Lab says otherwise, and isn't offered here
      const shown = VOICES.filter(v => v.set === 'recorded').sort((a, b) => a.name.localeCompare(b.name));
      const css = document.createElement('style');
      // Beside the Materials key, wherever that is. Every voice shows at once: the list runs down in as many columns
      // as it takes to fit the window's height (place(), below), and only scrolls if the window is too narrow for them.
      css.textContent = `
        .mats.tones { left: calc(20px + var(--mats-w, 132px) + 8px); }
        .tones .mats__menu { display: grid; grid-auto-flow: column; grid-template-rows: repeat(var(--rows, 14), auto); min-width: 0;
          max-height: calc(100vh - 110px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
        .tones .mats__menu li.is-top .m-menu__item::before { content: none; }   /* no rule above the first row of a column */
        .tones .mats__menu li.is-next { box-shadow: inset 1px 0 0 var(--m-well), inset 2px 0 0 rgb(255 255 255 / 0.04); }   /* the seam between columns */
        @media (max-width: 600px), (max-height: 520px) {
          .mats.tones { left: calc(max(12px, env(safe-area-inset-left)) + var(--mats-w, 132px) + 8px); }
          .tones .mats__menu { left: calc(-1 * (var(--mats-w, 132px) + 8px)); max-height: calc(100vh - 80px); }
        }`;
      document.head.append(css);
      const nav = document.createElement('nav');
      nav.className = 'mats tones matte matte--dark';
      nav.setAttribute('aria-label', 'Plate controls: tone');
      nav.innerHTML = `
        <ul class="mats__menu m-panel m-panel--col m-menu" id="tones-menu" role="radiogroup" aria-label="Tone">
          ${shown.map(v => `<li role="presentation"><button class="m-menu__item" type="button" role="radio" data-id="${v.id}" aria-checked="${v.id === currentId}">${v.name}</button></li>`).join('')}
        </ul>
        <button class="mats__toggle m-key" type="button" aria-expanded="false" aria-controls="tones-menu">${WAVES}Tone</button>`;
      document.body.append(nav);
      const mats = document.querySelector('.mats:not(.tones) .mats__toggle');
      const list = nav.querySelector('.mats__menu'), rows = [...list.children];
      const place = () => {
        if (mats) nav.style.setProperty('--mats-w', mats.offsetWidth + 'px');
        // as few columns as fit the height; fewer still (and a scroll) if that many won't fit the width
        const fit = Math.max(4, Math.floor((innerHeight - 126) / 40));
        for (let cols = Math.ceil(rows.length / fit); cols >= 1; cols--) {
          const per = Math.ceil(rows.length / cols);
          list.style.setProperty('--rows', per);
          rows.forEach((li, i) => { li.classList.toggle('is-top', i % per === 0); li.classList.toggle('is-next', i >= per); });
          if (list.getBoundingClientRect().right <= innerWidth - 8) break;
        }
      };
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
