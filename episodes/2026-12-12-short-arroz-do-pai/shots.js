// SHORT: "Ele ligava pro pai todo dia pra perguntar como faz arroz…" — Roblox, 1080x1920.
// Sala dos pais = `house` (sofá em z≈2,2 virado pra TV em z=−5,5; pai à esquerda, mãe à direita).
// Cozinha do Pedro = grupo montado aqui dentro do env house, em x=40: ilha com fogão em (GX−0.6, ·, −0.6) (Pedro atrás, olhando +z),
//   mesa de jantar arrumada em (GX+1.9, ·, 0.9), porta na parede da direita (x=GX+3.5, z 0.9..2.1). Sem parede em +z.
// A ligação é um cartão em HTML (call()) no alto da tela, acima do rosto.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  pedro: { shirt: 0x2f6fb5, pants: 0x2b2d42, skin: 'tan', hair: 'short', hairColor: 0x2a1a0e, sleeves: 'short', vest: 0xf4f4f4 },
  dirceu: { shirt: 0xc9a46a, pants: 0x4a4a52, skin: 'tan', hair: 'short', hairColor: 0xd8d8d8, glasses: true, sleeves: 'long' },
  celia: { female: true, shirt: 0xb5547a, pants: 0x3a3f6b, skin: 'tan', hair: 'bun', hairColor: 0xcfcfcf, sleeves: 'long' },
  lu: { female: true, shirt: 0xf2c94c, pants: 0x2a6f5a, skin: 'tan', hair: 'long', hairColor: 0x2a1a0e, sleeves: 'short' },
};
const GX = 40;
const SY = 0.56;                       // sentado no sofá
const DAD = [-0.6, SY, 2.15], MOM = [0.75, SY, 2.15];
const PED = [GX - 0.3, 0, -1.45];      // Pedro atrás da ilha
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const PH = { rsx: 1.0, rel: 2.1, rsz: 0.55 };   // braço do celular na orelha (sentado)

// ---------- ligação (cartão no alto) ----------
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const call = (c, o = {}) => {
  const t = c.t; const t0 = o.t0 ?? 0; if (t < t0 || t > (o.t1 ?? 99)) return; const k = ease.oo(prog(t, t0, t0 + 0.25));
  const sec = typeof o.sec === 'function' ? o.sec(t) : (o.sec ?? 0) + (t - t0);
  c.ui(`<div class="abs" style="left:190px;right:190px;top:${o.top ?? 80}px;border-radius:40px;background:#0f1218;border:7px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6);padding:22px 28px;display:flex;align-items:center;gap:22px;opacity:${k};transform:scale(${0.88 + 0.12 * k})">
   <div style="width:96px;height:96px;border-radius:50%;background:${o.bg ?? '#f2c94c'};display:flex;align-items:center;justify-content:center;font-size:58px">${o.avatar ?? '👴'}</div>
   <div style="color:#fff;font-weight:900;font-size:44px;line-height:1.1">${o.name ?? 'Pai'}<br><span style="font-size:34px;color:#4fe08a">📞 ${o.end ? 'chamada encerrada' : 'em ligação'} · ${mmss(sec)}</span></div></div>`);
};
const steps = (c, rows, top = 330) => {   // receita do pai (linhas aparecem no tempo)
  const t = c.t; let h = `<div class="abs" style="left:150px;right:150px;top:${top}px;display:flex;flex-direction:column;gap:12px;align-items:center">`;
  for (const [tx, t0] of rows) { if (t < t0) continue; const a = ease.oo(prog(t, t0, t0 + 0.25)); h += `<div class="chip white" style="position:relative;font-size:40px;padding:10px 28px;border-radius:16px;opacity:${a};transform:translateY(${(1 - a) * 20}px)">${tx}</div>`; }
  c.ui(h + '</div>');
};

// ---------- luzes quentes da casa ----------
let LIT = null;
function lights(c) {
  if (LIT) return LIT; const T = c.THREE; const g = c.ENV.house.g;
  const L = new T.PointLight(0xffc98a, 2.4, 8, 1.3); L.position.set(-0.9, 2.4, 0.2); g.add(L);
  const L2 = new T.PointLight(0xfff0d0, 2.0, 11, 1.4); L2.position.set(GX, 3.0, 0.5); g.add(L2);
  LIT = { L, L2 }; return LIT;
}

