// SHORT: "Todo Natal o vô colocava um prato a mais na mesa" — Roblox, 1080x1920.
// Sala de jantar desenhada aqui, dentro do env `house` {night}, em x=GX(40): sala x GX±5,1, parede do fundo z=−3,3; porta na parede da direita (x=GX+5,1, z 0,6..1,9)
// com calçada e fundo de rua lá fora; mesa da ceia em (GX,0,0) (tampo y=0,95, 3,4 x 1,3); cadeiras em SEAT; árvore de Natal no canto (GX−3,9, −2,3).
// Flashback (1974) = mesma sala em sépia + `street` à noite.
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  vo: { shirt: 0xb3261e, pants: 0x3a3a48, skin: 'tan', hair: 'short', hairColor: 0xe8e8e8, beard: 0xeeeeee, glasses: true, sleeves: 'long', faces: { happy: 'joyful-smile' } },
  vov: { female: true, shirt: 0x2f8a5a, pants: 0x3a3a52, skin: 'tan', hair: 'bun', hairColor: 0xd8d8dc, sleeves: 'long', glasses: true },
  mae: { female: true, shirt: 0xe0a030, pants: 0x2b2d42, skin: 'tan', hair: 'long', hairColor: 0x3a2010, sleeves: 'short' },
  davi: { shirt: 0x3a86ff, pants: 0x2b2d42, skin: 'tan', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short', scale: 0.72 },
  moto: { shirt: 0xd62828, vest: 0xd62828, pants: 0x222233, skin: 'brown', hair: 'short', hairColor: 0x1a1008, hat: 'cap', hatColor: 0xd62828, sleeves: 'long', logo: 'ENTREGA' },
  voK: { shirt: 0xd9c49a, pants: 0x5a4a3a, skin: 'tan', hair: 'short', hairColor: 0x1a1008, sleeves: 'long' },
  vovK: { female: true, shirt: 0xf0e0b0, pants: 0x6a4a8a, skin: 'tan', hair: 'long', hairColor: 0x2a1408, sleeves: 'short' },
  pai74: { shirt: 0x8a6a4a, pants: 0x3a3028, skin: 'tan', hair: 'short', hairColor: 0x2a2a2a, beard: 0x2a2a2a, sleeves: 'long' },
};
const GX = 40, SY = 0.36;
const SEAT = { L: [GX - 2.25, 0, 0, PI / 2], B1: [GX - 1.1, 0, -1.0, 0], B2: [GX, 0, -1.0, 0], B3: [GX + 1.1, 0, -1.0, 0], R: [GX + 2.25, 0, 0, -PI / 2] };
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 190, fs = 64) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:0;right:0;top:150px;text-align:center;font-size:62px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const sit = (c, n, s, o = {}) => { const S = SEAT[s]; c.track(n, [{ t: 0, p: [S[0], o.y ?? SY, S[2]], ry: S[3] + (o.dr || 0), a: o.a || 'sit', e2: o.e2 || 'happy', ...(o.x || {}) }, ...(o.keys || []).map(k => ({ p: [S[0], o.y ?? SY, S[2]], ry: S[3] + (k.dr ?? o.dr ?? 0), a: k.a || o.a || 'sit', e2: k.e2 || o.e2 || 'happy', ...k }))]); };
const KIDY = 0.42;

