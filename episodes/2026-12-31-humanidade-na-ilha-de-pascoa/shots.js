// LONGO: "E se a humanidade tivesse que recomeçar na Ilha de Páscoa?" — palito, 1920x1080.
// Cenário novo: 'rapanui' (engine/envs40.js): Vila Moai (y=1,2) com casas-barco, ahu com 15 moais em z=18,6 (olhando pra −z), praia z 20..30,
// mar em +z {recede, wave, flood, wreck}, Morro do Vigia em RAP_TOP (−10,−60), jardins de pedra, galinheiro RAP_HEN, sino RAP_BELL, placa RAP_SIGN,
// galinha {hen}, ovo {egg}, moai andando {walker}, cordas {ropes}, moais caindo/levantando {fall, lift}.
// Reaproveita: `street`/`farm` (Grande Pó), `ship` (viagem), `void`, `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { RAP_H, RAP_Y0, RAP_AHU_Y, RAP_TOP, RAP_BELL, RAP_SIGN, RAP_MOAI, RAP_HEN } from '/engine/envs40.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  isadora: { style: 'palito', ...P0, shirt: 0x2a9d8f, trim: 0xffffff, shorts: 0x2b2d42, hair: 'lia', scale: 0.96 },
  galdino: { style: 'palito', ...P0, shirt: 0xf2c200, trim: 0x2e6fb5, shorts: 0x3a3a4a, hair: 'old', cap: 0xf2f2f2 },
  tereza: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  theo: { style: 'palito', ...P0, shirt: 0xe76f51, trim: 0xffffff, shorts: 0x2e6fb5, cap: 0x2e6fb5, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#ffd21f'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;backdrop-filter:sepia(0.85) contrast(1.05);box-shadow:inset 0 0 200px 80px rgba(60,35,10,.5)"></div>` + (label ? `<div class="abs" style="left:60px;top:50px;font-size:64px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) c.mini(i, { p: [0, -60, 0] }); };
const G = (x, z, dy = 0) => [x, RAP_H(x, z) + dy, z];
const RAP = (c, p = {}) => c.env('rapanui', p);
const crowdG = (c, n, x0, x1, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); c.mini(i0 + i, { p: G(x, z), ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const LVL = (rec = 0, fl = 0) => -3.8 * rec + 4.6 * fl;
// caminho da vila até o topo do morro (u 0..1)
const PATH = (u, off = 0) => { const x = lerp(2, RAP_TOP[0] + 2, u) + off, z = lerp(4, RAP_TOP[1] + 6, u); return G(x, z); };
const PATH_RY = Math.atan2(RAP_TOP[0] + 2 - 2, RAP_TOP[1] + 6 - 4);
// galinha no colo de quem está em p olhando ry
const inArms = (p, ry, s = 1) => ({ x: p[0] + Math.sin(ry) * 0.42 * s, y: p[1] + 1.02 * s, z: p[2] + Math.cos(ry) * 0.42 * s, ry, s: 0.9 });
const TOPC = G(RAP_TOP[0], RAP_TOP[1]);
const hillCrowd = (c, n = 70, a = 'idle', e = 'scared', ry = 0) => crowdG(c, n, RAP_TOP[0] - 9, RAP_TOP[0] + 7, RAP_TOP[1] - 5, RAP_TOP[1] + 8, ry, a, e);
const HILLCAM = (c, t0, t1) => { const X = RAP_TOP[0], Z = RAP_TOP[1]; pan(c, [X + 17, RAP_H(X + 17, Z + 6) + 2.8, Z + 6], [X + 16.4, RAP_H(X + 16.4, Z + 5.6) + 2.7, Z + 5.6], [X + 4, RAP_H(X + 4, Z + 1) + 1.0, Z + 1], null, 44, t0, t1); };
const BOATS = [[-8, 27, 0.3], [-4, 26.5, -0.2], [10, 27, 0.15], [24, 25.5, -0.4]];
const tablet = () => { let g = ''; const R = (i) => ((i * 9301 + 49297) % 233280) / 233280; for (let r = 0; r < 5; r++) { g += '<div style="display:flex;gap:18px;margin:10px 0;' + (r % 2 ? 'transform:scaleY(-1)' : '') + '">'; for (let k = 0; k < 9; k++) { const i = r * 9 + k, a = R(i), b = R(i + 77);
      g += `<svg width="58" height="64" viewBox="0 0 58 64"><g stroke="#2a1a0a" stroke-width="5" fill="none" stroke-linecap="round"><circle cx="29" cy="14" r="${7 + a * 4}"/><path d="M29 ${22 + a * 4} L29 46 M29 30 L${10 + b * 8} ${a > 0.5 ? 20 : 40} M29 30 L${48 - a * 8} ${b > 0.5 ? 20 : 40} M29 46 L${16 + b * 6} 60 M29 46 L${42 - a * 6} 60"/></g></svg>`; } g += '</div>'; }
  return `<div class="abs" style="left:360px;top:250px;width:1200px;padding:30px 40px;border-radius:40px;background:linear-gradient(#8a5a32,#6a4022);box-shadow:0 30px 60px rgba(0,0,0,.6), inset 0 0 40px rgba(0,0,0,.4)">${g}</div>`; };

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tM = at(c, 'mas o mar'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); pan(c, [-36, 26, -24], [-30, 24, -18], [6, 2, 40], null, 44, t0, t1); fic(c); }],
    [tM, (t0, t1) => { const r = 0.15 + prog(t, t0, t1) * 0.55; RAP(c, { tod: 'day', recede: r, boats: BOATS }); pan(c, [14, 3.6, 22], [13, 3.4, 23], [0, -1, 60], [-2, -1.5, 62], 46, t0, t1); stampAt(c, tM + 0.7, '⚠️ O MAR ESTÁ INDO EMBORA', { color: '#ff3b30', top: 690 }); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('waves', 0.1, 0.4); c.sfx('dramatic', tM + 0.5, 0.45); };

SHOTS.b02 = (c) => { const t = c.t; const tH = at(c, 'E lá no horizonte'); hide(c, ['theo']); noMini(c);
  const k = prog(t, 0, tH); const tp = G(3, 40 + k * 3), hp = { x: 3.6, z: 43 + k * 3.2 };
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', recede: 1, hen: { x: hp.x, z: hp.z, ry: 0.2, walk: 1, peck: k > 0.6 } }); c.track('theo', [{ t: 0, p: G(3, 40), ry: 0.1, a: 'run', e2: 'happy' }, { t: tH, p: G(3, 43), ry: 0.1, a: 'run', e2: 'happy' }]);
      c.frame('theo', { yaw: 0.6, d: 3.6, h: 0.7, f: 44, to: { d: 3.2 } }); c.bubble(c.CH.theo, 'Farofa! Volta aqui!', 0.5, tH - 0.2); }],
    [tH, (t0, t1) => { const z = 125 - prog(t, t0, t1) * 30; RAP(c, { tod: 'day', recede: 1, wave: { z, h: 17 }, hen: { x: 3.6, z: 46.2, ry: 0, peck: 1 } }); S(c, 'theo', G(3, 43), 0.1, 'lookup', 'scared');
      pan(c, [2.2, RAP_H(2, 37) + 1.4, 37], [2.4, RAP_H(2, 37) + 1.3, 37.6], [4, 6, 200], null, 46, t0, t1); cardAt(c, tH + 0.5, '🌊 UMA PAREDE DE ÁGUA', { b: '#ff6b6b', y: 70 }); }]]);
  c.sfx('waves', 0.1, 0.3); c.sfx('heartbeat', tH, 0.45); c.sfx('riser', tH + 0.2, 0.3); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 5 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,190,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Foi o Grande Pó'), tP = at(c, 'As plantações'); hide(c, ['isadora', 'galdino']); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('street', { tod: 'gray' }); S(c, 'isadora', [-1.0, 0, 3.0], PI + 0.3, 'tired', 'worried'); S(c, 'galdino', [1.0, 0, 3.4], PI - 0.3, 'tired', 'scared');
      pan(c, [2.5, 2.0, 10], [2.0, 1.9, 8.6], [0, 1.4, 2], null, 46, t0, t1); tint(c, 'rgba(110,110,110,.42)'); if (t > tG) title(c, '🌫️ O GRANDE PÓ', tG, { bg: '#5a5a66', top: 740 }); }],
    [tP, (t0, t1) => { c.env('farm', { dead: 1 }); hide(c, ['galdino']); S(c, 'galdino', [0, 0, 4], PI, 'kneel', 'sad'); pan(c, [3, 2.4, 10], [2.5, 2.2, 9], [0, 0.8, 3], null, 46, t0, t1); tint(c, 'rgba(120,120,120,.45)'); stampAt(c, tP + 1.2, '😷 PERIGO NO AR', { color: '#9aa0a8', top: 690 }); }]]);
  c.sfx('wind', 0.2, 0.3); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tE = at(c, 'Então trezentos'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); pan(c, [60, 30, 160], [50, 28, 150], [0, 0, 40], null, 46, t0, t1); title(c, '🌊 O PÓ NÃO ATRAVESSA O MAR', 0.5, { bg: '#2e6fb5', top: 760 }); }],
    [tE, (t0, t1) => { c.env('ship', { tod: 'day', waves: 0.5 }); for (let i = 0; i < 40; i++) { const x = -5 + (i % 8) * 1.4, z = -6 - ((i / 8) | 0) * 1.6; c.mini(i, { p: [x, 0.2, z], ry: PI + (i % 3 - 1) * 0.3, a: i % 4 ? 'idle' : 'wave', e: 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); }
      pan(c, [-20, 9, 4], [-18, 8.5, 0], [0, 1.5, -10], null, 46, t0, t1); cardAt(c, tE + 0.3, '🇧🇷 300 BRASILEIROS', { b: '#7dff9a', y: 70 }); }]]);
  c.sfx('waves', 0.1, 0.35); };

