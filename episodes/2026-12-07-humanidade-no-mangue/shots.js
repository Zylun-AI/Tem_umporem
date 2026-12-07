// LONGO: "E se a humanidade tivesse que recomeçar no mangue?" — palito, 1920x1080.
// Cenário novo: 'mangue' (engine/envs19.js): vila de palafitas (assoalho y=MAN_DECK) com passarela em z=−2,6; posto de saúde em (0,4);
// cinturão de mangue na frente (z 9..42) com a CLAREIRA x −7..7 (p.cut); canal (gamboa) a oeste em x=MAN_CANAL(z); mar em z>44; terra firme z<−16.
// Também: farm (poeira vermelha), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { MAN_HOUSES, MAN_DECK, MAN_CLINIC, MAN_H, MAN_LVL, MAN_CANAL, MAN_WAVE, MAN_ATT } from '/engine/envs19.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  bel: { style: 'palito', ...P0, shirt: 0x2a9d8f, trim: 0xffffff, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  chico: { style: 'palito', ...P0, shirt: 0xe07a2a, trim: 0xf2e2b0, shorts: 0x4a3a2a, hair: 'old', cap: 0xd8c8a0 },
  lais: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x3a86ff, shorts: 0x2a3a5a, scale: 0.96 },
  pedrinho: { style: 'palito', ...P0, shirt: 0xffd21f, trim: 0x1f7a3a, shorts: 0x2a4a6a, scale: 0.62 },
  pedro: { style: 'palito', ...P0, shirt: 0xffd21f, trim: 0x1f7a3a, shorts: 0x2a4a6a, scale: 1.0 },
};
const D = MAN_DECK; const [CX, CZ] = MAN_CLINIC;
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const at = (c, s) => c.at(s);
const H = (x, z) => MAN_H(x, z);
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const DK = (x, z) => [x, D, z];
const MG = (c, p) => c.env('mangue', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const flashAt = (c, list) => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash('#dfe8ff', (1 - k / 0.35) * 0.7); c.sfx('boom', q, 0.5); return true; } } return false; };
// minis numa linha (x0,z0)→(x1,z1) em altura y (ou no chão)
const line = (c, n, x0, z0, x1, z1, o = {}) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0; const x = lerp(x0, x1, u) + Math.sin(i * 3.7) * (o.j ?? 0), z = lerp(z0, z1, u) + Math.cos(i * 2.3) * (o.j ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, o.y ?? H(x, z), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const STORM = { tod: 'storm', rain: 1, tide: 1, surge: 0.75, waves: 1.4, cut: 1, lamp: 1, moon: 1 };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tM = at(c, 'A maré'), tO = at(c, 'E as ondas'), tC = at(c, 'com a médica'); c.sfx('wind', 0, 0.5); c.sfx('waves', 0, 0.7); c.sfx('water', 0, 0.25); flashAt(c, [1.0, tC + 1.2]);
  hide(c, ['lais']); MG(c, { ...STORM, surge: lerp(0.5, 0.8, t / c.dur), shake: t > tO ? 1 : 0.3 });
  c.track('lais', [{ t: 0, p: DK(0.9, 6.7), ry: 0.2, a: 'carry', e2: 'scared', hold: 'bag' }]);
  if (t < tO - 0.1) { pan(c, [-14, 18, 40], [-10, 15, 34], [0, 0, 6], [0, 0, 4], 46, 0, tO); c.chip(960, 140, '🌕 LUA CHEIA + TEMPORAL', 'blue', 0.4, 1e9); if (t > tM) title(c, '🌊 A MARÉ NÃO PARA DE SUBIR', tM, { top: 820, bg: '#1a5a8a', size: 64 }); }
  else if (t < tC - 0.1) { pan(c, [3, 4.2, 26], [2, 4.0, 22], [0, 2.6, 5], [0, 2.8, 5], 44, tO, tC); c.tag([CX, D + 3.6, CZ], '🏥 POSTO DE SAÚDE', 'white', tO + 0.2, 1e9); }
  else { pan(c, [3.6, D + 1.7, 11.5], [3.0, D + 1.6, 10.4], [0.9, D + 1.3, 6.7], [0.9, D + 1.3, 6.7], 42, tC, c.dur); stampAt(c, tC + 0.1, 'COM A MÉDICA LÁ DENTRO', { top: 690, size: 70 }); }
  vig(c, '0,0,20', 1.1);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tS = at(c, 'Só esse pedaço'), tP = at(c, 'o buraco'); c.sfx('wind', 0, 0.4); c.sfx('waves', 0, 0.5); flashAt(c, [tP + 0.3]);
  hide(c, []); MG(c, { ...STORM, shake: 1 });
  pan(c, [46, 46, 70], [36, 40, 62], [0, 0, 10], [0, 0, 14], 46);
  c.tag([-16, 8, 22], '🌳 MANGUE: ÁGUA CALMA', 'green', 0.5, 1e9); c.tag([18, 8, 24], '🌳 CALMA', 'green', 1.0, 1e9);
  if (t > tS) c.tag([0, 4, 24], '🌊 AQUI A ONDA ENTRA', 'red', tS, 1e9);
  if (t > tP) title(c, 'O BURACO FOI A VILA QUE ABRIU', tP, { top: 820, size: 64 });
  vig(c, '0,0,20', 1);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tC = at(c, 'Mas pra entender'), tV = at(c, 'voltar um ano'); c.sfx('water', 0, 0.25);
  hide(c, ['pedrinho']); MG(c, { ...STORM });
  c.track('pedrinho', [{ t: 0, p: DK(-12, -2.6), ry: PI / 2 + 0.3, a: 'idle', e2: 'worried', hold: 'light' }]);
  c.glow([-11.7, D + 1.0, -2.4], 0xffd27a, 3);
  if (t < tC) { pan(c, [-8.5, D + 1.4, -0.6], [-9.0, D + 1.4, -0.9], [-12, D + 1.0, -2.6]); c.tag([-12, D + 1.6, -2.6], 'PEDRINHO, 10', 'gold', 0.4, 1e9); vig(c, '0,0,20', 1.1); }
  else { pan(c, [-8.5, D + 1.4, -0.6], [-10.2, D + 1.3, -1.6], [-12, D + 1.0, -2.6]); const k = prog(t, tC, tC + 0.8); tint(c, `rgba(240,230,210,${0.75 * k})`); if (t > tV) stampAt(c, tV, '⏪ 1 ANO ANTES', { top: 440, size: 110, color: '#2a2a2a' }); c.sfx('whoosh', tV, 0.6); }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tC = at(c, 'Ela cobre'), tL = at(c, 'Só no litoral'); c.sfx('wind', 0, 0.4);
  hide(c, []);
  if (t < tL - 0.1) { c.env('farm', { dead: t > tC ? 1 : 0.3, cycle: 0.5 }); pan(c, [10, 6, 16], [6, 5, 12], [0, 1, 0], [0, 1, 0]); tint(c, `rgba(190,70,40,${0.25 + 0.15 * prog(t, 0, tL)})`);
    c.puffs([0, 6, -4], 0.6, { color: 0xc0583a, op: 0.45, rise: -0.4 }); title(c, '🟥 A POEIRA VERMELHA', 0.4, { top: 70, bg: '#a8321e' }); c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
    if (t > tC) c.chip(960, 840, '🌾 NADA MAIS CRESCE', 'red', tC, 1e9); }
  else { MG(c, { tide: 0.5, waves: 0.4, smoke: 1, tod: 'day' }); pan(c, [0, 30, 80], [0, 26, 72], [0, 0, -40], [0, 2, -60]); c.chip(960, 140, '🌬️ A BRISA DO MAR EMPURRA A POEIRA', 'blue', tL, 1e9); }
};
SHOTS.b05 = (c) => {
  const t = c.t; const tI = at(c, 'E ela tem uma ideia'), tO = at(c, 'O mangue'); c.sfx('wind', 0, 0.2);
  hide(c, ['bel']); MG(c, { tide: 0.35, tod: 'dawn' });
  c.track('bel', [{ t: 0, p: DK(0, -12), ry: 0, a: t < tI ? 'idle' : t < tO ? 'think' : 'point', e2: t < tO ? 'neutral' : 'happy', hold: t < tI ? 'book' : null }]);
  if (t < tO - 0.1) { pan(c, [2.0, D + 1.6, -8.6], [1.6, D + 1.6, -9.2], [0, D + 1.3, -12]); c.tag([0, D + 2.3, -12], 'BEL, 30 — ESTUDA MANGUEZAIS', 'gold', 0.4, 1e9);
    if (t > tI) title(c, '🍽️ COMIDA QUE NASCE SOZINHA?', tI + 0.6, { top: 830, bg: '#2a7a4a', size: 62 }); }
  else { pan(c, [-26, 24, 60], [-20, 22, 54], [0, 2, 18], [0, 2, 14]); title(c, '🌳 O MANGUE', tO, { top: 820, bg: '#2a7a4a' }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tL = at(c, 'A doutora Laís'), tC = at(c, 'O Seu Chico'), tP = at(c, 'o neto dele'), tR = at(c, 'Regra número um'); c.sfx('footsteps', 0.2, 0.4);
  hide(c, ['bel', 'lais', 'chico', 'pedrinho']); MG(c, { tide: 0.6, tod: 'day' });
  const k = prog(t, 0, tL); line(c, 12, -2, -13 + 4 * k, -2, -24 + 4 * k, { y: D, ry: 0, a: 'walk', s: 0.95, j: 0.25 });
  c.track('bel', [{ t: 0, p: DK(-6, -2.6), ry: PI / 2, a: 'idle', e2: 'happy' }]);
  c.track('lais', [{ t: 0, p: DK(-4, -2.6), ry: -PI / 2 + 0.2, a: 'wave', e2: 'happy', hold: 'bag' }]);
  c.track('chico', [{ t: 0, p: DK(-2.2, -2.6), ry: -PI / 2 + 0.3, a: 'idle', e2: 'happy', hold: 'can' }]);
  c.track('pedrinho', [{ t: 0, p: DK(-1.3, -2.3), ry: -PI / 2 + 0.4, a: t > tP ? 'wave' : 'idle', e2: 'happy' }]);
  if (t < tL - 0.1) { pan(c, [4, 9, -16], [3, 8, -12], [-2, D, -6], [-2, D, -4]); c.chip(960, 140, '👥 80 PESSOAS', 'gold', 0.3, 1e9); }
  else if (t < tR - 0.1) { pan(c, [-4, D + 1.8, 2.8], [-4.4, D + 1.7, 2.2], [-3.6, D + 1.0, -2.6]); if (t > tL) c.tag([-4, D + 2.2, -2.6], 'DRA. LAÍS', 'blue', tL, 1e9); if (t > tC) c.tag([-2.2, D + 2.4, -2.6], 'SEU CHICO 🦀', 'gold', tC, 1e9); if (t > tP) c.tag([-1.3, D + 1.5, -2.3], 'PEDRINHO', 'white', tP, 1e9); }
  else { pan(c, [-7.5, D + 1.6, 0.4], [-7.8, D + 1.6, 0.0], [-4, D + 1.1, -2.6]); title(c, '☝️ REGRA Nº 1', tR, { top: 60, bg: '#1a5a8a' }); c.chip(960, 840, '🚫 NINGUÉM ENTRA NO MANGUE SOZINHO — NEM COM A MARÉ ENCHENDO', 'white', tR + 1.2, 1e9); }
};

// ================= VANTAGENS =================
SHOTS.b07 = (c) => {
  const t = c.t; const tU = at(c, 'um milhão'), tA = at(c, 'do Amapá'), tF = at(c, 'É uma floresta'); c.sfx('wind', 0, 0.2);
  hide(c, []); MG(c, { tide: 0.7, tod: 'day' });
  pan(c, [-60, 30, 70], [-30, 26, 80], [0, 0, 10], [10, 0, 0]);
  if (t > tU) c.chip(620, 150, '≈ 1,4 MILHÃO DE HECTARES', 'gold', tU, 1e9); if (t > tA) c.chip(1320, 150, '📍 DO AMAPÁ A SANTA CATARINA', 'white', tA, 1e9);
  if (t > tF) title(c, '🌳 FLORESTA COM O PÉ NO MAR', tF, { top: 820, bg: '#2a7a4a' });
};
SHOTS.b08 = (c) => {
  const t = c.t; const tB = at(c, 'O mangue-branco'), tR = at(c, 'E da lama'); hide(c, []); MG(c, { tide: 0.12, tod: 'day' });
  if (t < tB - 0.1) { pan(c, [10, 1.4, 50], [9, 1.2, 47], [10, 0.6, 38], [10, 0.9, 38]); title(c, '🦵 RAÍZES-ESCORA', 0.6, { top: 820, bg: '#7a4a2a' }); c.chip(960, 140, 'MANGUE-VERMELHO', 'red', 0.3, 1e9); }
  else if (t < tR - 0.1) { pan(c, [-14, 7.6, 50], [-13, 7.4, 48], [-14, 5.6, 39], [-14, 5.6, 39]); c.chip(960, 140, 'MANGUE-BRANCO', 'white', tB, 1e9); title(c, '🧂 SOLTA O SAL PELAS FOLHAS', tB + 0.6, { top: 820, bg: '#2a7a4a' }); }
  else { pan(c, [22, 0.5, 45], [21, 0.4, 44.2], [22, -0.5, 40], [22, -0.5, 40]); title(c, '🥤 CANUDOS PRA RESPIRAR', tR + 0.5, { top: 820, bg: '#1a8ab0' }); c.chip(960, 140, 'PNEUMATÓFOROS', 'blue', tR, 1e9); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tO = at(c, 'ostra'), tB = at(c, 'berçário'); c.sfx('splash', 0.6, 0.3);
  hide(c, ['chico', 'pedrinho']); MG(c, { tide: 0.08, tod: 'day', crabs: { x: 13, z: 9.5, r: 3.5, n: 26, walk: 0.5 } });
  if (t < tB - 0.1) {
    c.track('chico', [{ t: 0, p: G(12.6, 8.0), ry: 0.4, a: 'crouch', e2: 'happy' }, { t: 2.5, p: G(12.6, 8.0), ry: 0.4, a: 'hold', e2: 'happy', hold: 'can' }]);
    c.track('pedrinho', [{ t: 0, p: G(11.2, 8.6), ry: 0.9, a: 'point', e2: 'happy' }]);
    pan(c, [15.8, 1.3, 13.2], [15.2, 1.2, 12.6], [12.6, 0.0, 8.4]); c.chip(560, 140, '🦀 CARANGUEJO NA LAMA', 'gold', 0.3, 1e9); if (t > tO) c.chip(1340, 140, '🦪 OSTRA NAS RAÍZES', 'white', tO, 1e9);
  } else { MG(c, { tide: 0.75, tod: 'day' }); pan(c, [-26, 3.2, 30], [-27, 3.0, 24], [-30, 0.3, 4], [-31, 0.3, 0]); title(c, '🐟🦐 O BERÇÁRIO DO MAR', tB, { top: 820, bg: '#1a8ab0' }); c.puffs([-29, 0.4, 10], 0.2, { color: 0xbfe8ff, op: 0.3 }); }
};

// ================= PREÇO =================
SHOTS.b10 = (c) => {
  const t = c.t; const tD = at(c, 'Duas vezes'), tM = at(c, 'No Maranhão'), tP = at(c, 'palafitas'); c.sfx('water', tD, 0.4);
  hide(c, []); const tide = t < tD ? 0.1 : 0.1 + 0.9 * ease.io(prog(t, tD, tP)); MG(c, { tide, tod: 'day' });
  pan(c, [27, 3.4, 12], [26, 3.2, 11], [16, 0.8, 2], [16, 1.0, 2]);
  c.chip(960, 140, '🌊 SOBE E DESCE 2× POR DIA', 'blue', tD, 1e9); if (t > tM) c.chip(960, 240, 'MARANHÃO: ATÉ ~7 m DE MARÉ', 'gold', tM, 1e9);
  if (t > tP) title(c, '🏠 PALAFITAS', tP, { top: 820, bg: '#7a4a2a' });
};
SHOTS.b11 = (c) => {
  const t = c.t; const tM = at(c, 'Tem mosquito'), tP = at(c, 'o Pedrinho quase'), tG = at(c, 'pela gola');
  hide(c, ['pedrinho', 'chico']); MG(c, { tide: t < tP ? 0.12 : lerp(0.12, 0.5, prog(t, tP, c.dur)), tod: 'day' });
  const sink = t < tP ? 0.25 : t < tG ? 0.45 : 0;
  c.track('pedrinho', [{ t: 0, p: G(13.5, 4.8, -sink), ry: 0.2, a: t < tP ? 'walk' : t < tG ? 'panic' : 'idle', e2: t < tP ? 'neutral' : t < tG ? 'scared' : 'happy' }]);
  c.track('chico', [{ t: 0, p: G(12.2, 3.4), ry: 0.5, a: t < tG - 0.6 ? 'idle' : 'carry', e2: t < tP ? 'neutral' : 'worried' }]);
  pan(c, [14.8, 2.1, 8.3], [14.6, 2.0, 8.1], [13.0, 0.6, 4.0]);
  c.chip(960, 140, '🦶 LAMA ATÉ O JOELHO', 'white', 0.3, tM); if (t > tM) c.chip(960, 140, '🦟 MOSQUITO • 👃 CHEIRO FORTE', 'white', tM, tP);
  if (t > tP) c.chip(960, 140, '🌊 A MARÉ ESTÁ ENCHENDO!', 'red', tP, 1e9); if (t > tG) title(c, '💪 PELA GOLA DA CAMISA', tG, { top: 820, bg: '#2a7a4a' });
};
SHOTS.b12 = (c) => {
  const t = c.t; const tV = at(c, 'a vila começa'), tD = at(c, 'ainda dá pra ver'); c.sfx('hit', tV + 0.5, 0.4);
  hide(c, ['lais']); MG(c, { tide: 0.3, tod: 'day', cut: t > tD - 0.1 ? 1 : 0 });
  if (t < tD - 0.1) { for (let i = 0; i < 6; i++) c.mini(i, { p: G(-5 + i * 2.1, 9.2 + (i % 2) * 0.8), ry: PI, a: t > tV ? 'tinker' : 'carry', e: 'neutral', s: 0.95 }); pan(c, [-4.3, 3.2, 1.0], [-4.1, 3.1, 1.4], [0, 1.0, 11]); c.chip(960, 140, '🪵 LENHA PRA COZINHAR E CONSTRUIR', 'gold', 0.3, 1e9); }
  else { c.track('lais', [{ t: 0, p: DK(-0.8, 6.4), ry: 0.1, a: 'idle', e2: 'happy', hold: 'cup' }]); pan(c, [3.4, D + 1.7, 9.4], [3.0, D + 1.7, 9.0], [-0.8, D + 1.2, 6.4], [-0.8, D + 1.2, 6.4]); title(c, '🌅 VISTA PRO MAR', tD, { top: 820, bg: '#c88a2a' }); }
};
SHOTS.b13 = (c) => {
  const t = c.t; const tM = at(c, 'Mas a madeira'), tC = at(c, 'clareira enorme'); hide(c, ['bel', 'chico']); MG(c, { tide: 0.4, tod: 'dusk', cut: t > tM ? 1 : 0 });
  if (t < tM - 0.1) { c.track('bel', [{ t: 0, p: DK(4, -2.6), ry: -PI / 2, a: 'talk', e2: 'worried' }]); c.track('chico', [{ t: 0, p: DK(2.6, -2.6), ry: PI / 2, a: 'idle', e2: 'worried' }]);
    pan(c, [3.3, D + 1.5, 0.6], [3.4, D + 1.5, 0.2], [3.6, D + 1.1, -2.6]); c.bubble(c.CH.bel, 'Esse mangue é a parede da vila!', 0.4, tM); }
  else { pan(c, [26, 30, 52], [20, 26, 48], [0, 0, 16], [0, 0, 14]); if (t > tC) { c.tag([0, 3, 24], '🪓 CLAREIRA', 'red', tC, 1e9); c.tag([CX, D + 4, CZ], '🏥 POSTO DE SAÚDE', 'white', tC + 0.5, 1e9); } }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); hide(c, ['bel', 'lais', 'chico', 'pedrinho']); MG(c, { tide: 0.5, tod: 'dusk', lamp: 1, cut: 1 });
  c.track('bel', [{ t: 0, p: DK(-1.6, -2.6), ry: 0.2, a: 'wave', e2: 'happy' }]); c.track('lais', [{ t: 0, p: DK(0.4, -2.6), ry: -0.1, a: 'clap', e2: 'happy' }]);
  c.track('chico', [{ t: 0, p: DK(2.2, -2.6), ry: -0.3, a: 'idle', e2: 'happy', hold: 'can' }]); c.track('pedrinho', [{ t: 0, p: DK(-0.6, -2.4), ry: 0, a: 'dance', e2: 'happy' }]);
  pan(c, [0.2, D + 1.6, 1.4], [0.2, D + 1.6, 0.9], [0.2, D + 1.0, -2.6]); subBtn(c, tI);
};

// ================= A ANDADA =================
SHOTS.b15 = (c) => {
  const t = c.t; const tM = at(c, 'o mangue inteiro'), tC = at(c, 'Milhares'), tA = at(c, 'É a andada'); c.sfx('crickets', 0, 0.4);
  hide(c, ['pedrinho']); const n = t < tC ? 8 : 60;
  MG(c, { tide: 0.1, tod: 'night', moon: 1, lamp: 1, cut: 1, crabs: { x: 13.4, z: 5, r: 3, n, walk: t < tC ? 0.3 : 1.4 } });
  c.track('pedrinho', [{ t: 0, p: DK(16.4, 5.0), ry: -PI / 2 + 0.3, a: t < tC ? 'idle' : 'point', e2: t < tC ? 'neutral' : 'surprised', hold: 'light' }]); c.glow([16.1, D + 1.0, 5.2], 0xffd27a, 3);
  if (t < tC - 0.1) pan(c, [8, 9, 20], [9, 8, 18], [-10, 4, -10], [12, 0, 6]);
  else pan(c, [11.6, 0.9, 8.2], [11.8, 0.85, 7.9], [14.2, 0.2, 4.4]);
  if (t > tA) title(c, '🦀 A ANDADA', tA, { top: 820, bg: '#1a5a8a' }); c.chip(960, 140, '🌕 LUA CHEIA • VERÃO', 'blue', 0.3, 1e9);
};
SHOTS.b16 = (c) => {
  const t = c.t; const tS = at(c, 'Se a gente'), tE = at(c, 'E o Pedrinho decora'), tG = at(c, 'gamboa'); hide(c, ['chico', 'pedrinho']);
  if (t < tE - 0.1) { MG(c, { tide: 0.15, tod: 'night', moon: 1, lamp: 1, cut: 1, crabs: { x: 13.4, z: 5, r: 3, n: 40, walk: 1.2 } });
    c.track('chico', [{ t: 0, p: DK(17.0, 4.9), ry: -0.6, a: 'talk', e2: 'neutral' }]); c.track('pedrinho', [{ t: 0, p: DK(18.5, 5.0), ry: -1.2, a: 'idle', e2: 'happy', hold: 'light' }]);
    pan(c, [14.0, D + 1.5, 6.9], [14.3, D + 1.5, 6.8], [17.6, D + 1.0, 4.9]); c.bubble(c.CH.chico, 'Na andada, ninguém pega caranguejo!', 0.3, tS); if (t > tS) c.bubble(c.CH.chico, 'Se comer a mãe hoje, amanhã não tem filho.', tS, tE); }
  else { const z = lerp(4, 22, prog(t, tE, c.dur)); MG(c, { tide: 0.7, tod: 'day', cut: 1, canoes: [[MAN_CANAL(z), z, 0]] });
    c.track('pedrinho', [{ t: 0, p: [MAN_CANAL(z), MAN_LVL(0.7) + 0.1, z - 0.4], ry: 0, a: 'sit', e2: 'happy' }]);
    c.cam([{ t: tE, p: [MAN_CANAL(z - 7) + 0.8, 2.0, z - 7], l: [MAN_CANAL(z), 0.6, z], f: 46 }, { t: c.dur, p: [MAN_CANAL(z - 7) + 0.8, 2.0, z - 7], l: [MAN_CANAL(z), 0.6, z], f: 46 }]);
    if (t > tG) title(c, '🛶 GAMBOA', tG, { top: 820, bg: '#1a8ab0' }); c.chip(960, 140, 'CADA CANALZINHO DO MANGUE', 'white', tE, 1e9); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const tS = at(c, 'as marés de sizígia'), tT = at(c, 'Se um temporal'), tA = at(c, 'a água vai subir'); hide(c, ['bel']); MG(c, { tide: 0.55, tod: 'dusk', moon: 1, lamp: 1, cut: 1 });
  c.track('bel', [{ t: 0, p: DK(9.3, 6.2), ry: 0.5, a: 'think', e2: t < tA ? 'neutral' : 'worried', hold: 'book' }]);
  pan(c, [11.6, D + 1.9, 10.2], [11.3, D + 1.9, 9.8], [9.3, D + 1.75, 6.2]);
  cardAt(c, 0.6, '🌕 LUA CHEIA &nbsp;•&nbsp; 🌑 LUA NOVA<br><span style="font-size:40px;color:#7ad8ff">= MARÉS MAIS ALTAS DO MÊS</span>', { y: 120, size: 50 });
  if (t > tS) c.chip(960, 400, 'MARÉS DE SIZÍGIA', 'gold', tS, 1e9);
  if (t > tA) stampAt(c, tA, '⛈️ + 🌕 = PERIGO', { top: 690, color: '#ff4d4d' });
};

// ================= CLÍMAX =================
SHOTS.b18 = (c) => {
  const t = c.t; const tP = at(c, 'o céu fica preto'), tA = at(c, 'A maré grande'), tS = at(c, 'a água começa'); c.sfx('wind', tP, 0.5); flashAt(c, [tA + 0.8]);
  hide(c, []); const st = t > tP; const tide = st ? lerp(0.7, 1, prog(t, tA, c.dur)) : 0.6;
  MG(c, st ? { ...STORM, surge: lerp(0, 0.7, prog(t, tS, c.dur)), waves: lerp(0.4, 1.4, prog(t, tA, c.dur)), shake: 0.3, tide } : { tide, tod: 'dusk', cut: 1, moon: 1 });
  if (t < tS - 0.1) pan(c, [30, 14, 60], [24, 12, 56], [0, 2, 10], [0, 2, 8]);
  else pan(c, [-14.5, 3.0, 8.8], [-14.2, 2.9, 8.4], [-18, 0.8, 2.5], [-18, 1.2, 2.5]);
  c.chip(960, 140, '📅 MARÇO • 🌕 LUA CHEIA', 'blue', 0.3, 1e9); if (t > tS) title(c, '🌊 SUBINDO PELAS PERNAS DAS PALAFITAS', tS, { top: 830, bg: '#1a5a8a', size: 58 });
  if (st) vig(c, '0,0,20', 0.9);
};
SHOTS.b19 = (c) => {
  const t = c.t; const tE = at(c, 'É como se'), tM = at(c, 'Mas na clareira'), tA = at(c, 'A onda'); c.sfx('waves', 0, 0.7); flashAt(c, [tM + 0.4]);
  hide(c, []); MG(c, { ...STORM, shake: 0.6 });
  if (t < tM - 0.1) { pan(c, [-24, 3.4, 52], [-23, 3.2, 49], [-24, 0.6, 38], [-24, 0.8, 36]); c.tag([-24, 2.6, 41], '🌊 ONDA', 'white', 0.4, 1e9); c.tag([-24, 2.6, 32], '😴 MORRE AQUI', 'green', 1.6, 1e9); if (t > tE) title(c, '🧽 UMA ESPONJA GIGANTE', tE, { top: 830, bg: '#2a7a4a' }); }
  else { pan(c, [2.5, 4.4, 50], [1.5, 4.0, 40], [0, 2.0, 20], [0, 2.4, 6]); c.tag([0, 3.6, 30], '🪓 SEM RAIZ', 'red', tM, 1e9); if (t > tA) title(c, '🌊 PASSA DIRETO', tA, { top: 830 }); }
  vig(c, '0,0,20', 0.9);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tP = at(c, 'As pernas'), tL = at(c, 'A doutora Laís'); c.sfx('waves', 0, 0.6); c.sfx('crash', tP + 0.3, 0.5); flashAt(c, [0.8]);
  hide(c, ['lais']); MG(c, { ...STORM, shake: t > tP ? 1 : 0.5 });
  c.track('lais', [{ t: 0, p: DK(0.9, 5.9), ry: -0.4, a: 'carry', e2: 'scared', hold: 'bag' }, { t: c.dur, p: DK(-0.6, 5.7), ry: -0.8, a: 'carry', e2: 'scared', hold: 'bag' }]);
  if (t < tL - 0.1) { pan(c, [7, 4.6, 16], [6, 4.2, 14], [0, 2.4, 4.5], [0, 2.2, 4.5]); c.tag([CX, D + 3.8, CZ], '💊 TODOS OS REMÉDIOS', 'white', 0.4, 1e9); if (t > tP) c.chip(960, 840, '⚠️ AS PERNAS DE MADEIRA BALANÇAM', 'red', tP, 1e9); }
  else { pan(c, [3.4, D + 1.7, 10.4], [2.9, D + 1.6, 9.6], [0.2, D + 1.2, 5.8]); c.tag([0, D + 2.3, 5.8], 'DRA. LAÍS', 'blue', tL, 1e9); stampAt(c, tL + 0.8, '📦 GUARDANDO AS CAIXAS', { top: 690, size: 66 }); }
  vig(c, '0,0,20', 1);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tC = at(c, 'corda!'), tA = at(c, 'Eles amarram'), tR = at(c, 'é raiz de mangue'); flashAt(c, [tA + 1.5]); c.sfx('wind', 0, 0.4);
  hide(c, ['chico', 'bel']); const rp = t < tA ? 0 : clamp(prog(t, tA, tR));
  MG(c, { ...STORM, shake: 0.8, ropes: rp });
  c.track('chico', [{ t: 0, p: DK(-3.0, -2.6), ry: PI / 2 - 0.2, a: t < tA ? 'shout' : 'crank', e2: 'angry' }]);
  c.track('bel', [{ t: 0, p: DK(3.0, -2.6), ry: -PI / 2 + 0.3, a: t < tA ? 'idle' : 'crank', e2: 'worried' }]);
  for (let i = 0; i < 4; i++) c.mini(i, { p: DK(-8 + (i % 2) * 16 + (i > 1 ? 1.2 : 0), -2.6), ry: i % 2 ? -PI / 2 : PI / 2, a: 'crank', e: 'worried', s: 0.95 });
  if (t < tA - 0.1) { pan(c, [-1.2, D + 1.6, -0.3], [-1.4, D + 1.6, -0.6], [-3.0, D + 1.2, -2.6]); c.bubble(c.CH.chico, 'CORDA!', tC - 0.1, tA); }
  else { pan(c, [12, 7.5, -12], [10, 7, -11], [0, 2.0, 0], [0, 2.2, 1]); if (t > tR) title(c, '🌳 RAIZ DE MANGUE SEGURA', tR, { top: 830, bg: '#2a7a4a' }); }
  vig(c, '0,0,20', 0.9);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tP = at(c, 'Aí o Pedrinho'), tG = at(c, 'gamboa de trás'); c.sfx('water', 0, 0.25);
  hide(c, ['pedrinho']); const lv = MAN_LVL(1) + 0.75;
  if (t < tP - 0.1) { MG(c, { ...STORM, shake: 1, ropes: 1 }); pan(c, [-5, 3.9, 13], [-4.6, 3.8, 12.4], [0, 2.4, 6], [0, 2.4, 6]); c.chip(960, 840, '🌊 PASSARELA DA FRENTE DEBAIXO D\'ÁGUA', 'red', 0.3, 1e9); }
  else { const z = lerp(-4, 2, prog(t, tP, c.dur)); const x = MAN_CANAL(z); MG(c, { ...STORM, ropes: 1, canoes: [[x, z, 0]] });
    c.track('pedrinho', [{ t: 0, p: [x, lv - 0.12, z - 0.3], ry: 0, a: 'sit', e2: 'scared', hold: 'light' }]); c.glow([x + 0.3, lv + 1.0, z], 0xffd27a, 4);
    pan(c, [x + 1.2, lv + 1.5, z + 4.4], [x + 1.0, lv + 1.4, z + 4.0], [x, lv + 0.6, z]); if (t > tG) c.chip(960, 140, '🛶 PELA GAMBOA: ÁGUA CALMA', 'green', tG, 1e9); }
  vig(c, '0,0,20', 1);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tC = at(c, 'Caixa por caixa'), tN = at(c, 'Na última viagem'), tM = at(c, 'Mas as cordas'); c.sfx('water', 0, 0.25); flashAt(c, [tN + 0.6]);
  hide(c, ['pedrinho', 'lais']); const lv = MAN_LVL(1) + 0.75;
  if (t < tC - 0.1) { const z = lerp(4, 10, prog(t, 0, tC)); const x = MAN_CANAL(z); MG(c, { ...STORM, ropes: 1, canoes: [[x, z, 0.1]] });
    c.track('pedrinho', [{ t: 0, p: [x, lv - 0.12, z - 0.3], ry: 0.1, a: 'sit', e2: 'worried', hold: 'light' }]); c.glow([x + 0.3, lv + 1.0, z], 0xffd27a, 4);
    pan(c, [x - 1.0, lv + 3.0, z - 6], [x - 1.0, lv + 2.8, z - 5], [x, lv + 0.6, z]); c.chip(960, 140, '🔦 CURVA POR CURVA', 'gold', 0.4, 1e9); }
  else if (t < tN - 0.1) { MG(c, { ...STORM, ropes: 1, shake: 0.8, canoes: [[2.0, 0.6, 0]] });
    c.track('pedrinho', [{ t: 0, p: [2.0, lv + 0.1, 0.1], ry: -PI / 2, a: 'carryidle', e2: 'worried', hold: 'bag' }]);
    c.track('lais', [{ t: 0, p: DK(0.4, 0.9), ry: PI / 2, a: 'carry', e2: 'worried', hold: 'bag' }]); c.glow([2.0, lv + 1.0, 0.6], 0xffd27a, 4);
    pan(c, [5.2, 3.4, -2.2], [5.0, 3.3, -1.8], [1.2, 2.2, 0.6]); c.chip(960, 140, '📦 CAIXA POR CAIXA', 'white', tC, 1e9); }
  else { MG(c, { ...STORM, ropes: 1, shake: 1.2, noporch: t > tN + 0.6 }); pan(c, [6, 5, 22], [5, 4.6, 19], [0, 2.4, 5]); c.puffs([0, D + 0.6, 7.2], 0.5, { color: 0xffffff, op: 0.5 });
    if (t > tN + 0.6) stampAt(c, tN + 0.6, '💥 A VARANDA SE FOI', { top: 160, size: 70, color: '#ff4d4d' }); if (t > tM) title(c, '🪢 MAS AS CORDAS SEGURAM', tM, { top: 830, bg: '#2a7a4a' }); }
  vig(c, '0,0,20', 1);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tT = at(c, 'Todas as casas'), tS = at(c, 'Só sofreu'), tE = at(c, 'Em dois mil e quatro'); c.sfx('waves', 0, 0.3);
  hide(c, []); MG(c, { tide: 0.5, tod: 'dawn', cut: 1, ropes: 1, noporch: true, canoes: [[3, 9, 0.6]] });
  if (t < tE - 0.1) { pan(c, [30, 22, 38], [24, 20, 34], [0, 1, 2], [0, 1, 2]);
    if (t > tT) for (const [i, [x, z]] of MAN_HOUSES.entries()) if (i !== 2) c.tag([x, D + 3.8, z], '✅', 'green', tT + i * 0.1, 1e9);
    if (t > tS) c.tag([CX, D + 4.2, CZ], '⚠️ SÓ A CLAREIRA', 'red', tS, 1e9); }
  else { pan(c, [-40, 26, 60], [-34, 24, 56], [0, 0, 16], [0, 0, 14]); cardAt(c, tE, '🌊 TSUNAMI DE 2004 — ÍNDIA<br><span style="font-size:40px;color:#7aff9a">VILAS ATRÁS DO MANGUE: MUITO MENOS DANO</span><br><span style="font-size:28px;color:#aab">Danielsen et al., Science (2005)</span>', { y: 130, size: 50, b: '#7aff9a' }); }
};

// ================= FINAL =================
SHOTS.b25 = (c) => {
  const t = c.t; const tC = at(c, 'São as canetinhas'), tV = at(c, 'A vila inteira'); hide(c, ['pedrinho', 'bel']);
  MG(c, { tide: 0.1, tod: 'day', cut: 1, ropes: 1, noporch: true, plant: t < tV ? 0.15 : lerp(0.15, 1, prog(t, tV, c.dur)) });
  if (t < tV - 0.1) { c.track('pedrinho', [{ t: 0, p: G(0.5, 9.6), ry: PI - 0.3, a: t < tC ? 'crouch' : 'hold', e2: 'happy', hold: 'marker' }]);
    pan(c, [2.6, 1.3, 7.2], [2.4, 1.25, 7.4], [0.5, 0.0, 9.6]); if (t > tC) title(c, '🌱 AS CANETINHAS', tC, { top: 830, bg: '#2a7a4a' }); c.chip(960, 140, 'SEMENTES DO MANGUE-VERMELHO: JÁ NASCEM BROTANDO E BOIAM', 'white', tC + 1.2, 1e9); }
  else { c.track('pedrinho', [{ t: 0, p: G(1.5, 14), ry: PI, a: 'crouch', e2: 'happy', hold: 'marker' }]); c.track('bel', [{ t: 0, p: G(-2.5, 18), ry: PI + 0.3, a: 'crouch', e2: 'happy', hold: 'marker' }]);
    for (let i = 0; i < 8; i++) c.mini(i, { p: G(-6 + (i % 4) * 4, 21 + (i >> 2) * 6), ry: PI + (i % 3) * 0.3, a: 'crouch', e: 'happy', s: 0.95 });
    pan(c, [14, 9, 2], [12, 8, 4], [0, 0, 20], [0, 0, 20]); title(c, '🌱 A VILA PLANTA A CLAREIRA', tV, { top: 830, bg: '#2a7a4a' }); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tL = at(c, 'A lenha agora'), tE = at(c, 'E o mangue ainda'); hide(c, ['lais', 'chico']); MG(c, { tide: 0.5, tod: 'day', cut: 1, plant: 1, ropes: 0 });
  if (t < tL - 0.1) { c.track('lais', [{ t: 0, p: DK(-1.6, 6.3), ry: 0.4, a: 'point', e2: 'happy' }]); pan(c, [2.8, D + 1.4, 11.6], [2.4, D + 1.4, 11.0], [-0.4, D + 1.2, 5.8]);
    cardAt(c, 0.6, '📜 O MANGUE DA FRENTE<br>NINGUÉM CORTA', { y: 110, size: 56, b: '#7aff9a' }); }
  else if (t < tE - 0.1) { MG(c, { tide: 0.5, tod: 'day', cut: 1, plant: 1 }); c.track('chico', [{ t: 0, p: DK(0, -12), ry: 0, a: 'carry', e2: 'happy', hold: 'bag' }, { t: c.dur, p: DK(0, -6), ry: 0, a: 'carry', e2: 'happy', hold: 'bag' }]);
    pan(c, [3, D + 1.5, -1.5], [2.8, D + 1.5, -1.0], [0, D + 1.0, -9]); c.chip(960, 140, '🪵 LENHA DA TERRA FIRME', 'gold', tL, 1e9); }
  else { pan(c, [-30, 30, 60], [-26, 28, 56], [0, 2, 20], [0, 2, 18]); big(c, '4×', tE + 0.5); c.chip(960, 420, 'MAIS CARBONO QUE UMA FLORESTA TROPICAL (por hectare)', 'green', tE + 0.8, 1e9); }
};
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 150, color: o.color ?? '#7aff9a', glow: o.glow ?? 'rgba(120,255,150,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
SHOTS.b27 = (c) => {
  const t = c.t; const tP = at(c, 'e o Pedrinho virou'), tA = at(c, 'A humanidade'), tR = at(c, 'morando atrás'); hide(c, ['pedro']);
  MG(c, { tide: 0.6, tod: 'dusk', cut: 1, plant: 1, regrow: 1, lamp: 1, canoes: [[-30, -1, 0.3], [-28, 6, -0.2]] });
  if (t < tP - 0.1) { pan(c, [40, 24, 64], [32, 22, 60], [0, 2, 16], [0, 2, 12]); c.chip(960, 140, '⏩ ANOS DEPOIS', 'gold', 0.3, 1e9); c.tag([0, 9, 24], '🌳 FLORESTA DE NOVO', 'green', 0.8, 1e9); }
  else if (t < tA - 0.1) { c.track('pedro', [{ t: 0, p: DK(-1.2, 6.5), ry: 0.3, a: 'idle', e2: 'happy', hold: 'book' }]); pan(c, [1.0, D + 1.7, 10.0], [0.8, D + 1.7, 9.4], [-1.2, D + 1.3, 6.5]); c.tag([-1.2, D + 2.4, 6.5], 'PEDRO, GUARDA DO MANGUE', 'gold', tP, 1e9); }
  else { pan(c, [0, 14, -28], [0, 18, -34], [0, 2, 10], [0, 3, 24]); if (t > tR) title(c, 'MORANDO ATRÁS DELA 💚', tR, { top: 830, bg: '#2a7a4a' }); }
};
SHOTS.b28 = (c) => {
  const t = c.t; const tQ = at(c, 'Cortaria o mangue'), tM = at(c, 'me conta onde'), tS = at(c, 'Se inscreve'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6);
  hide(c, ['bel', 'lais', 'chico', 'pedrinho']); c.env('outro');
  const w = t > tS + 1.5;
  [['bel', -3.0, 0.25], ['lais', -1.0, 0.1], ['chico', 1.0, -0.1], ['pedrinho', 3.0, -0.25]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy', hold: n === 'chico' ? 'can' : null }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tS - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">VOCÊ CORTARIA O MANGUE PRA VER O MAR?</div>`);
    ['SIM 🪓', 'NUNCA 🌳'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#ffd21f', '#7aff9a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tS - 0.1) subBtn(c, tS);
};
