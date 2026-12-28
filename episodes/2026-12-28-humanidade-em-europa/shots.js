// LONGO: "E se a humanidade tivesse que recomeçar numa lua de gelo?" (Europa) — palito, 1920x1080.
// Cenário novo: 'europa' (engine/envs37.js) com zonas: 'surf' (superfície, Júpiter em −z, cúpulas EUR_DOMES, torre do poço EUR_TOWER),
// 'tunel' (salão/hortas dentro do gelo em EUR_TUN, x=300; porta do poço em z=−28,7; aquário do axolote em p.axo) e
// 'poco' (corte do tubo do elevador em EUR_POCO, x=600; cápsula com piso em y=p.cap; pressão do gelo p.squeeze/p.melt; mangueira p.hose).
// Reaproveita: `caatinga` (Grande Sede), `plane {space}` (viagem), `seahab {space}` (sala de controle), `sea {night}` (estação no oceano), `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { EUR_DOMES, EUR_TOWER, EUR_GLASS, EUR_TUN, EUR_POCO } from '/engine/envs37.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  priscila: { style: 'palito', ...P0, shirt: 0x2a9d8f, trim: 0xffd21f, shorts: 0x2b2d42, hair: 'lia', scale: 0.96 },
  adelino: { style: 'palito', ...P0, shirt: 0xe8a020, trim: 0x2b2d42, shorts: 0x3a3a4a, hair: 'old', cap: 0xe8a020 },
  valeria: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  raul: { style: 'palito', ...P0, shirt: 0x3d7dd8, trim: 0xff5c8a, shorts: 0x2b2d42, cap: 0xff5c8a, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#ffd21f'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const SU = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => S(c, n, p, ry, a, e2, { suit: true, ...o });
const suitM = (c, i, on = true) => { const m = c.MINI[i]; if (m && m.helmet) { m.helmet.visible = on; m.pack.visible = on; if (m.rim) m.rim.visible = on; } };
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) { c.mini(i, { p: [0, -60, 0] }); suitM(c, i, false); } };

// ---------- atalhos de cenário ----------
const SURF = (c, p = {}) => c.env('europa', Object.assign({ zone: 'surf' }, p));
const TUNE = (c, p = {}) => c.env('europa', Object.assign({ zone: 'tunel' }, p));
const POC = (c, p = {}) => c.env('europa', Object.assign({ zone: 'poco' }, p));
const U = (x, y, z) => [EUR_TUN[0] + x, y, EUR_TUN[2] + z];        // túnel local -> mundo
const Q = (x, y, z) => [EUR_POCO[0] + x, y, EUR_POCO[2] + z];      // poço local -> mundo
// gente dentro da cápsula (piso em cap)
const inCap = (c, cap, who = ['raul', 'valeria'], o = {}) => { const fl = cap + 0.07;
  if (who.includes('valeria')) S(c, 'valeria', Q(-0.42, fl, 0.05), 0.15, o.va || 'idle', o.ve || 'worried', o.vo || {});
  if (who.includes('raul')) S(c, 'raul', Q(0.42, fl, 0.2), -0.2, o.ra || 'idle', o.re || 'scared', o.ro || {}); };
