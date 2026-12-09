// LONGO: "E se a humanidade tivesse que recomeçar no Cerrado?" — palito, 1920x1080.
// Cenário novo: 'cerrado' (engine/envs21.js): vila (rua em z≈−2; casas de trás z=−9, da frente z=6), encosta/roça atrás (z<−18) até a chapada (z≈−72),
// estrada da chapada em x≈10, voçoroca vindo da vereda (z≈30) até atrás da casa (10,·,6), vereda de buritis em z≈34. Também: street (Maré Salgada), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { CER_H, CER_G, CER_GX, CER_HEAD, CER_HOUSES, CER_CHAPEL } from '/engine/envs21.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  dora: { style: 'palito', ...P0, shirt: 0xe0702a, trim: 0xffd21f, shorts: 0x2a4a6a, hair: 'lia', scale: 0.96 },
  joviano: { style: 'palito', ...P0, shirt: 0x8a6a3a, trim: 0xf2e2b0, shorts: 0x4a3a2a, hair: 'old', cap: 0xe8d8a0 },
  elisa: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a9d8f, shorts: 0x2a3a5a, scale: 0.96 },
  nando: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffd21f, shorts: 0x3a3a3a, scale: 0.62 },
  nandov: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffd21f, shorts: 0x3a3a3a, scale: 1.0 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = CER_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const CE = (c, p) => { c.env('cerrado', p); extras(c, p); };
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const flashAt = (c, list) => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash('#dfe8ff', (1 - k / 0.35) * 0.7); c.sfx('boom', q, 0.45); return true; } } return false; };
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const STORM = { tod: 'storm', rain: 1, lamp: 1, cut: 1, gully: 0.85, vereda: 0.3, flow: 1 };
const street = (c, n, o = {}) => { const R = seeded(o.seed || 3); for (let i = 0; i < n; i++) { const x0 = -30 + R() * 56, z = -3.5 + R() * 3; const walk = i % 3 === 0; const ph = c.t * 0.3 + i; const x = walk ? x0 + Math.sin(ph) * 2 : x0;
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z), z], ry: walk ? (Math.cos(ph) > 0 ? PI / 2 : -PI / 2) : (R() - 0.5) * 3, a: walk ? 'walk' : (o.a || 'idle'), e: o.e || 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const line = (c, n, x0, z0, x1, z1, o = {}) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0; const x = lerp(x0, x1, u) + Math.sin(i * 3.7) * (o.j ?? 0), z = lerp(z0, z1, u) + Math.cos(i * 2.3) * (o.j ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z) + (o.dy || 0), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
// gente cavando valetas na estrada (z −20..−58)
const diggers = (c, n, o = {}) => { const R = seeded(21); for (let i = 0; i < n; i++) { const z = -30 - R() * 30, x = 10 + (R() - 0.5) * 5; c.mini((o.i0 || 0) + i, { p: G(x, z), ry: R() * 6, a: i % 2 ? 'crank' : 'tinker', e: 'worried', s: 0.95 }); } };

