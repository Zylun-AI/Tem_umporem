// LONGO: "E se a humanidade tivesse que recomeçar no deserto da Austrália?" (Outback) — palito, 1920x1080.
// Cenário novo: 'outback' (engine/envs38.js): Vila Opala com casas cavadas no morro (OUT_DOORS, z=−9), praça/fogueira, lenha (OUT_WOOD),
// moinho e caixa d'água, painéis solares, hortas, pista em z=OUT_STRIP, aviãozinho {plane}, veículos com faróis {trucks, beams},
// cangurus {roos}, filhote {joey}, cobra {snake}, Uluru longe em +z, céu com Via Láctea; interior da casa em OUT_IN (x=300).
// Reaproveita: `street {tod:'gray'}` e `farm {dead}` (Grande Neblina), `void`, `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { OUT_DOORS, OUT_FIRE, OUT_WOOD, OUT_TANK, OUT_STRIP, OUT_PARK, OUT_ULURU, OUT_IN, OUT_H, OUT_SEAT } from '/engine/envs38.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  camila: { style: 'palito', ...P0, shirt: 0x2e6fb5, trim: 0xffd21f, shorts: 0x2b2d42, hair: 'lia', scale: 0.96 },
  zezinho: { style: 'palito', ...P0, shirt: 0x3a8a3a, trim: 0xffffff, shorts: 0x3a3a4a, hair: 'old', cap: 0xd62828 },
  carmen: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  kaua: { style: 'palito', ...P0, shirt: 0xe8a020, trim: 0x2e6fb5, shorts: 0x2b2d42, cap: 0x2e6fb5, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#ffd21f'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;backdrop-filter:sepia(0.85) contrast(1.05);box-shadow:inset 0 0 200px 80px rgba(60,35,10,.5)"></div>` + (label ? `<div class="abs" style="left:0;right:0;top:60px;text-align:center;font-size:64px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) c.mini(i, { p: [0, -60, 0] }); };
const G = (x, z, dy = 0) => [x, OUT_H(x, z) + dy, z];
const U = (x, y, z) => [OUT_IN[0] + x, y, OUT_IN[2] + z];
// ---------- cenário ----------
const OUT = (c, p = {}) => c.env('outback', p);
const DOOR = (i) => [OUT_DOORS[i], 0, -8.4];          // em frente à porta i
const KDOOR = 2;                                       // casa do Kauã
const ROOS = [[-40, 60, 0.4, 0, 1], [-34, 66, 1.2, 0, 0.9], [-46, 70, -0.6, 0, 1.1], [-28, 72, 2.0, 0, 0.8], [-52, 58, 0.9, 0, 1]];
const hopRoos = (t, sp = 6) => [[-70 + t * sp, 64, PI / 2, 1, 1.1], [-76 + t * sp, 68, PI / 2, 1, 1], [-66 + t * sp, 70, PI / 2, 1, 0.8], [-82 + t * sp, 62, PI / 2, 1, 1.05], [-88 + t * sp, 71, PI / 2, 1, 0.9]];
// pista à noite: veículos dos dois lados
const LINE = (n = 14) => { const L = []; const kinds = ['jeep', 'ute', 'jeep', 'ute', 'train', 'jeep', 'ute', 'jeep', 'ute', 'jeep', 'ute', 'jeep', 'ute', 'train']; for (let i = 0; i < n; i++) { const side = i % 2, k = Math.floor(i / 2); const x = -90 + k * 26 + (side ? 13 : 0); L.push([x, side ? OUT_STRIP + 10 : OUT_STRIP - 10, side ? PI - 0.75 : 0.75, kinds[i]]); } return L; };
// avião: posição ao longo da pista; u 0..1 no voo
const flyAt = (x, y, o = {}) => Object.assign({ x, y, z: OUT_STRIP, ry: PI / 2, rx: 0, rz: 0, spin: 1, lights: 0 }, o);
const pilot = (c, pl, a = 'drive', e2 = 'worried', o = {}) => { const s = OUT_SEAT(pl); S(c, 'camila', [s[0], s[1] - 0.32, s[2]], pl.ry || 0, a, e2, { s: 0.74, ...o }); };
// bolsinha do Quindim na frente do Kauã
const bagOf = (p, ry, s = 0.64) => ({ x: p[0] + Math.sin(ry) * 0.22 * s / 0.64, y: p[1] + 0.62 * s / 0.64, z: p[2] + Math.cos(ry) * 0.22 * s / 0.64, ry, s: 0.3, bag: true });
const crowdG = (c, n, x0, x1, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); c.mini(i0 + i, { p: G(x, z), ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const WIDE = (c, t0, t1) => pan(c, [26, 14, 40], [18, 12, 36], [-6, 3, -6], [-8, 3, -6], 46, t0, t1);

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tR = at(c, 'Mas lá embaixo'); hide(c, ['camila']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const x = lerp(-260, -190, prog(t, t0, t1)); const pl = flyAt(x, 70, { lights: 1, rz: Math.sin(t) * 0.05 }); OUT(c, { tod: 'night', plane: pl, lamp: 0.2, fire: 0 }); pilot(c, pl);
      pan(c, [x + 28, 74, OUT_STRIP + 22], [x + 30, 73, OUT_STRIP + 18], [x - 2, 70, OUT_STRIP], [x - 1, 70, OUT_STRIP], 40, t0, t1); fic(c); }],
    [tR, (t0, t1) => { OUT(c, { tod: 'night', lamp: 0.2, fire: 0 }); hide(c, []); pan(c, [-150, 1.8, OUT_STRIP], [-140, 1.8, OUT_STRIP], [0, 1.0, OUT_STRIP], null, 44, t0, t1); stampAt(c, tR + 0.4, '⚠️ PISTA SEM LUZ', { color: '#ff3b30' }); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('engine', 0.1, 0.3); c.sfx('crickets', tR, 0.4); c.sfx('dramatic', tR + 0.3, 0.4); };

SHOTS.b02 = (c) => { const t = c.t; const tE = at(c, 'E a Camila'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['kaua', 'carmen']); OUT(c, { tod: 'night' }); S(c, 'kaua', U(1.8, 0.42, -1.25), 0, 'sit', 'cry'); S(c, 'carmen', U(2.75, 0, -0.45), -2.4, 'kneel', 'worried', { hold: 'bandage' });
      pan(c, U(-0.4, 1.4, 2.0), U(-0.1, 1.3, 1.7), U(1.5, 0.7, -1.0), null, 44, t0, t1); cardAt(c, t0 + 0.4, '🐍 PICADA DE COBRA', { b: '#ff6b6b', y: 70 }); }],
    [tE, (t0, t1) => { hide(c, ['camila']); const x = lerp(-150, -120, prog(t, t0, t1)); const pl = flyAt(x, 40, { lights: 1 }); OUT(c, { tod: 'night', plane: pl, lamp: 0.2 }); pilot(c, pl, 'drive', 'worried');
      pan(c, [x + 9, 43.5, OUT_STRIP + 10], [x + 8, 43.2, OUT_STRIP + 9], [x, 41.8, OUT_STRIP], null, 40, t0, t1); cardAt(c, t0 + 0.5, '⛽ SÓ UMA TENTATIVA', { b: '#ffd21f', y: 70 }); }]]);
  c.sfx('heartbeat', 0.2, 0.4); c.sfx('engine', tE, 0.35); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 6 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(255,170,90,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Grande Neblina'), tS = at(c, 'Sem sol'); hide(c, ['camila', 'zezinho']); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('street', { tod: 'gray' }); S(c, 'camila', [-1.0, 0, 3.0], PI + 0.3, 'lookup', 'worried'); S(c, 'zezinho', [1.0, 0, 3.4], PI - 0.3, 'lookaround', 'worried');
      pan(c, [2.5, 2.0, 10], [2.0, 1.9, 8.6], [0, 1.4, 2], null, 46, t0, t1); tint(c, 'rgba(170,170,170,.45)'); if (t > tG) title(c, '🌫️ A GRANDE NEBLINA', tG, { bg: '#6a6a7a', top: 740 }); }],
    [tS, (t0, t1) => { c.env('farm', { dead: 1 }); hide(c, ['zezinho']); S(c, 'zezinho', [0, 0, 4], PI, 'kneel', 'sad'); pan(c, [3, 2.4, 10], [2.5, 2.2, 9], [0, 0.8, 3], null, 46, t0, t1); tint(c, 'rgba(150,150,150,.5)'); stampAt(c, tS + 0.3, '🌱 PAROU', { color: '#c8c8c8' }); }]]);
  c.sfx('wind', 0.2, 0.4); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tE = at(c, 'Então um grupo'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { OUT(c, { roos: ROOS }); pan(c, [60, 30, 90], [50, 26, 84], [-10, 4, 0], null, 46, t0, t1); title(c, '☀️ O CÉU CONTINUOU AZUL', 0.5, { bg: '#2e6fb5', top: 740 }); }],
    [tE, (t0, t1) => { const k = prog(t, t0, t1); const xs = [-120, -132, -144, -156, -170].map(x => x + k * 70); OUT(c, { trucks: xs.map((x, i) => [x, OUT_STRIP, PI / 2, i === 4 ? 'train' : (i % 2 ? 'ute' : 'jeep')]) });
      pan(c, [-110, 5, OUT_STRIP + 24], [-96, 4.5, OUT_STRIP + 22], [-150 + k * 70, 1.5, OUT_STRIP], [-140 + k * 70, 1.5, OUT_STRIP], 46, t0, t1); cardAt(c, tE + 0.3, '🇧🇷 300 BRASILEIROS', { b: '#7dff9a', y: 70 }); }]]);
  c.sfx('engine', tE, 0.3); };

