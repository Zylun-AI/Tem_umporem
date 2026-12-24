// LONGO: "E se a humanidade tivesse que recomeçar na Era do Gelo?" — palito, 1920x1080.
// Cenário novo: 'gelo' (engine/envs34.js): Vila Marfim em volta da fogueira (0,0); cabanas de osso ERA_HUTS no semicírculo de trás (−z); frente (+z) livre pra câmera;
// tambor de ossos ERA_DRUM, varal ERA_RACK, esqueleto ERA_BONES, interior de cabana em ERA_IN (300,0,0). Leão vem do leste (+x). Também: farm, lab, void.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { ERA_HUTS, ERA_FIRE, ERA_DRUM, ERA_RACK, ERA_BONES, ERA_IN } from '/engine/envs34.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  fernanda: { style: 'palito', ...P0, shirt: 0x8a5a32, trim: 0xf0e0c0, shorts: 0x4a3a2a, hair: 'lia', scale: 0.96 },
  nestor: { style: 'palito', ...P0, shirt: 0x6a4a2a, trim: 0xd8c8a8, shorts: 0x3a3028, hair: 'old', cap: 0x4a3420 },
  rute: { style: 'palito', ...P0, shirt: 0xe8e0d0, trim: 0xd62828, shorts: 0x3a3a4a, scale: 0.96 },
  enzo: { style: 'palito', ...P0, shirt: 0x2a7ad6, trim: 0xf0e0c0, shorts: 0x4a3a2a, cap: 0xd62828, scale: 0.64 },
};
const IN = ERA_IN;
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const flash = (c, t0, col = '255,240,220') => { const k = 1 - prog(c.t, t0, t0 + 0.4); if (c.t > t0 && k > 0) tint(c, `rgba(${col},${0.8 * k})`); };
const GE = (c, p = {}) => c.env('gelo', p);
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const face = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);
const W = (p0, p1, t0, t1, a = 'walk', e2 = 'neutral', o = {}) => { const ry = face(p0, p1); return [{ t: t0, p: p0, ry, a, e2, ...o }, { t: t1, p: p1, ry, a, e2, ...o }]; };
// figurantes em volta da fogueira
const villagers = (c, n = 16, a = 'idle', e = 'happy', o = {}) => { for (let i = 0; i < n; i++) { const ang = PI * 0.15 + i / (n - 1) * PI * 0.7 + (o.rot ?? 0), r = (o.r ?? 5) + (i % 3) * 1.3; const x = Math.cos(ang) * r * (o.side ?? 1), z = -Math.sin(ang) * r * (o.zs ?? 1) + (o.dz ?? 0); c.mini(i, { p: [x, 0, z], ry: Math.atan2(-x, -z + (o.dz ?? 0)), a: typeof a === 'function' ? a(i) : a, e, s: i % 4 === 0 ? 0.62 : 0.95, hold: o.hold && i % 2 === 0 ? o.hold : undefined }); } };
const noMini = (c, n = 40) => { for (let i = 0; i < n; i++) c.mini(i, { p: [0, -60, 0] }); };
const TORCH8 = [[-4, 7], [4, 7], [-8, 3], [8, 3], [-6, -4], [6, -4], [14, 4], [14, 8]];
// noite da nevasca
const NIGHT = (o = {}) => Object.assign({ tod: 'night', snowfall: 1, wind: 0.9, lamp: 0.3, fire: 0.12 }, o);

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tO = at(c, 'dois olhos'); hide(c, ['enzo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GE(c, NIGHT({ fire: 0.15 + 0.05 * Math.sin(t * 3) })); S(c, 'enzo', [-1.5, 0, 2.5], PI / 2 + 0.4, 'idle', 'worried'); pan(c, [-6, 2.2, 12], [-5, 1.9, 9.5], [0, 0.8, -2], null, 46, t0, t1); fic(c); }],
    [tO, (t0, t1) => { GE(c, NIGHT({ fire: 0.1, lion: { x: 30 - (t - t0) * 2.2, z: 5, ry: -PI / 2, walk: 0.6, crouch: 0.6, eyes: true } })); pan(c, [10, 1.0, 6.5], [11, 1.0, 6.2], [26, 0.9, 5], [24, 0.9, 5], 16, t0, t1); vig(c, '0,0,0', 1.4); c.sfx('heartbeat', t0, 0.6); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('wind', 0.1, 0.5); };

SHOTS.b02 = (c) => { const t = c.t; const tL = at(c, 'é um lobinho'); hide(c, ['enzo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GE(c, NIGHT({ fire: 0.15, torches: [[14, 8]], lion: { x: 19 - (t - t0) * 0.4, z: 7, ry: -PI / 2 - 0.2, walk: 0.4, crouch: 0.5, eyes: true } })); pan(c, [15, 1.4, 12.5], [15.5, 1.3, 12], [18, 1.0, 7], null, 40, t0, t1); title(c, 'LEÃO-DAS-CAVERNAS', t0 + 0.6, { bg: '#8a1a1a' }); c.sfx('roar', t0 + 0.8, 0.5); }],
    [tL, (t0, t1) => { GE(c, NIGHT({ fire: 0.15, wolf: { x: 4, z: 7.5, ry: PI / 2 + 0.3, s: 0.5, howl: 0 } })); S(c, 'enzo', [2.4, 0, 7.0], PI / 2, 'idle', 'scared'); pan(c, [7.5, 1.0, 10.8], [7.2, 1.0, 10.4], [3.4, 0.7, 7.3], null, 44, t0, t1); cardAt(c, t0 + 0.3, '🐺 UM LOBINHO', { b: '#ffd21f', y: 80 }); }]]); };

SHOTS.b03 = (c) => { const t = c.t; hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 6 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,200,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Grande Silêncio'), tP = at(c, 'E as plantações'); hide(c, ['fernanda', 'nestor']); noMini(c);
  c.env('farm', { cycle: 0.5, dead: 1, plant: 1 }); S(c, 'fernanda', [-1.5, 0, 4.5], PI + 0.2, 'lookdown', 'sad'); S(c, 'nestor', [0.6, 0, 4.8], PI - 0.2, 'idle', 'worried');
  if (t < tP) pan(c, [3, 2.2, 13], [2.2, 2.0, 11], [0, 1, 2], null, 46); else pan(c, [-1.5, 1.0, 1.0], [-1.5, 1.1, 0.6], [-2.5, 0.6, -1], null, 44, tP, c.dur);
  if (t > tG) title(c, '🐝 O GRANDE SILÊNCIO', tG, { bg: '#3a3a4a' }); if (t > tP) stampAt(c, tP, 'SEM FRUTO', {}); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tS = at(c, 'Só de ida'), tV = at(c, 'vinte mil'); hide(c, ['fernanda', 'nestor', 'rute', 'enzo']); noMini(c);
  c.env('lab', { power: 1, alarm: t > tV ? 1 : 0 });
  S(c, 'fernanda', [-1.2, 0, 1.0], PI, 'idle', 'worried'); S(c, 'nestor', [0, 0, 1.4], PI, 'idle', 'worried'); S(c, 'rute', [1.2, 0, 1.0], PI, 'idle', 'neutral'); S(c, 'enzo', [0.6, 0, 0.3], PI, 'idle', 'surprised');
  pan(c, [0.5, 1.8, 6.5], [0.3, 1.7, 5.5], [0, 1.2, -2], null, 50);
  const ring = 0.5 + 0.5 * Math.sin(t * 3); c.ui(`<div class="abs" style="left:960px;top:430px;width:${380 + ring * 30}px;height:${380 + ring * 30}px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(140,220,255,.75) 35%, rgba(60,120,255,.35) 60%, rgba(0,0,0,0) 72%);mix-blend-mode:screen"></div>`);
  if (t > tS) stampAt(c, tS, 'SÓ DE IDA', { color: '#ff3b30', top: 760 }); if (t > tV) { bigAt(c, tV, '20.000 ANOS ATRÁS', { y: 120, size: 100, color: '#9ad8ff', glow: 'rgba(120,200,255,.7)' }); flash(c, c.dur - 0.5); }
  c.sfx('riser', 0.3, 0.4); c.sfx('whoosh', c.dur - 0.5, 0.6); fic(c); };

SHOTS.b06 = (c) => { const t = c.t; const tC = at(c, 'Uma camada'); hide(c, []); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, drum: false, fire: 0, lamp: 0, mam: { x: 40, z: -90, r: 30, n: 0.6, ry: 0.4, walk: true, s: 1 } });
  if (t < tC) { pan(c, [0, 6, 40], [0, 7, 30], [0, 10, -300], null, 50); bigAt(c, 0.5, '🌡️ −6 °C NA MÉDIA', { y: 200, size: 110, color: '#9ad8ff', glow: 'rgba(120,200,255,.6)' }); }
  else { pan(c, [-40, 30, -200], [-20, 34, -230], [40, 60, -420], null, 50, tC, c.dur); cardAt(c, tC + 0.3, '🧊 GELO DE ATÉ 3 KM DE ESPESSURA', { b: '#9ad8ff', y: 90 }); }
  c.sfx('wind', 0.1, 0.4); };

SHOTS.b07 = (c) => { const t = c.t; const tD = at(c, 'Dava pra'); hide(c, ['fernanda', 'enzo']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, drum: false, fire: 0, lamp: 0, snow: 0.8 });
  c.track('fernanda', W([-3, 0, 8], [3, 0, -2], 0, c.dur, 'walk', 'happy')); c.track('enzo', W([-4.4, 0, 8.8], [1.6, 0, -1.4], 0, c.dur, 'walk', 'happy'));
  c.frame('fernanda', { yaw: 0.9, d: 6, h: 1.4, f: 46 });
  bigAt(c, 0.4, '🌊 MAR −120 m', { y: 200, size: 120, color: '#5ac8ff' }); if (t > tD) cardAt(c, tD, '🚶 INGLATERRA → EUROPA, A PÉ', { b: '#5ac8ff', y: 360 }); };

