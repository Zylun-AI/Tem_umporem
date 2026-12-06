// SHORT: "O menino pediu pro Papai Noel um presente que não se compra" — Roblox, 1080x1920.
// Shopping = `market` (caixas em x −18..−8, z=14; gôndolas terminam em z=5). Cantinho do Papai Noel desenhado aqui em (8,0,11):
// trono virado pra −z, árvore de Natal, presentes, tapete vermelho e faixa "NATAL NO SHOPPING" na parede z=20.
// Padaria = `bakery` (balcão z=−1,4, tampo y≈1,13; porta em z=5) + forno na parede do fundo e gorro no balcão desenhados aqui.
// Casa = `house` {night} + árvore de Natal com pisca-pisca.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  davi: { shirt: 0x3a86ff, pants: 0x2b2d42, skin: 'brown', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short', faces: { happy: 'joyful-smile' } },
  noel: { shirt: 0xd62828, pants: 0xd62828, shoes: 0x111111, skin: 'light', hair: 'short', hairColor: 0xf4f4f4, beard: 0xf4f4f4, hat: 'beanie', hatColor: 0xd62828, belt: true, sleeves: 'long', glasses: true },
  mae: { shirt: 0xffffff, pants: 0x2b2d42, skin: 'brown', hair: 'bun', hairColor: 0x1a1008, female: true, sleeves: 'short', vest: 0xe07a2a },
  maeC: { shirt: 0x8a3fb8, pants: 0x2b2d42, skin: 'brown', hair: 'bun', hairColor: 0x1a1008, female: true, sleeves: 'long' },
  val: { shirt: 0xffffff, pants: 0x4a3b2c, skin: 'light', hair: 'short', hairColor: 0xf4f4f4, beard: 0xf4f4f4, hat: 'chef', hatColor: 0xffffff, vest: 0xf2efe6, sleeves: 'long', glasses: true },
  valN: { shirt: 0xffffff, pants: 0x4a3b2c, skin: 'light', hair: 'short', hairColor: 0xf4f4f4, beard: 0xf4f4f4, hat: 'beanie', hatColor: 0xd62828, vest: 0xf2efe6, sleeves: 'long', glasses: true },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const KID = 0.72;

