// LONGO: "E se a humanidade tivesse que recomeçar nos Alpes?" — palito, 1920x1080.
// Cenário novo: 'alpes' (engine/envs39.js): Vila Edelvais no vale, encosta com floresta e o CORREDOR sem árvores (x≈18), pé do corredor ALP_RUN,
// igreja de pedra (porta ALP_DOOR, sino na torre), roda d'água, vacas, cachorra São Bernardo {dog}, avalanche {crack, aval, debris, probes, hole, plant},
// interior da igreja em ALP_IN (x=300). Reaproveita: `street` + `farm {dead}` (Grande Fervura), `void`, `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { ALP_CX, ALP_RUN, ALP_CHURCH, ALP_DOOR, ALP_SIGN, ALP_IN, ALP_H } from '/engine/envs39.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  carolina: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffffff, shorts: 0x2b2d42, hair: 'lia', scale: 0.96 },
  agenor: { style: 'palito', ...P0, shirt: 0x3a6ab8, trim: 0xf2c200, shorts: 0x3a3a4a, hair: 'old', cap: 0x6a3a1a },
  marlene: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0x2a9d8f, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  heitor: { style: 'palito', ...P0, shirt: 0xf2a020, trim: 0x2e6fb5, shorts: 0x2b2d42, cap: 0x2a9d8f, scale: 0.64 },
  otzi: { style: 'palito', ...P0, shirt: 0x7a5a3a, trim: 0x5a4028, shorts: 0x5a4028, scale: 0.95 },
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
const G = (x, z, dy = 0) => [x, ALP_H(x, z) + dy, z];
const U = (x, y, z) => [ALP_IN[0] + x, y, ALP_IN[2] + z];
const ALP = (c, p = {}) => c.env('alpes', p);
const crowdG = (c, n, x0, x1, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); c.mini(i0 + i, { p: G(x, z), ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
// altura do monte de neve da avalanche (debris 0..1)
const MH = (x, z, db = 1) => db * 2.4 * Math.sqrt(Math.max(0, 1 - ((x - ALP_CX) / 9) ** 2 - ((z + 9) / 11) ** 2));
const BUR = [16.6, -8.2];                         // onde o Heitor fica soterrado
const WIDE = (c, t0, t1, o = {}) => pan(c, [6, 16, 58], [4, 14, 50], [6, 14, -40], [6, 13, -40], 46, t0, t1);
const TOP = ALP_H(ALP_CX, -120);
const SUM = { tod: 'summer' };
const cows = (t, w = 0) => [[-20, 30, 2.4, w], [-14, 34, 2.0, w], [-26, 38, 2.7, w], [-8, 40, 2.2, w], [-18, 44, 2.5, w], [-30, 26, 2.9, w]].map(([x, z, ry, wk]) => [x - (wk ? t * 1.0 * Math.sin(ry) : 0), z - (wk ? t * 1.0 * Math.cos(ry) : 0), ry, wk]);

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tE = at(c, 'dá um estalo'), tR = at(c, 'e um rio branco'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, snowAt: [ALP_CX, TOP - 5, -100] }); pan(c, [ALP_CX - 36, 34, -8], [ALP_CX - 32, 36, -14], [ALP_CX, TOP - 6, -112], null, 44, t0, t1); fic(c); }],
    [tE, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: ease.oo(prog(t, tE, tE + 0.6)), snowAt: [ALP_CX, TOP - 5, -100] }); pan(c, [ALP_CX - 24, TOP + 12, -94], [ALP_CX - 22, TOP + 11, -98], [ALP_CX, TOP, -120], null, 40, t0, t1); c.shake(0.15 * (1 - prog(t, tE, tE + 0.8))); }],
    [tR, (t0, t1) => { const a = prog(t, t0, t1) * 0.45; ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: 1, aval: a }); pan(c, [ALP_CX - 70, 50, -20], [ALP_CX - 66, 46, -24], [ALP_CX, 50, -90], [ALP_CX, 40, -70], 42, t0, t1); stampAt(c, tR + 0.6, '⚠️ AVALANCHE', { color: '#ff3b30', top: 760 }); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('wind', 0.1, 0.5); c.sfx('crash', tE, 0.5); c.sfx('dramatic', tR + 0.2, 0.45); };

