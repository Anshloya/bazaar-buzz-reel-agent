// One function per shot: (W, t seconds, d duration). Pure functions of time, no state kept between frames.
import {clamp, lerp, ramp, smooth, outBack, outBounce, hash, GOLD, RED, GREEN, BLUE} from './world.js';
const V = (a, b, k) => a.map((x, i) => lerp(x, b[i], k));
const cam = (W, from, to, k, shake = 0, t = 0, fov = 40) => {
  const [p, l] = [V(from[0], to[0], k), V(from[1], to[1], k)], j = (s) => (Math.sin(t * 53 + s * 9) + Math.sin(t * 91 + s * 5)) * .5 * shake;
  const w = (s) => Math.sin(t * .9 + s) * .06; // a breath of handheld movement
  W.cam.position.set(p[0] + j(1) + w(1), p[1] + j(2) + w(2), p[2] + j(3)); W.cam.fov = fov; W.cam.updateProjectionMatrix(); W.cam.lookAt(l[0] + j(4) * .5, l[1] + j(5) * .5, l[2]);
};
const kick = (t, at, amp = .9, len = .6) => (t < at ? 0 : amp * Math.max(0, 1 - (t - at) / len) ** 2); // camera shake after an impact
const arc = (a, b, k, h) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * h, lerp(a[2], b[2], k)];
const smoke = (W, t, x0 = 0, o = .5) => W.chimneys.forEach(([x, y, z], c) => { for (let i = 0; i < 9; i++) { const a = (t * .38 + i / 9 + c * .05) % 1; W.puff(x0 + x + a * 4 + Math.sin(i * 3 + t) * .3, y + a * 7, z - a * 1.5, .9 + a * 3.6, o * (1 - a) * smooth(a, 0, .1), 0xf1f1f1); } });
const crowdSpot = (i, x0, x1, z0, z1) => [lerp(x0, x1, hash(i, 31)), lerp(z0, z1, hash(i, 32))];
const coinStack = (W, x, z, n, drop = 1, seed = 0) => { for (let i = 0; i < n; i++) { const k = clamp(drop * (n + 3) - i); if (k <= 0) return; W.add(W.coins, x + (hash(i, seed) - .5) * .09, .1 + i * .135 + (1 - k) * 5, z + (hash(i, seed + 2) - .5) * .09, 1); } };