SHOTS.b08 = (c) => { const t = c.t; const tE = at(c, 'que ia'), tM = at(c, 'Mamutes, cavalos'); hide(c, []); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, drum: false, fire: 0, lamp: 0, snow: 0.15, mam: { x: 10, z: -50, r: 22, n: 1, ry: 0.5, walk: true, s: 1, speed: 0.9 } });
  if (t < tM) { pan(c, [-30, 4, 30], [-20, 5, 24], [10, 2, -40], null, 46); title(c, 'A ESTEPE DOS MAMUTES', 0.4, { bg: '#c89a30' }); if (t > tE) cardAt(c, tE, '🌍 DA EUROPA AO ALASCA', { b: '#ffd21f', y: 200 }); }
  else { pan(c, [12, 2.5, -14], [16, 2.6, -16], [10, 2.4, -50], null, 42, tM, c.dur); cardAt(c, tM + 0.3, '🦣 🐎 🦬 🦌', { b: '#ffd21f', y: 80, size: 70 }); }
  c.sfx('wind', 0.1, 0.3); };

SHOTS.b09 = (c) => { const t = c.t; const tC = at(c, 'como eles'); hide(c, ['fernanda']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, drum: false, fire: 0, lamp: 0, snow: 0.8 }); S(c, 'fernanda', [0, 0, 4], 0.2, t > tC ? 'point' : 'talk', 'happy', { hold: 'book' });
  c.frame('fernanda', { yaw: 0.3, d: 3.0, f: 44, to: { d: 2.4 } }); cardAt(c, 0.4, 'FERNANDA · ARQUEÓLOGA', { b: '#ffd21f', y: 80, size: 46 }); if (t > tC) stampAt(c, tC, 'COMO SOBREVIVERAM', { color: '#ffd21f', size: 70 }); };

