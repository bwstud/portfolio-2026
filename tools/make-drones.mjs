#!/usr/bin/env node
/* Makes the plate's recorded voices: clips of one held note, a few pitches per voice, for cover/voices.js to repitch.

   From ElevenLabs' sound-effects model (needs ELEVENLABS_API_KEY in the environment; each clip spends credits):
     node tools/make-drones.mjs                 every voice below, 3 pitches each, 2 takes of each, the steadier kept
     node tools/make-drones.mjs --only bowl     one voice (or several: --only bowl,cello)
     node tools/make-drones.mjs --takes 3       more takes to choose from
     node tools/make-drones.mjs --dry-run       what would be asked for, and how many seconds of audio, nothing sent
     node tools/make-drones.mjs --missing       only the voices that have no takes yet
     node tools/make-drones.mjs --add           more takes on top of the ones already in tools/drones-raw/

   From the takes already made (no key, nothing sent, no credits):
     node tools/make-drones.mjs --recut         choose and cut again from tools/drones-raw/

   From recordings of your own (no key, nothing sent anywhere):
     node tools/make-drones.mjs --from ~/Desktop/drones
       any audio files named <voice>-<anything>.<ext>, e.g. bowl-low.wav, bowl-high.m4a, kitchen-glass-1.wav

   Either way each take is measured, its steadiest stretch found (so a strike, a swell or a change of bow is left out),
   and that stretch cut into a seamless loop, encoded to cover/drones/<voice>-<n>.m4a and listed in cover/drones/index.js. The raw takes from ElevenLabs are kept in tools/drones-raw/. Needs ffmpeg. */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'cover/drones'), RAW = join(ROOT, 'tools/drones-raw'), INDEX = join(OUT, 'index.js');
const HEADER = '/* Written by tools/make-drones.mjs: the recorded voices for the plate, each a few clips of one held note. */\n';