// ---------- cozinha do Pedro ----------
let K = null;
function kitchen(c) {
  if (K) return K; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const box = (w, h, d, col, x, y, z, basic, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  const cyl = (r1, r2, h, col, x, y, z, basic, seg = 20) => { const m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  // piso xadrez
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#d9d4c7' : '#f4f1ea'; x.fillRect(i * 32, j * 32, 32, 32); }
  const ft = new T.CanvasTexture(cv); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(3, 3);
  const fl = new T.Mesh(new T.PlaneGeometry(7, 7), new T.MeshLambertMaterial({ map: ft })); fl.rotation.x = -PI / 2; fl.position.set(GX, 0.005, 0); g.add(fl);
  const wall = 0xd6e6e0;
  box(7, 3.4, 0.2, wall, GX, 1.7, -3.3); box(0.2, 3.4, 7, wall, GX - 3.5, 1.7, 0); box(7, 0.2, 7, 0xf5f2ea, GX, 3.4, 0);
  // parede da direita com porta (vão z 0.9..2.1)
  box(0.2, 3.4, 4.2, wall, GX + 3.5, 1.7, -1.2); box(0.2, 3.4, 1.4, wall, GX + 3.5, 1.7, 2.8); box(0.2, 1.0, 1.2, wall, GX + 3.5, 2.9, 1.5);
  box(0.24, 0.1, 1.3, 0xffffff, GX + 3.5, 2.4, 1.5); box(0.24, 2.4, 0.08, 0xffffff, GX + 3.5, 1.2, 0.88); box(0.24, 2.4, 0.08, 0xffffff, GX + 3.5, 1.2, 2.12);
  const door = new T.Group(); door.position.set(GX + 3.5, 0, 2.08); g.add(door); box(0.08, 2.35, 1.15, 0x7a4a26, -0.05, 1.18, -0.58, false, door);
  // azulejo da parede do fundo + bancada + armários
  box(6.8, 0.8, 0.05, 0xffffff, GX, 1.4, -3.18);
  box(5.2, 0.95, 0.65, 0x3a4a5a, GX - 0.6, 0.48, -2.85); box(5.3, 0.06, 0.7, 0xeeeeee, GX - 0.6, 0.98, -2.85);
  box(5.2, 0.8, 0.4, 0x3a4a5a, GX - 0.6, 2.45, -3.0);
  box(0.9, 2.1, 0.7, 0xdadfe6, GX + 2.6, 1.05, -2.85); box(0.05, 0.6, 0.05, 0x888888, GX + 2.2, 1.4, -2.48);   // geladeira
  const win = box(1.4, 0.9, 0.05, 0x16234a, GX - 2.6, 1.95, -3.17, true); box(1.5, 0.08, 0.1, 0xffffff, GX - 2.6, 2.42, -3.15); box(1.5, 0.08, 0.1, 0xffffff, GX - 2.6, 1.48, -3.15);
  // temperos na bancada
  [[0xc0392b, -2.0], [0x27ae60, -1.8], [0xf1c40f, -1.6], [0x8e44ad, -1.4]].forEach(([col, dx]) => cyl(0.06, 0.06, 0.2, col, GX + dx, 1.11, -2.9));
  // ilha com cooktop
  box(2.4, 0.95, 0.9, 0x2f3e4e, GX - 0.6, 0.48, -0.6); box(2.5, 0.06, 1.0, 0xf2f2f2, GX - 0.6, 0.98, -0.6);
  box(0.9, 0.02, 0.6, 0x111111, GX - 1.35, 1.02, -0.6);
  const pan = new T.Group(); pan.position.set(GX - 1.6, 1.03, -0.6); g.add(pan);
  { const m = new T.Mesh(new T.CylinderGeometry(0.26, 0.22, 0.12, 24), new T.MeshLambertMaterial({ color: 0x2a2a2a })); m.position.y = 0.06; pan.add(m);
    const f = new T.Mesh(new T.CylinderGeometry(0.235, 0.235, 0.02, 24), new T.MeshLambertMaterial({ color: 0xf5f0e0 })); f.position.y = 0.11; pan.add(f);
    const h = new T.Mesh(new T.BoxGeometry(0.4, 0.04, 0.06), new T.MeshLambertMaterial({ color: 0x111111 })); h.position.set(-0.42, 0.08, 0); pan.add(h); }
  cyl(0.2, 0.2, 0.3, 0xb0b6bd, GX - 1.1, 1.18, -0.55);   // panela
  cyl(0.21, 0.21, 0.03, 0x8a9096, GX - 1.1, 1.34, -0.55);
  box(0.5, 0.04, 0.35, 0xc8a06a, GX + 0.2, 1.03, -0.55);   // tábua
  [0xe63946, 0x2ecc71, 0xf4a261].forEach((col, i) => { const s = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), new T.MeshLambertMaterial({ color: col })); s.position.set(GX + 0.1 + i * 0.1, 1.08, -0.55); g.add(s); });
  // mesa de jantar arrumada
  const TBX = GX + 1.9, TBZ = 0.9;
  box(1.5, 0.05, 1.0, 0x6b4423, TBX, 0.76, TBZ); for (const sx of [-0.65, 0.65]) for (const sz of [-0.42, 0.42]) box(0.06, 0.74, 0.06, 0x6b4423, TBX + sx, 0.37, TBZ + sz);
  box(1.55, 0.01, 0.5, 0xfdf6e3, TBX, 0.79, TBZ);
  const plates = [];
  for (const sz of [-0.28, 0.28]) {
    cyl(0.17, 0.17, 0.015, 0xffffff, TBX, 0.8, TBZ + sz); cyl(0.09, 0.1, 0.05, 0xf8f4e6, TBX - 0.03, 0.83, TBZ + sz);   // arroz
    cyl(0.06, 0.06, 0.04, 0x8b4a2b, TBX + 0.07, 0.83, TBZ + sz + 0.03);                                              // carne
    for (let i = 0; i < 3; i++) { const s = new T.Mesh(new T.SphereGeometry(0.025, 8, 6), new T.MeshLambertMaterial({ color: [0x2ecc71, 0xe63946, 0xf4a261][i] })); s.position.set(TBX + 0.02 + i * 0.04, 0.84, TBZ + sz - 0.07); g.add(s); }
    cyl(0.03, 0.025, 0.14, 0xcfe8ff, TBX + 0.25, 0.86, TBZ + sz, true);                                             // taça
    plates.push(sz);
  }
  cyl(0.025, 0.025, 0.2, 0xfff6dd, TBX - 0.4, 0.89, TBZ, true); const flame = new T.Mesh(new T.SphereGeometry(0.025, 8, 6), new T.MeshBasicMaterial({ color: 0xffb020 })); flame.scale.y = 1.8; flame.position.set(TBX - 0.4, 1.02, TBZ); g.add(flame);
  cyl(0.05, 0.06, 0.16, 0x4f8bd6, TBX + 0.45, 0.87, TBZ); [0xe63946, 0xffc928, 0xf28dbb].forEach((col, i) => { const s = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshLambertMaterial({ color: col })); s.position.set(TBX + 0.42 + i * 0.03, 1.0 + (i % 2) * 0.04, TBZ - 0.02 + i * 0.02); g.add(s); });
  for (const sx of [-1.0, 1.0]) { box(0.5, 0.05, 0.5, 0x6b4423, TBX + sx, 0.47, TBZ); box(0.05, 0.55, 0.5, 0x6b4423, TBX + sx + Math.sign(sx) * 0.23, 0.75, TBZ); }
  K = { g, win, door, flame, TBX, TBZ }; return K;
}

