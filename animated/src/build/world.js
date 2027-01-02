// The 3D world for the "Build" style: one valley, many props. Everything is built once; shots.js poses it per frame.
// Nothing here animates by itself: every frame is a pure function of time, so Remotion can render frames in any order.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ramp = (x, a, b) => clamp((x - a) / (b - a));
export const smooth = (x, a = 0, b = 1) => { const t = ramp(x, a, b); return t * t * (3 - 2 * t); };
export const outBack = (t) => { t = clamp(t); return 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2; };
export const outBounce = (t) => { t = clamp(t); const n = 7.56, d = 2.75;
  return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984375; };
export const hash = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };

const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = smooth(x - xi), v = smooth(y - yi);
  const h = (a, b) => hash(a * 57 + b * 131, 3);
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v); };
export const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vn(x, y); x = x * 2.03 + 11; y = y * 2.03 + 7; a *= .5; } return s; };

export const GOLD = 0xffb31a, GREEN = 0x19c37d, RED = 0xf0384b, BLUE = 0x4aa3ff, NAVY = 0x14294d;

export const tex = (size, draw, rep = 1, srgb = true) => {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
};
const noiseTex = (size, freq, lo, hi, rep, srgb) => tex(size, (g, n) => {
  const im = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    // blend the edges so the texture tiles
    const u = x / n, v = y / n, f = (a, b) => fbm(a * freq, b * freq, 4);
    const k = lerp(lerp(f(u, v), f(u + 1, v), 1 - u), lerp(f(u, v + 1), f(u + 1, v + 1), 1 - u), 1 - v) + (hash(x + y * n) - .5) * .12;
    const i = (y * n + x) * 4; for (let c = 0; c < 3; c++) im.data[i + c] = clamp(lerp(lo[c], hi[c], clamp(k * 1.5 - .25)), 0, 255); im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}, rep, srgb);
