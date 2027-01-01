// LONGO: "E se a humanidade tivesse que recomeçar no gelo do Polo Norte?" — palito, 1920x1080.
// Cenário novo: 'artico' (engine/envs41.js): Vila Deriva no gelo do mar, casas em esquis, navio Sabiá preso no gelo (ART_SHIP), rachadura em z=ART_CZ(x)
// {crack:{line,w}} (o lado sul anda +w em z: canil ART_KENNEL e casas ART_SOUTH), urso {bear}, husky {dog, light}, trenós {sleds, bridge}, sinalizadores {flares}.
// Reaproveita: `street {grow}` (Grande Cipó), `ship` (viagem), `shipfarm` (horta no navio), `seahab` (sala do navio), `void`, `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { ART_CZ, ART_KENNEL, ART_SHIP, ART_SIGN } from '/engine/envs41.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  luiza: { style: 'palito', ...P0, shirt: 0x2e6fb5, trim: 0xffffff, shorts: 0x2b2d42, hair: 'lia', scale: 0.96, cap: 0xf2c200 },
  reinaldo: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffffff, shorts: 0x3a3a4a, hair: 'old', cap: 0x3a3a4a },
  simone: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0x2a9d8f, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  davi: { style: 'palito', ...P0, shirt: 0xf2a020, trim: 0x2e6fb5, shorts: 0x2b2d42, cap: 0x8e6cf0, scale: 0.64 },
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
const ART = (c, p = {}) => c.env('artico', p);
const NIGHT = { tod: 'polar', aurora: 0.8 };
const STORM = { tod: 'polar', snowfall: 1, wind: 0.8, aurora: 0, moon: false };
const crowd = (c, n, x0, x1, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0, y = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); c.mini(i0 + i, { p: [x, y, z], ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const CX = 13, CZ = ART_CZ(13);                    // ponto da rachadura entre o canil e o navio
const KEN = (w) => [ART_KENNEL[0], 0, ART_KENNEL[1] + w];
const DSOUTH = (w) => [CX, 0, CZ + 1.6 + w];        // Davi na beira sul
const RNORTH = [CX, 0, CZ - 1.5];                  // Reinaldo na beira norte
const SHIPX = ART_SHIP[0], SHIPZ = ART_SHIP[1];
const WIDE = (c, t0, t1) => pan(c, [40, 22, 60], [34, 20, 54], [-6, 2, -8], [-8, 2, -10], 46, t0, t1);

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tE = at(c, 'E um estalo'), tC = at(c, 'O chão da vila'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { ...NIGHT, snowfall: 0.3, wind: 0.3 }); pan(c, [60, 26, 70], [50, 22, 62], [-10, 4, -10], [-12, 4, -12], 44, t0, t1); fic(c); bigAt(c, 2.0, '🌡️ −30 °C', { y: 880, color: '#bfe6ff', glow: 'rgba(120,190,255,.7)' }); }],
    [tE, (t0, t1) => { ART(c, { ...NIGHT, snowfall: 0.3, crack: { line: ease.oo(prog(t, tE, tE + 0.5)) } }); pan(c, [CX - 6, 0.8, CZ + 4], [CX - 5.5, 0.9, CZ + 3.5], [CX + 6, 0, CZ - 1], null, 44, t0, t1); c.shake(0.15 * (1 - prog(t, tE, tE + 0.8))); }],
    [tC, (t0, t1) => { const w = ease.io(prog(t, tC, t1)) * 1.6; ART(c, { ...NIGHT, snowfall: 0.3, crack: { line: 1, w } }); pan(c, [CX - 30, 30, CZ + 30], [CX - 26, 28, CZ + 26], [CX, 0, CZ], null, 44, t0, t1); stampAt(c, tC + 0.5, '⚠️ O CHÃO RACHOU', { color: '#ff3b30', top: 760 }); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('wind', 0.1, 0.5); c.sfx('crash', tE, 0.6); c.sfx('ice', tE + 0.1, 0.5); c.sfx('dramatic', tC + 0.2, 0.45); };

SHOTS.b02 = (c) => { const t = c.t; const tA = at(c, 'E a água preta'); hide(c, ['davi']); noMini(c);
  const w = 0.8 + prog(t, 0, c.dur) * 1.6;
  cuts(c, [[0, (t0, t1) => { ART(c, { ...STORM, snowfall: 0.5, crack: { line: 1, w }, snowAt: [CX, CZ] }); S(c, 'davi', DSOUTH(w), PI + 0.2, 'hold', 'scared', { hold: 'dog' });
      c.frame('davi', { yaw: 0.3, d: 3.2, h: 0.9, f: 44, to: { d: 2.8 } }); cardAt(c, 0.4, '👦 DAVI, 10 ANOS', { y: 70 }); }],
    [tA, (t0, t1) => { ART(c, { ...STORM, snowfall: 0.5, crack: { line: 1, w }, snowAt: [CX, CZ] }); S(c, 'davi', DSOUTH(w), PI + 0.2, 'hold', 'scared', { hold: 'dog' });
      pan(c, [CX - 2.5, 1.5, CZ - 4.5], [CX - 2.2, 1.4, CZ - 4.0], [CX, 0.5, CZ + 2], null, 46, t0, t1); cardAt(c, tA + 0.3, '🌊 A ÁGUA ABRINDO', { b: '#ff6b6b', y: 70 }); }]]);
  c.sfx('wind', 0.1, 0.4); c.sfx('heartbeat', tA, 0.45); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 5 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,190,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Foi o Grande Cipó'), tC = at(c, 'cidades inteiras'); hide(c, ['luiza', 'reinaldo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('street', { tod: 'day', grow: 0.3 + prog(t, 0, tC) * 0.5, cars: true }); S(c, 'luiza', [-1.0, 0.12, 3.0], PI + 0.3, 'lookaround', 'scared'); S(c, 'reinaldo', [1.0, 0.12, 3.4], PI - 0.3, 'point', 'surprised');
      pan(c, [2.5, 2.0, 10], [2.0, 1.9, 8.6], [0, 1.4, 2], null, 46, t0, t1); if (t > tG) title(c, '🌿 O GRANDE CIPÓ', tG, { bg: '#2a9d2a', top: 740 }); }],
    [tC, (t0, t1) => { c.env('street', { tod: 'gray', grow: 1, ruin: true, cars: true }); hide(c, []); pan(c, [0, 30, 40], [0, 26, 20], [0, 4, -60], [0, 4, -80], 46, t0, t1); tint(c, 'rgba(20,60,10,.15)'); }]]);
  c.sfx('rustle', 0.2, 0.4); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tE = at(c, 'Então duzentos'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('street', { tod: 'gray', grow: 1, cars: false }); hide(c, ['luiza']); S(c, 'luiza', [0, 0.12, 0], PI, 'think', 'worried'); pan(c, [3, 1.8, 5], [2.6, 1.7, 4.4], [0, 1.4, 0], null, 44, t0, t1); cardAt(c, 0.4, '🌿 PRECISA DE TERRA', { y: 70, b: '#7dff9a' }); }],
    [tE, (t0, t1) => { c.env('ship', { waves: 0.3, tod: 'day' }); crowd(c, 40, -5, 5, -20, 4, PI, (i) => ['idle', 'wave', 'point'][i % 3], 'happy', 0, 0.2);
      pan(c, [14, 9, 20], [12, 8, 14], [0, 1, -8], null, 46, t0, t1); cardAt(c, tE + 0.3, '🇧🇷 200 BRASILEIROS', { b: '#7dff9a', y: 70 }); }]]);
  c.sfx('waves', 0.1, 0.3); };