// ---------- extras: pé de lobeira no quintal do Nando, mesa da festa ----------
const LOB = [-6, 12.5];
let EX = null;
function extras(c, p) {
  const T = c.THREE;
  if (!EX) { const g = new T.Group(); c.ENV.cerrado.g.add(g); const L = (col) => new T.MeshLambertMaterial({ color: col });
    const bush = new T.Group(); bush.position.set(LOB[0], H(...LOB), LOB[1]); g.add(bush);
    const tr = new T.Mesh(new T.CylinderGeometry(0.08, 0.12, 1.2, 6), L(0x6a5a44)); tr.position.y = 0.6; bush.add(tr);
    for (const [x, y, z, r] of [[0, 1.6, 0, 0.9], [0.6, 1.3, 0.3, 0.6], [-0.5, 1.4, -0.2, 0.65]]) { const s = new T.Mesh(new T.IcosahedronGeometry(r, 1), L(0x8aa86a)); s.position.set(x, y, z); s.scale.y = 0.7; bush.add(s); }
    for (const [x, y, z] of [[0.6, 1.0, 0.7], [-0.4, 1.0, 0.6], [0.2, 1.15, 0.85], [0.85, 1.1, -0.1]]) { const f = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), L(0x6aa03a)); f.position.set(x, y, z); bush.add(f); }
    const table = new T.Group(); table.position.set(-2, H(-2, -2.2), -2.2); g.add(table);
    const top = new T.Mesh(new T.BoxGeometry(6, 0.1, 1.2), L(0x8a5a34)); top.position.y = 0.85; table.add(top); for (const sx of [-2.7, 2.7]) { const l = new T.Mesh(new T.BoxGeometry(0.12, 0.85, 1.0), L(0x6a4228)); l.position.set(sx, 0.42, 0); table.add(l); }
    for (let i = 0; i < 5; i++) { const pan = new T.Mesh(new T.CylinderGeometry(0.32, 0.26, 0.18, 14), L(0x9a9a9a)); pan.position.set(-2.2 + i * 1.1, 0.99, 0); table.add(pan); const food = new T.Mesh(new T.CylinderGeometry(0.29, 0.29, 0.04, 14), L(i % 2 ? 0xf2c230 : 0xfff2d0)); food.position.set(-2.2 + i * 1.1, 1.08, 0); table.add(food); }
    const flags = new T.Group(); flags.position.set(-2, 0, -2.2); g.add(flags); const fc = [0xd62828, 0xffd21f, 0x2a6ad6, 0x2a9d4f];
    for (let i = 0; i < 18; i++) { const f = new T.Mesh(new T.PlaneGeometry(0.4, 0.5), new T.MeshBasicMaterial({ color: fc[i % 4], side: T.DoubleSide })); const x = -9 + i; f.position.set(x, H(x - 2, -2.2) + 3.6 - Math.sin((i / 17) * PI) * 0.6, 0); flags.add(f); }
    EX = { g, bush, table, flags }; }
  EX.table.visible = EX.flags.visible = !!p.party;
}
// lobo vindo comer lobeira
const wolfAt = (c, x, z, ry, walk = 0, pups = 0) => ({ wolf: { x, z, ry, walk }, pups });
const near = (x, z) => [x, H(x, z), z];

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tD = at(c, 'Duzentas pessoas'), tC = at(c, 'E esta noite'); c.sfx('wind', 0, 0.4); c.sfx('riser', 0.2, 0.35); flashAt(c, [tC + 1.5]);
  hide(c, []);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'dusk', cut: 1, gully: 0.85, vereda: 0.3, lamp: 1, smoke: 1 }); pan(c, [-60, 46, 80], [-44, 34, 60], [0, 4, -18], [2, 3, -14], 46, a, b); c.chip(960, 120, '🌾 O CERRADO, NO MEIO DO BRASIL', 'gold', 0.5, 1e9); }],
    [tD - 0.1, (a, b) => { CE(c, { tod: 'dusk', cut: 1, gully: 0.85, vereda: 0.3, lamp: 1, smoke: 1 }); street(c, 14); pan(c, [-22, 3.2, 3.2], [-17, 3.0, 2.6], [0, 1.6, -6], [2, 1.6, -6], 46, a, b); title(c, '🏘️ 200 PESSOAS', tD, { bg: '#2a6ad6' }); }],
    [tC - 0.1, (a, b) => { CE(c, STORM); pan(c, [-8, 9, 10], [-6, 7, 6], [10, 6, -40], [10, 8, -46], 46, a, b); stampAt(c, at(c, 'a maior chuva'), '🌧️ A MAIOR CHUVA EM 10 ANOS', { top: 780, color: '#7ab8ff', size: 70 }); }],
  ]);
  vig(c, '0,0,20', 0.6);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tP = at(c, 'panela'), tQ = at(c, 'quarenta metros'), tA = at(c, 'anda em direção'); c.sfx('water', 0, 0.5); c.sfx('boom', tA, 0.25); flashAt(c, [1.2]);
  hide(c, []); const gv = t < tP + 0.6 ? 0.15 : 0.85; CE(c, { ...STORM, gully: gv });
  cuts(c, [
    [0, (a, b) => { pan(c, [15, 2.2, 22], [14.5, 1.8, 22.6], [10, -3.2, 27.6], null, 42, a, b); if (t > tP) cardAt(c, tP, '🍲 DO TAMANHO DE UMA PANELA', { b: '#e0a060', y: 120 }); }],
    [tP + 0.6, (a, b) => { pan(c, [26, 18, 20], [24, 16, 18], [10, -3, 20], [10, -3, 18], 46, a, b); if (t > tQ) bigAt(c, tQ, '40 m', { color: '#ff7a5a', glow: 'rgba(255,120,80,.6)' }); }],
    [tA - 0.2, (a, b) => { pan(c, [17, 4, 20], [16, 3.5, 16], [10, -2, 13], [9, 0, 8], 44, a, b); title(c, '⚠️ ANDA EM DIREÇÃO À VILA', tA, { top: 820 }); c.shake(0.02); }],
  ]);
  vig(c, '0,0,20', 0.9);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tM = at(c, 'Mas pra entender'), tV = at(c, 'voltar seis anos'); c.sfx('whoosh', tV, 0.7);
  hide(c, ['dora']); CE(c, STORM);
  c.track('dora', [{ t: 0, p: G(15.0, 14.6), ry: -PI / 2 - 0.2, a: 'lookdown', e2: 'scared', hold: 'light' }]); c.torch([15, H(15, 14.6) + 1.4, 14.6], [CER_GX(14.5), H(10, 14.5) - 2, 14.5], 25);
  if (t < tM) { cuts(c, [[0, (a, b) => { pan(c, [19, 2.6, 20], [18.5, 2.4, 19.2], [14, -0.6, 14.4], null, 44, a, b); cardAt(c, 0.3, '🏠 A POUCOS PASSOS DA PRIMEIRA CASA', { b: '#ff7a5a', y: 110 }); }],
    [Math.min(tM - 1.2, 3.2), (a, b) => c.frame('dora', { yaw: 0.5, d: 2.6, h: 1.5, up: 0.05, f: 44, t0: a, t1: b, to: { d: 2.2 } })]]); vig(c, '0,0,20', 0.9); }
  else { pan(c, [16, 6, 24], [0, 40, 50], [12, 0, 12], [0, 8, -10], 46, tM, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 6 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tM = at(c, 'O mar avança'), tS = at(c, 'fica salgada'); c.sfx('waves', 0, 0.4);
  hide(c, ['dora']); c.env('street', { tod: 'gray' });
  c.track('dora', [{ t: 0, p: [2, 0, 2], ry: 0.3, a: 'idle', e2: 'neutral', hold: 'cup' }, { t: tS, p: [2, 0, 2], ry: 0.3, a: 'idle', e2: 'angry', hold: 'cup' }, { t: tS + 0.6, p: [2, 0, 2], ry: 0.3, a: 'shrug', e2: 'deadpan' }]);
  if (t < tS - 0.2) { pan(c, [10, 7, 14], [8, 6, 11], [0, 1.5, 0], [1, 1.5, 0]); title(c, '🌊 A MARÉ SALGADA', 0.4, { bg: '#2a6ad6' }); if (t > tM) cardAt(c, tM, '🌊 ➜ 🏞️ O MAR SOBE PELOS RIOS', { b: '#7ab8ff', y: 820 }); }
  else { c.frame('dora', { yaw: 0.2, d: 2.6, h: 1.55, f: 44, to: { d: 2.2 } }); stampAt(c, tS, '🧂 ÁGUA SALGADA!', { top: 160, color: '#9ad0ff' }); }
  tint(c, 'rgba(120,140,170,.18)'); c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
};
SHOTS.b05 = (c) => {
  const t = c.t; const tP = at(c, 'o planalto'), tO = at(c, 'oito das doze'); c.sfx('wind', 0, 0.35); c.sfx('riser', tP, 0.3);
  hide(c, []); CE(c, { tod: 'day' });
  pan(c, [-90, 70, 120], [-40, 60, 60], [0, 10, -40], [0, 20, -70]);
  if (t > tP) c.chip(960, 120, '⛰️ O PLANALTO CENTRAL: ONDE OS RIOS NASCEM', 'blue', tP, 1e9);
  if (t > tO) { bigAt(c, tO, '8 de 12', { color: '#7ad0ff', glow: 'rgba(120,200,255,.6)', y: 420 }); cardAt(c, tO + 0.5, '💧 principais bacias do Brasil nascem aqui', { b: '#7ab8ff', y: 560, size: 42 }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tA = at(c, 'aquíferos'), tV = at(c, 'É ali'), tB = at(c, 'Vila Buriti'); c.sfx('water', tA, 0.3);
  hide(c, ['dora', 'joviano']); CE(c, { tod: 'day', vereda: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [70, 60, 30], [60, 50, 10], [0, 0, -20], null, 46, a, b); bigAt(c, 0.4, '≈ 1/4 DO BRASIL', { size: 110 }); }],
    [tA - 0.1, (a, b) => { pan(c, [-22, 8, 18], [-18, 7.5, 18], [-6, -4, 34], [-3, -4, 34], 46, a, b); cardAt(c, tA, '💧 AQUÍFEROS GUARANI E URUCUIA', { b: '#7ab8ff', y: 110 }); }],
    [tV - 0.1, (a, b) => { street(c, 10, { i0: 0 }); c.track('dora', [{ t: 0, p: G(-12, 1), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }, { t: c.dur, p: G(-4, 1), ry: PI / 2, a: 'walk', e2: 'happy', hold: 'bag' }]);
      c.track('joviano', [{ t: 0, p: G(-14, -0.5), ry: PI / 2, a: 'walk', e2: 'happy' }, { t: c.dur, p: G(-6, -0.5), ry: PI / 2, a: 'walk', e2: 'happy' }]);
      pan(c, [-6, 4, 14], [-2, 4, 13], [-8, 1.5, -2], [-2, 1.5, -2], 46, a, b); if (t > tB) title(c, '🌴 VILA BURITI', tB, { bg: '#2a9d4f' }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tJ = at(c, 'O Seu Joviano'), tE = at(c, 'A doutora Elisa'), tN = at(c, 'E o Nando');
  hide(c, ['dora', 'joviano', 'elisa', 'nando']); CE(c, { tod: 'day' });
  c.track('dora', [{ t: 0, p: G(-8, 29.2), ry: PI / 2 + 0.6, a: 'kneel', e2: 'happy', hold: 'bottle' }]);
  c.track('joviano', [{ t: 0, p: G(-20, 1.5), ry: 0.4, a: 'idle', e2: 'smirk', hold: 'cup' }]);
  c.track('elisa', [{ t: 0, p: G(-30.5, 2), ry: PI / 2, a: 'idle', e2: 'happy', hold: 'bandage' }]);
  c.track('nando', [{ t: 0, p: G(-4, 10.5), ry: 0.3, a: 'wave', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { c.frame('dora', { yaw: -0.6, d: 3.2, h: 0.9, f: 44, t0: a, t1: b, to: { d: 2.7 } }); cardAt(c, 0.4, '💧 DORA · 30 · hidróloga', { b: '#e0702a', x: 1400, y: 120 }); }],
    [tJ - 0.1, (a, b) => { c.frame('joviano', { yaw: 0.2, d: 2.8, h: 1.55, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, tJ, '🌿 SEU JOVIANO · raizeiro', { b: '#c8a060', x: 1400, y: 120 }); }],
    [tE - 0.1, (a, b) => { c.frame('elisa', { yaw: 0.3, d: 2.8, h: 1.55, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, tE, '🩺 DRA. ELISA · médica', { b: '#2a9d8f', x: 1400, y: 120 }); }],
    [tN - 0.1, (a, b) => { c.frame('nando', { yaw: 0.1, d: 2.2, h: 1.0, f: 44, t0: a, t1: b, to: { d: 1.9 } }); cardAt(c, tN, '🧒 NANDO · 10 anos', { b: '#2a8ad6', x: 1400, y: 120 }); }],
  ]);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tL = at(c, 'lobo-guará'), tF = at(c, 'muita fruta'), tR = at(c, 'chama ele de Ruivo'); c.sfx('crickets', 0, 0.4);
  hide(c, ['nando']); const wx = lerp(-15, -7.6, ease.io(prog(t, 0.5, tL + 1.5)));
  CE(c, { tod: 'night', lamp: 1, stars: 1, ...wolfAt(c, wx, 14.0, PI / 2, t < tL + 1.5 ? 1 : 0) });
  c.track('nando', [{ t: 0, p: G(-4.6, 9.4), ry: -0.5, a: 'idle', e2: 'surprised' }, { t: tR, p: G(-4.6, 9.4), ry: -0.5, a: 'wave', e2: 'happy' }]);
  c.glow([-4, H(-4, 9) + 2.2, 9], 0xffc070, 8);
  cuts(c, [
    [0, (a, b) => { pan(c, [-1, 2.0, 19.5], [-2.5, 1.8, 18.5], [-8, 1.0, 13], [-6.5, 1.0, 13], 44, a, b); if (t > tL) title(c, '🐺 UM LOBO-GUARÁ', tL); }],
    [tF - 0.1, (a, b) => { pan(c, [-5.2, 1.4, 17.6], [-5.4, 1.3, 17.0], [-7.2, 1.0, 13.6], null, 42, a, b); cardAt(c, tF, '🍈 LOBEIRA, A FRUTA-DO-LOBO', { b: '#6aa03a', y: 110 }); }],
    [tR - 0.1, (a, b) => { pan(c, [-1.2, 1.6, 15.5], [-1.6, 1.5, 14.8], [-5, 0.8, 11], null, 44, a, b); title(c, '🧡 RUIVO', tR + 0.2, { bg: '#e0702a' }); }],
  ]);
};

// ================= VANTAGENS =================
SHOTS.b09 = (c) => {
  const t = c.t; const tC = at(c, 'floresta de cabeça'), tR = at(c, 'mas as raízes');
  hide(c, ['dora']); CE(c, { tod: 'day' });
  if (t < tR - 0.1) { c.track('dora', [{ t: 0, p: G(28, -20), ry: 0.3, a: 'point', e2: 'happy' }]); pan(c, [33, H(33, -12) + 2.4, -12], [31, H(31, -12) + 2.2, -12.5], [26, 2.4 + H(26, -22), -22]); if (t > tC) title(c, '🙃 FLORESTA DE CABEÇA PRA BAIXO', tC, { bg: '#2a9d4f', size: 66 }); }
  else { // corte do chão: raízes de 15 m (desenho)
    const k = ease.oo(prog(t, tR, tR + 2.5)); let svg = `<svg width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="380" fill="#9ad0f0"/><rect y="380" width="1920" height="700" fill="#a8582e"/><rect y="380" width="1920" height="40" fill="#c8b060"/>`;
    for (const [x, s] of [[520, 1], [960, 1.2], [1400, 0.9]]) { svg += `<path d="M${x} 380 q -20 -90 ${30 * s} -160" stroke="#5a4636" stroke-width="${22 * s}" fill="none"/><ellipse cx="${x + 40 * s}" cy="${215 - 20 * s}" rx="${110 * s}" ry="${45 * s}" fill="#6a8a3a"/>`;
      const L = 640 * k * s; svg += `<path d="M${x} 400 L${x} ${400 + L}" stroke="#e8d0a0" stroke-width="${14 * s}"/>`; for (let i = 1; i < 6; i++) { const y = 400 + L * i / 6; svg += `<path d="M${x} ${y} l${(i % 2 ? 1 : -1) * 70 * s} ${40}" stroke="#e8d0a0" stroke-width="${6 * s}"/>`; } }
    svg += `<line x1="1700" y1="400" x2="1700" y2="${400 + 640 * k}" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/></svg>`;
    c.ui(`<div class="abs" style="left:0;top:0">${svg}</div>`); bigAt(c, tR + 0.8, 'ATÉ 15 m', { x: 1700, y: 1000, size: 70, color: '#fff', glow: 'rgba(0,0,0,.5)' }); c.camSet([0, 50, 0], [0, 50, -10], 46); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const tE = at(c, 'esponja'), tV = at(c, 'Por isso a vereda'), tS = at(c, 'Só o Cerrado'); c.sfx('water', tV, 0.4);
  hide(c, []); CE(c, { tod: t < tV ? 'storm' : 'day', rain: t < tV ? 0.6 : 0, vereda: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [-20, 4, 4], [-18, 3.6, 2], [-26, 1, -10], null, 46, a, b); if (t > tE) cardAt(c, tE, '🧽 A TERRA BEBE A CHUVA', { b: '#7ab8ff', y: 110 }); }],
    [tV - 0.1, (a, b) => { pan(c, [-30, 0.5, 30], [-22, 0.2, 30.5], [-10, -3, 35], [-2, -3, 35], 44, a, b); }],
    [tS - 0.1, (a, b) => { pan(c, [40, 30, 70], [30, 24, 60], [0, -3, 34], null, 46, a, b); bigAt(c, tS + 0.6, '≈ 70%', { color: '#7ad0ff', glow: 'rgba(120,200,255,.6)', y: 300 }); cardAt(c, tS + 0.9, '💧 da água do Rio São Francisco', { b: '#7ab8ff', y: 430, size: 44 }); }],
  ]);
};
SHOTS.b11 = (c) => {
  const t = c.t; const tT = at(c, 'treze mil'), tJ = at(c, 'E o Seu Joviano');
  hide(c, ['joviano', 'nando']); CE(c, { tod: 'day' });
  const fruits = [['pequi', '🟡'], ['baru', '🟤'], ['cagaita', '🟢'], ['mangaba', '🍐'], ['buriti', '🟠']];
  if (t < tJ - 0.1) { pan(c, [8, 3, 18], [3, 3, 18], [-6, 1.6, 12], [-10, 1.6, 10]);
    fruits.forEach(([n, e], i) => { const t0 = at(c, n); if (t > t0) c.ui(card(`${e} ${n.toUpperCase()}`, { x: 260 + i * 350, y: 120, size: 40, b: '#c8a060', s: pop(t, t0, 0.3) || 1 })); });
    if (t > tT) bigAt(c, tT, '≈ 13 MIL ESPÉCIES', { size: 96, y: 420, color: '#9aea7a', glow: 'rgba(120,220,90,.6)' }); }
  else { c.track('joviano', [{ t: 0, p: G(-15, 0.5), ry: 0.5, a: 'tinker', e2: 'happy', hold: 'bottle' }]); c.track('nando', [{ t: 0, p: G(-13.9, 1.6), ry: -PI / 2 - 0.4, a: 'idle', e2: 'surprised' }]);
    c.frame('joviano', { yaw: -0.3, d: 3.4, h: 1.4, f: 44, t0: tJ - 0.1, to: { d: 3.0 } }); cardAt(c, tJ + 0.4, '🍵 CHÁ · 🍯 XAROPE · 🫙 POMADA', { b: '#c8a060', y: 110 }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tI = at(c, 'Na seca'), tR = at(c, 'E toda noite'); c.sfx('cheer', 0.4, 0.3);
  hide(c, ['nando']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'dusk', party: 1, lamp: 1, smoke: 1 }); street(c, 22, { a: 'dance' }); pan(c, [-2, 3.2, 8], [1, 3.0, 7], [-2, 1.2, -2.2], null, 46, a, b); title(c, '🍚 ARROZ COM PEQUI', 0.4, { bg: '#e0a020' }); }],
    [tI - 0.1, (a, b) => { CE(c, { tod: 'dry', dry: 1, ipe: 1 }); pan(c, [-60, 30, 40], [-40, 26, 30], [0, 4, -30], null, 46, a, b); if (t > at(c, 'amarelos')) title(c, '💛 IPÊS AMARELOS', at(c, 'amarelos'), { bg: '#c8a000' }); }],
    [tR - 0.1, (a, b) => { CE(c, { tod: 'night', lamp: 1, stars: 1, ...wolfAt(c, -6.4, 13.6, PI / 2 + 0.3, 0) }); c.track('nando', [{ t: 0, p: G(-4.2, 10.0), ry: -0.7, a: 'sit', e2: 'happy', y: 0.0 }]); c.glow([-4, H(-4, 9) + 2.2, 9], 0xffc070, 8);
      pan(c, [-2.0, 1.6, 17.5], [-2.6, 1.5, 16.8], [-5.6, 0.9, 12], null, 44, a, b); }],
  ]);
};

// ================= PREÇO =================
SHOTS.b13 = (c) => {
  const t = c.t; const tC = at(c, 'A chuva vem'), tD = at(c, 'Depois'), tF = at(c, 'fogo'); c.sfx('wind', tD, 0.4);
  hide(c, []);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day' }); pan(c, [40, 12, 40], [34, 10, 34], [0, 2, 0], null, 46, a, b); title(c, '💸 MAS O CERRADO COBRA', 0.3); }],
    [tC - 0.1, (a, b) => { CE(c, { tod: 'storm', rain: 0.7 }); pan(c, [30, 8, 20], [26, 7, 16], [0, 2, -10], null, 46, a, b); cardAt(c, tC, '🌧️ OUTUBRO ➜ MARÇO', { b: '#7ab8ff', y: 110 }); }],
    [tD - 0.1, (a, b) => { CE(c, { tod: 'dry', dry: 1, vereda: 0.7 }); pan(c, [30, 6, 20], [26, 5, 17], [0, 2, -10], null, 46, a, b); cardAt(c, tD, '☀️ MESES QUASE SEM CHUVA', { b: '#e0a060', y: 110 }); tint(c, 'rgba(255,180,80,.12)'); }],
    [tF - 0.2, (a, b) => { CE(c, { tod: 'dry', dry: 1, burnt: 0.5 }); const F = c.PROPS.fire; F.visible = true; F.position.set(36, H(36, 6), 6); F.scale.setScalar(3); c.glow([36, H(36, 6) + 2, 6], 0xff7a2a, 30); c.puffs([36, H(36, 6) + 2, 6], 1, { rise: 8, spread: 4 });
      pan(c, [46, 5, 20], [44, 5, 18], [36, 2, 6], null, 44, a, b); stampAt(c, tF, '🔥 FOGO', { top: 760, color: '#ff8a3a' }); c.sfx('crackle', tF, 0.5); }],
  ]);
};
SHOTS.b14 = (c) => {
  const t = c.t; const tR = at(c, 'e as raízes'), tB = at(c, 'Duas semanas'), tJ = at(c, 'já está brotando'); c.sfx('twinkle', tJ, 0.4);
  hide(c, ['joviano']); const sp = t > tB ? 1 : 0; CE(c, { tod: 'day', dry: sp ? 0.3 : 1, burnt: 1, sprout: sp });
  c.track('joviano', [{ t: 0, p: G(34, 4), ry: -0.3, a: sp ? 'point' : 'kneel', e2: sp ? 'happy' : 'neutral' }]);
  if (t < tB - 0.1) { c.frame('joviano', { yaw: 0.6, d: 3.6, h: 1.1, f: 44, side: -0.6, to: { d: 3.2 } }); cardAt(c, 0.4, '🪵 CASCA GROSSA, QUASE CORTIÇA', { b: '#c8a060', x: 1400, y: 110, size: 42 }); if (t > tR) cardAt(c, tR, '🌱 RAÍZES GUARDADAS NA TERRA', { b: '#6aa03a', x: 1400, y: 230, size: 42 }); }
  else { pan(c, [44, 4, 20], [42, 3.5, 18], [36, 0, 6], null, 46, tB - 0.1, c.dur); cardAt(c, tB, '📅 2 SEMANAS DEPOIS', { b: '#fff', y: 110 }); if (t > tJ) stampAt(c, tJ, '🌱 BROTANDO!', { color: '#7ae07a' }); }
};
SHOTS.b15 = (c) => {
  const t = c.t; const tT = at(c, 'No terceiro ano'), tR = at(c, 'roça'), tE = at(c, 'estrada morro acima'); c.sfx('hit', tT + 1, 0.3);
  hide(c, []); const cut = ease.io(prog(t, tT, tR + 0.6));
  CE(c, { tod: 'day', cut, more: 1 });
  cuts(c, [
    [0, (a, b) => { street(c, 26); pan(c, [-30, 18, 26], [-24, 16, 22], [0, 1, -4], null, 46, a, b); cardAt(c, 0.4, '🏘️ A VILA CRESCE', { b: '#2a6ad6', y: 110 }); }],
    [tT - 0.1, (a, b) => { line(c, 8, -20, -24, 20, -24, { a: (i) => i % 2 ? 'crank' : 'tinker', ry: PI, j: 2 }); pan(c, [26, 20, 0], [20, 22, -4], [0, 6, -38], null, 46, a, b); if (t > tR) title(c, '🌽 ROÇA NA ENCOSTA', tR, { bg: '#c06a1a' }); }],
    [tE - 0.1, (a, b) => { pan(c, [16, 4, -14], [14, 10, -16], [10, 4, -40], [10, 10, -66], 46, a, b); cardAt(c, tE, '🛣️ ESTRADA PRA CHAPADA', { b: '#e0a060', y: 110 }); }],
  ]);
};
SHOTS.b16 = (c) => {
  const t = c.t; const tS = at(c, 'sem as raízes'), tM = at(c, 'Mas a roça'), tG = at(c, 'dá tudo certo');
  hide(c, ['dora', 'joviano']); CE(c, { tod: 'day', cut: 1, more: 1 });
  c.track('dora', [{ t: 0, p: G(6, -24), ry: PI / 2 + 0.3, a: 'shout', e2: 'worried' }, { t: tM, p: G(6, -24), ry: PI / 2 + 0.3, a: 'shrug', e2: 'worried' }]);
  c.track('joviano', [{ t: 0, p: G(8, -23.2), ry: -PI / 2 - 0.3, a: 'idle', e2: 'neutral', hold: 'hoe' }]);
  if (t < tM - 0.1) { c.frame('dora', { yaw: 0.4, d: 3.4, h: 1.7, f: 44, to: { d: 3.0 } }); if (t > tS) cardAt(c, tS, '🌧️ ➜ ↘️ A CHUVA ESCORRE', { b: '#ff7a5a', y: 110 }); }
  else { line(c, 10, -16, -30, 16, -34, { a: 'tinker', ry: PI, j: 2 }); pan(c, [-14, 10, -12], [-10, 10, -14], [4, 3, -32], null, 46, tM - 0.1, c.dur); if (t > tG) title(c, '✅ DÁ TUDO CERTO', tG, { bg: '#2a9d4f' }); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); hide(c, ['nando']); CE(c, { tod: 'dusk', lamp: 1, ...wolfAt(c, -6.4, 13.6, PI / 2 + 0.3) });
  c.track('nando', [{ t: 0, p: G(-4.2, 10.0), ry: -0.7, a: 'wave', e2: 'happy' }]); c.glow([-4, H(-4, 9) + 2.2, 9], 0xffc070, 6);
  pan(c, [-1.5, 1.8, 17], [-2.2, 1.7, 16], [-5.4, 1.0, 11.8]); subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b18 = (c) => {
  const t = c.t; const tR = at(c, 'Primeiro um risco'), tVa = at(c, 'depois uma valeta'), tVo = at(c, 'depois uma voçoroca'); c.sfx('dramatic', 0.2, 0.4);
  hide(c, []); let gv = 0.0; if (t > tR) gv = 0.04; if (t > tVa) gv = 0.2; if (t > tVo) gv = ease.io(prog(t, tVo, c.dur)) * 0.55 + 0.35;
  CE(c, { tod: 'day', cut: 1, rain: 0.4, gully: gv, vereda: 0.7, flow: 0.6 });
  if (t < tR) { pan(c, [30, 14, 10], [26, 12, 8], [10, 0, 10]); title(c, '⚠️ TEM UM PORÉM', 0.3); }
  else pan(c, [20, 7, 30], [19, 9, 27], [10, -3, 24], [10, -3, 20], 46, tR, c.dur);
  if (t > tR) cardAt(c, tR, t > tVo ? '🕳️ VOÇOROCA' : t > tVa ? '〰️ VALETA' : '✏️ UM RISCO', { b: '#ff7a5a', y: 110, size: 60 });
};
SHOTS.b19 = (c) => {
  const t = c.t; const tS = at(c, 'setenta metros'), tC = at(c, 'calamidade'); c.sfx('dramatic', 0.2, 0.3);
  hide(c, []); CE(c, { tod: 'day', cut: 1, gully: 1, vereda: 0.6 });
  pan(c, [22, 22, 34], [18, 26, 30], [10, -3, 20]); tint(c, 'rgba(40,20,10,.35)');
  cardAt(c, 0.3, '📍 BURITICUPU (MA) · 2023', { b: '#fff', y: 90 });
  bigAt(c, 1.2, '+20 VOÇOROCAS', { y: 300, size: 100, color: '#ff8a5a', glow: 'rgba(255,120,80,.6)' });
  if (t > tS) bigAt(c, tS, 'ATÉ 70 m DE FUNDURA', { y: 470, size: 80, color: '#fff', glow: 'rgba(0,0,0,.6)' });
  if (t > tC) cardAt(c, tC, '🚨 CALAMIDADE · ~220 FAMÍLIAS FORA DE CASA', { b: '#ff5a5a', y: 640, size: 46 });
};
SHOTS.b20 = (c) => {
  const t = c.t; const tV = at(c, 'começa a secar'), tB = at(c, 'Os buritis'), tR = at(c, 'E o Ruivo');
  hide(c, ['nando', 'dora']); const ver = 1 - ease.io(prog(t, tV - 0.5, tB + 1)) * 0.8; CE(c, { tod: t < tR ? 'dry' : 'night', dry: 1, cut: 1, gully: 0.6, vereda: ver, lamp: t > tR ? 1 : 0, stars: 1 });
  if (t < tR - 0.1) { c.track('dora', [{ t: 0, p: G(-8, 29.6), ry: PI / 2 + 0.5, a: 'kneel', e2: 'worried' }]); pan(c, [-1, 1.2, 26], [-1.5, 1.0, 25], [-10, -2.5, 33], null, 44); if (t > tV) title(c, '🏜️ A VEREDA SECA', tV); }
  else { c.track('nando', [{ t: 0, p: G(-4.2, 10.0), ry: -0.7, a: 'sit', e2: 'sad' }]); c.glow([-4, H(-4, 9) + 2.2, 9], 0xffc070, 6); pan(c, [-2.0, 1.6, 17.5], [-2.4, 1.5, 17], [-5.4, 0.9, 12]); cardAt(c, tR + 0.6, '🐺❓ NADA DO RUIVO', { b: '#e0702a', y: 110 }); }
};

// ================= CLÍMAX =================
SHOTS.b21 = (c) => {
  const t = c.t; const tE = at(c, 'A enxurrada'), tC = at(c, 'cai direto'), tD = at(c, 'começa a desmoronar'); c.sfx('water', 0, 0.6); c.sfx('crash', tD + 0.2, 0.5); flashAt(c, [0.8]);
  hide(c, []); CE(c, { ...STORM, chunk: prog(t, tD, tD + 1.6) });
  cuts(c, [
    [0, (a, b) => { pan(c, [-6, 9, 4], [-4, 8, 2], [10, 6, -40], null, 46, a, b); title(c, '🌧️ A MAIOR CHUVA EM 10 ANOS', 0.3, { bg: '#2a4a8a', size: 66 }); }],
    [tE - 0.1, (a, b) => { pan(c, [28, 16, -6], [26, 14, -8], [10, 3, -36], [10, 1, -12], 46, a, b); cardAt(c, tE, '🟤 ENXURRADA', { b: '#c08a5a', y: 110 }); }],
    [tC - 0.1, (a, b) => { pan(c, [18, 5, 6], [17.5, 4.6, 8], [10, -1, 12], null, 44, a, b); }],
    [tD - 0.2, (a, b) => { pan(c, [16.5, 2.6, 9.5], [16.2, 2.5, 10], [10, -2, 13.5], null, 44, a, b); c.shake(0.03 * (1 - prog(t, tD, tD + 1.5))); stampAt(c, tD, '⚠️ DESMORONANDO', { top: 150, color: '#ff7a5a' }); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tL = at(c, 'lá em cima'); flashAt(c, [1.0]);
  hide(c, ['dora']); CE(c, { ...STORM, chunk: 1 });
  c.track('dora', [{ t: 0, p: G(15.4, 15.4), ry: -PI / 2, a: 'lookdown', e2: 'scared', hold: 'light' }, { t: tL - 1.2, p: G(15.4, 15.4), ry: -PI / 2 - 1.2, a: 'think', e2: 'worried', hold: 'light' }, { t: tL, p: G(15.4, 15.4), ry: PI + 0.4, a: 'pointup', e2: 'angry', hold: 'light' }]);
  c.torch([15.4, H(15.4, 15.4) + 1.6, 15.4], [12, H(12, 14), 14], 25);
  if (t < tL - 0.2) c.frame('dora', { yaw: -0.4, d: 2.7, h: 1.5, f: 44, to: { d: 2.3 } });
  else { pan(c, [19.5, H(19, 17) + 2.2, 18.5], [20, H(19, 17) + 2.4, 19.5], [12, 6, -30], [12, 10, -50], 46, tL - 0.2, c.dur); title(c, '⛰️ PARAR A ÁGUA LÁ EM CIMA', tL, { bg: '#2a6ad6', top: 820 }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tV = at(c, 'eles abrem valetas'), tP = at(c, 'pro cerrado que sobrou'); c.sfx('hit', 1.0, 0.3); c.sfx('hit', 2.2, 0.3); flashAt(c, [3.0]);
  hide(c, ['dora', 'joviano', 'nando']); const di = t > tV + 1.5 ? 1 : 0; CE(c, { ...STORM, chunk: 1, ditch: di });
  diggers(c, 22);
  c.track('joviano', [{ t: 0, p: G(11.2, -23.6), ry: PI / 2, a: 'crank', e2: 'angry', hold: 'hoe' }]);
  c.track('dora', [{ t: 0, p: G(8.4, -22.6), ry: PI / 2, a: 'tinker', e2: 'worried', hold: 'hoe' }]);
  c.track('nando', [{ t: 0, p: G(9.6, -26), ry: PI, a: 'idle', e2: 'worried', hold: 'light' }]); c.torch([9.6, H(9.6, -26) + 1, -26], [10, H(10, -23), -23], 120);
  cuts(c, [
    [0, (a, b) => { c.frame('joviano', { yaw: 0.8, d: 3.2, h: 1.4, f: 44, t0: a, t1: b, to: { d: 2.8 } }); title(c, '⛏️ TODO MUNDO DE ENXADA', 0.3, { bg: '#c06a1a' }); }],
    [tV - 0.1, (a, b) => { pan(c, [24, 16, -10], [22, 18, -14], [10, 4, -34], null, 46, a, b); if (t > tP) cardAt(c, tP, '↪️ A ÁGUA VAI PRO CERRADO', { b: '#7ad88a', y: 110 }); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tP = at(c, 'Ela chega perto'), tC = at(c, 'cede'), tJ = at(c, 'E o Seu Joviano'); c.sfx('crash', tC, 0.5); flashAt(c, [0.6]);
  hide(c, ['dora', 'joviano']); const gv = t > tC ? 0.9 : 0.85; CE(c, { ...STORM, ditch: 1, gully: gv, chunk: prog(t, tC, tC + 1.2) });
  const hz = CER_HEAD(0.85);
  c.track('dora', [{ t: 0, p: G(16, 4), ry: PI * 0.85, a: 'run', e2: 'worried', hold: 'light' }, { t: tP - 0.2, p: G(13.6, hz - 0.3), ry: -PI / 2, a: 'walk', e2: 'worried', hold: 'light' }, { t: tP + 0.6, p: G(12.7, hz - 0.3), ry: -PI / 2, a: 'lookdown', e2: 'scared', hold: 'light' }, { t: tC, p: G(12.7, hz - 0.3, -0.25), ry: -PI / 2, a: 'panic', e2: 'scared' },
    { t: tJ + 0.3, p: G(14.8, hz - 0.6), ry: PI / 2, a: 'fall', e2: 'scared' }, { t: c.dur, p: G(15.2, hz - 0.6), ry: PI / 2, a: 'kneel', e2: 'cry' }]);
  c.track('joviano', [{ t: 0, p: G(18, 6), ry: PI, a: 'run', e2: 'worried' }, { t: tC - 0.2, p: G(15.6, hz - 0.6), ry: -PI / 2, a: 'run', e2: 'scared' }, { t: tJ, p: G(15.2, hz - 0.6), ry: -PI / 2, a: 'point', e2: 'scared' }, { t: tJ + 0.5, p: G(15.8, hz - 0.6), ry: -PI / 2, a: 'hug', e2: 'worried' }]);
  c.torch([16, H(16, hz) + 2, hz + 2], [12.7, H(12.7, hz), hz], 8);
  if (t < tC - 0.15) pan(c, [19, 3.2, hz + 5], [18.5, 3.0, hz + 4.5], [13, 0, hz - 0.5], null, 44);
  else c.cam([{ t: tC - 0.15, p: [14.2, H(14, hz) + 1.9, hz + 3.6], l: [13.4, H(13, hz) + 0.4, hz - 0.4], f: 44 }, { t: c.dur, p: [14.8, H(14, hz) + 2.0, hz + 3.4], l: [14.2, H(14, hz) + 0.6, hz - 0.5], f: 44 }]);
  if (t > tC) { c.shake(0.04 * (1 - prog(t, tC, tC + 1.2))); stampAt(c, tC, '💥 O CHÃO CEDE!', { top: 150, color: '#ff7a5a' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tQ = at(c, 'Às quatro'), tT = at(c, 'três passos'), tN = at(c, 'ela não andou'); c.sfx('cheer', tN + 0.3, 0.4);
  hide(c, ['dora', 'joviano', 'elisa', 'nando']); const st = t > at(c, 'a chuva para') + 0.5; CE(c, st ? { tod: 'dawn', cut: 1, gully: 0.92, vereda: 0.3, ditch: 1, lamp: 1 } : { ...STORM, gully: 0.92, ditch: 1, rain: 0.5 });
  if (t < tT - 0.1) { pan(c, [22, 12, 24], [20, 10, 20], [10, -1, 12]); cardAt(c, 0.3, '🕓 4:00', { b: '#fff', y: 110 }); }
  else if (t < tN - 0.1) { pan(c, [17, 2.8, 16], [16.5, 2.6, 14.5], [10, 0, 9.5], null, 44, tT - 0.1, tN); cardAt(c, tT, '👣👣👣 3 PASSOS', { b: '#ffd21f', y: 110 }); }
  else { const S = (n, x, z, ry, a, e) => c.track(n, [{ t: 0, p: G(x, z), ry, a, e2: e }]);
    S('dora', 15.6, 9.2, -PI / 2 - 0.5, 'tired', 'happy'); S('joviano', 16.6, 8.0, -PI / 2 - 0.2, 'idle', 'happy'); S('elisa', 14.8, 7.0, -PI / 2, 'clap', 'happy'); S('nando', 15.6, 6.4, -PI / 2, 'cheer', 'happy');
    pan(c, [22, 3.2, 12.5], [21, 3.0, 11.5], [14.6, 1.0, 8.2], null, 44, tN - 0.1, c.dur); title(c, '✋ PAROU', tN, { bg: '#2a9d4f' }); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tB = at(c, 'barraginhas'), tE = at(c, 'A ideia é da Embrapa'), tC = at(c, 'Cada uma enche'), tM = at(c, 'mil metros'); c.sfx('water', tC, 0.3);
  hide(c, ['dora', 'joviano']); const bv = ease.io(prog(t, tB, tE + 2)); CE(c, { tod: 'day', dry: 0.6, cut: 1, gully: 0.92, barr: bv, rain: t > tC ? 0.4 : 0, vereda: 0.4 });
  cuts(c, [
    [0, (a, b) => { line(c, 10, -20, -26, 20, -30, { a: 'tinker', ry: PI, j: 3 }); c.track('dora', [{ t: 0, p: G(-1, -21.8), ry: PI, a: 'crank', e2: 'happy', hold: 'hoe' }]); c.track('joviano', [{ t: 0, p: G(-6.5, -22.5), ry: PI - 0.4, a: 'tinker', e2: 'happy', hold: 'hoe' }]);
      pan(c, [-3, 6, -10], [-1, 7, -12], [-4, 2, -28], null, 46, a, b); if (t > tB) title(c, '🥣 BARRAGINHAS', tB, { bg: '#2a6ad6' }); }],
    [tE - 0.1, (a, b) => { pan(c, [30, 26, 4], [24, 30, 0], [0, 4, -36], null, 46, a, b); cardAt(c, tE, '🌽 EMBRAPA MILHO E SORGO · SETE LAGOAS (MG)', { b: '#7ad88a', y: 100, size: 42 }); }],
    [tC - 0.1, (a, b) => { pan(c, [-16, H(-16, -31) + 4, -31], [-15, H(-16, -31) + 3.6, -32], [-10, H(-10, -38), -38], null, 42, a, b); cardAt(c, tC, '🔁 10 A 15 CHEIAS POR ANO', { b: '#7ab8ff', y: 100 }); if (t > tM) bigAt(c, tM, '≈ 1.000 m³ ➜ ⬇️ TERRA', { y: 330, size: 84, color: '#7ad0ff', glow: 'rgba(120,200,255,.6)' }); }],
  ]);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tJ = at(c, 'O Seu Joviano diz'), tP = at(c, 'planta água'); c.sfx('twinkle', tP, 0.4);
  hide(c, ['joviano', 'nando']); CE(c, { tod: 'day', cut: 1, regrow: ease.io(prog(t, 0, tJ)) * 0.6, barr: 1, gully: 0.92, heal: 0.3 });
  if (t < tJ - 0.1) { line(c, 12, -22, -30, 22, -36, { a: 'kneel', ry: PI, j: 3 }); pan(c, [-26, 14, -8], [-20, 14, -10], [0, 3, -34]); cardAt(c, 0.3, '🌱 PEQUI · BARU · IPÊ', { b: '#7ad88a', y: 110 }); }
  else { c.track('joviano', [{ t: 0, p: G(2, -24), ry: 0.3, a: 'talk', e2: 'happy', hold: 'flower' }]); c.track('nando', [{ t: 0, p: G(3.2, -23), ry: -PI / 2 - 0.6, a: 'idle', e2: 'happy' }]);
    c.frame('joviano', { yaw: -0.9, d: 3.2, h: 1.4, f: 44, t0: tJ - 0.1, to: { d: 2.8 } }); if (t > tP) stampAt(c, tP, '💧 A GENTE PLANTA ÁGUA', { top: 140, color: '#7ad0ff' }); }
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tV = at(c, 'A vereda volta'), tR = at(c, 'E numa noite'), tF = at(c, 'com dois filhotes'); c.sfx('crickets', tR, 0.4); c.sfx('aww', tF, 0.4);
  hide(c, ['nandov']); const W = lerp(-14, -6.8, ease.io(prog(t, tR, tF)));
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', cut: 1, regrow: 1, barr: 1, gully: 0.92, heal: 1, more: 1 }); pan(c, [26, 12, 6], [23, 11, 7], [10, -2, 20], null, 46, a, b); cardAt(c, 0.3, '⏩ ANOS DEPOIS', { b: '#fff', y: 110 }); }],
    [tV - 0.1, (a, b) => { CE(c, { tod: 'day', cut: 1, regrow: 1, barr: 1, gully: 0.92, heal: 1, more: 1, vereda: 1 }); pan(c, [-30, 2, 27], [-22, 2.2, 27.5], [-10, 3, 36], [-2, 4, 36], 44, a, b); }],
    [tR - 0.1, (a, b) => { CE(c, { tod: 'night', lamp: 1, stars: 1, regrow: 1, cut: 1, heal: 1, gully: 0.92, more: 1, ...wolfAt(c, W, 13.4, PI / 2, t < tF ? 1 : 0, 2) }); c.track('nandov', [{ t: 0, p: G(-3.8, 9.3), ry: -0.5, a: 'idle', e2: 'happy' }]); c.glow([-4, H(-4, 9) + 2.2, 9], 0xffc070, 8);
      pan(c, [-1, 2.0, 19.5], [-2.0, 1.8, 18.6], [-7.5, 0.9, 13], [-6.4, 0.9, 13], 44, a, b); if (t > tF) title(c, '🐺🐾🐾 COM DOIS FILHOTES', tF, { bg: '#e0702a' }); }],
  ]);
};
SHOTS.b29 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou quando'), tA = at(c, 'é a que a gente não vê');
  hide(c, ['dora', 'nandov', 'joviano']); CE(c, { tod: 'dusk', cut: 1, regrow: 1, barr: 1, gully: 0.92, heal: 1, more: 1, vereda: 1, lamp: 1, smoke: 1 });
  c.track('dora', [{ t: 0, p: G(-8, 29.0), ry: PI / 2 + 0.6, a: 'idle', e2: 'happy' }]); c.track('nandov', [{ t: 0, p: G(-9.2, 28.6), ry: PI / 2 + 0.3, a: 'idle', e2: 'happy' }]); c.track('joviano', [{ t: 0, p: G(-6.8, 28.2), ry: PI / 2 + 0.9, a: 'idle', e2: 'happy' }]);
  if (t < tR) pan(c, [-60, 30, 60], [-46, 24, 50], [0, 0, 10]);
  else { pan(c, [-1.5, 0.8, 24], [-2.5, 1.0, 23], [-8, -1.6, 30], null, 44, tR, c.dur); if (t > tA) title(c, '💧 A ÁGUA QUE A GENTE NÃO VÊ', tA, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde');
  hide(c, ['dora', 'nandov', 'joviano', 'elisa']); CE(c, { tod: 'dusk', cut: 1, regrow: 1, barr: 1, gully: 0.92, heal: 1, more: 1, vereda: 1, lamp: 1, ...wolfAt(c, -12, 12.5, PI / 2 + 0.6, 0, 2) });
  const S = (n, x, z, ry, a) => c.track(n, [{ t: 0, p: G(x, z), ry, a, e2: 'happy' }]);
  S('dora', -8, 9.6, 0.2, 'wave'); S('nandov', -9.4, 10.2, 0.4, 'wave'); S('joviano', -6.6, 10.0, -0.1, 'idle'); S('elisa', -5.3, 9.6, -0.3, 'wave');
  pan(c, [-7.5, 2.4, 18.5], [-7.5, 2.2, 17.5], [-7.8, 1.2, 10]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
