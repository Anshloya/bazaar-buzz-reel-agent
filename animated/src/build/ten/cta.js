import {lerp, ramp, smooth, outBack, outBounce, hash} from '../world.js';
import {cam, kick} from '../gulf.js';
// "Like and subscribe": a big 3D button gets jumped on, the bell rings.
export const cta = {
  build(W, T, {set, mat, box, cyl, mesh, M, SP, THREE}) {
    const g = set('cta'); T.btn = new THREE.Group(); g.add(T.btn); box(14, 4, 3.4, M(0xc9142a, {roughness: .4}), 0, 2, 0, T.btn, .9); box(15.4, 1, 4.8, mat.dark, 0, .4, 0, g, .3);
    const t = (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const q = c.getContext('2d'); q.fillStyle = '#fff'; q.font = '900 142px "Arial Black", Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('SUBSCRIBE', 512, 134, 960); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; })(); const p = mesh(new THREE.PlaneGeometry(12.6, 3.15), M(0xffffff, {map: t, transparent: true, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .5}), 0, 2.1, 1.74, T.btn); p.castShadow = false;
    T.bell = new THREE.Group(); g.add(T.bell); mesh(new THREE.LatheGeometry([[0, 2.6], [.5, 2.55], [1, 2.1], [1.2, 1.2], [1.35, .5], [1.9, 0], [1.75, -.1], [0, -.1]].map(([a, b]) => new THREE.Vector2(a, b)), 32), mat.gold, 0, 0, 0, T.bell); mesh(SP(.45, 16), mat.gold, 0, -.35, 0, T.bell);
    T.like = new THREE.Group(); g.add(T.like); const d = (w, h, z, x, y, r = .3) => box(w, h, z, mat.saffron, x, y, 0, T.like, r); d(2.6, 2.6, 1.6, .5, 0, .45); d(1.1, 2.7, 1.2, .1, 1.7, .45); box(1, 2.9, 1.8, mat.navy, -1.5, -.05, 0, T.like, .2); [-.9, -.3, .3, .9].forEach((y) => d(1, .56, 1.7, 1.75, y, .25));
  },
  shots: {
    x_cta(W, t, d, p, T) { W.show('valley', 'cta'); W.mood('day'); const hit = .5, pr = p > hit ? 1 - .28 * Math.max(0, 1 - Math.abs(p - hit - .05) / .08) : 1; T.btn.scale.set(1, pr * outBack(ramp(p, 0, .16)), 1); const k = ramp(p, .2, hit); W.person(lerp(-9, 0, k), .2, {y: 4.3 * (k < .9 ? 0 : 0) + (p < .2 ? 0 : p < hit ? 4 * ramp(p, .24, hit) + Math.sin(k * Math.PI) * 5 : 4 * pr + Math.abs(Math.sin((t - hit * d) * 9)) * .7), s: 1.6, arms: p > .2 ? .95 : 0, ry: p < hit ? 1.2 : 0});
      T.like.position.set(-4, 9.4 + Math.sin(t * 4) * .25, 0); T.like.scale.setScalar(Math.max(.01, 1.15 * outBack(ramp(p, .08, .24)))); T.like.rotation.set(0, Math.sin(t * 2.4) * .25, Math.sin(t * 6) * .07); T.bell.position.set(4, 8.3, 0); T.bell.scale.setScalar(Math.max(.01, 1.25 * outBack(ramp(p, .14, .3)))); T.bell.rotation.z = p > hit ? Math.sin(t * 24) * .32 * (1 - ramp(p, .7, 1) * .6) : 0;
      if (p > hit) for (let i = 0; i < 46; i++) { const a = hash(i, 3) * 6.28, v = 4 + hash(i, 4) * 9, q = (p - hit) * d; W.add(i % 2 ? W.coins : W.cubes, Math.cos(a) * v * q, 5 + (6 + hash(i, 5) * 9) * q - 9 * q * q, Math.sin(a) * v * q * .6, i % 2 ? .8 : .45, t * 6 + i, i); }
      cam(W, [[-4, 7, 33], [0, 5.6, 0]], [[4, 7, 30], [0, 5.6, 0]], smooth(p), kick(t, hit * d, .5, .4), t, 42); },
  },
};
