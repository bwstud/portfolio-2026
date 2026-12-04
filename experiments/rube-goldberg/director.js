/* The cinematic camera. For each stage of the chain it frames a shot around whatever is moving,
   and it glides from one shot to the next. Everything is worked out from the bake and the
   playback time alone, so scrubbing, rewinding and frame stepping all land on the same picture.

   shot(T) gives { pos, look } in world metres. slowAt(T) gives the playback speed for the big
   moments (1 is normal). Make a new director whenever the run or the layout changes. */
import * as THREE from 'three';
import { FPS } from './sim.js';
import { toWorld, operatorPlacement } from './geom.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const ease = u => { u = clamp(u, 0, 1); return u * u * u * (u * (u * 6 - 15) + 10); };   // smootherstep
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const flat = v => V(v.x, 0, v.z);

export function makeDirector(R, L, P) {
  const tm = R.times, dur = R.duration;
  const enter = R.events.find(e => e.id === 'enter')?.t ?? -1;
  const has = t => t >= 0;
  const frameAt = t => clamp(t * FPS, 0, R.frames - 1);

  /* ---- the jump's own frame: x down the hill, z across the track, s picks the open side ---- */
  const J = L.jump;
  const jl = (lx, y, lz) => { const [x, z] = toWorld(J, lx, lz * side); return V(x, y, z); };
  const [mx, mz] = toWorld(J, R.prof.xb / 2, 0), [ax, az] = toWorld(J, R.prof.xb / 2, 1);
  const side = ((ax - mx) * -mx + (az - mz) * -mz) >= 0 ? 1 : -1;   // across the track, toward the middle of the room

  /* ---- where things are, read from the bake and averaged a little so bounces don't jolt ---- */
  function skLocal(t) {
    const f = frameAt(t), i0 = Math.floor(f), i1 = Math.min(R.frames - 1, i0 + 1), a = f - i0;
    const g = k => R.skier[i0 * R.SK + k] + (R.skier[i1 * R.SK + k] - R.skier[i0 * R.SK + k]) * a;
    return [g(0), g(1)];
  }
  function lensRaw(t) {
    const t0 = has(tm.detach) ? tm.detach + 1.5 / FPS : 0;
    const f = frameAt(Math.max(t, t0)), i0 = Math.floor(f), i1 = Math.min(R.frames - 1, i0 + 1), a = f - i0;
    const g = k => R.lens[i0 * R.LN + k] + (R.lens[i1 * R.LN + k] - R.lens[i0 * R.LN + k]) * a;
    return V(g(0), g(1), g(2));
  }
  const avg = (fn, t, w, n = 7) => {
    const out = V(0, 0, 0);
    for (let i = 0; i < n; i++) out.add(fn(clamp(t + w * (i / (n - 1) * 2 - 1), 0, dur)));
    return out.multiplyScalar(1 / n);
  };
  const skier = (t, w = 0.06) => avg(u => { const [x, y] = skLocal(u); return jl(x, y + 0.06, 0); }, t, w);
  const lens = (t, w = 0.12) => avg(lensRaw, t, w);

  const op = operatorPlacement(P, L, R.prof);
  const opTop = V(op.x, P.opHeight * 0.75, op.z);
  const pad = V(L.pad.x, 0.02, L.pad.z);
  const cube = V(...R.cubeC), laser = V(...R.laserPos), pile = V(...R.pileTop);
  const charge = R.blast ? V(...R.blast.charge) : V(L.whale.x, 0.4, L.whale.z);
  const toMiddle = p => { const d = V(-p.x, 0, -p.z); return d.lengthSq() > 1e-6 ? d.normalize() : V(0, 0, 1); };
  const perp = d => V(-d.z, 0, d.x);   // a quarter turn left, on the floor
  const facing = (n, p) => (n.dot(toMiddle(p)) >= 0 ? n : n.negate());

  function trailAt(s) {
    const tr = R.trail;
    if (s <= 0) return tr.pts[0];
    if (s >= tr.length) return tr.pts[tr.pts.length - 1];
    let lo = 0, hi = tr.s.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (tr.s[m] <= s) lo = m; else hi = m; }
    const f = (s - tr.s[lo]) / (tr.s[hi] - tr.s[lo] || 1);
    return [tr.pts[lo][0] + (tr.pts[hi][0] - tr.pts[lo][0]) * f, tr.pts[lo][1] + (tr.pts[hi][1] - tr.pts[lo][1]) * f];
  }
  const trailV = (s, y = 0.03) => { const [x, z] = trailAt(s); return V(x, y, z); };
  // keep the camera on one side of the fuse all the way along: the side facing the room's middle at its halfway point
  const trailMid = trailV(R.trail.length / 2), trailTan = trailV(R.trail.length / 2 + 0.2).sub(trailV(R.trail.length / 2 - 0.2)).normalize();
  const trailSide = perp(trailTan).dot(toMiddle(trailMid)) >= 0 ? 1 : -1;

  /* ---- the shots. Each is defined for any time, so a glide can read it before or after its stage ---- */
  const S = {};

  // waiting on the start bar: a slow push in on him, three-quarters from the front
  S.start = t => {
    const [x, y] = skLocal(0), k = 1 - 0.25 * smooth(0, Math.max(0.5, tm.start), t);
    return { pos: jl(x + 0.42 * k, y + 0.16 * k, 0.3 * k), look: jl(x + 0.02, y + 0.07, 0) };
  };
  // the inrun: tracking alongside, a little behind, looking where he's going
  S.inrun = t => {
    const p = skier(t), ahead = skier(t + 0.12);
    const [x, y] = skLocal(t);
    return { pos: jl(x - 0.22, y + 0.2, 0.55), look: p.lerp(ahead, 0.6) };
  };
  // the flight: a broadcast shot from the side of the hill, panning with him
  const flyX = R.prof.edge[0] + (R.prof.xh - R.prof.edge[0]) * 0.45;
  S.flight = t => {
    const [x] = skLocal(t);
    return { pos: jl(flyX + (x - flyX) * 0.35, R.prof.edge[1] * 0.75 + 0.15, 1.35), look: skier(t, 0.04) };
  };
  // the run-out and the bump: beside the wall and a little above it, so the operator behind it is in shot,
  // dollying in toward the wall as he slows
  S.bump = t => {
    const u = smooth(has(tm.land) ? tm.land : 2, has(tm.bump) ? tm.bump + 0.2 : 3, t);
    const [x] = skLocal(t);
    return { pos: jl(Math.max(x, R.prof.xb - 1.2) * (1 - u) + (R.prof.xb + 0.02) * u - 0.3 * (1 - u), 0.24 + 0.16 * u, 0.9 - 0.25 * u),
      look: skier(t, 0.1).lerp(opTop, 0.15 + 0.6 * u) };
  };
  // the lens rolling: down at its height, alongside and a little behind it, the pad ahead in the frame
  const lens0 = has(tm.detach) ? lensRaw(tm.detach) : opTop.clone();
  const rollDir = flat(pad.clone().sub(lens0)).normalize();
  const [dhx, dhz] = toWorld(J, 1, 0), downHill = V(dhx - J.x, 0, dhz - J.z).normalize();
  const rollSide = perp(rollDir).dot(downHill) >= 0 ? perp(rollDir) : perp(rollDir).negate();   // away from the wall
  S.roll = t => {
    const l = lens(t, 0.18);
    const pos = flat(l).addScaledVector(rollSide, 0.42).addScaledVector(rollDir, -0.28); pos.y = 0.14;
    return { pos, look: l.lerp(pad, 0.3).setY(Math.max(0.02, l.y * 0.6)) };
  };
  // the launch: side-on to the arc from the pad up to the cube
  const arcDir = flat(cube.clone().sub(pad)).normalize(), arcMid = pad.clone().lerp(cube, 0.5);
  const arcSide = facing(perp(arcDir), arcMid);
  S.launch = t => {
    const pos = flat(arcMid).addScaledVector(arcSide, 1.5); pos.y = cube.y * 0.65 + 0.15;
    return { pos, look: arcMid.clone().lerp(lens(t, 0.08), 0.4) };
  };
  // in the cube: a slow orbit round the lens while it settles, starting from where the launch shot stood
  const orbitA0 = (() => { const p = flat(arcMid).addScaledVector(arcSide, 1.5); return Math.atan2(p.z - cube.z, p.x - cube.x); })();
  const tOrbit = has(enter) ? enter + 0.5 : 0;
  S.cube = t => {
    const a = orbitA0 + 0.2 * (t - tOrbit), r = 0.9 - 0.3 * smooth(tOrbit, has(tm.settle) ? tm.settle : tOrbit + 5, t);
    return { pos: V(cube.x + Math.cos(a) * r, cube.y + 0.18, cube.z + Math.sin(a) * r), look: lens(t, 0.3).lerp(cube, 0.5) };
  };
  // the laser: over its shoulder, panning from the lens in the cube down to the pile as it heats
  const back = laser.clone().sub(cube).normalize(), shoulder = facing(perp(flat(back)).normalize(), laser);
  S.laser = t => {
    const pos = laser.clone().addScaledVector(back, 0.5).addScaledVector(shoulder, 0.22); pos.y += 0.16;
    const u = smooth(has(tm.settle) ? tm.settle + 0.6 : 0, has(tm.ignite) ? tm.ignite : 1, t);
    return { pos, look: cube.clone().lerp(pile, 0.15 + 0.7 * u) };
  };
  // the fuse: down low, running alongside the flame, looking up the powder ahead of it
  S.fuse = t => {
    const s = clamp((t - (has(tm.ignite) ? tm.ignite : 0)) * P.burnSpeed, 0, R.trail.length);
    const p = avg(u => trailV(u), s, 0.15, 5);
    const tan = trailV(s + 0.3).sub(trailV(s - 0.3)); tan.y = 0; if (tan.lengthSq() < 1e-6) tan.copy(trailTan); tan.normalize();
    const pos = p.clone().addScaledVector(tan, -0.5).addScaledVector(perp(tan), 0.42 * trailSide); pos.y = 0.2;
    return { pos, look: trailV(s + 0.45, 0.02).lerp(p, 0.3) };
  };
  // the blast: from the side the flame came in, close on the fuse, then pulling back hard as it goes up
  const inFrom = flat(trailV(Math.max(0, R.trail.length - 1.6), 0).sub(charge));
  const blastDir = inFrom.lengthSq() > 1e-4 ? inFrom.normalize() : toMiddle(charge);
  const blastA0 = Math.atan2(blastDir.z, blastDir.x);
  const tBoom = has(tm.boom) ? tm.boom : (has(tm.reach) ? tm.reach + 0.5 : dur);
  S.boom = t => {
    const out = ease((t - tBoom) / 2.4);
    const d = 1.5 + 0.25 * smooth(has(tm.reach) ? tm.reach : tBoom - 0.5, tBoom, t) + 2.6 * out;
    const a = blastA0 + 0.25 * out;
    return {
      pos: V(charge.x + Math.cos(a) * d, 0.35 + 1.4 * out, charge.z + Math.sin(a) * d),
      look: charge.clone().setY(charge.y + 0.5 * out),
    };
  };
  // the aftermath: a slow crane round the room while the mist hangs and settles
  S.after = t => {
    const u = t - (tBoom + 2.4), a = blastA0 + 0.25 + 0.07 * u, d = 4.1 + 0.15 * Math.sin(u * 0.2);
    return {
      pos: V(charge.x + Math.cos(a) * d, 1.75 + 0.5 * smooth(0, 8, u), charge.z + Math.sin(a) * d),
      look: charge.clone().setY(charge.y + 0.5 - 0.2 * smooth(0, 8, u)),
    };
  };

  /* ---- the cut list: a stage starts when its event has happened; the first missing one ends the list ---- */
  const list = [
    ['start', 0],
    ['inrun', tm.start],
    ['flight', tm.takeoff],
    ['bump', has(tm.land) ? tm.land + 0.3 : -1],
    ['roll', has(tm.detach) ? tm.detach + 0.45 : -1],
    ['launch', has(tm.pad) ? tm.pad - 0.03 : -1, 0],   // a cut: the lens leaves upward faster than any glide could follow from the floor
    ['cube', has(enter) ? enter + 0.5 : -1],
    ['laser', has(tm.settle) ? tm.settle + 0.3 : -1],
    ['fuse', has(tm.ignite) ? tm.ignite + 0.25 : -1],
    ['boom', has(tm.reach) ? tm.reach - 0.25 : -1],
    ['after', has(tm.boom) ? tm.boom + 2.4 : -1],
  ];
  const cuts = [];
  for (const [id, t, most = Infinity] of list) { if (!has(t)) break; cuts.push({ id, t: Math.max(t, cuts.length ? cuts[cuts.length - 1].t + 0.05 : 0), far: 1, most }); }
  // a glide that has a long way to go takes longer, up to twice the set time, so it never whips
  for (let i = 1; i < cuts.length; i++) {
    const a = S[cuts[i - 1].id](cuts[i].t).pos, b = S[cuts[i].id](cuts[i].t).pos;
    cuts[i].far = clamp(a.distanceTo(b) / 1.2, 1, 2);
  }

  // each stage glides in from wherever the camera was, which is itself a glide: always continuous
  function at(i, t, blend) {
    const s = S[cuts[i].id](t);
    if (i === 0) return s;
    const span = Math.min(blend * cuts[i].far, cuts[i].most);
    if (span <= 0) return s;
    const u = (t - cuts[i].t) / span;
    if (u >= 1) return s;
    const p = at(i - 1, t, blend);
    return { pos: p.pos.lerp(s.pos, ease(u)), look: p.look.lerp(s.look, ease(Math.min(1, u * 1.7))) };
  }
  function stage(t) { let i = 0; while (i + 1 < cuts.length && t >= cuts[i + 1].t) i++; return i; }

  return {
    cuts,
    stage: t => cuts[stage(t)].id,
    shot(t, blend = 1) { return at(stage(t), clamp(t, 0, dur), blend); },
    /* the big moments, in slow motion: the flight, the topple, the launch, the light, the blast */
    slowAt(t, amount) {
      if (amount <= 0) return 1;
      const dip = (t0, t1, depth, ramp = 0.12) => has(t0) && has(t1) ? depth * smooth(t0 - ramp, t0, t) * (1 - smooth(t1, t1 + ramp * 2, t)) : 0;
      const d = Math.max(
        dip(tm.takeoff, tm.land, 0.6),
        dip(tm.bump, has(tm.topple) ? tm.topple + 0.3 : -1, 0.5),
        dip(tm.pad, tm.pad + 0.35, 0.5),
        dip(tm.ignite - 0.1, tm.ignite + 0.25, 0.45),
        dip(tBoom - 0.05, tBoom + 0.9, 0.75, 0.06),
      );
      return 1 - clamp(amount, 0, 1) * d;
    },
  };
}