const CAPCAM = (c, cap, t0, t1, d = 5.2, dx = 0) => pan(c, Q(dx + 0.4, cap + 1.5, d), Q(dx - 0.2, cap + 1.4, d - 0.4), Q(0, cap + 1.2, 0), null, 44, t0, t1);
// figurantes no túnel
const crowdT = (c, n, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); c.mini(i0 + i, { p: U(lerp(-2.8, 2.8, u), 0, lerp(z0, z1, v)), ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const crowdS = (c, n, x0, x1, z0, z1, ry, a = 'idle', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); c.mini(i0 + i, { p: [lerp(x0, x1, u), 0, lerp(z0, z1, v)], ry, a: typeof a === 'function' ? a(i) : a, e: 'happy', s: i % 6 === 0 ? 0.62 : 0.95 }); suitM(c, i0 + i, true); } };
// visão geral da vila com Júpiter
const WIDE = (c, t0, t1) => pan(c, [34, 7, 34], [28, 6.5, 32], [20, 9, -40], [18, 9, -40], 46, t0, t1);
const JUP = (c, t0, t1, f = 40) => pan(c, [14, 2.0, 20], [15, 2.2, 18], [75, 22, -360], [76, 23, -360], f * 0.75, t0, t1);

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tD = at(c, 'Debaixo do chão'), tM = at(c, 'Mas hoje'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, {}); WIDE(c, t0, t1); fic(c); }],
    [tD, (t0, t1) => { const cap = -3.3; POC(c, { cap, move: (t - tD) * 4, km: 11, squeeze: 0 }); inCap(c, cap, ['raul', 'valeria'], { re: 'happy', ve: 'happy' }); CAPCAM(c, cap, t0, t1, 6.2); cardAt(c, t0 + 0.3, '⬇️ TUBO DE 20 KM', { b: '#9ad8ff', y: 60 }); }],
    [tM, (t0, t1) => { const cap = -3.3, k = prog(t, tM, tM + 0.8); POC(c, { cap, move: (tM - tD) * 4 + ease.o(k) * 0.8, km: 12, squeeze: 0.35, crack: 0.5 }); inCap(c, cap, ['raul', 'valeria'], { re: 'scared', ve: 'scared' }); CAPCAM(c, cap, t0, t1, 5.0); c.shake(0.3 * (1 - k)); stampAt(c, tM + 0.2, '🛑 TRAVOU', { color: '#ff3b30' }); c.sfx('alarm', tM + 0.3, 0.3); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('wind', 0.1, 0.25); c.sfx('crash', tM, 0.4); };

SHOTS.b02 = (c) => { const t = c.t; const tE = at(c, 'E o gelo'); hide(c, ['raul', 'valeria']); noMini(c); const cap = -3.3;
  cuts(c, [[0, (t0, t1) => { POC(c, { cap, km: 12, squeeze: 0.4, crack: 0.6, lamp: 0.8 }); inCap(c, cap, ['raul', 'valeria'], { va: 'hug', ve: 'worried', re: 'scared' }); pan(c, Q(0.2, cap + 1.3, 3.6), Q(0.1, cap + 1.3, 3.3), Q(0, cap + 1.0, 0), null, 42, t0, t1); bigAt(c, t0 + 0.3, '📍 KM 12', { x: 1500, y: 220, size: 110, color: '#9ad8ff', glow: 'rgba(120,200,255,.6)' }); }],
    [tE, (t0, t1) => { POC(c, { cap, km: 12, squeeze: lerp(0.45, 0.75, prog(t, tE, c.dur)), crack: 0.8, lamp: 0.8 }); inCap(c, cap); pan(c, Q(-3.2, 0.6, 6.5), Q(-2.8, 0.7, 6.0), Q(0, -0.6, 0), null, 46, t0, t1); cardAt(c, t0 + 0.3, '🧊 O GELO ESTÁ FECHANDO', { b: '#ff6b6b', y: 60 }); }]]);
  c.sfx('heartbeat', 0.2, 0.4); c.sfx('ice', tE, 0.35); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 7 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,200,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Grande Sede'), tR = at(c, 'Os rios'), tO = at(c, 'mais cara'); hide(c, ['priscila', 'adelino']); noMini(c);
  c.env('caatinga', { tod: 'day', dry: 1, acude: 0, heat: 1 }); S(c, 'priscila', [-1.2, 0, 4.0], PI + 0.3, 'lookup', 'worried'); S(c, 'adelino', [0.8, 0, 4.4], PI - 0.2, 'idle', 'sad', { hold: 'bottle' });
  cuts(c, [[0, (t0, t1) => { pan(c, [3, 2.2, 12], [2.2, 2.0, 10.5], [0, 1.2, 3], null, 46, t0, t1); if (t > tG) title(c, '🏜️ A GRANDE SEDE', tG, { bg: '#c0582a', top: 880 }); }],
    [tR, (t0, t1) => { pan(c, [8, 6, 0], [6, 5.5, -4], [0, 1, -30], null, 46, t0, t1); stampAt(c, tR + 0.2, '💧 SECOU', { color: '#ffb347' }); if (t > tO) cardAt(c, tO, '💧 > 🪙 MAIS CARA QUE OURO', { b: '#ffd21f', y: 80 }); }]]);
  c.sfx('wind', 0.2, 0.4); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tN = at(c, 'não fica'); hide(c, ['priscila', 'raul']); noMini(c);
  if (t < tN) { c.env('plane', { space: true }); const seats = []; for (let r = 0; r < 6; r++) for (const x of [-2.0, -1.15, 1.15, 2.0]) seats.push([x, 6 - 1.4 * r]); seats.forEach(([x, z], i) => { if (i === 5 || i === 6) return; c.mini(i, { p: [x, 0.22, z], ry: PI, a: 'sit', e: i % 3 ? 'happy' : 'neutral' }); });
    S(c, 'priscila', [-1.15, 0.22, 6 - 1.4], PI, 'sit', 'happy'); S(c, 'raul', [1.15, 0.22, 6 - 1.4], PI, 'sit', 'happy');
    pan(c, [0, 2.2, -4], [0, 2.1, -3], [0, 0.9, 6], null, 50); bigAt(c, 0.4, '👥 200 BRASILEIROS', { y: 160, size: 110 }); }
  else { SURF(c, {}); JUP(c, tN, c.dur, 44); cardAt(c, tN + 0.2, '🪐 NÃO FICA NA TERRA', { b: '#ffd21f', y: 820 }); } };

const moonCmp = (c, k) => c.ui(`<div class="abs" style="left:1210px;top:170px;width:600px;height:330px;border-radius:26px;background:rgba(5,8,18,.85);border:5px solid #9ad8ff;transform:scale(${k})">
  <div class="abs" style="left:60px;top:55px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f2f0ea,#9a9890)"></div>
  <div class="abs" style="left:340px;top:65px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f4f8fa,#c9b7a0);box-shadow:inset 0 0 0 3px rgba(150,90,60,.3)"></div>
  <div class="abs" style="left:85px;top:268px;font-size:34px;color:#fff;font-weight:900">NOSSA LUA</div><div class="abs" style="left:335px;top:268px;font-size:34px;color:#9ad8ff;font-weight:900;white-space:nowrap">EUROPA 90%</div></div>`);
SHOTS.b06 = (c) => { const t = c.t; const tN = at(c, 'noventa por cento'), tG = at(c, 'coberta de gelo'); hide(c, []); noMini(c); SURF(c, {});
  cuts(c, [[0, (t0, t1) => { JUP(c, t0, t1, 38); title(c, '🧊 EUROPA, LUA DE JÚPITER', 0.3, { bg: '#2a6a9a' }); cardAt(c, 1.2, '🔭 GALILEU · 1610', { b: '#ffd21f', y: 860 }); }],
    [tN, (t0, t1) => { pan(c, [-30, 30, 30], [-26, 28, 26], [0, 0, -20], null, 46, t0, t1); moonCmp(c, pop(t, tN, 0.3) || 1); if (t > tG) stampAt(c, tG, '🧊 TODA DE GELO', { color: '#bfe6ff', top: 760 }); }]]); };

const layers = (c, k, hi) => c.ui(`<div class="abs" style="left:1180px;top:130px;width:620px;height:600px;border-radius:26px;background:rgba(5,8,18,.88);border:5px solid #9ad8ff;transform:scale(${k});overflow:hidden">
  <div class="abs" style="left:0;top:0;width:620px;height:110px;background:linear-gradient(#f4f8fa,#bfe0ef)"></div><div class="abs" style="left:24px;top:30px;font-size:36px;font-weight:900;color:#2b2d42">🧊 GELO · 15–25 KM</div>
  <div class="abs" style="left:0;top:110px;width:620px;height:330px;background:linear-gradient(#2a6fb0,#0d2a55);${hi ? 'box-shadow:inset 0 0 0 8px #ffd21f' : ''}"></div><div class="abs" style="left:24px;top:230px;font-size:40px;font-weight:900;color:#fff">🌊 OCEANO · 60–150 KM</div>
  <div class="abs" style="left:0;top:440px;width:620px;height:160px;background:linear-gradient(#6a5a4a,#3a2e24)"></div><div class="abs" style="left:24px;top:495px;font-size:36px;font-weight:900;color:#e8d8c0">🪨 ROCHA</div></div>`);
SHOTS.b07 = (c) => { const t = c.t; const tS = at(c, 'De sessenta'), tD = at(c, 'o dobro'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('sea', { night: true, power: 0.2, kelp: 0, buoy: false }); pan(c, [0, 6, 14], [0, 5, 12], [0, 8, -20], null, 50, t0, t1); tint(c, 'rgba(0,20,40,.35)'); cardAt(c, t0 + 0.3, '🌊 UM OCEANO DEBAIXO DO GELO', { b: '#9ad8ff', y: 820 }); }],
    [tS, (t0, t1) => { SURF(c, {}); pan(c, [10, 3, 18], [8, 3, 16], [0, 4, -20], null, 46, t0, t1); layers(c, pop(t, tS, 0.3) || 1, t > tD); if (t > tD) bigAt(c, tD, '2x 🌊', { x: 600, y: 300, size: 170, color: '#9ad8ff', glow: 'rgba(120,200,255,.7)' }); if (t > tD + 0.4) cardAt(c, tD + 0.4, 'TODOS OS OCEANOS DA TERRA', { b: '#9ad8ff', x: 600, y: 470, size: 40 }); }]]); };

