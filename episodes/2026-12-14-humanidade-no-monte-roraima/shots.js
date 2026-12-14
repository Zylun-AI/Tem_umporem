// LONGO: "E se a humanidade tivesse que recomeçar no topo do Monte Roraima?" — palito, 1920x1080.
// Cenário novo: 'tepui' (engine/envs25.js): Vila Neblina em volta da origem (casinhas TEP_HUTS, fogueira no centro), gruta/posto em (−2,−26),
// horta em (20,−4), poças TEP_POOLS, plantas carnívoras em TEP_HELI (5,13), borda sul TEP_EDGEZ(x) (~45 em x=0), labirinto a oeste,
// montinhos TEP_CAIRNS da vila até TEP_LOST (−50,5; 28,8) onde o Ravi se perde (~10 m da borda). Rampa TEP_RAMP(s). Também: farm (Grande Enxame).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { TEP_H, TEP_HUTS, TEP_GRUTA, TEP_HORTA, TEP_HELI, TEP_LOST, TEP_CAIRNS, TEP_POOLS, TEP_EDGEZ, TEP_RAMP } from '/engine/envs25.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  rebeca: { style: 'palito', ...P0, shirt: 0xd6402a, trim: 0xffd21f, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  valdo: { style: 'palito', ...P0, shirt: 0x3a7a4a, trim: 0xf0ead8, shorts: 0x4a3a2a, hair: 'old', cap: 0x6a4a2a },
  aline: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a6ad6, shorts: 0x2a3a5a, scale: 0.96 },
  ravi: { style: 'palito', ...P0, shirt: 0xffb020, trim: 0x2a6ad6, shorts: 0x2a4a8a, cap: 0x2a6ad6, scale: 0.64 },
  raviv: { style: 'palito', ...P0, shirt: 0xffb020, trim: 0x2a6ad6, shorts: 0x2a4a8a, cap: 0x2a6ad6, scale: 0.92 },
};
const H = TEP_H;
const G = (x, z, dy = 0) => [x, Math.max(-0.2, H(x, z)) + dy, z];
const LX = TEP_LOST[0], LZ = TEP_LOST[1];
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
const TE = (c, p = {}) => c.env('tepui', p);
const STORM = { tod: 'storm', mist: 0.8, rain: 0.8, sea: 0, lamp: 1 };
const S = (c, n, x, z, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p: G(x, z, o.dy || 0), ry, a, e2, ...o }]);
const whistle = (c, t0, n = 3, x = 1220, y = 300) => { for (let i = 0; i < n; i++) { const a = t0 + i * 0.55; if (c.t > a && c.t < a + 0.5) c.ui(`<div class="abs" style="left:${x + i * 70}px;top:${y - i * 40}px;font-size:${70 + i * 8}px;font-weight:900;color:#fff;text-shadow:0 0 18px #7ff0ff,0 4px 0 #000;transform:scale(${pop(c.t, a, 0.2) || 1})">PRIII! 📣</div>`); } };
const W = (p0, p1, t0, t1, a = 'walk', e2 = 'neutral', o = {}) => { const ry = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); return [{ t: t0, p: p0, ry, a, e2, ...o }, { t: t1, p: p1, ry, a, e2, ...o }]; };