SHOTS.b06 = (c) => { const t = c.t; const tF = at(c, 'quatro quilômetros'), tA = at(c, 'E essa casca anda'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); pan(c, [-160, 80, 160], [-100, 70, 120], [0, 0, -100], [20, 0, -120], 46, t0, t1); title(c, '🧊 O POLO NORTE NÃO TEM CHÃO', 0.3, { bg: '#2e6fb5', top: 760, size: 66 }); }],
    [tF, (t0, t1) => { ART(c, { tod: 'day', crack: { line: 1, w: 3.5 } }); pan(c, [-84, 3, ART_CZ(-84) - 9], [-83, 2.5, ART_CZ(-84) - 8], [-88, -0.8, ART_CZ(-84) + 1], null, 44, t0, t1);
      cardAt(c, tF + 0.2, '🌊 ~4 km DE FUNDO', { y: 70, b: '#9ad0ff' }); cardAt(c, tF + 1.6, '🧊 GELO DE 2 A 3 METROS', { y: 200, b: '#ffffff' }); }],
    [tA, (t0, t1) => { ART(c, { tod: 'day' }); pan(c, [60, 50, 80], [40, 50, 60], [0, 0, 0], [-20, 0, -20], 44, t0, t1); stampAt(c, tA + 0.3, '➡️ O GELO ANDA', { color: '#9ad0ff', top: 760 }); }]]);
  c.sfx('wind', 0.1, 0.3); };

SHOTS.b07 = (c) => { const t = c.t; const tR = at(c, 'E o Seu Reinaldo'), tU = at(c, 'Era o único'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['luiza']); S(c, 'luiza', [2, 0, 6], 0.2, 'point', 'happy');
      c.frame('luiza', { yaw: -0.4, d: 4.2, h: 1.3, f: 44, to: { d: 3.6 } }); cardAt(c, 0.4, '🧊 LUÍZA · ESTUDA O GELO DO MAR', { y: 70, b: '#9ad0ff' }); }],
    [tR, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['reinaldo']); S(c, 'reinaldo', [-3, 0, 5], 0.3, 'talk', 'happy');
      c.frame('reinaldo', { yaw: 0.4, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, tR + 0.3, '🥶 SEU REINALDO · 30 ANOS DE CÂMARA FRIA', { y: 70, size: 46 }); bigAt(c, tU + 0.2, '−25 °C', { y: 880, color: '#bfe6ff', glow: 'rgba(120,190,255,.7)' }); }]]);
  c.sfx('pop', 0.3, 0.3); c.sfx('pop', tR + 0.2, 0.3); };

SHOTS.b08 = (c) => { const t = c.t; const tD = at(c, 'E o Davi'), tP = at(c, 'um filhote'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['simone']); S(c, 'simone', [2, 0, 4], -0.4, 'idle', 'happy', { hold: 'bandage' });
      c.frame('simone', { yaw: 0.3, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, 0.4, '🩺 DOUTORA SIMONE', { y: 70, b: '#7dff9a' }); }],
    [tD, (t0, t1) => { ART(c, { tod: 'day', dog: { x: 3.1, z: 5.5, ry: -0.9, wag: 1, s: 1.0 } }); hide(c, ['davi']); S(c, 'davi', [2, 0, 6], 0.2, t < tP ? 'wave' : 'point', 'happy');
      c.frame('davi', { yaw: 0.2, d: 3.0, h: 0.9, f: 44, to: { d: 2.6 } }); cardAt(c, tD + 0.3, '👦 DAVI, 10 ANOS', { y: 70 }); if (t > tP) stampAt(c, tP + 0.2, '🐶 PUDIM · MEDO DO ESCURO', { color: '#ffd21f', size: 64 }); }]]);
  c.sfx('pop', 0.3, 0.3); c.sfx('bark', tP + 0.4, 0.4); };

// ===================== VANTAGENS =====================
SHOTS.b09 = (c) => { const t = c.t; const tC = at(c, 'As casas foram'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day', more: true }); crowd(c, 24, -12, 12, -6, 6, 0, (i) => ['walk', 'idle', 'wave'][i % 3]); WIDE(c, t0, t1); title(c, '🏠 VILA DERIVA', 0.3, { bg: '#2e6fb5', top: 760 }); cardAt(c, 1.6, '🚢 NAVIO SABIÁ · PRESO NO GELO', { y: 70 }); }],
    [tC, (t0, t1) => { ART(c, { tod: 'day', more: true }); pan(c, [-5, 1.2, 1.5], [-5.6, 1.4, 2.2], [-11, 0.6, -3], null, 44, t0, t1); cardAt(c, tC + 0.3, '🎿 CASAS EM ESQUIS', { y: 70, b: '#7dff9a' }); }]]);
  c.sfx('pop', tC + 0.3, 0.3); };

