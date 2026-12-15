// SHORT: "Todo mês ela comprava um bolo de aniversário com um nome diferente…" — Roblox, 1080x1920.
// Padaria = `bakery` (balcão z=−1,4, tampo y≈1,13; a parte lisa do balcão fica em x 0..2,5; confeiteiro atrás em z≈−2,3; cliente na frente em z≈−0,42).
// ABRIGO = sala montada aqui dentro do env bakery, em x=40 (GX): parede do fundo z=−3, mesa de festa em (GX,·,−0,4) (tampo y=0,8), bandeirinhas e balões; sem parede em +z.
// Bolo: grupo com nome de verdade (canvas) na frente e em cima — cake(c, nome, {p, s, box 0..1 tampa}).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  alzira: { female: true, shirt: 0xb06ad0, pants: 0x4a3f6b, skin: 'brown', hair: 'bun', hairColor: 0xe2e2e2, sleeves: 'long', glasses: true },
  rubens: { shirt: 0xffffff, pants: 0x2b2d42, skin: 'tan', hair: 'short', hairColor: 0x4a3220, sleeves: 'short', vest: 0xd6455a, hat: 'chef', beard: 0x4a3220 },
  miguel: { shirt: 0x3a86ff, pants: 0x34344a, skin: 'dark', hair: 'curly', hairColor: 0x111111, sleeves: 'short', scale: 0.56 },
  sofia: { female: true, shirt: 0xff6b9d, pants: 0x5a3f8a, skin: 'light', hair: 'pony', hairColor: 0x6b4423, sleeves: 'short', scale: 0.56 },
  kaua: { shirt: 0xffb020, pants: 0x2a6f5a, skin: 'brown', hair: 'short', hairColor: 0x1e1410, sleeves: 'short', scale: 0.6 },
};
const GX = 40, TOP = 1.13, CZ = -1.4;
const ALZ = [1.0, 0, -0.35], RUB = [1.0, 0, -2.35], CK = [1.0, TOP, -1.35];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- bolos ----------
const CAKES = {};
const COL = { 'KAUÃ': [0x7cc6ff, '#1d4e89'], 'SOFIA': [0xffb3cf, '#a01a55'], 'MIGUEL': [0xa8e6a1, '#1a6a2a'], 'ALZIRA': [0xe3c4ff, '#5a1a8a'] };
function cake(c, name, o) {
  let k = CAKES[name]; const T = c.THREE;
  if (!k) {
    const g = new T.Group(); const [cc, ink] = COL[name]; const L = (col, b) => b ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
    const add = (geo, m, x, y, z) => { const me = new T.Mesh(geo, m); me.position.set(x, y, z); g.add(me); return me; };
    add(new T.BoxGeometry(0.74, 0.03, 0.56), L(0xe8c98a), 0, 0.015, 0);
    add(new T.BoxGeometry(0.64, 0.26, 0.46), L(cc), 0, 0.16, 0); add(new T.BoxGeometry(0.66, 0.05, 0.48), L(0xffffff), 0, 0.3, 0);
    const tex = (w, h, fs) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = ink; x.font = `900 ${fs}px Inter, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, w / 2, h / 2 + fs * 0.05); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    const front = add(new T.PlaneGeometry(0.6, 0.2), new T.MeshBasicMaterial({ map: tex(768, 256, 170) }), 0, 0.15, 0.235);
    const back = add(new T.PlaneGeometry(0.6, 0.2), front.material, 0, 0.15, -0.235); back.rotation.y = PI;
    const top = add(new T.PlaneGeometry(0.58, 0.38), new T.MeshBasicMaterial({ map: tex(768, 512, 170) }), 0, 0.327, 0); top.rotation.x = -PI / 2;
    for (let i = 0; i < 10; i++) for (const s of [-1, 1]) add(new T.SphereGeometry(0.028, 8, 6), L(i % 2 ? 0xffffff : cc), -0.3 + i * 0.0667, 0.335, s * 0.225);
    const fl = []; for (let i = 0; i < 3; i++) { add(new T.CylinderGeometry(0.012, 0.012, 0.12, 8), L([0xff5a5f, 0xffd23f, 0x3a86ff][i]), -0.2 + i * 0.2, 0.39, -0.17); const f = add(new T.SphereGeometry(0.02, 8, 6), L(0xffb020, true), -0.2 + i * 0.2, 0.475, -0.17); f.scale.y = 1.8; fl.push(f); }
    c.ENV.bakery.g.add(g); k = CAKES[name] = { g, fl };
  }
  k.g.visible = true; k.g.position.set(...o.p); k.g.rotation.set(0, o.ry || 0, 0); k.g.scale.setScalar(o.s ?? 0.9); k.fl.forEach((f, i) => { f.visible = o.lit !== false; f.scale.y = 1.8 + 0.4 * Math.sin(c.t * 15 + i); }); return k;
}
// caixa de papelão branca (tampa sobe e some pra trás)
let BX = null;
function boxOn(c, p, open, s = 0.9) { const T = c.THREE;
  if (!BX) { const g = new T.Group(); const L = (col) => new T.MeshLambertMaterial({ color: col }); const side = new T.Group(); g.add(side);
    const add = (gg, w, h, d, col, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), L(col)); m.position.set(x, y, z); gg.add(m); };
    const lid = new T.Group(); g.add(lid); add(lid, 0.86, 0.62, 0.68, 0xfdfdfd, 0, 0.31, 0); add(lid, 0.1, 0.64, 0.7, 0xe0455a, 0, 0.31, 0); add(lid, 0.88, 0.64, 0.1, 0xe0455a, 0, 0.31, 0); add(lid, 0.3, 0.1, 0.14, 0xe0455a, 0, 0.67, 0);
    c.ENV.bakery.g.add(g); BX = { g, lid }; }
  BX.g.visible = true; BX.g.position.set(...p); BX.g.scale.setScalar(s); BX.lid.position.set(0, open * 1.6, 0); BX.lid.visible = open < 0.98; }

// ---------- abrigo ----------
let AB = null;
function abrigo(c) {
  if (AB) return AB; const T = c.THREE; const g = new T.Group(); c.ENV.bakery.g.add(g); g.position.x = GX;
  const box = (w, h, d, col, x, y, z, basic, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(9, 0.1, 9, 0xd9b48a, 0, -0.05, 1.5); box(9, 7, 0.2, 0xd6f0fb, 0, 3.5, -3.1); box(0.2, 7, 14, 0xffe6b0, -4.5, 3.5, 4); box(0.2, 7, 14, 0xffe6b0, 4.5, 3.5, 4); box(9, 7, 0.2, 0xffe6b0, 0, 3.5, 9); box(1.6, 2.5, 0.1, 0x8a5a32, 0.3, 1.25, 8.87); box(9, 0.1, 6, 0xd9b48a, 0, -0.05, 8); box(9, 0.9, 0.06, 0x7cc67a, 0, 0.45, -2.97);
  // placa
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 200; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 200); x.fillStyle = '#e0455a'; x.font = '900 110px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('ABRIGO GIRASSOL', 512, 138); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace;
  const pl = new T.Mesh(new T.PlaneGeometry(3.6, 0.7), new T.MeshBasicMaterial({ map: tx })); pl.position.set(0, 2.95, -2.97); g.add(pl);
  // bandeirinhas
  const cols = [0xff5a5f, 0xffd23f, 0x3a86ff, 0x2ecc71, 0xb06ad0]; for (let i = 0; i < 17; i++) { const m = new T.Mesh(new T.ConeGeometry(0.15, 0.28, 3), new T.MeshLambertMaterial({ color: cols[i % 5] })); m.rotation.x = PI; m.scale.z = 0.15; m.position.set(-4 + i * 0.5, 2.35 - 0.25 * Math.sin((i % 8) / 8 * PI), -2.9); g.add(m); }
  // desenhos na parede
  [[-3.2, 0xfff3b0], [-2.5, 0xffc8dd], [2.6, 0xcaffbf], [3.3, 0xa0c4ff]].forEach(([dx, col], i) => { box(0.5, 0.62, 0.03, 0xffffff, dx, 1.55, -2.97); box(0.4, 0.5, 0.035, col, dx, 1.55, -2.965, true); const m = new T.Mesh(new T.CircleGeometry(0.1, 16), new T.MeshBasicMaterial({ color: cols[i] })); m.position.set(dx, 1.6, -2.94); g.add(m); });
  // mesa
  box(2.4, 0.06, 1.0, 0xffffff, 0, 0.78, -0.4); box(2.42, 0.3, 1.02, 0xff8fa3, 0, 0.6, -0.4); for (const sx of [-1.05, 1.05]) for (const sz of [-0.8, 0]) box(0.07, 0.75, 0.07, 0x8a5a32, sx, 0.37, sz);
  // balões
  const bal = []; [[-2.9, 0], [-3.2, 1], [-2.6, 2], [2.9, 3], [3.2, 4], [2.6, 0]].forEach(([bx, k], i) => { const b = new T.Group(); const s = new T.Mesh(new T.SphereGeometry(0.22, 14, 12), new T.MeshLambertMaterial({ color: cols[k] })); s.scale.y = 1.2; b.add(s); const l = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 1.4, 4), new T.MeshBasicMaterial({ color: 0xffffff })); l.position.y = -0.95; b.add(l); b.position.set(bx, 1.75 + (i % 3) * 0.2, -2.3); g.add(b); bal.push(b); });
  const PLt = new T.PointLight(0xfff4e0, 11, 14, 1.2); PLt.position.set(0, 3.6, 2.6); g.add(PLt);
  AB = { g, bal }; return AB;
}
const bak = (c) => { c.env('bakery'); abrigo(c).g.visible = false; for (const k in CAKES) CAKES[k].g.visible = false; if (BX) BX.g.visible = false; };
const abr = (c) => { bak(c); const a = abrigo(c); a.g.visible = true; a.bal.forEach((b, i) => { b.rotation.z = 0.06 * Math.sin(c.t * 1.5 + i); }); };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['alzira', 'rubens']); const tN = c.at('sempre com um nome');
  c.track('alzira', [{ t: 0, p: [1.0, 0, 1.6], ry: PI, a: 'walk', e2: 'happy' }, { t: 1.2, p: ALZ, ry: PI, a: 'idle', e2: 'happy' }]);
  c.track('rubens', [{ t: 0, p: RUB, ry: 0, a: 'idle', e2: 'happy' }]);
  cake(c, 'KAUÃ', { p: CK }); c.sfx('door', 0.1, 0.5);
  if (t < tN - 0.1) { c.frame([1.0, 0, -0.9], { yaw: 0.95, d: 4.6, h: 1.5, up: 0.35, f: 48, to: { d: 4.2 } }); big(c, '🎂 TODO MÊS', 'gold', 0.1, tN - 0.1, 300, 64); }
  else { c.cam([{ t: tN - 0.1, p: [1.2, 2.0, 0.95], l: [1.0, 1.5, -1.35], f: 46 }, { t: c.dur, p: [1.15, 1.95, 0.7], l: [1.0, 1.5, -1.35], f: 46 }]); hideAll(c, ['rubens']); st(c, 'OUTRO NOME 🤔', tN + 0.1, 130, 92, '#ffd23f'); c.sfx('pop', tN, 0.5); }
};
SHOTS.s02 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['rubens']); const a = c.at('Em abril'), m = c.at('Em maio');
  const i = t < a - 0.05 ? 0 : t < m - 0.05 ? 1 : 2; const n = ['KAUÃ', 'SOFIA', 'MIGUEL'][i], t0 = [0, a - 0.05, m - 0.05][i];
  c.track('rubens', [{ t: 0, p: RUB, ry: 0.1 - i * 0.1, a: i === 2 ? 'think' : 'idle', e2: ['happy', 'neutral', 'surprised'][i] }]);
  cake(c, n, { p: CK, s: 0.9 * (1 + 0.15 * (1 - ease.oo(prog(t, t0, t0 + 0.25)))) });
  c.cam([{ t: t0, p: [1.05, 2.0, 0.95], l: [1.0, 1.52, -1.5], f: 46 }, { t: t0 + 1.6, p: [1.05, 1.95, 0.75], l: [1.0, 1.52, -1.5], f: 46 }]);
  st(c, ['🎂 MARÇO', '🎂 ABRIL', '🎂 MAIO'][i], t0, 130, 110, ['#7cc6ff', '#ffb3cf', '#a8e6a1'][i]); c.sfx('pop', t0 + 0.02, 0.5);
};
SHOTS.s03 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['alzira', 'rubens']); const tQ = c.at('a senhora tem');
  c.track('rubens', [{ t: 0, p: RUB, ry: 0, a: 'think', e2: 'deadpan' }, { t: tQ, p: RUB, ry: 0, a: 'shrug', e2: 'surprised' }]);
  c.track('alzira', [{ t: 0, p: ALZ, ry: PI, a: 'idle', e2: 'happy' }]);
  cake(c, 'MIGUEL', { p: [0.15, TOP, -1.35] });
  if (t < tQ - 0.1) { c.frame('rubens', { yaw: 0.55, d: 3.4, h: 1.75, up: 0.15, f: 46, to: { d: 3.1 } }); big(c, '👨‍🍳 SEU RUBENS', 'white', 0.1, tQ - 0.1); }
  else { c.frame('rubens', { yaw: 0.45, d: 3.0, h: 1.7, up: 0.2, f: 48, t0: tQ, to: { d: 2.7 } }); big(c, '“QUANTOS NETOS?!”', 'gold', tQ, c.dur, 300, 62); }
};
SHOTS.s04 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['alzira', 'rubens']); const tN = c.at('nenhum'), tV = c.at('Vem comigo');
  c.track('alzira', [{ t: 0, p: ALZ, ry: PI, a: 'idle', e2: 'happy' }, { t: tV, p: ALZ, ry: PI, a: 'wave', e2: 'happy' }]);
  c.track('rubens', [{ t: 0, p: RUB, ry: 0, a: 'idle', e2: 'surprised' }]);
  cake(c, 'MIGUEL', { p: [0.15, TOP, -1.35] });
  if (t < tV - 0.05) { c.frame('alzira', { yaw: -0.6, d: 3.0, h: 1.6, up: 0.2, f: 46, to: { d: 2.7 } }); st(c, 'NENHUM', tN, 300, 130, '#ff6b6b'); c.sfx('boom', tN, 0.4); }
  else { c.frame([1.0, 0, -1.2], { yaw: 0.95, d: 4.6, h: 1.5, up: 0.35, f: 48 }); big(c, '👋 VEM COMIGO', 'gold', tV, c.dur); }
};
const TC = [GX, 0.81, -0.4];
SHOTS.s05 = (c) => {
  const t = c.t; abr(c); hideAll(c, ['alzira', 'rubens', 'miguel', 'sofia', 'kaua']); const tA = c.at('até um abrigo');
  const k = clamp(t / (c.dur * 0.75)); const rz = lerp(4.6, 1.7, k);
  const w = k < 1 ? 'carry' : 'carryidle';
  c.track('rubens', [{ t: 0, p: [GX + 0.75, 0, 5.8], ry: PI, a: 'carry', e2: 'neutral' }, { t: c.dur * 0.75, p: [GX + 0.75, 0, 3.4], ry: PI, a: 'carryidle', e2: 'surprised' }]);
  c.track('alzira', [{ t: 0, p: [GX - 0.95, 0, 5.6], ry: PI, a: 'walk', e2: 'happy' }, { t: c.dur * 0.75, p: [GX - 0.95, 0, 3.2], ry: PI, a: 'wave', e2: 'happy' }]);
  const rp = lerp(5.8, 3.4, k); cake(c, 'MIGUEL', { p: [GX + 0.75, 0.98, rp - 0.62], s: 0.8, ry: PI });
  c.track('miguel', [{ t: 0, p: [GX, 0, -1.5], ry: 0, a: 'cheer', e2: 'happy' }]); c.track('sofia', [{ t: 0, p: [GX - 1.0, 0, -1.5], ry: 0, a: 'cheer', e2: 'happy' }]); c.track('kaua', [{ t: 0, p: [GX + 1.0, 0, -1.5], ry: 0, a: 'cheer', e2: 'happy' }]);
  if (t < tA - 0.1) c.frame([GX, 0, rp - 0.2], { yaw: PI + 0.2, d: 3.6, h: 1.4, up: 0.4, f: 58 });
  else { c.cam([{ t: tA - 0.1, p: [GX - 0.5, 2.9, 7.6], l: [GX - 0.1, 1.1, -2], f: 50 }, { t: c.dur, p: [GX - 0.2, 2.7, 6.6], l: [GX + 0.1, 1.5, -2], f: 52 }]); big(c, '🏠 UM ABRIGO DE CRIANÇAS', 'white', tA, c.dur, 220, 50); c.sfx('cheer', tA + 0.2, 0.35); }
};
const party = (c, o = {}) => { c.track('miguel', [{ t: 0, p: [GX, 0, -1.35], ry: 0, a: o.m ?? 'clap', e2: o.me ?? 'happy' }]); c.track('sofia', [{ t: 0, p: [GX - 0.95, 0, -1.3], ry: 0.25, a: 'clap', e2: 'happy' }]); c.track('kaua', [{ t: 0, p: [GX + 0.95, 0, -1.3], ry: -0.25, a: 'cheer', e2: 'happy' }]);
  for (let i = 0; i < 4; i++) c.mini(i, { p: [GX - 2.4 + i * 1.6, 0, -2.2], ry: 0, a: i % 2 ? 'cheer' : 'clap', e: 'happy', s: 0.52 + (i % 2) * 0.06 }); };
SHOTS.s06 = (c) => {
  const t = c.t; abr(c); hideAll(c, ['miguel', 'sofia', 'kaua', 'alzira']); const tS = c.at('sem bolo');
  party(c, { m: 'cheer' }); cake(c, 'MIGUEL', { p: TC, s: 1.0 }); c.track('alzira', [{ t: 0, p: [GX + 2.1, 0, -0.5], ry: -PI / 2, a: 'clap', e2: 'happy' }]);
  if (t < tS - 0.1) { c.cam([{ t: 0, p: [GX - 0.3, 1.9, 3.0], l: [GX, 0.72, -1.0], f: 46 }, { t: tS, p: [GX - 0.2, 1.8, 2.6], l: [GX, 0.72, -1.0], f: 46 }]); big(c, '🎉 AQUI, NINGUÉM…', 'gold', 0.1, tS - 0.1); }
  else { c.cam([{ t: tS - 0.1, p: [GX + 0.2, 1.75, 1.7], l: [GX, 0.7, -0.9], f: 46 }, { t: c.dur, p: [GX + 0.1, 1.7, 1.4], l: [GX, 0.7, -0.9], f: 46 }]); st(c, 'SEM BOLO! 🎂', tS, 70, 100, '#a8e6a1'); c.sfx('tada', tS, 0.4); }
};
SHOTS.s07 = (c) => {
  const t = c.t; abr(c); hideAll(c, ['alzira', 'rubens', 'miguel', 'sofia', 'kaua']); const tB = c.at('Ela baixou'), tE = c.at('eu cresci'), tN = c.at('Nunca tive');
  party(c); cake(c, 'MIGUEL', { p: TC, s: 1.0 });
  const A = [GX + 0.55, 0, 2.3], R = [GX - 0.75, 0, 2.3];
  c.track('rubens', [{ t: 0, p: R, ry: PI / 2 - 0.5, a: 'talk', e2: 'happy' }, { t: tB, p: R, ry: PI / 2 - 0.5, a: 'idle', e2: 'neutral' }, { t: tN, p: R, ry: PI / 2 - 0.5, a: 'idle', e2: 'sad' }]);
  c.track('alzira', [{ t: 0, p: A, ry: -PI / 2 + 0.5, a: 'idle', e2: 'happy' }, { t: tB, p: A, ry: -PI / 2 + 0.7, a: 'lookdown', e2: 'sad' }, { t: tN, p: A, ry: -PI / 2 + 0.9, a: 'idle', e2: 'sad' }]);
  if (t < tB - 0.05) { c.frame([GX - 0.1, 0, 2.3], { yaw: 0, d: 4.2, h: 1.5, up: 0.2, f: 48 }); big(c, '“E A SENHORA, FAZ QUANDO?”', 'white', 0.1, tB - 0.05, 300, 48); }
  else if (t < tN - 0.05) { c.frame('alzira', { yaw: 0.2, d: 3.0, h: 1.5, up: 0.1, f: 46, t0: tB, t1: tN, to: { d: 2.7 } }); big(c, '🏠 CRESCI NUM ABRIGO', 'blue', tE, tN - 0.05, 160, 54); }
  else { c.frame('alzira', { yaw: -0.3, d: 3.2, h: 1.6, up: 0.1, f: 44, t0: tN, to: { d: 2.8 } }); st(c, '💔 NUNCA TEVE UM', tN + 0.2, 130, 88, '#9fd0ff'); c.sfx('pad', tN, 0.35); }
};
SHOTS.s08 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['alzira', 'rubens']); const tA = c.at('Seu Rubens abriu');
  c.track('alzira', [{ t: 0, p: [1.0, 0, 1.4], ry: PI, a: 'walk', e2: 'neutral' }, { t: 1.1, p: ALZ, ry: PI, a: 'idle', e2: 'neutral' }, { t: tA - 0.05, p: ALZ, ry: PI, a: 'idle', e2: 'neutral' }, { t: tA - 0.04, p: [0.1, 0, -0.35], ry: PI - 0.3, a: 'idle', e2: 'neutral' }]);
  c.track('rubens', [{ t: 0, p: RUB, ry: 0, a: 'idle', e2: 'smirk' }, { t: tA + 0.3, p: RUB, ry: 0, a: 'idle', e2: 'happy' }]);
  boxOn(c, CK, 0);
  if (t < tA - 0.05) { c.frame([1.0, 0, -0.9], { yaw: 0.95, d: 4.6, h: 1.5, up: 0.35, f: 48, to: { d: 4.2 } }); big(c, '⏩ NO MÊS SEGUINTE', 'gold', 0.1, tA - 0.05); c.sfx('door', 0.1, 0.5); }
  else { c.frame('rubens', { yaw: 0.45, d: 3.5, h: 1.75, up: 0.35, f: 46, t0: tA, to: { d: 3.1 } }); big(c, '📦 O NOME DE HOJE…', 'white', tA + 0.1, c.dur, 220, 54); c.sfx('riser', tA, 0.35); }
};
SHOTS.s09 = (c) => {
  const t = c.t; bak(c); hideAll(c, ['alzira', 'rubens', 'miguel', 'sofia', 'kaua']); const tN = c.at('Alzira') - 0.1; const tR = tN + 1.1;
  const op = ease.io(prog(t, 0.15, Math.max(0.9, tN - 0.1)));
  cake(c, 'ALZIRA', { p: CK }); if (op < 0.98) boxOn(c, CK, op);
  c.track('rubens', [{ t: 0, p: [2.25, 0, -2.4], ry: -0.4, a: 'idle', e2: 'happy' }, { t: tN, p: [2.25, 0, -2.4], ry: -0.4, a: 'clap', e2: 'happy' }]);
  c.track('alzira', [{ t: 0, p: ALZ, ry: PI, a: 'idle', e2: 'surprised' }, { t: tR, p: [0.15, 0, -0.2], ry: PI * 0.4, a: 'idle', e2: 'surprised' }, { t: tR + 0.9, p: [0.15, 0, -0.2], ry: PI * 0.3, a: 'idle', e2: 'happy' }]);
  const up = (i) => ease.oo(prog(t, tR + i * 0.1, tR + 0.35 + i * 0.1));
  c.track('miguel', [{ t: 0, p: [0.7, 0.45 * up(0) - 0.7 * (1 - up(0)), -2.4], ry: 0.1, a: 'cheer', e2: 'happy' }]);
  c.track('sofia', [{ t: 0, p: [-0.15, 0.45 * up(1) - 0.7 * (1 - up(1)), -2.4], ry: 0.3, a: 'cheer', e2: 'happy' }]);
  c.track('kaua', [{ t: 0, p: [1.3, 0.4 * up(2) - 0.7 * (1 - up(2)), -2.9], ry: 0, a: 'cheer', e2: 'happy' }]);
  if (t < tR) { hideAll(c, ['rubens']); c.cam([{ t: 0, p: [1.05, 2.1, 0.75], l: [1.0, 1.5, -1.4], f: 46 }, { t: tR, p: [1.02, 1.95, 0.2], l: [1.0, 1.43, -1.4], f: 46 }]); if (t > tN) st(c, 'ALZIRA 💜', tN, 150, 130, '#e3c4ff'); c.sfx('twinkle', tN, 0.5); }
  else { c.cam([{ t: tR, p: [1.5, 2.2, 2.7], l: [0.42, 1.1, -1.5], f: 50 }, { t: c.dur, p: [1.4, 2.1, 2.1], l: [0.42, 1.1, -1.5], f: 50 }]); st(c, '🎉 SURPRESA!', tR, 150, 110, '#ffd23f'); c.sfx('cheer', tR, 0.5);
    for (let i = 0; i < 40; i++) { const x = (i * 137) % 1080, y = ((i * 211) % 900 + (t - tR) * (300 + (i % 5) * 60)) % 1100; c.ui(`<div class="abs" style="left:${x}px;top:${y}px;width:16px;height:24px;background:${['#ff5a5f', '#ffd23f', '#3a86ff', '#2ecc71', '#b06ad0'][i % 5]};transform:rotate(${i * 40 + t * 200}deg)"></div>`); } }
};