SHOTS.b08 = (c) => { const t = c.t; const tC = at(c, 'cento e sessenta'); hide(c, ['priscila']); noMini(c); SURF(c, {});
  cuts(c, [[0, (t0, t1) => { pan(c, [-24, 26, 40], [-20, 24, 34], [0, 0, 0], null, 46, t0, t1); layers(c, 1, false); }],
    [tC, (t0, t1) => { SU(c, 'priscila', [6, 0, 14], -0.6, 'idle', 'worried', { over: { lsx: -0.3, rsx: -0.3, lel: 1.6, rel: 1.6 } }); c.frame('priscila', { yaw: 0.4, d: 3.6, f: 44, t0, t1, to: { d: 3.2 } }); bigAt(c, tC + 0.1, '🥶 −160 °C', { x: 1460, y: 300, color: '#9ad8ff', glow: 'rgba(120,200,255,.7)' }); }]]);
  c.sfx('wind', 0.2, 0.35); };

SHOTS.b09 = (c) => { const t = c.t; const tJ = at(c, 'Júpiter fica'), tL = at(c, 'vinte e quatro'), tS = at(c, 'O Sol'); hide(c, ['raul', 'priscila']); noMini(c); SURF(c, {});
  SU(c, 'raul', [-4, 0, 18], PI + 0.25, 'lookup', 'surprised'); SU(c, 'priscila', [-2.6, 0, 18.6], PI + 0.1, 'point', 'happy', { over: { rsx: -2.2 } });
  cuts(c, [[0, (t0, t1) => { pan(c, [-2, 1.6, 23], [-1.5, 1.7, 22.5], [-3.4, 1.3, 18], null, 44, t0, t1); }],
    [tJ, (t0, t1) => { JUP(c, t0, t1, 34); if (t > tL) cardAt(c, tL, '🌕×24 DO TAMANHO DE 24 LUAS CHEIAS', { b: '#ffd21f', y: 860 }); }],
    [tS, (t0, t1) => { pan(c, [-6, 2.2, 22], [-6, 2.3, 22], [1700, 260, 300], null, 40, t0, t1); cardAt(c, tS + 0.2, '⭐ O SOL, LÁ LONGE', { b: '#fff', y: 820 }); }]]); };

SHOTS.b10 = (c) => { const t = c.t; const tC = at(c, 'cavar um poço'), tA = at(c, 'O Seu Adelino'); hide(c, ['priscila', 'adelino']); noMini(c); c.env('seahab', { space: true, screen: 'ok' });
  S(c, 'priscila', [-1.2, 0, -1.6], 0.3, 'talk', 'happy'); S(c, 'adelino', [1.6, 0, 0.6], -0.9, 'idle', 'happy', { hold: 'wrench' });
  cuts(c, [[0, (t0, t1) => { c.frame('priscila', { yaw: 0.35, d: 3.2, f: 44, t0, t1 }); title(c, 'PRISCILA, ENGENHEIRA DE PERFURAÇÃO', 0.3, { bg: '#2a9d8f', size: 56 }); if (t > tC) cardAt(c, tC, '⛏️ PLANO: UM POÇO ATÉ O OCEANO', { b: '#9ad8ff', y: 840 }); }],
    [tA, (t0, t1) => { S(c, 'adelino', [1.6, 0, 0.6], -0.9, 'tinker', 'happy', { hold: 'wrench' }); c.frame('adelino', { yaw: 0.3, d: 3.2, f: 44, t0, t1 }); title(c, 'SEU ADELINO, ENCANADOR DE PLATAFORMA', t0 + 0.1, { bg: '#e8a020', size: 56 }); cardAt(c, t0 + 0.8, '🛢️ 30 ANOS EM MACAÉ', { b: '#e8a020', y: 840 }); }]]); };

SHOTS.b11 = (c) => { const t = c.t; const tR = at(c, 'E o Raul'), tA = at(c, 'um axolote'); hide(c, ['valeria', 'raul']); noMini(c); TUNE(c, { axo: [1.6, 0, 3] });
  S(c, 'valeria', U(-1.0, 0, 4.6), 0.4, 'idle', 'happy'); S(c, 'raul', U(0.9, 0, 3.9), PI / 2 + 0.3, 'lookdown', 'happy');
  cuts(c, [[0, (t0, t1) => { c.frame('valeria', { yaw: 0.3, d: 3.0, f: 44, t0, t1 }); title(c, 'DRA. VALÉRIA', 0.3, { bg: '#d62828', size: 62 }); }],
    [tR, (t0, t1) => { pan(c, U(0.2, 1.3, 6.0), U(0.3, 1.25, 5.6), U(1.3, 0.9, 3.2), null, 42, t0, t1); title(c, 'RAUL, 10 ANOS', t0 + 0.1, { bg: '#3d7dd8', size: 62 }); }],
    [tA, (t0, t1) => { pan(c, U(2.8, 1.2, 4.3), U(2.75, 1.18, 4.15), U(1.6, 0.95, 3), null, 40, t0, t1); title(c, '🦎 GUARANÁ, O AXOLOTE', t0 + 0.1, { bg: '#ff5c8a', size: 62 }); }]]);
  c.sfx('twinkle', tA + 0.2, 0.3); };