SHOTS.b10 = (c) => { const t = c.t; const tA = at(c, 'andando junto'), tK = at(c, 'três mil e quatrocentos'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); pan(c, [SHIPX + 40, 14, SHIPZ + 40], [SHIPX + 30, 12, SHIPZ + 34], [SHIPX, 6, SHIPZ], null, 44, t0, t1); cardAt(c, 0.5, '🇩🇪 NAVIO POLARSTERN · 2019', { y: 70 }); }],
    [tA, (t0, t1) => { ART(c, { tod: 'midnight' }); pan(c, [SHIPX - 60, 40, SHIPZ + 60], [SHIPX - 40, 34, SHIPZ + 60], [SHIPX, 4, SHIPZ], null, 44, t0, t1); bigAt(c, tA - 0.6, '389 DIAS', { y: 220 }); if (t > tK) bigAt(c, tK, '3.400 km 〰️', { y: 860, size: 110, color: '#9ad0ff', glow: 'rgba(120,190,255,.7)' }); }]]);
  c.sfx('ding', tA, 0.4); };

SHOTS.b11 = (c) => { const t = c.t; const tG = at(c, 'O gelo velho'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['luiza']); S(c, 'luiza', [9.5, 0, 6.5], -0.5, 'shrug', 'smirk'); c.frame('luiza', { yaw: 0.3, d: 4.0, h: 1.3, f: 44, to: { d: 3.6 } }); cardAt(c, 0.4, '🚫🧂 ÁGUA DO MAR NÃO', { y: 70, b: '#ff6b6b' }); }],
    [tG, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['luiza']); S(c, 'luiza', [9.5, 0, 6.5], -0.5, 'hold', 'happy', { hold: 'cup' }); c.frame('luiza', { yaw: 0.3, d: 3.4, h: 1.4, f: 44, to: { d: 3.1 } });
      cardAt(c, tG + 0.2, '🧊 GELO VELHO = BEM MENOS SAL', { y: 70, b: '#9ad0ff' }); cardAt(c, tG + 2.0, '💧 + FILTRO = ÁGUA DE BEBER', { y: 200, b: '#7dff9a' }); }]]);
  c.sfx('water', tG + 0.3, 0.3); };

SHOTS.b12 = (c) => { const t = c.t; const tH = at(c, 'e de uma horta'), tR = at(c, 'O Seu Reinaldo'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day', holes: [[-3, 8], [1, 9.5]] }); hide(c, ['reinaldo']); S(c, 'reinaldo', [-3, 0, 6.8], 0, 'crouch', 'happy', { hold: 'rod' });
      c.frame('reinaldo', { yaw: 0.7, d: 3.8, h: 1.0, f: 44, to: { d: 3.4 } }); cardAt(c, 0.4, '🎣 PESCA NO BURACO DO GELO', { y: 70 }); }],
    [tH, (t0, t1) => { c.env('shipfarm', { plant: 1 }); hide(c, ['davi']); S(c, 'davi', [1.0, 0, 1.0], PI - 0.4, 'hold', 'happy', { hold: 'can' }); pan(c, [0, 2.2, 8], [0, 2.0, 6.6], [0, 1.2, -6], null, 52, t0, t1); cardAt(c, tH + 0.3, '🥬 HORTA DENTRO DO NAVIO', { y: 70, b: '#7dff9a' }); }],
    [tR, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['reinaldo']); S(c, 'reinaldo', [SHIPX + 18, 0, SHIPZ + 11], 0, 'write', 'happy', { hold: 'paper' }); c.frame('reinaldo', { yaw: 0.4, d: 4.0, h: 1.3, f: 44 }); cardAt(c, tR + 0.3, '📋 ESTOQUE CONTADO', { y: 70 }); }]]);
};

SHOTS.b13 = (c) => { const t = c.t; const tV = at(c, 'No verão'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); ART(c, { tod: k < 0.5 ? 'day' : 'polar', aurora: k < 0.5 ? 0 : 0.7 }); pan(c, [40, 18, 50], [36, 16, 46], [-10, 6, -20], null, 46, t0, t1); cardAt(c, 0.4, '☀️ 6 MESES DE SOL · 🌙 6 MESES DE NOITE', { y: 70 }); }],
    [tV, (t0, t1) => { ART(c, { tod: 'midnight' }); crowd(c, 10, -6, 6, -2, 6, PI / 2 + 0.5, 'idle'); pan(c, [-30, 6, 20], [-26, 6, 14], [40, 8, -40], [40, 8, -30], 46, t0, t1); bigAt(c, tV + 0.6, '🕛 SOL À MEIA-NOITE', { y: 230, size: 100 }); }]]);
  c.sfx('twinkle', tV + 0.6, 0.3); };

SHOTS.b13b = (c) => { const t = c.t; const tS = at(c, 'O Seu Reinaldo ensinou'), tC = at(c, 'roupa em camadas'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'polar', snowfall: 0.5, wind: 0.6 }); hide(c, []); pan(c, [20, 6, 30], [18, 5, 26], [0, 2, 0], null, 46, t0, t1); bigAt(c, 0.4, '🌡️ −42 °C', { y: 260, color: '#bfe6ff', glow: 'rgba(120,190,255,.7)' }); cardAt(c, 1.2, 'RECORDE DO POLARSTERN', { y: 420, size: 40, b: '#9ad0ff' }); }],
    [tS, (t0, t1) => { ART(c, { tod: 'polar', lamp: 1 }); hide(c, ['reinaldo']); S(c, 'reinaldo', [-2, 0, 7], 0.2, t < tC ? 'talk' : 'point', 'happy'); crowd(c, 8, -5, 1, 10, 13, PI, 'idle', 'happy');
      c.frame('reinaldo', { yaw: 0.5, d: 5.0, h: 1.3, f: 44, to: { d: 4.4 } }); cardAt(c, tC + 0.2, '🧥 CAMADAS · 🚫💦 SUOR · 🧤 LUVA NO METAL', { y: 70, size: 44 }); }]]);
  c.sfx('wind', 0.1, 0.4); };