SHOTS.b06 = (c) => { const t = c.t; const tC = at(c, 'A cidade mais perto'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); pan(c, [-180, 140, 220], [-120, 130, 220], [0, 0, -60], [20, 0, -60], 46, t0, t1); title(c, '🗿 RAPA NUI', 0.3, { bg: '#2e6fb5', top: 760 }); cardAt(c, 2.0, '~160 km² · NO MEIO DO PACÍFICO', { y: 70 }); }],
    [tC, (t0, t1) => { c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46); const k = ease.io(prog(t, t0 + 0.3, t0 + 2.2));
      c.ui(`<div class="abs" style="left:260px;top:520px;width:1400px;height:8px;background:repeating-linear-gradient(90deg,#fff 0 30px,transparent 30px 50px);clip-path:inset(0 ${(1 - k) * 100}% 0 0)"></div>
        <div class="abs" style="left:180px;top:450px;font-size:110px">🗿</div><div class="abs" style="left:150px;top:600px;font-size:44px;color:#fff;font-weight:900">RAPA NUI</div>
        <div class="abs" style="left:1600px;top:450px;font-size:110px;opacity:${k}">🇨🇱</div><div class="abs" style="left:1600px;top:600px;font-size:44px;color:#fff;font-weight:900;opacity:${k}">CHILE</div>`);
      bigAt(c, t0 + 1.2, '~3.500 km', { y: 300, color: '#ffd21f' }); }]]);
  c.sfx('whoosh', tC, 0.4); };

SHOTS.b07 = (c) => { const t = c.t; const tQ = at(c, 'Quase mil'), tC = at(c, 'E quase todos'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); pan(c, [-12, 3.4, 11.5], [-5, 3.6, 12], [-4, 5.2, 18.6], [3, 5.2, 18.6], 46, t0, t1); if (t > tQ) cardAt(c, tQ, '🗿 QUASE 1.000 MOAIS', { y: 70 }); }],
    [tC, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); crowdG(c, 20, -12, 14, -2, 10, PI, 'walk', 'happy'); pan(c, [10, 8, 40], [6, 8.5, 38], [0, 3, 0], null, 46, t0, t1); cardAt(c, tC + 0.4, '🔙 DE COSTAS PRO MAR · OLHANDO PRA TERRA', { y: 70, b: '#9ad0ff', size: 44 }); }]]);
  c.sfx('waves', 0.1, 0.25); };

SHOTS.b07b = (c) => { const t = c.t; const tN = at(c, 'E até hoje'); hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  if (t > 0.3) c.ui(`<div style="opacity:${ease.oo(prog(t, 0.3, 0.8))}">${tablet()}</div>`); cardAt(c, 0.5, '📜 RONGORONGO', { y: 70 }); if (t > tN) stampAt(c, tN, '❓ NINGUÉM CONSEGUE LER', { top: 690, color: '#ffd21f' }); c.sfx('page', 0.3, 0.4); };

