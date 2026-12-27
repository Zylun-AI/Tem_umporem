// SHORT: "Toda manhã o fusca dela aparecia lavado… e ninguém dirigia ele" — Roblox, 1080x1920.
// Rua = `street` + casa da Dona Judite (cópia do short de 26/12, nº 41): parede em x=15,42 (z=DZ), muro baixo em x=14,2 com portão (dobradiça z=DZ−0,8).
// Fusca desenhado aqui (`fusca()`): parado na pista em CAR (x=7,5), frente pra −z (ry=PI); {dirty 0..1, see (vidro transparente), z}.
// Gente dentro do fusca: `inCar(local x,z)` converte posição local (frente=+z, esquerda=+x) em posição no mundo.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  judite: { female: true, shirt: 0xb5838d, pants: 0x4a4e69, skin: 'tan', hair: 'bun', hairColor: 0xe6e6e6, glasses: true, sleeves: 'long', faces: { happy: 'friendly-smile' } },
  tiago: { shirt: 0xe76f51, pants: 0x264653, skin: 'brown', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short' },
  lauro: { shirt: 0x6a8caf, pants: 0x5a4a3a, skin: 'light', hair: 'short', hairColor: 0xdedede, beard: 0xdedede, hat: 'fedora', hatColor: 0x4a3a2a, sleeves: 'long', faces: { happy: 'joyful-smile' } },
  kid: { shirt: 0xe76f51, pants: 0x2a9d8f, skin: 'brown', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short' },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const quote = (c, txt, t0, t1, y = 300) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); c.ui(`<div class="abs" style="left:70px;right:70px;top:${y - 90}px;padding:26px 30px;border-radius:26px;background:#fffaf0;border:6px solid #2b2d42;color:#2b2d42;font-size:56px;font-weight:900;text-align:center;line-height:1.15;box-shadow:0 14px 34px rgba(0,0,0,.4);opacity:${k};transform:scale(${0.85 + 0.15 * k})">${txt}</div>`); };
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>`);
const night = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;background:radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,20,.45) 100%)"></div>`);

// ---------- RUA: casa da Dona Judite ----------
const DZ = 7, DX = 15.42, WX = 14.2;
const CAR = [7.1, 0, 5.2], CRY = PI, S = 1.35;
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(0.12, 3.3, 5.0, 0xf2d9a6, DX + 0.02, 1.65, DZ);
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ); box(0.12, 2.45, 1.25, 0x2f6b3a, DX - 0.06, 1.24, DZ); box(0.06, 0.08, 0.08, 0xf2c94c, DX - 0.14, 1.2, DZ - 0.45);
  const win = box(0.08, 0.9, 1.1, 0x9fd4ff, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75);
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);
  box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('41', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  // luz da varanda
  const lamp = box(0.16, 0.22, 0.16, 0xffe9a8, DX - 0.1, 2.75, DZ - 1.1, g, true);
  FAC = { g, gate, win, lamp }; return FAC;
}