SHOTS.b10 = (c) => { const t = c.t; const tE = at(c, 'Ele entendia'); hide(c, ['nestor']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, fire: 0, lamp: 0, snow: 0.8 }); S(c, 'nestor', [ERA_RACK[0] - 0.6, 0, ERA_RACK[1] + 1.3], -0.3, t > tE ? 'point' : 'idle', 'smirk');
  c.frame('nestor', { yaw: 0.2, d: 3.4, f: 44, to: { d: 2.8 } }); cardAt(c, 0.4, 'SEU NESTOR · CURTUME DE FRANCA (SP)', { b: '#d6702a', y: 80, size: 44 }); if (t > tE) stampAt(c, tE, '👞 MESTRE DO COURO', { color: '#ffd21f', size: 70 }); };

SHOTS.b11 = (c) => { const t = c.t; const tE = at(c, 'E o Enzo'), tK = at(c, 'Ele tinha um caderno'); hide(c, ['rute', 'enzo']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, fire: 0, lamp: 0, snow: 0.8 });
  cuts(c, [[0, (t0, t1) => { S(c, 'rute', [0, 0, 4], 0.1, 'wave', 'happy'); S(c, 'enzo', [9, 0, 9], 0, 'idle', 'happy'); c.frame('rute', { yaw: 0.2, d: 3.0, f: 44, t0, t1, to: { d: 2.6 } }); cardAt(c, t0 + 0.3, 'DRA. RUTE · MÉDICA', { b: '#ff6a6a', y: 80, size: 46 }); }],
    [tE, (t0, t1) => { S(c, 'rute', [-9, 0, 4], 0.1, 'idle', 'happy'); S(c, 'enzo', [1, 0, 6], -0.3, t > tK ? 'write' : 'cheer', 'happy', { hold: t > tK ? 'book' : undefined }); c.frame('enzo', { yaw: 0.2, d: 2.4, f: 44, t0, t1, to: { d: 2.0 } }); cardAt(c, t0 + 0.2, 'ENZO · 10 ANOS', { b: '#5ac8ff', y: 80, size: 46 }); if (t > tK) cardAt(c, tK, '✏️ 🦣🦏🐺', { b: '#5ac8ff', x: 1560, y: 520, size: 60 }); }]]); };

SHOTS.b12 = (c) => { const t = c.t; const tT = at(c, 'tinha uns três'), tC = at(c, 'Era tipo'); hide(c, ['enzo']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, fire: 0, lamp: 0, snow: 0.7, mam: { x: 6, z: -4, r: 0.01, n: 1 / 24, ry: -0.6, eat: 0.6, s: 1, one: true } });
  S(c, 'enzo', [3, 0, 1], PI * 0.8, 'lookup', 'surprised');
  if (t < tT) pan(c, [0.2, 0.7, 5.2], [0.4, 0.7, 4.8], [6, 2.8, -4], null, 50); else pan(c, [-5, 1.6, 7], [-4.5, 1.6, 6.5], [4.5, 1.9, -2], null, 46, tT, c.dur);
  if (t > tT) bigAt(c, tT, '📏 ~3 m DE ALTURA', { y: 160, size: 100 }); if (t > tC) stampAt(c, tC, '🐘 + 🧥', { color: '#ffd21f', size: 80, top: 840 }); c.sfx('bellow', 0.6, 0.4); };

// ===================== VILA MARFIM =====================
SHOTS.b13 = (c) => { const t = c.t; const tU = at(c, 'onde hoje'), tO = at(c, 'feitas com ossos'); hide(c, ['fernanda', 'enzo']); noMini(c);
  GE(c, { tod: 'day', hutsN: 0, camp: false, fire: 0, lamp: 0, snow: 0.7, bones: true }); const B = ERA_BONES;
  S(c, 'fernanda', [B[0] + 2.6, 0, B[1] + 3.4], 0.5, t > tO ? 'point' : 'talk', 'happy'); S(c, 'enzo', [B[0] + 3.6, 0, B[1] + 2.0], -2.0, 'idle', 'surprised');
  pan(c, [B[0] + 6, 2.4, B[1] + 9], [B[0] + 5, 2.2, B[1] + 8], [B[0] + 0.5, 0.8, B[1] + 1], null, 46);
  if (t > tU) cardAt(c, tU, '📍 MEZHYRICH · ~18 MIL ANOS', { b: '#ffd21f', y: 80, size: 46 }); if (t > tO) stampAt(c, tO, '🦴 CASAS DE OSSO', { color: '#f0e0c0', size: 80 }); };