let ST = null;
function build(c) { if (ST) return ST; const T = c.THREE, g = new T.Group(); c.ENV.house.g.add(g);
  const mat = (col, b) => (col && col.isMaterial) ? col : b ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, b, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, b)); m.position.set(x, y, z); gg.add(m); return m; };
  const cyl = (a, b, h, col, x, y, z, gg = g, n = 18) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, n), mat(col)); m.position.set(x, y, z); gg.add(m); return m; };
  const canv = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  // piso
  { const tx = canv(256, 256, x => { x.fillStyle = '#a8703e'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#7e4f28'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); const xx = (i * 97) % 256; x.beginPath(); x.moveTo(xx, i * 32); x.lineTo(xx, i * 32 + 32); x.stroke(); } }); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(4, 5);
    const f = new T.Mesh(new T.PlaneGeometry(10.4, 13), new T.MeshLambertMaterial({ map: tx })); f.rotation.x = -PI / 2; f.position.set(GX, 0.01, 3.2); g.add(f); }
  const W = 0xf0dcc0; box(10.4, 3.6, 0.2, W, GX, 1.8, -3.3); box(0.2, 3.6, 13, W, GX - 5.1, 1.8, 3.2); box(10.4, 0.1, 13, 0xfff6e8, GX, 3.65, 3.2); box(10.2, 0.16, 0.06, 0xffffff, GX, 0.08, -3.17);
  // parede da direita com vão de porta (z 0,6..1,9, altura 2,6)
  box(0.2, 3.6, 3.9, W, GX + 5.1, 1.8, -1.35); box(0.2, 3.6, 7.8, W, GX + 5.1, 1.8, 5.8); box(0.2, 1.0, 1.3, W, GX + 5.1, 3.1, 1.25);
  for (const z of [0.56, 1.94]) box(0.26, 2.66, 0.08, 0xffffff, GX + 5.1, 1.33, z); box(0.26, 0.08, 1.46, 0xffffff, GX + 5.1, 2.64, 1.25);
  const door = new T.Group(); door.position.set(GX + 5.1, 0, 0.6); g.add(door); box(0.08, 2.58, 1.3, 0x7a4a26, 0, 1.29, 0.65, 0, door); { const k = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat(0xf2c94c)); k.position.set(-0.08, 1.2, 1.15); door.add(k); }
  { const wr = new T.Mesh(new T.TorusGeometry(0.28, 0.08, 8, 20), mat(0x1f7a3a)); wr.position.set(-0.07, 1.85, 0.65); wr.rotation.y = PI / 2; door.add(wr); const bw = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), mat(0xd62828)); bw.position.set(-0.12, 1.6, 0.65); door.add(bw); }
  // lá fora: calçada + fundo da rua à noite
  { const s = new T.Mesh(new T.PlaneGeometry(9, 16), mat(0x4a4e58)); s.rotation.x = -PI / 2; s.position.set(GX + 9.6, 0.005, 1.5); g.add(s);
    const tx = canv(1024, 512, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#08102a'); q.addColorStop(1, '#1c2a55'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) x.fillRect((i * 151) % w, (i * 83) % 230, 3, 3);
      for (let i = 0; i < 7; i++) { const bw = 130, bh = 150 + (i * 37) % 90, bx = i * 150 - 20; x.fillStyle = ['#2a2f48', '#33304a', '#262c44'][i % 3]; x.fillRect(bx, h - bh, bw, bh); x.fillStyle = '#ffcf6a'; for (let a = 0; a < 2; a++) if ((i + a) % 3) x.fillRect(bx + 22 + a * 55, h - bh + 40, 32, 36); x.fillStyle = ['#ff3b30', '#ffd23f', '#3ddc6a', '#4ab8ff'][i % 4]; for (let k = 0; k < 9; k++) x.fillRect(bx + k * 15, h - bh - 4, 6, 6); } });
    const b = new T.Mesh(new T.PlaneGeometry(26, 12), new T.MeshBasicMaterial({ map: tx })); b.position.set(GX + 14, 5.0, 1.5); b.rotation.y = -PI / 2; g.add(b);
    cyl(0.06, 0.08, 3.6, 0x333333, GX + 8.5, 1.8, -1.8); const lp = new T.Mesh(new T.SphereGeometry(0.22, 12, 10), mat(0xffe9a8, 1)); lp.position.set(GX + 8.5, 3.7, -1.8); g.add(lp);
    const L = new T.PointLight(0xffd9a0, 10, 12, 1.2); L.position.set(GX + 8.0, 3.3, -0.5); g.add(L); const L3 = new T.PointLight(0xffe0b0, 8, 6, 1.2); L3.position.set(GX + 6.0, 2.8, 2.6); g.add(L3); }
  // janela do fundo com noite e estrela
  { const tx = canv(512, 320, (x, w, h) => { x.fillStyle = '#0d1838'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 40; i++) x.fillRect((i * 137) % w, (i * 71) % h, 3, 3); x.fillStyle = '#ffe680'; x.font = '900 90px Inter'; x.textAlign = 'center'; x.fillText('★', 380, 110); });
    const m = new T.Mesh(new T.PlaneGeometry(2.4, 1.5), new T.MeshBasicMaterial({ map: tx })); m.position.set(GX + 1.6, 2.0, -3.19); g.add(m); box(2.6, 0.1, 0.12, 0xffffff, GX + 1.6, 2.78, -3.15); box(2.6, 0.1, 0.12, 0xffffff, GX + 1.6, 1.22, -3.15); box(0.08, 1.5, 0.12, 0xffffff, GX + 1.6, 2.0, -3.15); }
  // faixa FELIZ NATAL + varal de luzinhas
  { const tx = canv(1024, 160, (x, w, h) => { x.fillStyle = '#b3261e'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 104px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('★ FELIZ NATAL ★', w / 2, h / 2 + 6); });
    const m = new T.Mesh(new T.PlaneGeometry(3.2, 0.5), new T.MeshBasicMaterial({ map: tx })); m.position.set(GX - 1.6, 2.75, -3.18); g.add(m); }
  const bulbs = []; for (let i = 0; i < 26; i++) { const m = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), mat([0xff3b30, 0xffd23f, 0x3ddc6a, 0x4ab8ff][i % 4], 1)); m.position.set(GX - 4.9 + i * 0.39, 3.42 - 0.13 * Math.abs(Math.sin(i * PI / 6)), -3.12); g.add(m); bulbs.push(m); }
  // árvore de Natal + presentes
  const tr = new T.Group(); tr.position.set(GX - 3.9, 0, -2.3); g.add(tr); cyl(0.12, 0.14, 0.4, 0x6b4423, 0, 0.2, 0, tr); for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.ConeGeometry(0.95 - i * 0.2, 0.95, 14), mat([0x1f8a44, 0x27994e][i % 2])); m.position.y = 0.8 + i * 0.5; tr.add(m); }
  { const s = new T.Mesh(new T.OctahedronGeometry(0.16), mat(0xffd23f, 1)); s.position.y = 2.75; tr.add(s); }
  const orbs = []; for (let i = 0; i < 26; i++) { const k = i / 26, a = i * 2.4, r = 0.88 * (1 - k) + 0.1; const m = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat([0xff3b30, 0xffd23f, 0x4ab8ff, 0xff6ab0][i % 4], 1)); m.position.set(Math.cos(a) * r, 0.5 + k * 2.0, Math.sin(a) * r); tr.add(m); orbs.push(m); }
  [[0.6, 0.5, 0xe0263a], [-0.5, 0.6, 0x2aa0e0], [0.1, 0.8, 0xffd23f]].forEach(([x, z, cc], i) => { const s = 0.36 + i * 0.05; box(s, s * 0.8, s, cc, GX - 3.9 + x, s * 0.4, -2.3 + z); box(s * 1.02, s * 0.82, 0.07, 0xffffff, GX - 3.9 + x, s * 0.4, -2.3 + z); });
  // mesa da ceia
  box(3.4, 0.07, 1.3, 0x7a4a26, GX, 0.92, 0); box(3.5, 0.02, 1.4, 0xf6f0e6, GX, 0.965, 0); box(3.5, 0.03, 0.36, 0xb3261e, GX, 0.975, 0);
  for (const a of [-1.55, 1.55]) for (const b of [-0.55, 0.55]) box(0.08, 0.9, 0.08, 0x6b4423, GX + a, 0.45, b);
  // cadeiras
  for (const [k, S] of Object.entries(SEAT)) { const q = new T.Group(); q.position.set(S[0], 0, S[2]); q.rotation.y = S[3]; g.add(q); box(0.62, 0.07, 0.6, 0x6b4423, 0, 0.5, 0, 0, q); box(0.62, 0.75, 0.07, 0x6b4423, 0, 0.9, -0.29, 0, q); for (const sx of [-0.26, 0.26]) for (const sz of [-0.26, 0.26]) box(0.05, 0.5, 0.05, 0x5a3a1c, sx, 0.25, sz, 0, q); }
  // pratos, copos (em frente de cada cadeira)
  const plates = {}; for (const [k, S] of Object.entries(SEAT)) { const q = new T.Group(); const dx = Math.sin(S[3]) * 0.62, dz = Math.cos(S[3]) * 0.62; q.position.set(S[0] + dx, 0.99, S[2] + dz); g.add(q); cyl(0.2, 0.17, 0.025, 0xffffff, 0, 0, 0, q, 22); cyl(0.13, 0.13, 0.03, 0xf2f2f2, 0, 0.005, 0, q, 22);
    const gl = cyl(0.045, 0.035, 0.14, 0xcfe8ff, 0.22, 0.07, 0.12, q, 10); gl.material.transparent = true; gl.material.opacity = 0.7; box(0.02, 0.005, 0.2, 0xcccccc, -0.25, 0.005, 0, 0, q); plates[k] = q; }
  const food = {}; for (const k of Object.keys(SEAT)) { const q = new T.Group(); plates[k].add(q); const m = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), mat(0xd9a05a)); m.position.set(-0.05, 0.04, 0); m.scale.y = 0.6; q.add(m); const r = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat(0xfff8e8)); r.position.set(0.06, 0.035, 0.03); r.scale.y = 0.5; q.add(r); food[k] = q; }
  // chester, farofa, salada, velas
  { const ch = new T.Group(); ch.position.set(GX, 1.0, 0); g.add(ch); cyl(0.32, 0.26, 0.04, 0xe0e0e0, 0, 0, 0, ch, 22); const b = new T.Mesh(new T.SphereGeometry(0.2, 14, 10), mat(0xb8682a)); b.scale.set(1.3, 0.75, 1); b.position.y = 0.13; ch.add(b); for (const s of [-1, 1]) { const l = cyl(0.04, 0.06, 0.18, 0xa85a20, 0.27, 0.15, s * 0.09, ch, 8); l.rotation.z = -1.1; const t = new T.Mesh(new T.SphereGeometry(0.035, 8, 6), mat(0xffffff)); t.position.set(0.36, 0.2, s * 0.09); ch.add(t); }
    for (const [x, cc] of [[-0.75, 0xe8c070], [0.75, 0x5aa64a]]) { cyl(0.16, 0.11, 0.1, 0xffffff, GX + x, 1.03, 0.05); cyl(0.14, 0.14, 0.03, cc, GX + x, 1.08, 0.05); }
    for (const x of [-0.42, 0.42]) { cyl(0.025, 0.025, 0.22, 0xfff2dc, GX + x, 1.1, -0.18); const f = new T.Mesh(new T.SphereGeometry(0.03, 8, 6), mat(0xffb030, 1)); f.position.set(GX + x, 1.24, -0.18); f.scale.y = 1.6; g.add(f); } }
  // prato que a filha da casa serve (flashback)
  const dish = new T.Group(); g.add(dish); cyl(0.2, 0.17, 0.025, 0xffffff, 0, 0, 0, dish, 22); { const m = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), mat(0xd9a05a)); m.scale.y = 0.6; m.position.y = 0.04; dish.add(m); }
  const L1 = new T.PointLight(0xffe2b0, 16, 18, 1.0); L1.position.set(GX, 3.0, 1.2); g.add(L1); const L2 = new T.PointLight(0xffd090, 6, 10, 1.2); L2.position.set(GX - 3.6, 2.2, -1.0); g.add(L2);
  // lustre
  cyl(0.02, 0.02, 0.6, 0x333333, GX, 3.35, 0); cyl(0.12, 0.4, 0.3, 0xfff2c0, GX, 2.95, 0).material = mat(0xfff2c0, 1);
  ST = { g, door, bulbs, orbs, plates, food, dish }; return ST; }