// ===================== VANTAGENS =====================
SHOTS.b12 = (c) => { const t = c.t; const tD = at(c, 'dentro dele'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, {}); WIDE(c, t0, t1); title(c, '💎 VILA CRISTAL', 0.3, { bg: '#2a6a9a' }); }],
    [tD, (t0, t1) => { TUNE(c, {}); crowdT(c, 10, -6, 8, PI, (i) => i % 3 ? 'walk' : 'talk'); pan(c, U(0.4, 2.6, 9.5), U(0.2, 2.4, 7.5), U(0, 1.2, -20), null, 50, t0, t1); cardAt(c, t0 + 0.3, '⬇️ 3 METROS DENTRO DO GELO', { b: '#9ad8ff', y: 820 }); }]]); };

const shield = (c, k) => c.ui(`<div class="abs" style="left:1240px;top:150px;width:560px;height:420px;border-radius:26px;background:rgba(5,8,18,.88);border:5px solid #ffd21f;transform:scale(${k});overflow:hidden">
  <div class="abs" style="left:0;top:120px;width:560px;height:300px;background:linear-gradient(#e8f4fa,#9fcbe0)"></div>
  ${[60, 160, 260, 360, 460].map(x => `<div class="abs" style="left:${x}px;top:10px;width:6px;height:140px;background:linear-gradient(rgba(255,230,0,0),#ffe600);transform:rotate(12deg)"></div>`).join('')}
  <div class="abs" style="left:0;top:118px;width:560px;height:40px;background:rgba(255,200,0,.45)"></div>
  <div class="abs" style="left:20px;top:168px;font-size:34px;font-weight:900;color:#c07a00">☢️ PARA EM 10–20 CM</div>
  <div class="abs" style="left:150px;top:330px;font-size:60px">🧍🧍‍♀️🧒</div><div class="abs" style="left:20px;top:270px;font-size:32px;font-weight:900;color:#2b2d42">3 M DE GELO = ESCUDO</div></div>`);
SHOTS.b13 = (c) => { const t = c.t; const tN = at(c, 'a NASA'), tT = at(c, 'Três metros'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, {}); JUP(c, t0, t1, 42); tint(c, 'rgba(255,220,0,.10)'); stampAt(c, 0.6, '☢️ RADIAÇÃO MORTAL', { color: '#ffe600', top: 760 }); }],
    [tN, (t0, t1) => { SURF(c, {}); pan(c, [10, 3, 26], [9, 3, 24], [0, 1, 0], null, 46, t0, t1); shield(c, pop(t, tN, 0.3) || 1); }],
    [tT, (t0, t1) => { TUNE(c, {}); crowdT(c, 12, -4, 8, PI, 'talk'); pan(c, U(2.4, 1.8, 9), U(2.0, 1.7, 8), U(-1, 1.2, -4), null, 46, t0, t1); stampAt(c, tT + 0.3, '🛡️ SEGURO', { color: '#7dff9a' }); }]]); };

SHOTS.b14 = (c) => { const t = c.t; const tL = at(c, 'como a luz'), tH = at(c, 'as hortas'); hide(c, ['adelino', 'raul']); noMini(c); TUNE(c, {});
  cuts(c, [[0, (t0, t1) => { S(c, 'adelino', U(1.5, 0, -8.5), -PI / 2, 'idle', 'happy', { hold: 'cup' }); c.frame('adelino', { yaw: 0.5, d: 3.0, f: 44, t0, t1 }); cardAt(c, t0 + 0.3, '💧 ÁGUA = DERRETER A PAREDE', { b: '#9ad8ff', y: 80 }); }],
    [tL, (t0, t1) => { SURF(c, {}); pan(c, [-6, 2.2, 22], [-6, 2.3, 22], [1700, 260, 300], null, 40, t0, t1); bigAt(c, tL + 0.2, '☀️ ÷25', { x: 1400, y: 700, size: 150, color: '#fff', glow: 'rgba(255,255,255,.5)' }); }],
    [tH, (t0, t1) => { S(c, 'raul', U(2.0, 0, -13.5), -PI / 2 - 0.3, 'crouch', 'happy'); pan(c, U(0.2, 1.4, -10), U(0.3, 1.35, -11), U(3.1, 0.7, -14.5), null, 44, t0, t1); cardAt(c, t0 + 0.3, '💡 HORTA DE LÂMPADA', { b: '#ff5ad8', y: 80 }); }]]); };

SHOTS.b15 = (c) => { const t = c.t; const tP = at(c, 'as crianças'), tB = at(c, 'E o Raul juntava'); hide(c, ['raul']); noMini(c); TUNE(c, {});
  const jump = (tt, ph = 0) => Math.max(0, Math.sin((tt + ph) * 1.6)) * 2.2;
  cuts(c, [[0, (t0, t1) => { bigAt(c, 0.3, '🌍 100 KG → 13 KG', { y: 200, size: 120 }); S(c, 'raul', U(0, jump(t), 3), 0.2, jump(t) > 0.1 ? 'cheer' : 'idle', 'happy'); pan(c, U(-2, 1.6, 9), U(-1.6, 1.6, 8.6), U(0, 1.6, 2), null, 46, t0, t1); }],
    [tP, (t0, t1) => { for (let i = 0; i < 4; i++) c.mini(i, { p: U(-2.4 + i * 1.6, jump(t, i * 0.8), 1 + (i % 2) * 2), ry: 0.2, a: 'cheer', e: 'happy', s: 0.62 }); S(c, 'raul', U(0.2, jump(t, 0.4), 3), 0.2, 'cheer', 'happy'); pan(c, U(0, 1.2, 9.5), U(0, 1.4, 9.2), U(0, 1.8, 2), null, 48, t0, t1); cardAt(c, t0 + 0.2, '🦘 PULOS DE 3 METROS', { b: '#7dff9a', y: 80 }); }],
    [tB, (t0, t1) => { S(c, 'raul', U(0.4, 0, -2), PI / 2, 'crouch', 'happy'); c.prop('ball', { p: U(1.2, 0.25, -2), s: 2.4 }); c.prop('bean', { p: U(1.2, 0.62, -2), s: 1.6 }); pan(c, U(2.6, 1.3, 0.8), U(2.5, 1.25, 0.6), U(0.9, 0.5, -2), null, 44, t0, t1); cardAt(c, t0 + 0.3, '⛄ BONECO QUE NUNCA DERRETE', { b: '#bfe6ff', y: 80 }); }]]);
  c.sfx('pop', tP + 0.3, 0.3); };

