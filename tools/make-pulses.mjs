#!/usr/bin/env node
/* Measures the plate's click sounds (cover/sounds/*.mp3), so the pulse a click sends can take after the sound it plays.

     node tools/make-pulses.mjs            measure every sound, print the table, write cover/pulses.js
     node tools/make-pulses.mjs --dry-run  measure and print, write nothing

   Two things are read from each file:
     - its rings: each time the sound gets louder (its strike, and any later beat or swell) is one ring. A ring has the
       moment it starts (seconds into the file), how big the rise is (the largest in the file is 1), and how long the
       rise takes, 10% to 90% (a hit is a few hundredths of a second, a swell much longer).
     - its pitch: where the weight of its spectrum lies (the spectral centroid, in Hz) over the six tenths of a second
       after the first ring.
   index.html turns these into the pulse: one ring per rise, wider and softer the slower the rise; and, as bending waves
   do in a real plate, quicker and narrower the higher the pitch. Needs ffmpeg. Run it again when a sound is changed
   or added (the names are boom.js's). */
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOUNDS = join(ROOT, 'cover/sounds'), OUT = join(ROOT, 'cover/pulses.js');
const RATE = 22050, HOP = 0.01;            // the loudness curve has a point every 10 ms
const RISE = 0.25;                         // a rise this big, as a share of the file's loudest moment, is a ring
const WITHIN = 4, MOST = 4, APART = 0.12;  // rings are looked for in the first 4 s; the 4 biggest are kept, none closer than 120 ms
const dry = process.argv.includes('--dry-run');

const decode = (file) => {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  return new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength >> 2);
};

// loudness: RMS over 60 ms (three turns of a 50 Hz boom, so its own wave doesn't read as beats), every 10 ms, smoothed,
// with the loudest moment as 1
function loudness(x) {
  const hop = Math.round(RATE * HOP), n = Math.floor(x.length / hop), e = new Float64Array(Math.max(0, n));
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.max(0, (i - 3) * hop); j < Math.min(x.length, (i + 3) * hop); j++) { s += x[j] * x[j]; c++; } e[i] = Math.sqrt(s / c); }
  const sm = e.map((v, i) => (e[Math.max(0, i - 1)] + 2 * v + e[Math.min(n - 1, i + 1)]) / 4), top = Math.max(...sm) || 1;
  return sm.map((v) => v / top);
}

// each rise from a low to the next high
function rings(env) {
  const out = [], end = Math.min(env.length, Math.round(WITHIN / HOP));
  let lo = 0, loAt = 0, i = 0;
  while (i < end) {
    if (env[i] < lo) { lo = env[i]; loAt = i; }
    if (env[i] - lo >= RISE) {
      let hi = env[i], hiAt = i;
      while (i + 1 < env.length && env[i + 1] > hi - 0.04) { i++; if (env[i] > hi) { hi = env[i]; hiAt = i; } }
      const span = hi - lo, cross = (share) => { for (let k = loAt; k <= hiAt; k++) if (env[k] >= lo + span * share) return k <= loAt ? k : k - (env[k] - (lo + span * share)) / Math.max(1e-9, env[k] - env[Math.max(0, k - 1)]); return hiAt; };
      const a = cross(0.1), b = cross(0.9);
      out.push({ at: Math.max(0, a) * HOP, amp: span, rise: Math.max(HOP, (b - a) * HOP) });
      lo = env[i]; loAt = i;
    }
    i++;
  }
  const kept = [];
  for (const r of [...out].sort((p, q) => q.amp - p.amp)) if (kept.length < MOST && kept.every((k) => Math.abs(k.at - r.at) >= APART)) kept.push(r);
  const top = Math.max(...kept.map((r) => r.amp), 1e-9);
  return kept.sort((p, q) => p.at - q.at).map((r) => [+r.at.toFixed(3), +(r.amp / top).toFixed(2), +r.rise.toFixed(3)]);
}

// where the spectrum's weight lies, 30 Hz to 6 kHz, over 0.6 s from a moment in the file
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len;
    for (let i = 0; i < n; i += len) for (let k = 0; k < len / 2; k++) {
      const c = Math.cos(ang * k), s = Math.sin(ang * k), a = i + k, b = a + len / 2;
      const tr = re[b] * c - im[b] * s, ti = re[b] * s + im[b] * c;
      re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
    }
  }
}
function pitch(x, from) {
  const N = 2048, start = Math.round(from * RATE), stop = Math.min(x.length - N, start + Math.round(0.6 * RATE));
  let num = 0, den = 0, hi = 0;
  for (let p = start; p <= stop; p += N / 2) {
    const re = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0; i < N; i++) re[i] = x[p + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N));
    fft(re, im);
    for (let k = 1; k < N / 2; k++) { const f = k * RATE / N; if (f < 30 || f > 6000) continue; const pw = Math.hypot(re[k], im[k]); num += Math.log(f) * pw; den += pw; hi += f >= 200 ? pw : 0; }
  }
  return [den ? Math.exp(num / den) : 200, den ? hi / den : 0];
}

const table = {};
for (const file of readdirSync(SOUNDS).filter((f) => f.endsWith('.mp3')).sort()) {
  const x = decode(join(SOUNDS, file)), r = rings(loudness(x));
  const rs = r.length ? r : [[0, 1, 0.02]];
  const [hz, share] = pitch(x, rs[0][0]);
  table[basename(file, '.mp3')] = { hz: Math.round(hz), rings: rs, share };
}
for (const [name, s] of Object.entries(table)) console.log(name.padEnd(32), String(s.hz).padStart(5) + ' Hz  ', (s.share * 100).toFixed(0).padStart(3) + '% over 200  ', s.rings.map((r) => `${r[0]}s ×${r[1]} (${Math.round(r[2] * 1000)}ms)`).join('   '));
if (!dry) {
  writeFileSync(OUT, '/* Written by tools/make-pulses.mjs: what each click sound is like, measured from its file. hz: where the weight of its\n   spectrum lies. rings: one per rise in its loudness, as [seconds in, size (the largest is 1), seconds the rise takes]. */\n'
    + 'window.PULSE_SHAPES = {\n' + Object.entries(table).map(([n, s]) => `  '${n}': { hz: ${s.hz}, rings: ${JSON.stringify(s.rings)} },`).join('\n') + '\n};\n');
  console.log('wrote', OUT);
}