const house = (c, o = {}) => { c.env('house', { night: !o.day, tv: o.tv ?? !!o.day, tvColor: o.tvColor ?? 0x3a7bd5 }); lights(c); LIT.L.intensity = o.day ? 0.6 : 2.4; const k = kitchen(c); k.door.rotation.y = -(o.door ?? 0) * 1.3; k.flame.scale.y = 1.6 + 0.4 * Math.sin(c.t * 17); };
const steam = (c, k = 0.35) => c.puffs([GX - 1.1, 1.4, -0.55], k, { color: 0xffffff, rise: 0.8, grow: 0.35, spread: 0.3, op: 0.25, speed: 0.5 });

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; house(c); hideAll(c, ['pedro']); steam(c); const tQ = c.at('pai, como faz arroz');
  c.track('pedro', [{ t: 0, p: PED, ry: 0, a: 'idle', e2: 'neutral' }, { t: 1.0, p: PED, ry: 0, a: 'idle', hold: 'phone', over: PH, e2: 'neutral' }, { t: tQ, p: PED, ry: 0.15, a: 'idle', hold: 'phone', over: PH, e2: 'happy' }]);
  if (t < tQ - 0.1) { c.frame('pedro', { yaw: 0.35, d: 6.2, h: 1.5, up: 0.25, f: 48, to: { d: 5.4 } }); big(c, '🕗 TODO DIA · 20H', 'gold', 0.1, tQ - 0.1, 300, 58); c.sfx('phone', 1.0, 0.5); }
  else { c.frame('pedro', { yaw: -0.55, d: 4.4, h: 1.55, up: 0.15, f: 46 }); call(c, { t0: tQ, sec: 3 }); big(c, '“PAI, COMO FAZ ARROZ?” 🍚', 'white', tQ, c.dur, 330, 52); }
};