SHOTS.b02 = (c) => { const t = c.t; const tE = at(c, 'E a neve desce'); hide(c, ['heitor']); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: 1, aval: 0.45 + prog(t, 0, tE) * 0.1, snowAt: [16, 0, -4] }); S(c, 'heitor', [16, 0, -4], PI - 0.6, 'lookaround', 'scared', { hold: 'light' }); c.torch([16, 1.4, -4.6], [15, 0, -9], 40);
      c.frame('heitor', { yaw: 0.4, d: 3.2, h: 0.9, f: 44, to: { d: 2.8 } }); c.bubble(c.CH.heitor, 'Polenta! Polenta!', 0.6, tE - 0.2); }],
    [tE, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: 1, aval: 0.55 + prog(t, t0, t1) * 0.25, snowAt: [16, 0, -4] }); S(c, 'heitor', [16, 0, -4], PI, 'lookup', 'scared', { hold: 'light' });
      pan(c, [17, 1.0, 3], [16.8, 1.0, 2.4], [17, 14, -50], [17, 12, -40], 50, t0, t1); cardAt(c, tE + 0.4, '🚗💨 MAIS RÁPIDO QUE UM CARRO', { b: '#ff6b6b', y: 70 }); }]]);
  c.sfx('wind', 0.1, 0.4); c.sfx('heartbeat', tE, 0.45); c.sfx('riser', tE + 0.2, 0.3); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 5 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,190,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Grande Fervura'), tN = at(c, 'Nas planícies'); hide(c, ['carolina', 'agenor']); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('street', { tod: 'day' }); S(c, 'carolina', [-1.0, 0, 3.0], PI + 0.3, 'wipe', 'tired'); S(c, 'agenor', [1.0, 0, 3.4], PI - 0.3, 'tired', 'tired');
      pan(c, [2.5, 2.0, 10], [2.0, 1.9, 8.6], [0, 1.4, 2], null, 46, t0, t1); tint(c, 'rgba(255,120,30,.28)'); if (t > tG) title(c, '🔥 A GRANDE FERVURA', tG, { bg: '#e85d04', top: 740 }); }],
    [tN, (t0, t1) => { c.env('farm', { dead: 1 }); hide(c, ['agenor']); S(c, 'agenor', [0, 0, 4], PI, 'kneel', 'sad'); pan(c, [3, 2.4, 10], [2.5, 2.2, 9], [0, 0.8, 3], null, 46, t0, t1); tint(c, 'rgba(255,110,20,.3)'); bigAt(c, tN + 0.3, '🌡️ 50 °C', { color: '#ff7b00', glow: 'rgba(255,80,0,.7)' }); }]]);
  c.sfx('wind', 0.2, 0.3); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tE = at(c, 'Então um grupo'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [-60, 60, 120], [-50, 56, 110], [10, 30, -120], null, 46, t0, t1); title(c, '❄️ QUANTO MAIS ALTO, MAIS FRIO', 0.5, { bg: '#2e6fb5', top: 760 }); }],
    [tE, (t0, t1) => { const k = prog(t, t0, t1); ALP(c, { tod: 'day' }); for (let i = 0; i < 26; i++) { const z = 58 - k * 12 + (i % 13) * 2.4, x = -2 + ((i / 13) | 0) * 1.6 + Math.sin(i) * 0.3; c.mini(i, { p: G(x, z), ry: PI, a: 'walk', e: 'happy', s: i % 4 === 0 ? 0.62 : 0.95 }); }
      pan(c, [10, 6, 80], [9, 5.5, 74], [0, 2, 50], [0, 2, 44], 46, t0, t1); cardAt(c, tE + 0.3, '🇧🇷 200 BRASILEIROS', { b: '#7dff9a', y: 70 }); }]]);
  c.sfx('wind', 0.1, 0.25); };

SHOTS.b06 = (c) => { const t = c.t; const tM = at(c, 'O pico mais alto'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [-200, 120, 60], [-120, 120, 60], [0, 120, -320], [40, 120, -320], 46, t0, t1); title(c, '🏔️ OS ALPES', 0.3, { bg: '#2e6fb5', top: 760 }); cardAt(c, 1.6, '1.200 km · 8 PAÍSES', { y: 70 }); }],
    [tM, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [10, 140, -40], [20, 150, -60], [60, 280, -360], [60, 300, -360], 42, t0, t1); bigAt(c, tM + 0.6, '⛰️ 4.806 m', { y: 860, color: '#fff', glow: 'rgba(120,190,255,.8)' }); cardAt(c, tM + 0.3, 'MONTE BRANCO', { y: 70, b: '#9ad0ff' }); }]]);
  c.sfx('wind', 0.1, 0.3); };

SHOTS.b07 = (c) => { const t = c.t; const tE = at(c, 'era o'), tS = at(c, 'Ele usava'); noMini(c);
  const z = -142, x = ALP_CX, y = ALP_H(x, z);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day', snowfall: 0 }); hide(c, ['carolina', 'agenor', 'otzi']); S(c, 'otzi', [x, y + 0.12, z], PI / 2, 'lie', 'deadpan', { rx: PI / 2 }); S(c, 'carolina', [x - 1.6, y, z + 2.2], PI - 0.5, 'point', 'surprised'); S(c, 'agenor', [x + 1.2, y, z + 2.6], PI + 0.4, 'shout', 'scared');
      pan(c, [x - 4, y + 3.2, z + 9], [x - 3.4, y + 2.8, z + 8], [x, y + 0.6, z], null, 44, t0, t1); sepia(c, '1991'); }],
    [tE, (t0, t1) => { ALP(c, { tod: 'day', snowfall: 0 }); hide(c, ['otzi']); S(c, 'otzi', [x, y + 0.12, z], PI / 2, 'lie', 'deadpan', { rx: PI / 2 }); pan(c, [x + 1.0, y + 2.6, z + 5.0], [x + 1.1, y + 2.3, z + 4.4], [x + 0.8, y + 0.3, z], null, 44, t0, t1);
      cardAt(c, tE + 0.3, '🧊 ÖTZI · HÁ 5.300 ANOS', { y: 70, b: '#9ad0ff' }); if (t > tS) stampAt(c, tS + 0.2, '🥾 FENO NO SAPATO · 61 TATUAGENS', { size: 60, color: '#ffd21f' }); }]]);
  c.sfx('wind', 0.1, 0.3); c.sfx('dramatic', tE, 0.35); };