SHOTS.b14 = (c) => { const t = c.t; const tQ = at(c, 'mais de quatrocentos'), tV = at(c, 'E a vila não'); hide(c, ['nestor', 'fernanda']); noMini(c);
  const nh = Math.min(6, Math.floor(prog(t, 0.3, tQ) * 7));
  GE(c, { tod: 'day', hutsN: nh, fire: 0.4, lamp: nh > 0 ? 0.6 : 0, snow: 0.8, bones: t > tV });
  if (t < tV) { villagers(c, 12, 'carry', 'happy', { r: 6 }); pan(c, [0, 6, 22], [0, 7, 19], [0, 1.5, -6], null, 48); if (t > tQ) bigAt(c, tQ, '+400 ANOS', { y: 160, size: 130 }); }
  else { noMini(c); const B = ERA_BONES; c.track('nestor', W([B[0] + 1, 0, B[1] + 2], [B[0] + 6, 0, B[1] - 3], tV, c.dur, 'carry', 'happy')); c.track('fernanda', W([B[0] - 0.5, 0, B[1] + 3], [B[0] + 4.5, 0, B[1] - 2], tV, c.dur, 'carry', 'happy'));
    pan(c, [B[0] + 10, 2.0, B[1] + 6], [B[0] + 11, 2.0, B[1] + 3], [B[0] + 2, 0.8, B[1] + 0.5], null, 46, tV, c.dur); cardAt(c, tV + 0.2, '🦴 SÓ OSSOS DE MAMUTES QUE JÁ TINHAM MORRIDO', { b: '#7ad88a', y: 80, size: 42 }); } };

SHOTS.b15 = (c) => { const t = c.t; const tP = at(c, 'Pele macia'), tR = at(c, 'E a doutora'); hide(c, ['nestor', 'rute', 'enzo']);
  GE(c, { tod: 'day', fire: 0.7, lamp: 0.7, snow: 0.9 });
  cuts(c, [[0, (t0, t1) => { villagers(c, 14, 'idle', 'happy', { r: 5 }); S(c, 'nestor', [-12, -40, 0], 0); S(c, 'rute', [-14, -40, 0], 0); S(c, 'enzo', [-16, -40, 0], 0); pan(c, [-8, 4, 20], [-4, 4.5, 18], [0, 2, -6], null, 48, t0, t1); title(c, '🦴 VILA MARFIM', t0 + 0.3, { bg: '#a87a3a' }); }],
    [tP, (t0, t1) => { noMini(c); S(c, 'nestor', [2, 0, 4.5], -0.4, 'tinker', 'happy', { hold: 'needle' }); S(c, 'enzo', [4.6, 0, 5.6], -1.6, 'idle', 'happy'); S(c, 'rute', [-14, -40, 0], 0); c.frame('nestor', { yaw: 0.3, d: 3.4, f: 44, t0, t1, to: { d: 2.9 } }); cardAt(c, t0 + 0.2, '🪡 AGULHA DE OSSO · PELE EM CAMADAS', { b: '#d6702a', y: 80, size: 44 }); }],
    [tR, (t0, t1) => { noMini(c); S(c, 'nestor', [-2, 0, 4], 0.4, 'idle', 'happy'); S(c, 'rute', [1, 0, 5], -0.3, 'cheer', 'happy'); S(c, 'enzo', [-0.6, 0, 4.8], -0.6, 'cheer', 'happy'); c.frame('rute', { yaw: 0.2, d: 3.2, f: 44, t0, t1 }); stampAt(c, t0 + 0.2, '🧤 ZERO DEDO CONGELADO', { color: '#7ad88a', size: 70, top: 110 }); }]]); };

SHOTS.b16 = (c) => { const t = c.t; const tG = at(c, 'uma geladeira'), tA = at(c, 'E água nunca'); hide(c, ['rute', 'enzo']); noMini(c);
  GE(c, { tod: 'day', fire: 0.8, lamp: 0.6, snow: 1 });
  if (t < tA) { S(c, 'enzo', [3, 0, 6], 0.8, 'crouch', 'happy'); S(c, 'rute', [1.2, 0, 7.4], 2.2, 'point', 'happy'); c.frame('enzo', { yaw: 0.9, d: 3.2, h: 1.0, f: 44, to: { d: 2.8 } }); if (t > tG) stampAt(c, tG, '❄️ GELADEIRA NATURAL', { color: '#9ad8ff', size: 66, top: 820 }); }
  else { S(c, 'enzo', [1.6, 0, 1.5], -2.2, 'idle', 'happy', { hold: 'pan' }); S(c, 'rute', [-1.8, 0, 1.8], 0.9, 'idle', 'happy'); pan(c, [3.5, 1.6, 6], [3.2, 1.5, 5.4], [0, 0.6, 0], null, 44, tA, c.dur); cardAt(c, tA + 0.2, '❄️ → 🔥 → 💧', { b: '#5ac8ff', y: 80, size: 64 }); } };