SHOTS.s02 = (c) => {
  const t = c.t; house(c); hideAll(c, ['dirceu', 'celia']); const tP = c.at('passo a passo'), tM = c.at('maior paciência');
  c.track('dirceu', [{ t: 0, p: DAD, ry: PI, a: 'sit', hold: 'phone', over: PH, e2: 'happy' }]);
  c.track('celia', [{ t: 0, p: MOM, ry: PI - 0.25, a: 'sit', e2: 'neutral' }]);
  c.frame('dirceu', { yaw: 0.35, d: 3.9, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 3.5 } });
  call(c, { t0: 0, sec: 40, avatar: '👦', name: 'Pedro', bg: '#4fb3ff' });
  steps(c, [['1️⃣ REFOGA O ALHO', tP - 0.2], ['2️⃣ 1 XÍCARA DE ARROZ', tP + 0.6], ['3️⃣ 2 DE ÁGUA QUENTE', tM - 0.1], ['4️⃣ TAMPA E ESPERA 😌', tM + 0.8]], 1270);
};

SHOTS.s03 = (c) => {
  const t = c.t; house(c, { day: true }); hideAll(c, ['dirceu', 'celia']); const tA = c.at('aposentou'), tC = c.at('calado');
  c.track('dirceu', [{ t: 0, p: DAD, ry: PI, a: 'sit', e2: 'deadpan' }, { t: tC, p: DAD, ry: PI, a: 'sit', e2: 'sad' }]);
  c.track('celia', [{ t: 0, p: [2.9, 0, -0.6], ry: -PI / 2 + 0.6, a: 'idle', hold: 'cup', e2: 'worried' }]);
  if (t < tC - 0.1) { c.frame('dirceu', { yaw: 0.1, d: 4.0, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 3.6 } }); big(c, '🏠 APOSENTADO', 'white', tA, tC - 0.1, 300, 58); }
  else { c.frame([-0.3, SY, 2.15], { yaw: PI - 0.75, d: 5.4, h: 1.8, up: 0.05, drop: 0.55, f: 48, to: { d: 5.0 } }); st(c, '🔇 CALADO', tC, 300, 96, '#cfd8ff'); }
};