const set = (c, o = {}) => { c.env('house', { night: true }); const S = build(c); S.door.rotation.y = -(o.door || 0) * 1.45;
  const blink = (m, i) => m.visible = Math.sin(c.t * 4 + i * 1.7) > -0.5; S.bulbs.forEach(blink); S.orbs.forEach(blink);
  for (const k of Object.keys(S.food)) S.food[k].visible = o.food !== false && (k !== 'R' || !!o.foodR);
  S.dish.visible = !!o.dish; if (o.dish) S.dish.position.set(...o.dish); return S; };
const fwd = (p, ry, d, y) => [p[0] + Math.sin(ry) * d, y, p[2] + Math.cos(ry) * d];
const family = (c, o = {}) => { sit(c, 'vo', 'L', { e2: o.vo || 'happy', a: o.voA, dr: o.voDr || 0, keys: o.voK }); sit(c, 'vov', 'B1', { e2: o.vov || 'happy', dr: o.dr || 0, a: o.a, keys: o.keysAll });
  sit(c, 'mae', 'B2', { e2: o.mae || 'happy', dr: o.dr || 0, a: o.a, keys: o.keysAll }); sit(c, 'davi', 'B3', { y: KIDY, e2: o.davi || 'happy', dr: o.dr || 0, a: o.da || o.a, keys: o.keysAll }); };