SHOTS.b16 = (c) => { const t = c.t; const tU = at(c, 'um tubo'), tE = at(c, 'E lá embaixo'); hide(c, ['priscila']); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, {}); SU(c, 'priscila', [3, 0, -16], PI + 0.3, 'cheer', 'happy'); crowdS(c, 8, -6, 8, -15, -10, PI, 'clap'); pan(c, [8, 2.4, -10], [7.4, 2.6, -11], [1.5, 3, -20], null, 46, t0, t1); cardAt(c, 0.4, '📅 3 ANOS DEPOIS', { b: '#fff', y: 80 }); }],
    [tU, (t0, t1) => { POC(c, { cap: -3.3 + (t - tU) * -2, move: (t - tU) * 3, km: 5, squeeze: 0 }); pan(c, Q(0.5, -1.5, 7.5), Q(0.2, -2.0, 7.2), Q(0, -2.5, 0), null, 50, t0, t1); cardAt(c, t0 + 0.3, '🛗 ELEVADOR DE 20 KM', { b: '#e8a020', y: 80 }); }],
    [tE, (t0, t1) => { c.env('sea', { night: true, power: 1, kelp: 0, buoy: false, light: true }); pan(c, [8, 4, 6], [6, 3.6, 4], [0, 2.6, -10], null, 46, t0, t1); cardAt(c, t0 + 0.3, '🌊 ESTAÇÃO NO OCEANO DE EUROPA', { b: '#9ad8ff', y: 80 }); }]]); };

// ===================== PREÇO =====================
const squeezeBall = (c, k, ph) => { const s = 1 + 0.18 * Math.sin(ph); c.ui(`<div class="abs" style="left:1260px;top:170px;width:520px;height:360px;border-radius:26px;background:rgba(5,8,18,.88);border:5px solid #ff6b6b;transform:scale(${k})">
  <div class="abs" style="left:40px;top:90px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f2e2c8,#b98a62)"></div>
  <div class="abs" style="left:${330 - 55 * s}px;top:${175 - 55 / s}px;width:${110 * s}px;height:${110 / s}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f4f8fa,#9fcbe0)"></div>
  <div class="abs" style="left:40px;top:290px;font-size:30px;font-weight:900;color:#fff">JÚPITER ⟷ EUROPA</div></div>`); };
SHOTS.b17 = (c) => { const t = c.t; const tV = at(c, 'E nessa volta'), tB = at(c, 'como quem'); hide(c, []); noMini(c); SURF(c, {});
  cuts(c, [[0, (t0, t1) => { JUP(c, t0, t1, 36); cardAt(c, 0.4, '🔄 1 VOLTA = 3,5 DIAS', { b: '#ffd21f', y: 860 }); }],
    [tV, (t0, t1) => { pan(c, [-40, 20, 40], [-36, 18, 36], [40, 40, -400], null, 46, t0, t1); squeezeBall(c, pop(t, tV, 0.3) || 1, t * 3); if (t > tB) stampAt(c, tB, '🤏 ESPREME', { color: '#ff6b6b', top: 760 }); }]]); };

SHOTS.b18 = (c) => { const t = c.t; const tR = at(c, 'riscos marrons'), tS = at(c, 'A superfície'); hide(c, []); noMini(c); SURF(c, { crack: 0 });
  cuts(c, [[0, (t0, t1) => { pan(c, [60, 80, 60], [40, 70, 40], [0, 0, -40], null, 50, t0, t1); title(c, '🌊 AS MARÉS DE JÚPITER', 0.3, { bg: '#c0582a' }); }],
    [tR, (t0, t1) => { pan(c, [-120, 160, 40], [-100, 150, 20], [-60, 0, -120], null, 50, t0, t1); cardAt(c, t0 + 0.2, '〰️ RISCOS = RACHADURAS', { b: '#d4a07a', y: 820 }); }],
    [tS, (t0, t1) => { pan(c, [30, 12, 40], [26, 11, 36], [0, 4, -40], null, 46, t0, t1); bigAt(c, tS + 0.1, '40–90 MI DE ANOS', { y: 200, size: 110 }); cardAt(c, tS + 0.6, '🧒 UMA SUPERFÍCIE "JOVEM"', { b: '#9ad8ff', y: 820 }); }]]); };

SHOTS.b19 = (c) => { const t = c.t; const tT = at(c, 'Era a Terra'), tG = at(c, 'O Guaraná'); hide(c, ['raul']); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, {}); S(c, 'raul', [EUR_GLASS[0], 0.3, EUR_GLASS[2]], PI / 2 - 0.3, 'lookup', 'sad'); pan(c, [EUR_GLASS[0] - 1.6, 1.5, EUR_GLASS[2] + 1.8], [EUR_GLASS[0] - 1.4, 1.5, EUR_GLASS[2] + 1.6], [EUR_GLASS[0], 1.0, EUR_GLASS[2]], null, 46, t0, t1); }],
    [tT, (t0, t1) => { SURF(c, {}); pan(c, [EUR_GLASS[0], 1.4, EUR_GLASS[2]], [EUR_GLASS[0], 1.4, EUR_GLASS[2]], [1690, 290, 340], null, 14, t0, t1); c.tag([1690, 292, 340], '🌍 TERRA', 'blue', t0 + 0.2, t1); }],
    [tG, (t0, t1) => { TUNE(c, { axo: [1.6, 0, 3] }); S(c, 'raul', U(1.0, 0, 3.6), PI / 2 + 0.4, 'idle', 'sad'); pan(c, U(2.1, 1.25, 5.0), U(2.0, 1.2, 4.8), U(1.6, 0.95, 3), null, 40, t0, t1); }]]); };