SHOTS.b08 = (c) => { const t = c.t; const tG = at(c, 'E o Seu Galdino'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, ['isadora']); S(c, 'isadora', G(2, 24), PI - 0.3, 'point', 'happy');
      c.frame('isadora', { yaw: -0.4, d: 4.2, h: 1.3, f: 44, to: { d: 3.6 } }); cardAt(c, 0.5, '🌊 ISADORA · ESTUDA ONDAS GIGANTES', { y: 70, b: '#9ad0ff' }); }],
    [tG, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, ['galdino']); S(c, 'galdino', G(-6, 25.5), 0.6, 'talk', 'happy', { hold: 'rod' });
      c.frame('galdino', { yaw: 0.4, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, tG + 0.3, '🎣 SEU GALDINO · PESCADOR DE NORONHA', { y: 70, size: 46 }); }]]);
};

SHOTS.b09 = (c) => { const t = c.t; const tT = at(c, 'E o Theo'), tF = at(c, 'Ela seguia'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, ['tereza']); S(c, 'tereza', G(-2, 2), 0.3, 'talk', 'happy'); c.frame('tereza', { yaw: 0.3, d: 4.0, h: 1.3, f: 44, to: { d: 3.5 } }); cardAt(c, 0.4, '🩺 DOUTORA TEREZA', { y: 70, b: '#ff9a9a' }); }],
    [tT, (t0, t1) => { const k = prog(t, t0, t1); const x = lerp(-4, 3, k); RAP(c, { tod: 'day', boats: BOATS, hen: { x: x - 1.0, z: 4.4, ry: PI / 2, walk: 1 } }); hide(c, ['theo']); c.track('theo', [{ t: t0, p: G(-4, 4.6), ry: PI / 2, a: 'walk', e2: 'happy' }, { t: t1, p: G(3, 4.6), ry: PI / 2, a: 'walk', e2: 'happy' }]);
      pan(c, [lerp(-4, 3, k) + 0.5, 2.6, 9.5], [lerp(-4, 3, k) + 0.8, 2.5, 9.2], [x - 0.2, 1.6, 4.5], null, 46, t0, t1); cardAt(c, t0 + 0.3, '🐔 THEO + FAROFA', { y: 70, b: '#ffb36b' }); if (t > tF) c.bubble(c.CH.theo, 'Junto, Farofa!', tF, t1); }]]);
  c.sfx('rooster', tT + 0.5, 0.3); };

// ===================== VANTAGENS =====================
SHOTS.b10 = (c) => { const t = c.t; const tC = at(c, 'As casas'), tO = at(c, 'O Seu Galdino ensinou'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, []); crowdG(c, 30, -24, 24, -12, 14, 0, (i) => i % 3 ? 'walk' : 'idle', 'happy'); pan(c, [40, 22, 44], [30, 20, 46], [-4, 2, 4], null, 46, t0, t1); title(c, '🏝️ VILA MOAI', 0.4, { bg: '#2a9d8f', top: 760 }); }],
    [tC, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, []); pan(c, [-1, 3.4, 1.5], [-1.5, 3.2, 2.5], [-9, 1.6, 8.5], null, 44, t0, t1); cardAt(c, tC + 0.3, '⛵ CASAS EM FORMA DE BARCO', { y: 70 }); }],
    [tO, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); hide(c, ['galdino']); S(c, 'galdino', G(-6.5, 28.2), PI / 2 + 0.5, 'point', 'happy', { hold: 'rod' }); for (let i = 0; i < 6; i++) c.mini(i, { p: G(-4 + i * 1.6, 28.4 + (i % 2) * 0.4), ry: -0.3, a: 'hold', e: 'happy', s: i % 3 === 0 ? 0.62 : 0.95 });
      pan(c, [1.5, RAP_H(1, 35) + 1.8, 35], [0.5, RAP_H(1, 34.5) + 1.7, 34.5], [-1.5, 1.0, 28], null, 46, t0, t1); stampAt(c, tO + 0.5, '🐟 PEIXE TODO DIA', { color: '#7dff9a', top: 690 }); }]]);
  c.sfx('waves', 0.1, 0.25); };

SHOTS.b11 = (c) => { const t = c.t; const tJ = at(c, 'o jardim de pedra'), tB = at(c, 'E a batata-doce'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS, gardens: 0.4 }); hide(c, ['isadora']); S(c, 'isadora', G(-25.5, -4), 0.8, 'idle', 'worried'); pan(c, [-19, 3.6, -0.5], [-19.5, 3.5, -1], [-28, 2.0, -7], null, 46, t0, t1); cardAt(c, 0.6, '💨 VENTO · 🏜️ QUASE SEM RIO', { y: 70 }); }],
    [tJ, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS, gardens: tB < t ? 1 : 0.6 }); hide(c, ['isadora']); S(c, 'isadora', G(-26, -8), 0.5, 'kneel', 'happy'); crowdG(c, 8, -36, -16, -20, -4, 0.5, 'kneel', 'happy');
      pan(c, [-18, 5, 1], [-18.5, 4.8, 0.5], [-27, 1.2, -11], null, 46, t0, t1); title(c, '🪨 JARDIM DE PEDRA', tJ, { bg: '#5a7a3a', top: 70, size: 66 }); if (t > tB) stampAt(c, tB, '🍠 BATATA-DOCE', { top: 820, color: '#ffb36b' }); }]]);
};

SHOTS.b12 = (c) => { const t = c.t; const tE = at(c, 'Mas um estudo'), tS = at(c, 'sem colapso'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46); stampAt(c, 0.4, '❌ "DESTRUÍRAM TUDO SOZINHOS"', { top: 480, color: '#ff6b6b', size: 74 }); }],
    [tE, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); crowdG(c, 90, -30, 28, -16, 14, 0, (i) => i % 4 ? 'idle' : 'walk', 'happy'); pan(c, [30, 26, 46], [20, 24, 46], [-4, 1, -2], null, 46, t0, t1);
      cardAt(c, t0 + 0.3, '🔬 Science Advances · 2024', { y: 70, b: '#9ad0ff', size: 42 }); bigAt(c, t0 + 1.4, '~3.000 PESSOAS', { y: 330 }); if (t > tS) stampAt(c, tS, '✅ SEM COLAPSO', { color: '#7dff9a', top: 690 }); }]]);
};