// ---------- FUSCA ----------
let FU = null;
function fusca(c) {
  if (FU) return FU; const T = c.THREE; const g = new T.Group(); c.scene.add(g);
  const BASE = new T.Color(0x7fb2d8);
  const body = new T.MeshPhongMaterial({ color: BASE.clone(), shininess: 70, specular: 0x777777 });
  const glass = new T.MeshPhongMaterial({ color: 0x23384d, shininess: 120, specular: 0xffffff, transparent: true, opacity: 0.9 });
  const dark = new T.MeshLambertMaterial({ color: 0x151515 }), chrome = new T.MeshPhongMaterial({ color: 0xd9dde2, shininess: 100, specular: 0xffffff });
  const sph = (mat, sx, sy, sz, x, y, z, ts, tl) => { const m = new T.Mesh(new T.SphereGeometry(1, 28, 18, 0, PI * 2, ts || 0, tl || PI), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); g.add(m); return m; };
  const box = (mat, w, h, d, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); g.add(m); return m; };
  sph(body, 0.84, 0.46, 1.98, 0, 0.8, 0);          // corpo
  box(body, 1.5, 0.34, 3.3, 0, 0.55, 0);           // saia
  const cab = sph(glass, 0.72, 0.6, 1.1, 0, 1.08, -0.2);   // vidros
  const roof = sph(body, 0.745, 0.625, 1.13, 0, 1.08, -0.2, 0, 0.72);  // teto
  for (const sx of [-1, 1]) box(body, 0.06, 0.5, 0.08, sx * 0.62, 1.32, 0.35).rotation.x = 0.35;   // coluna do para-brisa
  for (const [x, z] of [[-0.78, 1.22], [0.78, 1.22], [-0.78, -1.3], [0.78, -1.3]]) { sph(body, 0.3, 0.34, 0.58, x, 0.58, z);
    const w = new T.Mesh(new T.CylinderGeometry(0.33, 0.33, 0.24, 20), dark); w.rotation.z = PI / 2; w.position.set(x * 1.04, 0.33, z); g.add(w);
    const h = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.26, 16), chrome); h.rotation.z = PI / 2; h.position.set(x * 1.04, 0.33, z); g.add(h); }
  for (const sx of [-1, 1]) { const m = new T.Mesh(new T.SphereGeometry(0.1, 14, 10), new T.MeshPhongMaterial({ color: 0xf4efd8, shininess: 90, emissive: 0x333322 })); m.position.set(sx * 0.62, 0.83, 1.66); g.add(m); }
  box(chrome, 1.78, 0.09, 0.12, 0, 0.42, 2.02); box(chrome, 1.78, 0.09, 0.12, 0, 0.42, -2.02);
  for (const sx of [-1, 1]) box(chrome, 0.04, 0.04, 0.3, sx * 0.86, 0.95, -0.05);   // maçanetas
  // placa
  { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#f2f2f2'; x.fillRect(0, 0, 256, 80); x.fillStyle = '#1d3f8a'; x.fillRect(0, 0, 256, 18); x.fillStyle = '#111'; x.font = '900 50px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('LAU 1974', 128, 70);
    for (const z of [2.09, -2.09]) { const p = new T.Mesh(new T.PlaneGeometry(0.55, 0.17), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); p.position.set(0, 0.6, z); if (z < 0) p.rotation.y = PI; g.add(p); } }
  // sujeira: folhas no teto e no capô
  const leaves = new T.Group(); g.add(leaves);
  for (let i = 0; i < 16; i++) { const m = new T.Mesh(new T.CircleGeometry(0.07 + (i % 3) * 0.02, 6), new T.MeshLambertMaterial({ color: [0x8a6a2a, 0x6b8a3a, 0xa0522d][i % 3], side: T.DoubleSide })); const a = i * 2.4;
    if (i < 9) m.position.set(Math.sin(a) * 0.4, 1.69 - Math.abs(Math.sin(a)) * 0.05, -0.2 + Math.cos(a) * 0.5); else m.position.set(Math.sin(a) * 0.5, 1.25, 1.0 + Math.cos(a) * 0.3); m.rotation.set(-PI / 2 + 0.2, 0, a); leaves.add(m); }
  // balde
  const bucket = new T.Group(); c.scene.add(bucket);
  { const b = new T.Mesh(new T.CylinderGeometry(0.22, 0.17, 0.36, 18, 1, true), new T.MeshLambertMaterial({ color: 0x2f6fb5, side: T.DoubleSide })); b.position.y = 0.18; bucket.add(b);
    const w = new T.Mesh(new T.CircleGeometry(0.2, 18), new T.MeshPhongMaterial({ color: 0xcfefff, shininess: 120 })); w.rotation.x = -PI / 2; w.position.y = 0.3; bucket.add(w);
    for (let i = 0; i < 5; i++) { const s = new T.Mesh(new T.SphereGeometry(0.05 + (i % 2) * 0.03, 10, 8), new T.MeshLambertMaterial({ color: 0xffffff })); s.position.set(Math.sin(i * 1.3) * 0.12, 0.33, Math.cos(i * 1.3) * 0.12); bucket.add(s); } }
  // espuma no carro
  const foam = new T.Group(); g.add(foam);
  for (let i = 0; i < 22; i++) { const s = new T.Mesh(new T.SphereGeometry(0.06 + (i % 3) * 0.03, 10, 8), new T.MeshLambertMaterial({ color: 0xffffff })); const a = i * 1.7; s.position.set(Math.sin(a) * 0.6, 1.0 + (i % 4) * 0.12, Math.cos(a) * 1.4); foam.add(s); }
  FU = { g, body, glass, BASE, leaves, bucket, foam, cab, roof }; return FU;
}
const setCar = (c, o = {}) => { const F = fusca(c); F.g.visible = true; F.g.position.set(o.x ?? CAR[0], 0, o.z ?? CAR[2]); F.g.rotation.y = o.ry ?? CRY; F.g.scale.setScalar(S);
  const d = clamp(o.dirty || 0); F.body.color.copy(F.BASE).lerp(new c.THREE.Color(0x8c8270), d * 0.75); F.body.shininess = d > 0.5 ? 5 : 70; F.body.specular.set(d > 0.5 ? 0x111111 : 0x777777);
  F.leaves.visible = d > 0.4; F.foam.visible = !!o.foam; F.glass.opacity = o.see ? 0.18 : 0.9; F.roof.visible = !o.see; F.glass.depthWrite = !o.see;
  F.bucket.visible = !!o.bucket; if (o.bucket) F.bucket.position.set(...o.bucket); return F; };
