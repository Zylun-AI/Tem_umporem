// SHORT: "O vizinho nunca devolvia as bolas que caíam no quintal" — Roblox, 1080x1920.
// Cenário: `park` (gramado) + rua de bairro desenhada aqui, longe do parquinho (z 14..50):
//   rua x −3,5..3,5; muro do Seu Amadeu em x=4,3 (z 20..42, h 1,3) com portão em z=31; roseiras logo atrás do muro (x≈4,85);
//   casa do Amadeu x 9,5..15,5, z 22..34; garagem aberta pra −z: x 6..10, z 35..40,5 (bancada em z=37,8, prateleira de bolas na parede x=9,8);
//   do outro lado da rua, 3 casinhas das crianças (x −12..−7, z 24/31/38) com cerca baixa em x=−4,4 e portõezinhos nos mesmos z.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  amadeu: { shirt: 0xe9e1cf, pants: 0x4a4a55, skin: 'light', hair: 'short', hairColor: 0xdedede, glasses: true, beard: 0xdedede, vest: 0x7a5230, sleeves: 'long' },
  davi: { shirt: 0x2a9d4a, pants: 0x1f3d7a, skin: 'brown', hair: 'short', hairColor: 0x1a1008, logo: '10', logoColor: '#ffe14a', sleeves: 'short', faces: { happy: 'joyful-smile' } },
  lia: { shirt: 0xff7aa8, pants: 0x6a3d9a, skin: 'light', hair: 'pony', hairColor: 0x5a3a22, female: true, sleeves: 'short' },
  caio: { shirt: 0xf2c230, pants: 0x2f5fa8, skin: 'tan', hair: 'curly', hairColor: 0x2a1a10, sleeves: 'short' },
};
const KID = 0.72, BR = 0.17;
const WX = 4.3, WH = 1.3, GZ = 31;               // muro e portão
const BX = 8, BZ = 37.8, BY = 0.9;               // bancada da garagem
const AM_B = [BX + 0.1, 0, BZ + 0.75];           // Amadeu atrás da bancada, olhando −z
const KGZ = [24, 31, 38];                        // portões das crianças

