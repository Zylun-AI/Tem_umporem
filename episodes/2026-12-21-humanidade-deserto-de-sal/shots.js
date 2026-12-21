// LONGO: "E se a humanidade tivesse que recomeçar no maior deserto de sal do mundo?" — palito, 1920x1080.
// Cenário novo: 'salar' (engine/envs32.js): Vila Espelho em volta da origem (casas de sal SAL_HOUSES, braseiro no centro), varais SAL_RACKS,
// salina SAL_PILES, montinhos SAL_CONES (x≈0, z −22..−220) até a Ilha do Cacto (SAL_ISLAND (0,−262), praia em z≈−224, horta SAL_GARDEN),
// lagoa dos flamingos SAL_LAGOA (150,−40). Espelho d'água: {wet}. Também: farm (Mofo Azul).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { SAL_H, SAL_HOUSES, SAL_CONES, SAL_ISLAND, SAL_GARDEN, SAL_LAGOA, SAL_RACKS, SAL_PILES, SAL_CUT } from '/engine/envs32.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  renata: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffffff, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  quirino: { style: 'palito', ...P0, shirt: 0xe07a2a, trim: 0xf0ead8, shorts: 0x4a3a2a, hair: 'old', cap: 0xd8c8a0 },
  gilda: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2a3a5a, scale: 0.96 },
  benicio: { style: 'palito', ...P0, shirt: 0x3ab06a, trim: 0xffd21f, shorts: 0x2a4a8a, cap: 0xd62828, scale: 0.64 },
};
const H = SAL_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const PX = (z) => { if (z > SAL_CONES[0][1]) return SAL_CONES[0][0] * clamp((z - 0) / (SAL_CONES[0][1])); for (let i = 0; i < SAL_CONES.length - 1; i++) { const a = SAL_CONES[i], b = SAL_CONES[i + 1]; if (z <= a[1] && z >= b[1]) return lerp(a[0], b[0], (a[1] - z) / (a[1] - b[1])); } return SAL_CONES[SAL_CONES.length - 1][0]; };
const CZ = (k) => SAL_CONES[k][1], CX = (k) => SAL_CONES[k][0];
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
const flash = (c, t0) => { const k = 1 - prog(c.t, t0, t0 + 0.35); if (c.t > t0 && k > 0) tint(c, `rgba(230,240,255,${0.75 * k})`); };
const SA = (c, p = {}) => c.env('salar', p);
const S = (c, n, x, z, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p: G(x, z, o.dy || 0), ry, a, e2, ...o }]);
const W = (p0, p1, t0, t1, a = 'walk', e2 = 'neutral', o = {}) => { const ry = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); return [{ t: t0, p: p0, ry, a, e2, ...o }, { t: t1, p: p1, ry, a, e2, ...o }]; };
const NIGHT = { tod: 'night', wet: 1, rain: 0.55, lamp: 1, fire: 0 };
const STORM = { tod: 'storm', wet: 1, rain: 0.9, lamp: 1, fire: 0 };
// fila na travessia: cabeça em zh (andando pra −z); os 4 principais na frente, figurantes atrás
const LINE = ['benicio', 'quirino', 'renata', 'gilda'];
const fila = (c, zh, o = {}) => { const n = o.n ?? 60, a = o.a || 'walk', gap = 1.25; const pts = [];
  LINE.forEach((nm, j) => { const z = zh + j * gap, x = PX(z) + (j % 2 ? 0.25 : -0.25); c.track(nm, [{ t: 0, p: [x, 0, z], ry: PI, a: (o.lead && j === 0) ? o.lead : a, e2: o.e2 || 'worried', hold: j === 0 || j === 1 ? 'light' : undefined }]); pts.push([x, 1.0 * (j === 0 ? 0.64 : 1), z]); });
  for (let i = 0; i < n; i++) { const z = zh + (i + 4) * gap, x = PX(z) + (i % 2 ? 0.3 : -0.3); c.mini(i, { p: [x, 0, z], ry: PI, a, e: i % 3 ? 'worried' : 'scared', s: i % 5 === 0 ? 0.62 : 0.95 }); if (i < 30) pts.push([x, a === 'crouch' ? 0.6 : 1.0, z]); }
  return pts; };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tC = at(c, 'o céu aparece'), tN = at(c, 'Não dá pra saber'); hide(c, []); c.sfx('wind', 0, 0.4); c.sfx('wind', 0, 0.3);
  SA(c, { ...NIGHT, rain: 0.4, cones: 1, stars: true }); const zh = CZ(4) + 3; const pts = fila(c, zh, { n: 50 });
  cuts(c, [
    [0, (a, b) => { pan(c, [14, 0.6, zh - 16], [12, 0.5, zh - 12], [0, 2.5, zh + 10], [0, 2.2, zh + 12], 46, a, b); title(c, '🌙 NOITE · 🌧️ CHUVA', 0.4, { bg: '#2a3a6a' }); }],
    [tC - 0.1, (a, b) => { c.frame('benicio', { yaw: 0.6, d: 3.2, h: 0.2, up: -0.2, f: 46, t0: a, to: { d: 2.8 } }); stampAt(c, tC + 0.3, '🪞 O CÉU EMBAIXO DOS PÉS', { top: 120, size: 84, color: '#cfe0ff' }); }],
    [tN - 0.1, (a, b) => { pan(c, [-9, 0.8, zh - 10], [-9.5, 0.8, zh - 12], [6, 0.6, zh + 30], null, 50, a, b); cardAt(c, tN + 0.4, 'ONDE TERMINA A TERRA? 🤔', { b: '#7ad8ff', y: 90 }); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tR = at(c, 'raios caindo'), tC = at(c, 'as casas'); hide(c, []); c.sfx('wind', 0, 0.4); c.sfx('crash', tR + 0.3, 0.7);
  const bolt = (t > tR + 0.3 && t < tR + 0.6) ? [30, -80] : null;
  if (t < tC - 0.1) { SA(c, { ...NIGHT, bolt }); const zh = CZ(1); fila(c, zh, { n: 110 }); pan(c, [-22, 7, zh + 8], [-20, 6, zh + 18], [0, 0.5, zh + 30], [0, 0.5, zh + 40], 46); bigAt(c, 0.4, '140 PESSOAS', { y: 220, size: 120 }); flash(c, tR + 0.3); }
  else { SA(c, { ...NIGHT, melt: 0.65 + 0.2 * prog(t, tC, c.dur) }); pan(c, [-17, 1.8, 6], [-16, 1.6, 4], [-9, 1.3, -11], [-8, 1.2, -11], 46, tC - 0.1, c.dur); stampAt(c, tC + 0.3, 'AS CASAS ESTÃO DERRETENDO', { top: 110, size: 84, color: '#ff8a8a' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar cinco anos'); hide(c, []); c.sfx('whoosh', tV, 0.7);
  if (t < tV - 0.4) { SA(c, { ...NIGHT, melt: 0.8 }); pan(c, [30, 14, 40], [40, 24, 60], [0, 0, -20], [0, 0, -40]); }
  else { SA(c, { tod: 'day' }); pan(c, [80, 40, 120], [60, 28, 100], [0, 0, -40], null, 46, tV - 0.4, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 5 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
let SP = null;
const spores = (c, k) => { if (!SP) { const T = c.THREE; const N = 900; const p = new Float32Array(N * 3); const s = []; for (let i = 0; i < N; i++) s.push([Math.random(), Math.random(), Math.random()]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.Points(g, new T.PointsMaterial({ color: 0x4a8aff, size: 5, sizeAttenuation: false, transparent: true, opacity: 0.85 })); m.frustumCulled = false; c.ENV.farm.g.add(m); SP = { m, p, s, g }; }
  const t = c.t, n = Math.floor(900 * k); SP.s.forEach((s, i) => { if (i >= n) { SP.p[i * 3 + 1] = -99; return; } SP.p[i * 3] = (s[0] - 0.5) * 30 + Math.sin(t + i) * 0.5; SP.p[i * 3 + 1] = 0.3 + ((s[1] * 6 + t * 0.4 * (0.5 + s[2])) % 6); SP.p[i * 3 + 2] = (s[2] - 0.5) * 24 + Math.cos(t * 0.7 + i) * 0.5; }); SP.g.attributes.position.needsUpdate = true; SP.m.visible = k > 0.01; };
SHOTS.b04 = (c) => {
  const t = c.t; const tP = at(c, 'Pão, grãos'), tA = at(c, 'em poucas semanas'); hide(c, ['renata']); c.sfx('buzz', 0.4, 0.3);
  c.env('farm', { cycle: 0.22, plant: 1, dead: clamp(prog(t, 1.0, tA + 1)) }); spores(c, clamp(prog(t, 0.2, 3)));
  c.track('renata', [{ t: 0, p: [-1.5, 0, 9.0], ry: PI + 0.2, a: 'idle', e2: 'worried' }, { t: tP, p: [-1.5, 0, 9.0], ry: 0.3, a: 'panic', e2: 'scared' }]);
  if (t < tA) { c.cam([{ t: 0, p: [3, 2.6, 16], l: [0, 1.6, 2], f: 48 }, { t: tA, p: [2, 2.3, 13.5], l: [-1, 1.8, 4], f: 46 }]); title(c, '🦠 O MOFO AZUL', 0.4, { bg: '#2a4aa8' }); cardAt(c, tP + 0.2, '🍞 PÃO · 🌾 GRÃOS · 🪵 MADEIRA', { b: '#4a8aff', y: 820, size: 46 }); }
  else { c.cam([{ t: tA - 0.05, p: [0, 14, 22], l: [0, 1, 0], f: 50 }, { t: c.dur, p: [0, 18, 26], l: [0, 1, 0], f: 50 }]); stampAt(c, tA + 0.2, 'A COMIDA APODRECEU', { top: 150, size: 90 }); }
  tint(c, 'rgba(40,80,200,.14)'); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tS = at(c, 'o sal'), tO = at(c, 'Onde tem muito sal'), tM = at(c, 'maior pedaço'); hide(c, ['renata']);
  if (t < tM - 0.1) { SA(c, { tod: 'day', piles: 1 }); S(c, 'renata', SAL_PILES[0] - 1.6, SAL_PILES[1] + 1, 0.9, t < tS ? 'think' : 'point', 'happy');
    c.frame('renata', { yaw: 0.5, d: 3.4, h: 1.4, f: 44, to: { d: 3.0 } }); bigAt(c, tS + 0.1, '🧂 SAL', { y: 220, size: 150 }); cardAt(c, tO + 0.2, 'GUARDA COMIDA HÁ MILHARES DE ANOS', { b: '#ffd21f', y: 800, size: 44 }); }
  else { SA(c, { tod: 'day', racks: 0, piles: 0, fire: 0 }); for (let i = 0; i < 60; i++) { const k = (t - tM) * 2.2; c.mini(i, { p: [-4 + (i % 6) * 1.6, 0, 70 + Math.floor(i / 6) * 1.8 - k], ry: PI, a: 'walk', e: i % 3 ? 'tired' : 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); }
    pan(c, [14, 2.6, 52], [12, 2.4, 46], [0, 1.2, 70], [0, 1.2, 64], 46, tM - 0.1, c.dur); cardAt(c, tM + 0.4, '🌍 O MAIOR PEDAÇO DE SAL DO PLANETA', { b: '#ffd21f', y: 90, size: 46 }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tD = at(c, 'Mais de dez mil'), tA = at(c, '3.700 metros'), tM = at(c, 'É a maior'); hide(c, []);
  SA(c, { tod: 'day' });
  cuts(c, [
    [0, (a, b) => { pan(c, [260, 140, 380], [200, 120, 320], [0, 0, -60], null, 48, a, b); title(c, '🇧🇴 SALAR DE UYUNI, BOLÍVIA', 0.3, { bg: '#2a6ad6' }); }],
    [tD - 0.2, (a, b) => { pan(c, [0, 420, 160], [0, 520, 200], [0, 0, -120], null, 50, a, b); bigAt(c, tD, '10.582 km²', { y: 230, size: 150 }); }],
    [tA - 0.3, (a, b) => { pan(c, [-60, 6, 60], [-50, 5, 50], [200, 40, -1200], null, 46, a, b); bigAt(c, tA - 0.1, '~3.650 m DE ALTITUDE', { y: 220, size: 110 }); }],
    [tM - 0.1, (a, b) => { pan(c, [30, 60, 90], [20, 70, 70], [0, 0, -100], null, 50, a, b); stampAt(c, tM + 0.2, '🏆 MAIOR PLANÍCIE DE SAL DO MUNDO', { top: 120, size: 72 }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tV = at(c, 'menos de um metro'), tS = at(c, 'calibrar satélites'); hide(c, []);
  SA(c, { tod: 'day' });
  cuts(c, [
    [0, (a, b) => { pan(c, [36, 0.25, 30.6], [36, 0.25, 30.2], [600, 0.25, 30], [600, 0.3, 25], 40, a, b); bigAt(c, tV, 'VARIAÇÃO < 1 METRO', { y: 220, size: 110 }); }],
    [tS - 0.6, (a, b) => { pan(c, [0, 900, 300], [0, 1000, 340], [0, 0, -100], null, 50, a, b); const k = prog(t, a, b); c.ui(`<div class="abs" style="left:${300 + k * 1300}px;top:${180 - k * 40}px;font-size:120px">🛰️</div>`); cardAt(c, tS + 0.3, '🛰️ CALIBRA SATÉLITES', { b: '#7ad8ff', y: 820 }); }],
  ]);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tL = at(c, 'um lago gigante'), tS = at(c, 'sobrou o sal'), tB = at(c, 'dez bilhões'), tE = at(c, 'Embaixo da crosta'); hide(c, ['renata']);
  cuts(c, [
    [0, (a, b) => { SA(c, { tod: 'day' }); S(c, 'renata', 2, 3, 0.4, 'talk', 'happy'); c.frame('renata', { yaw: 0.4, d: 3.4, h: 1.5, f: 44, t0: a, to: { d: 3.0 } }); title(c, '👩‍🔬 RENATA, QUÍMICA', 0.3, { bg: '#2a8ad6' }); }],
    [tL - 0.1, (a, b) => { SA(c, { tod: 'dusk', wet: 1, piles: 0, racks: 0, hideHouse: [0, 1, 2, 3, 4, 5, 6, 7], fire: 0 }); pan(c, [60, 8, 120], [50, 6, 100], [0, 4, -262], null, 46, a, b); cardAt(c, tL + 0.2, '🌊 LAGO MINCHIN · ~30 A 40 MIL ANOS', { b: '#7ad8ff', y: 90, size: 46 }); tint(c, 'rgba(60,120,200,.15)'); }],
    [tS - 0.1, (a, b) => { SA(c, { tod: 'day' }); pan(c, [10, 30, 60], [8, 40, 70], [0, 0, -30], null, 46, a, b); bigAt(c, tB, '~10 BILHÕES DE TONELADAS', { y: 220, size: 100 }); }],
    [tE - 0.1, (a, b) => { SA(c, { tod: 'day' }); pan(c, [5, 1.0, 20], [5, 0.7, 20], [5, -3, 10], null, 46, a, b); c.ui(`<div class="abs" style="left:0;right:0;top:640px;height:440px;background:linear-gradient(#f6f4f0 0 10%,#d8e8e8 10% 14%,#6aa8b0 14% 100%)"></div><div class="abs" style="left:0;right:0;top:700px;text-align:center;font-size:58px;font-weight:900;color:#fff;text-shadow:0 4px 0 #000">SALMOURA · 🔋 LÍTIO</div>`); stampAt(c, tE + 0.3, 'CROSTA DE SAL', { top: 560, size: 60 }); }],
  ]);
};
SHOTS.b09 = (c) => {
  const t = c.t; const tO = at(c, 'Ele olhou'), tF = at(c, 'sal eu conheço'); hide(c, ['quirino']);
  SA(c, { tod: 'day', piles: 1 });
  if (t < tO - 0.1) { S(c, 'quirino', SAL_PILES[0] + 3, SAL_PILES[1] + 9, PI, 'crouch', 'happy'); c.frame('quirino', { yaw: 0.4, d: 3.2, h: 1.0, f: 44, to: { d: 2.8 } }); title(c, '👴 SEU QUIRINO', 0.3, { bg: '#e07a2a' }); cardAt(c, 1.2, '🧂 SALINAS DE MOSSORÓ (RN)', { b: '#ffd21f', y: 820 }); }
  else { c.track('quirino', [{ t: 0, p: [SAL_PILES[0] + 3, 0, SAL_PILES[1] + 9], ry: PI + 0.3, a: 'lookaround', e2: 'surprised' }, { t: tF, p: [SAL_PILES[0] + 3, 0, SAL_PILES[1] + 9], ry: 0.4, a: 'talk', e2: 'smirk' }]);
    c.frame('quirino', { yaw: 0.3, d: 2.8, h: 1.6, f: 44, t0: tO, to: { d: 2.4 } }); stampAt(c, tF + 0.3, '“SAL TEM QUE RESPEITAR.”', { top: 110, size: 80, color: '#ffd21f' }); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const tB = at(c, 'E o Benício'), tF = at(c, 'achava que era gente'), tC = at(c, 'Chiclete'); hide(c, ['gilda', 'benicio']);
  cuts(c, [
    [0, (a, b) => { SA(c, { tod: 'day' }); S(c, 'gilda', -4, 3, 0.6, 'idle', 'happy', { hold: 'bandage' }); c.frame('gilda', { yaw: 0.3, d: 3.0, h: 1.5, f: 44, t0: a }); title(c, '👩‍⚕️ DRA. GILDA', 0.3, { bg: '#d62828' }); }],
    [tB - 0.1, (a, b) => { SA(c, { tod: 'day', pet: { x: 7.6, z: 5, ry: -0.8, baby: true, head: 0.3 } }); S(c, 'benicio', 6.8, 5.8, 2.4, 'crouch', 'happy'); c.frame([7.2, 0.5, 5.3], { yaw: 2.6, d: 2.6, h: 0.6, f: 44, t0: a }); title(c, '👦 BENÍCIO, 10 ANOS', a + 0.3, { bg: '#3ab06a' }); }],
    [tF - 0.1, (a, b) => { SA(c, { tod: 'day', pet: { x: lerp(3, -3, prog(t, a, b)) + 1.2, z: 6.6, ry: -PI / 2, walk: 1 } }); c.track('benicio', W([3, 0, 6], [-3, 0, 6], a, b, 'walk', 'happy')); c.frame([lerp(3, -3, prog(t, a, b)) + 0.6, 0.6, 6.3], { yaw: 0, d: 5.0, h: 0.9, f: 44, t0: a }); stampAt(c, tC - 0.1, '🦩 CHICLETE', { top: 120, size: 100, color: '#ff8ab0' }); }],
  ]);
};
SHOTS.b11 = (c) => {
  const t = c.t; const tB = at(c, 'blocos de sal'), tH = at(c, 'tem até hotel'); hide(c, ['quirino', 'renata']);
  if (t < tH - 0.1) { SA(c, { tod: 'day', blocks: true, hideHouse: [1] }); const [hx, hz] = SAL_HOUSES[1];
    c.track('quirino', [{ t: 0, p: [SAL_CUT[0] + 0.5, 0, SAL_CUT[1] + 1.2], ry: PI, a: 'crank', e2: 'happy', hold: 'wrench' }]); c.track('renata', W([SAL_CUT[0] - 1.5, 0, SAL_CUT[1] + 0.8], [hx + 4, 0, hz + 1.5], 0, tH, 'carry', 'happy'));
    for (let i = 0; i < 6; i++) c.mini(i, { p: [-14 + (i % 3) * 1.6, 0, 3.2 + Math.floor(i / 3) * 1.2], ry: PI / 2 + 0.4, a: 'carry', e: 'happy', s: 0.95 });
    pan(c, [2, 3.0, 9], [1, 2.8, 8], [-7, 1, 0], null, 46); title(c, '🏘️ VILA ESPELHO', 0.3, { bg: '#2a6ad6' }); cardAt(c, tB + 0.2, '🧱 CASAS DE BLOCOS DE SAL', { b: '#ffd21f', y: 820 }); }
  else { SA(c, { tod: 'dusk', lamp: 1 }); pan(c, [-22, 3, 18], [-20, 2.5, 14], [-9, 1.5, -2], null, 46, tH - 0.1, c.dur); cardAt(c, tH + 0.3, '🏨 HOTEL DE SAL NA BOLÍVIA: ~1 MILHÃO DE BLOCOS', { b: '#ffd21f', y: 90, size: 44 }); }
};

// ================= VANTAGENS =================
SHOTS.b12 = (c) => {
  const t = c.t; const tC = at(c, 'A carne era'), tM = at(c, 'O Mofo Azul não'); hide(c, ['quirino', 'gilda']);
  SA(c, { tod: 'day', glare: 0.4 }); const [rx, rz] = SAL_RACKS[0];
  S(c, 'quirino', rx - 0.6, rz + 1.0, t < tM ? PI + 0.3 : 0.3, t < tM ? 'tinker' : 'cheer', 'happy'); S(c, 'gilda', rx + 1.6, rz + 0.9, PI - 0.4, 'idle', 'happy');
  if (t < tM) { pan(c, [rx + 1.5, 1.8, rz + 5.5], [rx + 1.2, 1.7, rz + 4.8], [rx, 1.4, rz], null, 44); cardAt(c, tC + 0.2, '🥩 CARNE SALGADA E SECA NO SOL', { b: '#ff7a3a', y: 90 }); }
  else { c.frame('quirino', { yaw: 0.3, d: 2.8, h: 1.6, f: 44, t0: tM, to: { d: 2.5 } }); stampAt(c, tM + 0.2, '🦠❌ MOFO NÃO CHEGA PERTO', { top: 110, size: 76, color: '#7ad88a' }); }
};
SHOTS.b13 = (c) => {
  const t = c.t; const tV = at(c, 'eram o topo'), tC = at(c, 'um centímetro por ano'), tD = at(c, 'doze metros'), tH = at(c, 'A vila fez a horta'); hide(c, ['renata', 'benicio']);
  SA(c, { tod: 'day', wet: 0, garden: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [90, 30, -180], [70, 26, -200], [0, 6, -262], null, 46, a, b); cardAt(c, tV, '🌋 TOPO DE VULCÕES ANTIGOS', { b: '#ff7a3a', y: 90 }); }],
    [tC - 0.3, (a, b) => { pan(c, [14, 4, -236], [12, 6, -240], [4, 7, -252], null, 46, a, b); cardAt(c, tC, '🌵 ~1 CM POR ANO', { b: '#7ad88a', y: 90 }); if (t > tD) bigAt(c, tD, 'ATÉ 12 m', { y: 260 }); }],
    [tH - 0.1, (a, b) => { const [gx, gz] = SAL_GARDEN; S(c, 'renata', gx - 2.9, gz + 0.2, PI / 2, 'crouch', 'happy', { hold: 'flower' }); S(c, 'benicio', gx + 2.9, gz + 0.5, -PI / 2, 'idle', 'happy'); c.frame([gx, H(gx, gz) + 0.6, gz], { yaw: 0.5, d: 7, h: 2.4, f: 44, t0: a }); title(c, '🌵 ILHA DO CACTO', a + 0.3, { bg: '#3a8a3a' }); }],
  ]);
};
SHOTS.b14 = (c) => {
  const t = c.t; const tE = at(c, 'três espécies'), tR = at(c, 'O céu ficava'), tC = at(c, 'E o Chiclete'); hide(c, ['benicio']);
  const [lx, lz] = SAL_LAGOA;
  cuts(c, [
    [0, (a, b) => { SA(c, { tod: 'day', flam: 1, flamSky: 1 }); pan(c, [lx - 70, 6, lz + 40], [lx - 64, 6, lz + 36], [lx, 30, lz], null, 46, a, b); title(c, '🦩 NOVEMBRO', 0.3, { bg: '#e0508a' }); cardAt(c, tE + 0.2, '3 ESPÉCIES DE FLAMINGO VÊM TER FILHOTES', { b: '#ff8ab0', y: 820, size: 46 }); }],
    [tR - 0.1, (a, b) => { SA(c, { tod: 'pink', flam: 1 }); pan(c, [lx - 60, 2.5, lz + 10], [lx - 56, 2.2, lz + 8], [lx, 2, lz], null, 46, a, b); stampAt(c, tR + 0.2, 'CÉU COR-DE-ROSA', { top: 110, size: 90, color: '#ffb0d0' }); }],
    [tC - 0.1, (a, b) => { const k = prog(t, a, b); SA(c, { tod: 'pink', flam: 1, pet: { x: lx - 40 + k * 3, z: lz + 4.6, ry: PI / 2, walk: 1 } }); c.track('benicio', W([lx - 43.5, 0, lz + 5.6], [lx - 40.5, 0, lz + 5.6], a, b, 'walk', 'happy')); c.frame([lx - 41 + k * 3, 0.6, lz + 5], { yaw: 0.2, d: 5, h: 1.0, f: 44, t0: a }); }],
  ]);
};
SHOTS.b15 = (c) => {
  const t = c.t; const tH = at(c, 'hexágonos'), tQ = at(c, 'E o Seu Quirino'), tM = at(c, 'montinhos de sal'), tL = at(c, 'ligando a vila'); hide(c, ['quirino']);
  cuts(c, [
    [0, (a, b) => { SA(c, { tod: 'day', cones: 0 }); pan(c, [30, 7, 60], [30, 5, 56], [30, 0, 50], null, 46, a, b); cardAt(c, tH, '⬡ CHÃO RACHADO EM HEXÁGONOS', { b: '#ffd21f', y: 90 }); }],
    [tQ - 0.1, (a, b) => { SA(c, { tod: 'day', cones: 2 / 12 }); S(c, 'quirino', CX(1) + 1.3, CZ(1) + 0.3, 0.2, 'crouch', 'happy'); c.frame('quirino', { yaw: 0.5, d: 3.6, h: 1.0, f: 44, t0: a, to: { d: 3.2 } }); cardAt(c, tM, '🔺 1 MONTINHO A CADA 100 PASSOS', { b: '#ffd21f', y: 90 }); }],
    [tL - 0.1, (a, b) => { SA(c, { tod: 'day', cones: clamp(prog(t, a, b - 0.8) * 1.05) }); pan(c, [-30, 24, 8], [-30, 28, 0], [0, 0, -130], null, 50, a, b); cardAt(c, tL + 0.3, 'VILA ➜ ILHA DO CACTO', { b: '#7ad88a', y: 90 }); }],
  ]);
};

// ================= O PREÇO =================
SHOTS.b16 = (c) => {
  const t = c.t; const tB = at(c, 'E o branco'), tO = at(c, 'Sem óculos'); hide(c, ['renata', 'benicio']);
  SA(c, { tod: 'day', glare: 1 }); S(c, 'renata', 3, -4, 0.3, t < tO ? 'idle' : 'wipe', t < tO ? 'tired' : 'cry'); S(c, 'benicio', 4.4, -3.6, -0.3, 'idle', 'tired');
  if (t < tB) { pan(c, [3, 40, 60], [3, 34, 50], [0, 60, -400], [0, 0, -40], 46); c.ui('<div class="abs" style="left:1200px;top:30px;font-size:200px;filter:drop-shadow(0 0 60px #fff)">☀️</div>'); title(c, 'MAS TEM UM PORÉM', 0.2, { bg: '#d62828' }); }
  else { c.frame('renata', { yaw: 0.3, d: 2.6, h: 1.5, f: 44, t0: tB, to: { d: 2.3 } }); cardAt(c, tB + 0.2, '☀️ SOL FORTE + 🪞 BRANCO QUE REFLETE', { b: '#ffd21f', y: 90 }); if (t > tO) stampAt(c, tO + 0.3, '🕶️ ÓCULOS ESCUROS SEMPRE', { top: 760, size: 70 }); }
  tint(c, `rgba(255,255,255,${0.32 + 0.08 * Math.sin(t * 3)})`);
};
SHOTS.b17 = (c) => {
  const t = c.t; const tA = at(c, 'a água doce'), tI = at(c, 'tudo parece igual'), tS = at(c, 'Sem os montinhos'); hide(c, ['benicio', 'gilda']);
  cuts(c, [
    [0, (a, b) => { SA(c, { tod: 'night', lamp: 1, fire: 1 }); S(c, 'benicio', 1.4, 1.6, 0.6, 'tired', 'tired'); S(c, 'gilda', -1.8, 0.6, 1.6, 'idle', 'worried', { hold: 'cup' }); c.frame('benicio', { yaw: 0.3, d: 3.0, h: 0.9, f: 44, t0: a }); cardAt(c, 0.3, '🥶 NOITES GELADAS', { b: '#7ad8ff', y: 90 }); if (t > tA) cardAt(c, tA, '💧 ÁGUA DOCE VEM DE LONGE', { b: '#7ad8ff', y: 820 }); }],
    [tI - 0.2, (a, b) => { SA(c, { tod: 'day', cones: 0, hideHouse: [0, 1, 2, 3, 4, 5, 6, 7], racks: 0, piles: 0, fire: 0 }); S(c, 'gilda', 300, 300, 2.3, 'lookaround', 'worried'); pan(c, [296, 6, 306], [295, 8, 308], [300, 1, 300], null, 50, a, b); stampAt(c, a + 0.3, 'TUDO PARECE IGUAL', { top: 110, size: 90 }); if (t > tS) cardAt(c, tS, 'SEM MONTINHO = PERDIDO', { b: '#ff5a5a', y: 820 }); }],
  ]);
};
SHOTS.b18 = (c) => {
  const t = c.t; const tN = at(c, 'Ninguém dava'), tQ = at(c, 'quase não chovia'); hide(c, ['quirino', 'renata', 'gilda']);
  SA(c, { tod: 'day' }); const [hx, hz] = SAL_HOUSES[0];
  S(c, 'quirino', hx + 2.6, hz - 2.4, -2.3, t < tN ? 'point' : 'shrug', t < tN ? 'angry' : 'sad');
  if (t < tN) { c.frame('quirino', { yaw: 0.4, d: 3.0, h: 1.5, f: 44, to: { d: 2.6 } }); stampAt(c, 0.6, '“CASA DE SAL NÃO GOSTA DE CHUVA”', { top: 110, size: 70, color: '#ff8a8a' }); }
  else { S(c, 'renata', hx + 4.8, hz - 3.6, -1.0, 'shrug', 'smirk'); S(c, 'gilda', hx + 5.6, hz - 2.0, -1.5, 'idle', 'happy'); pan(c, [hx + 10, 2, hz - 7], [hx + 9.4, 1.9, hz - 6.4], [hx + 4, 1.3, hz - 2.6], null, 44, tN, c.dur); if (t > tQ) cardAt(c, tQ, '☀️ QUASE NÃO CHOVIA…', { b: '#ffd21f', y: 90 }); }
};

// ================= A CHUVA =================
SHOTS.b19 = (c) => {
  const t = c.t; const tU = at(c, 'Choveu um dia'), tD = at(c, 'Dois'), tT = at(c, 'Três dias'), tE = at(c, 'A água cobriu'); hide(c, []); c.sfx('wind', 0, 0.5); c.sfx('crash', 1.0, 0.4);
  if (t < tE - 0.1) { SA(c, { tod: 'storm', rain: 0.9, wet: clamp(prog(t, tU, tE) * 0.6), lamp: 1 }); pan(c, [26, 9, 34], [22, 7, 28], [0, 1, 0], null, 46); title(c, '🌧️ ESTAÇÃO CHUVOSA', 0.3, { bg: '#2a3a6a' });
    const d = t > tT ? '3' : t > tD ? '2' : t > tU ? '1' : ''; if (d) bigAt(c, t > tT ? tT : t > tD ? tD : tU, 'DIA ' + d, { y: 260, size: 140, color: '#cfe0ff', glow: 'rgba(120,160,255,.6)' }); }
  else { SA(c, { tod: 'storm', rain: 0.2, wet: 1, lamp: 1 }); pan(c, [60, 3, -40], [56, 2.6, -46], [-400, 10, -300], null, 46, tE - 0.1, c.dur); stampAt(c, tE + 0.5, '🪞 UM ESPELHO ATÉ O HORIZONTE', { top: 110, size: 80, color: '#cfe0ff' }); }
};
SHOTS.b20 = (c) => {
  const t = c.t; const tB = at(c, 'Os blocos'), tC = at(c, 'As casas da Vila'); hide(c, ['renata']); c.sfx('wind', 0, 0.5);
  const m = 0.2 + 0.7 * prog(t, 0, c.dur); SA(c, { ...STORM, rain: 0.8, wet: 1, melt: m }); const [hx, hz] = SAL_HOUSES[2];
  if (t < tC - 0.1) { pan(c, [hx + 4.0, 1.4, hz + 4.8], [hx + 3.4, 1.2, hz + 4.0], [hx, 1.0, hz], null, 44); cardAt(c, tB + 0.2, '💧 AS PAREDES ESCORREM', { b: '#7ad8ff', y: 90 }); }
  else { S(c, 'renata', 0.6, -2, -2.6, 'panic', 'scared'); pan(c, [6, 3.2, 8], [5, 2.8, 6], [-4, 1.0, -6], null, 46, tC - 0.1, c.dur); stampAt(c, tC + 0.3, 'AS CASAS ESTÃO DERRETENDO', { top: 110, size: 84, color: '#ff8a8a' }); }
  vig(c, '0,0,20', 0.6);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tP = at(c, 'Mas pra chegar'), tH = at(c, 'não dava pra ver'); hide(c, []); c.sfx('wind', 0, 0.4);
  cuts(c, [
    [0, (a, b) => { SA(c, { ...STORM, rain: 0.3 }); pan(c, [6, 3, -20], [5, 3.4, -26], [0, 4, -262], null, 40, a, b); c.tag([0, 22, -262], '🪨 ILHA DO CACTO (FIRME)', 'gold', 0.4, b); }],
    [tP - 0.1, (a, b) => { SA(c, { ...NIGHT, rain: 0.3, stars: true, cones: 0, hideHouse: [0, 1, 2, 3, 4, 5, 6, 7], racks: 0, piles: 0 }); pan(c, [0, 1.3, -60], [0, 1.3, -64], [0, 1.2, -600], [12, 1.0, -600], 46, a, b); if (t > tH) stampAt(c, tH + 0.2, 'SEM HORIZONTE', { top: 110, size: 90, color: '#cfe0ff' }); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tR = at(c, 'Aí vieram os raios'), tQ = at(c, 'quem está de pé'), tG = at(c, 'A doutora Gilda gritou'), tA = at(c, 'agacha'); hide(c, ['gilda']); c.sfx('crash', tR + 0.3, 0.8); c.sfx('crash', tQ + 1.2, 0.6);
  const bolt = (t > tR + 0.3 && t < tR + 0.6) ? [-40, -70] : (t > tQ + 1.2 && t < tQ + 1.45) ? [30, -30] : null;
  SA(c, { ...STORM, bolt });
  if (t < tG - 0.1) { fila(c, CZ(1), { n: 60, a: 'idle', e2: 'scared' }); pan(c, [16, 5, -10], [14, 4, -12], [-20, 20, -70], null, 46); cardAt(c, tQ, '⚡ NO PLANO, QUEM ESTÁ DE PÉ É O MAIS ALTO', { b: '#ffd21f', y: 820, size: 46 }); flash(c, tR + 0.3); flash(c, tQ + 1.2); }
  else { S(c, 'gilda', 0, -3, 0.2, 'shout', 'angry'); c.frame('gilda', { yaw: 0.3, d: 4.2, h: 1.7, f: 44, t0: tG, to: { d: 3.8 } }); cardAt(c, tA - 0.1, '⚡ AGACHA · 🦶 PÉS JUNTOS · ↔️ LONGE UM DO OUTRO', { b: '#ffd21f', y: 90, size: 44 }); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tQ = at(c, 'Mas o Seu Quirino'), tM = at(c, 'estava o primeiro montinho'); hide(c, ['renata', 'quirino']); c.sfx('wind', 0, 0.4);
  SA(c, { ...NIGHT, rain: 0.4, melt: 0.85 }); const z0 = -18;
  S(c, 'renata', -0.9, z0, PI - 0.4, t < tQ ? 'think' : 'idle', 'worried'); c.track('quirino', [{ t: 0, p: [0.9, 0, z0 - 0.2], ry: PI + 0.2, a: 'idle', e2: 'neutral', hold: 'light' }, { t: tQ + 0.6, p: [0.9, 0, z0 - 0.2], ry: PI + 0.1, a: 'point', e2: 'happy', hold: 'light' }]);
  if (t > tQ) c.torch([0.9, 1.6, z0 - 0.6], [CX(0), 0.4, CZ(0)], 120);
  if (t < tQ) { c.frame('renata', { yaw: 0.3, d: 2.6, h: 1.5, f: 44, to: { d: 2.3 } }); cardAt(c, 0.4, '⏳ ESPERAR O DIA?', { b: '#7ad8ff', y: 90 }); }
  else if (t < tM - 0.1) { pan(c, [-3.4, 1.8, z0 + 2.6], [-3.0, 1.7, z0 + 2.2], [0, 1.2, z0 - 1], null, 44, tQ, tM); }
  else { pan(c, [-0.6, 1.7, z0 + 1.0], [-0.4, 1.5, z0 + 0.2], [CX(0), 0.4, CZ(0)], null, 40, tM - 0.1, c.dur); c.tag([CX(0), 1.9, CZ(0)], '🔺 O PRIMEIRO MONTINHO', 'gold', tM + 0.2, c.dur); }
  vig(c, '0,0,20', 0.7);
};

// ================= OS MONTINHOS =================
SHOTS.b24 = (c) => {
  const t = c.t; const tB = at(c, 'E o Benício'), tU = at(c, 'Um montinho'), tC = at(c, 'Cem passos'), tO = at(c, 'Outro montinho'); hide(c, []); c.sfx('wind', 0, 0.3); c.sfx('splash', 0.5, 0.3);
  const zh = lerp(CZ(1) + 2, CZ(3) + 1.5, prog(t, 0, c.dur)); const pts = fila(c, zh, { n: 70, e2: 'worried' }); SA(c, { ...NIGHT, rain: 0.35, stars: true, rope: pts });
  c.torch([PX(zh), 1.0, zh - 0.5], [PX(zh - 12), 0.3, zh - 12], 110);
  if (t < tB) { pan(c, [12, 3, zh - 8], [11, 3, zh - 7], [0, 0.8, zh + 6], null, 46); title(c, '🪢 TODO MUNDO NA CORDA', 0.3, { bg: '#2a3a6a' }); }
  else { c.frame('benicio', { yaw: 0.35, d: 3.0, h: 0.9, f: 44, t0: tB, to: { d: 2.6 } });
    const n = t > tO ? 3 : t > tC ? 2 : t > tU ? 1 : 0; if (n) bigAt(c, [tU, tC, tO][n - 1], ['🔺 1', '👣 100 PASSOS', '🔺 2'][n - 1], { y: 220, size: 120, color: '#fff' }); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tR = at(c, 'um raio caiu perto'), tA = at(c, 'A fila inteira'), tL = at(c, 'quando ele levantou'), tD = at(c, 'A chuva tinha'); hide(c, []); c.sfx('crash', tR + 0.2, 0.9); c.sfx('wind', 0, 0.4);
  const zh = CZ(6) + 3; const bolt = (t > tR + 0.2 && t < tR + 0.55) ? [-18, zh - 20] : null; const crouch = t > tA && t < tL;
  const pts = fila(c, zh, { n: 70, a: crouch ? 'crouch' : 'idle', e2: crouch ? 'scared' : 'worried' }); SA(c, { ...STORM, rain: 0.6, gone: [6, 7], bolt, rope: pts });
  if (t < tA) { pan(c, [14, 4, zh + 6], [13, 3.6, zh + 5], [-10, 4, zh - 14], null, 46); flash(c, tR + 0.2); }
  else if (t < tL - 0.1) { pan(c, [-7, 2.2, zh + 2], [-6.5, 2.0, zh + 2.5], [0, 0.4, zh + 4], null, 46, tA, tL); stampAt(c, tA + 0.2, '⚡ AGACHA!', { top: 110, size: 90 }); }
  else { c.torch([PX(zh), 1.0, zh - 0.5], [CX(6), 0.3, CZ(6)], 120); pan(c, [PX(zh) + 0.8, 1.3, zh + 0.6], [PX(zh) + 0.6, 1.2, zh + 0.2], [CX(6), 0.4, CZ(6)], null, 42, tL - 0.1, c.dur); if (t > tD) { stampAt(c, tD + 0.1, '❌ O MONTINHO DERRETEU', { top: 110, size: 84, color: '#ff8a8a' }); } }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tC = at(c, 'o Chiclete'), tD = at(c, 'Ele dormia'), tF = at(c, 'E a fila seguiu'); hide(c, []); c.sfx('wind', 0, 0.3);
  const zh = lerp(CZ(6) + 3, CZ(7) - 2, prog(t, tF, c.dur)); const pz = zh - 3.0 - prog(t, tC - 1.5, c.dur) * 4;
  const P = { ...NIGHT, rain: 0.25, gone: [6, 7, 8], stars: true, pet: { x: PX(pz) + 0.3, z: pz, ry: PI, walk: t > tC - 1.5 ? 1 : 0 } };
  const pts = fila(c, zh, { n: 70, a: t > tF ? 'walk' : 'idle', e2: t > tC ? 'surprised' : 'worried' }); SA(c, { ...P, rope: pts });
  c.torch([PX(zh), 1.0, zh - 0.5], [PX(pz), 0.8, pz], 110);
  if (t < tC - 0.1) { pan(c, [4, 1.2, zh + 3], [3.6, 1.1, zh + 2.6], [PX(zh) - 2, 1.4, zh - 30], null, 44); }
  else if (t < tF - 0.1) { pan(c, [PX(pz) - 2.4, 0.9, pz - 3.4], [PX(pz) - 2.0, 0.9, pz - 3.0], [PX(pz), 1.0, pz], null, 42, tC - 0.1, tF); c.tag([PX(pz), 2.6, pz], '🦩 CHICLETE', 'gold', tC + 0.2, tF); if (t > tD) cardAt(c, tD, 'ELE DORMIA NA ILHA · SABIA O CAMINHO', { b: '#ff8ab0', y: 90 }); }
  else { pan(c, [12, 4, zh + 4], [11, 4, zh + 2], [PX(zh), 0.8, zh - 4], null, 46, tF - 0.1, c.dur); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tN = at(c, 'Ninguém ficou'), tM = at(c, 'E de manhã'); hide(c, ['benicio', 'quirino', 'renata', 'gilda']);
  if (t < tM - 0.1) { SA(c, { ...NIGHT, rain: 0.1, gone: [6, 7, 8], camp: true, pet: { x: 1.6, z: -227, ry: 0.4 } });
    const z0 = -226; [['benicio', 0.6], ['quirino', -0.6], ['renata', -1.8], ['gilda', 1.8]].forEach(([n, x], i) => S(c, n, x, z0 - i % 2 * 0.6, 0.1, i === 0 ? 'cheer' : 'idle', 'happy', i < 2 ? { hold: 'light' } : {}));
    for (let i = 0; i < 70; i++) { const z = z0 + 1 + Math.floor(i / 7) * 1.2, x = -4 + (i % 7) * 1.3; c.mini(i, { p: [x, H(x, z), z], ry: PI, a: i % 4 ? 'walk' : 'idle', e: 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); }
    c.glow([0, 3, z0 - 2], 0xffc070, 20); pan(c, [-4, 2.6, z0 - 7], [-3.6, 2.4, z0 - 6.2], [0, 1.2, z0 + 3], null, 46); if (t > tN) cardAt(c, tN, '✅ 140 DE 140', { b: '#7ad88a', y: 90, size: 60 }); }
  else { SA(c, { tod: 'dawn', wet: 1, gone: [6, 7, 8], camp: true }); pan(c, [10, 0.8, -210], [8, 0.8, -206], [0, 8, -262], [0, 6, -262], 44, tM - 0.1, c.dur); stampAt(c, tM + 0.4, '☀️ EM CIMA E EMBAIXO', { top: 110, size: 84 }); }
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tM = at(c, 'Os montinhos agora'), tP = at(c, 'E toda casa'); hide(c, ['benicio']);
  SA(c, { tod: 'day', rebuilt: true, sign: true, stoneCones: true, pet: { x: -0.5, z: -21, ry: 0.5 } });
  cuts(c, [
    [0, (a, b) => { pan(c, [20, 6, 22], [18, 5, 19], [0, 1.4, 0], null, 46, a, b); cardAt(c, 0.5, '🪨 BASE DE PEDRA · 👒 TELHADO LARGO', { b: '#ffd21f', y: 90 }); }],
    [tM - 0.1, (a, b) => { S(c, 'benicio', 0.9, -20.6, -0.4, 'idle', 'happy'); pan(c, [3.4, 1.4, -17], [3.0, 1.3, -18], [0, 0.5, -30], null, 46, a, b); }],
    [tP - 0.1, (a, b) => { const [hx, hz, hr] = SAL_HOUSES[5]; const fx = hx + Math.sin(hr) * 6, fz = hz + Math.cos(hr) * 6; pan(c, [fx, 2.4, fz], [hx + Math.sin(hr) * 5, 2.5, hz + Math.cos(hr) * 5], [hx, 2.4, hz], null, 44, a, b); }],
  ]);
};
SHOTS.b29 = (c) => {
  const t = c.t; const tS = at(c, 'Sobreviveu porque'), tE = at(c, 'alguém se lembrou'); hide(c, ['renata', 'benicio', 'quirino']);
  SA(c, { tod: 'dusk', rebuilt: true, stoneCones: true, lamp: 1, wet: 0.7, pet: { x: CX(2) + 2.4, z: CZ(2) + 3.0, ry: 0.4 } });
  S(c, 'renata', CX(2) - 1.4, CZ(2) + 3.6, 0.2, 'idle', 'happy'); S(c, 'benicio', CX(2) - 0.1, CZ(2) + 3.8, 0, 'idle', 'happy'); S(c, 'quirino', CX(2) + 1.2, CZ(2) + 3.4, -0.2, 'idle', 'happy');
  if (t < tS) pan(c, [CX(2) + 6, 1.3, CZ(2) + 12], [CX(2) + 4, 1.4, CZ(2) + 9], [CX(2), 1, CZ(2) - 30], null, 46);
  else { pan(c, [CX(2) + 2.6, 1.6, CZ(2) + 8.4], [CX(2) + 2.2, 1.5, CZ(2) + 7.6], [CX(2), 1.0, CZ(2) + 3.0], null, 46, tS, c.dur); if (t > tE) title(c, '🔺 DEIXE MARCAS NO CAMINHO', tE, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['renata', 'benicio', 'quirino', 'gilda']);
  SA(c, { tod: 'pink', rebuilt: true, sign: true, stoneCones: true, wet: 1, racks: 0, pet: { x: 0.2, z: 3.4, ry: 0.2 } });
  S(c, 'renata', -2.2, 2.4, 0.1, 'wave'); S(c, 'benicio', -0.8, 2.7, 0.0, 'wave'); S(c, 'quirino', 1.2, 2.6, -0.1, 'idle'); S(c, 'gilda', 2.4, 2.3, -0.2, 'wave');
  c.cam([{ t: 0, p: [0, 2.0, 10.5], l: [0, 1.2, 2.4], f: 46 }, { t: c.dur, p: [0, 1.9, 9.6], l: [0, 1.2, 2.4], f: 46 }]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