const wide = (c, d = 0) => c.cam([{ t: 0, p: [GX, 2.6, 9.6 - d], l: [GX, 1.0, -0.4], f: 54 }, { t: c.dur, p: [GX, 2.5, 9.0 - d], l: [GX, 1.0, -0.4], f: 54 }]);

SHOTS.s01 = (c) => { const t = c.t, a = c.at('um prato'); hideAll(c, ['vo', 'vov', 'mae', 'davi']); set(c, {}); family(c);
  if (t < a - 0.05) { wide(c); big(c, '🎄 CEIA DE NATAL', 'red', 0.1, c.dur); c.sfx('twinkle', 0.1, 0.4); }
  else { c.cam([{ t: a, p: [GX + 3.5, 1.75, 2.3], l: [GX + 2.0, 0.9, 0.0], f: 46 }, { t: c.dur, p: [GX + 3.3, 1.7, 2.0], l: [GX + 2.0, 0.9, 0.0], f: 46 }]); big(c, '🍽️ UM PRATO A MAIS', 'gold', a, c.dur); c.sfx('ding', a, 0.4); } };

SHOTS.s02 = (c) => { const t = c.t, a = c.at('pra quem'); hideAll(c, ['vo', 'vov', 'mae', 'davi']); set(c, {});
  if (t < a - 0.05) { family(c, { dr: 0 }); c.cam([{ t: 0, p: [GX + 3.0, 2.1, 2.6], l: [GX + 2.0, 0.8, 0.0], f: 48 }, { t: c.dur, p: [GX + 2.9, 2.0, 2.3], l: [GX + 2.0, 0.8, 0.0], f: 48 }]); big(c, 'CADEIRA VAZIA', 'white', 0.1, c.dur); c.sfx('tick', 0.2, 0.3); return; }
  family(c, { dr: 0.4, mae: 'surprised', davi: 'surprised' }); c.cam([{ t: 0, p: [GX + 0.55, 1.5, 1.9], l: [GX + 0.4, 1.25, -1.0], f: 48 }, { t: c.dur, p: [GX + 0.55, 1.5, 1.6], l: [GX + 0.4, 1.25, -1.0], f: 48 }]); big(c, '🤔 PRA QUEM É?', 'blue', a, c.dur); };