// One held note each. A voice with `octave` sounds that many octaves from the plate (the cello and the hum, one under).
// The plate runs from 200 to 800 Hz; three clips about a sixth apart cover it with no clip moved far.
const PITCHES = [['B3', 247], ['G4', 392], ['E5', 659]];
const STEADY = 'one single continuous sustained note, constant pitch, constant loudness, no melody, no rhythm, no pulsing, no other sounds, close microphone, dry room';
const HELD = 'one single continuous sustained note, constant pitch, constant loudness, no melody, no rhythm, no pulsing, no other sounds';   // as STEADY, with the room left to the prompt
const LOW = [['B2', 123], ['G3', 196], ['E4', 330]];   // for a voice that sounds an octave under the plate
const VOICES = {
  bowl:  { name: 'Bowl', about: 'A bronze bowl, rubbed at the rim.', ask: n => `A bronze singing bowl sounded by rubbing a wooden mallet around its rim, never struck, ringing at ${n}, ${STEADY}` },
  cello: { name: 'Cello', octave: -1, about: 'One cello, bowed slowly, an octave under the note.', ask: n => `A solo cello holding the note ${n} with a slow, even bow and no vibrato, ${STEADY}` },
  hum:   { name: 'Hum', octave: -1, about: 'Someone humming with their mouth closed, an octave under the note.', ask: n => `A person humming the note ${n} with their mouth closed, no words, ${STEADY}` },
  plate: { name: 'Plate', about: 'A metal plate, bowed on its edge.', ask: n => `A thin metal plate bowed on its edge with a violin bow, ringing at ${n}, ${STEADY}` },
  glass: { name: 'Glass', about: 'A wet finger on the rim of a glass.', ask: n => `A wet finger circling the rim of a crystal wine glass, a pure ringing tone at ${n}, ${STEADY}` },
  // the second round
  viola:    { name: 'Viola', about: 'One viola, bowed slowly.', ask: n => `A solo viola holding the note ${n} with a slow, even bow and no vibrato, ${STEADY}` },
  flute:    { name: 'Flute', about: 'A wooden flute on one long breath.', ask: n => `A wooden flute holding the note ${n} on one long even breath, no vibrato, no trills, ${STEADY}` },
  clarinet: { name: 'Clarinet', about: 'A clarinet, played quietly.', ask: n => `A clarinet quietly holding the note ${n}, warm and hollow, no vibrato, ${STEADY}` },
  horn:     { name: 'Horn', about: 'A horn, soft and round.', ask: n => `A French horn softly holding the note ${n}, mellow and round, no vibrato, ${STEADY}` },
  organ:    { name: 'Organ', about: 'One flute pipe of a church organ.', ask: n => `A single soft flute stop of a pipe organ holding the note ${n}, one pipe only, no chord, ${STEADY}` },
  reed:     { name: 'Harmonium', about: 'One reed of a pump organ.', ask: n => `A harmonium holding the single note ${n}, one reed only, no chord, steady bellows, ${STEADY}` },
  choir:    { name: 'Choir', about: 'A small choir on one vowel.', ask: n => `A small choir softly singing a sustained "ooh" in unison on the note ${n}, no words, no harmony, no vibrato, ${STEADY}` },
  crystal:  { name: 'Crystal', about: 'A quartz bowl, rubbed at the rim.', ask: n => `A quartz crystal singing bowl sounded by rubbing a suede mallet around its rim, never struck, a pure ringing tone at ${n}, ${STEADY}` },
  vibes:    { name: 'Vibraphone', about: 'A vibraphone bar, bowed.', ask: n => `One vibraphone bar bowed with a cello bow, motor off, never struck, a pure ringing tone at ${n}, ${STEADY}` },
  saw:      { name: 'Saw', about: 'A bowed saw, held still.', ask: n => `A musical saw bowed and held perfectly still on the note ${n}, no slide, no vibrato, ${STEADY}` },
  bottle:   { name: 'Bottle', about: 'Breath across the mouth of a bottle.', ask: n => `Someone blowing steadily across the mouth of a glass bottle, a soft breathy tone at ${n}, ${STEADY}` },
  ocarina:  { name: 'Ocarina', about: 'A clay ocarina on one breath.', ask: n => `A clay ocarina holding the note ${n} on one long even breath, soft and round, no vibrato, ${STEADY}` },
  // the third round: the sound worlds of eleven film scores, each as one held note. The prompts describe the
  // instruments and the room, never the film, its music or its composer; nothing here is a tune.
  bladerunner:  { name: 'Replicant', about: 'A warm analogue synthesiser brass, in a long dark reverb.', ask: n => `A warm vintage analogue polyphonic synthesizer brass pad holding the note ${n}, slightly detuned oscillators, soft and melancholy, in a long dark reverb, ${HELD}` },
  empire:       { name: 'Empire', octave: -1, pitches: LOW, about: 'Low brass in unison, dark and martial, an octave under the note.', ask: n => `An orchestral low brass section, trombones and horns in unison, holding the note ${n}, dark, stern and powerful, in a concert hall, ${HELD}` },
  jurassic:     { name: 'Jurassic', about: 'Horns and warm strings in unison.', ask: n => `French horns and warm orchestral strings in unison holding the note ${n}, noble, broad and full of wonder, in a concert hall, ${HELD}` },
  odyssey:      { name: 'Odyssey', about: 'A large wordless choir, dense and unearthly.', ask: n => `A large wordless choir holding a dense, eerie, shimmering unison on the note ${n}, many voices, otherworldly, in a vast space, ${HELD}` },
  interstellar: { name: 'Interstellar', about: 'A church organ in a vast cathedral.', ask: n => `A large church pipe organ holding the note ${n} on soft principal and flute stops, solemn and vast, in a huge cathedral, ${HELD}` },
  dune:         { name: 'Dune', octave: -2, pitches: LOW, about: 'A deep throat-sung drone, dry and guttural, two octaves under the note.', ask: n => `A deep guttural throat-singing drone on the note ${n}, harsh buzzing overtones, ancient and ominous, dry desert air, ${HELD}` },
  king:         { name: 'Gondor', about: 'One clear high voice in a great hall.', ask: n => `A solo female voice singing a pure wordless "ah" on the note ${n}, clear, ethereal, no vibrato, in a great stone hall, ${HELD}` },
  inception:    { name: 'Inception', octave: -2, pitches: LOW, about: 'A massive low brass blast, held, two octaves under the note.', ask: n => `A massive, thunderous low brass section blast held on the note ${n}, with a growling synthesizer bass underneath, enormous and slow, ${HELD}` },
  potter:       { name: 'Hogwarts', about: 'A celesta, shimmering.', ask: n => `A celesta sounding the note ${n} as one continuous soft shimmering roll, glassy, bell-like and magical, with faint high string harmonics, ${HELD}` },
  chariots:     { name: 'Chariots', about: 'A bright vintage synthesiser, wide and hopeful.', ask: n => `A bright vintage polyphonic synthesizer string and brass pad holding the note ${n}, shimmering chorus, wide and hopeful, in a soft reverb, ${HELD}` },
  gladiator:    { name: 'Gladiator', about: 'A duduk, breathy and mournful.', ask: n => `An Armenian duduk holding the note ${n}, breathy, dark and mournful, no ornaments, in a soft reverb, ${HELD}` },
};