// ===================== O PREÇO =====================
SHOTS.b17 = (c) => { const t = c.t; const tB = at(c, 'A estepe era'), tL = at(c, 'e o leão'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GE(c, { tod: 'dusk', fire: 1, lamp: 1, snow: 1 }); villagers(c, 14, 'idle', 'worried'); pan(c, [0, 3, 18], [0, 3.2, 16], [0, 1.5, -4], null, 48, t0, t1); title(c, 'MAS TEM UM PORÉM…', t0 + 0.2); c.sfx('dramatic', t0 + 0.2, 0.5); }],
    [tB, (t0, t1) => { noMini(c); GE(c, { tod: 'dusk', fire: 1, lamp: 1, snow: 1, mam: { x: 60, z: -60, r: 16, n: 0.4, ry: -0.8, walk: true } }); pan(c, [30, 3, 10], [34, 3, 8], [60, 3, -60], null, 44, t0, t1); cardAt(c, t0 + 0.3, '🦏 RINOCERONTE-LANUDO · 🐻 URSO-DAS-CAVERNAS', { b: '#ff6a6a', y: 80, size: 42 }); }],
    [tL, (t0, t1) => { GE(c, { tod: 'dusk', fire: 1, lamp: 1, snow: 1, lion: { x: 40, z: 20 - (t - t0) * 0.6, ry: PI, walk: 0.7 } }); pan(c, [34, 1.4, 26], [34.5, 1.3, 25], [40, 1.1, 18], null, 40, t0, t1); stampAt(c, t0 + 0.2, '🦁 LEÃO-DAS-CAVERNAS', { color: '#ff3b30', size: 70, top: 120 }); c.sfx('roar', t0 + 0.4, 0.6); }]]); };

SHOTS.b18 = (c) => { const t = c.t; const tR = at(c, 'Por isso'), tN = at(c, 'Leão não gosta'); hide(c, ['nestor', 'enzo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GE(c, { tod: 'day', fire: 0, lamp: 0, snow: 0.6, lion: { x: 30 + (t - t0) * 1.8, z: -40, ry: PI / 2, walk: 0.8, s: 1 } }); pan(c, [26, 1.4, -32], [30, 1.4, -32], [34, 1.0, -40], [40, 1.0, -40], 36, t0, t1); cardAt(c, t0 + 0.3, '📏 MAIOR QUE OS LEÕES DE HOJE', { b: '#ff6a6a', y: 80, size: 46 }); }],
    [tR, (t0, t1) => { GE(c, { tod: 'dusk', fire: 1, lamp: 1 }); S(c, 'nestor', [-1.6, 0, 2.2], 2.4, 'crouch', 'neutral', { hold: 'bread' }); S(c, 'enzo', [1.5, 0, 2.4], -2.4, 'idle', 'happy'); pan(c, [0, 1.6, 7], [0, 1.4, 5.8], [0, 0.6, 0], null, 44, t0, t1); stampAt(c, t0 + 0.2, '🔥 A FOGUEIRA NUNCA APAGA', { color: '#ffa020', size: 76, top: 110 }); if (t > tN) cardAt(c, tN, '🔥 FOGO · 🥁 BARULHO · 👨‍👩‍👧‍👦 BANDO', { b: '#ffa020', y: 830, size: 46 }); }]]); };

SHOTS.b19 = (c) => { const t = c.t; const tO = at(c, 'Só se viam'); hide(c, ['fernanda', 'nestor', 'rute', 'enzo']); noMini(c);
  GE(c, { tod: 'night', fire: 0.9, lamp: 0.5, eyes: 10 });
  S(c, 'fernanda', [-1.6, 0, 2.5], PI, 'idle', 'scared'); S(c, 'nestor', [0, 0, 2.9], PI, 'idle', 'worried'); S(c, 'rute', [1.6, 0, 2.5], PI, 'idle', 'scared'); S(c, 'enzo', [0.8, 0, 2.0], PI, 'idle', 'scared');
  if (t < tO) pan(c, [0, 2.0, 10], [0, 1.9, 9], [0, 1.2, 0], null, 46); else pan(c, [0, 3.6, 8.5], [0, 3.6, 8.0], [0, 0.9, -18], null, 40, tO, c.dur);
  cardAt(c, 0.3, '🐺 LOBOS', { b: '#ff6a6a', y: 80 }); c.sfx('crickets', 0.2, 0.3); };

// ===================== TAPIOCA =====================
SHOTS.b20 = (c) => { const t = c.t; const tT = at(c, 'Ele deu'); hide(c, ['enzo']); noMini(c);
  GE(c, { tod: 'gray', fire: 0.6, lamp: 0.5, snow: 1, snowfall: 0.25, wind: 0.1, wolf: { x: 20, z: 14, ry: -2.2, s: 0.45, sleep: t < 1.5 } });
  S(c, 'enzo', [18.6, 0, 15.6], face([18.6, 0, 15.6], [20, 0, 14]), t > 1.2 ? 'crouch' : 'idle', t > tT ? 'happy' : 'surprised');
  if (t < tT) pan(c, [24, 1.4, 18.5], [23.5, 1.3, 18], [19.5, 0.5, 14.8], null, 44); else pan(c, [18.0, 0.8, 12.0], [18.2, 0.8, 12.2], [19.8, 0.5, 14.6], null, 44, tT, c.dur);
  if (t > tT) title(c, '🐺 TAPIOCA', tT, { bg: '#6a6a7a' }); c.sfx('wind', 0.1, 0.3); };