SHOTS.b08 = (c) => { const t = c.t; const tA = at(c, 'E o Seu Agenor'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day', probes: [[12, 30, -0.2]] }); hide(c, ['carolina']); S(c, 'carolina', [11.3, 0, 30], PI / 2 + 0.4, 'point', 'happy');
      c.frame('carolina', { yaw: -0.4, d: 4.2, h: 1.3, f: 44, to: { d: 3.6 } }); cardAt(c, 0.5, '❄️ CAROLINA · ESTUDA NEVE E AVALANCHES', { y: 70, b: '#9ad0ff' }); }],
    [tA, (t0, t1) => { ALP(c, { tod: 'day' }); hide(c, ['agenor']); S(c, 'agenor', [-3, 0, 25], 0.3, 'talk', 'happy', { hold: 'bread' });
      c.frame('agenor', { yaw: 0.4, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, tA + 0.3, '🧀 SEU AGENOR · 40 ANOS DE QUEIJO CANASTRA', { y: 70, size: 46 }); }]]);
};

SHOTS.b09 = (c) => { const t = c.t; const tH = at(c, 'E o Heitor'), tP = at(c, 'uma filhote'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); hide(c, ['marlene']); S(c, 'marlene', [2, 0, 9.5], -0.4, 'idle', 'happy', { hold: 'bandage' });
      c.frame('marlene', { yaw: 0.3, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, 0.4, '🩺 DOUTORA MARLENE', { y: 70, b: '#7dff9a' }); }],
    [tH, (t0, t1) => { ALP(c, { tod: 'day' }); hide(c, ['heitor']); S(c, 'heitor', [2, 0, 12], 0.2, t < tP ? 'wave' : 'hold', 'happy', { hold: t < tP ? null : 'dog' });
      c.frame('heitor', { yaw: 0.2, d: 2.8, h: 0.9, f: 44, to: { d: 2.4 } }); cardAt(c, tH + 0.3, '👦 HEITOR, 10 ANOS', { y: 70 }); if (t > tP) stampAt(c, tP + 0.2, '🐶 POLENTA', { color: '#ffd21f' }); }]]);
  c.sfx('pop', tP, 0.3); };

// ===================== VANTAGENS =====================
SHOTS.b10 = (c) => { const t = c.t; const tT = at(c, 'telhado bem inclinado'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); crowdG(c, 14, -10, 14, 6, 14, PI, (i) => i % 2 ? 'walk' : 'idle'); WIDE(c, t0, t1); title(c, '🏔️ VILA EDELVAIS', 0.5, { bg: '#2a9d8f', top: 760 }); }],
    [tT, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [-1, 4.2, 9], [-2, 4.6, 8], [-6, 3.6, -2], null, 44, t0, t1); cardAt(c, tT + 0.3, '📐 A NEVE ESCORREGA', { y: 70, b: '#9ad0ff' }); }]]);
  c.sfx('wind', 0.1, 0.2); };

SHOTS.b11 = (c) => { const t = c.t; const tA = at(c, 'E o Seu Agenor'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { ...SUM, cows: cows(t, 1) }); hide(c, []); pan(c, [-4, 3, 46], [-6, 3, 42], [-18, 2, 30], [-20, 2, 26], 44, t0, t1); title(c, '🔔 VERÃO NOS PASTOS', 0.4, { bg: '#2a9d8f', top: 760 }); }],
    [tA, (t0, t1) => { ALP(c, { ...SUM, cows: cows(2, 0) }); hide(c, ['agenor', 'heitor']); S(c, 'agenor', [-3, 0, 25], 0.5, 'cheer', 'happy', { hold: 'bread' }); S(c, 'heitor', [-1.6, 0, 25.8], -0.4, 'clap', 'happy');
      c.frame([-2.3, 0, 25.4], { yaw: 0.3, d: 4.6, h: 1.1, f: 44, to: { d: 4.0 } }); cardAt(c, tA + 0.4, '🧀 O PRIMEIRO QUEIJO DA VILA', { y: 70 }); }]]);
  c.sfx('ding', 0.4, 0.25); c.sfx('ding', 1.4, 0.2); c.sfx('cheer', tA + 0.8, 0.25); };

SHOTS.b12 = (c) => { const t = c.t; const tR = at(c, 'roda d'), tL = at(c, 'que acende'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, SUM); pan(c, [-40, 3, 22], [-40, 2.6, 16], [-36, 0.5, 0], null, 44, t0, t1); cardAt(c, 0.4, '💧 ÁGUA DO DEGELO', { y: 70, b: '#9ad0ff' }); }],
    [tR, (t0, t1) => { ALP(c, SUM); pan(c, [-28, 2.6, 7], [-28.5, 2.4, 6], [-33.5, 1.6, 0], null, 44, t0, t1); }],
    [tL, (t0, t1) => { ALP(c, { tod: 'dusk', snow: 0, lamp: 1 }); WIDE(c, t0, t1); stampAt(c, tL + 0.3, '💡 LUZ PRA TODAS AS CASAS', { color: '#ffd21f' }); }]]);
  c.sfx('water', 0.1, 0.35); };

SHOTS.b13 = (c) => { const t = c.t; const tB = at(c, 'um São Bernardo chamado'), tM = at(c, 'Hoje ele'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); hide(c, ['heitor']); ALP(c, { tod: 'day', dog: { x: lerp(-2, 2, k), z: 11, ry: PI / 2, walk: 1 } }); S(c, 'heitor', [lerp(-3.6, 0.4, k), 0, 11.2], PI / 2, 'walk', 'happy');
      pan(c, [0, 1.4, 16], [1, 1.3, 15.5], [lerp(-2, 2, k), 0.6, 11], null, 44, t0, t1); }],
    [tB, (t0, t1) => { hide(c, ['otzi']); ALP(c, { tod: 'storm', snowfall: 1, dog: { x: 2, z: 30, ry: -PI / 2 + 0.3, walk: 1, s: 2.2 }, snowAt: [0, 30] }); S(c, 'otzi', [-1.2, 0.12, 30], PI / 2, 'lie', 'tired', { rx: PI / 2 });
      pan(c, [3, 2.4, 36], [2.4, 2.2, 35], [0.6, 0.8, 30], null, 44, t0, t1); sepia(c, '1800'); cardAt(c, tB + 0.3, '🐕 BARRY · +40 SALVAMENTOS', { y: 140 }); }],
    [tM, (t0, t1) => { hide(c, []); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46); bigAt(c, tM + 0.1, '🏛️ MUSEU DE BERNA, SUÍÇA', { y: 540, size: 90, color: '#fff' }); }]]);
  c.sfx('bark', 0.5, 0.3); };