let W = null;
function world(c) {
  if (W) return W; const T = c.THREE; const g = new T.Group(); c.ENV.park.g.add(g);
  const mat = (col, basic) => basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, par = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, basic)); m.position.set(x, y, z); par.add(m); return m; };
  const sph = (r, col, x, y, z, par = g) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 9), mat(col)); m.position.set(x, y, z); par.add(m); return m; };
  // rua, calçadas
  box(7, 0.02, 60, 0x4a4d52, 0, 0.012, 32); for (let z = 4; z < 62; z += 3) box(0.15, 0.025, 1.6, 0xf2c230, 0, 0.02, z);
  box(1.1, 0.12, 60, 0xd9d6cf, 3.95, 0.06, 32); box(1.1, 0.12, 60, 0xd9d6cf, -3.95, 0.06, 32);
  // muro do Amadeu (com vão do portão em GZ±1)
  for (const [z0, z1] of [[20, GZ - 1], [GZ + 1, 42]]) { box(0.22, WH, z1 - z0, 0xe2d3b5, WX, WH / 2, (z0 + z1) / 2); box(0.34, 0.08, z1 - z0, 0xb9a782, WX, WH + 0.04, (z0 + z1) / 2); }
  box(0.22, WH, 22, 0xe2d3b5, WX + 5.6, WH / 2, 20).rotation.y = PI / 2;                         // muro lateral (z=20)
  const gate = new T.Group(); gate.position.set(WX, 0, GZ - 1); g.add(gate);
  for (let i = 0; i < 9; i++) box(0.05, 1.15, 0.05, 0x2f6b3a, 0, 0.6, 0.12 + i * 0.22, gate); box(0.07, 0.07, 2, 0x2f6b3a, 0, 1.15, 1, gate); box(0.07, 0.07, 2, 0x2f6b3a, 0, 0.15, 1, gate);
  box(4.6, 0.02, 1.2, 0xc9b99a, WX + 2.4, 0.015, GZ);                                              // caminho até a casa
  // roseiras
  const roses = new T.Group(); g.add(roses);
  for (const [z0, z1] of [[20.6, GZ - 1.3], [GZ + 1.3, 41.6]]) for (let z = z0; z <= z1; z += 0.72) {
    const b = sph(0.42, 0x2d6a2a, WX + 0.6, 0.42, z, roses); b.scale.set(0.9, 1.05, 1);
    for (let k = 0; k < 5; k++) sph(0.075, 0xd62839, WX + 0.6 + Math.cos(k * 2.4 + z) * 0.32, 0.45 + (k % 3) * 0.18, z + Math.sin(k * 2.4 + z) * 0.3, roses);
    for (let k = 0; k < 6; k++) { const th = new T.Mesh(new T.ConeGeometry(0.025, 0.12, 4), mat(0x6a4a2a)); th.position.set(WX + 0.6 + Math.cos(k * 1.7) * 0.42, 0.3 + (k % 3) * 0.2, z + Math.sin(k * 1.7) * 0.42); th.lookAt(WX + 0.6 + Math.cos(k * 1.7) * 2, th.position.y, z + Math.sin(k * 1.7) * 2); th.rotateX(PI / 2); roses.add(th); } }
  const dirt = box(1.0, 0.03, 21, 0x6b4a2f, WX + 0.6, 0.02, 31); dirt.visible = false;
  // casa do Amadeu
  box(6, 3.2, 12, 0xf0d9a8, 12.5, 1.6, 28); box(6.6, 0.4, 12.6, 0xa8452f, 12.5, 3.4, 28); box(5.2, 0.6, 11, 0xa8452f, 12.5, 3.85, 28);
  box(0.06, 2.2, 1.1, 0x7a4a26, 9.47, 1.1, GZ); for (const z of [25, 28]) { box(0.06, 1.0, 1.4, 0x9fd0f0, 9.47, 1.8, z); box(0.07, 1.1, 0.08, 0xffffff, 9.46, 1.8, z); }
  // garagem (aberta pra −z)
  box(4.2, 2.8, 0.2, 0xe8d8b8, 8, 1.4, 40.5); box(0.2, 2.8, 5.5, 0xe8d8b8, 6, 1.4, 37.75); box(0.2, 2.8, 5.5, 0xe8d8b8, 10, 1.4, 37.75); box(4.4, 0.2, 5.7, 0x8a8f96, 8, 2.9, 37.75);
  box(4, 0.02, 5.4, 0x9a9a9a, 8, 0.02, 37.8);
  box(2.6, 0.08, 0.8, 0x8a5a32, BX, BY, BZ); for (const sx of [-1.15, 1.15]) box(0.08, BY, 0.7, 0x6b4423, BX + sx, BY / 2, BZ);
  const lamp = sph(0.12, 0xfff2b0, BX, 2.45, BZ + 0.2); lamp.material = mat(0xfff2b0, true); box(0.02, 0.4, 0.02, 0x333333, BX, 2.7, BZ + 0.2);
  for (const y of [1.0, 1.65]) box(0.4, 0.06, 4.0, 0x7a4a26, 9.7, y, 37.9);
  box(0.25, 0.3, 0.25, 0x3a3a3a, BX - 0.9, BY + 0.19, BZ - 0.1); box(0.22, 0.12, 0.35, 0x8a4a22, BX + 0.8, BY + 0.1, BZ);        // caixa de ferramentas e sapato
  // casinhas das crianças
  const cols = [0x9fc6e8, 0xf2a7a7, 0xb8e0a8];
  KGZ.forEach((z, i) => { box(5, 3, 5.4, cols[i], -10, 1.5, z); box(5.6, 0.4, 6, 0x7a4a3a, -10, 3.2, z); box(0.06, 2.1, 1.0, 0x6a3c1c, -7.48, 1.05, z); box(0.06, 0.9, 1.2, 0xbfe6ff, -7.48, 1.8, z + 1.8); box(3, 0.02, 1, 0xc9b99a, -6, 0.015, z); });
  for (let z = 19; z < 42; z += 0.6) { if (KGZ.some(k => Math.abs(z - k) < 0.6)) continue; box(0.1, 0.8, 0.12, 0xffffff, -4.5, 0.4, z); }
  box(0.06, 0.08, 23, 0xffffff, -4.5, 0.65, 30.5); box(0.06, 0.08, 23, 0xffffff, -4.5, 0.3, 30.5);
  // trave da rua (cena final)
  const goal = new T.Group(); goal.position.set(0, 0, 45); g.add(goal); box(0.12, 1.6, 0.12, 0xffffff, -1.6, 0.8, 0, goal); box(0.12, 1.6, 0.12, 0xffffff, 1.6, 0.8, 0, goal); box(3.32, 0.12, 0.12, 0xffffff, 0, 1.6, 0, goal);
  // bolas (textura de bola de futebol)
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#111';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const cx = k * 43 + (r % 2) * 21, cy = 14 + r * 33; x.beginPath(); for (let a = 0; a < 5; a++) { const an = a * 1.2566 - 1.57; x.lineTo(cx + Math.cos(an) * 11, cy + Math.sin(an) * 11); } x.fill(); }
  const tex = new T.CanvasTexture(cv); const bmat = new T.MeshLambertMaterial({ map: tex });
  const balls = []; for (let i = 0; i < 16; i++) { const b = new T.Group(); const m = new T.Mesh(new T.SphereGeometry(BR, 16, 12), bmat); b.add(m);
    const bow = new T.Group(); const rm = mat(0xd62828); const r1 = new T.Mesh(new T.TorusGeometry(BR + 0.005, 0.018, 6, 24), rm); r1.rotation.y = PI / 2; bow.add(r1); const r2 = new T.Mesh(new T.TorusGeometry(BR + 0.005, 0.018, 6, 24), rm); r2.rotation.x = PI / 2; bow.add(r2);
    for (const s of [-1, 1]) { const l = new T.Mesh(new T.TorusGeometry(0.06, 0.02, 6, 12), rm); l.position.set(s * 0.06, BR + 0.04, 0); l.rotation.y = 0.3 * s; bow.add(l); } b.add(bow); b.userData.bow = bow; b.userData.m = m; g.add(b); balls.push(b); }
  W = { g, gate, roses, dirt, goal, lamp, balls }; return W;
}
let BI = 0;
// p, bow, sq (achatamento 0..1), rot
function ball(c, p, o = {}) { const b = W.balls[BI++]; b.visible = true; b.position.set(p[0], p[1], p[2]); b.userData.bow.visible = !!o.bow; const sq = o.sq || 0; b.userData.m.scale.set(1 + 0.25 * sq, 1 - 0.6 * sq, 1 + 0.25 * sq); b.userData.m.position.y = -BR * 0.6 * sq; b.rotation.set(o.rot || 0, 0, (o.rot || 0) * 0.7); return b; }
const arc = (a, b, k, h) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(PI * k) * h, lerp(a[2], b[2], k)];
const scene = (c, o = {}) => { c.env('park', { swing: 0 }); world(c); BI = 0; W.balls.forEach(b => b.visible = false); const rs = o.roses !== false; W.roses.visible = rs; W.dirt.visible = !rs; W.goal.visible = !!o.goal; W.gate.rotation.y = -(o.gate || 0) * 1.4;
  W.lamp.material.color.set(0xfff2b0); if (o.lamp) c.glow([BX, 2.3, BZ], 0xffd27a, 6); };
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 100) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
// estoque de bolas na prateleira (n bolas)
const shelf = (c, n = 10) => { for (let i = 0; i < n; i++) ball(c, [9.7, (i < 5 ? 1.03 : 1.68) + BR, 36.3 + (i % 5) * 0.75]); };