SHOTS.b21 = (c) => { const t = c.t; const tA = at(c, 'Mas a Fernanda'), tC = at(c, 'catorze mil'); hide(c, ['fernanda', 'enzo']);
  GE(c, { tod: 'day', fire: 0.8, lamp: 0.6, snow: 1, wolf: { x: 0.1, z: 4.9, ry: PI, s: 0.45 } });
  for (let i = 0; i < 40; i++) { if (i >= 7) { c.mini(i, { p: [0, -60, 0] }); continue; } const x = -4 + i * 1.0, z = 1.6 - Math.abs(x + 1) * 0.15; c.mini(i, { p: [x, 0, z], ry: face([x, 0, z], [0, 0, 5.4]), a: i % 3 ? 'shout' : 'point', e: 'angry', s: i % 3 === 0 ? 0.62 : 0.95 }); }
  S(c, 'enzo', [0, 0, 5.6], PI, 'hug', 'worried'); S(c, 'fernanda', [2.4, 0, 4.6], face([2.4, 0, 4.6], [-1, 0, 1.5]), t > tA ? 'talk' : 'idle', t > tA ? 'happy' : 'worried');
  if (t < tA) pan(c, [-7.5, 2.4, 8], [-7, 2.3, 7.5], [0, 1.0, 3.2], null, 46); else c.frame('fernanda', { yaw: -0.9, d: 2.6, f: 44, t0: tA, to: { d: 2.3 } });
  if (t < tA) stampAt(c, 0.4, '“MANDA EMBORA!”', { color: '#ff3b30', size: 70, top: 120 }); if (t > tC) cardAt(c, tC, '🇩🇪 BONN-OBERKASSEL · ~14 MIL ANOS', { b: '#ffd21f', y: 80, size: 46 }); };

SHOTS.b22 = (c) => { const t = c.t; const tS = at(c, 'E só sobreviveu'), tL = at(c, 'Foi assim'); hide(c, ['rute', 'enzo', 'fernanda']); noMini(c);
  GE(c, { tod: 'night', fire: 0.8, fireIn: 1, wolf: { x: IN[0] + 0.4, z: IN[2] + 1.4, ry: 0.4, s: 0.42, sleep: t < tL } });
  S(c, 'rute', [IN[0] - 0.4, 0, IN[2] + 2.0], 2.6, 'kneel', 'happy'); S(c, 'enzo', [IN[0] + 1.3, 0, IN[2] + 1.9], -2.2, 'sit', 'worried'); S(c, 'fernanda', [IN[0] - 1.8, 0, IN[2] + 0.6], 1.6, 'idle', 'happy');
  if (t < tL) pan(c, [IN[0] + 1.6, 1.5, IN[2] - 0.8], [IN[0] + 1.4, 1.4, IN[2] - 0.5], [IN[0], 0.5, IN[2] + 1.6], null, 46);
  else { S(c, 'enzo', [IN[0] + 1.3, 0, IN[2] + 1.9], -2.2, 'cheer', 'happy'); pan(c, [IN[0] - 1.2, 1.6, IN[2] - 1.4], [IN[0] - 1.0, 1.5, IN[2] - 1.1], [IN[0] + 0.6, 0.6, IN[2] + 1.6], null, 46, tL, c.dur); title(c, '🐺 → 🐕', tL + 0.2, { bg: '#2a8a4a', size: 90 }); }
  if (t < tS) cardAt(c, 0.3, '🤒 CINOMOSE', { b: '#ff6a6a', y: 80 }); else if (t < tL) cardAt(c, tS, '❤️ CUIDADO POR SEMANAS', { b: '#7ad88a', y: 80 }); };

// ===================== A NOITE DO LEÃO =====================
SHOTS.b23 = (c) => { const t = c.t; const tV = at(c, 'O vento apagou'), tB = at(c, 'a fogueira da vila virou'); hide(c, []); noMini(c);
  const tt = t < tV ? TORCH8 : TORCH8.slice(0, Math.max(0, 8 - Math.floor((t - tV) * 4)));
  GE(c, NIGHT({ fire: t < tB ? 0.6 : Math.max(0.05, 0.6 - (t - tB) * 0.8), torches: tt, snowfall: 1, wind: 1 }));
  if (t < tB) pan(c, [-10, 4, 20], [-6, 3.5, 17], [0, 1.5, 0], null, 48); else pan(c, [1.5, 1.0, 3.0], [1.3, 0.9, 2.6], [0, 0.2, 0], null, 44, tB, c.dur);
  title(c, 'O QUINTO INVERNO', 0.3, { bg: '#2a3a6a' }); if (t > tB) stampAt(c, tB, 'SÓ BRASA', { color: '#ff6a20', top: 760 }); c.sfx('wind', 0.1, 0.8); };