export const textTex = (txt, {bg = '#14294d', fg = '#fff', w = 512, h = 256, size = 150, font = '900'} = {}) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.fillStyle = fg; g.font = `${font} ${size}px "Arial Black", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + size * .05, w * .92);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

const D = new THREE.Object3D();
export const inst = (geo, mat, n, shadow = true) => {
  const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = m.receiveShadow = shadow; m.frustumCulled = false;
  const white = new THREE.Color(1, 1, 1); for (let i = 0; i < n; i++) { m.setColorAt(i, white); D.scale.setScalar(0); D.updateMatrix(); m.setMatrixAt(i, D.matrix); }
  m.put = (i, x, y, z, s = 1, rx = 0, ry = 0, rz = 0, sy = null, sz = null) => {
    D.position.set(x, y, z); D.rotation.set(rx, ry, rz); D.scale.set(s, sy ?? s, sz ?? s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); };
  m.hideFrom = (i) => { for (; i < n; i++) m.put(i, 0, -500, 0, 0); };
  m.done = () => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; };
  return m;
};
export const mesh = (geo, mat, x = 0, y = 0, z = 0, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent?.add(m); return m; };
export const box = (w, h, d, mat, x, y, z, p, r = .08) => mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)) : new THREE.BoxGeometry(w, h, d), mat, x, y, z, p);
export const cyl = (r1, r2, h, mat, x, y, z, p, n = 32) => mesh(new THREE.CylinderGeometry(r1, r2, h, n), mat, x, y, z, p);

// --- terrain -----------------------------------------------------------------------------------------------------
const riverZ = (x) => -27 + Math.sin(x * .045) * 7;
export const groundY = (x, z) => {
  const r = Math.hypot(x * .8, z + 4);
  const hill = smooth(r, 50, 150), ridge = 1 - Math.abs(fbm(x * .022 + 9, z * .022 + 4, 5) * 2 - 1);
  let y = hill * (6 + ridge * 58) * (z > 20 ? .35 : 1) * (.45 + .55 * smooth(Math.abs(x + 8), 8, 70)) + (fbm(x * .09, z * .09, 3) - .45) * .5 * smooth(r, 20, 46);
  const dr = Math.abs(z - riverZ(x)); return y * smooth(dr, 4, 16) - 2.4 * (1 - smooth(dr, 3.2, 6.2));
};

export const buildWorld = (canvas, W, H) => {
  const gl = new THREE.WebGLRenderer({canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
  gl.setPixelRatio(1); gl.setSize(W, H, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.0;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, .3, 900);
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
  scene.fog = new THREE.Fog(0xb9d4ea, 70, 330);

  const M = (color, o = {}) => new THREE.MeshStandardMaterial({color, roughness: .8, metalness: 0, ...o});
  const concreteT = noiseTex(256, 7, [150, 152, 156], [215, 215, 214], 1), bump = noiseTex(256, 14, [60, 60, 60], [200, 200, 200], 1, false);
  const mat = {
    concrete: M(0xffffff, {map: concreteT, bumpMap: bump, bumpScale: .6}), stone: M(0xf1e6d2, {map: concreteT, roughness: .75}),
    brick: M(0xc4593a, {bumpMap: bump, bumpScale: 1}), cream: M(0xf4e3c4), navy: M(NAVY, {roughness: .45}), dark: M(0x23272f, {roughness: .5, metalness: .5}),
    iron: M(0x34383f, {roughness: .42, metalness: .85, bumpMap: bump, bumpScale: .5}), steel: M(0xc3ccd6, {roughness: .28, metalness: .9}),
    gold: M(0xffc234, {roughness: .42, metalness: .55, envMapIntensity: 2.8, emissive: 0xff9a00, emissiveIntensity: .16}), saffron: M(0xff8f1f, {roughness: .5}),
    roof: M(0x2c4a7c, {roughness: .5}), glass: M(0x9fd6ff, {roughness: .1, metalness: .3, emissive: 0xffc66b, emissiveIntensity: 0}),
    red: M(RED, {roughness: .45}), green: M(GREEN, {roughness: .45}), white: M(0xffffff, {roughness: .6}), paper: M(0xfff6df, {side: THREE.DoubleSide, roughness: .9}),
  };
  const W3 = {gl, scene, cam, mat, sets: {}};
  const set = (name) => { const g = new THREE.Group(); scene.add(g); W3.sets[name] = g; return g; };

  // sky
  const skyU = {top: {value: new THREE.Color()}, mid: {value: new THREE.Color()}, bot: {value: new THREE.Color()}};
  const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 24), new THREE.ShaderMaterial({uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 p; void main(){p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p; uniform vec3 top,mid,bot; void main(){float h=p.y; vec3 c=mix(bot,mid,smoothstep(-.02,.16,h)); c=mix(c,top,smoothstep(.12,.7,h)); gl_FragColor=vec4(c,1.);}'}));
  scene.add(sky);
  const puffT = tex(128, (g, n) => { const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.45, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, n, n); });
  const clouds = new THREE.Group(); scene.add(clouds); const cloudM = new THREE.SpriteMaterial({map: puffT, transparent: true, opacity: .5, depthWrite: false, fog: false});
  for (let c = 0; c < 11; c++) for (let k = 0; k < 9; k++) { const s = new THREE.Sprite(cloudM); const a = -2.6 + c * .42; s.position.set(Math.cos(a) * 430 + (hash(k, c) - .5) * 110, 130 + hash(c, 8) * 120 + (hash(k, c + 3) - .5) * 22, Math.sin(a) * 430); s.scale.set(70 + hash(k, c + 9) * 60, 34 + hash(k, c + 5) * 24, 1); clouds.add(s); }

  const sun = new THREE.DirectionalLight(0xfff0d8, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.radius = 3; scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(0xbfdcff, 0x6d6a4a, 1.0); scene.add(hemi);

  // ground
  const gg = new THREE.PlaneGeometry(420, 420, 300, 300); gg.rotateX(-Math.PI / 2); const P = gg.attributes.position, col = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) P.setY(i, groundY(P.getX(i), P.getZ(i))); gg.computeVertexNormals();
  const cA = new THREE.Color(0x8a9c50), cB = new THREE.Color(0x5f7c3c), cR = new THREE.Color(0xa08f78), cS = new THREE.Color(0xcbb488), cc = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), n = gg.attributes.normal.getY(i); cc.copy(cA).lerp(cB, clamp(fbm(x * .06, z * .06, 4) * 2 - .5));
    cc.lerp(cR, 1 - smooth(n, .62, .86)); cc.lerp(cS, 1 - smooth(Math.abs(z - riverZ(x)), 5.5, 8)); cc.multiplyScalar(.86 + hash(i) * .2); col.set([cc.r, cc.g, cc.b], i * 3); }
  gg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const grassT = noiseTex(256, 16, [150, 150, 150], [255, 255, 255], 60), groundM = M(0xffffff, {vertexColors: true, map: grassT, roughness: 1});
  const valley = set('valley'); const ground = new THREE.Mesh(gg, groundM); ground.receiveShadow = true; valley.add(ground);
  // water
  const wn = tex(256, (g, n) => { const im = g.createImageData(n, n), h = (x, y) => Math.sin(x * .1473 * 2) * .5 + Math.sin((x + y * 2) * .0982) * .5 + fbm(x * .07, y * .07, 3) * 2.2;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; im.data[i] = 128 + (h(x + 1, y) - h(x, y)) * 190; im.data[i + 1] = 128 + (h(x, y + 1) - h(x, y)) * 190; im.data[i + 2] = 255; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }, 1, false);
  wn.repeat.set(40, 8); const waterM = M(0x1f7fa6, {roughness: .12, metalness: .25, normalMap: wn, normalScale: new THREE.Vector2(.6, .6)});
  const water = new THREE.Mesh(new THREE.PlaneGeometry(420, 60).rotateX(-Math.PI / 2), waterM); water.position.set(0, -1.05, -27); water.receiveShadow = true; valley.add(water); W3.water = wn;
  // trees and rocks
  const spots = []; for (let i = 0; spots.length < 2600 && i < 16000; i++) { const x = (hash(i, 1) - .5) * 300, z = (hash(i, 2) - .62) * 250; if (Math.hypot(x * .8, z + 4) < 47 || z > 34) continue; const y = groundY(x, z); if (y < .05 || y > 42) continue; if (Math.abs(groundY(x + 1, z) - y) > 1.3) continue; spots.push([x, y, z, (.42 + hash(i, 4) * .62)]); }
  const trunk = inst(new THREE.CylinderGeometry(.16, .24, 1.6, 6), M(0x6b4a30), spots.length), cones = [0, 1, 2].map((k) => inst(new THREE.ConeGeometry(1.5 - k * .36, 2 - k * .2, 8), M([0x24502c, 0x2c5f31, 0x3a7038][k], {flatShading: true}), spots.length));
  spots.forEach(([x, y, z, s], i) => { trunk.put(i, x, y + .7 * s, z, s); cones.forEach((c, k) => { c.put(i, x, y + (2 + k * 1.05) * s, z, s, 0, hash(i, k) * 6); c.setColorAt(i, cc.setScalar(.75 + hash(i, 6) * .5)); }); });
  const rocks = inst(new THREE.DodecahedronGeometry(1, 0), M(0xa3937c, {flatShading: true}), 260); for (let i = 0; i < 260; i++) { const x = (hash(i, 11) - .5) * 190, z = riverZ(x) + (hash(i, 12) > .5 ? 1 : -1) * (5.5 + hash(i, 13) * 3.5); rocks.put(i, x, groundY(x, z), z, .25 + hash(i, 14) * .9, hash(i, 1) * 3, hash(i, 2) * 3); }
  [trunk, ...cones, rocks].forEach((m) => { m.done(); valley.add(m); });

  // --- factory ---------------------------------------------------------------------------------------------------
  const factory = (M4, group) => {
    box(13, .5, 9.4, M4.concrete, 0, .25, 0, group); box(12, 4.6, 8, M4.brick, 0, 2.8, 0, group); box(12.2, .5, 8.2, M4.cream, 0, 5.2, 0, group);
    for (let i = 0; i < 4; i++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(3, 0); s.lineTo(0, 1.8); const g = new THREE.ExtrudeGeometry(s, {depth: 7.8, bevelEnabled: false}); mesh(g, M4.roof, -6 + i * 3, 5.45, -3.9, group); box(.08, 1.2, 7, M4.glass, -6.03 + i * 3, 6.2, 0, group, 0); }
    for (let i = 0; i < 5; i++) if (i !== 2) { box(1.5, 1.9, .2, M4.cream, -4.8 + i * 2.4, 3.1, 4.02, group, .04); box(1.2, 1.6, .2, M4.glass, -4.8 + i * 2.4, 3.1, 4.08, group, .02); }
    box(2.5, 3.4, .25, M4.cream, 0, 2.1, 4.02, group, .04); box(2, 3, .25, M4.roof, 0, 2, 4.1, group, .04);
    [-3.6, -.9].forEach((x, k) => { const h = 7 - k * 1; cyl(.62, .85, h, M4.cream, x + 6.2, 5 + h / 2, -2.4, group); [1, 2.4].forEach((d) => cyl(.68 + d * .02, .7 + d * .02, .7, M4.red, x + 6.2, 5 + h - d, -2.4, group)); });
    cyl(1.3, 1.3, 3.6, M4.steel, -7.6, 2.3, -1.5, group); cyl(.2, 1.3, .6, M4.steel, -7.6, 4.4, -1.5, group);
  };
  const fac = set('factory'); factory(mat, fac); W3.chimneys = [[2.6, 12.2, -2.4], [5.3, 11.2, -2.4]];
  const ghostM = new THREE.MeshBasicMaterial({color: 0x2f9dff, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending}); W3.ghostM = ghostM;
  const gh = set('ghost'); factory(new Proxy({}, {get: () => ghostM}), gh); const lineM = new THREE.LineBasicMaterial({color: new THREE.Color(1.6, 2.6, 3.4), transparent: true, opacity: .9}); W3.lineM = lineM;
  [...gh.children].forEach((m) => { m.castShadow = m.receiveShadow = false; const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 35), lineM); l.position.copy(m.position); gh.add(l); });
  // the same factory as little cubes (12 x 9 x 8 occupancy), used to cut it into shares and to build it up
  const vox = []; for (let x = 0; x < 12; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 8; z++) { if (x > 0 && x < 11 && y < 4 && z > 0 && z < 7) continue; const win = z === 7 && y > 1 && y < 4 && [1, 2, 4, 7, 9, 10].includes(x), door = z === 7 && y < 3 && (x === 5 || x === 6); vox.push([x - 5.5, y + .5, z - 3.5, win ? 0xbfe4ff : door ? 0x2c4a7c : y === 4 ? 0xf4e3c4 : 0xc4593a]); }
  for (let i = 0; i < 12; i++) for (let z = 0; z < 8; z++) { vox.push([i - 5.5, 5.5, z - 3.5, 0x2c4a7c]); if (i % 3 === 0) vox.push([i - 5.5, 6.5, z - 3.5, 0x2c4a7c]); }
  [[2, 2], [5, 2]].forEach(([x, z]) => { for (let y = 6; y < 12; y++) vox.push([x + .5, y + .5, z - 4.5, y % 3 === 1 ? RED : 0xf4e3c4]); });
  W3.vox = vox; const cubeG = new RoundedBoxGeometry(.96, .96, .96, 2, .09); W3.voxM = inst(cubeG, M(0xffffff, {roughness: .5}), vox.length); scene.add(W3.voxM);
  W3.cubes = inst(new RoundedBoxGeometry(1, 1, 1, 3, .14), mat.gold, 700); scene.add(W3.cubes); // gold cubes = shares
  const coinG = new THREE.LatheGeometry([[0, -.05], [.38, -.05], [.4, -.065], [.47, -.065], [.5, -.04], [.5, .04], [.47, .065], [.4, .065], [.38, .05], [0, .05]].map(([a, b]) => new THREE.Vector2(a, b)), 28); W3.coins = inst(coinG, mat.gold, 2600); scene.add(W3.coins);
  W3.debris = inst(new THREE.DodecahedronGeometry(.5, 0), M(0xffffff, {flatShading: true}), 220); scene.add(W3.debris);

  // people: toy figures (body, head, two legs, two arms)
  const N = 900; W3.N = N; const skin = M(0xffffff, {roughness: .7}), cloth = M(0xffffff, {roughness: .85});
  const pp = {body: inst(new THREE.CapsuleGeometry(.26, .5, 4, 12), cloth, N), head: inst(new THREE.SphereGeometry(.25, 16, 12), skin, N), hair: inst(new THREE.SphereGeometry(.262, 14, 8, 0, 7, 0, 1.5), M(0x1d1613), N), eyes: inst(new THREE.SphereGeometry(.036, 8, 6), M(0x14100e, {roughness: .3}), N * 2), legs: inst(new THREE.CapsuleGeometry(.1, .4, 3, 8), M(0xffffff), N * 2), arms: inst(new THREE.CapsuleGeometry(.075, .42, 3, 8), cloth, N * 2)};
  Object.values(pp).forEach((m) => scene.add(m)); W3.pp = pp; W3.pn = 0;
  const shirts = [0xff8f1f, 0x2f6bff, 0x19a86b, 0xe9edf2, 0xe2455a, 0x8b5cf6, 0xffd166, 0x1fa2b8, 0x14294d, 0xf3a6b8], skins = [0xc98a5e, 0xa86a42, 0x8a5232, 0xdda377, 0x6f4026], pants = [0x26324a, 0x3a3a3a, 0x6b5843, 0x1c2433];
  for (let i = 0; i < N; i++) { const s = cc.setHex(i ? shirts[Math.floor(hash(i, 21) * 10)] : 0xff7a00).clone(), k = new THREE.Color(skins[Math.floor(hash(i, 22) * 5)]), t = new THREE.Color(pants[Math.floor(hash(i, 23) * 4)]); pp.body.setColorAt(i, s); pp.head.setColorAt(i, k); for (let j = 0; j < 2; j++) { pp.legs.setColorAt(i * 2 + j, t); pp.arms.setColorAt(i * 2 + j, s); } }
  const E = new THREE.Object3D(), Q = new THREE.Object3D(); E.add(Q);
  const part = (m, i, x, y, z, rx = 0, rz = 0) => { Q.position.set(x, y, z); Q.rotation.set(rx, 0, rz); E.updateMatrixWorld(true); m.setMatrixAt(i, Q.matrixWorld); };
  // walk: 0..1 leg swing amount, phase: step phase, arms: 0 down .. 1 up
  W3.person = (x, z, {y = 0, ry = 0, s = 1, walk = 0, phase = 0, arms = 0, lean = 0, id = null, fall = 0} = {}) => {
    const i = W3.pn++; if (i >= N) return; if (id != null) { ['body', 'head'].forEach((k) => {}); }
    const sw = Math.sin(phase) * walk; E.position.set(x, y + Math.abs(Math.sin(phase)) * .08 * walk, z); E.rotation.set(lean + fall * 1.5, ry, 0, 'YXZ'); E.scale.setScalar(s);
    part(pp.body, i, 0, .98, 0); part(pp.head, i, 0, 1.66, 0); part(pp.hair, i, 0, 1.68, -.02);
    for (const j of [0, 1]) { const d = j ? 1 : -1, a = sw * .75 * d; part(pp.eyes, i * 2 + j, .09 * d, 1.68, .235); part(pp.legs, i * 2 + j, .13 * d, .34, Math.sin(a) * -.25, a); const up = arms * 2.7; part(pp.arms, i * 2 + j, .34 * d, .98 + arms * .42, Math.sin(-a) * -.2, -a * (1 - arms) , d * (.18 + up * .09)); }
  };

  // --- weight (loan) ---------------------------------------------------------------------------------------------
  const loan = set('loan'); { const s = new THREE.Shape(); s.moveTo(-5.2, 0); s.lineTo(5.2, 0); s.lineTo(4, 7); s.lineTo(-4, 7); const g = new THREE.ExtrudeGeometry(s, {depth: 6, bevelEnabled: true, bevelSize: .35, bevelThickness: .35, bevelSegments: 4}); mesh(g, mat.iron, 0, 0, -3, loan); const r = mesh(new THREE.TorusGeometry(1.7, .5, 16, 40), mat.iron, 0, 8.4, 0, loan); r.scale.y = 1.1;
    const t = mesh(new THREE.PlaneGeometry(6.4, 3.6), M(0xffffff, {map: textTex('₹100 Cr', {bg: null, size: 130}), transparent: true, emissive: 0xffffff, emissiveIntensity: .1}), 0, 3.2, 3.42, loan); t.castShadow = false; }

  // --- factory cutaway -------------------------------------------------------------------------------------------
  const cut = set('cut'); box(17, .6, 9, mat.concrete, 0, .3, 0, cut); box(.5, 9, 8, mat.brick, -8, 5, 0, cut); box(.5, 9, 8, mat.brick, 8, 5, 0, cut); box(17, 9, .5, M(0x8c4a35, {bumpMap: bump}), 0, 5, -4, cut); box(17, .5, 8.4, mat.roof, 0, 9.6, 0, cut);
  W3.gears = []; const gear = (r, n, x, y, z, m) => { const s = new THREE.Shape(); const k = n * 4; for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2, q = i % 4 < 2 ? r : r * .82; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } const h = new THREE.Path(); h.absarc(0, 0, r * .28, 0, 7); s.holes.push(h); const g = mesh(new THREE.ExtrudeGeometry(s, {depth: .7, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2}), m, x, y, z, cut); W3.gears.push([g, 2 / r * (W3.gears.length % 2 ? -1 : 1)]); };
  gear(2.5, 16, -4.6, 5.5, -2.4, mat.gold); gear(1.7, 11, -.75, 4.1, -2.4, mat.gold); gear(2.1, 14, 2.5, 6.1, -2.4, mat.gold); gear(1.35, 9, 5.5, 4.5, -2.4, mat.gold);
  box(15, .35, 1.6, mat.dark, 0, 2, .6, cut); for (let i = 0; i < 5; i++) { cyl(.15, .15, 1.4, mat.steel, -6 + i * 3, 1.2, .6, cut); } W3.cutBox = [];
  for (let i = 0; i < 7; i++) W3.cutBox.push(box(1.1, 1.1, 1.1, mat.saffron, 0, 2.75, .6, cut));

  // --- exchange --------------------------------------------------------------------------------------------------
  const ex = set('exchange'); for (let i = 0; i < 4; i++) box(20 - i * 1.3, .45, 13 - i * 1.1, mat.stone, 0, .22 + i * .45, 0, ex, .05);
  box(13.4, 8, 7, M(0xe4d3b4, {map: concreteT}), 0, 5.8, -.9, ex); for (let i = 0; i < 6; i++) { const x = -6.2 + i * 2.48; cyl(.5, .6, 7, mat.stone, x, 5.4, 3.6, ex); box(1.5, .4, 1.5, mat.stone, x, 2, 3.6, ex); box(1.5, .45, 1.5, mat.stone, x, 9.1, 3.6, ex); }
  box(15.4, 1.6, 9.6, mat.stone, 0, 10.1, 0, ex); { const s = new THREE.Shape(); s.moveTo(-8, 0); s.lineTo(8, 0); s.lineTo(0, 3.2); mesh(new THREE.ExtrudeGeometry(s, {depth: 9, bevelEnabled: true, bevelSize: .2, bevelThickness: .2}), mat.stone, 0, 10.9, -4.5, ex); }
  const tick = mesh(new THREE.PlaneGeometry(14.6, 1.15), new THREE.MeshStandardMaterial({color: 0x000000, emissive: 0xffffff, emissiveIntensity: 1.1}), 0, 10.1, 4.85, ex); { const c = document.createElement('canvas'); c.width = 2048; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#060b16'; g.fillRect(0, 0, 2048, 128); g.font = '900 84px Arial'; g.textBaseline = 'middle'; ['▲ 1.2%', '▼ 0.4%', '▲ 2.1%', '▲ 0.3%', '▼ 1.7%', '▲ 0.8%'].forEach((t, i) => { g.fillStyle = t[0] === '▲' ? '#2bff9a' : '#ff5168'; g.fillText(t, 20 + i * 341, 68); }); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.x = .55; t.colorSpace = THREE.SRGBColorSpace; tick.material.emissiveMap = t; W3.ticker = t; }
  const bell = mesh(new THREE.SphereGeometry(1.25, 28, 20), mat.gold, 0, 12.2, 4.5, ex); bell.scale.z = .35; const rs = mesh(new THREE.PlaneGeometry(1.7, 1.7), M(0xffffff, {map: textTex('₹', {bg: null, fg: '#7a4300', w: 256, h: 256, size: 210}), transparent: true}), 0, 12.2, 4.98, ex); rs.castShadow = false;
  box(2.6, 4.6, .3, mat.navy, 0, 4, 2.7, ex);

  // --- order book ------------------------------------------------------------------------------------------------
  const ob = set('book'); box(22, .8, 9, mat.navy, 0, .4, 0, ob); box(.35, 15, .35, M(0x6fb8ff, {emissive: 0x4aa3ff, emissiveIntensity: 2}), 0, 8, -2.5, ob);
  const back = box(21, 16.5, .5, M(0x0f1f3d, {roughness: .5}), 0, 8.8, -3.4, ob); back.castShadow = false;
  W3.slabs = []; [[100, 99, 98, 97], [100, 101, 102, 103]].forEach((ps, side) => ps.forEach((p, r) => { const g = new THREE.Group(); ob.add(g); box(6, 2.3, 1.5, side ? mat.red : mat.green, 0, 0, 0, g, .22); const f = mesh(new THREE.PlaneGeometry(5, 2), M(0xffffff, {map: textTex('₹' + p, {bg: null, size: 170}), transparent: true, emissive: 0xffffff, emissiveIntensity: .25}), 0, 0, .77, g); f.castShadow = false; W3.slabs.push({g, side, r}); }));

  // --- the trust gap: two cliffs, cut open -----------------------------------------------------------------------
  const gap = set('gap'); gap.position.set(0, 0, 0); const strataT = tex(512, (g, n) => { const C = ['#b08a63', '#9c7652', '#c7a47a', '#8d6a4b', '#bb956c', '#a5805b', '#d0b088']; let y = 0, k = 0; while (y < n) { const h = 34 + hash(k, 9) * 46; g.fillStyle = C[k % 7]; g.beginPath(); g.moveTo(0, n); g.lineTo(0, y); for (let x = 0; x <= n; x += 16) g.lineTo(x, y + Math.sin(x / n * 6.283 * 2 + k) * 5 + Math.sin(x / n * 6.283 * 5 + k * 2) * 3); g.lineTo(n, n); g.fill(); y += h; k++; } for (let i = 0; i < 2600; i++) { g.fillStyle = hash(i, 5) > .5 ? 'rgba(70,45,25,.28)' : 'rgba(255,235,205,.2)'; g.beginPath(); g.arc(hash(i, 1) * n, hash(i, 2) * n, .6 + hash(i, 3) * 3.2, 0, 7); g.fill(); } }, 1); strataT.repeat.set(.07, .07);
  const strata = M(0xffffff, {map: strataT, bumpMap: bump, bumpScale: 2}), turf = M(0x6f9a41, {map: grassT});
  [-1, 1].forEach((d) => { const s = new THREE.Shape(); s.moveTo(d * 4.6, 0); for (let i = 0; i <= 14; i++) s.lineTo(d * (4.6 + (hash(i, d + 5) - .5) * .9 + i * .1), -i * 2); s.lineTo(d * 26, -28); s.lineTo(d * 26, 0); const g = new THREE.ExtrudeGeometry(s, {depth: 9, bevelEnabled: false}); mesh(g, strata, 0, 0, -6, gap); box(21.2, .5, 9.1, turf, d * 15.3, .05, -1.45, gap, .12); });
  const clr = set('clearing'); cyl(3.3, 3.9, 24, mat.concrete, 0, -12, -1.5, clr, 40); box(9.6, .7, 6.4, mat.concrete, 0, -.1, -1.5, clr); box(6, 6.4, 4.6, mat.steel, 0, 3.5, -1.8, clr, .35); box(6.5, .7, 5.1, mat.navy, 0, 7, -1.8, clr, .2); box(6.5, .6, 5.1, mat.navy, 0, .55, -1.8, clr, .2);
  const vd = new THREE.Group(); vd.position.set(0, 3.6, .6); clr.add(vd); const dd = cyl(1.9, 1.9, .5, mat.dark, 0, 0, 0, vd, 48); dd.rotation.x = Math.PI / 2; const dr = mesh(new THREE.TorusGeometry(1.9, .17, 12, 48), mat.gold, 0, 0, .25, vd); for (let i = 0; i < 3; i++) { const b = box(2.3, .2, .2, mat.gold, 0, 0, .42, vd); b.rotation.z = i * Math.PI / 3; } cyl(.35, .35, .5, mat.gold, 0, 0, .4, vd).rotation.x = Math.PI / 2; W3.vault = vd; dr.castShadow = false;

  // --- paper and locker ------------------------------------------------------------------------------------------
  const certT = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 360; const g = c.getContext('2d'); g.fillStyle = '#fbf0d2'; g.fillRect(0, 0, 512, 360); g.strokeStyle = '#9a6a1c'; g.lineWidth = 14; g.strokeRect(18, 18, 476, 324); g.lineWidth = 3; g.strokeRect(36, 36, 440, 288); g.fillStyle = '#7a4b0c'; g.font = '900 46px Georgia'; g.textAlign = 'center'; g.fillText('SHARE', 256, 104); g.fillRect(90, 140, 332, 7); g.fillRect(90, 172, 332, 7); g.fillRect(90, 204, 250, 7); g.fillStyle = '#c33'; g.beginPath(); g.arc(390, 262, 36, 0, 7); g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const pg = new THREE.PlaneGeometry(1.5, 1.05, 6, 1); { const p = pg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + .75) * 2.1) * .12); pg.computeVertexNormals(); }
  W3.papers = inst(pg, M(0xffffff, {map: certT, side: THREE.DoubleSide, roughness: .9}), 420); scene.add(W3.papers);
  const desk = set('desk'); box(9, .5, 4.6, M(0x7a4f2c, {roughness: .6}), 0, 2.6, 0, desk); [[-4, -1.8], [4, -1.8], [-4, 1.8], [4, 1.8]].forEach(([x, z]) => box(.45, 2.5, .45, M(0x5e3b20), x, 1.2, z, desk));
  const lock = set('locker'); box(13, 15, 4.5, mat.navy, 0, 7.6, -1.2, lock, .4); const inner = box(11.6, 13.6, .3, M(0x0a1426), 0, 7.6, 1, lock, .2); inner.castShadow = false; const gm = M(0x3fb2ff, {emissive: 0x2f9bff, emissiveIntensity: 1.7});
  for (let i = 0; i <= 4; i++) box(.16, 13.4, 1, gm, -5.7 + i * 2.85, 7.6, 1.5, lock, 0); for (let i = 0; i <= 5; i++) box(11.5, .16, 1, gm, 0, .95 + i * 2.66, 1.5, lock, 0);
  const gd = new THREE.Group(); lock.add(gd); const gdm = new THREE.MeshPhysicalMaterial({color: 0xbfe6ff, transparent: true, opacity: .25, roughness: .05, metalness: .2}); const pane = box(12.4, 14.2, .25, gdm, 0, 7.6, 2.5, gd, .1); pane.castShadow = false; const lb = box(2.2, 1.8, .5, mat.gold, 0, 7.2, 2.9, gd, .2); const sh = mesh(new THREE.TorusGeometry(.75, .18, 12, 30, Math.PI), mat.steel, 0, 8.1, 2.9, gd); W3.glassDoor = gd; lb.name = 'l'; sh.name = 's';

  // --- price bars + circuit breaker gate -------------------------------------------------------------------------
  W3.bars = inst(new RoundedBoxGeometry(1, 1, 1, 2, .05), M(0xffffff, {roughness: .4}), 14); scene.add(W3.bars);
  const gate = set('gate'); W3.gateDoor = new THREE.Group(); gate.add(W3.gateDoor); [-9.2, 9.2].forEach((x) => box(2.2, 22, 3, mat.concrete, x, 11, 0, gate, .15)); box(21, 2.4, 3.4, mat.navy, 0, 22.4, 0, gate, .2);
  for (let i = 0; i < 6; i++) { const t = tex(256, (g, n) => { g.fillStyle = '#ffb31a'; g.fillRect(0, 0, n, n); g.fillStyle = '#16181d'; for (let k = -2; k < 4; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 64, 0); g.lineTo(k * 128 + 64 - 256 + 128, n); g.lineTo(k * 128 - 128, n); g.fill(); } }); t.repeat.set(1, .12); box(16.4, i % 2 ? 2.9 : .9, 1.2, i % 2 ? mat.steel : M(0xffffff, {map: t, roughness: .5}), 0, [.5, 2.4, 4.3, 6.2, 8.1, 10][i], 0, W3.gateDoor, .06); }
  W3.lamps = [-5.5, 5.5].map((x) => { const l = mesh(new THREE.SphereGeometry(.8, 20, 16), new THREE.MeshStandardMaterial({color: 0xff2030, emissive: 0xff1020, emissiveIntensity: 3}), x, 22.4, 2.2, gate); return l; });

  // --- SEBI watchtower -------------------------------------------------------------------------------------------
  const tw = set('tower'); cyl(3.6, 4.4, 1.4, mat.stone, 0, .7, 0, tw, 40); cyl(1.7, 2.9, 17, mat.cream, 0, 9.6, 0, tw, 40); [5, 11].forEach((y) => cyl(lerp(2.9, 1.7, (y - 1) / 17) + .06, lerp(2.9, 1.7, (y - 3) / 17) + .06, 2, mat.navy, 0, y, 0, tw, 40)); cyl(3, 2.4, .8, mat.navy, 0, 18.4, 0, tw, 40); cyl(1.7, 1.7, 2.6, mat.glass, 0, 20, 0, tw, 24); cyl(.1, 2.3, 1.8, mat.saffron, 0, 22.2, 0, tw, 40);
  const core = mesh(new THREE.SphereGeometry(.9, 20, 16), new THREE.MeshStandardMaterial({color: 0xfff2c0, emissive: 0xffd980, emissiveIntensity: 4}), 0, 20, 0, tw); core.castShadow = false;
  const bm = new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: {a: {value: 1}}, vertexShader: 'varying float d; void main(){d=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float d; uniform float a; void main(){gl_FragColor=vec4(1.,.86,.5,pow(clamp(d,0.,1.),1.6)*.34*a);}'});
  W3.beams = [0, 1].map((k) => { const g = new THREE.ConeGeometry(7, 62, 40, 1, true); g.translate(0, -31, 0); g.rotateX(-Math.PI / 2); const b = new THREE.Mesh(g, bm); b.position.y = 20; b.rotation.y = k * Math.PI; const p = new THREE.Group(); p.add(b); tw.add(p); return p; }); W3.beamA = bm.uniforms.a;

  // --- city for the ending ---------------------------------------------------------------------------------------
  const bt = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) if (hash(x + y * 8, 77) > .35) { g.fillStyle = hash(x + y * 8, 78) > .3 ? '#ffd48a' : '#bfe3ff'; g.fillRect(x * 16 + 4, y * 16 + 4, 8, 9); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  W3.cityM = M(0x8796ad, {emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0, roughness: .5}); W3.city = inst(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), W3.cityM, 130); scene.add(W3.city);

  // dust / smoke / sparks
  const pMax = 500; W3.puffs = []; const puffG = new THREE.Group(); scene.add(puffG); for (let i = 0; i < 280; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: puffT, transparent: true, depthWrite: false, opacity: 0})); puffG.add(s); W3.puffs.push(s); } W3.pf = 0;
  W3.puff = (x, y, z, s, o, c = 0xe8dcc4) => { const p = W3.puffs[W3.pf++]; if (!p || o <= .01) return; p.visible = true; p.position.set(x, y, z); p.scale.setScalar(s); p.material.opacity = o; p.material.color.setHex(c); };
  // burst of dust from an impact at time t0 seconds ago
  W3.burst = (x, y, z, age, r = 8, n = 26, c = 0xe8dcc4, seed = 0) => { if (age < 0 || age > 1.8) return; for (let i = 0; i < n; i++) { const a = hash(i, seed) * 6.283, d = r * (1 - Math.exp(-age * 4)) * (.45 + hash(i, seed + 1) * .6); W3.puff(x + Math.cos(a) * d, y + .4 + hash(i, seed + 2) * 1.6 * age * 1.6, z + Math.sin(a) * d * .7, 1.5 + age * 4 * (.5 + hash(i, seed + 3)), .42 * (1 - age / 1.8) ** 1.5, c); } };
  // arrows: blue = normal force, red = danger
  const aS = new THREE.Shape(); [[0, .35], [-1, .35], [-1, -.35], [0, -.35], [0, -.85], [1.3, 0], [0, .85]].forEach(([x, y], i) => aS[i ? 'lineTo' : 'moveTo'](x, y)); const aG = new THREE.ExtrudeGeometry(aS, {depth: .35, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2});
  W3.arrows = []; for (let i = 0; i < 10; i++) { const a = mesh(aG, new THREE.MeshStandardMaterial({color: BLUE, emissive: BLUE, emissiveIntensity: .35, roughness: .5}), 0, -500, 0, scene); a.castShadow = false; W3.arrows.push(a); } W3.an = 0;
  W3.arrow = (x, y, z, rz, s, c) => { const a = W3.arrows[W3.an++]; if (!a || s <= 0) return; a.visible = true; a.position.set(x, y, z); a.rotation.set(0, 0, rz); a.scale.setScalar(s); a.material.color.setHex(c); a.material.emissive.setHex(c); };

  // --- lighting moods --------------------------------------------------------------------------------------------
  const moods = {
    day: {top: 0x2f78c4, mid: 0x8fc4ec, bot: 0xe6eef0, fog: 0xc3dae8, sun: 0xffecc8, si: 3.7, hs: 0xbfdcff, hi: .95, env: .35, cl: 0xffffff, co: .55, ex: 1.06, far: 340, glass: .12, sp: [-32, 52, 38]},
    storm: {top: 0x2a3344, mid: 0x59677a, bot: 0x8d8f92, fog: 0x6c7886, sun: 0xd9e2f0, si: 1.5, hs: 0x93a5bd, hi: .9, env: .25, cl: 0x59616e, co: .8, ex: .88, far: 210, glass: .8, sp: [-26, 52, 34]},
    dusk: {top: 0x1b2450, mid: 0x6f6596, bot: 0xffb071, fog: 0x8f8296, sun: 0xffb478, si: 2.7, hs: 0x8fa0d8, hi: .8, env: .25, cl: 0xffb391, co: .5, ex: .95, far: 300, glass: 1.8, sp: [-50, 24, 20]},
  };
  const a = new THREE.Color(), b = new THREE.Color(), mix = (x, y, k) => a.setHex(x).lerp(b.setHex(y), k);
  W3.mood = (from, to = from, k = 0, cx = 0, cz = 0, area = 30) => { const m = moods[from], n = moods[to], L = (q) => lerp(m[q], n[q], k);
    skyU.top.value.copy(mix(m.top, n.top, k)); skyU.mid.value.copy(mix(m.mid, n.mid, k)); skyU.bot.value.copy(mix(m.bot, n.bot, k)); scene.fog.color.copy(mix(m.fog, n.fog, k)); scene.fog.far = L('far'); sun.color.copy(mix(m.sun, n.sun, k)); sun.intensity = L('si'); hemi.color.copy(mix(m.hs, n.hs, k)); hemi.intensity = L('hi'); scene.environmentIntensity = L('env'); cloudM.color.copy(mix(m.cl, n.cl, k)); cloudM.opacity = L('co'); gl.toneMappingExposure = L('ex'); mat.glass.emissiveIntensity = L('glass');
    sun.target.position.set(cx, 0, cz); sun.position.set(cx + L0(m, n, k, 0), L0(m, n, k, 1), cz + L0(m, n, k, 2)); const sc = sun.shadow.camera; sc.left = sc.bottom = -area; sc.right = sc.top = area; sc.near = 5; sc.far = 190; sc.updateProjectionMatrix(); };
  const L0 = (m, n, k, i) => lerp(m.sp[i], n.sp[i], k);

  // --- post ------------------------------------------------------------------------------------------------------
  const rt = new THREE.WebGLRenderTarget(W, H, {samples: 4, type: THREE.HalfFloatType}); const comp = new EffectComposer(gl, rt); comp.addPass(new RenderPass(scene, cam));
  const ao = new GTAOPass(scene, cam, W, H); ao.updateGtaoMaterial({radius: 1.6, distanceExponent: 1.4, thickness: 2, scale: 1.25, samples: 12}); ao.blendIntensity = .85;
  // sprites, lines and see-through parts must not write into the AO depth
  const ov = ao.overrideVisibility.bind(ao); ao.overrideVisibility = () => { ov(); scene.traverse((o) => { if (o.isSprite || o.isLineSegments || (o.isMesh && o.material.transparent)) o.visible = false; }); };
  comp.addPass(ao); const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .28, .5, .95); comp.addPass(bloom); comp.addPass(new OutputPass());
  W3.render = () => comp.render();

  W3.insts = [W3.voxM, W3.cubes, W3.coins, W3.debris, W3.papers, W3.bars, W3.city]; W3.moods = moods; W3.M = M; W3.set = set; W3.wn = wn; W3.puffT = puffT;
  W3.begin = () => { W3.pn = 0; W3.pf = 0; W3.an = 0; Object.values(W3.sets).forEach((g) => { g.visible = false; g.position.set(0, 0, 0); g.scale.set(1, 1, 1); g.rotation.set(0, 0, 0); }); W3.puffs.forEach((p) => { p.visible = false; }); W3.arrows.forEach((x) => { x.visible = false; });
    for (const m of W3.insts) { m.visible = false; m.n = 0; } W3.cityM.emissiveIntensity = 0; ghostM.opacity = .16; lineM.opacity = .9; };
  W3.show = (...n) => n.forEach((k) => { W3.sets[k].visible = true; });
  // add one instance to a mesh this frame
  W3.add = (m, ...args) => { m.visible = true; if (m.n < m.count) m.put(m.n++, ...args); return m.n - 1; };
  W3.end = () => { for (const m of W3.insts) if (m.visible) { m.hideFrom(m.n); m.done(); }
    const k = W3.pn; Object.entries(pp).forEach(([q, m]) => { const c = ['legs', 'arms', 'eyes'].includes(q) ? 2 : 1; m.hideFrom(Math.min(N, k) * c); m.done(); m.visible = k > 0; }); };
  return W3;
};