const args = process.argv.slice(2), flag = name => { const i = args.indexOf('--' + name); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const only = flag('only') ? String(flag('only')).split(',') : null, takes = Number(flag('takes')) || 2, seconds = Math.min(30, Number(flag('seconds')) || 14);
const from = flag('from') ? String(flag('from')).replace(/^~/, homedir()) : null, dry = !!flag('dry-run'), recut = !!flag('recut'), add = !!flag('add'), missing = !!flag('missing');

// ---- measuring a take and cutting the loop ----
// A take is read in short frames: the pitch of each (by the YIN method; 0 where there is none) and its loudness.
const SR = 44100, LEAD = 0.3, HOP = 2048, W = 2048;
function analyse(file) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 29 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4)), N = x.length / 2;
  const m = new Float32Array(N); for (let i = 0; i < N; i++) m[i] = (x[2 * i] + x[2 * i + 1]) / 2;
  const MIN = Math.floor(SR / 1500), MAX = Math.ceil(SR / 40), f0 = [], db = [], d = new Float32Array(MAX + 2);
  for (let s = 0; s + W + MAX + 1 < N; s += HOP) {
    let e = 0; for (let i = 0; i < W; i++) e += m[s + i] ** 2;
    db.push(10 * Math.log10(e / W + 1e-12));
    let run = 0, best = -1;
    for (let lag = 1; lag <= MAX + 1; lag++) {
      let sum = 0; for (let i = 0; i < W; i += 2) { const q = m[s + i] - m[s + i + lag]; sum += q * q; }
      run += sum; d[lag] = sum * lag / (run || 1);
    }
    for (let lag = MIN; lag <= MAX; lag++) if (d[lag] < 0.15 && d[lag] < d[lag + 1]) { best = lag; break; }
    if (best < 0) { f0.push(0); continue; }
    const p = d[best - 1], q = d[best], r = d[best + 1];
    f0.push(SR / (best + (p - r) / (2 * (p - 2 * q + r) || 1)));
  }
  return { x, m, N, f0, db, seconds: N / SR };
}
const spread = list => { const mean = list.reduce((p, q) => p + q, 0) / list.length; return Math.sqrt(list.reduce((p, q) => p + (q - mean) ** 2, 0) / list.length); };
const middle = list => [...list].sort((p, q) => p - q)[Math.floor(list.length / 2)];
// The steadiest stretch of a take: the longest one whose loudness and pitch hardly move (so a strike at the start, a
// change of bow or a swell is left outside the loop); failing that, the least unsteady three seconds, marked rough.
function steadiest(an) {
  let rough = null;
  for (const len of [10, 8, 6, 5, 4, 3]) {
    const nf = Math.floor(len * SR / HOP), first = Math.ceil(0.15 * SR / HOP); let best = null;
    for (let s = first; s + nf + Math.ceil(0.1 * SR / HOP) < an.db.length; s++) {
      const f = an.f0.slice(s, s + nf).filter(Boolean), pitched = f.length / nf;
      if (pitched < 0.5) continue;
      const hz = middle(f), swell = spread(an.db.slice(s, s + nf)), wander = spread(f.map(v => 1200 * Math.log2(v / hz)));
      const cost = swell + wander / 10 + 20 * (1 - pitched);
      if (!best || cost < best.cost) best = { start: s * HOP, len, hz, swell, wander, pitched, cost };
    }
    if (best && best.swell <= 1.2 && best.wander <= 25 && best.pitched >= 0.9) return { ...best, ok: true };
    if (best) rough = best;
  }
  return rough ? { ...rough, ok: false } : null;
}
const better = (a, b) => !b || (a.ok !== b.ok ? a.ok : a.len !== b.len ? a.len > b.len : a.cost < b.cost);
const say = w => w ? `${w.ok ? 'steady' : 'ROUGH, the best there was:'} ${w.len} s from ${(w.start / SR).toFixed(1)} s in, ${w.hz.toFixed(1)} Hz, pitch strays ${w.wander.toFixed(0)} cents, loudness moves ${w.swell.toFixed(1)} dB` : 'no pitched stretch found';