SHOTS.b14 = (c) => { const t = c.t; const tD = at(c, 'o Davi fez'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { ...NIGHT, aurora: 1 }); pan(c, [20, 3, 30], [16, 3.5, 26], [-20, 20, -120], [-30, 24, -120], 46, t0, t1); title(c, '✨ AURORA BOREAL', 0.5, { bg: '#2a9d8f', top: 780 }); }],
    [tD, (t0, t1) => { ART(c, { ...NIGHT, aurora: 0.6, dog: { x: 1.2, z: 4.4, ry: -PI / 2, wag: 1, light: t > tD + 0.8, s: 1.2 } }); hide(c, ['davi']); S(c, 'davi', [0, 0, 4.4], PI / 2, 'kneel', 'happy');
      pan(c, [0.6, 1.3, 8.0], [0.6, 1.2, 7.2], [0.6, 0.5, 4.4], null, 44, t0, t1); cardAt(c, tD + 1.0, '💡 COLEIRA COM LUZINHA', { y: 70 }); }]]);
  c.sfx('twinkle', 0.3, 0.3); c.sfx('ding', tD + 0.8, 0.3); };

SHOTS.b14b = (c) => { const t = c.t; const tB = at(c, 'então a bandeira'), tT = at(c, 'Toda semana'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day', pole: [4, -28] }); hide(c, ['davi']); S(c, 'davi', [5.2, 0, -27.0], -0.6, 'cheer', 'happy'); c.frame('davi', { yaw: -0.5, d: 4.6, h: 1.1, f: 44, to: { d: 4.0 } }); cardAt(c, 0.5, '🚩 “AQUI É O POLO NORTE!”', { y: 70 }); }],
    [tB, (t0, t1) => { const k = prog(t, t0, t1); ART(c, { tod: 'day', pole: [4 + k * 40, -28 + k * 20] }); hide(c, []); c.cam([{ t: t0, p: [4 + k * 40, 60, 10 + k * 20], l: [4 + k * 40, 0, -28 + k * 20], f: 46 }]);
      c.tag([4, 0.3, -28], '📍 POLO', 'gold', tB, t1); cardAt(c, tB + 0.5, '➡️ ~8 km POR DIA', { y: 70, b: '#9ad0ff' }); }],
    [tT, (t0, t1) => { ART(c, { tod: 'day', pole: [4, -28] }); hide(c, ['davi']); S(c, 'davi', [5.2, 0, -27.0], -0.6, 'shrug', 'deadpan'); c.frame('davi', { yaw: 0.4, d: 3.6, h: 1.0, f: 44 }); stampAt(c, tT + 0.2, '🤷 CADÊ O POLO?', { color: '#ffd21f' }); }]]);
  c.sfx('pop', 0.5, 0.3); };

// ===================== PREÇO =====================
SHOTS.b15 = (c) => { const t = c.t; const tB = at(c, 'Onde duas placas'), tS = at(c, 'E onde elas se separam'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'gray' }); pan(c, [30, 14, 30], [26, 12, 26], [0, 2, -20], null, 46, t0, t1); title(c, '⚠️ O PREÇO', 0.3, { bg: '#d62828', top: 780 }); }],
    [tB, (t0, t1) => { ART(c, { tod: 'gray' }); pan(c, [-20, 2.2, -46], [-14, 2.5, -46], [-10, 2.0, -62], [-4, 2, -62], 44, t0, t1); cardAt(c, tB + 0.4, '🧱 MUROS DE GELO', { y: 70 }); }],
    [tS, (t0, t1) => { ART(c, { tod: 'gray', crack: { line: 1, w: 1 + prog(t, t0, t1) * 4 } }); pan(c, [-100, 8, ART_CZ(-100) - 14], [-96, 7, ART_CZ(-100) - 12], [-90, 0, ART_CZ(-90) + 2], null, 44, t0, t1); cardAt(c, tS + 0.3, '🌊 UM RIO DE ÁGUA PRETA', { y: 70, b: '#ff6b6b' }); }]]);
  c.sfx('ice', tB, 0.4); c.sfx('crash', tS + 0.2, 0.4); };

SHOTS.b16 = (c) => { const t = c.t; const tU = at(c, 'mais de sessenta'), tV = at(c, 'Na vila'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day', bear: { x: 20 - t * 1.2, z: -46, ry: -PI / 2, walk: 1, s: 1.2 } }); hide(c, []); pan(c, [26, 2.5, -34], [24, 2.4, -35], [16, 1.2, -46], [12, 1.2, -46], 42, t0, t1); if (t > tU) bigAt(c, tU, '🐻‍❄️ +60 URSOS', { y: 220 }); }],
    [tV, (t0, t1) => { ART(c, { tod: 'polar', flares: [[6.4, 2.6, 8]] }); hide(c, ['reinaldo']); S(c, 'reinaldo', [6, 0, 8], 0.3, 'lookaround', 'worried', { hold: 'light' });
      c.frame('reinaldo', { yaw: 0.5, d: 4.2, h: 1.4, f: 44, to: { d: 3.8 } }); cardAt(c, tV + 0.3, '🔴 VIGIA COM SINALIZADOR', { y: 70, b: '#ff6b6b' }); cardAt(c, tV + 2.0, '🚫 NINGUÉM SAI SOZINHO', { y: 200 }); }]]);
};