SHOTS.s03 = (c) => { const t = c.t, a = c.at('pra quem'), b = c.at('Mas ninguém'); hideAll(c, ['vo', 'vov', 'mae', 'davi']);
  if (t < b - 0.05) { set(c, {}); family(c, { vo: 'smirk', voA: t < a ? 'sit' : 'sit', dr: -0.5 }); c.cam([{ t: 0, p: [GX - 0.35, 1.7, 1.35], l: [GX - 2.2, 1.2, 0.0], f: 46 }, { t: b, p: [GX - 0.5, 1.68, 1.2], l: [GX - 2.2, 1.25, 0.0], f: 46 }]); if (t > a) big(c, '🚪 "PRA QUEM BATER NA PORTA"', 'gold', a, c.dur, 190, 46); return; }
  set(c, {}); family(c, { dr: 0 }); c.cam([{ t: 0, p: [GX + 1.5, 1.6, 2.6], l: [GX + 5.1, 1.3, 1.25], f: 46 }, { t: c.dur, p: [GX + 1.8, 1.6, 2.5], l: [GX + 5.1, 1.3, 1.25], f: 46 }]); big(c, '…NINGUÉM BATIA', 'white', b, c.dur); c.sfx('crickets', b, 0.4); };

SHOTS.s04 = (c) => { const t = c.t, a = c.at('vô, por'); hideAll(c, ['vo', 'vov', 'mae', 'davi']); set(c, {});
  if (t < a - 0.05) { family(c, { davi: 'deadpan', dr: 0 }); c.cam([{ t: 0, p: [GX + 1.1, 1.45, 1.5], l: [GX + 1.1, 1.0, -1.0], f: 46 }, { t: a, p: [GX + 1.1, 1.4, 1.2], l: [GX + 1.1, 1.0, -1.0], f: 46 }]); big(c, 'DAVI, 9 ANOS', 'blue', 0.1, c.dur); return; }
  family(c, { davi: 'worried', da: 'sit', vo: 'surprised', dr: -0.7, keysAll: [{ t: a + 0.9, e2: 'worried' }] }); c.cam([{ t: a, p: [GX + 2.5, 1.6, 2.1], l: [GX + 1.0, 1.0, -1.0], f: 46 }, { t: c.dur, p: [GX + 2.4, 1.55, 1.85], l: [GX + 1.0, 1.0, -1.0], f: 46 }]); big(c, '“VÔ, POR QUÊ?”', 'white', a, c.dur); c.sfx('pop', a, 0.4); };