// local (frente=+z, esquerda=+x) → mundo
const inCar = (lx, ly, lz, o = {}) => { const ry = o.ry ?? CRY, x0 = o.x ?? CAR[0], z0 = o.z ?? CAR[2]; const cs = Math.cos(ry), sn = Math.sin(ry); lx *= S; lz *= S; ly *= S; return [x0 + lx * cs + lz * sn, ly, z0 - lx * sn + lz * cs]; };
const sparkle = (c, t0, t1) => { const pts = [[0.3, 1.75, 0.2], [-0.6, 1.1, 1.4], [0.75, 0.9, -1.2], [-0.2, 1.4, -1.6], [0.5, 1.2, 1.7]]; pts.forEach((p, i) => { const tt = t0 + i * 0.18; if (c.t > tt && c.t < t1) { const w = inCar(...p); const k = 0.5 + 0.5 * Math.sin((c.t - tt) * 9); c.ui(`<div class="abs" style="left:${c.proj(w).x - 30}px;top:${c.proj(w).y - 30}px;font-size:${44 + 26 * k}px;opacity:${0.5 + 0.5 * k}">✨</div>`); } }); };

const street = (c, o = {}) => { c.env('street', { tod: o.tod || 'day', cars: false }); const F = facade(c); F.gate.rotation.y = (o.gate || 0) * 0.85;
  const n = o.tod === 'night'; F.lamp.material.color.set(n ? 0xffe9a8 : 0xbbb59a); F.win.material.color.set(n ? 0xffd27a : 0x9fd4ff); };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t, tL = c.at('amanhecia'); street(c, { tod: 'dawn' }); setCar(c, { dirty: 0 }); hideAll(c, ['judite']);
  c.track('judite', [{ t: 0, p: [13.6, 0.12, 6.2], ry: -PI / 2 - 0.3, a: 'idle', e2: 'neutral', hold: 'cup' }, { t: tL, p: [13.6, 0.12, 6.2], ry: -PI / 2 - 0.3, a: 'idle', e2: 'surprised', hold: 'cup' }]);
  if (t < tL - 0.1) { c.cam([{ t: 0, p: [1.2, 3.4, -3.2], l: [7.6, 1.1, 5.0], f: 48 }, { t: tL, p: [1.8, 3.2, -2.4], l: [7.6, 1.1, 5.0], f: 46 }]); big(c, '🌅 TODA MANHÃ', 'gold', 0.1, c.dur); }
  else { c.frame('judite', { yaw: 0.35, d: 6.0, h: 1.6, f: 46, t0: tL, to: { d: 5.6 } }); big(c, '✨ LAVADINHO', 'blue', tL, c.dur); c.sfx('ding', tL, 0.4); }
  sparkle(c, 0.2, c.dur);
};