SHOTS.b16b = (c) => { const t = c.t; const tV = at(c, 'O vigia acendeu'), tE = at(c, 'e ele foi embora'); noMini(c);
  const K = KEN(0);
  cuts(c, [[0, (t0, t1) => { ART(c, { ...NIGHT, bear: { x: K[0] + 4, z: K[2] + 3, ry: -PI / 2 - 0.5, walk: 0, sniff: 1, s: 1.1 } }); hide(c, []); pan(c, [K[0] - 2, 1.6, K[2] - 6], [K[0] - 1.6, 1.5, K[2] - 5.4], [K[0] + 3, 1.0, K[2] + 2], null, 44, t0, t1); }],
    [tV, (t0, t1) => { ART(c, { ...NIGHT, lamp: 1, flares: [[K[0] - 4, 2.4, K[2] - 5]], bear: { x: K[0] + 4, z: K[2] + 3, ry: -PI / 2 - 0.5, look: -0.6, s: 1.1 } }); hide(c, ['reinaldo']); S(c, 'reinaldo', [K[0] - 4.3, 0, K[2] - 5.3], 0.6, 'pointup', 'scared', { hold: 'light' });
      crowd(c, 10, K[0] - 10, K[0] - 3, K[2] - 9, K[2] - 6, 0.5, 'shout', 'scared'); pan(c, [K[0] - 12, 3.5, K[2] - 14], [K[0] - 11, 3.3, K[2] - 13], [K[0], 1, K[2]], null, 46, t0, t1); }],
    [tE, (t0, t1) => { const k = t - t0; ART(c, { ...NIGHT, lamp: 1, bear: { x: K[0] + 6 + k * 1.2, z: K[2] + 6 + k * 1.4, ry: 0.7, walk: 1, s: 1.1 } }); hide(c, []); pan(c, [K[0] - 4, 3, K[2] - 6], [K[0] - 3, 3, K[2] - 5], [K[0] + 8, 1, K[2] + 8], [K[0] + 10, 1, K[2] + 10], 44, t0, t1); cardAt(c, tE + 0.4, '😮‍💨 NINGUÉM CHEGOU PERTO', { y: 70, b: '#7dff9a' }); }]]);
  c.sfx('pan', tV + 0.5, 0.5); c.sfx('pan', tV + 0.9, 0.5); c.sfx('spark', tV + 0.1, 0.4); };

SHOTS.b17 = (c) => { const t = c.t; const tR = at(c, 'até rachar'), tN = at(c, 'Dois navios'); hide(c, []); noMini(c);
  const X = -95, Z = ART_CZ(-95);
  const camp = (w) => { for (let i = 0; i < 4; i++) c.mini(i, { p: [X - 3 + i * 1.6, 0, Z - 4 + (i % 2) * 0.8], ry: 0.3 * (i - 1.5), a: ['idle', 'write', 'point', 'idle'][i], e: 'neutral' }); };
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'gray', sleds: [[X + 4, Z - 6, 0.4]], pole: [X - 5, Z - 7] }); camp(0); pan(c, [X + 8, 4, Z + 6], [X + 6, 3.6, Z + 5], [X - 1, 1, Z - 5], null, 44, t0, t1); sepia(c, '1937'); cardAt(c, 1.0, '🧊 ESTAÇÃO POLO NORTE-1', { y: 150 }); }],
    [tR, (t0, t1) => { ART(c, { tod: 'gray', sleds: [[X + 4, Z - 6, 0.4]], pole: [X - 5, Z - 7], crack: { line: 1, w: ease.oo(prog(t, tR, tR + 1.2)) * 2.5 } }); camp(0); pan(c, [X + 4, 6, Z + 12], [X + 3, 6, Z + 11], [X, 0, Z - 2], null, 44, t0, t1); sepia(c, '1938'); bigAt(c, tR - 1.8, '2.850 km', { y: 300 }); c.shake(0.08); }],
    [tN, (t0, t1) => { ART(c, { tod: 'gray', crack: { line: 1, w: 2.5 } }); for (let i = 0; i < 4; i++) c.mini(i, { p: [X - 2 + i * 1.3, 0, Z - 3], ry: PI, a: 'wave', e: 'happy' }); pan(c, [X + 1, 3, Z - 12], [X + 0.6, 3, Z - 11], [X, 1, Z - 3], null, 44, t0, t1); sepia(c, '1938'); cardAt(c, tN + 0.3, '🚢 QUEBRA-GELOS TAIMYR E MURMAN', { y: 150 }); }]]);
  c.sfx('crash', tR, 0.4); };

SHOTS.b18 = (c) => { const t = c.t; const tG = at(c, 'Primeiro ele geme'), tS = at(c, 'Se a sirene'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, ['luiza']); S(c, 'luiza', [0, 0, 0], 0, 'talk', 'happy'); crowd(c, 30, -8, 8, 4, 10, PI, 'idle', 'neutral');
      pan(c, [-5, 3, 16], [-4.4, 2.8, 14.6], [0, 1.2, 0], null, 44, t0, t1); if (t > tG) cardAt(c, tG + 0.2, '👂 PRIMEIRO GEME · DEPOIS ESTALA', { y: 70 }); }],
    [tS, (t0, t1) => { ART(c, { tod: 'day' }); hide(c, []); pan(c, [SHIPX + 30, 6, SHIPZ + 24], [SHIPX + 26, 6, SHIPZ + 20], [SHIPX, 6, SHIPZ], null, 44, t0, t1); cardAt(c, tS + 0.2, '🚨 SIRENE = TODO MUNDO PRO NAVIO', { y: 70, b: '#ff6b6b' }); }]]);
  c.sfx('ice', tG + 0.6, 0.3); c.sfx('siren', tS + 0.4, 0.25); };

SHOTS.b19 = (c) => { const t = c.t; noMini(c); hide(c, []);
  const k = prog(t, 0.3, c.dur); const X = 20 + k * 6, Z = 6;
  ART(c, { tod: 'day', sleds: [[X, Z, PI / 2]] });
  for (let i = 0; i < 10; i++) c.mini(i, { p: [X + 3 + (i % 5) * 0.8, 0, Z - 1.2 + ((i / 5) | 0) * 2.4], ry: PI / 2, a: 'carry', e: 'happy' });
  pan(c, [X - 4, 3, Z + 10], [X - 2, 3, Z + 9], [X + 3, 0.8, Z], null, 44); cardAt(c, 0.5, '🛷 PUXA PRA LONGE DA RACHADURA', { y: 70, b: '#7dff9a' });
};