SHOTS.b24 = (c) => { const t = c.t; const tU = at(c, 'e começou a uivar'), tA = at(c, 'Era um aviso'); hide(c, ['enzo']); noMini(c);
  const hw = t > tU ? 0.8 + 0.2 * Math.sin(t * 2) : 0;
  GE(c, NIGHT({ fireIn: 0.15, wolf: { x: IN[0] + 0.3, z: IN[2] + 1.6, ry: 0.1, s: 0.45, howl: hw } }));
  S(c, 'enzo', [IN[0] - 1.2, 0, IN[2] + 0.6], 0.6, t < tU ? 'lie' : 'sit', t < tU ? 'tired' : 'scared');
  if (t < tU) pan(c, [IN[0] + 1.6, 0.9, IN[2] - 0.8], [IN[0] + 1.4, 0.85, IN[2] - 0.6], [IN[0] + 0.3, 0.5, IN[2] + 1.6], null, 42);
  else pan(c, [IN[0] + 1.3, 0.55, IN[2] + 2.1], [IN[0] + 1.25, 0.55, IN[2] + 2.15], [IN[0] + 0.3, 0.5, IN[2] + 1.6], null, 44, tU, c.dur);
  if (t > tU) { stampAt(c, tU, 'AUUUUU!', { color: '#ffd21f', top: 110 }); c.sfx('wind', tU, 0.6); } if (t > tA) cardAt(c, tA, '⚠️ UM AVISO', { b: '#ff3b30', x: 1500, y: 300 }); vig(c, '0,0,0', 0.8); };

SHOTS.b25 = (c) => { const t = c.t; const tL = at(c, 'E lá estava'), tO = at(c, 'o leão-das-cavernas, abaixado'); hide(c, ['enzo']); noMini(c);
  const lx = 22 - (t - tL) * 0.9;
  if (t < tL) { GE(c, NIGHT({ fire: 0.08, wolf: { x: 3.2, z: 3.4, ry: PI / 2, s: 0.45, howl: 0.6 } })); c.track('enzo', W([-4, 0, -7], [2, 0, 3], 0, tL, 'run', 'scared')); c.frame('enzo', { yaw: 0.5, d: 4.5, h: 1.2, f: 46 }); c.sfx('footsteps', 0.2, 0.5); return; }
  GE(c, NIGHT({ fire: 0.08, wolf: { x: 3.4, z: 3.4, ry: PI / 2, s: 0.45, howl: 0 }, lion: { x: Math.max(15, lx), z: 6, ry: -PI / 2 - 0.25, walk: lx > 15 ? 0.4 : 0, crouch: 0.7, eyes: true, roar: t > tO + 1.5 ? 0.6 : 0 } }));
  S(c, 'enzo', [2, 0, 3], PI / 2 + 0.25, 'idle', 'scared');
  if (t < tO) pan(c, [0.2, 1.4, 2.0], [0.4, 1.35, 2.1], [15, 0.8, 6], null, 30, tL, tO);
  else pan(c, [11, 1.0, 9], [11.5, 1.0, 8.6], [15.5, 0.8, 6], null, 40, tO, c.dur);
  c.glow([13, 3, 9], 0x9ab0ff, 40); vig(c, '0,0,0', 1.3); c.sfx('heartbeat', tL, 0.7); if (t > tO + 1.5) c.sfx('roar', tO + 1.5, 0.5); };

SHOTS.b26 = (c) => { const t = c.t; const tV = at(c, 'E a vila inteira'); hide(c, ['nestor', 'enzo']);
  const nT = t < tV ? 0 : Math.min(8, Math.floor((t - tV) * 3));
  GE(c, NIGHT({ fire: 0.1 + clamp((t - tV) * 0.3, 0, 0.7), torches: TORCH8.slice(0, nT), lion: { x: 15, z: 6, ry: -PI / 2 - 0.25, crouch: 0.7 - clamp(t - tV, 0, 1) * 0.5, eyes: true } }));
  const D = ERA_DRUM; S(c, 'nestor', [D[0] + 0.5, 0, D[1] + 1.3], PI + 0.5, 'tinker', 'angry'); S(c, 'enzo', [2, 0, 3], PI / 2 + 0.25, 'idle', 'scared');
  if (t < tV) { noMini(c); c.frame('nestor', { yaw: 0.3, d: 3.2, f: 44 }); cardAt(c, 0.3, '🥁 O TAMBOR DE OSSOS', { b: '#ffd21f', y: 80 }); for (let k = 0; k < 6; k++) c.sfx('thud', 0.5 + k * 0.45, 0.6); }
  else { villagers(c, 22, i => i % 2 ? 'shout' : 'cheer', 'angry', { r: 4, side: 1 }); pan(c, [-6, 3.5, 16], [-4, 3.2, 14], [6, 1, 3], null, 50, tV, c.dur); stampAt(c, tV + 0.2, '🔥 BARULHO + FOGO', { color: '#ffa020', top: 110 }); c.sfx('clang', tV + 0.3, 0.5); c.sfx('cheer', tV + 1, 0.4); } };