SHOTS.b13 = (c) => { const t = c.t; const tA = at(c, 'os moais andavam'), tT = at(c, 'Cientistas testaram'); hide(c, []); noMini(c);
  const k = prog(t, tT, c.dur); const wz = lerp(-4, -10, k), rock = Math.sin(t * 2.4); const WK = { x: 14, z: wz, ry: PI, rock, s: 0.55 };
  const top = (dx) => [14 + dx, RAP_H(14, wz) + 4.4, wz]; const mk = (i) => { const side = i < 6 ? -1 : i < 12 ? 1 : 0; const j = i % 6; return side ? G(14 + side * (4 + j * 0.9) - rock * 0.4, wz + (j - 2.5) * 0.7) : G(14 + (j - 2.5) * 0.7, wz + 5 + j * 0.2); };
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS }); pan(c, [-8, 4, 6], [-10, 4.4, 8], [0, 6, 18.6], null, 40, t0, t1); if (t > tA) stampAt(c, tA, '🚶 OS MOAIS ANDAVAM', { top: 820, color: '#9ad0ff' }); }],
    [tT, (t0, t1) => { const RP = []; for (let i = 0; i < 18; i++) { const p = mk(i); c.mini(i, { p, ry: i < 6 ? PI / 2 : i < 12 ? -PI / 2 : PI, a: 'carry', e: 'happy', s: 0.95 }); if (i % 6 === 2) RP.push([top(0), [p[0], p[1] + 1.0, p[2]]]); }
      RAP(c, { tod: 'day', boats: BOATS, walker: WK, ropes: RP }); pan(c, [23, 4.4, 3], [22, 4.2, 0], [14, 2.2, wz], null, 46, t0, t1);
      cardAt(c, t0 + 0.3, '👥 18 PESSOAS · 3 CORDAS · 4 TONELADAS', { y: 70, size: 44 }); bigAt(c, t0 + 4.0, '100 m ≈ 40 min', { y: 870, size: 100 }); }]]);
  c.sfx('crank', tT + 0.2, 0.2); };

SHOTS.b14 = (c) => { const t = c.t; const tC = at(c, 'ela ciscava'); hide(c, ['theo']); noMini(c);
  RAP(c, { tod: 'dusk', recede: 0.45, hen: { x: 1.2 + Math.sin(t * 0.6) * 0.4, z: 37, ry: 0.4 + Math.sin(t) * 0.6, peck: 1 } }); S(c, 'theo', G(-0.4, 36.4), 0.8, 'crouch', 'happy');
  cuts(c, [[0, (t0, t1) => { pan(c, [-5, 2.0, 41], [-4.6, 1.8, 40.4], [0.4, -0.4, 36.6], null, 44, t0, t1); }],
    [tC, (t0, t1) => { pan(c, [2.6, 0.4, 39.6], [2.4, 0.3, 39.2], [0.8, -0.5, 36.8], null, 40, t0, t1); cardAt(c, tC + 0.3, '🦀 1, 2, 3...', { y: 70, b: '#ffb36b' }); }]]);
  c.sfx('waves', 0.1, 0.3); c.sfx('rooster', tC, 0.3); };

SHOTS.b14b = (c) => { const t = c.t; const tH = at(c, 'os hare moa'), tV = at(c, 'A vila fez'); hide(c, ['theo']); noMini(c);
  const hp = { x: RAP_HEN[0] + 0.4, z: RAP_HEN[1] + 1.6, ry: PI, walk: t < tV ? 0 : 1 }; if (t > tV) hp.z = lerp(RAP_HEN[1] + 1.6, RAP_HEN[1] + 0.9, prog(t, tV, tV + 1.6));
  RAP(c, { tod: 'day', boats: BOATS, hen: hp }); S(c, 'theo', G(RAP_HEN[0] + 1.4, RAP_HEN[1] + 2.2), PI + 0.5, t < tV ? 'point' : 'cheer', 'happy');
  cuts(c, [[0, (t0, t1) => { pan(c, [RAP_HEN[0] + 5, 3.4, RAP_HEN[1] + 7], [RAP_HEN[0] + 4.2, 3.2, RAP_HEN[1] + 6.3], [RAP_HEN[0], 1.8, RAP_HEN[1]], null, 46, t0, t1); cardAt(c, 0.5, '👑 CASA DE REI', { y: 70 }); }],
    [tH, (t0, t1) => { pan(c, [RAP_HEN[0] - 3.0, 2.7, RAP_HEN[1] + 5.6], [RAP_HEN[0] - 2.7, 2.6, RAP_HEN[1] + 5.2], [RAP_HEN[0] + 0.4, 1.6, RAP_HEN[1] + 0.6], null, 40, t0, t1); cardAt(c, tH + 0.2, '🐔 HARE MOA · GALINHEIRO DE PEDRA', { y: 70, b: '#9ad0ff', size: 46 }); }]]);
  c.sfx('rooster', 0.6, 0.3); };

// ===================== PREÇO =====================
SHOTS.b15 = (c) => { const t = c.t; const tE = at(c, 'E de lá'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'gray', boats: BOATS, waves: 0.5 }); pan(c, [0, 8, 6], [0, 9, 10], [0, 2, 200], null, 46, t0, t1); title(c, '💸 O PREÇO', 0.3, { bg: '#d62828', top: 760 }); }],
    [tE, (t0, t1) => { RAP(c, { tod: 'gray', boats: BOATS, waves: 0.6 }); pan(c, [30, 3, 60], [28, 3, 58], [0, 2, 0], null, 46, t0, t1); stampAt(c, tE + 0.4, '🌊 TSUNAMI', { color: '#ff3b30', top: 400, size: 120 }); }]]);
  c.sfx('waves', 0.1, 0.4); c.sfx('dramatic', tE + 0.3, 0.4); };