SHOTS.s04 = (c) => {
  const t = c.t; house(c); hideAll(c, ['dirceu', 'celia']); const tM = c.at('meia hora');
  const bob = { ...PH, lsx: 0.6 + 0.35 * Math.sin(t * 6), lel: 1.1 + 0.3 * Math.cos(t * 5), hy: 0.15 * Math.sin(t * 3) };
  c.track('dirceu', [{ t: 0, p: DAD, ry: PI, a: 'sit', hold: 'phone', over: PH, e2: 'neutral' }, { t: 0.6, p: DAD, ry: PI, a: 'sit', hold: 'phone', over: bob, e2: 'happy' }]);
  c.track('celia', [{ t: 0, p: MOM, ry: PI - 0.4, a: 'sit', e2: 'happy' }]);
  c.frame([(DAD[0] + MOM[0]) / 2, SY, DAD[2]], { yaw: PI - 0.15, d: 4.2, h: 1.8, up: 0.05, drop: 0.55, f: 48, to: { d: 3.8 } });
  call(c, { t0: 0, avatar: '👦', name: 'Pedro', bg: '#4fb3ff', sec: (tt) => 60 + (tt < tM ? tt * 20 : tM * 20 + ease.oo(prog(tt, tM, tM + 1.0)) * (1934 - 60 - tM * 20)) });
  if (t > tM) st(c, '32 MINUTOS! 🗣️', tM + 0.2, 380, 90, '#7ff0ff');
};

SHOTS.s05 = (c) => {
  const t = c.t; house(c, { door: clamp(t / 0.8) }); hideAll(c, ['lu', 'pedro']); steam(c); const tT = c.at('travou');
  const A = [GX + 4.4, 0, 1.5], B = [GX + 2.9, 0, 1.5];
  c.track('lu', [{ t: 0, p: A, ry: -PI / 2, a: 'walk', e2: 'happy' }, { t: Math.min(1.6, tT - 0.3), p: B, ry: -PI / 2, a: 'idle', e2: 'happy' }, { t: tT, p: B, ry: -PI / 2 - 0.3, a: 'idle', e2: 'surprised' }]);
  c.track('pedro', [{ t: 0, p: PED, ry: 0.6, a: 'idle', e2: 'happy' }]);
  if (t < tT - 0.1) { c.frame([GX + 3.1, 0, 1.5], { yaw: -PI / 2, d: 5.0, h: 1.5, up: 0.2, f: 48 }); big(c, '👩 A IRMÃ', 'white', 0.4, tT - 0.1, 300, 58); c.sfx('knock', 0.1, 0.5); c.sfx('door', 0.4, 0.5); }
  else { c.frame('lu', { yaw: 0.2, d: 3.4, h: 1.55, up: 0.15, f: 46 }); st(c, '😳 TRAVOU', tT, 300, 96, '#ff6b6b'); }
};

const LU = [GX + 2.0, 0, -0.1], LURY = -PI / 2 + 0.75, PE = [GX + 0.8, 0, -0.6], PERY = PI / 2 - 0.55;
SHOTS.s06 = (c) => {
  const t = c.t; house(c, { door: 1 }); hideAll(c, ['lu', 'pedro']); steam(c); const tV = c.at('Você liga');
  const k = kitchen(c);
  c.track('lu', [{ t: 0, p: LU, ry: LURY, a: 'point', e2: 'angry' }]);
  c.track('pedro', [{ t: 0, p: PE, ry: PERY, a: 'idle', e2: 'smirk' }, { t: tV + 0.6, p: PE, ry: PERY, a: 'idle', e2: 'surprised' }]);
  if (t < tV - 0.1) {
    c.cam([{ t: 0, p: [k.TBX - 1.4, 1.6, k.TBZ + 1.0], l: [k.TBX, 0.8, k.TBZ], f: 44 }, { t: tV, p: [k.TBX - 1.1, 1.45, k.TBZ + 0.8], l: [k.TBX, 0.8, k.TBZ], f: 44 }]);
    big(c, '🍽️ MESA DE RESTAURANTE', 'gold', 0.2, tV - 0.1, 300, 54); c.sfx('twinkle', 0.3, 0.4);
  } else {
    c.cam([{ t: tV - 0.1, p: [GX + 1.4, 2.1, 3.6], l: [GX + 1.4, 1.45, -0.35], f: 46 }, { t: c.dur, p: [GX + 1.4, 2.05, 3.25], l: [GX + 1.4, 1.45, -0.35], f: 46 }]);
    st(c, 'COMO FAZ ARROZ?! 🤨', tV + 0.2, 300, 84, '#ff6b6b');
  }
};