SHOTS.b06 = (c) => { const t = c.t; const tQ = at(c, 'quase do tamanho'), tM = at(c, 'mas a maior'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { OUT(c, { roos: hopRoos(t) }); pan(c, [-52, 2.5, 82], [-40, 2.5, 82], [-60 + t * 6, 1.5, 66], [-46 + t * 6, 1.5, 66], 44, t0, t1); title(c, '🦘 OUTBACK', 0.4, { bg: '#c0582a', top: 740 }); }],
    [tQ, (t0, t1) => { OUT(c, { roos: hopRoos(t) }); pan(c, [40, 40, 140], [30, 38, 130], [0, 0, 0], null, 50, t0, t1); tint(c, 'rgba(0,0,0,.25)');
      const k = pop(t, tQ, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:300px;display:flex;justify-content:center;gap:80px;transform:scale(${k})">
        <div style="background:#c0582a;border:6px solid #fff;border-radius:26px;padding:26px 50px;color:#fff;font-weight:900;font-size:56px;text-align:center">🇦🇺 AUSTRÁLIA<br><span style="font-size:72px">7,7 mi km²</span></div>
        <div style="background:#1f8a3a;border:6px solid #fff;border-radius:26px;padding:26px 50px;color:#fff;font-weight:900;font-size:56px;text-align:center">🇧🇷 BRASIL<br><span style="font-size:72px">8,5 mi km²</span></div></div>`);
      if (t > tM) cardAt(c, tM, '🏙️ QUASE TODO MUNDO MORA NO LITORAL', { b: '#9ad8ff', y: 720 }); }]]);
  c.sfx('wind', 0.2, 0.3); };

SHOTS.b07 = (c) => { const t = c.t; const tS = at(c, 'Ela é sagrada'); hide(c, []); noMini(c); OUT(c, { tod: 'dusk', roos: ROOS, lamp: 0 });
  cuts(c, [[0, (t0, t1) => { pan(c, [-20, 3, 62], [-14, 3.2, 66], [OUT_ULURU[0], 150, OUT_ULURU[2]], null, 34, t0, t1); bigAt(c, 0.8, '⛰️ ULURU · 348 m', { y: 200, size: 110 }); }],
    [tS, (t0, t1) => { pan(c, [-10, 2, 80], [-8, 2.2, 84], [OUT_ULURU[0] - 300, 160, OUT_ULURU[2]], null, 22, t0, t1); cardAt(c, tS + 0.2, 'SAGRADA PARA OS POVOS ABORÍGENES', { b: '#ff9a62', y: 820 }); }]]);
  c.sfx('wind', 0.2, 0.3); };

SHOTS.b08 = (c) => { const t = c.t; const tN = at(c, 'E de noite'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['zezinho']); OUT(c, { tod: 'hot' }); S(c, 'zezinho', [2, 0, 6], 0.2, 'wipe', 'tired'); c.frame('zezinho', { yaw: 0.3, d: 3.2, f: 44, t0, t1, to: { d: 2.8 } }); bigAt(c, 0.5, '🌡️ 45 °C', { x: 1450, y: 260, color: '#ff6b3b', glow: 'rgba(255,90,40,.7)' }); }],
    [tN, (t0, t1) => { hide(c, ['kaua']); OUT(c, { tod: 'night', milky: true, fire: 1 }); S(c, 'kaua', [-1, 0, 9], PI, 'lookup', 'happy'); pan(c, [0, 1.2, 14], [0, 1.4, 13.5], [-1, 4, 6], [-1, 40, -40], 50, t0, t1); cardAt(c, tN + 1.5, '🌌 A VIA LÁCTEA INTEIRA', { b: '#c8b8ff', y: 820 }); }]]);
  c.sfx('wind', 0.1, 0.2); c.sfx('crickets', tN, 0.35); };

SHOTS.b09 = (c) => { const t = c.t; const tZ = at(c, 'E o Seu Zezinho'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['camila']); OUT(c, { plane: true }); S(c, 'camila', G(OUT_PARK[0] + 3.2, OUT_PARK[2] + 3.2), 0.9 + PI / 2 + 0.4, 'point', 'happy'); c.frame('camila', { yaw: -0.6, d: 4.6, h: 1.4, f: 44, t0, t1, to: { d: 4.0 } }); cardAt(c, 0.4, '✈️ PILOTO DO PANTANAL', { b: '#9ad8ff', y: 70 }); }],
    [tZ, (t0, t1) => { hide(c, ['zezinho']); OUT(c, { trucks: [[6, 20, PI / 2, 'train']] }); S(c, 'zezinho', [10.5, 0, 23.4], 0.3, 'point', 'happy', { over: { rsx: -2.0 } }); c.frame('zezinho', { yaw: 0.5, d: 5.0, h: 1.6, f: 44, t0, t1, to: { d: 4.4 } }); cardAt(c, tZ + 0.3, '🚛 TREMINHÃO · 30 ANOS', { b: '#ffd21f', y: 70 }); }]]);
  c.sfx('engine', tZ, 0.25); };

SHOTS.b10 = (c) => { const t = c.t; const tK = at(c, 'E o Kauã'), tQ = at(c, 'um filhote'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['carmen']); OUT(c, {}); S(c, 'carmen', DOOR(1), 0, 'wave', 'happy', { hold: 'bandage' }); c.frame('carmen', { yaw: 0.3, d: 3.4, f: 44, t0, t1, to: { d: 3.0 } }); cardAt(c, 0.4, '🩺 DOUTORA CARMEN', { b: '#ff6b6b', y: 70 }); }],
    [tK, (t0, t1) => { hide(c, ['kaua']); const k = prog(t, tQ, c.dur); OUT(c, { joey: { x: 1.2, y: OUT_H(1.2, OUT_STRIP + 1), z: OUT_STRIP + 1, ry: -PI / 2 + 0.3, s: 0.36, hop: 0 } }); S(c, 'kaua', [-0.2, 0, OUT_STRIP + 1.2], PI / 2, 'kneel', 'happy');
      c.frame([0.5, 0, OUT_STRIP + 1], { yaw: 0.2, d: 3.6, h: 0.6, up: 0.4, f: 44, drop: 0.1, t0, t1, to: { d: 3.0 } }); if (t > tQ) cardAt(c, tQ, '🦘 QUINDIM', { b: '#ff9a62', y: 70 }); }]]);
  c.sfx('pop', tK, 0.3); };

// ===================== VANTAGENS =====================
SHOTS.b11 = (c) => { const t = c.t; const tL = at(c, 'Lá, cerca'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { OUT(c, { trucks: [[-12, 4, 0.4, 'jeep']] }); crowdG(c, 10, -24, 20, -6, 2, 0, 'idle'); pan(c, [8, 4, 18], [2, 3.6, 16], [-4, 3, -9], null, 44, t0, t1); title(c, '⛏️ COOBER PEDY', 0.4, { bg: '#c0582a', top: 740 }); cardAt(c, 1.2, '💎 A CIDADE DA OPALA', { b: '#7de0ff', y: 70 }); }],
    [tL, (t0, t1) => { OUT(c, {}); crowdG(c, 10, -24, 20, -6, 2, 0, 'idle'); pan(c, [-22, 6, 22], [-12, 5.5, 22], [-6, 2, -9], [0, 2, -9], 44, t0, t1); bigAt(c, tL + 0.3, '½ MORA DENTRO DO MORRO', { y: 200, size: 100 }); }]]);
  c.sfx('wind', 0.2, 0.2); };

SHOTS.b12 = (c) => { const t = c.t; const tD = at(c, 'Dentro da pedra'), tL = at(c, 'Lá fora'), tN = at(c, 'Na sala'), tV = at(c, 'Assim nasceu'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, []); OUT(c, {}); pan(c, [-4, 1.6, 4], [-4, 1.6, -5], [-4, 1.5, -9], [-4, 1.4, -14], 46, t0, t1); }],
    [tD, (t0, t1) => { hide(c, ['zezinho', 'kaua']); OUT(c, {}); S(c, 'zezinho', U(-0.9, 0, -0.2), 0.4, 'idle', 'happy'); S(c, 'kaua', U(0.7, 0, 0.2), -0.5, 'talk', 'happy'); pan(c, U(0.2, 1.6, 2.7), U(0.0, 1.55, 2.5), U(-0.1, 1.1, -0.4), null, 50, t0, t1); bigAt(c, t0 + 0.3, '🪨 DENTRO: 24 °C', { x: 1430, y: 230, color: '#7dff9a', glow: 'rgba(120,255,160,.6)' }); }],
    [tL, (t0, t1) => { hide(c, []); OUT(c, { tod: 'hot' }); pan(c, [10, 3, 20], [8, 3, 19], [0, 2, 0], null, 44, t0, t1); bigAt(c, t0 + 0.2, '☀️ FORA: 45 °C', { y: 230, color: '#ff6b3b', glow: 'rgba(255,90,40,.7)' }); }],
    [tN, (t0, t1) => { hide(c, ['zezinho']); OUT(c, {}); S(c, 'zezinho', U(-0.5, 0, 0.8), 0.2, 'idle', 'happy', { hold: 'cup' }); c.frame('zezinho', { yaw: 0.1, d: 1.9, f: 46, t0, t1 }); }],
    [tV, (t0, t1) => { hide(c, []); OUT(c, { tod: 'dusk', fire: 1, lamp: 1 }); crowdG(c, 16, -10, 6, 2, 10, PI, 'idle'); WIDE(c, t0, t1); title(c, '🏡 VILA OPALA', tV + 0.1, { bg: '#2a9d8f', top: 740 }); }]]);
  c.sfx('door', tD - 0.1, 0.3); };

SHOTS.b13 = (c) => { const t = c.t; const tA = at(c, 'A água vinha'), tH = at(c, 'e as hortas'); hide(c, []); noMini(c); OUT(c, {});
  cuts(c, [[0, (t0, t1) => { pan(c, [16, 3, 16], [22, 3.5, 18], [30, 1, 2], [34, 1, 2], 44, t0, t1); cardAt(c, 0.5, '⚡ ENERGIA DE SOBRA', { b: '#ffd21f', y: 70 }); }],
    [tA, (t0, t1) => { pan(c, [-8, 3, 22], [-10, 4, 22], [OUT_TANK[0] + 4, 7, OUT_TANK[2]], [OUT_TANK[0] + 4, 8, OUT_TANK[2]], 44, t0, t1); cardAt(c, tA + 0.3, '💧 POÇO + MOINHO', { b: '#9ad8ff', y: 70 }); c.sfx('water', tA, 0.3); }],
    [tH, (t0, t1) => { crowdG(c, 4, -38, -26, 6, 12, 0.5, 'crouch'); pan(c, [-20, 2.0, 18], [-22, 1.9, 17], [-32, 0.5, 9], null, 44, t0, t1); cardAt(c, tH + 0.3, '🥬 HORTAS NA SOMBRA', { b: '#7dff9a', y: 70 }); }]]);
};

SHOTS.b14 = (c) => { const t = c.t; const tC = at(c, 'Como o Quindim'), tL = at(c, 'e levava'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, []); OUT(c, { roos: [[-2, 8, 0.3, 0, 1.2]], joey: { x: -1.75, y: 0.86, z: 8.35, ry: 0.3, s: 0.12, bag: false, look: -0.3 } }); pan(c, [0.6, 1.6, 11.5], [0.2, 1.5, 10.8], [-1.8, 1.0, 8.2], null, 40, t0, t1); cardAt(c, 0.4, '🍬 DO TAMANHO DE UMA JUJUBA', { b: '#ff9a62', y: 70 }); }],
    [tC, (t0, t1) => { hide(c, ['kaua']); const k = prog(t, t0, t1); const p = [lerp(-6, 4, k), 0, 6]; OUT(c, { joey: bagOf(p, PI / 2) }); S(c, 'kaua', p, PI / 2, 'walk', 'happy'); c.frame('kaua', { yaw: -0.5, d: 3.0, h: 0.9, f: 42, t0, t1 }); if (t > tL) cardAt(c, tL, '👜 A BOLSA DE PANO', { b: '#ffd21f', y: 70 }); }]]);
  c.sfx('pop', tC, 0.3); };

SHOTS.b15 = (c) => { const t = c.t; const tN = at(c, 'Na vila'); hide(c, ['kaua']); noMini(c); OUT(c, {});
  S(c, 'kaua', U(-2.4, 0, -1.4), PI, 'talk', 'happy', { hold: 'mic' });
  cuts(c, [[0, (t0, t1) => { pan(c, U(0.2, 1.4, 1.6), U(0.0, 1.3, 1.2), U(-2.4, 1.0, -2.2), null, 44, t0, t1); cardAt(c, 0.4, '📻 ESCOLA DO AR · 1951', { b: '#9ad8ff', y: 70 }); }],
    [tN, (t0, t1) => { c.frame('kaua', { yaw: -0.6, d: 2.2, h: 0.9, f: 42, t0, t1 }); c.bubble(c.CH.kaua, 'Câmbio! Aqui é o Kauã, da Vila Opala!', tN + 0.3, c.dur); }]]);
  c.sfx('radio', 0.3, 0.35); };

SHOTS.b16 = (c) => { const t = c.t; const tN = at(c, 'Na Vila Opala'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['camila', 'carmen']); OUT(c, { plane: true }); const k = prog(t, t0, t1); S(c, 'camila', G(lerp(-22, -27, k), lerp(20, 24, k)), -0.9 - PI / 2 + 0.5, 'walk', 'happy'); S(c, 'carmen', G(lerp(-20.5, -25.5, k), lerp(21.5, 25.5, k)), -0.9 - PI / 2 + 0.5, 'walk', 'happy', { hold: 'bag' });
      pan(c, [-14, 2.2, 32], [-16, 2.2, 32], [-26, 1.4, 23], null, 44, t0, t1); cardAt(c, 0.4, '🩺✈️ MÉDICOS VOADORES · 1928', { b: '#ff6b6b', y: 70 }); }],
    [tN, (t0, t1) => { hide(c, []); const u = prog(t, t0, t1); const x = lerp(-60, 70, u), y = Math.max(0, (x - 0) * 0.18); OUT(c, { plane: flyAt(x, y, { rx: y > 0 ? -0.12 : 0 }) }); pan(c, [10, 2, OUT_STRIP + 22], [12, 2.5, OUT_STRIP + 22], [x, y + 1.5, OUT_STRIP], null, 44, t0, t1); cardAt(c, tN + 0.4, '✈️ A PILOTO DA DOUTORA', { b: '#ffd21f', y: 70 }); c.sfx('engine', tN, 0.4); }]]);
};

// ===================== PREÇO =====================
SHOTS.b17 = (c) => { const t = c.t; const tC = at(c, 'De carro'), tA = at(c, 'De avião'); hide(c, []); noMini(c); OUT(c, { tod: 'dusk' });
  pan(c, [-60, 10, 60], [-50, 9, 58], [60, 2, 30], null, 46);
  const k = pop(t, 0.4, 0.3) || 1; c.ui(`<div class="abs" style="left:260px;right:260px;top:120px;height:180px;transform:scale(${t > 0.4 ? k : 0})">
    <div class="abs" style="left:0;top:40px;font-size:70px">🏡</div><div class="abs" style="right:0;top:40px;font-size:70px">🏥</div>
    <div class="abs" style="left:120px;right:120px;top:84px;height:10px;background:repeating-linear-gradient(90deg,#fff 0 30px,transparent 30px 50px)"></div>
    <div class="abs" style="left:0;right:0;top:0;text-align:center;font-size:58px;font-weight:900;color:#fff;text-shadow:0 4px 0 #000">300 km</div></div>`);
  if (t > tC) cardAt(c, tC, '🚙 1 DIA INTEIRO', { b: '#ff6b6b', y: 420, x: 640 }); if (t > tA) cardAt(c, tA, '✈️ 1 HORA', { b: '#7dff9a', y: 420, x: 1280 }); };

SHOTS.b18 = (c) => { const t = c.t; const tE = at(c, 'Elas se escondem'); hide(c, []); noMini(c); const k = prog(t, tE, c.dur);
  const sx = OUT_WOOD[0] + lerp(3.2, 0.6, t < tE ? 0 : k), sz = OUT_WOOD[2] + 1.6 - (t < tE ? 0 : k) * 1.3; OUT(c, { snake: { x: sx, z: sz, ry: -PI / 2 - 0.4, s: 1.4 } });
  cuts(c, [[0, (t0, t1) => { pan(c, [sx - 1.4, 0.5, sz + 2.2], [sx - 1.2, 0.45, sz + 1.9], [sx + 0.3, 0.1, sz], null, 40, t0, t1); cardAt(c, 0.4, '🐍 COBRA-MARROM', { b: '#ff6b6b', y: 70 }); }],
    [tE, (t0, t1) => { pan(c, [OUT_WOOD[0] - 3, 1.2, OUT_WOOD[2] + 4.2], [OUT_WOOD[0] - 2.6, 1.1, OUT_WOOD[2] + 3.8], [OUT_WOOD[0] + 0.6, 0.3, OUT_WOOD[2] + 0.5], null, 42, t0, t1); cardAt(c, tE + 0.3, '🪵 LENHA · 🪨 PEDRA · 🥫 LATA', { b: '#ffd21f', y: 70 }); }]]);
  c.sfx('rustle', 0.3, 0.4); };

SHOTS.b19 = (c) => { const t = c.t; const tR = at(c, 'de noite, ninguém'); hide(c, []); noMini(c); OUT(c, { tod: 'dusk', lamp: 1 });
  pan(c, [-4, 1.7, -3.2], [-4, 1.7, -4.4], [-4, 1.6, -9.5], null, 44);
  if (t > tR) cardAt(c, tR, '🔦 DE NOITE, NINGUÉM MEXE<br>NA LENHA SEM LANTERNA', { b: '#ffd21f', y: 600, size: 56 }); c.sfx('page', tR, 0.3); };

// ===================== CLÍMAX =====================
SHOTS.b20 = (c) => { const t = c.t; const tE = at(c, 'se escondeu'), tK = at(c, 'E o Kauã'), tS = at(c, 'sem lanterna'); noMini(c); hide(c, ['kaua']);
  const NI = { tod: 'night', fire: 1, lamp: 1 };
  cuts(c, [[0, (t0, t1) => { const p = [1.5, 0, 6.5]; const u = prog(t, 0.6, tE); const jx = lerp(p[0] + 0.25, OUT_WOOD[0] - 1.2, u), jz = lerp(p[2], OUT_WOOD[2] + 0.4, u);
      OUT(c, Object.assign({}, NI, { joey: t < 0.6 ? bagOf(p, PI / 2) : { x: jx, z: jz, ry: PI / 2 - 0.3, s: 0.36, hop: u < 1 ? 1 : 0 } })); S(c, 'kaua', p, PI / 2, t < 0.6 ? 'idle' : 'point', t < 0.6 ? 'happy' : 'surprised');
      pan(c, [2.5, 1.8, 12.5], [3.2, 1.8, 12], [4, 0.6, 6], null, 44, t0, t1); }],
    [tK, (t0, t1) => { const u = prog(t, t0, t1); const p = [lerp(2, OUT_WOOD[0] - 1.6, u), 0, lerp(6.5, OUT_WOOD[2] + 0.8, u)]; OUT(c, Object.assign({}, NI, { joey: { x: OUT_WOOD[0] + 1.3, z: OUT_WOOD[2] - 0.6, ry: 0, s: 0.36 } })); S(c, 'kaua', p, PI / 2 - 0.5, 'run', 'worried');
      c.frame('kaua', { yaw: -0.4, d: 3.6, h: 0.9, f: 44, t0, t1 }); if (t > tS) stampAt(c, tS, '🔦❌ SEM LANTERNA', { color: '#ff3b30', top: 140, size: 70 }); }]]);
  c.sfx('crickets', 0.1, 0.3); c.sfx('footsteps', tK, 0.4); };

SHOTS.b21 = (c) => { const t = c.t; const tU = at(c, 'Uma cobra'); noMini(c); hide(c, ['kaua']); const tH = 0.25;
  const st = t < tH ? 0 : clamp((t - tH) / 0.15) * (1 - prog(t, tH + 0.4, tH + 0.9));
  OUT(c, { tod: 'night', fire: 1, lamp: 1, snake: { x: OUT_WOOD[0] - 1.3, z: OUT_WOOD[2] + 1.7, ry: -PI / 2 - 0.2, s: 1.3, strike: st }, joey: { x: OUT_WOOD[0] + 1.3, z: OUT_WOOD[2] - 0.6, ry: 0, s: 0.36 } });
  S(c, 'kaua', [OUT_WOOD[0] - 2.4, 0, OUT_WOOD[2] + 1.6], PI / 2 - 0.2, t < tH ? 'crouch' : 'hurt', t < tH ? 'worried' : 'cry');
  cuts(c, [[0, (t0, t1) => { pan(c, [OUT_WOOD[0] - 1.2, 1.2, OUT_WOOD[2] + 5.0], [OUT_WOOD[0] - 1.3, 1.1, OUT_WOOD[2] + 4.6], [OUT_WOOD[0] - 1.9, 0.5, OUT_WOOD[2] + 1.6], null, 42, t0, t1); if (t > tH && t < tH + 0.25) c.flash('#fff', 0.5 * (1 - (t - tH) / 0.25)); }],
    [tU, (t0, t1) => { c.frame('kaua', { yaw: 0.2, d: 2.6, h: 0.8, f: 42, t0, t1 }); stampAt(c, tU + 0.2, '🐍 PICADA!', { color: '#ff3b30', top: 720, size: 70 }); }]]);
  c.sfx('ouch', tH, 0.5); c.sfx('dramatic', tH + 0.1, 0.4); };

SHOTS.b22 = (c) => { const t = c.t; const tM = at(c, 'Mas avisou'); noMini(c); hide(c, ['kaua', 'carmen']);
  OUT(c, { tod: 'night', fire: 1, lamp: 1, joey: { x: OUT_WOOD[0] - 0.4, z: OUT_WOOD[2] + 2.2, ry: -2.2, s: 0.36 } }); const K = [OUT_WOOD[0] - 2.4, 0.05, OUT_WOOD[2] + 1.6];
  S(c, 'kaua', K, 0.3, 'floor', 'cry'); S(c, 'carmen', [K[0] + 0.75, 0, K[2] + 0.45], -PI / 2 - 0.3, 'kneel', 'worried', { hold: t < tM ? 'bandage' : null });
  cuts(c, [[0, (t0, t1) => { pan(c, [K[0] + 0.6, 1.3, K[2] + 3.6], [K[0] + 0.5, 1.2, K[2] + 3.2], [K[0] + 0.4, 0.5, K[2] + 0.2], null, 44, t0, t1); cardAt(c, 0.6, '🩹 PRIMEIROS SOCORROS · NÃO SE MEXER', { b: '#ffd21f', y: 70, size: 44 }); }],
    [tM, (t0, t1) => { c.frame('carmen', { yaw: 0.2, d: 2.4, h: 1.0, f: 42, t0, t1 }); cardAt(c, tM + 0.3, '💉 SORO SÓ NO HOSPITAL · 300 km', { b: '#ff6b6b', y: 70 }); }]]);
  c.sfx('footsteps', 0.1, 0.4); c.sfx('heartbeat', tM, 0.4); };

SHOTS.b23 = (c) => { const t = c.t; const tD = at(c, 'Decolou'), tU = at(c, 'Uma hora'), tM = at(c, 'Mas a pista'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['camila']); OUT(c, { tod: 'night', plane: { x: OUT_PARK[0], y: 0, z: OUT_PARK[2], ry: 0.9, lights: 1, spin: 1 } }); const k = prog(t, t0, t1); S(c, 'camila', G(lerp(-20, -26.5, k), lerp(20, 23.8, k)), -0.9 - PI / 2 + 0.5, 'run', 'angry'); pan(c, [-14, 2.0, 31], [-15, 2.0, 31], [-26, 1.5, 24], null, 44, t0, t1); }],
    [tD, (t0, t1) => { hide(c, []); const u = prog(t, t0, t1); const x = lerp(-50, 90, u), y = Math.max(0, x * 0.2); OUT(c, { tod: 'night', plane: flyAt(x, y, { lights: 1, rx: y > 0 ? -0.12 : 0 }) }); pan(c, [10, 2, OUT_STRIP + 24], [14, 3, OUT_STRIP + 24], [x, y + 1.5, OUT_STRIP], null, 44, t0, t1); if (t > tU) cardAt(c, tU, '⏱️ 1h IDA + 1h VOLTA', { b: '#ffd21f', y: 70 }); }],
    [tM, (t0, t1) => { hide(c, []); OUT(c, { tod: 'night', lamp: 0.3 }); pan(c, [-100, 2.0, OUT_STRIP + 2], [-92, 2.0, OUT_STRIP + 2], [20, 0.6, OUT_STRIP], null, 44, t0, t1); stampAt(c, tM + 0.3, '⚫ NENHUMA LUZ', { color: '#ff3b30' }); }]]);
  c.sfx('engine', tD, 0.45); };

SHOTS.b24 = (c) => { const t = c.t; const tU = at(c, 'Uma vez'), tP = at(c, 'numa pista'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['zezinho']); OUT(c, { tod: 'night', fire: 1, lamp: 1, trucks: [[6, 20, PI / 2, 'train']] }); S(c, 'zezinho', [8, 0, 24.4], PI / 2 + 0.4, 'think', 'worried'); c.frame('zezinho', { yaw: 0.2, d: 3.0, f: 44, t0, t1, to: { d: 2.6 } }); }],
    [tU, (t0, t1) => { hide(c, []); OUT(c, { tod: 'night', trucks: LINE(10), beams: 1, plane: flyAt(lerp(-120, -60, prog(t, t0, t1)), lerp(14, 4, prog(t, t0, t1)), { lights: 1 }) }); pan(c, [-150, 8, OUT_STRIP + 4], [-140, 7, OUT_STRIP + 4], [0, 0, OUT_STRIP], null, 44, t0, t1); sepia(c, '🌾 MATO GROSSO, ANOS ATRÁS'); if (t > tP) cardAt(c, tP, '🚚💡 FAROL DE CAMINHÃO', { b: '#ffd21f', y: 820 }); }]]);
  c.sfx('swoosh', tU, 0.4); };

SHOTS.b25 = (c) => { const t = c.t; const tJ = at(c, 'Jipes'), tF = at(c, 'com os faróis'); noMini(c);
  const L = LINE(14); const n = Math.round(lerp(0, 14, prog(t, tJ, tF))); const bm = t > tF ? clamp((t - tF) / 0.6) : 0;
  cuts(c, [[0, (t0, t1) => { hide(c, ['zezinho']); OUT(c, { tod: 'night', fire: 1, lamp: 1 }); S(c, 'zezinho', [-2, 0, 12], PI, 'shout', 'angry'); crowdG(c, 20, -12, 8, 0, 9, 0, 'idle', 'worried'); c.frame('zezinho', { yaw: 0.3, d: 3.4, f: 44, t0, t1 }); }],
    [tJ, (t0, t1) => { hide(c, []); OUT(c, { tod: 'night', trucks: L.slice(0, Math.max(n, bm > 0 ? 14 : 0)), beams: bm }); pan(c, [-130, 14, OUT_STRIP - 4], [-124, 12, OUT_STRIP - 2], [10, 0, OUT_STRIP], null, 46, t0, t1); crowdG(c, 14, -90, 60, OUT_STRIP - 14, OUT_STRIP - 12, PI / 2, 'walk', 'worried'); if (t > tF) cardAt(c, tF + 0.2, '💡 FARÓIS LIGADOS', { b: '#ffd21f', y: 70 }); }]]);
  c.sfx('engine', tJ, 0.4); c.sfx('click', tF, 0.4); };

SHOTS.b26 = (c) => { const t = c.t; const tC = at(c, 'um corredor'), tE = at(c, 'Ela desceu'), tP = at(c, 'e pousou'); noMini(c); const L = LINE(14);
  cuts(c, [[0, (t0, t1) => { const x = lerp(-320, -250, prog(t, t0, t1)), y = 70; const pl = flyAt(x, y, { lights: 1, rx: 0.08 }); OUT(c, { tod: 'night', trucks: L, beams: 1, plane: pl }); hide(c, ['camila']); pilot(c, pl, 'drive', t > tC ? 'happy' : 'worried');
      pan(c, [x - 18, y + 9, OUT_STRIP + 6], [x - 18, y + 9, OUT_STRIP + 6], [-30, 0, OUT_STRIP], [-20, 0, OUT_STRIP], 46, t0, t1); if (t > tC) title(c, '✨ UM CORREDOR DE LUZ', tC, { bg: '#e8a020', top: 740 }); }],
    [tE, (t0, t1) => { hide(c, []); const u = prog(t, t0, tP + 0.8); const x = lerp(-150, -30, u), y = Math.max(0, lerp(26, -4, u)); OUT(c, { tod: 'night', trucks: L, beams: 1, plane: flyAt(x, y, { lights: 1, rx: y > 0 ? 0.08 : 0 }) }); crowdG(c, 12, -40, 0, OUT_STRIP - 22, OUT_STRIP - 19, 0, t > tP ? 'cheer' : 'lookup', t > tP ? 'happy' : 'worried');
      pan(c, [-6, 5, OUT_STRIP - 30], [-8, 5, OUT_STRIP - 30], [x, y + 1, OUT_STRIP], null, 44, t0, t1); if (t > tP + 0.3) stampAt(c, tP + 0.3, '✅ POUSOU!', { color: '#7dff9a', top: 120 }); }]]);
  c.sfx('engine', 0.1, 0.4); c.sfx('cheer', tP + 0.3, 0.5); };

SHOTS.b27 = (c) => { const t = c.t; const tM = at(c, 'mas de manhã'), tE = at(c, 'E o Quindim'); noMini(c);
  cuts(c, [[0, (t0, t1) => { hide(c, ['kaua', 'carmen']); OUT(c, { lampIn: 0.6 }); S(c, 'kaua', U(1.8, 0.42, -1.25), 0, 'sit', 'tired'); S(c, 'carmen', U(2.75, 0, -0.45), -2.4, 'kneel', 'worried', { hold: 'needle' });
      pan(c, U(-0.4, 1.4, 2.0), U(-0.1, 1.3, 1.7), U(1.5, 0.7, -1.0), null, 44, t0, t1); cardAt(c, 0.5, '💉 O SORO', { b: '#9ad8ff', y: 70 }); }],
    [tM, (t0, t1) => { hide(c, ['kaua', 'carmen', 'camila']); OUT(c, { joey: { x: OUT_IN[0] + 0.7, y: 0.2, z: -2.5, ry: 0.4, s: 0.3, bag: true } }); S(c, 'kaua', U(1.8, 0.42, -1.25), 0.1, 'sit', 'happy', { hold: 'cup' }); S(c, 'carmen', U(2.7, 0, -0.4), -2.4, 'idle', 'happy'); S(c, 'camila', U(0.4, 0, -1.9), 1.14, 'clap', 'happy');
      pan(c, U(-0.4, 1.5, 2.4), U(-0.2, 1.4, 2.0), U(1.4, 0.8, -1.4), null, 44, t0, t1); stampAt(c, tM + 0.3, '☕ BOM DIA!', { color: '#7dff9a', top: 780 }); }],
    [tE, (t0, t1) => { hide(c, []); OUT(c, { joey: { x: OUT_IN[0] + 0.7, y: 0.2, z: -2.5, ry: 0.4, s: 0.3, bag: true } }); pan(c, U(0.4, 1.0, -0.2), U(0.5, 0.95, -0.5), U(0.7, 0.3, -2.5), null, 40, t0, t1); }]]);
  c.sfx('aww', tE, 0.4); };

// ===================== FINAL =====================
SHOTS.b28 = (c) => { const t = c.t; const tR = at(c, 'E a regra'), tN = at(c, 'no deserto'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { OUT(c, { tod: 'dusk', lights: prog(t, 0.3, 2.5), plane: true }); crowdG(c, 8, -40, 0, OUT_STRIP - 13, OUT_STRIP - 10, 0, 'idle'); pan(c, [-110, 3, OUT_STRIP - 6], [-100, 3, OUT_STRIP - 6], [20, 0.5, OUT_STRIP], null, 44, t0, t1); }],
    [tR, (t0, t1) => { OUT(c, { tod: 'dusk', lamp: 1 }); pan(c, [-4, 1.7, -3.2], [-4, 1.7, -4.2], [-4, 1.6, -9.5], null, 44, t0, t1);
      cardAt(c, 0.0 + tR, '🔦 DE NOITE, NINGUÉM MEXE<br>NA LENHA SEM LANTERNA', { b: '#ffd21f', y: 380, size: 48 }); if (t > tN) cardAt(c, tN, '💛 NO DESERTO, NINGUÉM FICA<br>NO ESCURO SOZINHO', { b: '#7dff9a', y: 640, size: 52 }); }]]);
  c.sfx('twinkle', tN, 0.4); };

SHOTS.b29 = (c) => { const t = c.t; const tS = at(c, 'só pra dizer'); noMini(c); const L = LINE(14);
  const u = prog(t, 0, c.dur * 0.8); const x = lerp(-160, -40, u), y = Math.max(0, lerp(22, -3, u));
  hide(c, ['kaua', 'zezinho', 'carmen']); OUT(c, { tod: 'night', trucks: L, beams: 1, lights: 1, plane: flyAt(x, y, { lights: 1 }) });
  S(c, 'kaua', [-14, 0, OUT_STRIP - 12], PI / 2 - 0.4, 'wave', 'happy'); S(c, 'zezinho', [-15.5, 0, OUT_STRIP - 12.6], PI / 2 - 0.4, 'wave', 'happy'); S(c, 'carmen', [-12.6, 0, OUT_STRIP - 12.8], PI / 2 - 0.4, 'clap', 'happy');
  crowdG(c, 14, -40, 20, OUT_STRIP - 15, OUT_STRIP - 13, 0, 'wave', 'happy', 0);
  pan(c, [-6, 2.4, OUT_STRIP - 20], [-8, 2.6, OUT_STRIP - 20], [-30, 2, OUT_STRIP - 4], [-40, 3, OUT_STRIP], 44);
  if (t > tS) title(c, '👋 BEM-VINDO!', tS, { bg: '#2a9d8f', top: 80 }); c.sfx('engine', 0.1, 0.3); };

SHOTS.b30 = (c) => { const t = c.t; hide(c, ['camila', 'zezinho', 'carmen', 'kaua']); noMini(c); c.env('outro', {});
  S(c, 'camila', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'zezinho', [-0.8, 0, -0.3], 0.1, 'wave', 'happy'); S(c, 'carmen', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'kaua', [2.3, 0, 0.2], -0.2, 'cheer', 'happy');
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