SHOTS.b20 = (c) => { const t = c.t; const tN = at(c, 'na maré grande'); hide(c, ['priscila']); noMini(c); TUNE(c, {});
  S(c, 'priscila', U(1.4, 0, -25), PI + 0.5, 'point', 'happy', { over: { rsx: -2.4 } });
  cuts(c, [[0, (t0, t1) => { pan(c, U(-1.8, 1.8, -19), U(-1.4, 1.9, -20), U(0, 2.2, -28.5), null, 46, t0, t1); }],
    [tN, (t0, t1) => { pan(c, U(0.3, 2.6, -24.6), U(0.2, 2.8, -25.2), U(0, 3.4, -28.6), null, 40, t0, t1); stampAt(c, tN + 0.2, '⚠️ REGRA', { color: '#ffd21f', top: 820 }); }]]); };

// ===================== CLÍMAX =====================
SHOTS.b21 = (c) => { const t = c.t; const tD = at(c, 'descer e ver'), tC = at(c, 'A maré estava'), tV = at(c, 'A doutora Valéria'); hide(c, ['raul', 'valeria', 'priscila', 'adelino']); noMini(c);
  cuts(c, [[0, (t0, t1) => { TUNE(c, { party: true }); S(c, 'raul', U(0, 0, 4), 0.1, 'cheer', 'happy'); S(c, 'priscila', U(-1.8, 0, 3), 0.7, 'clap', 'happy'); S(c, 'adelino', U(1.8, 0, 3.2), -0.7, 'clap', 'happy'); crowdT(c, 12, -3, 2.5, 0.1, 'clap', 'happy'); c.frame('raul', { yaw: 0, d: 3.6, f: 46, t0, t1 }); bigAt(c, 0.3, '🎂 10 ANOS', { x: 1460, y: 260, size: 120, color: '#ff8fab', glow: 'rgba(255,140,170,.6)' }); }],
    [tD, (t0, t1) => { TUNE(c, { party: true }); S(c, 'raul', U(0, 0, 4), 0.1, 'cheer', 'happy'); c.frame('raul', { yaw: 0.3, d: 2.4, f: 44, t0, t1 }); cardAt(c, t0 + 0.2, '🎁 VER O OCEANO', { b: '#9ad8ff', y: 80 }); }],
    [tC, (t0, t1) => { TUNE(c, { axo: false }); const u = prog(t, tC, c.dur); S(c, 'valeria', U(-0.5, 0, lerp(-20, -26.5, u)), PI, 'walk', 'happy'); S(c, 'raul', U(0.5, 0, lerp(-19.5, -26, u)), PI, 'walk', 'happy', { hold: 'bag' }); pan(c, U(2.2, 1.6, -14), U(1.6, 1.6, -17), U(0, 1.2, -27), null, 46, t0, t1); cardAt(c, t0 + 0.2, '🌊 MARÉ CALMA ✅', { b: '#7dff9a', y: 80 }); if (t > tV) cardAt(c, tV, '🦎 + GUARANÁ NA MOCHILA', { b: '#ff5c8a', y: 840 }); }]]);
  c.sfx('cheer', 0.3, 0.4); };

SHOTS.b22 = (c) => { const t = c.t; const tK = at(c, 'no quilômetro doze'), tM = at(c, 'A maré chegou'), tO = at(c, 'O gelo se mexeu'); hide(c, ['raul', 'valeria']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const cap = -3.3; POC(c, { cap, move: t * 4, km: 11 }); inCap(c, cap, ['raul', 'valeria'], { re: 'happy', ve: 'happy', ra: 'lookdown' }); CAPCAM(c, cap, t0, t1, 4.6); }],
    [tK, (t0, t1) => { const cap = -3.3; const k = prog(t, tK, tK + 1.5); POC(c, { cap, move: tK * 4 + ease.o(k) * 1.2, km: 12, crack: k * 0.6, alarm: 1 }); inCap(c, cap, ['raul', 'valeria'], { re: 'scared', ve: 'scared' }); CAPCAM(c, cap, t0, t1, 5.5); c.shake(0.35 * (1 - k * 0.6)); if (t > tM) stampAt(c, tM, '🌊 MARÉ ADIANTADA', { color: '#ff3b30', top: 120 }); }],
    [tO, (t0, t1) => { const cap = -3.3; const k = prog(t, tO, c.dur); POC(c, { cap, km: 12, crack: 0.7, squeeze: 0.15 + k * 0.3, lamp: Math.sin(t * 20) > 0.5 ? 0.3 : 1 }); inCap(c, cap, ['raul', 'valeria'], { re: 'scared', ve: 'scared', va: 'hug' }); pan(c, Q(-3.0, 0.3, 6.5), Q(-2.6, 0.4, 6.0), Q(0, -0.8, 0), null, 46, t0, t1); stampAt(c, tO + 1.2, '🛑 PAROU', { color: '#ff3b30' }); }]]);
  c.sfx('crash', tK, 0.45); c.sfx('alarm', tK + 0.4, 0.3); c.sfx('ice', tO, 0.4); };

SHOTS.b23 = (c) => { const t = c.t; const tN = at(c, 'Não subia'), tE = at(c, 'E o gelo'); hide(c, ['priscila', 'adelino']); noMini(c);
  cuts(c, [[0, (t0, t1) => { SURF(c, { alarm: 1 }); SU(c, 'priscila', [2.6, 0, -18.6], -PI / 2 - 0.4, 'crank', 'angry'); SU(c, 'adelino', [-2.4, 0, -18.4], PI / 2 + 0.3, 'shout', 'worried'); pan(c, [6, 2.4, -10], [5.6, 2.3, -11], [0, 1.6, -19], null, 46, t0, t1); }],
    [tN, (t0, t1) => { SURF(c, { alarm: 1 }); SU(c, 'priscila', [4.2, 0, -19], -PI / 2, 'crank', 'scared'); pan(c, [3.0, 1.7, -15.9], [3.1, 1.7, -16.1], [4.2, 1.3, -19], null, 44, t0, t1); stampAt(c, tN + 0.1, '❌ NÃO SOBE', { color: '#ff3b30' }); }],
    [tE, (t0, t1) => { const k = prog(t, tE, c.dur); POC(c, { cap: -3.3, km: 12, crack: 0.8, squeeze: 0.5 + k * 0.4 }); inCap(c, -3.3, ['raul', 'valeria'], { va: 'hug', ve: 'worried' }); pan(c, Q(-1.6, 0.9, 4.2), Q(-1.4, 0.8, 3.9), Q(0, 0.2, 0), null, 44, t0, t1); cardAt(c, t0 + 0.3, '📏 CENTÍMETRO POR CENTÍMETRO', { b: '#ff6b6b', y: 80 }); }]]);
  c.sfx('crank', 0.3, 0.4); c.sfx('ice', tE, 0.4); };