// ===================== CLÍMAX =====================
SHOTS.b20 = (c) => { const t = c.t; const tO = at(c, 'A Luíza colou'), tE = at(c, 'E aí veio o estalo'), tS = at(c, 'A sirene'); noMini(c);
  cuts(c, [[0, (t0, t1) => { ART(c, { ...STORM, snowAt: [0, 0] }); hide(c, []); pan(c, [30, 10, 40], [26, 9, 36], [0, 2, 0], null, 46, t0, t1); c.shake(0.02); }],
    [tO, (t0, t1) => { ART(c, { ...STORM, lamp: 1, snowAt: [CX, CZ] }); hide(c, ['luiza']); S(c, 'luiza', [CX - 3, 0.15, CZ - 2], PI / 2, 'lie', 'worried', { rx: PI / 2 }); c.frame([CX - 2.4, 0, CZ - 2], { yaw: 0.35, d: 3.2, h: 0.45, f: 44, to: { d: 2.8 } }); }],
    [tE, (t0, t1) => { ART(c, { ...STORM, lamp: 1, crack: { line: ease.oo(prog(t, tE, tE + 0.4)) }, snowAt: [CX, CZ] }); hide(c, ['luiza']); S(c, 'luiza', [CX - 3, 0, CZ - 2], PI / 2, 'panic', 'scared', { hold: 'light' }); c.frame('luiza', { yaw: -0.5, d: 4.4, h: 1.2, f: 44 }); c.shake(0.2 * (1 - prog(t, tE, tE + 0.8))); }],
    [tS, (t0, t1) => { ART(c, { ...STORM, lamp: 1, shipLights: 1, crack: { line: 1 }, flares: [[SHIPX - 14, 28, SHIPZ]], snowAt: [SHIPX + 20, SHIPZ + 20] }); hide(c, []); pan(c, [SHIPX + 34, 8, SHIPZ + 26], [SHIPX + 30, 8, SHIPZ + 24], [SHIPX, 8, SHIPZ], null, 44, t0, t1); stampAt(c, tS + 0.3, '🚨 SIRENE!', { color: '#ff3b30', top: 760 }); }]]);
  c.sfx('wind', 0.1, 0.5); c.sfx('ice', tO + 0.5, 0.4); c.sfx('crash', tE, 0.6); c.sfx('siren', tS, 0.4); };

SHOTS.b21 = (c) => { const t = c.t; const tL = at(c, 'Lá dentro'), tF = at(c, 'Faltava um'), tD = at(c, 'O Davi tinha ido'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = t - t0; ART(c, { ...STORM, lamp: 1, shipLights: 1, crack: { line: 1 }, snowAt: [-8, -14] }); hide(c, []);
      for (let i = 0; i < 30; i++) c.mini(i, { p: [-4 + (i % 6) * 1.2 - k * 2.0, 0, -6 - ((i / 6) | 0) * 1.4 - k * 2.6], ry: PI + 0.6, a: 'run', e: 'scared', s: i % 5 === 0 ? 0.62 : 0.95 }); pan(c, [4, 3, 4], [2, 3, 1], [-10, 1.2, -16], [-14, 1.2, -20], 46, t0, t1); }],
    [tL, (t0, t1) => { c.env('seahab', { night: true, alarm: 1 }); hide(c, ['simone']); S(c, 'simone', [0, 0, 1.8], PI, t < tF ? 'point' : 'panic', t < tF ? 'worried' : 'scared'); crowd(c, 22, -5, 5, -3, 0.6, 0, 'idle', 'worried');
      pan(c, [3.5, 2.4, 3.2], [3.2, 2.3, 3.0], [0, 1.2, 0], null, 50, t0, t1); if (t > tF) stampAt(c, tF + 0.1, 'FALTA 1', { color: '#ff3b30' }); }],
    [tD, (t0, t1) => { const K = KEN(0); ART(c, { ...STORM, crack: { line: 1 }, snowAt: [K[0], K[2]], dog: { x: K[0] - 0.6, z: K[2] - 1.6, ry: PI + 0.4, light: 1, s: 1.2 } }); hide(c, ['davi']); S(c, 'davi', [K[0] - 1.2, 0, K[2] - 2.0], 0.6, 'kneel', 'worried', { hold: 'light' });
      pan(c, [K[0] - 5, 1.6, K[2] - 6], [K[0] - 4.5, 1.5, K[2] - 5.4], [K[0] - 0.8, 0.6, K[2] - 1.5], null, 44, t0, t1); cardAt(c, tD + 0.3, '🐶 FOI BUSCAR O PUDIM', { y: 70, b: '#ff6b6b' }); }]]);
  c.sfx('alarm', tL, 0.25); c.sfx('heartbeat', tF, 0.5); };

SHOTS.b22 = (c) => { const t = c.t; const tA = at(c, 'A água preta abriu'), tD = at(c, 'Depois dois'); hide(c, []); noMini(c);
  const w = t < tA ? 0.15 : t < tD ? ease.oo(prog(t, tA, tA + 0.8)) * 1.0 : 1 + ease.oo(prog(t, tD, tD + 0.8));
  cuts(c, [[0, (t0, t1) => { ART(c, { ...STORM, snowfall: 0.4, lamp: 1, shipLights: 1, crack: { line: 1, w }, snowAt: [0, 0] }); pan(c, [CX + 30, 34, CZ + 34], [CX + 26, 32, CZ + 30], [-8, 0, -8], null, 46, t0, t1); c.tag([SHIPX + 10, 10, SHIPZ], '🚢 NAVIO', 'blue', 0.3, t1); c.tag([ART_KENNEL[0], 2, ART_KENNEL[1] + w], '🐶 CANIL', 'gold', 0.3, t1); }],
    [tA, (t0, t1) => { ART(c, { ...STORM, snowfall: 0.6, lamp: 1, crack: { line: 1, w }, snowAt: [CX, CZ] }); pan(c, [CX - 4, 1.4, CZ - 3], [CX - 3.6, 1.3, CZ - 2.6], [CX + 4, -0.3, CZ + 1 + w / 2], null, 44, t0, t1); bigAt(c, tA + 0.2, t < tD ? '1 METRO' : '2 METROS', { y: 220, color: '#ff6b6b', glow: 'rgba(255,80,80,.6)' }); c.shake(0.05); }]]);
  c.sfx('crash', tA, 0.4); c.sfx('crash', tD, 0.5); c.sfx('water', tA + 0.2, 0.3); };