// A clip that loops without a seam. Near the end of the stretch, find the place where the wave lines up best with the wave
// at its start, fade the one into the other there, and the loop closes in step with itself. The file then runs on for
// LEAD seconds past each end of the loop (the same sound, come round again), so the player's loop points sit clear of
// the edges and of whatever padding the codec adds.
function encode(an, w, id, n) {
  const { x, m } = an, F = Math.floor(SR * 0.12), a = Math.max(F, w.start), to = Math.min(an.N - 1, a + Math.floor(w.len * SR)), from = to - Math.floor(SR * 0.5);
  let ea = 0; for (let i = 0; i < F; i += 2) ea += m[a - F + i] ** 2;
  let best = -2, e = to;
  for (let c = from; c < to; c++) {
    let dot = 0, ec = 0;
    for (let i = 0; i < F; i += 2) { const p = m[a - F + i], q = m[c - F + i]; dot += p * q; ec += q * q; }
    const r = dot / (Math.sqrt(ea * ec) || 1);
    if (r > best) { best = r; e = c; }
  }
  // Where the waves line up, a short fade in step. Where they can't (a noisy, bowed sound never repeats exactly), a
  // longer one that keeps the power even instead.
  const tight = best >= 0.85, X = tight ? F : Math.min(Math.floor(SR * 0.6), a);
  const L = e - a, lead = Math.floor(SR * LEAD), y = new Float32Array((L + 2 * lead) * 2);
  const loop = (i, ch) => {   // the loop, i from 0 to L: the take from a, its last X frames turning into what came just before a
    const j = a + i, k = i - (L - X);
    if (k < 0) return x[2 * j + ch];
    const th = k / X * Math.PI / 2, out = tight ? Math.cos(th) ** 2 : Math.cos(th), inn = tight ? Math.sin(th) ** 2 : Math.sin(th);
    return x[2 * j + ch] * out + x[2 * (a - X + k) + ch] * inn;
  };
  for (let i = 0; i < L + 2 * lead; i++) { const at = ((i - lead) % L + L) % L; y[2 * i] = loop(at, 0); y[2 * i + 1] = loop(at, 1); }
  let power = 0; for (const v of y) power += v * v;
  const rms = Math.sqrt(power / y.length) || 0.24, file = `${id}-${n}.m4a`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '112k', join(OUT, file)], { input: Buffer.from(y.buffer) });
  return { file, hz: Math.round(w.hz * 10) / 10, lead: LEAD, loop: Math.round(L / SR * 1e5) / 1e5, match: Math.round(best * 100) / 100, ...(w.ok ? {} : { rough: true }),
    gain: Math.round(Math.min(8, Math.max(0.1, 0.24 / rms)) * 100) / 100 };   // as loud as the synthesised voices are
}
// the best of several takes of one note, cut and listed
function keep(files, id, clips, label) {
  let best = null;
  for (const f of files) {
    const an = analyse(f), w = an.seconds >= 4 ? steadiest(an) : null;
    console.log(`${label(f)}: ${say(w)}`);
    if (w && better(w, best && best.w)) best = { f, an, w };
  }
  if (best) { clips.push(encode(best.an, best.w, id, clips.length + 1)); if (files.length > 1) console.log(`  kept ${basename(best.f)}`); }
  else console.log('  nothing usable');
}
function readIndex() {
  if (!existsSync(INDEX)) return { voices: [] };
  const m = readFileSync(INDEX, 'utf8').match(/window\.PLATE_DRONES = (\{[\s\S]*\});/);
  return m ? JSON.parse(m[1]) : { voices: [] };
}
function writeVoice(id, name, about, clips) {
  const index = readIndex(), voice = { id: 'rec-' + id, name, about, clips: clips.sort((a, b) => a.hz - b.hz) };
  if (VOICES[id]?.octave) voice.octave = VOICES[id].octave;   // sounds this many octaves from the plate's frequency
  const at = index.voices.findIndex(v => v.id === voice.id);
  if (at < 0) index.voices.push(voice); else index.voices[at] = voice;
  writeFileSync(INDEX, HEADER + 'window.PLATE_DRONES = ' + JSON.stringify(index, null, 1) + ';\n');
}
const clearClips = id => { for (const f of readdirSync(OUT)) if (f.startsWith(id + '-') && f.endsWith('.m4a')) rmSync(join(OUT, f)); };