SHOTS.s07 = (c) => {
  const t = c.t; house(c, { door: 1 }); hideAll(c, ['lu', 'pedro']); steam(c); const tM = c.at('Mas é');
  c.track('pedro', [{ t: 0, p: PE, ry: 0.7, a: 'shrug', e2: 'smirk' }, { t: tM, p: PE, ry: 0.7, a: 'idle', e2: 'sad' }]);
  c.track('lu', [{ t: 0, p: LU, ry: LURY, a: 'idle', e2: 'surprised' }, { t: tM + 0.6, p: LU, ry: LURY, a: 'idle', e2: 'sad' }]);
  if (t < tM - 0.1) { c.frame('pedro', { yaw: -0.6, d: 3.6, h: 1.55, up: 0.15, f: 46 }); big(c, '👨‍🍳 DESDE OS 12', 'gold', 0.2, tM - 0.1, 300, 58); }
  else { c.frame('pedro', { yaw: -0.35, d: 3.2, h: 1.55, up: 0.15, f: 46, to: { d: 2.9 } }); big(c, '💬 SÓ ASSIM ELE FALA', 'white', tM + 0.3, c.dur, 300, 54); c.sfx('pad', tM, 0.3); }
};

SHOTS.s08 = (c) => {
  const t = c.t; house(c); hideAll(c, ['dirceu', 'celia']); const tD = c.at('desligou'), tS = c.at('sorriu'), tC = c.at('cochichou');
  c.track('dirceu', [{ t: 0, p: DAD, ry: PI, a: 'sit', hold: 'phone', over: PH, e2: 'happy' }, { t: tD + 0.3, p: DAD, ry: PI, a: 'sit', hold: 'phone', e2: 'neutral' }, { t: tS, p: DAD, ry: PI, a: 'sit', hold: 'phone', e2: 'smirk' }, { t: tC, p: DAD, ry: PI - 0.7, a: 'sit', e2: 'smirk' }]);
  c.track('celia', [{ t: 0, p: MOM, ry: PI - 0.2, a: 'sit', e2: 'neutral' }, { t: tC + 0.2, p: MOM, ry: PI + 0.5, a: 'sit', e2: 'surprised' }]);
  if (t < tS) { c.frame('dirceu', { yaw: 0.35, d: 3.8, h: 1.8, up: 0.05, drop: 0.55, f: 46 }); call(c, { t0: 0, t1: tS, avatar: '👦', name: 'Pedro', bg: '#4fb3ff', sec: 1934, end: t > tD }); c.sfx('click', tD, 0.5); }
  else c.frame([(DAD[0] + MOM[0]) / 2, SY, DAD[2]], { yaw: PI, d: 4.0, h: 1.8, up: 0.05, drop: 0.55, f: 48, to: { d: 3.6 } });
};

SHOTS.s09 = (c) => {
  const t = c.t; house(c); hideAll(c, ['dirceu', 'celia']); const tN = c.at('Mas não conta');
  c.track('dirceu', [{ t: 0, p: [DAD[0] + 0.15, SY, DAD[2]], ry: PI - 0.7, a: 'sit', e2: 'smirk', over: { lean: 0.15 } }, { t: tN, p: [DAD[0] + 0.15, SY, DAD[2]], ry: PI - 0.7, a: 'sit', e2: 'happy', over: { lsx: 1.2, lel: 2.2, lsz: 0.3, lean: 0.15 } }]);
  c.track('celia', [{ t: 0, p: MOM, ry: PI + 0.5, a: 'sit', e2: 'surprised' }, { t: tN + 0.4, p: MOM, ry: PI + 0.5, a: 'sit', e2: 'happy' }]);
  c.frame([(DAD[0] + MOM[0]) / 2 + 0.1, SY, DAD[2]], { yaw: PI + 0.05, d: 3.6, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 3.2 } });
  st(c, '🤫 “EU SEI QUE<br>ELE SABE”', 0.2, 250, 76, '#7dff9a');
  if (t > tN) c.sfx('laugh', tN + 0.6, 0.4);
};