SHOTS.b23 = (c) => { const t = c.t; const tP = at(c, 'apareceu um pontinho'), tC = at(c, 'era a coleira'), tA = at(c, 'O Davi estava ali'); noMini(c);
  const w = 2.2;
  cuts(c, [[0, (t0, t1) => { ART(c, { ...STORM, crack: { line: 1, w }, snowAt: [CX, CZ] }); hide(c, ['reinaldo', 'luiza']); S(c, 'reinaldo', RNORTH, 0, 'lookaround', 'scared', { hold: 'light' }); S(c, 'luiza', [CX - 1.6, 0, CZ - 2.2], 0.2, 'shout', 'scared', { hold: 'light' });
      c.frame('reinaldo', { yaw: 0.4, d: 4.4, h: 1.4, f: 44, to: { d: 4.0 } }); }],
    [tP, (t0, t1) => { ART(c, { ...STORM, snowfall: 1.2, crack: { line: 1, w }, snowAt: [CX, CZ], dog: { x: CX + 0.5, z: CZ + 2.3 + w, ry: PI, light: 1, glow: 2.2, s: 1.2 } }); hide(c, ['davi']); S(c, 'davi', DSOUTH(w), PI, 'idle', 'scared');
      pan(c, [CX - 0.5, 1.5, CZ - 5.5], [CX - 0.4, 1.4, CZ - 4.8], [CX + 0.3, 0.6, CZ + w + 2], null, 44, t0, t1); tint(c, 'rgba(0,0,10,.35)'); if (t > tC) cardAt(c, tC + 0.2, '💡 A COLEIRA DO PUDIM', { y: 70 }); }],
    [tA, (t0, t1) => { ART(c, { ...STORM, snowfall: 0.8, crack: { line: 1, w }, snowAt: [CX, CZ], dog: { x: CX + 1.0, z: CZ + 2.3 + w, ry: PI, light: 1, s: 1.2 } }); hide(c, ['davi']); S(c, 'davi', DSOUTH(w), PI, 'shout', 'scared');
      c.frame('davi', { yaw: 0.2, d: 3.0, h: 0.9, f: 44, to: { d: 2.7 } }); c.bubble(c.CH.davi, 'Tô aqui!', tA + 0.2, t1); }]]);
  c.sfx('wind', 0.1, 0.5); c.sfx('twinkle', tP + 0.2, 0.3); };

SHOTS.b24 = (c) => { const t = c.t; const tD = at(c, 'e deitou por cima'); noMini(c);
  const w = 2.3; hide(c, ['reinaldo']);
  const k = ease.io(prog(t, tD - 0.2, tD + 0.9));
  const br = t < tD - 0.2 ? { x: CX - 1.2, z: CZ - 4.5, ry: 0.2, y: 0.02 } : { x: CX, z: lerp(CZ - 4.5, CZ + w / 2, k), ry: lerp(0.2, 0, k), y: 0.08 };
  ART(c, { ...STORM, snowfall: 0.7, crack: { line: 1, w }, snowAt: [CX, CZ], bridge: br, dog: { x: CX + 0.5, z: CZ + 2.3 + w, ry: PI, light: 1, s: 1.2 } });
  S(c, 'reinaldo', [CX - 0.9, 0, CZ - 3.4 + k * 1.5], PI * 0.1, t < tD ? 'carry' : 'carry', 'angry');
  hide(c, ['reinaldo', 'davi']); S(c, 'davi', DSOUTH(w), PI, 'idle', 'scared');
  if (t < tD - 0.2) c.frame('reinaldo', { yaw: 0.6, d: 4.2, h: 1.2, f: 44, to: { d: 3.8 } });
  else pan(c, [CX - 6, 4.5, CZ + 1], [CX - 5.6, 4.2, CZ + 1.2], [CX, 0, CZ + 0.8], null, 44, tD - 0.2, c.dur);
  cardAt(c, tD + 0.6, '🛷 UMA PONTE DE TRENÓ', { y: 70 }); c.sfx('thud', tD + 0.8, 0.5);
};

SHOTS.b25 = (c) => { const t = c.t; const tP = at(c, 'O Seu Reinaldo puxou'), tU = at(c, 'Um segundo depois'); noMini(c);
  const w = t < tU ? 2.3 : 2.3 + ease.io(prog(t, tU, tU + 1.2)) * 2.5; const fall = t < tU ? 0 : prog(t, tU, tU + 0.6);
  const k = prog(t, 0.2, tP); const dz = lerp(CZ + w - 0.2, CZ - 0.4, k);
  ART(c, { ...STORM, snowfall: 0.6, crack: { line: 1, w }, snowAt: [CX, CZ], bridge: fall > 0.99 ? null : { x: CX, z: CZ + 2.3 / 2 + fall * 1.4, ry: fall * 0.5, y: 0.08 - fall * 1.8 } });
  hide(c, ['reinaldo', 'davi']);
  if (t < tP) { S(c, 'reinaldo', [CX, 0, CZ - 1.4], 0, 'point', 'worried', { hold: 'light' }); c.track('davi', [{ t: 0, p: [CX, 0.1, dz], ry: PI, a: 'crouch', e2: 'scared', hold: 'dog' }]); }
  else { S(c, 'reinaldo', [CX, 0, CZ - 2.2], 0, 'hug', 'cry'); S(c, 'davi', [CX, 0, CZ - 1.6], PI, 'hug', 'cry', { hold: 'dog' }); }
  cuts(c, [[0, (t0, t1) => pan(c, [CX + 5, 2.2, CZ + 0.5], [CX + 4.6, 2.0, CZ + 0.6], [CX, 0.4, CZ + 0.8], null, 44, t0, t1)],
    [tP, (t0, t1) => c.frame('reinaldo', { yaw: 1.2, d: 4.0, h: 1.1, f: 44, to: { d: 3.6 } })],
    [tU, (t0, t1) => pan(c, [CX - 4, 2.6, CZ - 3], [CX - 4.4, 2.8, CZ - 3.4], [CX, -0.2, CZ + 1.5], null, 44, t0, t1)]]);
  if (t > tU) stampAt(c, tU + 0.5, '💦 O TRENÓ CAIU', { color: '#9ad0ff' });
  c.sfx('ice', 0.3, 0.4); c.sfx('splash', tU + 0.4, 0.5); };