SHOTS.b14 = (c) => { const t = c.t; const tF = at(c, 'e ela farejava'), tT = at(c, 'Toda vez'); hide(c, ['heitor']); noMini(c);
  const hx = 4, hz = 20; const found = t > tT + 0.3;
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day', hole: [hx, hz, 0.7] }); S(c, 'heitor', [hx, 0, hz], 0.4, 'crouch', 'smirk');
      c.frame('heitor', { yaw: 0.6, d: 3.4, h: 0.6, f: 44 }); c.bubble(c.CH.heitor, 'Shhh…', 0.4, tF); }],
    [tF, (t0, t1) => { const k = prog(t, t0, tT + 0.3); ALP(c, { tod: 'day', hole: [hx, hz, 0.7], dog: found ? { x: hx + 0.6, z: hz + 0.2, ry: -PI / 2, dig: 1 } : { x: lerp(hx + 7, hx + 0.8, k), z: hz + 1.5 - k * 1.3, ry: -PI / 2 - 0.2, walk: 1 } });
      S(c, 'heitor', [hx, -0.55 * (found ? 0.4 : 1), hz], 0.4, found ? 'cheer' : 'crouch', found ? 'happy' : 'smirk'); pan(c, [hx + 3, 1.6, hz + 5], [hx + 2.6, 1.5, hz + 4.6], [hx + 1.4, 0.4, hz], null, 44, t0, t1);
      const sec = Math.min(48, Math.floor(prog(t, t0, tT + 0.3) * 48)); c.ui(card(`⏱️ 0:${String(sec).padStart(2, '0')}`, { y: 70, b: found ? '#7dff9a' : '#ffd21f' })); }]]);
  if (found) { c.sfx('bark', tT + 0.35, 0.35); c.sfx('cheer', tT + 0.5, 0.2); } };

// ===================== PREÇO =====================
SHOTS.b15 = (c) => { const t = c.t; const tA = at(c, 'é a avalanche'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 1 }); WIDE(c, t0, t1); title(c, '🌨️ O PREÇO DA NEVE', 0.4, { bg: '#5a6a8a', top: 760 }); }],
    [tA - 0.4, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 0.6, crack: 1, aval: prog(t, t0, t1) * 0.8 }); pan(c, [ALP_CX - 60, 55, -10], [ALP_CX - 56, 50, -16], [ALP_CX, 45, -80], [ALP_CX, 35, -60], 44, t0, t1); stampAt(c, tA, '⚠️ AVALANCHE', { color: '#ff3b30' }); }]]);
  c.sfx('wind', 0.1, 0.45); c.sfx('crash', tA - 0.2, 0.4); };

SHOTS.b16 = (c) => { const t = c.t; const tC = at(c, 'E quando ela para'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day', crack: 1, aval: 0.3 + prog(t, t0, t1) * 0.6 }); pan(c, [ALP_CX + 40, 30, -20], [ALP_CX + 38, 28, -24], [ALP_CX, 34, -70], [ALP_CX, 22, -50], 44, t0, t1); bigAt(c, 0.5, '300 km/h', { y: 200, color: '#ff3b30', glow: 'rgba(255,60,40,.6)' }); c.shake(0.08); }],
    [tC, (t0, t1) => { ALP(c, { tod: 'day', debris: 1 }); hide(c, ['carolina']); S(c, 'carolina', [ALP_CX - 4, MH(ALP_CX - 4, -6), -6], PI / 2, 'kneel', 'worried', { hold: 'wrench' });
      c.frame('carolina', { yaw: -0.5, d: 4.2, h: 1.0, f: 44, to: { d: 3.6 } }); stampAt(c, tC + 0.4, '🧱 DURA COMO CIMENTO', { color: '#c8c8c8' }); }]]);
  c.sfx('crash', 0.2, 0.4); c.sfx('thud', tC + 0.5, 0.4); };

SHOTS.b17 = (c) => { const t = c.t; const tQ = at(c, 'quase mil'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 1, wind: 0.8, snowAt: [0, 0, 20] }); pan(c, [0, 5, 46], [0, 4.6, 40], [0, 4, 0], null, 46, t0, t1); sepia(c, '1951 · SUÍÇA'); bigAt(c, 0.8, '❄️ 88 HORAS', { y: 540, color: '#fff', glow: 'rgba(150,200,255,.8)' }); }],
    [tQ, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 0.6, crack: 1, aval: 0.2 + prog(t, t0, t1) * 0.7 }); pan(c, [ALP_CX - 60, 55, -10], [ALP_CX - 56, 50, -16], [ALP_CX, 45, -80], [ALP_CX, 35, -60], 44, t0, t1); sepia(c, '1951 · SUÍÇA'); bigAt(c, tQ + 0.2, '≈ 1.000 AVALANCHES', { y: 860, size: 100, color: '#ffd21f' }); }]]);
  c.sfx('wind', 0.1, 0.5); };