SHOTS.b27 = (c) => { const t = c.t; const tF = at(c, 'Olhou o fogo'), tE = at(c, 'e foi embora'), tN = at(c, 'Ninguém se machucou'); hide(c, ['enzo', 'nestor']);
  const lr = t < tE ? -PI / 2 - 0.25 : -PI / 2 + Math.min(PI, (t - tE) * 3); const lx = t < tE ? 15 : 15 + Math.max(0, t - tE - 0.8) * 4;
  GE(c, NIGHT({ fire: 0.8, snowfall: 0.6, torches: TORCH8, lion: { x: lx, z: 6 - Math.max(0, t - tE - 0.8) * 1.0, ry: lr, walk: t > tE ? 1 : 0, crouch: t < tE ? 0.2 : 0, eyes: true } }));
  villagers(c, 22, i => t > tN ? 'cheer' : (i % 2 ? 'shout' : 'idle'), t > tN ? 'happy' : 'angry', { r: 4 });
  S(c, 'enzo', [2, 0, 3], PI / 2 + 0.25, t > tN ? 'cheer' : 'idle', t > tN ? 'happy' : 'scared'); S(c, 'nestor', [1.2, 0, 4.2], PI / 2, 'idle', 'angry');
  if (t < tE) pan(c, [11, 1.1, 9], [11.3, 1.1, 8.8], [15.5, 0.8, 6], null, 40); else if (t < tN) pan(c, [8, 2.5, 12], [8, 2.6, 12], [20, 1, 4], null, 44, tE, tN);
  else { pan(c, [4, 2.2, 13], [3.6, 2.1, 12], [1, 1.2, 2], null, 48, tN, c.dur); stampAt(c, tN + 0.2, '✅ NINGUÉM SE MACHUCOU', { color: '#7ad88a', top: 110, size: 70 }); c.sfx('cheer', tN, 0.5); } };

// ===================== FINAL =====================
SHOTS.b28 = (c) => { const t = c.t; const tQ = at(c, 'Ele ganhou'), tD = at(c, 'E todo dia'); hide(c, ['enzo', 'rute', 'fernanda']); noMini(c);
  GE(c, { tod: 'dawn', fire: 0.8, lamp: 0.6, wolf: { x: 1.3, z: 1.6, ry: -0.8, s: 0.5, sleep: t < tD } });
  S(c, 'enzo', [2.4, 0, 2.6], -2.3, t > tD ? 'crouch' : 'sit', 'happy', { hold: t > tD ? 'bread' : undefined }); S(c, 'rute', [-1.8, 0, 2.6], 1.0, 'idle', 'happy'); S(c, 'fernanda', [-2.6, 0, 1.0], 1.2, 'idle', 'happy');
  if (t < tD) pan(c, [4, 1.6, 7.5], [3.6, 1.5, 6.6], [0.8, 0.5, 1.2], null, 44); else c.frame('enzo', { yaw: -1.3, d: 2.8, h: 0.8, f: 44, t0: tD });
  if (t > tQ && t < tD) cardAt(c, tQ, '🔥 O LUGAR MAIS QUENTINHO', { b: '#ffa020', y: 80 }); };

SHOTS.b29 = (c) => { const t = c.t; const tP = at(c, 'quando as pirâmides'); hide(c, []); noMini(c);
  GE(c, { tod: 'dusk', fire: 0, lamp: 0, hutsN: 0, camp: false, drum: false, snow: 0.5, mam: { x: 0, z: -40, r: 16, n: 0.6, ry: PI * 0.85, walk: true, speed: 0.8 } });
  pan(c, [10, 2.2, -16], [8, 2.2, -18], [0, 3, -50], null, 46);
  cardAt(c, 0.4, '🏝️ ILHA DE WRANGEL · ~4 MIL ANOS ATRÁS', { b: '#ffd21f', y: 80, size: 46 }); if (t > tP) stampAt(c, tP, '🔺 AS PIRÂMIDES JÁ EXISTIAM', { color: '#ffd21f', size: 66, top: 760 }); };

SHOTS.b30 = (c) => { const t = c.t; const tC = at(c, 'com uma criança'), tH = at(c, 'Hoje existem'); hide(c, ['enzo']); noMini(c);
  GE(c, { tod: 'night', fire: 0.9, lamp: 0.8, aurora: true, stars: true, wolf: { x: 0.9 + t * 0.5, z: 9, ry: PI / 2, s: 0.55, walk: 1 } });
  c.track('enzo', W([-0.4, 0, 9.3], [-0.4 + c.dur * 0.5, 0, 9.3], 0, c.dur, 'walk', 'happy'));
  if (t < tH) pan(c, [0, 1.6, 18], [2, 1.6, 18], [1, 3.5, 0], [3, 3.5, 0], 50); else c.frame('enzo', { yaw: -1.0, d: 3.8, h: 1.0, f: 44, t0: tH });
  if (t > tC && t < tH) title(c, '👦 + 🐺 + 🔥', tC, { bg: '#2a3a6a', size: 90 }); if (t > tH) cardAt(c, tH, '🐕 CENTENAS DE RAÇAS · TODAS DO LOBO', { b: '#7ad88a', y: 80, size: 46 }); };

SHOTS.b31 = (c) => { const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['fernanda', 'nestor', 'rute', 'enzo']); noMini(c);
  GE(c, { tod: 'day', fire: 0.7, lamp: 0.6, wolf: { x: 0.4, z: 7.6, ry: 0, s: 0.5 } });
  S(c, 'fernanda', [-2.4, 0, 6.6], 0.1, 'wave'); S(c, 'enzo', [-0.8, 0, 7.2], 0, 'wave'); S(c, 'nestor', [1.4, 0, 7.0], -0.1, 'idle'); S(c, 'rute', [2.8, 0, 6.6], -0.2, 'wave');
  pan(c, [0.2, 2.0, 16], [0.2, 1.9, 15], [0.2, 1.3, 6], null, 46);
  if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 }); else cardAt(c, 0.3, '❄️ VOCÊ MORARIA NA ERA DO GELO?', { b: '#9ad8ff', y: 90, size: 46 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur); };
