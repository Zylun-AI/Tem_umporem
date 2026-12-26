// SHORT: "O cachorro fugia todo dia às 3 da tarde… até a dona seguir ele" — Roblox, 1080x1920.
// Rua = `street` {tod:'day'} + casa da Júlia (cópia do short de 07/12): parede em x=15,42 (z=DZ), muro baixo em x=14,2 com portão de grade (dobradiça z=DZ−0,8).
// Asilo = `park` com o playground/árvores/cerca escondidos (tudo com |x|>3,2) e, desenhados aqui:
//   prédio do asilo em x≈−10 (frente pra +x), cerca de madeira em z=9 com BURACO em x≈5 e arco "LAR RECANTO FELIZ" com portão (x −1,7..1,7);
//   banco do Seu Tito = banco do park em (−2,6, 0, 0) virado pra +x (assento y≈0,54).
// Bolacha = prop 'dog' (olha +z com ry=0).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  julia: { female: true, shirt: 0x2a9d8f, pants: 0x2b2d42, skin: 'tan', hair: 'pony', hairColor: 0x3a2010, sleeves: 'short' },
  tito: { shirt: 0x8a6a4a, pants: 0x4a4a58, skin: 'light', hair: 'short', hairColor: 0xe8e8e8, beard: 0xeeeeee, glasses: true, sleeves: 'long', vest: 0x6a3a2a, faces: { happy: 'joyful-smile' } },
  rosa: { female: true, shirt: 0xffffff, pants: 0xffffff, skin: 'brown', hair: 'bun', hairColor: 0x1a1008, sleeves: 'short', hat: 'nurse' },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>`);

// ---------- Bolacha ----------
const DS = 1.6;
const dog = (c, p, ry, pitch = -0.2, hop = 0, s = DS) => { const d = c.prop('dog', { p: [p[0], p[1] + 0.28 * s + hop, p[2]], s }); d.rotation.order = 'YXZ'; d.rotation.set(pitch, ry, 0); return d; };
// anda por uma lista de pontos; u 0..1 → posição e direção
const along = (pts, u) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
  let s = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? clamp(s / L[i]) : 0, a = pts[i], b = pts[i + 1]; return { p: [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], ry: Math.atan2(b[0] - a[0], b[2] - a[2]) }; } s -= L[i]; } };
const trot = (c, pts, u, fast = 1) => { const q = along(pts, u); dog(c, q.p, q.ry, -0.12 + 0.06 * Math.sin(c.t * 16 * fast), Math.abs(Math.sin(c.t * 9 * fast)) * 0.07); return q; };

// ---------- RUA: casa da Júlia ----------
const DZ = 7, DX = 15.42, WX = 14.2;
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(0.12, 3.3, 5.0, 0xbfe0f0, DX + 0.02, 1.65, DZ);
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ); box(0.12, 2.45, 1.25, 0xb5552a, DX - 0.06, 1.24, DZ); box(0.06, 0.08, 0.08, 0xf2c94c, DX - 0.14, 1.2, DZ - 0.45);
  box(0.08, 0.9, 1.1, 0x9fd4ff, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75);
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);
  box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('18', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  // tigela de água do Bolacha
  { const m = new T.Mesh(new T.CylinderGeometry(0.18, 0.14, 0.1, 16), new T.MeshLambertMaterial({ color: 0xd62828 })); m.position.set(DX - 0.5, 0.2, DZ + 1.6); g.add(m); }
  FAC = { g, gate }; return FAC;
}
const street = (c, gate = 0) => { c.env('street', { tod: 'day', cars: false }); const F = facade(c); F.gate.rotation.y = gate * 0.85; };

// ---------- ASILO (park) ----------
let AS = null;
function asilo(c) {
  if (AS) return AS; const T = c.THREE, P = c.ENV.park.g;
  for (const o of P.children) { const x = o.position.x, z = o.position.z; if (Math.abs(x) > 3.2 || (Math.abs(x + 2) < 0.1 && Math.abs(z - 3) < 0.1) || (x > 1.4 && Math.abs(z - 1.5) < 0.2)) o.visible = false; }
  const g = new T.Group(); P.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  // prédio
  box(1.2, 5.2, 18, 0xf3e3c3, -10.6, 2.6, -1.5); box(2.2, 0.35, 18.6, 0xb5552a, -10.4, 5.35, -1.5);
  for (let z = -9; z <= 6; z += 2.5) for (const y of [1.7, 3.8]) { if (y < 2 && Math.abs(z + 1.5) < 1) continue; box(0.08, 1.0, 1.2, 0x9fd4ff, -9.96, y, z, g, true); box(0.1, 1.12, 1.32, 0xffffff, -9.98, y, z); }
  box(0.1, 2.4, 1.6, 0xffffff, -9.97, 1.2, -1.5); box(0.08, 2.25, 1.4, 0x7a4a26, -9.93, 1.15, -1.5);
  box(1.6, 0.12, 2.6, 0xd8d0c0, -9.2, 2.6, -1.5);   // marquise
  // calçada de fora e caminho até a porta
  { const m = new T.Mesh(new T.PlaneGeometry(40, 3), new T.MeshLambertMaterial({ color: 0xb8b2a6 })); m.rotation.x = -PI / 2; m.position.set(0, 0.015, 11); g.add(m);
    const q = new T.Mesh(new T.PlaneGeometry(7.5, 1.4), new T.MeshLambertMaterial({ color: 0xd9c89c })); q.rotation.x = -PI / 2; q.position.set(-6, 0.012, -1.5); g.add(q); }
  // cerca de madeira em z=9 (buraco em x≈5)
  for (const sgn of [-1, 1]) for (let x = 2.1; x < 14; x += 0.35) { if (sgn > 0 && Math.abs(x - 5.0) < 0.3) continue; box(0.2, 1.15, 0.08, 0xf4efe6, sgn * x, 0.58, 9); }
  for (const sgn of [-1, 1]) for (const y of [0.35, 0.95]) { box(4, 0.08, 0.06, 0xd8cfc0, sgn * 3.75, y, 8.95); box(7.3, 0.08, 0.06, 0xd8cfc0, sgn * 9.85, y, 8.95); }
  // tábua quebrada caída ao lado do buraco
  { const m = box(0.2, 1.1, 0.08, 0xe0d8c8, 5.55, 0.06, 8.6); m.rotation.set(-PI / 2, 0, 0.5); }
  // arco + portão
  for (const sx of [-1.9, 1.9]) box(0.4, 3.0, 0.4, 0xb5552a, sx, 1.5, 9);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 200; const x = cv.getContext('2d'); x.fillStyle = '#2f6b3a'; x.fillRect(0, 0, 1024, 200); x.strokeStyle = '#f2c94c'; x.lineWidth = 10; x.strokeRect(10, 10, 1004, 180); x.fillStyle = '#fff'; x.font = '900 96px Inter, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LAR RECANTO FELIZ', 512, 106);
  const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace;
  for (const [z, r] of [[9.22, 0], [8.78, PI]]) { const s = new T.Mesh(new T.PlaneGeometry(4.2, 0.82), new T.MeshBasicMaterial({ map: tx })); s.position.set(0, 3.25, z); s.rotation.y = r; g.add(s); }
  box(4.3, 0.86, 0.36, 0x2f6b3a, 0, 3.25, 9);
  const leaves = [];
  for (const sgn of [-1, 1]) { const lf = new T.Group(); lf.position.set(sgn * 1.7, 0, 9); g.add(lf); leaves.push(lf);
    box(1.7, 0.06, 0.06, 0x2b2d42, -sgn * 0.85, 1.4, 0, lf); box(1.7, 0.06, 0.06, 0x2b2d42, -sgn * 0.85, 0.1, 0, lf); for (let i = 0; i <= 7; i++) box(0.04, 1.3, 0.04, 0x2b2d42, -sgn * (0.05 + i * 0.23), 0.75, 0, lf); }
  // árvores e canteiros
  const tree = (x, z, s = 1) => { const m = new T.Mesh(new T.CylinderGeometry(0.22 * s, 0.32 * s, 2.4 * s, 10), new T.MeshLambertMaterial({ color: 0x6b4a2f })); m.position.set(x, 1.2 * s, z); g.add(m); for (const [a, b, d, r] of [[0, 3.0, 0, 1.6], [0.9, 2.6, 0.3, 1.1], [-0.9, 2.7, -0.2, 1.2]]) { const q = new T.Mesh(new T.SphereGeometry(r * s, 14, 10), new T.MeshLambertMaterial({ color: 0x2f8a3e })); q.position.set(x + a * s, b * s, z + d * s); g.add(q); } };
  tree(7.5, -3); tree(11, 3.5, 1.2); tree(-6.5, -9, 1.1); tree(6, -12, 1.3); tree(-6.5, 5.5, 0.9);
  for (const [x, z, cc] of [[-4.2, -3.2, 0xff6ab0], [-4.2, 2.6, 0xffd23f], [4.4, 5.2, 0xff3b30]]) { box(1.6, 0.18, 0.9, 0x5a3a1e, x, 0.09, z); for (let i = 0; i < 6; i++) { const f = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), new T.MeshLambertMaterial({ color: cc })); f.position.set(x - 0.6 + i * 0.24, 0.3, z + ((i % 2) - 0.5) * 0.4); g.add(f); } }
  AS = { g, leaves }; return AS;
}
const park = (c, gate = 0) => { c.env('park', { swing: 0 }); const A = asilo(c); A.leaves[0].rotation.y = gate * 1.3; A.leaves[1].rotation.y = -gate * 1.3; return A; };
const BEN = { tito: [-2.62, 0.4, -0.45], dog: [-2.45, 0.56, 0.4], julia: [-2.62, 0.4, 1.25] };
const titoSit = (c, e2 = 'happy', a = 'sit') => c.track('tito', [{ t: 0, p: BEN.tito, ry: PI / 2, a, e2 }]);

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t, tF = c.at('fugia'); street(c, 1); hideAll(c, []);
  const pts = [[15.0, 0.12, DZ], [13.5, 0.12, DZ], [12.6, 0.12, DZ - 0.9], [12.6, 0.12, -6]];
  const q = trot(c, pts, clamp(t / c.dur), 1.2);
  if (t < tF - 0.1) { c.cam([{ t: 0, p: [10.6, 1.5, 10.2], l: [14.0, 0.6, DZ], f: 46 }, { t: tF, p: [10.8, 1.45, 9.8], l: [13.6, 0.6, DZ], f: 46 }]); big(c, '🕒 3 DA TARDE', 'gold', 0.1, c.dur); c.sfx('click', 0.3, 0.4); }
  else { c.camSet([11.2, 1.0, q.p[2] - 3.2], [q.p[0], 0.5, q.p[2]], 46); st(c, 'FUGIU! 🐕', tF, 300, 104, '#ffd23f'); c.sfx('bark', tF, 0.5); c.sfx('whoosh', tF, 0.3); }
};

SHOTS.s02 = (c) => {
  const t = c.t, tF = c.at('feliz'); street(c, 1); hideAll(c, ['julia']);
  const pts = [[12.6, 0.12, -1.5], [12.6, 0.12, DZ - 0.9], [13.5, 0.12, DZ - 0.1]];
  const u = clamp(t / (tF + 0.2)); const q = trot(c, pts, u); if (u >= 1) dog(c, [13.5, 0.12, DZ - 0.1], PI / 2, -0.35, Math.abs(Math.sin(t * 10)) * 0.08);
  c.track('julia', [{ t: 0, p: [14.75, 0.12, DZ + 0.2], ry: -PI / 2, a: 'idle', e2: 'surprised' }, { t: tF, p: [14.75, 0.12, DZ + 0.2], ry: -PI / 2 - 0.2, a: 'shrug', e2: 'smirk' }]);
  if (t < tF - 0.1) { c.cam([{ t: 0, p: [10.4, 1.9, 4.4], l: [14.0, 1.3, DZ], f: 48 }, { t: tF, p: [10.6, 1.85, 4.8], l: [14.0, 1.3, DZ], f: 48 }]); big(c, '🕔 5 DA TARDE', 'blue', 0.1, c.dur); }
  else { c.frame('julia', { yaw: 0.45, d: 4.6, h: 1.5, f: 46, t0: tF, to: { d: 4.2 } }); big(c, '😄 FELIZ DA VIDA', 'green', tF, c.dur); c.sfx('bark', tF + 0.1, 0.4); }
};

SHOTS.s03 = (c) => {
  const t = c.t, tS = c.at('seguir'); street(c, 1); hideAll(c, ['julia']);
  const zj = lerp(5.4, -1.0, t / c.dur); trot(c, [[12.4, 0.12, zj - 4.0], [12.4, 0.12, zj - 9]], clamp(t / c.dur) * 0.5);
  c.track('julia', [{ t: 0, p: [12.9, 0.12, 5.4], ry: PI, a: 'walk', e2: 'smirk', hold: 'phone' }, { t: c.dur, p: [12.9, 0.12, -1.0], ry: PI, a: 'walk', e2: 'smirk', hold: 'phone' }]);
  if (t < tS - 0.1) { c.camSet([10.2, 2.6, zj + 4.6], [12.6, 1.0, zj - 2.0], 50); big(c, '🤔 PRA ONDE ELE VAI?', 'white', 0.1, c.dur); }
  else { c.frame('julia', { yaw: 0.45, d: 4.6, h: 1.5, f: 46, t0: tS }); big(c, '🕵️‍♀️ MODO DETETIVE', 'blue', tS, c.dur); c.sfx('footsteps', tS, 0.3); }
};

SHOTS.s04 = (c) => {
  const t = c.t, tB = c.at('por um buraco'), tA = c.at('de um asilo');
  if (t < tB - 0.1) { street(c); hideAll(c, []); const q = trot(c, [[11.5, 0.12, -4], [7, 0.02, -5], [-4, 0.02, -6]], clamp(t / (tB - 0.1)), 1.2);
    c.camSet([q.p[0] + 3.6, 1.6, q.p[2] + 3.6], [q.p[0], 0.4, q.p[2]], 50); big(c, '🐾 3 RUAS', 'gold', 0.1, c.dur); c.sfx('traffic', 0.1, 0.3); return; }
  park(c); hideAll(c, ['julia']);
  const q = trot(c, [[5.0, 0, 11.0], [5.0, 0, 9.0], [4.4, 0, 6.6]], clamp((t - tB) / 1.4));
  c.track('julia', [{ t: 0, p: [6.0, 0, 10.4], ry: PI - 0.3, a: 'idle', e2: 'surprised' }]);
  if (t < tA - 0.05) c.cam([{ t: tB, p: [6.3, 0.9, 6.2], l: [5.0, 0.5, 9.0], f: 46 }, { t: tA, p: [6.2, 0.9, 6.4], l: [5.0, 0.5, 9.0], f: 46 }]);
  else { c.cam([{ t: tA, p: [0.9, 1.6, -0.8], l: [0.0, 2.6, 9.2], f: 54 }, { t: c.dur, p: [0.9, 1.6, -0.3], l: [0.0, 2.6, 9.2], f: 54 }]); big(c, '🏡 UM ASILO', 'red', tA, c.dur, 300); }
  if (t < tA) big(c, '🕳️ UM BURACO NA CERCA', 'white', tB, tA, 300, 54);
};

SHOTS.s05 = (c) => {
  const t = c.t, tS = c.at('onde um senhor'); park(c); hideAll(c, ['tito']);
  const u = clamp(t / (tS - 0.1));
  if (t < tS - 0.1) { titoSit(c, 'neutral'); const q = trot(c, [[4.4, 0, 6.6], [0.5, 0, 3.0], [-1.6, 0, 0.6]], u, 1.3);
    c.cam([{ t: 0, p: [4.8, 2.4, 6.8], l: [-1.0, 1.0, 0.4], f: 50 }, { t: tS, p: [4.4, 2.3, 6.2], l: [-1.0, 1.0, 0.4], f: 50 }]); big(c, '🌳 O JARDIM', 'green', 0.1, c.dur); return; }
  titoSit(c, 'happy', t < tS + 0.6 ? 'sit' : 'clap'); const k = clamp((t - tS) / 0.5);
  dog(c, [lerp(-1.6, BEN.dog[0], k), lerp(0, BEN.dog[1], k) + Math.sin(k * PI) * 0.35, lerp(0.6, BEN.dog[2], k)], PI + 0.3, -0.35, k >= 1 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0);
  c.cam([{ t: tS, p: [2.7, 2.0, 0.7], l: [-2.5, 1.4, 0.0], f: 48 }, { t: c.dur, p: [2.4, 1.98, 0.6], l: [-2.5, 1.4, 0.0], f: 48 }]);
  big(c, '👴 SEU TITO', 'gold', tS, c.dur); c.sfx('bark', tS + 0.4, 0.4); c.sfx('aww', tS + 0.6, 0.3);
};

SHOTS.s06 = (c) => {
  const t = c.t, tT = c.at('o Seu Tito'); park(c); hideAll(c, ['tito', 'julia', 'rosa']); titoSit(c, 'happy');
  dog(c, BEN.dog, PI + 0.3, -0.35, Math.abs(Math.sin(t * 8)) * 0.04);
  c.track('rosa', [{ t: 0, p: [0.4, 0, 1.6], ry: 0.3, a: 'talk', e2: 'happy' }]);
  c.track('julia', [{ t: 0, p: [0.9, 0, 3.7], ry: PI - 0.3, a: 'idle', e2: 'neutral' }, { t: tT, p: [0.9, 0, 3.7], ry: PI - 0.3, a: 'idle', e2: 'surprised' }]);
  if (t < tT - 0.1) { c.cam([{ t: 0, p: [5.6, 2.1, 1.6], l: [0.6, 1.5, 2.7], f: 48 }, { t: tT, p: [5.3, 2.1, 1.7], l: [0.6, 1.5, 2.7], f: 48 }]); big(c, '👩‍⚕️ ENFERMEIRA ROSA', 'white', 0.1, c.dur, 300, 54); }
  else { c.frame('julia', { yaw: -0.35, d: 4.2, h: 1.5, f: 46, t0: tT, to: { d: 3.9 } }); big(c, '❤️ O PRIMEIRO DONO', 'red', tT, c.dur); }
};

SHOTS.s07 = (c) => {
  const t = c.t, tD = c.at('teve que doar'); park(c, 1); hideAll(c, ['tito']);
  if (t < tD - 0.1) { c.track('tito', [{ t: 0, p: [0.6, 0, 12.5], ry: PI, a: 'walk', e2: 'sad', hold: 'suitcase' }, { t: tD, p: [0.6, 0, 10.2], ry: PI, a: 'walk', e2: 'sad', hold: 'suitcase' }]);
    trot(c, [[-0.4, 0, 13.0], [-0.4, 0, 10.4]], clamp(t / tD), 0.8);
    c.cam([{ t: 0, p: [1.6, 2.0, 6.2], l: [0.3, 1.4, 11.5], f: 46 }, { t: tD, p: [1.6, 2.0, 6.6], l: [0.3, 1.4, 10.6], f: 46 }]); big(c, '2 ANOS ATRÁS', 'gold', 0.1, c.dur, 330, 64); }
  else { c.track('tito', [{ t: 0, p: [0.5, 0, 10.4], ry: -PI / 2 + 0.2, a: 'kneel', e2: 'cry' }]); dog(c, [-0.35, 0, 10.6], PI / 2 - 0.2, -0.4);
    c.cam([{ t: tD, p: [-2.9, 1.6, 13.0], l: [0.2, 1.0, 10.4], f: 46 }, { t: c.dur, p: [-2.7, 1.58, 12.8], l: [0.2, 1.0, 10.4], f: 46 }]); big(c, '💔 DOADO', 'red', tD, c.dur, 330, 64); }
  sepia(c); c.sfx('wind', 0.1, 0.25);
};

// mapinha: casa → asilo
const map = (c, t0) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const d = clamp(prog(t, t0 + 0.2, t0 + 1.6));
  c.ui(`<div class="abs" style="left:80px;right:80px;top:150px;height:330px;border-radius:26px;background:#f7f1e3;border:6px solid #2b2d42;box-shadow:0 18px 40px rgba(0,0,0,.45);opacity:${k};transform:scale(${0.85 + 0.15 * k})">
    <svg viewBox="0 0 920 330" width="100%" height="100%"><path d="M120 250 L 330 250 L 330 110 L 560 110 L 560 230 L 800 230 L 800 90" fill="none" stroke="#b5552a" stroke-width="14" stroke-dasharray="26 18" stroke-linecap="round" pathLength="1" style="stroke-dasharray:${d} 1"/></svg>
    <div class="abs" style="left:40px;top:205px;font-size:84px">🏠</div><div class="abs" style="left:760px;top:0px;font-size:84px">👴</div>
    <div class="abs" style="left:130px;top:280px;font-size:30px;font-weight:900;color:#2b2d42">CASA DA JÚLIA</div><div class="abs" style="left:610px;top:115px;font-size:30px;font-weight:900;color:#2b2d42">ASILO</div></div>`); };

SHOTS.s08 = (c) => {
  const t = c.t, tN = c.at('nunca esqueceu'); street(c); hideAll(c, []);
  const q = trot(c, [[12.6, 0.12, 4], [12.6, 0.12, -10]], clamp(t / c.dur));
  if (t < tN - 0.1) { c.camSet([10.8, 0.9, q.p[2] - 3.0], [q.p[0], 0.5, q.p[2]], 46); big(c, '🐕 BOLACHA', 'gold', 0.1, c.dur, 700); }
  else { c.camSet([11.0, 3.2, q.p[2] + 5.5], [12.6, 0.4, q.p[2] - 1], 50); map(c, tN); }
};

SHOTS.s09 = (c) => {
  const t = c.t, tP = c.at('Pela porta'); const m = tP - 0.1;
  if (t < m) { park(c, 1); hideAll(c, ['julia', 'tito', 'rosa']); titoSit(c, 'happy', 'wave');
    c.track('julia', [{ t: 0, p: [0.6, 0, 12.0], ry: PI, a: 'walk', e2: 'happy' }, { t: m, p: [0.6, 0, 8.6], ry: PI, a: 'walk', e2: 'happy' }]); trot(c, [[-0.4, 0, 11.4], [-0.4, 0, 7.6]], clamp(t / m));
    c.track('rosa', [{ t: 0, p: [-1.3, 0, 7.4], ry: 0.3, a: 'wave', e2: 'happy' }]);
    c.cam([{ t: 0, p: [2.4, 2.1, 4.2], l: [0.2, 1.4, 9.5], f: 50 }, { t: m, p: [2.2, 2.1, 4.6], l: [0.2, 1.4, 9.2], f: 50 }]); big(c, '🦮 TODO DIA', 'green', 0.1, c.dur); c.sfx('door', 0.2, 0.3); return; }
  park(c, 1); hideAll(c, ['julia', 'tito']); titoSit(c, 'happy', t < tP + 1.2 ? 'sit' : 'clap');
  c.track('julia', [{ t: 0, p: BEN.julia, ry: PI / 2 - 0.2, a: 'sit', e2: 'happy' }]); dog(c, BEN.dog, PI / 2 + 0.25 * Math.sin(t * 1.5), -0.35, Math.abs(Math.sin(t * 8)) * 0.05);
  c.cam([{ t: m, p: [3.0, 2.1, 0.9], l: [-2.5, 1.4, 0.4], f: 50 }, { t: c.dur, p: [2.7, 2.05, 0.85], l: [-2.5, 1.4, 0.4], f: 50 }]);
  big(c, '🚪 PELA PORTA DA FRENTE', 'gold', tP, c.dur, 300, 54); c.sfx('aww', tP, 0.4); c.sfx('bark', tP + 0.8, 0.35);
};