SHOTS.b24 = (c) => { const t = c.t; const tA = at(c, 'Na Antártida'), tQ = at(c, 'usando só'); hide(c, ['adelino']); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('seahab', { space: true, alarm: 1, screen: 'red' }); S(c, 'adelino', [0, 0, 0], 0.2, 'think', 'worried'); c.frame('adelino', { yaw: 0.25, d: 2.8, f: 44, t0, t1, to: { d: 2.4 } }); }],
    [tA, (t0, t1) => { c.env('ice', { tod: 'day' }); pan(c, [14, 6, 30], [12, 5.5, 26], [0, 2, 0], null, 46, t0, t1); title(c, '🇦🇶 ICECUBE · POLO SUL', t0 + 0.1, { bg: '#2a6a9a', size: 62 }); bigAt(c, t0 + 0.6, '⬇️ 2,5 KM', { x: 1500, y: 500, size: 120, color: '#9ad8ff', glow: 'rgba(120,200,255,.6)' }); }],
    [tQ, (t0, t1) => { c.env('seahab', { space: true, alarm: 1, screen: 'red' }); S(c, 'adelino', [0, 0, 0], 0.2, 'pointup', 'happy'); c.frame('adelino', { yaw: -0.25, d: 2.6, f: 44, t0, t1 }); stampAt(c, tQ + 0.2, '🔥💧 ÁGUA QUENTE!', { color: '#ffb347' }); }]]);
  c.sfx('ding', tQ, 0.5); };

SHOTS.b25 = (c) => { const t = c.t; const tR = at(c, 'O calor do reator'), tA = at(c, 'e o Seu Adelino'); hide(c, ['adelino', 'priscila']); noMini(c);
  cuts(c, [[0, (t0, t1) => { TUNE(c, { hoses: true, alarm: 1, axo: false }); for (let i = 0; i < 14; i++) { const z = 6 - i * 2.2; c.mini(i, { p: U(i % 2 ? -1.0 : -2.2, 0, z), ry: PI, a: 'carry', e: 'worried', s: i % 5 === 0 ? 0.62 : 0.95 }); } pan(c, U(2.4, 1.8, 9), U(2.2, 1.9, 7.5), U(-1, 0.8, -12), null, 46, t0, t1); cardAt(c, t0 + 0.3, '🧑‍🤝‍🧑 TODAS AS MANGUEIRAS', { b: '#7dff9a', y: 80 }); }],
    [tR, (t0, t1) => { SURF(c, { alarm: 1, steam: 0.7 }); crowdS(c, 6, -30, -24, -24, -20, 0.6, 'idle'); pan(c, [-14, 5, -6], [-12, 5, -8], [-28, 3, -28], null, 46, t0, t1); cardAt(c, t0 + 0.3, '☢️🔥 REATOR ESQUENTA A ÁGUA', { b: '#ffb347', y: 80 }); }],
    [tA, (t0, t1) => { SURF(c, { alarm: 1, steam: 1 }); SU(c, 'adelino', [-3.0, 0, -18.8], 2.4, 'crank', 'angry'); SU(c, 'priscila', [4.2, 0, -19], -PI / 2, 'shout', 'worried'); pan(c, [-4.1, 1.7, -22.5], [-4.2, 1.7, -22.3], [-3.0, 1.3, -18.8], null, 44, t0, t1); cardAt(c, t0 + 0.3, '⬇️ METRO POR METRO', { b: '#e8a020', y: 80 }); }]]);
  c.sfx('water', tR, 0.35); };

SHOTS.b26 = (c) => { const t = c.t; const tV = at(c, 'Até que'); hide(c, ['raul', 'valeria']); noMini(c); const cap = -3.3;
  cuts(c, [[0, (t0, t1) => { POC(c, { cap, km: 12, crack: 0.8, squeeze: 0.85, hose: lerp(0.3, 0.7, prog(t, 0, tV)), lamp: 0.8 }); inCap(c, cap, ['raul', 'valeria'], { va: 'talk', ve: 'happy', re: 'worried' }); pan(c, Q(0.6, cap + 1.2, 3.0), Q(0.5, cap + 1.2, 2.8), Q(0, cap + 1.0, 0), null, 42, t0, t1); }],
    [tV, (t0, t1) => { const k = prog(t, tV, c.dur); POC(c, { cap, km: 12, crack: 0.8, squeeze: 0.85, hose: 1, steam: k, fog: k, lamp: 0.9 }); inCap(c, cap, ['raul', 'valeria'], { va: 'hug', ve: 'surprised', re: 'surprised', ra: 'lookup' }); pan(c, Q(-1.8, cap + 1.7, 5.2), Q(-1.5, cap + 1.7, 4.9), Q(0, cap + 1.5, 0), null, 46, t0, t1); stampAt(c, tV + 0.6, '♨️ VAPOR!', { color: '#ffb347' }); }]]);
  c.sfx('sizzle', tV, 0.5); };

SHOTS.b27 = (c) => { const t = c.t; const tP = at(c, 'A Priscila puxou'), tS = at(c, 'e o elevador'); hide(c, ['raul', 'valeria', 'priscila']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, 0, tP); POC(c, { cap: -3.3, km: 12, crack: 0.8, squeeze: 0.85, melt: k, hose: 1, steam: 1 - k * 0.5, fog: 0.8 }); inCap(c, -3.3); pan(c, Q(-3.0, 0.3, 6.5), Q(-2.6, 0.4, 6.0), Q(0, -0.8, 0), null, 46, t0, t1); }],
    [tP, (t0, t1) => { SURF(c, { steam: 0.6 }); SU(c, 'priscila', [4.2, 0, -19], -PI / 2, 'crank', 'angry'); pan(c, [3.0, 1.7, -15.9], [3.1, 1.7, -16.1], [4.2, 1.3, -19], null, 44, t0, t1); }],
    [tS, (t0, t1) => { const u = prog(t, tS, c.dur); const cap = -3.3 + ease.io(u) * 1.2; POC(c, { cap, km: 12, crack: 0.8, squeeze: 0.85, melt: 1, move: -ease.i(u) * 25, fog: 0.4, steam: 0.3 }); inCap(c, cap, ['raul', 'valeria'], { re: 'happy', ve: 'happy', ra: 'cheer' }); CAPCAM(c, cap, t0, t1, 5.6); stampAt(c, tS + 0.2, '⬆️ SUBIU!', { color: '#7dff9a' }); }]]);
  c.sfx('crank', tP, 0.4); c.sfx('tada', tS + 0.2, 0.4); };