SHOTS.s02 = (c) => {
  const t = c.t, tP = c.at('que partiu');
  if (t < tP - 0.1) { street(c, { tod: 'day' }); setCar(c, { dirty: 0 }); hideAll(c, ['lauro']);
    c.track('lauro', [{ t: 0, p: [9.7, 0.12, 1.8], ry: -PI / 2 + 0.7, a: 'wave', e2: 'happy' }]);
    c.frame('lauro', { yaw: 0.5, d: 5.4, h: 1.6, f: 46, to: { d: 5.0 } }); big(c, '👴 SEU LAURO', 'gold', 0.1, c.dur); sepia(c); return; }
  street(c, { tod: 'dawn' }); setCar(c, { dirty: 0 }); hideAll(c, ['judite']);
  c.track('judite', [{ t: 0, p: [9.6, 0.12, 1.6], ry: -PI / 2 + 0.2, a: 'lookdown', e2: 'sad' }]);
  c.cam([{ t: tP, p: [5.0, 1.8, -0.6], l: [9.6, 1.5, 1.8], f: 46 }, { t: c.dur, p: [5.4, 1.8, -0.4], l: [9.6, 1.5, 1.8], f: 46 }]); big(c, '🕊️ FAZ 2 ANOS', 'white', tP, c.dur); c.sfx('wind', tP, 0.25);
};

SHOTS.s03 = (c) => {
  const t = c.t, tM = c.at('Mas alguém');
  if (t < tM - 0.1) { street(c, { tod: 'gray' }); setCar(c, { dirty: 0.9 }); hideAll(c, []);
    c.cam([{ t: 0, p: [11.6, 2.2, 0.6], l: [7.6, 1.0, 5.2], f: 46 }, { t: tM, p: [11.2, 2.1, 1.2], l: [7.6, 1.0, 5.2], f: 46 }]); big(c, '🔑 PARADO HÁ 2 ANOS', 'white', 0.1, c.dur, 300, 54); return; }
  street(c, { tod: 'dawn' }); setCar(c, { dirty: 0 }); hideAll(c, ['judite']);
  c.track('judite', [{ t: 0, p: [9.4, 0.12, 2.6], ry: -PI / 2 - 0.6, a: 'think', e2: 'surprised' }]);
  c.frame('judite', { yaw: 0.6, d: 5.8, h: 1.6, f: 46, t0: tM, to: { d: 5.4 } }); big(c, '🧽 MAS ALGUÉM LAVAVA', 'red', tM, c.dur, 300, 54); sparkle(c, tM, c.dur); c.sfx('whoosh', tM, 0.3);
};

SHOTS.s04 = (c) => {
  const t = c.t, tV = c.at('de vigia'); street(c, { tod: 'night' }); setCar(c, { dirty: 0.6 }); hideAll(c, ['judite']);
  c.track('judite', [{ t: 0, p: [14.75, 0.12, 6.6], ry: -PI / 2, a: 'idle', e2: 'neutral', hold: 'cup' }, { t: tV, p: [14.75, 0.12, 6.6], ry: -PI / 2, a: 'idle', e2: 'smirk', hold: 'cup' }]);
  c.torch([12.0, 3.0, 5.0], [14.7, 1.2, 6.6], 40);
  if (t < tV - 0.1) { c.cam([{ t: 0, p: [4.0, 3.0, 1.2], l: [12.0, 1.2, 6.6], f: 50 }, { t: tV, p: [4.6, 2.9, 1.8], l: [12.0, 1.2, 6.6], f: 50 }]); big(c, '🌙 UMA NOITE', 'blue', 0.1, c.dur); }
  else { c.frame('judite', { yaw: 0.3, d: 4.0, h: 1.5, f: 46, t0: tV, to: { d: 3.7 } }); big(c, '🕵️‍♀️ DE VIGIA', 'gold', tV, c.dur); c.sfx('crickets', tV, 0.3); }
  night(c);
};