mkdirSync(OUT, { recursive: true });

if (from) {
  // recordings of your own: grouped by the name before the first hyphen, each file a clip
  const groups = {};
  for (const f of readdirSync(from).sort()) {
    if (!/\.(wav|aiff?|m4a|mp3|flac|ogg|caf)$/i.test(f)) continue;
    (groups[basename(f, extname(f)).split('-')[0].toLowerCase()] ||= []).push(join(from, f));
  }
  for (const [id, files] of Object.entries(groups)) {
    if (only && !only.includes(id)) continue;
    const clips = []; clearClips(id);
    for (const f of files) keep([f], id, clips, basename);
    if (clips.length) writeVoice(id, VOICES[id]?.name || id[0].toUpperCase() + id.slice(1), VOICES[id]?.about || '', clips);
  }
} else {
  const made = id => existsSync(RAW) && readdirSync(RAW).some(f => f.startsWith(id + '-'));
  const ids = Object.keys(VOICES).filter(id => (!only || only.includes(id)) && !(missing && made(id))), count = ids.length * PITCHES.length * takes;
  const raws = (id, note) => existsSync(RAW) ? readdirSync(RAW).filter(f => f.startsWith(`${id}-${note}-take`)).sort().map(f => join(RAW, f)) : [];
  if (!recut) console.log(`${ids.length} voices x ${PITCHES.length} pitches x ${takes} takes = ${count} clips of ${seconds} s (${count * seconds} s of generated audio)`);
  if (dry) { for (const id of ids) for (const [note, hz] of VOICES[id].pitches || PITCHES) console.log(`\n${id} ${note}: ${VOICES[id].ask(`${note} (${hz} Hz)`)}`); process.exit(0); }
  const key = process.env.ELEVENLABS_API_KEY;
  if (!recut && !key) { console.error('Set ELEVENLABS_API_KEY in the environment first (or try --dry-run, --recut, or --from a folder of your own recordings).'); process.exit(1); }
  mkdirSync(RAW, { recursive: true });
  for (const id of ids) {
    if (recut && !(VOICES[id].pitches || PITCHES).some(([note]) => raws(id, note).length)) { console.log(`${id}: no takes in tools/drones-raw/, left as it is`); continue; }
    const clips = []; clearClips(id);
    for (const [note, hz] of VOICES[id].pitches || PITCHES) {
      if (!recut) {
        const have = add ? raws(id, note).length : 0;   // --add keeps the takes already there and numbers the new ones after them
        for (let t = have + 1; t <= have + takes; t++) {
          const res = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {
            method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: VOICES[id].ask(`${note} (${hz} Hz)`), duration_seconds: seconds, prompt_influence: 0.6, loop: true, model_id: 'eleven_text_to_sound_v2' }),
          });
          if (!res.ok) { console.error(`${id} ${note} take ${t}: ElevenLabs answered ${res.status}: ${(await res.text()).slice(0, 300)}`); if (res.status === 401 || res.status === 402) process.exit(1); continue; }
          writeFileSync(join(RAW, `${id}-${note}-take${t}.mp3`), Buffer.from(await res.arrayBuffer()));
        }
      }
      keep(raws(id, note), id, clips, f => basename(f, '.mp3'));
    }
    if (clips.length) writeVoice(id, VOICES[id].name, VOICES[id].about, clips);
  }
}
console.log('\nListed in cover/drones/index.js. Reload the Tone Lab to hear them under "Recorded".');