SHOTS.b16 = (c) => { const t = c.t; const tN = at(c, 'nove vírgula'), tO = at(c, 'E a onda atravessou'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46); cardAt(c, 0.3, '🇨🇱 CHILE · 1960', { y: 120 }); if (t > tN) { bigAt(c, tN, '9,5', { y: 560, size: 260, color: '#ff6b6b', glow: 'rgba(255,60,60,.7)' }); c.shake(0.25 * (1 - prog(t, tN, tN + 1.5))); } }],
    [tO, (t0, t1) => { RAP(c, { tod: 'day', wave: { z: 160 - prog(t, t0, t1) * 70, h: 9 } }); pan(c, [-30, 14, 0], [-26, 13, 2], [10, 3, 60], null, 46, t0, t1); sepia(c, '1960'); }]]);
  c.sfx('boom', tN, 0.5); c.sfx('waves', tO, 0.5); };

SHOTS.b17 = (c) => { const t = c.t; const tE = at(c, 'Eles só ficaram'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', fall: 0.4 + prog(t, 0, 1.4) * 0.6, hideLow: true, gardens: 0, sign: false }); pan(c, [26, 12, 4], [22, 11, 2], [0, 1.5, 14], null, 46, t0, t1); sepia(c, '1960'); cardAt(c, 0.6, '🗿 TONGARIKI · 15 MOAIS', { y: 150 }); }],
    [tE, (t0, t1) => { RAP(c, { tod: 'day', hideLow: true, gardens: 0, sign: false }); pan(c, [-14, 4, 4], [-8, 4.2, 5], [-4, 5, 18.6], [4, 5, 18.6], 44, t0, t1); sepia(c, 'ANOS 90'); cardAt(c, tE + 0.4, '🏗️ GUINDASTE DO JAPÃO', { y: 150 }); }]]);
  c.sfx('crash', 0.4, 0.4); };

SHOTS.b18 = (c) => { const t = c.t; const tM = at(c, 'Mas o mar avisa'), tR = at(c, 'Se o mar recuar'), tC = at(c, 'Não pega nada'); noMini(c); hide(c, ['isadora', 'theo']);
  RAP(c, { tod: 'day', boats: BOATS }); S(c, 'isadora', G(RAP_SIGN[0] + 1.6, RAP_SIGN[1] - 0.8), PI + 0.5, t < tR ? 'talk' : 'point', 'happy'); S(c, 'theo', G(RAP_SIGN[0] - 0.2, RAP_SIGN[1] - 3.4), 0.1, 'sit', 'happy');
  for (let i = 0; i < 10; i++) if (i !== 2) c.mini(i, { p: G(RAP_SIGN[0] - 3 + (i % 5) * 1.4, RAP_SIGN[1] - 3.4 - ((i / 5) | 0) * 1.1), ry: 0.1, a: 'sit', e: 'happy', s: i % 2 ? 0.62 : 0.95 });
  cuts(c, [[0, (t0, t1) => { c.frame('isadora', { yaw: 0.5, d: 4.0, h: 1.3, f: 44, to: { d: 3.6 } }); c.bubble(c.CH.isadora, 'Terremoto longe a gente nem sente.', 0.6, tM - 0.2); }],
    [tR, (t0, t1) => { pan(c, [RAP_SIGN[0] + 0.5, 6.2, RAP_SIGN[1] - 12], [RAP_SIGN[0] + 0.3, 5.8, RAP_SIGN[1] - 11], [RAP_SIGN[0], 2.0, RAP_SIGN[1]], null, 46, t0, t1); if (t > tC) stampAt(c, tC, '🏃 CORRE!', { color: '#ff3b30', top: 690 }); }]]);
};

SHOTS.b19 = (c) => { const t = c.t; const tS = at(c, 'toca o sino'), tM = at(c, 'e todo mundo sobe'); noMini(c); hide(c, ['galdino']);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS, recede: 0.15 }); S(c, 'galdino', G(-2, 28), 0, 'pointup', 'worried'); c.frame('galdino', { yaw: PI - 0.4, d: 5, h: 1.2, f: 44, to: { d: 4.4 } }); }],
    [tS, (t0, t1) => { RAP(c, { tod: 'day', boats: BOATS, bell: 1 }); S(c, 'galdino', G(RAP_BELL[0] + 0.1, RAP_BELL[1] - 0.6), 0, 'crank', 'happy'); pan(c, [RAP_BELL[0] - 4, 3, RAP_BELL[1] - 4], [RAP_BELL[0] - 3.6, 3, RAP_BELL[1] - 3.6], [RAP_BELL[0], 3, RAP_BELL[1]], null, 44, t0, t1); c.sfx('clang', t0 + 0.1, 0.5); c.sfx('clang', t0 + 0.8, 0.5); }],
    [tM, (t0, t1) => { const k = prog(t, t0, t1); RAP(c, { tod: 'day', boats: BOATS }); hide(c, []); for (let i = 0; i < 40; i++) c.mini(i, { p: PATH(clamp(0.3 + k * 0.35 - (i % 20) * 0.025, 0, 1), (i % 4 - 1.5) * 1.1), ry: PATH_RY, a: 'walk', e: 'happy', s: i % 5 === 0 ? 0.62 : 0.95 });
      pan(c, [12, 8, 0], [10, 9, -6], [-1, 3, -12], [-3, 6, -22], 46, t0, t1); cardAt(c, t0 + 0.3, '⛰️ MORRO DO VIGIA', { y: 70 }); }]]);
};

// ===================== CLÍMAX =====================
const GB = [6, 45]; // barco do Seu Galdino
const boatY = (rec, z = GB[1]) => Math.max(RAP_H(GB[0], z), LVL(rec)) - 0.25;
SHOTS.b20 = (c) => { const t = c.t; const tP = at(c, 'começou a puxar'), tE = at(c, 'O mar estava'); noMini(c); hide(c, ['galdino']);
  const rec = t < tP ? 0 : prog(t, tP, c.dur) * 0.4; const bz = GB[1] + (t > tP ? prog(t, tP, c.dur) * 3 : 0);
  RAP(c, { tod: 'day', recede: rec, boats: [[GB[0], bz, 0.2, 1], ...BOATS.slice(0, 3)] }); S(c, 'galdino', [GB[0], boatY(rec, bz) + 0.6, bz], PI + 0.2, 'sit', t < tP ? 'happy' : 'surprised', { hold: 'rod' });
  cuts(c, [[0, (t0, t1) => { pan(c, [GB[0] + 7, 2.5, 52], [GB[0] + 6, 2.2, 50], [GB[0], 0, 45], null, 44, t0, t1); fic(c); }],
    [tP, (t0, t1) => { c.frame('galdino', { yaw: 0.5, d: 4.0, h: 1.0, f: 44, to: { d: 3.6 } }); stampAt(c, tP + 0.3, '↘️ PUXANDO PRA FORA', { color: '#ff6b6b', top: 690 }); }],
    [tE, (t0, t1) => { pan(c, [GB[0] - 12, 4, 30], [GB[0] - 11, 3.6, 31], [GB[0], -2, 55], null, 44, t0, t1); stampAt(c, tE + 0.3, '⚠️ O MAR TÁ INDO EMBORA', { color: '#ff3b30', top: 690 }); }]]);
  c.sfx('waves', 0.1, 0.4); c.sfx('heartbeat', tP, 0.4); };