SHOTS.s05 = (c) => {
  const t = c.t, tT = c.at('apareceu o Tiago'), tR = c.at('o rapaz');
  street(c, { tod: 'night' }); hideAll(c, ['tiago', 'judite']); c.torch([4.5, 4.0, 4.5], [8.6, 1.0, 5.0], 50);
  if (t < tR - 0.1) { setCar(c, { dirty: 0.6, bucket: [9.5, -5, 3.4] });
    const k = clamp((t - (tT - 0.6)) / 2.2); c.track('tiago', [{ t: 0, p: [lerp(-3, 5.2, k), 0.0, lerp(1.0, 1.4, k)], ry: PI / 2, a: k < 1 ? 'walk' : 'idle', e2: 'neutral', hold: 'cloth' }]);
    c.track('judite', [{ t: 0, p: [60, -20, 60] }]);
    if (t < tT - 0.1) { c.cam([{ t: 0, p: [1.6, 3.4, -3.0], l: [9.0, 1.0, 5.4], f: 50 }, { t: tT, p: [2.0, 3.3, -2.4], l: [9.0, 1.0, 5.4], f: 50 }]); big(c, '🕔 5 DA MANHÃ', 'gold', 0.1, c.dur); }
    else { c.cam([{ t: tT, p: [6.4, 1.9, -4.6], l: [1.5, 1.3, 1.2], f: 46 }, { t: tR, p: [6.8, 1.9, -4.4], l: [3.5, 1.3, 1.2], f: 46 }]); big(c, '😳 O TIAGO!', 'red', tT, c.dur); }
    night(c); return; }
  setCar(c, { dirty: 0.3, foam: true, bucket: [9.5, 0.12, 2.6] });
  c.track('tiago', [{ t: 0, p: [9.3, 0.12, 4.6], ry: -PI / 2, a: 'wipe', e2: 'happy', hold: 'cloth' }]);
  c.cam([{ t: tR, p: [4.6, 3.4, 4.0], l: [9.3, 1.7, 4.6], f: 44 }, { t: c.dur, p: [4.8, 3.35, 4.2], l: [9.3, 1.7, 4.6], f: 44 }]);
  big(c, '🏠 O RAPAZ DA FRENTE', 'blue', tR, c.dur, 300, 54); c.sfx('splash', tR + 0.2, 0.3); night(c);
};

SHOTS.s06 = (c) => {
  const t = c.t, tJ = c.at('junto com'); street(c, { tod: 'day' }); setCar(c, { dirty: 0, bucket: [9.5, 0.12, 2.6] }); hideAll(c, ['kid', 'lauro']);
  c.track('kid', [{ t: 0, p: [9.3, 0.12, 4.0], s: 0.6, ry: -PI / 2, a: 'wipe', e2: 'happy', hold: 'cloth' }, { t: tJ, p: [9.3, 0.12, 4.0], s: 0.6, ry: -PI / 2 + 0.5, a: 'cheer', e2: 'happy' }]);
  c.track('lauro', [{ t: 0, p: [9.4, 0.12, 6.6], ry: -PI / 2 - 0.3, a: 'wipe', e2: 'happy', hold: 'cloth' }, { t: tJ, p: [9.4, 0.12, 6.6], ry: -PI / 2 - 0.6, a: 'clap', e2: 'happy' }]);
  if (t < tJ - 0.1) { c.cam([{ t: 0, p: [4.6, 4.0, 0.8], l: [9.3, 1.0, 4.4], f: 46 }, { t: tJ, p: [4.8, 3.9, 1.1], l: [9.3, 1.0, 4.6], f: 46 }]); big(c, '15 ANOS ATRÁS', 'gold', 0.1, c.dur, 330, 64); }
  else { c.cam([{ t: tJ, p: [13.4, 2.3, 1.2], l: [9.4, 1.3, 5.2], f: 46 }, { t: c.dur, p: [13.2, 2.3, 1.5], l: [9.4, 1.3, 5.2], f: 46 }]); big(c, '🧽 JUNTO COM O SEU LAURO', 'green', tJ, c.dur, 330, 50); c.sfx('aww', tJ, 0.3); }
  sepia(c);
};

SHOTS.s07 = (c) => {
  const t = c.t, tS = c.at('se eu faltar'); street(c, { tod: 'day' }); setCar(c, { dirty: 0 }); hideAll(c, ['kid', 'lauro']);
  c.track('kid', [{ t: 0, p: [9.8, 0.12, 2.4], s: 0.6, ry: PI / 2 + 0.2, a: 'idle', e2: 'neutral' }, { t: tS, p: [9.8, 0.12, 2.4], s: 0.6, ry: PI / 2 + 0.2, a: 'idle', e2: 'surprised' }]);
  c.track('lauro', [{ t: 0, p: [11.0, 0.12, 2.5], ry: -PI / 2 + 0.1, a: 'kneel', e2: 'happy' }, { t: tS, p: [11.0, 0.12, 2.5], ry: -PI / 2 + 0.1, a: 'talk', e2: 'sad' }]);
  c.cam([{ t: 0, p: [10.4, 1.35, -2.6], l: [10.4, 1.25, 2.4], f: 46 }, { t: c.dur, p: [10.4, 1.35, -2.2], l: [10.4, 1.25, 2.4], f: 46 }]);
  if (t < tS - 0.05) big(c, '👴 O SEU LAURO PEDIU', 'gold', 0.1, c.dur, 330, 52);
  quote(c, '“Se eu faltar, cuida do fusca pra mim.”', tS, c.dur, 260); sepia(c);
};