SHOTS.s01 = (c) => {
  const t = c.t; const tS = c.at('Seu Amadeu'); const tN = c.at('ele não devolvia'); scene(c);
  if (t < tS - 0.1) {
    hideAll(c, ['davi', 'lia', 'caio']);
    c.track('davi', [{ t: 0, p: [-0.6, 0, 31.6], ry: PI / 2, a: 'run', e2: 'happy', s: KID }, { t: 0.35, p: [0.2, 0, 31.4], ry: PI / 2, a: 'point', e2: 'happy', s: KID }, { t: 1.2, p: [0.25, 0, 31.4], ry: PI / 2, a: 'idle', e2: 'scared', s: KID }]);
    c.track('lia', [{ t: 0, p: [-1.2, 0, 33.4], ry: 2.0, a: 'cheer', e2: 'happy', s: KID }]);
    c.track('caio', [{ t: 0, p: [0.9, 0, 34.8], ry: 2.6, a: 'idle', e2: 'happy', s: KID }]);
    const k = clamp((t - 0.35) / 0.9); ball(c, k <= 0 ? [0.55, BR, 31.4] : arc([0.55, BR, 31.4], [5.6, BR, 31.6], ease.o(k), 2.6), { rot: t * 9 }); if (t > 0.35) c.sfx('hit', 0.35, 0.6);
    c.cam([{ t: 0, p: [-2.0, 1.8, 26.0], l: [1.8, 1.3, 31.6], f: 50 }, { t: c.dur, p: [-1.7, 1.75, 26.6], l: [1.9, 1.3, 31.6], f: 50 }]);
    big(c, '⚽ FUTEBOL NA RUA', 'white', 0.1, c.dur, 300, 56);
  } else {
    hideAll(c, ['amadeu']);
    const tg = tS + 0.9; const pick = t > tg;
    c.track('amadeu', [{ t: tS - 0.1, p: [7.2, 0, 31.4], ry: -PI / 2, a: 'walk', e2: 'angry' }, { t: tg - 0.25, p: [6.2, 0, 31.5], ry: -PI / 2, a: 'walk', e2: 'angry' }, { t: tg, p: [6.0, 0, 31.5], ry: -PI / 2, a: 'lookdown', e2: 'angry' }, { t: tg + 0.25, p: [6.0, 0, 31.5], ry: 2.41, a: 'hold', e2: 'angry', hold: pick ? 'ball' : null }]);
    if (!pick) ball(c, [5.6, BR, 31.6]);
    c.cam([{ t: tS - 0.1, p: [9.0, 2.0, 27.8], l: [6.2, 1.85, 31.2], f: 46 }, { t: c.dur, p: [8.7, 1.95, 28.4], l: [6.1, 1.85, 31.3], f: 46 }]);
    big(c, 'SEU AMADEU', 'white', tS, c.dur, 300, 60);
    if (t > tN) st(c, 'NÃO DEVOLVIA ❌', tN, 430, 92);
  }
};