SHOTS.b18 = (c) => { const t = c.t; const tO = at(c, 'Onde tem árvore'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [-30, 30, -20], [-26, 34, -28], [-30, 34, -60], [-26, 38, -66], 46, t0, t1); cardAt(c, 0.4, '🌲 QUASE METADE DAS FLORESTAS DA SUÍÇA', { y: 70, b: '#7dff9a', size: 46 }); stampAt(c, 1.6, '🛡️ PROTEGE AS VILAS', { color: '#7dff9a' }); }],
    [tO, (t0, t1) => { ALP(c, { tod: 'day', snowfall: 0.5, snowAt: [ALP_CX, 30, -46] }); pan(c, [ALP_CX + 1, ALP_H(ALP_CX, -36) + 3, -36], [ALP_CX + 1, ALP_H(ALP_CX, -40) + 3, -40], [ALP_CX - 12, ALP_H(ALP_CX - 12, -46) + 3, -46], null, 50, t0, t1); stampAt(c, tO + 0.3, '❄️ A NEVE FICA PRESA', { color: '#ffffff' }); }]]);
};

SHOTS.b19 = (c) => { const t = c.t; const tR = at(c, 'Por isso a regra'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'day' }); pan(c, [ALP_CX + 6, 22, 34], [ALP_CX + 4, 24, 28], [ALP_CX, 40, -70], null, 46, t0, t1); c.tag([ALP_CX, ALP_H(ALP_CX, -50) + 4, -50], '⬇️ O CORREDOR', 'red', 0.8, t1); }],
    [tR, (t0, t1) => { ALP(c, { tod: 'day', sign: 'NA NEVASCA,|LONGE DO CORREDOR!' }); pan(c, [ALP_SIGN[0] + 0.4, 2.0, ALP_SIGN[1] + 4.2], [ALP_SIGN[0] + 0.2, 2.0, ALP_SIGN[1] + 3.6], [ALP_SIGN[0], 1.9, ALP_SIGN[1]], null, 40, t0, t1); }]]);
};

// ===================== CLÍMAX =====================
SHOTS.b20 = (c) => { const t = c.t; const tM = at(c, 'e mediu'), tS = at(c, 'Ela tocou o sino'); noMini(c);
  const px = 6, pz = 4;
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 1, snowAt: [0, 10] }); hide(c, []); WIDE(c, t0, t1); cardAt(c, 0.4, '🌨️ 3 DIAS DE NEVASCA', { y: 70, b: '#9ad0ff' }); }],
    [tM - 1.0, (t0, t1) => { ALP(c, { tod: 'storm', snowfall: 1, snowAt: [px, pz], probes: [[px + 1.3, pz + 0.3, lerp(-0.6, 0.6, ease.io(prog(t, t0, tM)))]] }); hide(c, ['carolina']); S(c, 'carolina', [px, 0, pz], PI / 2, 'point', t < tM ? 'neutral' : 'scared');
      c.frame('carolina', { yaw: 0.6, d: 4.2, h: 1.2, f: 44 }); if (t > tM) stampAt(c, tM + 0.3, '📏 2 METROS DE NEVE NOVA', { color: '#ff3b30' }); }],
    [tS, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, bell: 1, snowAt: [-16, -2] }); hide(c, []); for (let i = 0; i < 18; i++) { const k = prog(t, t0 - i * 0.12, t1 + 2); c.mini(i, { p: G(lerp(-4 + (i % 6), ALP_DOOR[0] + (i % 3) * 0.5, k), lerp(14 + ((i / 6) | 0) * 1.4, ALP_DOOR[1] + 1, k)), ry: -PI / 2 - 0.3, a: 'walk', e: 'worried', s: i % 4 === 0 ? 0.62 : 0.95 }); }
      pan(c, [-4, 6, 24], [-5, 7, 22], [-16, 8, -1], [-16, 10, -2], 46, t0, t1); }]]);
  c.sfx('wind', 0.1, 0.4); c.sfx('clang', tS + 0.1, 0.4); c.sfx('clang', tS + 1.1, 0.4); c.sfx('clang', tS + 2.1, 0.35); };

SHOTS.b21 = (c) => { const t = c.t; const tF = at(c, 'faltavam dois'), tA = at(c, 'A Polenta tinha'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'night' }); hide(c, ['agenor', 'marlene', 'carolina']); for (let i = 0; i < 40; i++) { const r = (i / 8) | 0, k = i % 8; const x = (k < 4 ? -3.2 + k * 0.6 : 0.8 + (k - 4) * 0.6), z = -2 + r * 1.25 + 0.15; c.mini(i, { p: U(x, 0.28, z), ry: PI, a: 'sit', e: 'worried', s: i % 5 === 0 ? 0.62 : 0.9 }); }
      S(c, 'agenor', U(0, 0, -4.0), 0, 'point', t < tF ? 'neutral' : 'scared'); S(c, 'carolina', U(-0.9, 0, -3.8), 0.3, 'idle', 'worried'); S(c, 'marlene', U(0.9, 0, -3.8), -0.3, 'idle', 'worried');
      pan(c, U(0, 4.6, 5.8), U(0, 4.4, 5.4), U(0, 1.2, -3.8), null, 46, t0, t1); if (t > tF) stampAt(c, tF + 0.2, '❓ FALTAM 2', { color: '#ff3b30', top: 120 }); }],
    [tA, (t0, t1) => { const k = prog(t, t0, t1); ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, dog: { x: lerp(10, 15, k), z: lerp(4, -5, k), ry: PI - 0.5, run: 1 }, snowAt: [12, 0] }); hide(c, ['heitor']); S(c, 'heitor', [lerp(7.5, 13, k), 0, lerp(7, -2, k)], PI - 0.5, 'run', 'worried', { hold: 'light' });
      c.torch([lerp(7.5, 13, k), 1.0, lerp(7, -2, k)], [lerp(10, 15, k), 0, lerp(4, -5, k)], 40); pan(c, [6, 2.6, 14], [8, 2.4, 10], [lerp(8, 13, k), 0.8, lerp(5, -2, k)], null, 44, t0, t1); }]]);
  c.sfx('heartbeat', tF, 0.35); c.sfx('wind', tA, 0.4); };