// ---------- extras: enxame na fazenda, potinho, apito ----------
let EX = null;
function extras(c) {
  if (EX) return EX; const T = c.THREE; const g = c.ENV.farm.g; const NS = 2200; const sp = new Float32Array(NS * 3); const seeds = []; for (let i = 0; i < NS; i++) seeds.push([Math.random(), Math.random(), Math.random()]);
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const sw = new T.Points(sg, new T.PointsMaterial({ color: 0x120e0a, size: 3, sizeAttenuation: false })); sw.frustumCulled = false; g.add(sw);
  EX = { sw, sp, sg, seeds }; return EX;
}
const farmSwarm = (c, k, cx = 0, cz = -10) => { const E = extras(c); const t = c.t; const n = Math.floor(2200 * k); for (let i = 0; i < 2200; i++) { const s = E.seeds[i]; if (i >= n) { E.sp[i * 3 + 1] = -999; continue; } const a = s[0] * 6.28 + t * (0.8 + s[2]); const r = 1 + s[1] * 12;
  E.sp[i * 3] = cx + Math.cos(a) * r + Math.sin(t * 3 + i) * 0.4; E.sp[i * 3 + 1] = 0.5 + s[2] * 6 + Math.sin(t * 4 + i) * 0.3; E.sp[i * 3 + 2] = cz + Math.sin(a) * r * 0.7 + (1 - k) * -30; } E.sg.attributes.position.needsUpdate = true; E.sw.visible = k > 0.01; };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tR = at(c, 'Raios caindo'), tN = at(c, 'uma neblina'); hide(c, ['rebeca']); c.sfx('wind', 0, 0.5); c.sfx('crash', tR + 0.2, 0.7);
  const bolt = (t > tR + 0.2 && t < tR + 0.5) ? [-40, -20] : (t > tN + 1.2 && t < tN + 1.45) ? [-70, 10] : null;
  TE(c, { ...STORM, mist: t < tN ? 0.35 : 0.9, bolt });
  c.track('rebeca', [{ t: 0, p: G(-36, 24), ry: -0.6, a: 'idle', e2: 'scared' }, { t: tN + 0.6, p: G(-36, 24), ry: -0.6, a: 'point', e2: 'scared' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [-10, 40, 90], [-16, 30, 76], [-40, -10, 0], [-44, -6, 0], 46, a, b); bigAt(c, 0.4, '2.800 METROS', { y: 200, size: 120 }); flash(c, tR + 0.2); }],
    [tN - 0.1, (a, b) => { c.frame('rebeca', { yaw: 0.4, d: 2.6, h: 1.5, f: 44, t0: a, to: { d: 2.2 } }); stampAt(c, tN + 0.4, '🌫️ NEBLINA TOTAL', { top: 120, size: 90, color: '#cfe0ff' }); flash(c, tN + 1.2); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tP = at(c, 'o chão acaba'); hide(c, ['ravi']); c.sfx('wind', 0, 0.5);
  TE(c, { ...STORM, mist: t < tP ? 0.85 : 0.2 });
  c.track('ravi', [{ t: 0, p: G(LX, LZ), ry: PI * 0.75, a: 'crouch', e2: 'cry' }]);
  if (t < tP - 0.1) { c.frame('ravi', { yaw: 0.3, d: 2.4, h: 0.7, up: 0.3, f: 44, to: { d: 2.0 } }); title(c, '😢 PERDIDO', 0.5, { bg: '#2a3a5a' }); }
  else { const ez = TEP_EDGEZ(LX); pan(c, [LX + 70, -20, ez + 110], [LX + 60, -10, ez + 95], [LX, -70, ez], [LX, -60, ez], 50, tP - 0.1, c.dur); cardAt(c, tP + 0.3, '⚠️ PAREDÃO DE 400 METROS', { b: '#ff5a5a', y: 90 }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar cinco anos'); hide(c, []); c.sfx('whoosh', tV, 0.7);
  if (t < tV - 0.4) { TE(c, { ...STORM, mist: 0.4 }); pan(c, [30, 30, 120], [40, 60, 170], [0, -40, 0], [0, -60, -20]); }
  else { TE(c, { tod: 'day', sea: 0.15 }); pan(c, [300, 80, 420], [230, 40, 380], [0, -60, -110], null, 46, tV - 0.4, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 5 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tF = at(c, 'Fazendas'), tN = at(c, 'nada nas terras'); hide(c, ['rebeca']); c.sfx('buzz', 0.5, 0.6);
  c.env('farm', { cycle: 0.22, plant: 1, dead: clamp(prog(t, 1.5, tN)) }); farmSwarm(c, clamp(prog(t, 0.3, 3.5)), 0, 2);
  c.track('rebeca', [{ t: 0, p: [-1.5, 0, 9.0], ry: PI + 0.2, a: 'idle', e2: 'worried' }, { t: tF, p: [-1.5, 0, 9.0], ry: 0.3, a: 'panic', e2: 'scared' }]);
  if (t < tN) { c.cam([{ t: 0, p: [3, 2.6, 16], l: [0, 1.6, 2], f: 48 }, { t: tN, p: [2, 2.3, 13.5], l: [-1, 1.8, 4], f: 46 }]); title(c, '🦗 O GRANDE ENXAME', 0.4, { bg: '#5a4a1a' }); cardAt(c, tF + 0.2, '🌾 FAZENDAS · 🌳 FLORESTAS · 🏙️ CIDADES', { b: '#ff7a3a', y: 820, size: 44 }); }
  else { c.cam([{ t: tN - 0.05, p: [0, 14, 22], l: [0, 1, 0], f: 50 }, { t: c.dur, p: [0, 18, 26], l: [0, 1, 0], f: 50 }]); stampAt(c, tN + 0.2, 'NADA FICAVA DE PÉ', { top: 150, size: 90 }); }
  tint(c, 'rgba(90,60,20,.18)'); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tP = at(c, 'ponto fraco'), tA = at(c, 'alto, frio'), tN = at(c, 'extremo norte'); hide(c, []); c.sfx('wind', 0, 0.4);
  TE(c, { tod: 'day', swarm: 1, sea: 0.1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [0, -175, 520], [0, -165, 470], [0, -180, 300], [0, -150, 260], 50, a, b); cardAt(c, tP + 0.2, '❄️ NÃO AGUENTAVAM FRIO, VENTO E ALTURA', { b: '#7ff0ff', y: 90, size: 44 }); }],
    [tA - 0.2, (a, b) => { pan(c, [80, -150, 380], [60, -90, 330], [0, -40, 0], [0, -20, -20], 48, a, b); stampAt(c, tA + 0.1, '⛰️ ALTO · FRIO · ISOLADO', { top: 120, size: 84, color: '#7ff0ff' }); }],
    [tN - 0.1, (a, b) => { pan(c, [480, 120, 560], [420, 110, 500], [0, -60, -110], null, 46, a, b); cardAt(c, tN + 0.3, '📍 EXTREMO NORTE DO BRASIL', { b: '#ffd21f', y: 90 }); }],
  ]);
  fic(c);
};
SHOTS.b06 = (c) => {
  const t = c.t; const tM = at(c, 'como uma mesa'), tA = at(c, '2.810 metros'), tT = at(c, 'três países'); hide(c, []);
  TE(c, { tod: 'day', sea: 0.15 });
  cuts(c, [
    [0, (a, b) => { pan(c, [-440, -60, 560], [-380, -40, 520], [0, -90, -110], null, 48, a, b); title(c, '⛰️ MONTE RORAIMA', 0.3, { bg: '#2a6a3a' }); }],
    [tA - 0.2, (a, b) => { pan(c, [0, 60, 320], [0, 80, 280], [0, -40, -40], null, 46, a, b); bigAt(c, tA, '2.810 m', { y: 230, size: 150 }); }],
    [tT - 0.1, (a, b) => { pan(c, [60, 260, 120], [40, 300, 60], [0, 0, -110], null, 50, a, b); cardAt(c, tT + 0.2, '🇧🇷 BRASIL · 🇻🇪 VENEZUELA · 🇬🇾 GUIANA', { b: '#ffd21f', y: 90, size: 46 }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tP = at(c, 'paredões'), tR = at(c, 'Roroi-ma'); hide(c, []);
  TE(c, { tod: 'day', sea: 0, falls: 0.4 });
  cuts(c, [
    [0, (a, b) => { pan(c, [150, -70, 210], [130, -40, 180], [30, -70, 40], [20, -20, 40], 50, a, b); title(c, '🗿 TEPUI = MONTANHA-MESA', 0.3, { bg: '#5a4a3a', size: 64 }); bigAt(c, tP + 0.2, '400 A 1.000 m', { y: 280, size: 120 }); }],
    [tR - 0.2, (a, b) => { pan(c, [-200, 20, 300], [-160, 40, 260], [0, -40, -60], null, 46, a, b); cardAt(c, tR + 0.3, 'RORAIMA = <span style="color:#7ff0ff">GRANDE AZUL-ESVERDEADO</span>', { b: '#7ff0ff', y: 820, size: 46 }); }],
  ]);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tA = at(c, 'das mais antigas'), tB = at(c, 'dois bilhões'); hide(c, ['rebeca']);
  TE(c, { tod: 'day', sea: 0.5 });
  c.track('rebeca', [{ t: 0, p: G(-30, 22), ry: -1.2, a: 'walk', e2: 'happy' }, { t: 1.6, p: G(-33, 20.5), ry: -1.6, a: 'idle', e2: 'happy' }, { t: tA, p: G(-33, 20.5), ry: -1.9, a: 'point', e2: 'happy' }]);
  if (t < tA - 0.1) { c.frame('rebeca', { yaw: 0.5, d: 3.6, h: 1.4, f: 44, to: { d: 3.0 } }); title(c, '🪨 REBECA, GEÓLOGA', 0.4, { bg: '#d6402a' }); }
  else { c.frame('rebeca', { yaw: -0.7, d: 4.6, h: 1.1, up: 0.5, f: 46, t0: tA, to: { d: 4.0 } }); bigAt(c, tB - 0.3, '~2 BILHÕES DE ANOS', { y: 120, size: 100 }); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tP = at(c, 'um platô isolado'), tM = at(c, 'O Mundo Perdido'); hide(c, []);
  TE(c, { tod: 'day', mist: 0.25 + 0.2 * Math.sin(t * 0.5), sea: 0.8 });
  if (t < tP) { pan(c, [-60, 14, 60], [-70, 10, 40], [-60, 2, 0], null, 46); cardAt(c, 0.4, '✍️ ARTHUR CONAN DOYLE · 1912', { b: '#ffd21f', y: 90 }); }
  else { pan(c, [140, 60, 140], [100, 40, 100], [-40, -10, -20], null, 46, tP, c.dur);
    if (t > tM - 0.2) c.ui(`<div class="abs" style="left:960px;top:300px;transform:translate(-50%,0) rotate(-3deg) scale(${pop(t, tM - 0.2, 0.3) || 1});background:#6a2a1a;border:8px solid #d8b070;border-radius:14px;padding:40px 70px;color:#f8e0a0;font-weight:900;font-size:76px;text-align:center;font-family:Georgia,serif">📖 O MUNDO<br>PERDIDO</div>`); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const tS = at(c, 'A subida pela rampa'), tD = at(c, 'três a cinco dias'), tM = at(c, 'a montanha é quem manda'); hide(c, ['valdo']);
  TE(c, { tod: 'day', sea: 0.4, sacks: 0, soil: 0, cairns: 0 });
  const vs = clamp(0.8 + t * 0.008); const vp = TEP_RAMP(vs); const top = TEP_RAMP(1);
  c.track('valdo', W(G(-10, 21), G(-6, 14), 0, c.dur, 'walk', 'happy', { hold: 'bag' }));
  for (let i = 0; i < 24; i++) { const s = vs - 0.012 * (i + 1) - (i % 3) * 0.003; const q = TEP_RAMP(s); c.mini(i, { p: [q[0] + (i % 2) * 0.6, q[1] + 0.05, q[2] + 1 + (i % 3) * 0.6], ry: -PI / 2, a: 'walk', e: i % 4 ? 'tired' : 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); }
  if (t < tS) { c.frame('valdo', { yaw: 0.6, d: 3.6, h: 1.5, f: 44 }); title(c, '🥾 SEU VALDO, GUIA', 0.4, { bg: '#3a7a4a' }); }
  else if (t < tM - 0.1) { pan(c, [vp[0] + 30, vp[1] + 10, vp[2] + 110], [vp[0] + 20, vp[1] + 14, vp[2] + 90], [vp[0] - 10, vp[1] + 5, vp[2]], null, 46, tS, tM); bigAt(c, tD - 0.1, '3 A 5 DIAS', { y: 200 }); }
  else { c.frame('valdo', { yaw: -0.4, d: 2.8, h: 1.5, f: 44, t0: tM, to: { d: 2.5 } }); stampAt(c, tM + 0.2, '⛰️ A MONTANHA É QUEM MANDA', { top: 120, size: 74, color: '#7ad88a' }); }
};
SHOTS.b11 = (c) => {
  const t = c.t; const tR = at(c, 'E o Ravi'), tS = at(c, 'um sapinho'), tP = at(c, 'Pedrinha'); hide(c, ['aline', 'ravi']);
  const [gx, gz] = TEP_GRUTA; const tx = 4.2, tz = 15.3;
  TE(c, { tod: 'day', sea: 0.5, toad: t > tR ? { x: tx, z: tz, ry: -0.8, s: 3 } : null });
  c.track('aline', [{ t: 0, p: G(gx + 1.4, gz + 2.2), ry: 0.4, a: 'idle', e2: 'happy', hold: 'bandage' }]);
  c.track('ravi', [{ t: 0, p: G(tx + 0.7, tz - 0.55), ry: -0.9, a: 'kneel', e2: 'surprised' }, { t: tP, p: G(tx + 0.7, tz - 0.55), ry: -0.9, a: 'kneel', e2: 'happy' }]);
  if (t < tR) { c.frame('aline', { yaw: 0.2, d: 4.4, h: 1.5, up: 0.3, f: 46, to: { d: 3.8 } }); title(c, '🩺 DOUTORA ALINE', 0.4, { bg: '#2a6ad6' }); }
  else if (t < tS) { c.frame('ravi', { yaw: -0.3, d: 2.6, h: 0.8, up: 0.2, f: 44, t0: tR, to: { d: 2.2 } }); title(c, '👦 RAVI, 10 ANOS', tR + 0.2, { bg: '#e08a1a' }); }
  else { { const gy = H(tx, tz); c.cam([{ t: tS - 0.05, p: [tx - 0.75, gy + 0.55, tz + 0.75], l: [tx, gy + 0.1, tz], f: 40 }, { t: c.dur, p: [tx - 0.6, gy + 0.45, tz + 0.6], l: [tx, gy + 0.1, tz], f: 40 }]); } if (t > tP) title(c, '🐸 PEDRINHA', tP, { bg: '#2a2a2a' }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tC = at(c, 'Casinhas de pedra'), tF = at(c, 'nunca podia apagar'); hide(c, ['rebeca', 'valdo', 'ravi']);
  TE(c, { tod: 'dusk', sea: 0.7, lamp: 1, fire: 1 });
  S(c, 'rebeca', -2.2, 2.0, 2.4, 'idle', 'happy'); S(c, 'valdo', 2.2, 1.6, -2.4, 'talk', 'happy'); S(c, 'ravi', 0.4, 2.6, PI, 'idle', 'happy');
  for (let i = 0; i < 8; i++) { const a = -1.2 - i * 0.55; c.mini(i, { p: G(Math.cos(a) * 3.2, Math.sin(a) * 3.2), ry: Math.atan2(-Math.cos(a), -Math.sin(a)), a: i % 3 ? 'idle' : 'talk', e: 'happy', s: i % 4 === 0 ? 0.62 : 0.95 }); }
  if (t < tC) { pan(c, [40, 26, 60], [32, 20, 48], [0, 0, 0], null, 46); title(c, '🏘️ VILA NEBLINA', 0.4, { bg: '#5a4a8a' }); }
  else if (t < tF - 0.2) pan(c, [-3.6, 2.6, 3.6], [-4.2, 2.4, 4.4], [-10, 1.2, 7], [-10, 1.2, 7], 46, tC, tF);
  else { pan(c, [3.4, 2.0, 5.2], [3.0, 1.9, 4.6], [0, 0.7, 0], null, 46, tF - 0.2, c.dur); stampAt(c, tF + 0.1, '🔥 NUNCA PODIA APAGAR', { top: 120, size: 80, color: '#ffb040' }); }
};

// ================= VANTAGENS =================
SHOTS.b13 = (c) => {
  const t = c.t; const tC = at(c, 'Chove mais'), tP = at(c, 'piscinas naturais'); hide(c, ['ravi', 'aline']); c.sfx('water', 0, 0.3);
  const [px, pz] = TEP_POOLS[0];
  TE(c, { tod: t < tC || t > tP ? 'day' : 'gray', rain: t > tC && t < tP ? 0.8 : 0, rainAt: [px, pz], mist: t > tC && t < tP ? 0.3 : 0, sea: 0.5 });
  c.track('aline', [{ t: 0, p: G(px - 3.6, pz - 1), ry: 1.2, a: 'carry', e2: 'happy', hold: 'bottle' }]);
  c.track('ravi', [{ t: 0, p: G(px + 2.6, pz + 2.4), ry: -2.4, a: 'cheer', e2: 'happy' }]);
  if (t < tC) { pan(c, [px + 8, 3.2, pz + 10], [px + 6, 2.8, pz + 8], [px, 0, pz], null, 46); title(c, '💧 ÁGUA NUNCA FALTAVA', 0.4, { bg: '#2a6ad6' }); }
  else if (t < tP) { pan(c, [px - 12, 5, pz + 14], [px - 10, 4.5, pz + 12], [px, 1, pz], null, 46, tC, tP); bigAt(c, tC + 0.3, '+1.500 mm POR ANO', { y: 200, size: 100, color: '#7ff0ff', glow: 'rgba(120,240,255,.6)' }); }
  else { pan(c, [px + 3, 1.6, pz - 5], [px + 2, 1.4, pz - 4], [px, -0.2, pz], null, 46, tP, c.dur); cardAt(c, tP + 0.3, '🛁 PISCINAS NATURAIS', { b: '#7ff0ff', y: 90 }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tJ = at(c, 'em forma de jarro'), tG = at(c, 'guarda-costas'); hide(c, ['ravi']);
  const [hx, hz] = TEP_HELI; TE(c, { tod: 'day', sea: 0.5 });
  c.track('ravi', [{ t: 0, p: G(hx + 1.6, hz + 1.6), ry: -2.4, a: 'kneel', e2: 'surprised' }, { t: tG, p: G(hx + 1.6, hz + 1.6), ry: -2.4, a: 'point', e2: 'happy' }]);
  if (t < tJ) { pan(c, [hx + 10, 4, hz + 12], [hx + 8, 3, hz + 9], [hx, 0, hz], null, 46); cardAt(c, 0.4, '🌍 SÓ EXISTEM LÁ EM CIMA', { b: '#7ad88a', y: 90 }); }
  else if (t < tG) { pan(c, [hx - 2.6, 1.5, hz + 2.6], [hx - 2.2, 1.3, hz + 2.2], [hx + 0.3, 0.5, hz], null, 44, tJ, tG); title(c, '🪴 PLANTA CARNÍVORA', tJ + 0.2, { bg: '#3a8a3a' }); }
  else { c.frame('ravi', { yaw: 1.7, d: 2.8, h: 0.8, up: 0.4, f: 44, t0: tG, to: { d: 2.4 } }); stampAt(c, tG + 0.2, '🛡️ GUARDA-COSTAS', { top: 120, size: 84, color: '#7ad88a' }); }
};
SHOTS.b15 = (c) => {
  const t = c.t; const tN = at(c, 'não sabem pular'), tB = at(c, 'viram uma bolinha'), tR = at(c, 'rolam pedra abaixo'); hide(c, []);
  const x0 = 6, z0 = 16; const roll = prog(t, tR, tR + 1.6); const ball = clamp(prog(t, tB, tB + 0.4));
  const toad = { x: x0 + (t < tB ? t * 0.03 : tB * 0.03) + roll * 0.9, z: z0, y: Math.max(-0.1, H(x0, z0)) + 0.6 * (1 - roll) * (t > tB ? 1 : 1), ry: PI / 2, s: 3, ball, roll: roll > 0 ? roll * 14 : 0 };
  toad.y = H(x0, z0) + 0.6 - 0.6 * ease.i(roll);
  TE(c, { tod: 'day', sea: 0.5, toad });
  if (!EX15) { EX15 = true; }
  rock(c, [x0 + 0.2, H(x0, z0), z0]);
  if (t < tN) { const gy = H(x0, z0); c.cam([{ t: 0, p: [x0 + 0.15, gy + 0.95, z0 + 0.95], l: [x0, gy + 0.68, z0], f: 40 }, { t: tN, p: [x0 + 0.2, gy + 0.9, z0 + 0.8], l: [x0 + 0.05, gy + 0.68, z0], f: 40 }]); title(c, '🐸 SAPINHO DOS TEPUIS', 0.4, { bg: '#2a2a2a' }); }
  else if (t < tB) { const gy = H(x0, z0); c.cam([{ t: tN, p: [x0 - 0.7, gy + 0.95, z0 + 0.6], l: [x0 + 0.1, gy + 0.68, z0], f: 42 }, { t: tB, p: [x0 - 0.6, gy + 0.9, z0 + 0.5], l: [x0 + 0.1, gy + 0.68, z0], f: 42 }]); cardAt(c, tN + 0.3, '❌ NÃO PULA · ❌ NÃO NADA', { b: '#ff5a5a', y: 90 }); }
  else { const gy = H(x0, z0); c.cam([{ t: tB, p: [x0 + 0.5, gy + 0.85, z0 + 1.1], l: [x0 + 0.3, gy + 0.5, z0], f: 44 }, { t: c.dur, p: [x0 + 0.7, gy + 0.7, z0 + 1.1], l: [x0 + 0.8, gy + 0.25, z0], f: 44 }]); stampAt(c, tB + 0.2, '⚫ VIRA BOLINHA E ROLA', { top: 120, size: 80, color: '#ffd21f' }); }
};
let EX15 = false, ROCK = null;
function rock(c, p) { if (!ROCK) { const T = c.THREE; const g = new T.Group(); const m = new T.Mesh(new T.BoxGeometry(1.2, 0.6, 0.8), new T.MeshLambertMaterial({ color: 0x3a3634 })); m.position.y = 0.3; g.add(m); c.ENV.tepui.g.add(g); ROCK = g; } ROCK.visible = true; ROCK.position.set(p[0] - 0.2, p[1], p[2]); }
const noRock = () => { if (ROCK) ROCK.visible = false; };

// ================= O PREÇO =================
SHOTS.b16 = (c) => {
  const t = c.t; noRock(); const tN = at(c, 'Não tem terra'), tC = at(c, 'Cada saco'); hide(c, ['valdo', 'rebeca']);
  const [hx, hz] = TEP_HORTA; TE(c, { tod: 'gray', sea: 0.6, soil: t < tC ? 0 : 0.34, plant: 0, sacks: 0.4 });
  c.track('rebeca', [{ t: 0, p: G(hx - 1, hz + 3.6), ry: PI, a: 'crouch', e2: 'worried' }]);
  c.track('valdo', W(G(hx - 8, hz + 9), G(hx - 4, hz + 4), tC, c.dur, 'carry', 'tired', { hold: 'bag' }));
  if (t < tN - 0.1) { pan(c, [hx + 8, 6, hz + 10], [hx + 6, 5, hz + 8], [hx, 0, hz], null, 46); title(c, '⚠️ MAS TEM UM PORÉM', 0.3, { bg: '#d62828' }); }
  else if (t < tC) { c.frame('rebeca', { yaw: 0.4, d: 3.2, h: 0.9, up: 0.4, f: 44, t0: tN, to: { d: 2.8 } }); stampAt(c, tN + 0.1, '🪨 SEM TERRA PRA PLANTAR', { top: 120, size: 80 }); }
  else { c.frame('valdo', { yaw: 0.7, d: 3.4, h: 1.4, f: 44, t0: tC, to: { d: 3.0 } }); cardAt(c, tC + 0.3, '🎒 TERRA CARREGADA NAS COSTAS', { b: '#ffd21f', y: 90 }); }
};
SHOTS.b17 = (c) => {
  const t = c.t; noRock(); const tU = at(c, 'A umidade'), tN = at(c, 'no meio da vila'), tQ = at(c, 'Quem veio do calor'); hide(c, ['aline', 'ravi']);
  TE(c, { tod: 'gray', mist: t > tN ? 0.55 : 0.2, sea: 0.7, lamp: 0.5 });
  c.track('aline', [{ t: 0, p: G(-3, 3), ry: 0.6, a: 'tired', e2: 'sad' }, { t: tQ, p: G(-3, 3), ry: 0.6, a: 'hug', e2: 'tired' }]);
  c.track('ravi', [{ t: 0, p: G(-1.8, 3.6), ry: -0.4, a: 'hug', e2: 'tired' }]);
  if (t < tN - 0.1) { c.frame([-2.4, 0, 3.3], { yaw: 0.3, d: 4.4, h: 1.2, f: 46, to: { d: 3.8 } }); bigAt(c, tU + 0.2, '💧 UMIDADE > 75%', { y: 200, color: '#7ff0ff', glow: 'rgba(120,240,255,.6)' }); }
  else { pan(c, [24, 6, 26], [18, 5, 20], [0, 1, 0], null, 46, tN - 0.1, c.dur); stampAt(c, tN + 0.1, '☁️ NUVEM DENTRO DA VILA', { top: 120, size: 80, color: '#cfe0ff' }); if (t > tQ) cardAt(c, tQ + 0.2, '🥶 FRIO MOLHADO', { b: '#7ff0ff', y: 820 }); }
};
SHOTS.b18 = (c) => {
  const t = c.t; noRock(); const t1 = at(c, 'Nunca sair sem apito'), t2 = at(c, 'Seguir os montinhos'), t3 = at(c, 'se se perder'); hide(c, ['valdo', 'ravi']);
  const [cx, cz] = TEP_CAIRNS[1];
  TE(c, { tod: 'gray', mist: 0.6, sea: 0.7 });
  c.track('valdo', [{ t: 0, p: G(cx + 1.2, cz - 1.0), ry: -2.2, a: 'talk', e2: 'neutral' }, { t: t2, p: G(cx + 1.2, cz - 1.0), ry: -2.2, a: 'point', e2: 'neutral' }, { t: t3, p: G(cx + 1.2, cz - 1.0), ry: -2.2, a: 'talk', e2: 'neutral' }]);
  c.track('ravi', [{ t: 0, p: G(cx + 0.2, cz - 2.4), ry: 0.6, a: 'idle', e2: 'neutral' }]);
  for (let i = 0; i < 3; i++) c.mini(i, { p: G(cx - 0.8 - i * 0.9, cz - 2.6 + i * 0.3), ry: 0.4, a: 'idle', e: 'neutral', s: 0.62 });
  if (t < t1) { pan(c, [cx + 4, 3.4, cz - 7], [cx + 3, 3, cz - 6], [cx, 0.8, cz], null, 46); title(c, '🌫️ O LABIRINTO', 0.4, { bg: '#5a5a6a' }); }
  else c.frame([cx + 0.5, 0, cz - 1.5], { yaw: PI - 0.4, d: 5.4, h: 1.1, up: 0.6, f: 46, t0: t1, to: { d: 4.8 } });
  const rows = [[t1, '1️⃣ NUNCA SAIR SEM APITO'], [t2, '2️⃣ SEGUIR OS MONTINHOS'], [t3, '3️⃣ SE PERDEU: FICA PARADO E APITA']];
  let h = ''; for (const [a, tx] of rows) if (t > a) { const k = pop(t, a, 0.3) || 1; h += `<div style="transform:scale(${k});transform-origin:left;margin:10px 0;background:rgba(10,14,28,.88);border:5px solid #ffd21f;border-radius:20px;padding:12px 30px;color:#fff;font-weight:900;font-size:44px;white-space:nowrap">${tx}</div>`; }
  if (h) c.ui(`<div class="abs" style="left:60px;top:90px">${h}</div>`);
};

// ================= O LABIRINTO =================
SHOTS.b19 = (c) => {
  const t = c.t; noRock(); const tC = at(c, 'cento e vinte'), tR = at(c, 'o céu ficou roxo'); hide(c, []); c.sfx('wind', tR, 0.4);
  TE(c, { tod: t < tR ? 'day' : 'purple', more: 1, soil: 1, plant: 1, sea: t < tR ? 0.7 : 0.3, mist: t < tR ? 0 : 0.15, bolt: t > tR + 1.6 && t < tR + 1.85 ? [-120, -80] : null });
  for (let i = 0; i < 18; i++) { const a = i * 0.9, r = 4 + (i % 4) * 2; c.mini(i, { p: G(Math.cos(a) * r, Math.sin(a) * r + 1), ry: a, a: i % 3 ? 'walk' : 'idle', e: 'happy', s: i % 4 === 0 ? 0.62 : 0.95 }); }
  if (t < tR - 0.1) { pan(c, [50, 30, 60], [40, 24, 50], [0, 0, 0], null, 46); bigAt(c, tC, '👨‍👩‍👧‍👦 120 PESSOAS', { y: 200 }); }
  else { pan(c, [30, 6, 50], [26, 8, 44], [-60, 30, -120], null, 50, tR - 0.1, c.dur); stampAt(c, tR + 0.2, '🌩️ A ESTAÇÃO CHUVOSA', { top: 120, size: 84, color: '#d8b0ff' }); flash(c, tR + 1.6); c.sfx('crash', tR + 1.6, 0.5); }
};
SHOTS.b20 = (c) => {
  const t = c.t; noRock(); const tE = at(c, 'tinha escapado'), tF = at(c, 'foi atrás dele'), tO = at(c, 'olhou pra trás'), tV = at(c, 'a vila tinha sumido'); hide(c, ['ravi']); c.sfx('wind', 0, 0.4);
  const [c3x, c3z] = TEP_CAIRNS[4], [c5x, c5z] = TEP_CAIRNS[6];
  const tk = clamp(prog(t, tF, tO)); const rx = lerp(c3x, LX + 1.2, tk), rz = lerp(c3z + 1.5, LZ + 0.4, tk);
  const ox = lerp(c3x - 1.2, LX - 0.4, clamp(prog(t, tF - 0.3, tO - 0.3)));
  TE(c, { tod: 'purple', mist: lerp(0.3, 0.88, prog(t, tF, tV)), sea: 0.2, toad: { x: ox, z: lerp(c3z + 1.2, LZ + 0.3, clamp(prog(t, tF - 0.3, tO - 0.3))), ry: -1.4, s: 3 } });
  c.track('ravi', [{ t: 0, p: G(c3x, c3z + 1.5), ry: -1.4, a: 'lookdown', e2: 'worried', hold: 'cup' }, { t: tF, p: G(c3x, c3z + 1.5), ry: -1.4, a: 'walk', e2: 'worried' }, { t: tF + 0.01, p: G(c3x, c3z + 1.5), ry: -1.4, a: 'walk', e2: 'worried' },
    { t: tO, p: G(LX + 1.2, LZ + 0.4), ry: -1.4, a: 'walk', e2: 'worried' }, { t: tO + 0.3, p: G(LX + 1.2, LZ + 0.4), ry: 1.6, a: 'lookaround', e2: 'scared' }]);
  if (t < tF) { c.frame('ravi', { yaw: -0.6, d: 2.6, h: 0.8, up: 0.3, f: 44 }); cardAt(c, tE + 0.2, '🐸 O PEDRINHA FUGIU!', { b: '#ffd21f', y: 90 }); }
  else if (t < tO) { c.frame('ravi', { yaw: -2.6, d: 3.4, h: 0.9, up: 0.4, f: 46 }); }
  else { c.frame('ravi', { yaw: 0.2, d: 2.4, h: 0.8, up: 0.2, f: 42, t0: tO, to: { d: 1.9 } }); stampAt(c, tV, '🌫️ A VILA SUMIU', { top: 120, size: 90, color: '#cfe0ff' }); }
  vig(c, '20,0,40', 0.6);
};
SHOTS.b21 = (c) => {
  const t = c.t; noRock(); const tD = at(c, 'deu falta'), tR = at(c, 'começaram os raios'), tQ = at(c, 'quem fica de pé'); hide(c, ['aline', 'rebeca', 'valdo']); c.sfx('water', 0, 0.4);
  const bolt = (t > tR + 0.1 && t < tR + 0.4) ? [-25, -15] : (t > tQ + 0.4 && t < tQ + 0.6) ? [30, -30] : null;
  TE(c, { ...STORM, mist: 0.55, bolt, rainAt: [0, 4] });
  c.track('aline', [{ t: 0, p: G(-4, 10), ry: 0.4, a: 'lookaround', e2: 'worried' }, { t: tD, p: G(-4, 10), ry: 0.4, a: 'shout', e2: 'scared' }]);
  c.track('rebeca', [{ t: 0, p: G(-1.6, 6.5), ry: 2.6, a: 'run', e2: 'scared' }]); c.track('valdo', [{ t: 0, p: G(0.2, 8.0), ry: 2.2, a: 'idle', e2: 'worried' }]);
  if (t < tR) { c.frame('aline', { yaw: 0.3, d: 3.6, h: 1.4, f: 44, to: { d: 3.0 } }); stampAt(c, tD + 0.3, '😱 CADÊ O RAVI?', { top: 120, size: 84, color: '#ff6a6a' }); }
  else { pan(c, [30, 12, 40], [26, 10, 34], [-10, 2, -10], null, 48, tR, c.dur); cardAt(c, tQ + 0.2, '⚡ QUEM FICA DE PÉ = O PONTO MAIS ALTO', { b: '#ff5a5a', y: 90, size: 46 }); }
  flash(c, tR + 0.1); flash(c, tQ + 0.4); c.sfx('crash', tR + 0.1, 0.7); c.sfx('crash', tQ + 0.4, 0.5); vig(c, '0,0,20', 0.8);
};
SHOTS.b22 = (c) => {
  const t = c.t; noRock(); const tN = at(c, 'não dava pra ver'); hide(c, ['rebeca', 'valdo']); c.sfx('water', 0, 0.35);
  const A0 = TEP_CAIRNS[2], A1 = TEP_CAIRNS[4]; const u = clamp(t / c.dur);
  const vx = lerp(A0[0], A1[0], u), vz = lerp(A0[1], A1[1], u); const rx = vx + 2.0, rz = vz - 0.6;
  TE(c, { ...STORM, mist: t < tN ? 0.6 : 0.92, rainAt: [vx, vz], rope: [[vx + 0.1, 1.0, vz], [rx - 0.1, 1.0, rz]] });
  const ry = Math.atan2(A1[0] - A0[0], A1[1] - A0[1]);
  c.track('valdo', [{ t: 0, p: G(vx, vz), ry, a: 'walk', e2: 'worried', hold: 'light' }]); c.track('rebeca', [{ t: 0, p: G(rx, rz), ry, a: 'walk', e2: 'scared' }]);
  if (t < tN - 0.1) { c.frame([vx + 1, 0, vz - 0.3], { yaw: -2.0 - ry, d: 6, h: 1.3, up: 0.8, f: 46 }); cardAt(c, 0.5, '🪢 AMARRADOS UM NO OUTRO', { b: '#ffd21f', y: 90 }); }
  else { c.frame('rebeca', { yaw: 0.3, d: 3.0, h: 1.4, f: 44, t0: tN, to: { d: 2.6 } }); bigAt(c, tN + 0.1, '👁️ MENOS DE 3 METROS', { y: 200, color: '#cfe0ff', glow: 'rgba(200,220,255,.6)', size: 100 }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b23 = (c) => {
  const t = c.t; noRock(); const tF = at(c, 'Fechou os olhos'), tO = at(c, 'Procura com o ouvido'); hide(c, ['rebeca', 'valdo']); c.sfx('water', 0, 0.35);
  const [vx, vz] = TEP_CAIRNS[4]; const rx = vx + 2.0, rz = vz - 0.6;
  TE(c, { ...STORM, mist: 0.9, rainAt: [vx, vz], rope: [[vx + 0.1, 1.0, vz], [rx - 0.1, 1.0, rz]] });
  c.track('valdo', [{ t: 0, p: G(vx, vz), ry: -1.6, a: 'idle', e2: 'worried', hold: 'light' }, { t: tF, p: G(vx, vz), ry: -1.6, a: 'think', e2: 'tired' }]);
  c.track('rebeca', [{ t: 0, p: G(rx, rz), ry: -1.4, a: 'idle', e2: 'worried' }]);
  if (t < tO - 0.2) c.frame('valdo', { yaw: 0.2, d: 2.2, h: 1.6, f: 42, to: { d: 1.8 } });
  else { c.frame('valdo', { yaw: -0.5, d: 3.4, h: 1.5, f: 44, t0: tO, to: { d: 3.0 } }); stampAt(c, tO, '👂 PROCURA COM O OUVIDO', { top: 120, size: 84, color: '#7ff0ff' }); }
  vig(c, '0,0,20', 0.9);
};

// ================= O APITO =================
SHOTS.b24 = (c) => {
  const t = c.t; noRock(); const tL = at(c, 'lembrou da regra'), tS = at(c, 'Sentou agachado'), tA = at(c, 'apitou'); hide(c, ['ravi']); c.sfx('water', 0, 0.35);
  TE(c, { ...STORM, mist: 0.85, rainAt: [LX, LZ] });
  c.track('ravi', [{ t: 0, p: G(LX, LZ), ry: 2.2, a: 'lookaround', e2: 'scared' }, { t: tL, p: G(LX, LZ), ry: 2.2, a: 'think', e2: 'worried' }, { t: tS, p: G(LX, LZ), ry: 2.2, a: 'crouch', e2: 'worried' }, { t: tA, p: G(LX, LZ), ry: 2.2, a: 'crouch', e2: 'neutral' }]);
  if (t < tA - 0.1) c.frame('ravi', { yaw: 0.3, d: 2.4, h: 0.8, up: 0.25, f: 44, to: { d: 2.0 } });
  else c.frame('ravi', { yaw: -0.4, d: 2.0, h: 0.6, up: 0.25, f: 42 });
  if (t > tL && t < tA) cardAt(c, tL + 0.2, '3️⃣ FICA PARADO E APITA', { b: '#ffd21f', y: 90 });
  whistle(c, tA + 0.1, 3); whistle(c, tA + 2.2, 3, 1260, 330); [0.1, 0.65, 1.2, 2.2, 2.75, 3.3].forEach(d => c.sfx('ding', tA + d, 0.35));
  vig(c, '0,0,20', 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; noRock(); const tA = at(c, 'acharam o Ravi'), tP = at(c, 'e era o paredão'); hide(c, ['ravi', 'rebeca', 'valdo']); c.sfx('water', 0, 0.35);
  const [c5x, c5z] = TEP_CAIRNS[5]; const u = clamp(prog(t, 0, tA));
  const vx = lerp(c5x, LX + 1.6, u), vz = lerp(c5z - 0.4, LZ - 0.6, u);
  TE(c, { ...STORM, mist: t < tP ? 0.8 : 0.2, rainAt: [LX, LZ], rope: [[vx + 0.1, 1.0, vz], [vx + 1.6, 1.0, vz - 0.8]] });
  const ry = -1.3;
  c.track('valdo', [{ t: 0, p: G(vx, vz), ry, a: t < tA ? 'walk' : 'kneel', e2: t < tA ? 'worried' : 'happy', hold: 'light' }]);
  c.track('rebeca', [{ t: 0, p: G(vx + 1.6, vz - 0.8), ry, a: t < tA ? 'walk' : 'idle', e2: t < tA ? 'worried' : 'cry' }]);
  c.track('ravi', [{ t: 0, p: G(LX, LZ), ry: 2.2, a: 'crouch', e2: 'neutral' }, { t: tA + 0.3, p: G(LX, LZ), ry: 1.8, a: 'hug', e2: 'cry' }]);
  if (t < tA) { c.frame('valdo', { yaw: 0.5, d: 3.6, h: 1.4, f: 44 }); whistle(c, 0.3, 2); }
  else if (t < tP - 0.2) { c.frame([LX + 0.8, 0, LZ - 0.3], { yaw: -1.8, d: 4.0, h: 1.0, up: 0.5, f: 46, t0: tA, to: { d: 3.4 } }); }
  else { const ez = TEP_EDGEZ(LX); pan(c, [LX - 3, 3.2, ez + 6], [LX - 2.5, 2.4, ez + 4], [LX + 0.5, 0.6, LZ], null, 48, tP - 0.2, c.dur); stampAt(c, tP, '⚠️ 10 PASSOS DO PAREDÃO', { top: 120, size: 80 }); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b26 = (c) => {
  const t = c.t; noRock(); const tR = at(c, 'Um raio caiu'), tA = at(c, 'se agacharam'), tV = at(c, 'voltaram pela corda'), tF = at(c, 'até a fogueira'); hide(c, ['ravi', 'rebeca', 'valdo']); c.sfx('crash', tR + 0.1, 0.8);
  const back = t > tV; const u = clamp(prog(t, tV, c.dur + 2));
  const path = TEP_CAIRNS.slice().reverse(); const fi = u * (path.length - 1); const i0 = Math.floor(fi), i1 = Math.min(path.length - 1, i0 + 1); const f = fi - i0;
  const bx = back ? lerp(path[i0][0], path[i1][0], f) + 0.8 : LX + 1.2, bz = back ? lerp(path[i0][1], path[i1][1], f) + 0.8 : LZ - 0.3;
  TE(c, { ...STORM, mist: back ? 0.55 : 0.6, rainAt: [bx, bz], bolt: t > tR + 0.1 && t < tR + 0.4 ? [LX - 14, LZ - 10] : null, rope: back ? [[bx - 1.3, 1.0, bz - 0.2], [bx, 0.8, bz], [bx + 1.2, 1.0, bz + 0.2]] : null });
  if (!back) {
    c.track('valdo', [{ t: 0, p: G(LX + 1.2, LZ - 0.4), ry: -1.6, a: 'kneel', e2: 'happy' }, { t: tA, p: G(LX + 0.9, LZ - 0.4), ry: -1.6, a: 'crouch', e2: 'scared' }]);
    c.track('rebeca', [{ t: 0, p: G(LX + 0.4, LZ - 1.2), ry: -0.4, a: 'idle', e2: 'cry' }, { t: tA, p: G(LX + 0.2, LZ - 1.0), ry: -0.4, a: 'crouch', e2: 'scared' }]);
    c.track('ravi', [{ t: 0, p: G(LX, LZ), ry: 1.8, a: 'hug', e2: 'cry' }, { t: tA, p: G(LX, LZ), ry: 1.8, a: 'crouch', e2: 'scared' }]);
    if (t < tA) { pan(c, [LX + 6, 3.2, LZ + 5], [LX + 5, 3, LZ + 4.5], [LX - 2, 1.5, LZ - 2], null, 48, 0, tA); flash(c, tR + 0.1); }
    else { c.frame([LX + 0.6, 0, LZ - 0.6], { yaw: 1.2, d: 4.0, h: 0.7, up: 0.8, f: 46, t0: tA, to: { d: 3.4 } }); cardAt(c, tA + 0.3, '⚡ AGACHADOS, LONGE DAS POÇAS', { b: '#ffd21f', y: 90 }); }
  } else {
    const ang = Math.atan2(path[i1][0] - path[i0][0], path[i1][1] - path[i0][1]) || 1.4;
    c.track('valdo', [{ t: 0, p: G(bx + 1.2 * Math.sin(ang), bz + 1.2 * Math.cos(ang)), ry: ang, a: 'walk', e2: 'neutral', hold: 'light' }]);
    c.track('ravi', [{ t: 0, p: G(bx, bz), ry: ang, a: 'walk', e2: 'tired' }]);
    c.track('rebeca', [{ t: 0, p: G(bx - 1.2 * Math.sin(ang), bz - 1.2 * Math.cos(ang)), ry: ang, a: 'walk', e2: 'tired' }]);
    if (t < tF) c.frame('ravi', { yaw: 0.8, d: 6, h: 1.0, up: 1.0, f: 46 });
    else { pan(c, [4, 3.4, 9], [3, 3.0, 8], [-6, 1, 3], null, 46, tF, c.dur); stampAt(c, tF + 0.1, '🔥 DE VOLTA À FOGUEIRA', { top: 120, size: 80, color: '#ffb040' }); }
  }
  vig(c, '0,0,20', 0.6);
};
SHOTS.b27 = (c) => {
  const t = c.t; noRock(); const tN = at(c, 'mar de nuvens'), tE = at(c, 'quem estava esperando'), tP = at(c, 'O Pedrinha'); hide(c, ['ravi']);
  const [hx, hz, hry] = TEP_HUTS[0]; const dx = hx + Math.sin(hry) * 2.6, dz = hz + Math.cos(hry) * 2.6;
  TE(c, { tod: 'dawn', sea: 1, mist: 0, lamp: 0, toad: { x: dx + Math.sin(hry) * 0.9, z: dz + Math.cos(hry) * 0.9, ry: hry + PI, s: 3 } });
  c.track('ravi', [{ t: 0, p: G(dx, dz), ry: hry, a: 'idle', e2: 'tired' }, { t: tE, p: G(dx, dz), ry: hry, a: 'lookdown', e2: 'surprised' }, { t: tP + 0.3, p: G(dx, dz), ry: hry, a: 'cheer', e2: 'happy' }]);
  if (t < tE - 0.2) { pan(c, [-10, 12, 28], [-8, 11, 32], [10, -50, 300], [14, -45, 300], 50, 0, tE); title(c, '🌅 UM MAR DE NUVENS', tN, { bg: '#e08a5a' }); }
  else if (t < tP) { const tx = dx + Math.sin(hry) * 0.9, tz = dz + Math.cos(hry) * 0.9; c.cam([{ t: tE - 0.2, p: [tx + Math.sin(hry) * 0.7 - 0.2, 0.35, tz + Math.cos(hry) * 0.7], l: [tx, 0.08 + H(tx, tz), tz], f: 42 }, { t: tP, p: [tx + Math.sin(hry) * 0.55 - 0.15, 0.3, tz + Math.cos(hry) * 0.55], l: [tx, 0.08 + H(tx, tz), tz], f: 42 }]); }
  else { c.frame('ravi', { yaw: 0.3, d: 2.8, h: 0.8, up: 0.3, f: 44, t0: tP, to: { d: 2.4 } }); stampAt(c, tP + 0.1, '🐸 O PEDRINHA!', { top: 120, size: 96, color: '#7ad88a' }); }
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; noRock(); const tH = at(c, 'a horta cresce'), tR = at(c, 'é o Ravi'); hide(c, ['raviv']);
  TE(c, { tod: 'day', more: 1, allCairns: true, soil: 1, plant: 1, sacks: 1, sea: 0.8 });
  const [cx, cz] = TEP_CAIRNS[0];
  c.track('raviv', [{ t: 0, p: G(cx + 1.2, cz - 1.2), ry: -2.4, a: 'talk', e2: 'happy' }, { t: tR, p: G(cx + 1.2, cz - 1.2), ry: -2.4, a: 'point', e2: 'happy' }]);
  for (let i = 0; i < 4; i++) c.mini(i, { p: G(cx - 0.2 - i * 0.9, cz - 3 + i * 0.4), ry: 0.6, a: 'idle', e: 'happy', s: 0.62 });
  if (t < tH) { pan(c, [90, 50, 70], [70, 40, 50], [-20, 0, -20], null, 46); title(c, '⏩ ANOS DEPOIS', 0.3, { bg: '#3a7a4a' }); }
  else if (t < tR - 0.1) { const [hx, hz] = TEP_HORTA; pan(c, [hx + 6, 3, hz + 7], [hx + 5, 2.6, hz + 6], [hx, 0.4, hz], null, 46, tH, tR); }
  else { c.frame([cx - 0.2, 0, cz - 2], { yaw: PI - 0.5, d: 5.4, h: 1.1, up: 0.6, f: 46, t0: tR, to: { d: 4.8 } }); title(c, '🧒➡️👦 O NOVO GUIA', tR + 0.1, { bg: '#e08a1a' }); }
};
SHOTS.b29 = (c) => {
  const t = c.t; noRock(); const tS = at(c, 'Sobreviveu quando'), tE = at(c, 'é preciso escutar'); hide(c, ['rebeca', 'raviv', 'valdo']);
  TE(c, { tod: 'dusk', more: 1, sea: 1, lamp: 1, fire: 1 });
  const ez = TEP_EDGEZ(0) - 3; S(c, 'rebeca', -1.4, ez, 0, 'idle', 'happy'); S(c, 'raviv', 0, ez + 0.2, 0, 'idle', 'happy'); S(c, 'valdo', 1.4, ez, 0, 'idle', 'happy', { hold: 'cup' });
  if (t < tS) pan(c, [0, 3, ez - 9], [0, 3.4, ez - 7], [0, 0, ez + 60], [0, -10, ez + 80], 46);
  else { pan(c, [2.5, 1.9, ez + 4.5], [2.2, 1.8, ez + 3.8], [0, 1.2, ez], null, 46, tS, c.dur); if (t > tE) title(c, '👂 É PRECISO ESCUTAR', tE, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; noRock(); const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['rebeca', 'raviv', 'valdo', 'aline']);
  TE(c, { tod: 'dusk', more: 1, sea: 1, lamp: 1, fire: 1 });
  S(c, 'rebeca', -2.2, 2.4, 0.1, 'wave'); S(c, 'raviv', -0.8, 2.7, 0.0, 'wave'); S(c, 'valdo', 0.6, 2.6, -0.1, 'idle'); S(c, 'aline', 2.0, 2.3, -0.2, 'wave');
  c.cam([{ t: 0, p: [0, 2.4, 9.5], l: [0, 1.1, 2.4], f: 46 }, { t: c.dur, p: [0, 2.2, 8.6], l: [0, 1.1, 2.4], f: 46 }]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