SHOTS.s05 = (c) => { const t = c.t, a = c.at('dezenove'), b = c.at('sozinho'); hideAll(c, ['voK']); c.env('street', { tod: 'dusk' });
  c.track('voK', [{ t: 0, p: [-3, 0, 4.2], ry: PI / 2, a: 'walk', e2: 'sad', hold: 'suitcase' }, { t: b, p: [0.6, 0, 4.2], ry: PI / 2 + 0.3, a: 'idle', e2: 'sad', hold: 'suitcase' }, { t: c.dur, p: [0.6, 0, 4.2], ry: PI / 2 + 0.5, a: 'idle', e2: 'cry', hold: 'suitcase' }]);
  c.frame('voK', { yaw: 0.35, d: 3.2, h: 1.55, f: 46, to: { d: 2.6 } }); sepia(c, 'NATAL DE 1974'); if (t > a) big(c, '19 ANOS', 'gold', a, b, 330, 70); if (t > b) big(c, 'SOZINHO E SEM DINHEIRO', 'red', b, c.dur, 330, 52); c.sfx('wind', 0.1, 0.3); };

SHOTS.s06 = (c) => { const t = c.t, a = c.at('A família'), b = c.at('e tinha'); hideAll(c, ['voK', 'pai74', 'vovK']);
  if (t < a - 0.05) { set(c, {}); c.track('voK', [{ t: 0, p: [GX + 6.0, 0, 1.25], ry: -PI / 2 + 0.3, a: 'idle', e2: 'sad', hold: 'suitcase' }, { t: 0.5, p: [GX + 6.0, 0, 1.25], ry: -PI / 2, a: 'point', e2: 'worried', hold: 'suitcase' }]);
    c.cam([{ t: 0, p: [GX + 7.0, 1.7, 4.3], l: [GX + 5.6, 1.4, 1.2], f: 46 }, { t: c.dur, p: [GX + 6.9, 1.7, 4.0], l: [GX + 5.6, 1.4, 1.2], f: 46 }]); c.sfx('knock', 0.6, 0.7); sepia(c, 'TOC, TOC, TOC'); return; }
  if (t < b - 0.05) { set(c, { door: prog(t, a, a + 0.6) }); c.track('voK', [{ t: 0, p: [GX + 6.0, 0, 1.25], ry: -PI / 2, a: 'idle', e2: 'surprised', hold: 'suitcase' }]); c.track('pai74', [{ t: 0, p: [GX + 4.0, 0, 2.4], ry: PI / 2, a: 'idle', e2: 'happy' }]);
    c.cam([{ t: 0, p: [GX + 2.5, 1.6, 1.0], l: [GX + 6.0, 1.45, 1.3], f: 46 }, { t: c.dur, p: [GX + 2.8, 1.6, 1.05], l: [GX + 6.0, 1.45, 1.3], f: 46 }]); c.sfx('door', a, 0.5); sepia(c, ''); return; }
  set(c, { door: 1 }); c.track('pai74', [{ t: 0, p: [GX + 1.3, 0, 1.25], ry: PI / 2 + 0.3, a: 'point', e2: 'happy' }]); c.track('voK', [{ t: 0, p: [GX + 3.6, 0, 1.4], ry: -PI / 2 - 0.4, a: 'idle', e2: 'surprised', hold: 'suitcase' }]);
  c.cam([{ t: 0, p: [GX + 3.6, 1.8, 3.0], l: [GX + 1.8, 1.0, 0.0], f: 46 }, { t: c.dur, p: [GX + 3.4, 1.75, 2.7], l: [GX + 1.8, 1.0, 0.0], f: 46 }]); sepia(c, ''); big(c, '🍽️ UM PRATO A MAIS', 'gold', b, c.dur, 330); c.sfx('twinkle', b, 0.5); };