SHOTS.b22 = (c) => { const t = c.t; const tE = at(c, 'E o rio branco'); hide(c, ['heitor']); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: ease.oo(prog(t, 0.3, 0.9)), snowAt: [ALP_CX, TOP - 5, -100] }); S(c, 'heitor', [16, 0, -4], PI, 'idle', 'scared');
      pan(c, [ALP_CX - 24, TOP + 12, -94], [ALP_CX - 22, TOP + 11, -98], [ALP_CX, TOP, -120], null, 40, t0, t1); c.shake(0.12 * prog(t, 0.3, 0.6) * (1 - prog(t, 0.8, 1.6))); }],
    [tE, (t0, t1) => { const a = 0.15 + prog(t, t0, t1) * 0.85; ALP(c, { tod: 'night', snowfall: 1, wind: 0.6, crack: 1, aval: a, dog: { x: 22.5, z: 2, ry: 0.6, run: 1 }, snowAt: [16, 0, -4] }); S(c, 'heitor', [16, 0, -4], PI, 'lookup', 'scared', { hold: 'light' });
      if (t < (tE + t1) / 2) pan(c, [ALP_CX - 60, 52, -6], [ALP_CX - 56, 46, -10], [ALP_CX, 40, -70], [ALP_CX, 20, -40], 44, tE, (tE + t1) / 2);
      else { pan(c, [16.5, 1.0, 2.6], [16.4, 1.0, 2.2], [16, 6, -30], [16, 4, -20], 52, (tE + t1) / 2, t1); c.shake(0.2); } }]]);
  c.sfx('crash', 0.4, 0.5); c.sfx('riser', tE, 0.4); c.sfx('wind', tE + 0.5, 0.6); };

SHOTS.b23 = (c) => { const t = c.t; const tC = at(c, 'E a neve cobriu'); hide(c, ['heitor']); noMini(c);
  ALP(c, { tod: 'night', snowfall: 1, wind: 1, crack: 1, aval: 0.97, snowAt: [16, 0, -4] }); S(c, 'heitor', [16, 0, -4], 0.2, 'hurt', 'scared');
  c.frame('heitor', { yaw: 0.3, d: 2.8, h: 0.8, f: 44, to: { d: 2.4 } }); cardAt(c, 0.8, '🙆 BRAÇOS NA FRENTE DO ROSTO', { y: 70, b: '#9ad0ff' }); c.shake(0.15);
  if (t > tC - 0.3) tint(c, `rgba(240,245,255,${ease.io(prog(t, tC - 0.3, tC + 0.4))})`); c.sfx('wind', 0.1, 0.6); c.sfx('crash', tC - 0.2, 0.5); };

SHOTS.b24 = (c) => { const t = c.t; const tC = at(c, 'E a Carolina sabia'), tD = at(c, 'Depois disso'); hide(c, ['carolina']); noMini(c);
  ALP(c, { tod: 'night', snowfall: 0.3, debris: 1, snowAt: [16, 0, -4] });
  cuts(c, [[0, (t0, t1) => { hide(c, []); pan(c, [ALP_CX + 2, 9, 14], [ALP_CX + 1, 8.6, 12], [ALP_CX, 1, -8], null, 44, t0, t1); if (t < 0.5) tint(c, `rgba(240,245,255,${1 - t / 0.5})`); }],
    [tC, (t0, t1) => { S(c, 'carolina', [12, MH(12, -6), -6], PI / 2 + 0.3, 'lookaround', 'scared', { hold: 'light' }); c.torch([12, 1.6, -6], [16, 1, -8], 40); c.frame('carolina', { yaw: -0.6, d: 4.0, h: 1.3, f: 44 });
      bigAt(c, tC + 0.6, '⏱️ 18 MIN → +90%', { x: 1420, y: 330, size: 90, color: '#7dff9a', glow: 'rgba(80,255,150,.6)' }); if (t > tD) stampAt(c, tD, '📉 DEPOIS, DESPENCA', { color: '#ff3b30' }); }]]);
  c.sfx('heartbeat', tC, 0.4); };