SHOTS.b21 = (c) => { const t = c.t; const tS = at(c, 'e tocou o sino'), tV = at(c, 'E a vila inteira'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); const bz = lerp(42, 33, k); RAP(c, { tod: 'day', recede: 0.5, boats: [[GB[0], bz, PI, 1], ...BOATS.slice(0, 3)] }); hide(c, ['galdino']); S(c, 'galdino', [GB[0], boatY(0.5, bz) + 0.5, bz], PI, 'crank', 'scared');
      pan(c, [GB[0] + 6, 2.6, bz + 1.5], [GB[0] + 6, 2.4, bz + 0.5], [GB[0], 0.4, bz], null, 44, t0, t1); }],
    [tS, (t0, t1) => { RAP(c, { tod: 'day', recede: 0.6, bell: 1, boats: BOATS }); hide(c, ['galdino']); S(c, 'galdino', G(RAP_BELL[0] + 0.1, RAP_BELL[1] - 0.6), 0, 'crank', 'shout'); pan(c, [RAP_BELL[0] - 3.4, 2.6, RAP_BELL[1] - 4], [RAP_BELL[0] - 3, 2.6, RAP_BELL[1] - 3.6], [RAP_BELL[0], 2.8, RAP_BELL[1]], null, 44, t0, t1); c.sfx('clang', t0 + 0.1, 0.6); c.sfx('clang', t0 + 0.6, 0.6); c.sfx('clang', t0 + 1.1, 0.6); }],
    [tV, (t0, t1) => { const k = prog(t, t0, t1); RAP(c, { tod: 'day', recede: 0.7, boats: BOATS }); hide(c, ['isadora', 'tereza']); for (let i = 0; i < 70; i++) c.mini(i, { p: PATH(clamp(k * 0.8 - (i % 35) * 0.02, 0, 1), (i % 5 - 2) * 1.0), ry: PATH_RY, a: 'run', e: 'scared', s: i % 5 === 0 ? 0.62 : 0.95 });
      c.track('isadora', [{ t: t0, p: PATH(0.05, 1.5), ry: PATH_RY, a: 'run', e2: 'scared' }, { t: t1, p: PATH(0.5, 1.5), ry: PATH_RY, a: 'run', e2: 'scared' }]); c.track('tereza', [{ t: t0, p: PATH(0.02, -1.5), ry: PATH_RY, a: 'run', e2: 'scared' }, { t: t1, p: PATH(0.45, -1.5), ry: PATH_RY, a: 'run', e2: 'scared' }]);
      pan(c, [12, 8, 0], [10, 10, -8], [-1, 3, -12], [-4, 7, -26], 46, t0, t1); stampAt(c, tV + 0.6, '🏃 PRO MORRO!', { color: '#ffd21f', top: 690 }); }]]);
};

SHOTS.b22 = (c) => { const t = c.t; const tF = at(c, 'Faltava um'), tT = at(c, 'O Theo tinha ido'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', recede: 0.85 }); hide(c, ['tereza']); hillCrowd(c, 70, 'idle', 'worried', PI / 2 - 0.2); const p = G(RAP_TOP[0] + 9, RAP_TOP[1] + 2.5); S(c, 'tereza', p, PI / 2 - 0.3, 'point', 'worried');
      HILLCAM(c, t0, t1); const n = Math.min(299, Math.floor(prog(t, 0.5, tF) * 299)); cardAt(c, 0.4, `🧮 ${n} / 300`, { y: 70 }); if (t > tF) stampAt(c, tF, '❗ FALTA UM', { color: '#ff3b30', top: 690 }); }],
    [tT, (t0, t1) => { RAP(c, { tod: 'day', recede: 1, hen: { x: 3.6, z: 46, ry: 0.4, peck: 1 } }); hide(c, ['theo']); S(c, 'theo', G(3, 44.6), 0.2, 'crouch', 'happy'); pan(c, [9, 3.2, 25], [8.6, 3.1, 25.6], [3, -1.2, 44.6], null, 26, t0, t1); cardAt(c, tT + 0.3, '🐔 THEO FOI BUSCAR A FAROFA', { y: 70, b: '#ff6b6b' }); }]]);
};

SHOTS.b23 = (c) => { const t = c.t; const tP = at(c, 'pegou o Theo'), tH = at(c, 'e no horizonte'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); RAP(c, { tod: 'day', recede: 1 }); hide(c, ['galdino']); c.track('galdino', [{ t: t0, p: PATH(0.3), ry: PATH_RY + PI, a: 'sprint', e2: 'scared' }, { t: t1, p: G(1, 10), ry: PATH_RY + PI, a: 'sprint', e2: 'scared' }]);
      c.frame('galdino', { yaw: 0.6, d: 5, h: 1.2, f: 44 }); }],
    [tP, (t0, t1) => { const gp = G(3.6, 44.2); RAP(c, { tod: 'day', recede: 1, hen: inArms(gp, PI) }); hide(c, ['galdino', 'theo']); S(c, 'galdino', gp, PI, 'carryidle', 'scared'); S(c, 'theo', G(2.4, 44.4), PI, 'idle', 'surprised');
      c.frame('galdino', { yaw: -0.5, d: 4.2, h: 1.0, f: 44, to: { d: 3.8 } }); }],
    [tH, (t0, t1) => { const gp = G(3.6, 44.2); RAP(c, { tod: 'day', recede: 1, wave: { z: 125 - prog(t, t0, t1) * 30, h: 17 }, hen: inArms(gp, 0) }); hide(c, ['galdino', 'theo']); S(c, 'galdino', gp, 0, 'carryidle', 'scared'); S(c, 'theo', G(2.4, 44.4), 0.1, 'lookup', 'scared');
      pan(c, [3, RAP_H(3, 39) + 1.5, 39], [3.1, RAP_H(3, 39) + 1.4, 39.5], [3, 5, 200], null, 46, t0, t1); cardAt(c, tH + 0.3, '🌊 LÁ VEM ELA', { y: 70, b: '#ff6b6b' }); }]]);
  c.sfx('heartbeat', 0.1, 0.4); c.sfx('riser', tH, 0.4); };