SHOTS.s07 = (c) => { const t = c.t, a = c.at('a sua'); hideAll(c, ['voK', 'vovK', 'vo', 'vov', 'mae', 'davi']);
  if (t < a - 0.05) { const p = [GX + 2.3, 0, -0.95], ry = -0.45; set(c, { dish: t < a - 0.9 ? fwd(p, ry, 0.6, 1.12) : [GX + 1.63, 0.995, 0.0], foodR: false, food: false }); sit(c, 'voK', 'R', { e2: 'happy', dr: 0.5 }); c.track('vovK', [{ t: 0, p, ry, a: t < a - 0.9 ? 'carryidle' : 'idle', e2: 'happy' }]);
    c.cam([{ t: 0, p: [GX + 0.5, 1.75, 2.0], l: [GX + 2.2, 1.15, -0.3], f: 46 }, { t: c.dur, p: [GX + 0.65, 1.7, 1.8], l: [GX + 2.2, 1.15, -0.3], f: 46 }]); sepia(c, ''); c.sfx('twinkle', 0.3, 0.3); return; }
  set(c, {}); family(c, { vov: 'happy', vo: 'happy', voDr: 0.35 }); c.cam([{ t: a, p: [GX - 1.1, 1.5, 1.4], l: [GX - 1.1, 1.2, -1.0], f: 44 }, { t: c.dur, p: [GX - 1.1, 1.48, 1.15], l: [GX - 1.1, 1.2, -1.0], f: 44 }]); big(c, 'A SUA AVÓ ❤️', 'red', a, c.dur, 190, 72); c.sfx('aww', a + 0.1, 0.5); };

SHOTS.s08 = (c) => { const t = c.t, a = c.at('a campainha'); hideAll(c, ['vo', 'vov', 'mae', 'davi']); set(c, {});
  if (t < a) { family(c, { a: 'sit' }); wide(c, 0.6); return; }
  family(c, { dr: 0.9, voDr: 0, vo: 'surprised', vov: 'surprised', mae: 'surprised', davi: 'surprised' }); c.cam([{ t: a, p: [GX - 0.6, 2.0, 4.6], l: [GX + 0.3, 1.1, -0.3], f: 48 }, { t: c.dur, p: [GX - 0.6, 1.95, 4.1], l: [GX + 0.3, 1.1, -0.3], f: 48 }]); big(c, '🔔 DING-DONG!', 'gold', a, c.dur, 190, 72); c.sfx('ding', a, 0.7); c.sfx('ding', a + 0.45, 0.6); };