SHOTS.b28 = (c) => { const t = c.t; const tR = at(c, 'O Raul saiu'), tN = at(c, 'Ninguém se'); hide(c, ['raul', 'valeria', 'priscila', 'adelino']); noMini(c); TUNE(c, { axo: [0.9, 0, -24.2], hoses: true });
  S(c, 'raul', U(0.2, 0, -25.4), 0.2, t > tR ? 'cheer' : 'walk', 'happy'); S(c, 'valeria', U(-1.0, 0, -26.4), 0.1, 'idle', 'cry'); S(c, 'priscila', U(-2.0, 0, -22.8), PI - 0.4, 'clap', 'happy'); S(c, 'adelino', U(2.0, 0, -22.6), PI + 0.5, 'clap', 'cry');
  for (let i = 0; i < 10; i++) c.mini(i, { p: U(-2.6 + (i % 5) * 1.3, 0, -20.5 + Math.floor(i / 5) * 1.6), ry: PI, a: 'clap', e: 'happy', s: i % 4 === 0 ? 0.62 : 0.95 });
  cuts(c, [[0, (t0, t1) => { pan(c, U(-0.8, 1.9, -21.6), U(-0.6, 1.8, -22.0), U(0, 1.0, -25.5), null, 46, t0, t1); cardAt(c, 0.3, '📍 KM 0', { b: '#7dff9a', y: 80 }); }],
    [tR, (t0, t1) => { c.frame('raul', { yaw: 0.2, d: 2.6, f: 44, t0, t1 }); }],
    [tN, (t0, t1) => { pan(c, U(2.4, 3.3, -17.5), U(2.1, 3.3, -18.2), U(0, 0.8, -24), null, 48, t0, t1); stampAt(c, tN + 0.1, '💚 NINGUÉM SE MACHUCOU', { color: '#7dff9a', top: 120, size: 70 }); }]]);
  c.sfx('cheer', 0.4, 0.5); };

// ===================== FINAL =====================
SHOTS.b29 = (c) => { const t = c.t; const tR = at(c, 'e o Raul viu'), tP = at(c, 'E a porta'); hide(c, ['raul']); noMini(c);
  cuts(c, [[0, (t0, t1) => { POC(c, { cap: -3.3, move: t * 5, km: 18 }); for (let i = 0; i < 3; i++) c.mini(i, { p: Q(-0.6 + i * 0.6, -3.23, -0.1 + (i % 2) * 0.3), ry: 0, a: 'idle', e: 'happy', s: i === 1 ? 0.62 : 0.85 }); CAPCAM(c, -3.3, t0, t1, 5.4); cardAt(c, 0.3, '🌊 MARÉ CALMA · TODO MUNDO JUNTO', { b: '#7dff9a', y: 80 }); }],
    [tR, (t0, t1) => { c.env('sea', { night: true, power: 1, kelp: 0, buoy: false, light: true }); pan(c, [3, 2.6, -2], [3.4, 2.7, -2.5], [0, 2.6, -10], null, 46, t0, t1); stampAt(c, tR + 0.4, '🌊 O OCEANO!', { color: '#9ad8ff' }); }],
    [tP, (t0, t1) => { TUNE(c, { sign2: true }); S(c, 'raul', U(0.8, 0, -25.5), PI - 0.3, 'point', 'happy', { over: { rsx: -2.4 } }); pan(c, U(-1.2, 2.2, -22.5), U(-1.0, 2.5, -23.2), U(0, 3.0, -28.6), null, 44, t0, t1); }]]);
  c.sfx('twinkle', tP, 0.3); };

const probe = (c, k) => c.ui(`<div class="abs" style="left:1230px;top:140px;width:520px;height:330px;opacity:${k}">
  <div class="abs" style="left:205px;top:105px;width:110px;height:120px;background:linear-gradient(#e8e0c8,#b8a878);border:4px solid #fff;border-radius:10px"></div>
  <div class="abs" style="left:-20px;top:135px;width:225px;height:60px;background:repeating-linear-gradient(90deg,#1a2a6a 0 22px,#3a4a9a 22px 26px);border:3px solid #ccc"></div>
  <div class="abs" style="left:315px;top:135px;width:225px;height:60px;background:repeating-linear-gradient(90deg,#1a2a6a 0 22px,#3a4a9a 22px 26px);border:3px solid #ccc"></div>
  <div class="abs" style="left:225px;top:40px;width:70px;height:70px;border-radius:50%;border:6px solid #eee;background:#ccc"></div>
  <div class="abs" style="left:110px;top:260px;font-size:38px;font-weight:900;color:#fff">EUROPA CLIPPER</div></div>`);
SHOTS.b30 = (c) => { const t = c.t; const tC = at(c, 'chega a Júpiter'), tV = at(c, 'pra passar'); hide(c, []); noMini(c); SURF(c, {});
  JUP(c, 0, c.dur, 40); probe(c, clamp(t / 0.6)); cardAt(c, 0.6, '🚀 LANÇADA EM OUT/2024', { b: '#9ad8ff', y: 620, x: 1490 });
  if (t > tC) cardAt(c, tC, '🪐 CHEGA EM 2030', { b: '#ffd21f', y: 780, x: 1490 }); if (t > tV) cardAt(c, tV, '≈ 50 PASSAGENS POR EUROPA', { b: '#fff', y: 920, x: 1490, size: 40 }); };

SHOTS.b31 = (c) => { const t = c.t; hide(c, ['priscila', 'adelino', 'valeria', 'raul']); noMini(c); c.env('outro', {});
  S(c, 'priscila', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'adelino', [-0.8, 0, -0.3], 0.1, 'wave', 'happy'); S(c, 'valeria', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'raul', [2.3, 0, 0.2], -0.2, 'cheer', 'happy');
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