SHOTS.b24 = (c) => { const t = c.t; const tC = at(c, 'corre!'), tO = at(c, 'E a onda entrou'); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1); const u = lerp(0.08, 0.5, k); const gp = PATH(u, 0.8); RAP(c, { tod: 'day', recede: 1, wave: { z: lerp(170, 110, k), h: 13 }, hen: inArms(gp, PATH_RY) }); hide(c, ['galdino', 'theo']);
      c.track('galdino', [{ t: t0, p: PATH(0.08, 0.8), ry: PATH_RY, a: 'carry', e2: 'scared' }, { t: t1, p: PATH(0.5, 0.8), ry: PATH_RY, a: 'carry', e2: 'scared' }]); c.track('theo', [{ t: t0, p: PATH(0.1, -0.6), ry: PATH_RY, a: 'sprint', e2: 'scared' }, { t: t1, p: PATH(0.52, -0.6), ry: PATH_RY, a: 'sprint', e2: 'scared' }]);
      c.frame('galdino', { yaw: 0.5, d: 6, h: 1.2, f: 44 }); }],
    [tC, (t0, t1) => { RAP(c, { tod: 'day', recede: 1, wave: { z: lerp(100, 80, prog(t, t0, t1)), h: 13 } }); hide(c, []); hillCrowd(c, 70, 'shout', 'scared'); pan(c, [RAP_TOP[0] + 2, RAP_H(RAP_TOP[0], RAP_TOP[1]) + 4, RAP_TOP[1] - 12], [RAP_TOP[0] + 2, RAP_H(RAP_TOP[0], RAP_TOP[1]) + 4.4, RAP_TOP[1] - 13], [RAP_TOP[0], RAP_H(RAP_TOP[0], RAP_TOP[1]) + 1.5, RAP_TOP[1] + 6], null, 46, t0, t1); stampAt(c, tC, '📣 CORRE!', { color: '#ffd21f', top: 140 }); }],
    [tO, (t0, t1) => { const k = prog(t, t0, t1); RAP(c, { tod: 'day', recede: 1 - k * 0.6, wave: { z: lerp(58, 26, k), h: 13 } }); hide(c, []); pan(c, [-26, 6, 6], [-24, 6.5, 6], [0, 6, 26], null, 50, t0, t1); c.shake(0.08); }]]);
  c.sfx('waves', 0.1, 0.6); c.sfx('crash', tO + 0.4, 0.6); };

SHOTS.b25 = (c) => { const t = c.t; const tM = at(c, 'E os quinze moais'); hide(c, []); noMini(c);
  const k = prog(t, 0, tM); const fl = lerp(0.1, 1, ease.oo(k));
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', flood: fl, wreck: k > 0.3 ? 1 : 0, fall: 0.25, boats: [[-2 + k * 6, 22 - k * 20, k * 2, 1], [8, 14 - k * 18, 1 + k, 1]] }); pan(c, [-10, 34, -46], [-10, 33, -44], [0, 2, 16], null, 40, t0, t1); }],
    [tM, (t0, t1) => { const f = prog(t, t0, t1 - 0.6); RAP(c, { tod: 'day', flood: 0.55 * (1 - f), wreck: 1, fall: 0.25 + f * 0.75 }); pan(c, [18, 8, 4], [15, 7.4, 3], [0, 3, 17], null, 46, t0, t1); c.shake(0.05 * (1 - f)); stampAt(c, tM + 0.4, '🗿 UM POR UM', { color: '#ffd21f', top: 690 }); c.sfx('thud', t0 + 0.5, 0.5); c.sfx('thud', t0 + 1.4, 0.5); c.sfx('thud', t0 + 2.1, 0.5); }]]);
  c.sfx('waves', 0.1, 0.6); };

SHOTS.b26 = (c) => { const t = c.t; const tT = at(c, 'Trezentos de trezentos'), tN = at(c, 'Ninguém se machucou'), tO = at(c, 'E a Farofa'); noMini(c);
  const eggP = [RAP_TOP[0] + 0.6, null, RAP_TOP[1] + 8.4];
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', flood: 0, wreck: 1, fall: 1, hideLow: false }); hide(c, ['tereza']); hillCrowd(c, 70, t > tN ? 'cheer' : 'idle', t > tN ? 'happy' : 'worried', PI / 2 - 0.2); const p = G(RAP_TOP[0] + 9, RAP_TOP[1] + 2.5); S(c, 'tereza', p, PI / 2 - 0.3, t > tN ? 'cheer' : 'point', t > tT ? 'happy' : 'worried');
      HILLCAM(c, t0, t1); if (t > tT) cardAt(c, tT, '✅ 300 / 300', { y: 70, b: '#7dff9a' }); }],
    [tO, (t0, t1) => { RAP(c, { tod: 'day', fall: 1, wreck: 1, hen: { x: eggP[0] + 0.25, z: eggP[2] - 0.2, ry: 0.6, flap: t < t0 + 1.0 }, egg: t > t0 + 0.8 ? eggP : null }); hide(c, ['theo']); crowdG(c, 40, RAP_TOP[0] - 10, RAP_TOP[0] - 2, RAP_TOP[1] - 6, RAP_TOP[1] + 4, 0, 'cheer', 'happy'); S(c, 'theo', G(eggP[0] - 1.0, eggP[2] + 0.3), PI / 2, 'cheer', 'happy');
      pan(c, [eggP[0] + 1.6, RAP_H(eggP[0], eggP[2]) + 1.1, eggP[2] + 2.4], [eggP[0] + 1.4, RAP_H(eggP[0], eggP[2]) + 1.0, eggP[2] + 2.1], [eggP[0] - 0.2, RAP_H(eggP[0], eggP[2]) + 0.4, eggP[2]], null, 44, t0, t1); stampAt(c, t0 + 1.0, '🥚 PLOC!', { color: '#ffd21f', top: 140 }); }]]);
  c.sfx('cheer', tN, 0.5); c.sfx('pop', tO + 0.8, 0.5); };