SHOTS.s09 = (c) => { const t = c.t, a = c.at('Trabalhando'), b = c.at('longe'); hideAll(c, ['moto', 'vo']); set(c, { door: 1 });
  c.track('vo', [{ t: 0, p: [GX + 4.3, 0, 0.0], ry: PI / 2 + 0.3, a: 'idle', e2: 'surprised' }]);
  c.track('moto', [{ t: 0, p: [GX + 5.9, 0, 1.3], ry: -PI / 2, a: 'idle', e2: 'tired', hold: 'bag' }, { t: b, p: [GX + 5.9, 0, 1.3], ry: -PI / 2 + 0.2, a: 'idle', e2: 'sad', hold: 'bag' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GX + 2.6, 1.7, 2.5], l: [GX + 5.9, 1.45, 1.3], f: 44 }, { t: c.dur, p: [GX + 2.6, 1.7, 2.2], l: [GX + 5.9, 1.45, 1.3], f: 44 }]); big(c, '🛵 O ENTREGADOR', 'red', 0.1, c.dur); }
  else { c.cam([{ t: a, p: [GX + 3.7, 1.7, 2.3], l: [GX + 5.9, 1.5, 1.3], f: 44 }, { t: c.dur, p: [GX + 3.85, 1.7, 1.8], l: [GX + 5.9, 1.5, 1.3], f: 44 }]); if (t > b) big(c, 'LONGE DA FAMÍLIA', 'white', b, c.dur, 190, 58); } };

SHOTS.s10 = (c) => { const t = c.t, a = c.at('pode entrar'), b = c.at('Seu prato'); hideAll(c, ['moto', 'vo', 'vov', 'mae', 'davi']);
  if (t < a - 0.05) { set(c, { door: 1 }); c.track('vo', [{ t: 0, p: [GX + 4.1, 0, 1.7], ry: -0.3, a: 'idle', e2: 'happy' }]); c.track('moto', [{ t: 0, p: [GX + 5.9, 0, 1.3], ry: -PI / 2, a: 'idle', e2: 'surprised', hold: 'bag' }]); c.cam([{ t: 0, p: [GX + 2.2, 1.7, 3.4], l: [GX + 4.9, 1.4, 1.3], f: 46 }, { t: c.dur, p: [GX + 2.4, 1.7, 3.2], l: [GX + 4.9, 1.4, 1.3], f: 46 }]); c.sfx('twinkle', 0.2, 0.4); return; }
  if (t < b - 0.05) { set(c, { door: 1 }); c.track('vo', [{ t: 0, p: [GX + 4.1, 0, 1.7], ry: PI / 2 + 0.25, a: 'point', e2: 'happy' }]); c.track('moto', [{ t: 0, p: [GX + 5.9, 0, 1.3], ry: -PI / 2, a: 'idle', e2: 'happy', hold: 'bag' }]);
    c.cam([{ t: a, p: [GX + 1.9, 1.75, 3.9], l: [GX + 5.2, 1.45, 1.3], f: 44 }, { t: b, p: [GX + 2.1, 1.75, 3.7], l: [GX + 5.2, 1.45, 1.3], f: 44 }]); big(c, 'PODE ENTRAR ❤️', 'green', a, c.dur, 190, 70); return; }
  const m = b + (c.dur - b) * 0.45; set(c, { door: 0.3, foodR: true }); sit(c, 'moto', 'R', { e2: 'surprised', keys: [{ t: m, e2: 'happy' }] }); family(c, { a: 'clap', voA: 'sit', dr: 0.3 });
  if (t < m) c.frame('moto', { yaw: 0.25, d: 2.3, h: 1.2, f: 46, to: { d: 2.0 } }); else wide(c, 0.3);
  big(c, 'SEU PRATO TÁ PRONTO 🍽️', 'gold', b, c.dur, 190, 56); c.sfx('aww', b + 0.2, 0.5); c.sfx('cheer', m, 0.3); };