SHOTS.b25 = (c) => { const t = c.t; const tC = at(c, 'e estava cavando'); hide(c, ['carolina']); noMini(c);
  const dx = BUR[0] + 0.7, dz = BUR[1] + 0.4;
  ALP(c, { tod: 'night', debris: 1, dog: t < tC ? { x: lerp(24, dx + 0.4, prog(t, 0, tC)), y: MH(lerp(24, dx + 0.4, prog(t, 0, tC)), dz), z: dz, ry: -PI / 2, run: 1 } : { x: dx, y: MH(dx, dz) - 0.1, z: dz, ry: -PI / 2 - 0.4, dig: 1, bark: (t * 2 | 0) % 2 } });
  cuts(c, [[0, (t0, t1) => { pan(c, [dx + 2, MH(dx, dz) + 1.2, dz + 4], [dx + 1.6, MH(dx, dz) + 1.1, dz + 3.4], [lerp(22, dx, prog(t, 0, tC)), MH(dx, dz) + 0.3, dz], null, 46, t0, t1); }],
    [tC, (t0, t1) => { S(c, 'carolina', [12.5, MH(12.5, -7), -7], PI / 2 - 0.2, 'point', 'surprised', { hold: 'light' }); c.torch([13, 1.8, -7], [dx, MH(dx, dz), dz], 50); pan(c, [11, MH(11, -4) + 2.4, -3.5], [11.4, MH(11, -4) + 2.2, -4], [dx - 1, MH(dx, dz) + 0.5, dz], null, 44, t0, t1); stampAt(c, tC + 0.2, '🐶 AQUI!', { color: '#ffd21f' }); }]]);
  c.sfx('bark', 0.3, 0.4); c.sfx('bark', 1.0, 0.4); c.sfx('bark', tC + 0.2, 0.4); c.sfx('bark', tC + 1.0, 0.35); };

SHOTS.b26 = (c) => { const t = c.t; const tV = at(c, 'bateu em alguma'), tE = at(c, 'E a vila cavou'); hide(c, ['agenor', 'carolina']); noMini(c);
  const n = 8, row = (i) => [12.6 + i * 0.9, -6.6 - Math.min(1.4, prog(t, 0, tV) * 1.4)];
  const PR = []; for (let i = 0; i < n; i++) { const [x, z] = row(i); const down = (Math.floor(t * 1.3 + i * 0.4) % 2) ? 0.7 : 0.1; PR.push([x + 0.3, z - 0.4, i === 4 && t > tV ? 0.9 : down]); }
  const hole = t > tE ? [BUR[0], BUR[1], 0.3 + prog(t, tE, c.dur) * 0.7] : null;
  ALP(c, { tod: 'night', debris: 1, probes: t < tE ? PR : [], hole, dog: { x: BUR[0] + 1.2, y: MH(BUR[0] + 1.2, BUR[1] + 0.6), z: BUR[1] + 0.6, ry: -PI / 2, bark: 1 } });
  cuts(c, [[0, (t0, t1) => { for (let i = 0; i < n; i++) { const [x, z] = row(i); if (i === 3) { S(c, 'agenor', [x, MH(x, z), z], PI, 'point', 'worried'); continue; } c.mini(i, { p: [x, MH(x, z), z], ry: PI, a: 'point', e: 'worried' }); }
      S(c, 'carolina', [11.2, MH(11.2, -9), -9], PI / 2, 'shout', 'worried', { hold: 'light' }); c.torch([16, 4, -2], [16, 1, -8], 60);
      pan(c, [16.2, 4.4, -15.5], [16.4, 4.2, -15], [16.2, 2.4, -7.4], null, 46, t0, t1); if (t > tV) stampAt(c, tV + 0.1, '🎯 ACHOU!', { color: '#7dff9a' }); }],
    [tE, (t0, t1) => { for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; const x = BUR[0] + Math.cos(a) * 1.5, z = BUR[1] + Math.sin(a) * 1.5; if (i === 2) { S(c, 'agenor', [x, MH(x, z), z], -a - PI / 2 + PI, 'kneel', 'worried', { hold: 'pan' }); continue; } c.mini(i, { p: [x, MH(x, z), z], ry: Math.atan2(BUR[0] - x, BUR[1] - z), a: i % 2 ? 'kneel' : 'crank', e: 'worried' }); }
      S(c, 'carolina', [BUR[0] - 1.9, MH(BUR[0] - 1.9, BUR[1] + 0.8), BUR[1] + 0.8], PI / 2 - 0.4, 'kneel', 'worried'); c.torch([16, 4, -2], [16, 1, -8], 60);
      pan(c, [BUR[0] + 0.5, MH(...BUR) + 4.2, BUR[1] + 5.5], [BUR[0] + 0.4, MH(...BUR) + 3.8, BUR[1] + 4.8], [BUR[0], MH(...BUR), BUR[1]], null, 46, t0, t1); }]]);
  c.sfx('thud', tV, 0.4); c.sfx('crank', tE, 0.3); };