// ===================== FINAL =====================
SHOTS.b27 = (c) => { const t = c.t; const tL = at(c, 'E pra levantar'); noMini(c); hide(c, []);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', fall: 1, high: 1, hideLow: true, gardens: 1 }); crowdG(c, 30, -24, 14, -44, -28, 0, (i) => i % 3 ? 'walk' : 'carry', 'happy'); pan(c, [26, 18, -10], [22, 17, -12], [-6, 4, -36], null, 46, t0, t1); cardAt(c, 0.4, '🏠 CASAS LÁ NO ALTO', { y: 70, b: '#7dff9a' }); }],
    [tL, (t0, t1) => { const k = prog(t, t0, t1); const lk = 1 - ease.io(k); const i7 = 7, [mx, mz] = RAP_MOAI[i7]; const rock = Math.sin(t * 2.4) * 0.5;
      const lift = RAP_MOAI.map((_, i) => [i, i < i7 ? 0 : i === i7 ? lk : 1]); const head = [mx, RAP_AHU_Y + 5 * (1 - lk) + 1, mz - 4 * lk]; const RP = [];
      for (let i = 0; i < 24; i++) { const side = i % 3 - 1; const j = (i / 3) | 0; const p = G(mx + side * 2.6, mz - 8 - j * 1.1); c.mini(i, { p, ry: PI, a: 'carry', e: 'happy', s: 0.95 }); if (j === 0) RP.push([head, [p[0], p[1] + 1.0, p[2]]]); }
      RAP(c, { tod: 'day', lift, high: 1, hideLow: true, ropes: RP }); pan(c, [mx + 14, 6, mz - 14], [mx + 12, 6.2, mz - 13], [mx, 3, mz - 4], null, 46, t0, t1); stampAt(c, tL + 1.6, '💪 1, 2, 3… PUXA!', { color: '#7dff9a', top: 140 }); }]]);
  c.sfx('crank', tL + 0.5, 0.25); };

SHOTS.b28 = (c) => { const t = c.t; const tP = at(c, 'a placa da praia'), tF = at(c, 'o mar avisa'); noMini(c); hide(c, ['isadora']);
  const sgn = t > tF ? 'O MAR RECUOU?|CORRE PRO MORRO!|O MAR AVISA.|QUEM CORRE, FICA.' : 'O MAR RECUOU?|CORRE PRO MORRO!';
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'dusk', high: 1, hideLow: true, sign: sgn }); crowdG(c, 40, -14, 14, 4, 14, PI, 'cheer', 'happy'); pan(c, [-16, 6, -6], [-10, 6.4, -4], [0, 5, 18.6], null, 44, t0, t1); cardAt(c, 0.5, '🗿 DE PÉ DE NOVO', { y: 70 }); }],
    [tP, (t0, t1) => { RAP(c, { tod: 'dusk', high: 1, hideLow: true, sign: sgn }); S(c, 'isadora', G(RAP_SIGN[0] + 1.8, RAP_SIGN[1] - 1.2), PI + 0.8, 'point', 'happy'); pan(c, [RAP_SIGN[0] - 1.2, 2.6, RAP_SIGN[1] - 6.4], [RAP_SIGN[0] - 0.9, 2.6, RAP_SIGN[1] - 5.6], [RAP_SIGN[0], 2.6, RAP_SIGN[1]], null, 44, t0, t1); }]]);
  c.sfx('twinkle', tF, 0.4); };

SHOTS.b29 = (c) => { const t = c.t; const tC = at(c, 'ela é a primeira'), tR = at(c, 'E a vila inteira'); noMini(c);
  cuts(c, [[0, (t0, t1) => { RAP(c, { tod: 'day', high: 1, hideLow: true, recede: 0.35 }); hide(c, []); pan(c, [10, 3.4, 26], [9, 3.2, 25], [0, -1, 50], null, 46, t0, t1); cardAt(c, 0.5, '🌊 A MARÉ BAIXOU…', { y: 70 }); }],
    [tC, (t0, t1) => { const k = prog(t, t0, c.dur); const hp = PATH(0.05 + k * 0.4); RAP(c, { tod: 'day', high: 1, hideLow: true, recede: 0.35, hen: { x: hp[0], z: hp[2], ry: PATH_RY, run: 1, flap: 1 } }); hide(c, ['theo', 'galdino']);
      for (let i = 0; i < 14; i++) c.mini(i, { p: PATH(clamp(0.02 + k * 0.4 - 0.06 - (i % 7) * 0.02, 0, 1), (i % 3 - 1) * 1.2), ry: PATH_RY, a: 'walk', e: 'happy', s: i % 3 === 0 ? 0.62 : 0.95 });
      c.track('theo', [{ t: t0, p: PATH(0, 0.6), ry: PATH_RY, a: 'run', e2: 'happy' }, { t: c.dur, p: PATH(0.36, 0.6), ry: PATH_RY, a: 'run', e2: 'happy' }]); c.track('galdino', [{ t: t0, p: PATH(0, -1.0), ry: PATH_RY, a: 'walk', e2: 'happy' }, { t: c.dur, p: PATH(0.3, -1.0), ry: PATH_RY, a: 'walk', e2: 'happy' }]);
      pan(c, [hp[0] - 3.2, hp[1] + 1.8, hp[2] - 3.6], [hp[0] - 3.2, hp[1] + 1.8, hp[2] - 3.6], [hp[0], hp[1] + 0.4, hp[2]], null, 44, t0, t1); if (t > tR) stampAt(c, tR, '😂', { top: 140, size: 120 }); }]]);
  c.sfx('rooster', tC, 0.4); c.sfx('laugh', tR, 0.4); };

SHOTS.b30 = (c) => { hide(c, ['isadora', 'galdino', 'tereza', 'theo']); noMini(c); c.env('outro', {});
  S(c, 'isadora', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'galdino', [-0.8, 0, -0.3], 0.1, 'wave', 'happy', { hold: 'rod' }); S(c, 'tereza', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'theo', [2.3, 0, 0.2], -0.2, 'cheer', 'happy');
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