SHOTS.b26 = (c) => { const t = c.t; const tS = at(c, 'A doutora Simone contou'), tD = at(c, 'Duzentos de duzentos'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const w = 4.8 + prog(t, t0, t1) * 16; ART(c, { ...STORM, snowfall: 0.5, lamp: 1, crack: { line: 1, w }, snowAt: [CX, CZ] }); hide(c, []); pan(c, [CX - 20, 16, CZ - 20], [CX - 18, 15, CZ - 18], [CX, 0, CZ + 8], null, 46, t0, t1); c.tag([ART_KENNEL[0], 2, ART_KENNEL[1] + w], '🐶 CANIL', 'gold', 0.3, t1); }],
    [tS, (t0, t1) => { c.env('seahab', { night: true }); hide(c, ['simone', 'davi', 'reinaldo']); S(c, 'simone', [0, 0, 1.6], PI, t < tD ? 'point' : 'cheer', 'happy'); S(c, 'davi', [-1.2, 0, -0.4], 0.3, 'hold', 'happy', { hold: 'dog' }); S(c, 'reinaldo', [-2.2, 0, -0.8], 0.4, 'clap', 'happy');
      crowd(c, 18, -5, 5, -3.2, -1.4, 0, (i) => t < tD ? 'idle' : ['cheer', 'clap'][i % 2], 'happy'); pan(c, [3.5, 2.4, 3.2], [3.2, 2.3, 3.0], [0, 1.2, 0], null, 50, t0, t1); if (t > tD) stampAt(c, tD + 0.2, '200 DE 200 ✅', { color: '#7dff9a' }); }]]);
  c.sfx('cheer', tD + 0.3, 0.4); };

// ===================== FINAL =====================
SHOTS.b27 = (c) => { const t = c.t; const tA = at(c, 'arrastou tudo'); noMini(c); hide(c, []);
  cuts(c, [[0, (t0, t1) => { ART(c, { ...NIGHT, aurora: 0.6, lamp: 1 }); pan(c, [CX + 14, 9, CZ - 14], [CX + 12, 8.4, CZ - 12], [CX, 0, CZ + 4], null, 46, t0, t1); cardAt(c, 0.4, '📅 UMA SEMANA DEPOIS', { y: 70 }); cardAt(c, 1.6, '🧊 O MAR CONGELOU DE NOVO', { y: 200, b: '#9ad0ff' }); }],
    [tA, (t0, t1) => { const k = prog(t, t0, t1); const X = 26 - k * 5, Z = 14; ART(c, { ...NIGHT, aurora: 0.6, lamp: 1, sleds: [[X, Z, -PI / 2], [X, Z + 3, -PI / 2]] });
      for (let i = 0; i < 14; i++) c.mini(i, { p: [X - 3 - (i % 7) * 0.8, 0, Z - 0.8 + ((i / 7) | 0) * 4.4], ry: -PI / 2, a: 'carry', e: 'happy' }); pan(c, [X + 2, 3, Z + 11], [X, 3, Z + 10], [X - 4, 0.8, Z + 1.5], null, 44, t0, t1); cardAt(c, tA + 0.3, '🎿 DE VOLTA PELOS ESQUIS', { y: 70, b: '#7dff9a' }); }]]);
};

SHOTS.b28 = (c) => { const t = c.t; const tN = at(c, 'aqui o chão anda'); noMini(c); hide(c, ['luiza', 'davi']);
  ART(c, { tod: 'midnight', sign: t < tN ? 'VILA DERIVA|POPULAÇÃO: 200' : 'AQUI O CHÃO ANDA.|A GENTE ANDA JUNTO.' });
  S(c, 'luiza', [ART_SIGN[0] - 2, 0, ART_SIGN[1] + 1.4], 0.5, 'point', 'happy'); S(c, 'davi', [ART_SIGN[0] + 1.8, 0, ART_SIGN[1] + 1.4], -0.4, 'cheer', 'happy');
  pan(c, [ART_SIGN[0] + 1, 1.9, ART_SIGN[1] + 7.5], [ART_SIGN[0] + 0.8, 1.9, ART_SIGN[1] + 6.2], [ART_SIGN[0], 1.6, ART_SIGN[1]], null, 44); c.sfx('tada', tN, 0.35); };

SHOTS.b29 = (c) => { const t = c.t; const tU = at(c, 'é ele o primeiro'); noMini(c); hide(c, ['davi']);
  ART(c, { ...NIGHT, aurora: 1, lamp: 1, dog: { x: 1.0, z: 4.6, ry: 0.4, light: 1, howl: t > tU, wag: t < tU, s: 1.3 } });
  S(c, 'davi', [0, 0, 4.2], 0.6, t < tU ? 'idle' : 'clap', 'happy');
  pan(c, [2.5, 1.2, 8.5], [2.2, 1.1, 7.6], [0.6, 0.8, 4.4], [0.6, 1.2, 4.4], 44); if (t > tU) stampAt(c, tU + 0.2, '🐺 AUUUU!', { color: '#ffd21f' }); c.sfx('bark', tU + 0.1, 0.4); };

SHOTS.b30 = (c) => { hide(c, ['luiza', 'reinaldo', 'simone', 'davi']); noMini(c); c.env('outro', {});
  S(c, 'luiza', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'reinaldo', [-0.8, 0, -0.3], 0.1, 'wave', 'happy'); S(c, 'simone', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'davi', [2.3, 0, 0.2], -0.2, 'cheer', 'happy', { hold: 'dog' });
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