SHOTS.s08 = (c) => {
  const t = c.t, tC = c.at('com a chave'); street(c, { tod: 'dawn', gate: clamp(t / 0.8) }); setCar(c, { dirty: 0, foam: true, bucket: [9.5, 0.12, 2.6] }); hideAll(c, ['tiago', 'judite']);
  c.track('judite', [{ t: 0, p: [14.0, 0.12, 6.8], ry: -PI / 2, a: 'walk', e2: 'neutral', hold: 'key' }, { t: tC, p: [10.4, 0.12, 5.8], ry: PI + 0.3, a: 'idle', e2: 'happy', hold: 'key' }]);
  c.track('tiago', [{ t: 0, p: [9.3, 0.12, 4.4], ry: -PI / 2, a: 'wipe', e2: 'happy', hold: 'cloth' }, { t: 0.9, p: [9.3, 0.12, 4.4], ry: 0.5, a: 'idle', e2: 'scared', hold: 'cloth' }]);
  if (t < tC - 0.1) { c.cam([{ t: 0, p: [6.0, 2.6, 0.0], l: [11.4, 1.2, 5.6], f: 48 }, { t: tC, p: [6.2, 2.5, 0.6], l: [10.6, 1.2, 5.2], f: 48 }]); big(c, '🚪 FLAGRA!', 'red', 0.9, c.dur); c.sfx('door', 0.1, 0.4); }
  else { c.frame('judite', { yaw: -0.6, d: 4.6, h: 1.5, f: 46, t0: tC, to: { d: 4.3 } }); big(c, '🔑 A CHAVE DO FUSCA', 'gold', tC, c.dur, 300, 54); c.sfx('click', tC, 0.4); }
};

SHOTS.s09 = (c) => {
  const t = c.t, tM = c.at('me leva'), m = tM - 0.1;
  if (t < m) { street(c, { tod: 'dawn', gate: 1 }); setCar(c, { dirty: 0 }); hideAll(c, ['tiago', 'judite']);
    c.track('judite', [{ t: 0, p: [10.5, 0.12, 4.7], ry: -PI / 2 - 0.5, a: 'talk', e2: 'happy', hold: 'key' }]);
    c.track('tiago', [{ t: 0, p: [9.4, 0.12, 3.5], ry: PI / 2 - 0.3, a: 'idle', e2: 'surprised' }]);
    c.cam([{ t: 0, p: [12.4, 1.75, 0.4], l: [9.4, 1.4, 4.4], f: 46 }, { t: m, p: [12.2, 1.75, 0.8], l: [9.4, 1.4, 4.4], f: 46 }]); big(c, '🔑 “ENTÃO CUIDA DIREITO”', 'gold', 0.1, c.dur, 300, 52); return; }
  const z = CAR[2] - Math.max(0, t - m - 0.4) * 2.2 * Math.min(1, (t - m) / 1.5); street(c, { tod: 'dawn', gate: 1 }); setCar(c, { dirty: 0, see: true, z }); hideAll(c, ['tiago', 'judite']);
  c.track('tiago', [{ t: 0, p: inCar(0.36, 0.5, -0.3, { z }), s: 0.68, ry: CRY, a: 'drive', e2: 'happy' }]);
  c.track('judite', [{ t: 0, p: inCar(-0.36, 0.5, -0.3, { z }), s: 0.68, ry: CRY, a: t > tM + 1 ? 'wave' : 'sit', e2: 'happy' }]);
  c.cam([{ t: m, p: [CAR[0] - 2.6, 3.4, z - 5.4], l: [CAR[0], 1.7, z], f: 44 }, { t: c.dur, p: [CAR[0] - 3.0, 3.5, z - 5.6], l: [CAR[0], 1.7, z], f: 44 }]);
  big(c, '🌊 BORA VER O MAR', 'green', tM, c.dur); c.sfx('engine', m + 0.1, 0.35); c.sfx('aww', tM + 0.6, 0.3);
};