SHOTS.b27 = (c) => { const t = c.t; const tL = at(c, 'apareceu uma luva'), tV = at(c, 'uma voz fraquinha'), tM = at(c, 'A doutora Marlene'); noMini(c);
  const base = MH(...BUR);
  cuts(c, [[0, (t0, t1) => { ALP(c, { tod: 'night', debris: 1, hole: [BUR[0], BUR[1], 1.0], dog: { x: BUR[0] - 0.9, y: MH(BUR[0] - 0.9, BUR[1] - 0.6) - 0.05, z: BUR[1] - 0.6, ry: 0.9, bark: t > tV ? 0 : 1 } }); hide(c, ['heitor', 'carolina', 'agenor']);
      S(c, 'heitor', [BUR[0], base - (t < tV ? 0.95 : 0.6), BUR[1]], 0.5, t < tV ? 'pointup' : 'tired', 'tired'); S(c, 'carolina', [BUR[0] - 1.5, MH(BUR[0] - 1.5, BUR[1] + 0.6), BUR[1] + 0.6], PI / 2 - 0.2, 'kneel', t < tV ? 'worried' : 'cry'); S(c, 'agenor', [BUR[0] + 1.5, MH(BUR[0] + 1.5, BUR[1] - 0.6), BUR[1] - 0.6], -PI / 2 - 0.4, 'kneel', t < tV ? 'worried' : 'happy');
      c.torch([16, 4, -2], [BUR[0], base, BUR[1]], 70); pan(c, [BUR[0] + 1.0, base + 1.5, BUR[1] + 3.6], [BUR[0] + 0.9, base + 1.4, BUR[1] + 3.2], [BUR[0], base + 0.1, BUR[1]], null, 44, t0, t1);
      if (t > tL) c.ui(card('⏱️ 12 MIN', { y: 70, b: '#7dff9a', s: pop(t, tL, 0.3) || 1 })); if (t > tV) c.bubble(c.CH.heitor, 'A Polenta tá bem?', tV + 0.1, t1, [0, 1.4, 0]); }],
    [tM, (t0, t1) => { ALP(c, { tod: 'day' }); hide(c, ['heitor', 'marlene']); noMini(c); S(c, 'heitor', U(-2.0, 0.28, 1.0), PI, 'sit', 'happy', { hold: 'cup' }); S(c, 'marlene', U(-0.4, 0, 1.0), -PI / 2 + 0.3, 'talk', 'happy', { hold: 'bandage' });
      pan(c, U(-2.4, 2.1, -2.4), U(-2.3, 2.0, -2.2), U(-1.4, 0.8, 1.0), null, 46, t0, t1); cardAt(c, tM + 1.6, '☕ CHOCOLATE QUENTE', { y: 70 }); }]]);
  c.sfx('aww', tV + 0.3, 0.35); c.sfx('cheer', tV + 1.0, 0.25); };

// ===================== FINAL =====================
SHOTS.b28 = (c) => { const t = c.t; const tP = at(c, 'E a placa'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ALP(c, { ...SUM, plant: 0.2 + prog(t, t0, t1) * 0.8 }); hide(c, []); for (let i = 0; i < 16; i++) { const x = ALP_CX - 5 + (i % 6) * 2, z = -22 - ((i / 6) | 0) * 3; c.mini(i, { p: G(x, z), ry: PI / 2 * (i % 2 ? 1 : -1), a: 'kneel', e: 'happy', s: i % 4 === 0 ? 0.62 : 0.95 }); }
      pan(c, [ALP_CX + 14, 12, 4], [ALP_CX + 12, 13, 0], [ALP_CX, 6, -26], null, 46, t0, t1); cardAt(c, 0.5, '🌲 MIL PINHEIRINHOS NO CORREDOR', { y: 70, b: '#7dff9a' }); }],
    [tP, (t0, t1) => { ALP(c, { ...SUM, plant: 1, sign: 'QUEM PLANTA ÁRVORE,|SEGURA A MONTANHA' }); hide(c, []); pan(c, [ALP_SIGN[0] + 0.4, 2.0, ALP_SIGN[1] + 4.2], [ALP_SIGN[0] + 0.2, 2.0, ALP_SIGN[1] + 3.6], [ALP_SIGN[0], 1.9, ALP_SIGN[1]], null, 40, t0, t1); }]]);
  c.sfx('pop', tP + 0.2, 0.3); };

SHOTS.b29 = (c) => { const t = c.t; const tA = at(c, 'Até hoje'); hide(c, ['heitor']); noMini(c);
  const hx = 2, hz = 22;
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); ALP(c, { tod: 'day', dog: { x: lerp(-4, 2, k), z: 11, ry: PI / 2, walk: 1, s: 1.9 } }); S(c, 'heitor', [lerp(-7, -1.6, k), 0, 11.4], PI / 2, 'walk', 'happy');
      pan(c, [0, 1.6, 16.5], [1, 1.5, 16], [lerp(-3, 1, k), 0.8, 11], null, 44, t0, t1); c.tag([lerp(-4, 2, k), 1.6, 11], '🦺 RESGATE', 'gold', 0.5, t1); }],
    [tA, (t0, t1) => { const found = t > t0 + 2.2; ALP(c, { tod: 'day', hole: [hx, hz, 0.7], dog: found ? { x: hx + 0.8, z: hz + 0.1, ry: -PI / 2, bark: 1, s: 1.9 } : { x: lerp(hx + 8, hx + 1.0, prog(t, t0, t0 + 2.2)), z: hz + 0.5, ry: -PI / 2, run: 1, s: 1.9 } });
      S(c, 'heitor', [hx, found ? -0.2 : -0.55, hz], 0.4, found ? 'cheer' : 'crouch', found ? 'happy' : 'smirk'); pan(c, [hx + 3.4, 1.8, hz + 5.4], [hx + 3, 1.7, hz + 5], [hx + 1.2, 0.6, hz], null, 44, t0, t1);
      const sec = Math.min(41, Math.floor(prog(t, t0, t0 + 2.2) * 41)); c.ui(card(`⏱️ 0:${String(sec).padStart(2, '0')}`, { y: 70, b: found ? '#7dff9a' : '#ffd21f' })); if (found) c.sfx('bark', t0 + 2.25, 0.35); }]]);
};

SHOTS.b30 = (c) => { hide(c, ['carolina', 'agenor', 'marlene', 'heitor']); noMini(c); c.env('outro', {});
  S(c, 'carolina', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'agenor', [-0.8, 0, -0.3], 0.1, 'wave', 'happy', { hold: 'bread' }); S(c, 'marlene', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'heitor', [2.3, 0, 0.2], -0.2, 'cheer', 'happy', { hold: 'dog' });
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