// ---------- helpers de desenho ----------
const mk = (c, parent) => {
  const T = c.THREE;
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); parent.add(m); return m; };
  const cone = (r, h, col, x, y, z, g = parent) => { const m = new T.Mesh(new T.ConeGeometry(r, h, 18), new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  const ball = (r, col, x, y, z, g = parent, basic = true) => { const m = new T.Mesh(new T.SphereGeometry(r, 10, 8), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  const canvas = (w, h, fn) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h); return new T.CanvasTexture(cv); };
  // árvore de Natal com bolinhas que piscam
  const tree = (x, z, s = 1) => { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const tr = new T.Mesh(new T.CylinderGeometry(0.12, 0.15, 0.4, 8), new T.MeshLambertMaterial({ color: 0x6b4423 })); tr.position.y = 0.2; g.add(tr);
    cone(0.95, 1.1, 0x1f7a3a, 0, 0.85, 0, g); cone(0.75, 0.95, 0x248a42, 0, 1.45, 0, g); cone(0.5, 0.8, 0x2a9a4a, 0, 1.95, 0, g);
    const star = ball(0.12, 0xffd23f, 0, 2.42, 0, g); const lights = [];
    for (let i = 0; i < 22; i++) { const h = 0.55 + (i / 22) * 1.75, r = 0.92 * (1 - (h - 0.4) / 2.0) + 0.05, a = i * 2.4; lights.push(ball(0.055, [0xff3b30, 0xffd23f, 0x3a86ff, 0x2ee86a][i % 4], Math.sin(a) * r, h, Math.cos(a) * r, g)); }
    g.userData = { lights, star }; return g; };
  const gift = (x, z, w, col, rib) => { box(w, w * 0.8, w, col, x, w * 0.4, z); box(w + 0.02, w * 0.8 + 0.02, 0.07, rib, x, w * 0.4, z); box(0.07, w * 0.8 + 0.02, w + 0.02, rib, x, w * 0.4, z); };
  return { T, box, cone, ball, canvas, tree, gift };
};
const blink = (tr, t) => tr.userData.lights.forEach((l, i) => l.material.color.setHex(Math.sin(t * 5 + i * 1.7) > 0 ? [0xff3b30, 0xffd23f, 0x3a86ff, 0x2ee86a][i % 4] : 0x333333));

// ---------- SHOPPING ----------
const S = [8, 0, 11];                 // trono do Papai Noel (olha −z)
const DV = [8.6, 0, 9.4];             // Davi na frente do trono, olhando o Papai Noel
let MALL = null;
function mall(c) {
  c.env('market', { power: 1 });
  if (MALL) return MALL; const g = new c.THREE.Group(); c.ENV.market.g.add(g); const K = mk(c, g);
  // tapete vermelho e cerquinha
  const rug = K.box(5, 0.02, 6, 0xb3122a, S[0], 0.01, S[2] - 1.5);
  // trono
  K.box(1.1, 0.1, 0.9, 0x8a1020, S[0], 0.45, S[2]); K.box(1.1, 1.6, 0.15, 0x8a1020, S[0], 1.0, S[2] + 0.5); K.box(1.2, 0.12, 0.2, 0xffd23f, S[0], 1.84, S[2] + 0.5);
  K.box(0.12, 0.55, 0.9, 0xffd23f, S[0] - 0.58, 0.55, S[2]); K.box(0.12, 0.55, 0.9, 0xffd23f, S[0] + 0.58, 0.55, S[2]); K.box(1.0, 0.4, 0.8, 0x6a0c18, S[0], 0.2, S[2]);
  // árvores e presentes
  const t1 = K.tree(S[0] - 2.6, S[2] + 1.6, 1.15); const t2 = K.tree(S[0] + 2.8, S[2] + 1.8, 0.9);
  K.gift(S[0] - 1.2, S[2] + 0.3, 0.4, 0x3a86ff, 0xffd23f); K.gift(S[0] - 1.4, S[2] - 0.3, 0.3, 0x2ee86a, 0xd62828); K.gift(S[0] + 1.3, S[2] + 0.4, 0.45, 0xffd23f, 0xd62828); K.gift(S[0] + 1.0, S[2] + 1.1, 0.3, 0xd62828, 0xffffff);
  // faixa na parede z=20
  const tx = K.canvas(1024, 256, (x, w, h) => { x.fillStyle = '#b3122a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffd23f'; x.lineWidth = 14; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = '#fff'; x.font = '900 92px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('🎅 NATAL NO', w / 2, 112); x.fillText('SHOPPING', w / 2, 212); });
  const ban = new K.T.Mesh(new K.T.PlaneGeometry(5, 1.25), new K.T.MeshBasicMaterial({ map: tx })); ban.position.set(S[0], 3.4, 19.8); ban.rotation.y = PI; g.add(ban);
  // guirlandas na parede
  for (let i = 0; i < 12; i++) K.ball(0.12, [0xd62828, 0x1f7a3a, 0xffd23f][i % 3], S[0] - 4 + i * 0.73, 2.55 + 0.15 * Math.sin(i * 1.3), 19.75);
  // cordão da fila
  for (let i = 0; i < 4; i++) { K.box(0.08, 0.9, 0.08, 0xffd23f, S[0] - 0.9 + (i % 2) * 1.8, 0.45, S[2] - 2.0 - (i >> 1) * 2.5); }
  MALL = { g, t1, t2 }; return MALL;
}
const mallSet = (c) => { const M = mall(c); blink(M.t1, c.t); blink(M.t2, c.t + 1); };
// fila de figurantes
// câmera fixa com leve aproximação (p0 -> p1) olhando l
const cut = (c, p0, l, p1) => c.cam([{ t: 0, p: p0, l, f: 46 }, { t: c.dur, p: p1, l, f: 46 }]);
const queue = (c) => { for (let i = 0; i < 5; i++) c.mini(i, { p: [S[0] - 0.9 + (i % 2 ? 0.35 : -0.3), 0, S[2] - 3.8 - i * 0.95], ry: 0, a: 'idle', e: i % 2 ? 'happy' : 'neutral', s: i % 2 ? 0.75 : 1 }); };
const noel = (c, o = {}) => c.track('noel', [{ t: 0, p: [S[0], 0.36, S[2]], ry: PI - 0.36, a: 'sit', e2: 'happy', ...o }]);
const davi = (c, o = {}) => c.track('davi', [{ t: 0, p: DV, ry: -0.36, a: 'idle', e2: 'neutral', s: KID, ...o }]);

// ---------- PADARIA ----------
const BZ = -1.4, TOP = 1.13;
let BAK = null;
function bak(c, { oven = 0, gorro = false, steam = 0 } = {}) {
  c.env('bakery');
  if (!BAK) { const g = new c.THREE.Group(); c.ENV.bakery.g.add(g); const K = mk(c, g);
    // forno de lastro na parede do fundo (z=−5), à direita das prateleiras
    K.box(2.2, 1.8, 0.9, 0x8a8f96, 2.3, 0.9, -4.3); const mouth = K.box(1.4, 0.55, 0.05, 0x1a1a1a, 2.3, 1.05, -3.83, true); K.box(1.6, 0.08, 0.3, 0xcfd3d8, 2.3, 0.7, -3.75);
    // pães saindo (assadeira)
    const tray = new K.T.Group(); g.add(tray); K.box(1.1, 0.04, 0.6, 0x555a60, 0, 0, 0).removeFromParent(); const tb = new K.T.Mesh(new K.T.BoxGeometry(1.1, 0.04, 0.6), new K.T.MeshLambertMaterial({ color: 0x555a60 })); tray.add(tb);
    for (let i = 0; i < 8; i++) { const b = new K.T.Mesh(new K.T.SphereGeometry(0.1, 10, 8), new K.T.MeshLambertMaterial({ color: 0xd99a3a })); b.scale.set(1.5, 0.7, 1); b.position.set(-0.4 + (i % 4) * 0.27, 0.06, (i < 4 ? -0.13 : 0.13)); tray.add(b); }
    tray.position.set(-0.45, TOP + 0.02, BZ);
    // gorro vermelho em cima do balcão
    const gorro = new K.T.Group(); g.add(gorro); const cn = new K.T.Mesh(new K.T.ConeGeometry(0.17, 0.42, 16), new K.T.MeshLambertMaterial({ color: 0xd62828 })); cn.position.set(0.05, 0.26, 0); cn.rotation.z = -0.2; gorro.add(cn);
    const rim = new K.T.Mesh(new K.T.TorusGeometry(0.16, 0.05, 8, 18), new K.T.MeshLambertMaterial({ color: 0xffffff })); rim.rotation.x = PI / 2; rim.position.y = 0.06; gorro.add(rim);
    const pom = new K.T.Mesh(new K.T.SphereGeometry(0.06, 10, 8), new K.T.MeshLambertMaterial({ color: 0xffffff })); pom.position.set(0.22, 0.44, 0); gorro.add(pom);
    gorro.position.set(1.9, TOP + 0.02, BZ + 0.1);
    // relógio na parede
    BAK = { g, mouth, tray, gorro }; }
  BAK.mouth.material.color.setHex(oven > 0 ? 0xff7a1a : 0x1a1a1a); BAK.tray.visible = oven > 0; BAK.gorro.visible = gorro;
  if (oven > 0) c.glow([2.3, 1.05, -3.6], 0xff8a2a, 3 * oven);
  return BAK;
}

// close no Valdir atrás do balcão (k = lado da câmera)
const vcam = (c, k) => c.cam([{ t: 0, p: [0.8 + 2.0 * k, 2.55, 0.9], l: [0.8, 1.55, -2.3], f: 44 }, { t: c.dur, p: [0.8 + 1.8 * k, 2.5, 0.5], l: [0.8, 1.55, -2.3], f: 44 }]);

// ---------- CASA ----------
let HOME = null;
function home(c) {
  c.env('house', { night: true, tv: false });
  if (!HOME) { const g = new c.THREE.Group(); c.ENV.house.g.add(g); const K = mk(c, g); HOME = { tree: K.tree(-3.0, 1.0, 1.1) };
    K.gift(-2.4, 0.3, 0.35, 0xd62828, 0xffd23f); K.gift(-3.6, 0.2, 0.3, 0x3a86ff, 0xffffff); }
  blink(HOME.tree, c.t); c.glow([-2.6, 1.6, 0.2], 0xffd23f, 4);
}

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; mallSet(c); hideAll(c, ['davi', 'noel']); queue(c); noel(c);
  const tD = c.at('o Davi'); const tN = c.at('não pediu');
  if (t < tD - 0.1) {
    c.track('davi', [{ t: 0, p: [S[0] - 0.6, 0, S[2] - 2.6], ry: 0, a: 'idle', e2: 'neutral', s: KID }]);
    c.frame([S[0], 0, S[2] - 1.0], { yaw: PI - 0.75, d: 6.6, h: 2.0, up: 0.6, f: 48, drop: 0.2, to: { d: 6.0 } });
    big(c, '🎅 PAPAI NOEL DO SHOPPING', 'red', 0.15, c.dur, 300, 50);
  } else {
    c.track('davi', [{ t: 0, p: [S[0] - 0.6, 0, S[2] - 2.6], ry: 0.3, a: 'walk', e2: 'neutral', s: KID }, { t: tD + 0.9, p: DV, ry: -0.36, a: 'idle', e2: 'neutral', s: KID }]);
    cut(c, [12.5, 2.2, 7.0], [8.3, 1.4, 10.2], [12.0, 2.1, 7.4]);
    big(c, 'DAVI, 8 ANOS', 'white', tD, c.dur, 300, 60);
    if (t > tN) big(c, '🚫 🧸', 'white', tN, c.dur, 420, 70);
  }
};

SHOTS.s02 = (c) => {
  const t = c.t; mallSet(c); hideAll(c, ['davi', 'noel']); const tQ = c.at('eu quero'); const tP = c.at('passe o Natal');
  noel(c, { e2: t < tP ? 'happy' : 'surprised' });
  davi(c, { a: t < tQ ? 'idle' : 'talk', e2: t < tP ? 'worried' : 'sad' });
  if (t < tP - 0.1) {
    cut(c, [10.7, 1.8, 11.5], [8.6, 1.4, 9.4], [10.5, 1.75, 11.3]);
    if (t > tQ) c.bubble(c.CH.davi, 'Eu quero que a minha mãe…', tQ, c.dur, [0, 2.15, 0]);
  } else {
    cut(c, [5.6, 2.2, 7.4], [8.0, 1.5, 11.0], [5.9, 2.2, 7.8]);
    c.bubble(c.CH.davi, '…passe o Natal em casa. 🏠', tP - 0.1, c.dur, [0, 2.15, 0]);
  }
};

SHOTS.s03 = (c) => {
  const t = c.t; bak(c, { oven: 1 }); hideAll(c, ['mae']); const tP = c.at('padeira'); const tD = c.at('dez anos'); const tT = c.at('todo Natal');
  c.track('mae', [{ t: 0, p: [0.8, 0, -2.3], ry: 0, a: 'hold', e2: t < tD ? 'neutral' : 'tired', hold: 'bread' }]);
  if (t < tD - 0.1) {
    c.frame('mae', { yaw: -0.35, d: 3.0, h: 1.7, up: 0.2, f: 46, to: { d: 2.7 }, t1: tD });
    if (t > tP) big(c, '👩‍🍳 A MÃE: PADEIRA', 'gold', tP, c.dur, 300, 56);
  } else {
    c.frame('mae', { yaw: 0.45, d: 2.6, h: 1.75, up: 0.15, f: 46, t0: tD - 0.1, to: { d: 2.3 } });
    st(c, '10 ANOS', tD - 0.05, 300, 120);
    if (t > tT) big(c, '🎄 TODO NATAL TRABALHANDO', 'red', tT, c.dur, 520, 48);
  }
};

SHOTS.s04 = (c) => {
  const t = c.t; mallSet(c); hideAll(c, ['davi', 'noel']); queue(c); const tA = c.at('anotou');
  davi(c, { e2: 'worried' });
  noel(c, { a: t < tA ? 'sit' : 'write', e2: t < tA ? 'sad' : 'neutral', hold: t < tA ? null : 'paper' });
  if (t < tA - 0.15) {
    cut(c, [5.8, 2.3, 7.8], [8.0, 1.35, 11.0], [6.0, 2.3, 8.1]);
    big(c, '…', 'white', 0.3, tA, 300, 80); c.sfx('tick', 0.5, 0.25);
  } else {
    cut(c, [11.4, 2.4, 8.4], [8.0, 1.3, 11.0], [11.1, 2.35, 8.6]);
    big(c, '📝 ANOTOU', 'gold', tA, c.dur, 300, 60); c.sfx('rustle', tA, 0.4);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; c.env('street', { tod: 'night' }); hideAll(c, ['maeC']); const tC = c.at('cinco da manhã'); c.sfx('footsteps', 0.1, 0.4);
  c.track('maeC', [{ t: 0, p: [11.6, 0.12, -6], ry: 0, a: 'walk', e2: 'tired', hold: 'bag' }, { t: c.dur, p: [11.6, 0.12, 0.5], ry: 0, a: 'walk', e2: 'tired', hold: 'bag' }]);
  if (t < tC - 0.2) c.frame('maeC', { yaw: 0.6, d: 4.6, h: 1.5, up: 0.4, f: 48, to: { d: 4.0 } });
  else c.frame('maeC', { yaw: -0.3, d: 2.8, h: 1.75, up: 0.15, f: 46, t0: tC - 0.2, to: { d: 2.5 } });
  big(c, '🎄 24 DE DEZEMBRO', 'red', 0.15, c.dur, 300, 56);
  if (t > tC) big(c, '⏰ 5:00', 'white', tC, c.dur, 420, 64);
};

SHOTS.s06 = (c) => {
  const t = c.t; bak(c, { oven: 1 }); hideAll(c, ['maeC']); const tF = c.at('forno'); const tP = c.at('pão saindo'); c.sfx('door', 0.05, 0.5);
  c.track('maeC', [{ t: 0, p: [0.3, 0, 4.4], ry: PI, a: 'walk', e2: 'neutral', hold: 'bag' }, { t: Math.min(1.4, tF), p: [0.6, 0, 1.6], ry: PI, a: 'idle', e2: 'surprised', hold: 'bag' }]);
  if (t < tF - 0.1) c.frame('maeC', { yaw: 0.35, d: 3.0, h: 1.75, up: 0.15, f: 46, to: { d: 2.7 }, t1: tF });
  else if (t < tP - 0.1) { c.frame([2.3, 1.0, -3.8], { yaw: 0.25, d: 3.6, h: 0.5, up: 0.1, f: 46, t0: tF - 0.1, to: { d: 3.1 }, t1: tP }); c.puffs([2.3, 1.4, -3.7], 0.2, { color: 0xffffff, op: 0.3 }); }
  else { c.frame([-0.45, TOP, BZ], { yaw: 0.4, d: 1.8, h: 0.5, up: 0.05, f: 44, t0: tP - 0.1, to: { d: 1.5 } }); c.puffs([-0.45, TOP + 0.1, BZ], 0.15, { color: 0xffffff, op: 0.25, rise: 1.0 }); }
  if (t > tF) big(c, '🔥 FORNO LIGADO?!', 'gold', tF, c.dur, 300, 56);
  if (t > tP) { big(c, '🍞 PÃO SAINDO', 'white', tP, c.dur, 420, 56); c.sfx('sizzle', tP, 0.3); }
};

SHOTS.s07 = (c) => {
  const t = c.t; bak(c, { oven: 1 }); hideAll(c, ['maeC', 'val']); const tD = c.at('disse'); const tV = c.at('Vai pra casa');
  c.track('val', [{ t: 0, p: [0.8, 0, -2.3], ry: 0.15, a: t < tD ? 'idle' : 'talk', e2: 'happy' }]);
  c.track('maeC', [{ t: 0, p: [0.8, 0, -0.42], ry: PI, a: 'idle', e2: 'surprised', hold: 'bag' }]);
  if (t < tV - 0.15) {
    vcam(c, 1.0);
    big(c, 'UM SENHOR DE AVENTAL', 'white', 0.15, tD, 300, 54);
    if (t > tD) c.bubble(c.CH.val, 'Hoje o turno<br>é meu. 😊', tD, c.dur, [0, 2.25, 0]);
  } else {
    c.frame([0.8, 0, -1.35], { yaw: 0.8, d: 4.6, h: 1.6, up: 0.35, f: 46, drop: 0.2, t0: tV - 0.15, to: { d: 4.2 } });
    c.bubble(c.CH.val, 'Vai pra casa. 🏠', tV - 0.1, c.dur, [0, 2.25, 0]);
  }
};

SHOTS.s08 = (c) => {
  const t = c.t; bak(c, { oven: 1, gorro: c.t > c.at('gorro vermelho') - 0.2 }); hideAll(c, ['maeC', 'val']); const tD = c.at('dono'); const tG = c.at('gorro vermelho');
  c.track('val', [{ t: 0, p: [0.8, 0, -2.3], ry: 0.15, a: 'idle', e2: 'smirk' }]);
  c.track('maeC', [{ t: 0, p: [0.8, 0, -0.42], ry: PI - 0.3, a: 'idle', e2: t < tG ? 'happy' : 'surprised', hold: 'bag' }]);
  if (t < tG - 0.15) {
    vcam(c, 0.85);
    big(c, 'SEU VALDIR', 'white', 0.1, c.dur, 300, 60);
    if (t > tD) big(c, '👨‍🍳 DONO DA PADARIA', 'gold', tD, c.dur, 420, 52);
  } else {
    c.frame([1.9, TOP + 0.2, BZ + 0.1], { yaw: 0.35, d: 1.7, h: 0.45, up: 0.05, f: 44, t0: tG - 0.15, to: { d: 1.4 } });
    st(c, '🎅 ?!', tG, 300, 110); c.sfx('ding', tG, 0.4);
  }
};

SHOTS.s09 = (c) => {
  const t = c.t; bak(c, { oven: 1 }); hideAll(c, ['maeC', 'valN']); c.sfx('tada', 0.1, 0.4);
  // ele põe o gorro e pisca
  c.track('valN', [{ t: 0, p: [0.8, 0, -2.3], ry: 0.15, a: 'idle', e2: 'smirk' }, { t: c.dur * 0.5, p: [0.8, 0, -2.3], ry: 0.15, a: 'wave', e2: 'happy' }]);
  c.track('maeC', [{ t: 0, p: [0.8, 0, -0.42], ry: PI - 0.3, a: t < c.dur * 0.5 ? 'idle' : 'clap', e2: t < c.dur * 0.5 ? 'surprised' : 'cry', hold: 'bag' }]);
  BAK.gorro.visible = false; // ele já está de gorro
  vcam(c, -1.0);
  st(c, 'O PAPAI NOEL! 🎅', 0.15, 300, 92);
};

SHOTS.s10 = (c) => {
  const t = c.t; home(c); hideAll(c, ['davi', 'maeC']); const tG = c.at('o único presente');
  c.track('maeC', [{ t: 0, p: [-0.4, 0.56, 2.15], ry: PI, a: 'sit', e2: 'happy' }, { t: tG, p: [-0.4, 0.56, 2.15], ry: PI + 0.4, a: 'hug', e2: 'happy' }]);
  c.track('davi', [{ t: 0, p: [0.5, 0.56, 2.15], ry: PI, a: 'sit', e2: 'happy', s: KID }, { t: tG, p: [0.35, 0.56, 2.15], ry: PI - 0.5, a: 'hug', e2: 'happy', s: KID }]);
  c.glow([0, 1.6, 0.6], 0xffd9a0, 6);
  if (t < tG - 0.15) c.frame([0.8, 0.56, 2.3], { yaw: PI - 0.45, d: 5.6, h: 1.3, up: 0.6, f: 48, drop: 0.2, to: { d: 5.0 }, t1: tG });
  else c.frame([-0.05, 0.56, 2.15], { yaw: PI - 0.05, d: 3.7, h: 1.3, up: 0.3, f: 46, t0: tG - 0.15, to: { d: 3.0 } });
  if (t > tG) { big(c, '🎄 FELIZ NATAL 🎄', 'green', tG, c.dur, 300, 66); c.sfx('twinkle', tG, 0.4); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