export const shots = {
  // 100 stacks of coins against one: the gap is drawn to scale
  hook(W, t, d) {
    const p = t / d; W.mood('dusk', 'day', smooth(p, .1, .36)); W.show('valley', 'ghost'); const pulse = .75 + .25 * Math.sin(t * 5); W.ghostM.opacity = .15 * pulse * 1.5; W.lineM.opacity = 1;
    
    const c2 = p > .7;
    const g = ramp(p, .3, .52); for (let x = 0; x < 10; x++) for (let z = 0; z < 10; z++) coinStack(W, 12.4 + x * 1.1, -5 + z * 1.1, 14, clamp(g * 1.7 - (x + z) * .035), x * 10 + z);
    if (c2) { const k = ramp(p, .7, 1); W.person(6.6, 7.2, {ry: .9, arms: 0}); coinStack(W, 7.9, 7.6, 14, ramp(p, .72, .8)); cam(W, [[4.2, 2.5, 15.6], [9.2, 1.9, 2]], [[4.8, 2.1, 14.2], [9.2, 1.9, 2]], smooth(k), kick(p, .8, .05, .05), t, 46); }
    else if (p > .31) { const k = ramp(p, .31, .7); W.person(6.6, 7.2, {ry: .9}); cam(W, [[10, 16, 42], [15, 3, 0]], [[16, 11, 35], [17, 2.2, 0]], smooth(k), kick(p, .5, .2, .08), t); }
    else { const k = smooth(p, 0, .31); W.person(1.2, 8.5, {ry: Math.PI}); cam(W, [[4.5, 1.5, 15.5], [-.4, 6.2, 0]], [[-7, 7, 29], [0, 5.2, 0]], k, 0, t, 50); }
  },

  loan(W, t, d) {
    const p = t / d, hit = .7, y = p < .12 ? 40 : p < hit ? lerp(24, 17.5, smooth(p, .12, .3)) + Math.sin(t * 2.2) * .35 : 0;
    W.show('valley', 'factory', 'loan'); W.mood('day', 'storm', smooth(p, .3, .66) * .8); smoke(W, t, 0, .5 * (1 - ramp(p, .35, .6)));
    const fallT = (p - hit) * d, fall = p < hit ? 0 : clamp(fallT / .22) ** 2, sq = p < hit ? 1 : lerp(1, .14, clamp((fall - .45) / .55)); W.sets.factory.scale.set(1 + (1 - sq) * .12, sq, 1 + (1 - sq) * .12);
    W.sets.loan.position.set(0, p < hit ? y : lerp(17.5, 1.5, fall), 0); const im = fallT - .2;
    // instalments keep leaving the factory, and then the coins run dry
    const flow = smooth(p, .32, .38) * (1 - smooth(p, .58, .64)); for (let i = 0; i < 16; i++) { const k = (t * .9 + i / 16) % 1; if (flow > .05 && p < hit) { const q = arc([0, 5.5, 4.4], [(hash(i) - .5) * 5, 17, 2], k, 0); W.add(W.coins, q[0], q[1], q[2], 1.25 * flow, t * 5 + i, i, 0); } }
    if (im > 0) { for (let i = 0; i < 130; i++) { const a = hash(i, 3) * 6.28, v = 6 + hash(i, 4) * 13, r = 5 + v * im * (1 - im * .25), h = Math.max(.25, 1 + (5 + hash(i, 5) * 11) * im - 17 * im * im); const id = W.add(W.debris, Math.cos(a) * r, h, Math.sin(a) * r * .8 + 1, .35 + hash(i, 6) * .8, im * 6 * hash(i, 1) * (h > .3 ? 1 : .2), im * 5); W.debris.setColorAt(id, W.col([0xc4593a, 0xf4e3c4, 0x2c4a7c, 0x8c4a35][i % 4])); } W.burst(0, 0, 2, im, 15, 48, 0xd9c6ab); }
    for (let i = 0; i < 5; i++) { const run = smooth(p, .56, .95); W.person(-5 + i * 2.5 + (i - 2) * run * 4, 8 + i % 2 + run * 9, {ry: p > .56 ? (i - 2) * .4 : Math.PI, walk: p > .56 ? 1 : 0, phase: t * 15 + i, arms: p > .56 ? .8 : 0}); }
    if (p < .32) cam(W, [[-17, 3, 36], [0, 13, 0]], [[-11, 4, 39], [0, 13, 0]], smooth(p, 0, .32), 0, t, 46); else cam(W, [[14, 7, 39], [0, 12, 0]], [[9, 5, 31], [0, 6.5, 0]], smooth(p, .66, .84), kick(t, hit * d + .2, 1.1, .8), t, 46);
  },

  split(W, t, d) {
    const p = t / d, close = p > .6; W.show('valley'); W.mood('day'); const k = outBack(smooth(p, .16, .5)), g = smooth(p, .28, .52);
    if (!close) { W.vox.forEach(([x, y, z, c], i) => { const s = 1 + k * .85; const id = W.add(W.voxM, x * s, y * (1 + k * .75) + k * (.9 + Math.sin(t * 2.4 + i) * .1), z * s, 1, k * (hash(i) - .5) * .25, k * (hash(i, 2) - .5) * .5); W.voxM.setColorAt(id, W.mixc(c, GOLD, g)); }); const a = lerp(-.45, .25, p / .6); cam(W, [[Math.sin(a) * 31, 13, Math.cos(a) * 31], [0, 6, 0]], [[Math.sin(a) * 37, 15, Math.cos(a) * 37], [0, 8.5, 0]], smooth(p, .1, .55), kick(p, .18, .25, .1), t, 42); W.burst(0, 0, 3, (p - .18) * d, 11, 20); }
    else { const q = ramp(p, .6, 1), y = 5; W.add(W.cubes, 0, y, 8, 2.7 * outBack(ramp(q, 0, .25)), .42, t * 1.25, 0); for (let i = 0; i < 90; i++) { const a = hash(i, 5) * 6.28, r = 5 + hash(i, 6) * 17; W.add(W.cubes, Math.cos(a) * r, y + (hash(i, 7) - .4) * 17 + Math.sin(t + i) * .3, -4 - hash(i, 8) * 20, 1, t * .6 + i, t * .5 + i); } cam(W, [[2, 6.6, 19.5], [0, 5, 8]], [[-1.6, 6, 17], [0, 5, 8]], smooth(q), 0, t, 40); }
  },

  ipo(W, t, d) {
    const p = t / d; W.show('valley'); W.mood('day'); const n = 190, fac = p > .62;
    if (!fac) { const q = p / .62; for (let i = 0; i < n; i++) { const [x, z] = crowdSpot(i, -11, 11, 5, 24), k = clamp(q * 2.3 - hash(i, 41) * 1.1), got = k >= .95; W.person(x, z, {ry: Math.PI + (hash(i) - .5) * .5, arms: got ? .95 : .3, y: got ? Math.abs(Math.sin(t * 7 + i)) * .35 : 0, phase: i});
        const from = [(hash(i, 3) - .5) * 11, 2 + hash(i, 4) * 7, (hash(i, 5) - .5) * 5 - 2]; if (k <= 0) W.add(W.cubes, ...from, 1, 0, 0); else { const c = arc(from, [x, 2.75, z], smooth(k), 7); W.add(W.cubes, c[0], c[1] + (got ? Math.abs(Math.sin(t * 7 + i)) * .35 : 0), c[2], got ? .62 : .85, k * 6, k * 4); }
        const ck = clamp(q * 2.3 - hash(i, 41) * 1.1 - .22); if (ck > 0 && ck < 1) { const c = arc([x, 2, z], [(hash(i, 8) - .5) * 3, 1, -2], ck, 9); W.add(W.coins, ...c, 1.1, t * 9 + i, i); } } const pile = smooth(q, .35, 1); for (let i = 0; i < 560 * pile; i++) { const r = Math.sqrt(hash(i, 12)) * 4.6, a = hash(i, 13) * 6.28; W.add(W.coins, Math.cos(a) * r, .1 + (1 - r / 4.7) * 4.2 * pile * hash(i, 14), -2 + Math.sin(a) * r * .7, 1, (hash(i) - .5) * 1.1, 0, (hash(i, 2) - .5) * 1.1); }
      cam(W, [[-7, 9, 37], [0, 4, 3]], [[5, 7.5, 32], [0, 3.6, 3]], smooth(q), 0, t, 43); }
    else { const q = ramp(p, .62, 1), done = q > .66; if (done) { W.show('factory'); const s = 1 + .08 * Math.max(0, 1 - (q - .66) * 7); W.sets.factory.scale.set(s, s, s); smoke(W, t); W.burst(0, 0, 3, (q - .66) * .38 * d, 12, 26); } else W.vox.forEach(([x, y, z, c], i) => { const k = clamp(q / .6 * 1.6 - (y / 12) * .55 - hash(i, 7) * .1); if (k > 0) { const id = W.add(W.voxM, x, y + (1 - outBounce(k)) * 15, z, 1); W.voxM.setColorAt(id, W.col(c)); } });
      for (let i = 0; i < 46; i++) W.person(-11 + (i % 16) * 1.45, 9 + Math.floor(i / 16) * 1.5 + hash(i) * .6, {ry: Math.PI, arms: done ? .95 : .2, y: done ? Math.abs(Math.sin(t * 8 + i)) * .5 : 0}); cam(W, [[-11, 4, 29], [0, 5.5, 0]], [[-5, 6, 28], [0, 6, 0]], smooth(q), kick(q, .66, .3, .2), t, 44); }
  },

  stuck(W, t, d) {
    const p = t / d; W.show('valley'); W.mood('day');
    if (p < .44) { const q = p / .44; W.show('factory'); smoke(W, t); const knock = Math.max(0, Math.sin(t * 11)) * (q > .35 ? 1 : 0); W.person(-.6, lerp(13, 6, smooth(q, 0, .35)), {ry: Math.PI, walk: q < .35 ? 1 : 0, phase: t * 12, arms: q > .35 ? .35 + knock * .2 : 0}); W.add(W.cubes, .35, 1.25, lerp(12.8, 5.8, smooth(q, 0, .35)), .6, 0, .3); cam(W, [[7, 3.4, 18], [0, 3.2, 3]], [[4, 2.6, 13.5], [0, 2.8, 3]], smooth(q), 0, t, 44); }
    else { const q = ramp(p, .44, 1); W.show('cut'); W.gears.forEach(([g, v]) => { g.rotation.z = t * v * 1.3; }); W.cutBox.forEach((b, i) => { b.position.x = ((i * 2.2 + t * 2.6) % 15.4) - 7.6; });
      for (let i = 0; i < 24; i++) { const k = ramp(q, .02 + i * .008, .16 + i * .008); if (k < 1) { const g = W.gears[i % 4][0].position, c = arc([-14, 9 + hash(i) * 4, 5], [g.x, g.y, g.z + 1], k, 3); W.add(W.coins, ...c, 1.2, t * 8 + i, i); } } W.person(-10.6, 2.6, {ry: 1.3, arms: .4 + .3 * Math.sin(t * 8)}); W.add(W.cubes, -9.8, 1.3, 3, .6, 0, .4);
      if (q > .3) W.arrow(lerp(-12.6, -11, Math.abs(Math.sin(t * 4))) + 1.2, 6.4, 3.6, 0, outBack(ramp(q, .3, .42)) * 1.0, RED); cam(W, [[-6, 7, 48], [-2.2, 4.4, 0]], [[-4, 6, 45], [-2.2, 4.4, 0]], smooth(q), 0, t, 42); }
  },

  wander(W, t, d) {
    const p = t / d; W.show('valley'); W.mood('day', 'dusk', .35 + p * .25); const x = lerp(-3.5, 3.5, p), stop = p > .62, look = stop ? Math.sin((p - .62) * 20) * 1.3 : 0; W.person(x, 4, {ry: stop ? look : 1.57, walk: stop ? 0 : 1, phase: t * 9, arms: 0}); W.add(W.cubes, x + (stop ? 0 : .5), stop ? 2.55 : 1.25, 4.1, .6, 0, t * .5); if (stop) W.pp.arms.visible = true;
    cam(W, [[x + 1, 1.9, 11], [x, 1.7, 4]], [[6, 24, 46], [0, 1, -4]], smooth(p, .3, 1) ** 1.3, 0, t, 42);
  },

  exchange(W, t, d) {
    const p = t / d, r = smooth(p, .06, .44); W.show('valley', 'exchange'); W.mood('day'); W.ticker.offset.x = t * .05; W.sets.exchange.position.y = lerp(-16.5, 0, outBack(r) * .985 + .015 * r); if (r > 0 && r < 1) { for (let i = 0; i < 34; i++) { const a = hash(i) * 6.28, c = (t * 1.2 + hash(i, 2)) % 1; W.puff(Math.cos(a) * 10.5, .4 + c * 1.8, Math.sin(a) * 7, 2.6 + c * 4, .5 * (1 - c), 0xe2d3b4); } }
    for (let i = 0; i < 330; i++) { const a = lerp(-.2, Math.PI + .2, hash(i, 51)), R = 40 + hash(i, 52) * 16, e = 9.5 + hash(i, 53) * 9, k = smooth(p, .1 + hash(i, 54) * .2, .78 + hash(i, 55) * .2), q = lerp(R, e, k), x = Math.cos(a) * q * .85, z = Math.sin(a) * q * .9 + 3.5; W.person(x, z, {ry: Math.atan2(-x, -z), walk: k < .99 ? 1 : 0, phase: t * 13 + i, arms: k > .97 ? .8 : 0}); if (i % 2) W.add(W.cubes, x, 2.5, z, .5, 0, i); }
    cam(W, [[-16, 3.5, 37], [0, 6.5, 0]], [[7, 15, 45], [0, 6, 2]], smooth(p), .16 * (r > 0 && r < 1 ? 1 : 0), t, 42);
  },

  chaos(W, t, d) {
    const p = t / d; W.show('valley', 'exchange'); W.mood('day'); W.ticker.offset.x = t * .15;
    for (let i = 0; i < 460; i++) { const row = Math.floor(i / 23), x = (i % 23 - 11) * .98 + (hash(i, 1) - .5) * .7 + Math.sin(t * 5 + i) * .14, z = 7.4 + row * .98 + (hash(i, 2) - .5) * .6, near = p <= .5 && z > 17.5, j = Math.abs(Math.sin(t * (7 + hash(i, 3) * 5) + i)) * .55; if (near) continue; W.person(x, z, {ry: Math.PI + Math.sin(t * 3 + i * 2) * .9, y: j, arms: .75 + .25 * Math.sin(t * 9 + i), phase: i}); if (i % 2 === 0) { W.add(W.papers, x + .3, 2.9 + j, z, .55, -.35, Math.sin(t * 6 + i) * .6); } }
    const c2 = p > .5; c2 ? cam(W, [[0, 21, 32], [0, 1, 13]], [[2, 15, 30], [0, 1.5, 13]], ramp(p, .5, 1), .14, t, 40) : cam(W, [[-6.5, 4, 26], [0, 4.2, 6]], [[5, 3.8, 24.5], [0, 4.4, 6]], p / .5, .16, t, 48);
  },

  book(W, t, d) {
    const p = t / d; W.show('valley', 'book'); W.mood('day', 'dusk', .25); const mess = [[2, 0, 3, 1], [1, 3, 0, 2]], sort = (r) => outBack(smooth(p, .2 + r * .035, .34 + r * .035));
    const m = smooth(p, .44, .52), swap = ramp(p, .52, .7), gone = smooth(p, .69, .74), same = smooth(p, .76, .84);
    W.slabs.forEach(({g, side, r}) => { const d1 = side ? 1 : -1, k = sort(r), y0 = 3.4 + (3 - mess[side][r]) * 3.1, y1 = 3.4 + (3 - r) * 3.1, top = r === 0; let y = lerp(y0, y1, k), x = d1 * 4.4, s = outBack(ramp(p, .02 + mess[side][r] * .02, .1 + mess[side][r] * .02)); x = d1 * lerp(4.4, top ? 3.35 : 4.4, m); if (top) s *= 1 - gone; else y += 3.1 * same * (r >= 1 ? 1 : 0); if (top && swap > 0 && swap < 1) s *= 1 + .07 * Math.sin(swap * 18); g.position.set(x + (k < .02 ? Math.sin(t * 17 + r * 3) * .12 : 0), y, 0); g.rotation.z = (1 - k) * (hash(r, side) - .5) * .25; g.scale.setScalar(Math.max(.001, s)); });
    if (swap > 0 && gone < 1) { for (let i = 0; i < 7; i++) { const k = smooth(swap * 1.6 - i * .09), c = arc([-4.4, 12.7, 1.4], [4.4, 12.7, 1.4], k, 1.9); if (k > 0 && k < 1) W.add(W.coins, ...c, 1.5, Math.PI / 2, 0, t * 6); } const k = smooth(swap, .1, .8), c = arc([4.4, 12.7, 1.6], [-4.4, 12.7, 1.6], k, -1.9); W.add(W.cubes, ...c, 1.25 * (1 - gone), t * 2, t * 3); }
    // same price: whoever came first stands first
    const q = smooth(p, .72, .8); if (q > 0) for (let i = 0; i < 5; i++) { const x = -5.6 + i * 2.8, dx = (1 - q) * 16; W.person(x + dx, 6.3, {ry: -1.57, s: 1.5, walk: q < 1 ? 1 : 0, phase: t * 12 + i, arms: i === 0 ? smooth(p, .84, .9) : 0}); if (i === 0) W.add(W.cubes, x - .1 + dx, 4.5 + smooth(p, .84, .9) * .8, 6.3, smooth(p, .84, .9) * 1.05, 0, t * 2); }
    cam(W, [[-8, 9.5, 41], [0, 7.4, 0]], [[0, 8.5, 38.5], [0, 7, 0]], smooth(p, 0, .5), kick(p, .52, .12, .08), t, 42);
  },

  runaway(W, t, d) {
    const p = t / d; W.sets.valley.position.set(0, -13, -62); W.show('valley', 'gap'); W.mood('day', 'storm', smooth(p, .45, .8) * .75); W.person(-7, 0, {y: .3, ry: 1.57, arms: p < .5 ? .5 * Math.abs(Math.sin(t * 6)) : .9 * Math.abs(Math.sin(t * 7)), s: 1.5});
    for (let i = 0; i < 26; i++) { const k = ramp(p, .06 + i * .012, .26 + i * .012), run = smooth(p, .58, 1) * 11; if (k < 1) { if (k > 0) W.add(W.coins, ...arc([-6.4, 2.4, .2], [7.3, 1.6, 0], k, 6), 1.3, t * 8 + i, i); } else W.add(W.coins, 7.9 + run + (hash(i) - .5) * 1, 1 + hash(i, 2) * 1.5, .1 + (hash(i, 3) - .5) * .9, 1.15, i, i); }
    const r = smooth(p, .58, 1); W.person(7.1 + r * 11, 0, {y: .3, ry: p < .58 ? -1.57 : 1.57, walk: p > .58 ? 1 : 0, phase: t * 20, s: 1.5, lean: p > .58 ? .25 : 0, arms: .1}); if (p > .58) for (let i = 0; i < 9; i++) { const a = (t * 2 + i / 9) % 1; W.puff(6 + r * 11 - a * 4, .8 + a, 0, 1 + a * 2, .5 * (1 - a)); }
    if (p < .58) W.add(W.cubes, 6.3, 2.2, .4, 1, 0, t); else W.add(W.cubes, 7.6 + r * 11, 3.9, 0, 1, 0, t); cam(W, [[-1, 6, 42], [0, .4, 0]], [[2.4, 4.8, 42], [1.6, .6, 0]], smooth(p), kick(p, .58, .2, .1), t, 42);
  },

  clearing(W, t, d) {
    const p = t / d, r = smooth(p, .03, .22); W.sets.valley.position.set(0, -13, -62); W.show('valley', 'gap', 'clearing'); W.mood('storm', 'day', .25 + smooth(p, 0, .3) * .75); W.sets.clearing.position.y = lerp(-17, 0, outBack(r)); if (r > .6) W.burst(0, .3, 2, (p - .17) * d, 8, 22);
    W.person(-8, 0, {y: .3, ry: 1.57, s: 1.5, arms: p > .82 ? .95 : .1}); W.person(8, 0, {y: .3, ry: -1.57, s: 1.5, arms: p > .82 ? .95 : .1}); W.vault.rotation.z = smooth(p, .6, .74) * 4.5; const a1 = (i) => ramp(p, .34 + i * .006, .46 + i * .006), a2 = (i) => ramp(p, .74 + i * .005, .84 + i * .005);
    for (let i = 0; i < 20; i++) { const k = a1(i), q = a2(i); if (q > 0) W.add(W.coins, ...arc([1.8, 3.6, 1.4], [8 + (hash(i) - .5) * 1.6, .5 + i * .12, 1.8], q, 2.5), 1.2, q < 1 ? t * 8 : 0, i); else if (k < 1) { const c = k > 0 ? arc([-7.3, 2.4, .6], [-1, 3.6, 1.1], k, 3) : [-7.1 + (hash(i) - .5) * .8, 1.9 + hash(i, 2) * .9, .9]; W.add(W.coins, ...c, 1.1, t * (k > 0 ? 8 : 0) + i, i); } }
    { const k = ramp(p, .46, .58), q = a2(2); if (q > 0) W.add(W.cubes, ...arc([-1.8, 3.6, 1.6], [-8, 4.7, .4], q, 2.5), 1.25, 0, t * 2); else if (k < 1) W.add(W.cubes, ...arc([7.1, 2.3, .8], [1, 3.6, 1.1], k, 3), 1.2, 0, t * 2); }
    if (p > .3 && p < .6) { const s = smooth(p, .3, .36) * (1 - smooth(p, .56, .6)); W.arrow(-4.9 + Math.sin(t * 7) * .3, 7.4, 2, -.5, s * 1.05, BLUE); W.arrow(4.9 - Math.sin(t * 7) * .3, 7.4, 2, Math.PI + .5, s * 1.05, BLUE); } cam(W, [[-4, 5, 43], [0, 1, 0]], [[1.5, 6, 38], [0, 2.2, 0]], smooth(p), kick(p, .16, .5, .14), t, 42);
  },

  paper(W, t, d) {
    const p = t / d; W.show('valley', 'desk'); W.mood('day', 'storm', smooth(p, .35, .7) * .7); const blow = ramp(p, .42, 1) * d * .58;
    for (let i = 0; i < 330; i++) { const c = i % 9, lv = Math.floor(i / 9), x0 = -3.4 + (c % 3) * 3.3 + (hash(i) - .5) * .25, z0 = -1.25 + Math.floor(c / 3) * 1.25, y0 = 2.92 + lv * .1, k = Math.max(0, blow - (1 - lv / 37) * 1.5 - hash(i, 2) * .5), fly = k * k * 7; if (k <= 0) { const q = clamp(ramp(p, 0, .16) * 40 - lv); if (q > 0) W.add(W.papers, x0, y0 + (1 - q) * 3, z0, 1, -1.57, 0, (hash(i, 4) - .5) * .3); } else W.add(W.papers, x0 + fly * (1.2 + hash(i, 5)) * .9, y0 + k * 4.5 * hash(i, 6) + Math.sin(k * 4 + i) * .9, z0 + (hash(i, 7) - .35) * k * 11, 1, -1.57 + k * (3 + hash(i, 8) * 5), k * 4 * hash(i, 9), k * 3); }
    const th = smooth(p, .5, .98); W.person(0, 0, {y: -60}); // the thief must not wear the hero's saffron
    W.person(lerp(-7, 9, th), 5.4, {ry: 1.57, walk: 1, phase: t * 17, s: 1.35, lean: .25, arms: .25}); W.add(W.papers, lerp(-7, 9, th) + .6, 1.9, 5.7, .9, -.4, .2); 
    cam(W, [[-5, 8.5, 18], [0, 3.6, 0]], [[4, 7.4, 21], [1.5, 4.4, 0]], smooth(p), p > .44 ? .06 : 0, t, 42);
  },

  demat(W, t, d) {
    const p = t / d, r = smooth(p, .02, .26); W.show('valley', 'locker'); W.mood('storm', 'day', .3 + .5 * p); W.sets.locker.position.y = lerp(-16, 0, outBack(r)); W.burst(0, 0, 2, (p - .18) * d, 12, 24);
    for (let i = 0; i < 20; i++) { const c = i % 4, rw = Math.floor(i / 4), to = [-4.27 + c * 2.85, 2.28 + rw * 2.66, 1.6], k = smooth(p, .2 + i * .012, .4 + i * .012); if (k <= 0) continue; const from = [(hash(i) - .5) * 22, 3 + hash(i, 2) * 14, 13], q = arc(from, to, k, 2); if (k < .5) W.add(W.papers, ...q, 1.5, k * 6, k * 4); else W.add(W.cubes, ...q, 1.45, 0, (1 - k) * 8 + (k === 1 ? Math.sin(t * 1.5 + i) * .25 : 0)); }
    const cl = outBounce(ramp(p, .62, .76)); W.glassDoor.position.x = lerp(17, 0, cl); W.glassDoor.visible = p > .6; cam(W, [[9, 6, 37], [0, 7, 0]], [[-4, 9, 35], [0, 7, 0]], smooth(p), kick(p, .68, .3, .14), t, 42);
  },

  panic(W, t, d) {
    const p = t / d; W.show('valley', 'exchange'); W.mood('day', 'storm', smooth(p, .04, .3)); W.sets.exchange.position.set(0, 0, -16); W.ticker.offset.x = t * .3;
    for (let i = 0; i < 9; i++) { const h0 = 6 + i * .5 + hash(i, 3) * 2, h = Math.max(.5, h0 * (1 - outBounce(ramp(p, .16 + i * .07, .28 + i * .07)) * (.3 + i * .078))), down = p > .16 + i * .07; const id = W.add(W.bars, -7.2 + i * 1.8, h / 2, -4, 1.45, 0, 0, 0, h, 1.45); W.bars.setColorAt(id, W.mixc(GREEN, RED, down ? 1 : 0)); }
    for (let i = 0; i < 240; i++) { const s = .12 + hash(i, 61) * .2, k = ramp(p, s, s + .9) * d * 5.4, x0 = (hash(i, 62) - .5) * 20, z0 = -2 + hash(i, 63) * 9, z = z0 + k; if (z > 26) continue; const go = p > s; W.person(x0 + x0 * k * .03, z, {ry: go ? x0 * .03 : Math.PI, walk: go ? 1 : 0, phase: t * 18 + i, arms: go ? .85 : .1, lean: go ? .18 : 0}); if (i % 2 && go && z < 13) W.add(W.papers, x0 + (hash(i, 2) - .5) * 3, 2.5 + Math.sin(t * 3 + i) + hash(i, 4) * 4, z - 1.5, .7, t * 4 + i, t * 3); }
    for (let i = 0; i < 3; i++) { const q = smooth(p, .45 + i * .08, .55 + i * .08); W.arrow(-5 + i * 5, 11.5 - Math.abs(Math.sin(t * 4 + i)) * .9, -2, -Math.PI / 2, q * 1.35, RED); } cam(W, [[-4, 5, 27], [0, 6, -4]], [[3, 3.2, 25], [0, 5.6, -4]], smooth(p), .05 + .16 * smooth(p, .15, .5), t, 44);
  },

  circuit(W, t, d) {
    const p = t / d, hit = .42, f = ramp(p, hit - .07, hit), im = (p - hit) * d; W.show('valley', 'gate'); W.mood('storm', 'day', smooth(p, .65, 1) * .35); W.gateDoor.scale.y = 1.5; W.gateDoor.position.y = lerp(20, 0, f * f); const bl = Math.sin(t * 14) > 0 ? 5 : .6; W.lamps.forEach((l, i) => { l.material.emissiveIntensity = i ? bl : 5.6 - bl; });
    W.burst(0, 0, 2, im, 15, 44, 0xd6c8b4); const tm = Math.min(p, hit) * d; for (let i = 0; i < 8; i++) { const k = p < hit ? ramp(p, 0, hit) : 1, h = Math.max(1, 13 - i * .7 - k * (1 + i * .72)); const id = W.add(W.bars, -6.1 + i * 1.75, h / 2, -5, 1.45, 0, 0, 0, h, 1.45); W.bars.setColorAt(id, W.col(RED)); }
    for (let i = 0; i < 150; i++) { const x = (hash(i, 71) - .5) * 15, z = 2.6 + hash(i, 72) * 11, back = smooth(p, hit, hit + .1) * 1.4; const z2 = z + back - (p < hit ? (1 - p / hit) * -5 : 0); W.person(x, z2, {ry: Math.PI + (hash(i) - .5) * .4, walk: p < hit ? 1 : 0, phase: tm * 18 + i, arms: p < hit ? .85 : .85 * (1 - smooth(p, hit + .08, hit + .3)), lean: p < hit ? .15 : 0}); }
    cam(W, [[-5, 5, 37], [0, 9.5, 0]], [[0, 8, 42], [0, 11, 0]], smooth(p), kick(t, hit * d, 1.2, .9), t, 44);
  },

  sebi(W, t, d) {
    const p = t / d; W.show('valley', 'exchange', 'tower'); W.mood('day', 'dusk', .55 + p * .35); W.sets.exchange.position.set(-9, 0, -12); W.sets.exchange.scale.setScalar(.8); W.sets.tower.position.set(7, lerp(-23, 0, outBack(smooth(p, 0, .32))), -4); W.beams.forEach((b) => { b.rotation.y = t * 1.15 + .4; b.rotation.x = .0; }); W.beamA.value = smooth(p, .25, .45); W.burst(7, 0, -2, (p - .2) * d, 7, 20); W.ticker.offset.x = t * .05;
    for (let i = 0; i < 170; i++) { const [x, z] = crowdSpot(i, -20, 4, 0, 15), v = (hash(i, 9) - .5) * 2.4; W.person(x + v * t, z, {ry: v > 0 ? 1.57 : -1.57, walk: .9, phase: t * 9 + i}); } cam(W, [[-7, 5, 35], [1, 8, -4]], [[-3, 15, 38], [1, 9.5, -4]], smooth(p), kick(p, .22, .25, .12), t, 44);
  },

  end(W, t, d) {
    const p = t / d, loop = t > d - .5; if (loop) { shots.hook(W, 0, 8); return; }
    W.show('valley', 'exchange', 'factory', 'tower'); W.mood('dusk'); W.sets.exchange.position.set(-9.5, 0, -6); W.sets.exchange.scale.setScalar(.72); W.sets.factory.position.set(9, 0, 4); W.sets.factory.scale.setScalar(.75); W.sets.tower.position.set(3, 0, -15); W.sets.tower.scale.setScalar(.85); W.beams.forEach((b) => { b.rotation.y = t * .8; }); W.beamA.value = .8; W.ticker.offset.x = t * .05;
    for (let i = 0; i < 120; i++) { const x = (hash(i, 81) - .5) * 84, z = -14 - hash(i, 82) * 30; if (Math.abs(z + 27 - Math.sin(x * .045) * 7) < 8 || Math.abs(x - 3) < 4) continue; const h = (4 + hash(i, 83) ** 2 * 21) * outBack(ramp(p, .05 + hash(i, 84) * .35, .2 + hash(i, 84) * .35)); W.add(W.city, x, 0, z, 2.6 + hash(i, 85) * 2, 0, 0, 0, Math.max(.01, h), 2.6 + hash(i, 86) * 2); } W.cityM.emissiveIntensity = 1.5 * smooth(p, .25, .6);
    for (let i = 0; i < 230; i++) { const [x, z] = crowdSpot(i, -22, 20, 8, 24), v = (hash(i, 9) - .5) * 2.4; W.person(x + v * t, z, {ry: v > 0 ? 1.57 : -1.57, walk: .9, phase: t * 9 + i}); } for (let i = 0; i < 34; i++) { const k = (t * .33 + i / 34) % 1; const c = arc([-9.5, 4, 2], [9, 4, 6], k, 8); W.add(i % 2 ? W.coins : W.cubes, ...c, i % 2 ? 1.2 : .7, t * 3 + i, i); }
    cam(W, [[4, 7, 30], [0, 6, 0]], [[-7, 23, 50], [0, 6, -12]], smooth(p), 0, t, 43);
  },
};