SHOTS.s02 = (c) => {
  const t = c.t; const tV = c.at('o velho'); scene(c); hideAll(c, ['davi', 'lia', 'caio']);
  c.track('davi', [{ t: 0, p: [2.5, 0, 31.6], ry: -2.14, a: t < tV ? 'idle' : 'shout', e2: 'angry', s: KID }]);
  c.track('lia', [{ t: 0, p: [2.2, 0, 30.2], ry: -2.3, a: 'idle', e2: 'sad', s: KID }]);
  c.track('caio', [{ t: 0, p: [2.7, 0, 33.0], ry: PI / 2 - 0.2, a: 'point', e2: 'angry', s: KID }]);
  c.cam([{ t: 0, p: [-3.3, 1.7, 27.6], l: [2.5, 1.45, 31.6], f: 46 }, { t: c.dur, p: [-2.8, 1.65, 28.0], l: [2.5, 1.45, 31.6], f: 46 }]);
  c.bubble(c.CH.davi, 'Devolve a bola! 😤', 0.15, tV, [0, 1.75, 0]);
  if (t > tV) st(c, 'O VELHO MAIS CHATO 😠', tV, 300, 64);
};

SHOTS.s03 = (c) => {
  const t = c.t; const tO = c.at('onze'); scene(c); hideAll(c, []);
  const zs = [24, 37, 27.5, 34.6, 22.4, 39.6, 29.0, 35.8, 25.6, 33.3, 40.8];
  let n = 0; zs.forEach((z, i) => { const t0 = 0.05 + i * (tO - 0.05) / 11; const k = clamp((t - t0) / 0.45); if (k <= 0) return; n++; ball(c, arc([3.2, 1.0, z], [WX + 0.6, 0.85, z + 0.2], ease.lin(k), 1.5), { rot: t * 8 + i }); if (i % 2 === 0) c.sfx('pop', t0 + 0.4, 0.25); });
  c.cam([{ t: 0, p: [9.2, 2.6, 26.5], l: [WX, 0.9, 32], f: 50 }, { t: c.dur, p: [8.6, 2.4, 27.6], l: [WX, 0.9, 32], f: 50 }]);
  c.ui(`<div class="chip gold" style="left:540px;top:330px;font-size:${t > tO ? 92 : 80}px;padding:16px 40px;border-radius:20px;transform:translate(-50%,-50%)">⚽ × ${t > tO ? 11 : n}</div>`);
  if (t > tO) st(c, '11 BOLAS EM 1 ANO', tO, 470, 70);
};

SHOTS.s04 = (c) => {
  const t = c.t; const tP = c.at('pulou'); scene(c); hideAll(c, ['davi']); const Z = 33.6;
  const keys = [{ t: 0, p: [1.6, 0, Z - 0.4], ry: PI / 2, a: 'walk', e2: 'angry', s: KID }, { t: tP - 0.35, p: [3.55, 0, Z], ry: PI / 2, a: 'crouch', e2: 'angry', s: KID }, { t: tP, p: [4.3, WH + 0.05, Z], ry: PI / 2, a: 'crouch', e2: 'scared', s: KID }, { t: tP + 0.45, p: [5.7, 0, Z], ry: PI / 2, a: 'crouch', e2: 'scared', s: KID }, { t: tP + 0.8, p: [5.75, 0, Z], ry: PI / 2 + 0.3, a: 'lookaround', e2: 'scared', s: KID }];
  c.track('davi', keys);
  if (t < tP + 0.2) {
    c.cam([{ t: 0, p: [0.6, 1.7, 28.2], l: [3.4, 0.9, Z], f: 48 }, { t: tP + 0.2, p: [0.9, 1.8, 28.6], l: [4.0, 1.2, Z], f: 48 }]);
    big(c, 'DAVI', 'white', 0.1, c.dur, 300, 64);
  } else {
    c.cam([{ t: tP + 0.2, p: [9.2, 2.0, 29.2], l: [5.6, 1.5, Z], f: 46 }, { t: c.dur, p: [8.9, 1.95, 29.6], l: [5.7, 1.5, Z], f: 46 }]);
    st(c, 'PULOU O MURO 🧱', tP + 0.2, 300, 86);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; const tC = c.at('costurando'); scene(c, { lamp: true }); hideAll(c, ['davi', 'amadeu']); shelf(c, 10);
  c.track('amadeu', [{ t: 0, p: AM_B, ry: PI, a: 'write', e2: 'neutral', hold: 'needle', over: { hx: 0.35 } }]);
  ball(c, [BX + 0.25, BY + 0.04 + BR, BZ - 0.05], { sq: 0.35 });
  if (t < tC - 0.1) {
    c.track('davi', [{ t: 0, p: [5.6, 0, 34.6], ry: 0.5, a: 'idle', e2: 'surprised', s: KID }]);
    c.cam([{ t: 0, p: [4.4, 2.0, 30.6], l: [7.6, 1.4, 37.6], f: 46 }, { t: c.dur, p: [4.7, 1.95, 31.2], l: [7.6, 1.4, 37.6], f: 46 }]);
    big(c, 'NA GARAGEM…', 'white', 0.1, c.dur, 300, 60);
  } else {
    hideAll(c, ['amadeu']);
    c.cam([{ t: tC - 0.1, p: [8.9, 1.75, 35.3], l: [8.1, 1.75, 38.5], f: 46 }, { t: c.dur, p: [8.8, 1.75, 35.7], l: [8.1, 1.75, 38.5], f: 46 }]);
    st(c, '🧵 COSTURANDO', tC, 300, 90);
  }
};

SHOTS.s06 = (c) => {
  const t = c.t; const tF = c.at('furavam'); scene(c); hideAll(c, []); const Z = 26.2;
  const k = clamp((t - 0.1) / 0.5); const sq = ease.io(prog(t, tF, tF + 0.7));
  ball(c, k < 1 ? arc([3.6, 1.6, Z], [WX + 0.62, 0.92, Z], k, 0.8) : [WX + 0.62, 0.92 - sq * 0.25, Z], { sq: sq * 0.8, rot: k < 1 ? t * 8 : 4 });
  c.cam([{ t: 0, p: [WX + 2.6, 1.3, Z - 1.4], l: [WX + 0.6, 0.75, Z], f: 44 }, { t: c.dur, p: [WX + 2.2, 1.2, Z - 1.1], l: [WX + 0.6, 0.75, Z], f: 44 }]);
  if (t > tF) { c.sfx('zip', tF, 0.5); st(c, 'PSSSSS… 💨', tF, 300, 90); }
  big(c, '🌹 ESPINHOS', 'red', 0.15, c.dur, 620, 56);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tS = c.at('sapateiro'); const tE = c.at('escondido'); scene(c, { lamp: true }); hideAll(c, ['davi', 'amadeu']); shelf(c, 10);
  ball(c, [BX + 0.25, BY + 0.04 + BR, BZ - 0.05], { sq: t < tE ? 0.2 : 0 });
  c.track('amadeu', [{ t: 0, p: AM_B, ry: PI - 0.55, a: t < tE ? 'write' : 'point', e2: t < tE ? 'happy' : 'smirk', hold: t < tE ? 'needle' : null, over: t < tE ? {} : { rsx: 2.6, rel: 2.2, rsz: 0.2 } }]);
  c.track('davi', [{ t: 0, p: [6.75, 0, 37.0], ry: PI / 2 + 0.25, a: 'idle', e2: 'surprised', s: KID }]);
  c.cam([{ t: 0, p: [8.5, 2.0, 32.4], l: [7.45, 1.6, 37.6], f: 46 }, { t: c.dur, p: [8.4, 2.0, 32.9], l: [7.45, 1.6, 37.6], f: 46 }]);
  if (t > tS) big(c, '👞 SAPATEIRO', 'gold', tS, tE, 300, 60);
  if (t > tE - 0.1) c.bubble(c.CH.amadeu, 'Shhh… é surpresa! 🤫', tE - 0.1, c.dur, [0, 2.15, 0]);
};

SHOTS.s08 = (c) => {
  const t = c.t; const tC = c.at('cada criança'); const tK = c.at('costurada'); scene(c);
  if (t < tC + 0.5) {
    hideAll(c, ['lia']);
    KGZ.forEach((z, i) => { if (i !== 0 || t < tC + 0.2) ball(c, [-4.0, BR + 0.06, z], { bow: true }); });
    c.track('lia', [{ t: 0, p: [-7.0, 0, 24], ry: PI / 2, a: 'walk', e2: 'happy', s: KID }, { t: tC + 0.1, p: [-4.95, 0, 24], ry: PI / 2, a: 'walk', e2: 'surprised', s: KID }, { t: tC + 0.25, p: [-4.95, 0, 24], ry: PI / 2, a: 'cheer', e2: 'happy', s: KID, hold: t > tC + 0.2 ? 'ball' : null }]);
    c.cam([{ t: 0, p: [0.2, 2.0, 19.6], l: [-4.6, 1.2, 25.0], f: 48 }, { t: c.dur, p: [-0.4, 1.9, 20.4], l: [-4.8, 1.2, 25.0], f: 48 }]);
    st(c, '🎄 MANHÃ DE NATAL', 0.05, 300, 84); c.sfx('twinkle', 0.05, 0.5);
  } else {
    hideAll(c, ['davi', 'caio']);
    c.track('davi', [{ t: 0, p: [-3.2, 0, 31.2], ry: 2.13, a: 'cheer', e2: 'happy', s: KID }]);
    c.track('caio', [{ t: 0, p: [-3.5, 0, 32.9], ry: 2.3, a: 'idle', e2: 'happy', s: KID }]);
    const dv = c.CH.davi.root.position; ball(c, [dv.x + 0.08, 2.05 + Math.abs(Math.sin(t * 7)) * 0.11, dv.z - 0.05], { bow: true, rot: 0 });
    ball(c, [-3.5 + 0.3, 0.78, 32.9 - 0.2], { bow: true });
    c.cam([{ t: tC + 0.5, p: [1.0, 1.75, 29.0], l: [-3.3, 1.6, 32.0], f: 46 }, { t: c.dur, p: [0.6, 1.7, 29.4], l: [-3.3, 1.6, 32.0], f: 46 }]);
    if (t > tK) { st(c, 'COSTURADA E CHEIA ✅', tK, 300, 74); c.sfx('cheer', tK, 0.35); }
  }
};

SHOTS.s09 = (c) => {
  const t = c.t; const tS = c.at('sumido'); const gone = t > tS - 0.2; scene(c, { roses: false, gate: 1 }); hideAll(c, ['amadeu', 'davi']);
  c.track('amadeu', [{ t: 0, p: [5.4, 0, 29.8], ry: 0.73, a: 'idle', e2: 'happy', hold: 'hoe' }]);
  c.track('davi', [{ t: 0, p: [4.6, 0, 31.0], ry: 2.55, a: 'idle', e2: 'surprised', s: KID }]);
  c.cam([{ t: 0, p: [8.8, 2.0, 33.6], l: [5.0, 1.5, 30.4], f: 46 }, { t: c.dur, p: [8.6, 1.95, 33.5], l: [5.0, 1.5, 30.4], f: 46 }]);
  big(c, 'NO DIA SEGUINTE', 'white', 0.05, c.dur, 300, 60);
  if (gone) st(c, 'SEM ROSEIRAS 🌹❌', tS - 0.2, 430, 80);
};

SHOTS.s10 = (c) => {
  const t = c.t; const tG = c.at('virou o goleiro'); scene(c, { roses: false, goal: true }); hideAll(c, ['amadeu', 'davi', 'lia', 'caio']);
  const tc = 0.9; const caught = t > tc;
  c.track('amadeu', [{ t: 0, p: [0, 0, 44.6], ry: PI, a: caught ? (t > tG ? 'cheer' : 'carryidle') : 'carryidle', e2: caught ? 'happy' : 'surprised' }]);
  c.track('davi', [{ t: 0, p: [-0.6, 0, 40.4], ry: 0.1, a: t < 0.35 ? 'run' : 'point', e2: 'happy', s: KID }]);
  c.track('lia', [{ t: 0, p: [-2.0, 0, 41.6], ry: 0.6, a: caught ? 'clap' : 'idle', e2: 'happy', s: KID }]);
  c.track('caio', [{ t: 0, p: [1.9, 0, 41.6], ry: -0.7, a: caught ? 'cheer' : 'idle', e2: 'happy', s: KID }]);
  const k = clamp((t - 0.35) / (tc - 0.35)); const am = c.CH.amadeu.root.position;
  ball(c, !caught ? arc([-0.5, BR, 40.8], [0.0, 1.2, 44.2], k, 0.6) : (t > tG ? [am.x, 2.65 + Math.abs(Math.sin(t * 7)) * 0.15, am.z] : [0.0, 1.2, 44.15]), { rot: caught ? 0 : t * 9 });
  if (t > 0.35) c.sfx('hit', 0.35, 0.5);
  c.cam([{ t: 0, p: [1.1, 1.9, 38.4], l: [0, 1.6, 44.4], f: 46 }, { t: c.dur, p: [0.9, 1.9, 39.0], l: [0, 1.6, 44.4], f: 46 }]);
  if (t > tG) { st(c, 'GOLEIRO DA RUA 🧤', tG, 300, 84); c.sfx('cheer', tG, 0.4); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
