// LONGO: "E se a humanidade tivesse que recomeçar nas Ilhas Galápagos?" — palito, 1920x1080.
// Cenário novo: 'galapagos' (engine/envs42.js): Vila Galápago numa baía, vulcão ao fundo (GAL_VOLC), berçário das tartarugas em GAL_NUR,
// Morro Verde em GAL_HILL, lava {lava, cool, erupt, ash}, tartarugas {torts}, atobás {boobies}, pinguins {peng}, macas {carry}.
// Reaproveita: `street` (Grande Tosse), `ship` (viagem), `void`, `outro`.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { GAL_H, GAL_NUR, GAL_HILL, GAL_VOLC, GAL_SIGN, GAL_LAVAAT } from '/engine/envs42.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  rafaela: { style: 'palito', ...P0, shirt: 0x2a9d8f, trim: 0xffffff, shorts: 0x3a3f4a, hair: 'lia', scale: 0.96, cap: 0xe8d8a0 },
  aristides: { style: 'palito', ...P0, shirt: 0xf2a020, trim: 0x2b2d42, shorts: 0x2b2d42, hair: 'old', cap: 0x2e6fb5 },
  graca: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  lorenzo: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffd21f, shorts: 0x2e6fb5, cap: 0x2a9d2a, scale: 0.64 },
  darwin: { style: 'palito', ...P0, shirt: 0x3a3a4a, trim: 0xf0ece4, shorts: 0x5a4a3a, scale: 0.95 },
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
let G = false;   // true = cenário galapagos: alturas < 8 nas câmeras são relativas ao chão
const rel = (v) => (G && v && v[1] < 8) ? [v[0], v[1] + GAL_H(v[0], v[2]), v[2]] : v;
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: rel(p0), l: rel(l0), f }, { t: t1, p: rel(p1), l: rel(l1 ?? l0), f }]);
const E = (c, name, p = {}) => { G = false; c.env(name, p); };
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const Y = (x, z) => GAL_H(x, z);
const P = (x, z, dy = 0) => [x, GAL_H(x, z) + dy, z];
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) c.mini(i, { p: [0, -60, 0] }); };
const crowd = (c, n, x0, x1, z0, z1, ry, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); c.mini(i0 + i, { p: P(x, z), ry: ry + (u - 0.5) * 0.6, a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const GAL = (c, p = {}) => { G = true; c.env('galapagos', p); };
const NIGHT = { tod: 'night', stars: true };
const NX = GAL_NUR[0], NZ = GAL_NUR[1], HX = GAL_HILL[0], HZ = GAL_HILL[1];
// ---- tartarugas ----
const GIANTS = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * PI * 2 + 0.3, r = 2.6 + (i % 3) * 1.3; return [NX + Math.cos(a) * r, NZ + Math.sin(a) * r, a + PI * 0.6 + (i % 2) * 0.8]; });
const BABIES = Array.from({ length: 40 }, (_, i) => { const u = (i * 0.618) % 1, v = (i * 0.382 + 0.2) % 1; return [NX - 4 + u * 7, NZ - 4 + v * 7, i * 1.7]; });
const HILLSPOT = (i, n) => { const a = i / n * PI * 2 + 0.5, r = 3 + (i % 4) * 1.6; return [HX + Math.cos(a) * r, HZ + Math.sin(a) * r, a]; };
const FILO = [NX + 1.2, NZ + 1.0];
// where: 'nur' (no berçário) | 'hill' (no morro); o.filo (posição [x,z,ry] ou false), o.coc (Cocada {x,z,y,ry} ou false), o.skipG (quantas gigantes saíram)
const torts = (where, o = {}) => { const L = []; const inHill = where === 'hill';
  GIANTS.forEach(([x, z, ry], i) => { const h = HILLSPOT(i, 12); const moved = inHill || i < (o.gone ?? 0); if (o.gone !== undefined && moved && !inHill) return; L.push(inHill ? { x: h[0], z: h[1], ry: h[2], s: 0.7, head: 0.8, eat: i % 3 === 0 } : { x, z, ry, s: 0.7, head: 0.8, eat: i % 4 === 0, walk: o.walk && i % 3 === 1 }); });
  if (where !== 'none') BABIES.forEach(([x, z, ry], i) => { if (o.babies !== undefined && i >= o.babies && !inHill) return; const h = HILLSPOT(i, 40); L.push(inHill ? { x: h[0] * 0.5 + HX * 0.5 + 1.5, z: h[1] * 0.5 + HZ * 0.5 + 1.5, ry: h[2], s: 0.12, head: 0.9 } : { x, z, ry, s: 0.12, head: 0.9, walk: i % 2 === 0 }); });
  if (o.filo !== false) { const f = o.filo || [FILO[0], FILO[1], 2.2]; L.push({ x: f[0], z: f[1], y: f[3], ry: f[2], s: 0.95, head: o.filoHead ?? 0.8, walk: o.filoWalk, eat: o.filoEat }); }
  if (o.coc) L.push({ s: 0.1, head: 0.9, ...o.coc });
  return L; };
// Cocada na mão do Lorenzo (ry do Lorenzo)
const cocHand = (p, ry, dy = 0.55) => ({ x: p[0] + Math.sin(ry) * 0.32, z: p[2] + Math.cos(ry) * 0.32, y: p[1] + dy, ry });
// rota berçário → morro (u 0..1)
const ROUTE = (u) => { const x = lerp(NX - 7.5, HX + 5, u), z = lerp(NZ + 0.5, HZ + 0.5, u) + Math.sin(u * PI) * 3; return [x, z]; };
// maca com tartaruga + 8 carregadores (minis i0..i0+7); devolve a tartaruga {..}
const stretcher = (c, k, u, i0, ry = PI / 2 + 0.1, e = 'worried') => { const [x, z] = ROUTE(u); const y = Y(x, z) + 1.0; const list = [];
  for (let j = 0; j < 8; j++) { const side = j % 2 ? 1 : -1, along = ((j >> 1) - 1.5) * 0.75; const px = x + Math.sin(ry) * along + Math.cos(ry) * side * 1.0, pz = z + Math.cos(ry) * along - Math.sin(ry) * side * 1.0; c.mini(i0 + j, { p: P(px, pz), ry, a: 'carry', e, s: 0.95 }); }
  return { carry: [x, z, ry, y], tort: { x, z, y: y + 0.02, ry, s: 0.7, head: 0.4 } }; };

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tT = at(c, 'O chão treme'), tL = at(c, 'e um rio de lava'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, torts: torts('nur') }); pan(c, [-40, 30, 70], [-34, 26, 62], [-20, 20, -200], [-24, 22, -210], 44, t0, t1); fic(c); }],
    [tT, (t0, t1) => { const er = prog(t, tT, tL); GAL(c, { ...NIGHT, erupt: er, torts: torts('nur') }); pan(c, [10, 12, 30], [8, 12, 26], [-30, 30, -240], null, 44, t0, t1); c.shake(0.12); }],
    [tL, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, ash: 0.5, ashAt: [0, -120], lava: 0.2 + prog(t, tL, t1) * 0.3, torts: torts('nur') }); pan(c, [60, 50, -40], [56, 46, -50], [0, 20, -160], [-2, 18, -170], 46, t0, t1); stampAt(c, tL + 0.4, '🌋 A LAVA TÁ VINDO', { color: '#ff6a20', top: 760 }); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('waves', 0.1, 0.3); c.sfx('boom', tT, 0.7); c.sfx('dramatic', tL + 0.2, 0.5); };

SHOTS.b02 = (c) => { const t = c.t; const tM = at(c, 'Com um menino'); hide(c, ['lorenzo']); noMini(c);
  const LP = [NX - 7.6, Y(NX - 7.6, NZ + 1.6), NZ + 1.6]; const COC2 = { x: NX - 7.1, z: NZ + 2.0, ry: -1.2 };
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.55 + prog(t, 0, c.dur) * 0.1, torts: torts('nur', { coc: COC2 }) }); S(c, 'lorenzo', LP, -PI / 2, 'lookaround', 'scared');
      pan(c, [NX + 18, 12, NZ + 22], [NX + 15, 10, NZ + 18], [NX, 0, NZ], null, 46, t0, t1); cardAt(c, 0.4, '🐢 O BERÇÁRIO', { y: 70 }); }],
    [tM, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.62, torts: torts('nur', { coc: COC2 }) }); S(c, 'lorenzo', LP, -PI / 2, 'panic', 'scared');
      c.frame('lorenzo', { yaw: 0.2, d: 2.8, h: 0.8, f: 44, t0, to: { d: 2.4 } }); cardAt(c, tM + 0.3, '👦 LORENZO, 10 ANOS', { y: 70, b: '#ff6b6b' }); c.sfx('heartbeat', tM, 0.5); }]]);
};

SHOTS.b03 = (c) => { hide(c, []); noMini(c); E(c, 'void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 5 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(255,140,60,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Foi a Grande Tosse'), tE = at(c, 'As cidades foram'); hide(c, ['rafaela', 'aristides']); noMini(c);
  cuts(c, [[0, (t0, t1) => { E(c, 'street', { tod: 'gray', cars: true }); S(c, 'rafaela', [-1.0, 0.12, 3.0], PI + 0.3, 'lookaround', 'worried'); S(c, 'aristides', [1.0, 0.12, 3.4], PI - 0.3, 'think', 'worried');
      crowd(c, 18, -6, 6, -8, 1, 0, (i) => i % 3 ? 'walk' : 'idle', 'sad'); pan(c, [0, 2.2, 9], [0, 2.0, 7.5], [0, 1.2, 0], null, 46, t0, t1); fic(c); if (t > tG) cardAt(c, tG + 0.1, '😷 A GRANDE TOSSE', { y: 70, b: '#ff6b6b' }); }],
    [tE, (t0, t1) => { E(c, 'street', { tod: 'gray', cars: false }); hide(c, []); pan(c, [0, 30, 40], [0, 26, 20], [0, 4, -60], [0, 4, -80], 46, t0, t1); tint(c, 'rgba(40,40,60,.2)'); stampAt(c, tE + 0.4, 'RUAS VAZIAS', { color: '#c0c8d8' }); }]]);
  c.sfx('pad', 0.6, 0.3); };

SHOTS.b05 = (c) => { const t = c.t; const tG = at(c, 'as Ilhas Galápagos'), tM = at(c, 'a quase mil'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { E(c, 'ship', { waves: 0.3, tod: 'day' }); crowd(c, 40, -5, 5, -20, 4, PI, (i) => ['idle', 'wave', 'point'][i % 3], 'happy'); pan(c, [14, 9, 20], [12, 8, 14], [0, 2, -10], null, 46, t0, t1); cardAt(c, 0.4, '🚢 300 BRASILEIROS', { y: 70 }); }],
    [tG, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur') }); pan(c, [30, 60, 160], [20, 46, 120], [0, 8, -40], [0, 8, -50], 44, t0, t1); cardAt(c, tG + 0.2, '🏝️ ILHAS GALÁPAGOS', { y: 70, b: '#7dff9a' }); if (t > tM) bigAt(c, tM + 0.1, '~1.000 km da costa', { y: 880, size: 90, color: '#fff' }); }]]);
  c.sfx('waves', 0.1, 0.4); };

SHOTS.b06 = (c) => { const t = c.t; const tG = at(c, 'Galápago era'), tP = at(c, 'Porque as ilhas'); hide(c, []); noMini(c);
  const many = Array.from({ length: 30 }, (_, i) => ({ x: -20 + (i % 10) * 4.5 + (i % 3), z: -30 + Math.floor(i / 10) * 7 + (i % 2) * 2, ry: i * 1.3, s: 0.7, head: 0.8, walk: i % 2 === 0, eat: i % 3 === 0 }));
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: many, vila: false }); pan(c, [0, 18, 26], [4, 16, 22], [0, 2, -30], null, 44, t0, t1); sepia(c, '1535'); }],
    [tG, (t0, t1) => { GAL(c, { tod: 'day', torts: many, vila: false }); pan(c, [3, 1.6, -11], [3.5, 1.5, -12], [1, 0.6, -20], null, 46, t0, t1); sepia(c); cardAt(c, tG + 0.1, '🐢 GALÁPAGO = TARTARUGA', { y: 70 }); }],
    [tP, (t0, t1) => { GAL(c, { tod: 'day', torts: many, vila: false }); pan(c, [-30, 30, 10], [-26, 28, 6], [0, 0, -30], null, 44, t0, t1); sepia(c); }]]);
};

SHOTS.b07 = (c) => { const t = c.t; const tA = at(c, 'E o Seu Aristides'), tG = at(c, 'Geladeira'); hide(c, ['rafaela', 'aristides']); noMini(c);
  const RP = P(NX - 1.5, NZ + 3);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur') }); S(c, 'rafaela', RP, -0.6, 'kneel', 'happy'); c.frame('rafaela', { yaw: 0.2, d: 3.2, h: 0.9, f: 44, to: { d: 2.8 } }); cardAt(c, 0.3, '🔬 RAFAELA — ESTUDA TARTARUGAS', { y: 70 }); }],
    [tA, (t0, t1) => { E(c, 'street', { tod: 'day', cars: false }); S(c, 'aristides', [0, 0.12, 2], 0.3, 'talk', 'happy'); c.frame('aristides', { yaw: 0.3, d: 3.8, h: 1.1, f: 44, t0, to: { d: 3.4 } }); cardAt(c, tA + 0.3, '📦 SEU ARISTIDES — MUDANÇAS', { y: 70 }); }],
    [tG, (t0, t1) => { E(c, 'street', { tod: 'day', cars: false }); S(c, 'aristides', [0, 0.12, 2], 0.3, 'cheer', 'happy'); c.frame('aristides', { yaw: -0.4, d: 3.8, h: 1.1, f: 44, t0, to: { d: 3.4 } });
      const items = ['🧊 GELADEIRA', '🛋️ SOFÁ', '🎹 PIANO', '🏢 ESCADA']; const k = Math.min(3, Math.floor((t - tG) / Math.max(0.5, (t1 - tG) / 4))); cardAt(c, tG, items[k], { y: 70, b: '#7fd8ff' }); }]]);
};

SHOTS.b08 = (c) => { const t = c.t; const tL = at(c, 'E o Lorenzo'), tC = at(c, 'uma tartaruguinha'); hide(c, ['graca', 'lorenzo']); noMini(c);
  const LP = P(2, 9);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur') }); S(c, 'graca', P(-2, 8), 0.4, 'wave', 'happy'); c.frame('graca', { yaw: 0.2, d: 3.2, h: 1.3, f: 44, to: { d: 2.9 } }); cardAt(c, 0.3, '🩺 DOUTORA GRAÇA', { y: 70 }); }],
    [tL, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur', { coc: cocHand(LP, 0.2) }) }); S(c, 'lorenzo', LP, 0.2, 'carryidle', 'happy'); c.frame('lorenzo', { yaw: 0.25, d: 2.6, h: 0.8, f: 44, t0, to: { d: 2.3 } }); cardAt(c, tL + 0.3, '👦 LORENZO, 10 ANOS', { y: 70 }); }],
    [tC, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur', { coc: cocHand(LP, 0.2) }) }); S(c, 'lorenzo', LP, 0.2, 'carryidle', 'happy'); const cp = cocHand(LP, 0.2);
      c.cam([{ t: t0, p: [cp.x + 0.6, cp.y + 0.75, cp.z + 1.9], l: [cp.x, cp.y + 0.3, cp.z], f: 40 }, { t: t1, p: [cp.x + 0.5, cp.y + 0.7, cp.z + 1.6], l: [cp.x, cp.y + 0.3, cp.z], f: 40 }]); cardAt(c, tC + 0.2, '🐢 A COCADA', { y: 70, b: '#7dff9a' }); }]]);
};

// ===================== VANTAGENS =====================
SHOTS.b09 = (c) => { const t = c.t; const tV = at(c, 'E os vizinhos'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', more: true, torts: torts('nur') }); crowd(c, 30, -20, 20, -10, 12, 0.2, (i) => ['walk', 'idle', 'wave', 'talk'][i % 4]); pan(c, [30, 16, 46], [24, 14, 40], [0, 1, 0], null, 44, t0, t1); cardAt(c, 0.5, '🏘️ VILA GALÁPAGO', { y: 70 }); }],
    [tV, (t0, t1) => { GAL(c, { tod: 'day', more: true, torts: torts('nur') }); crowd(c, 10, -6, 8, 14, 18, PI * 0.2, 'idle'); pan(c, [-4, 2.5, 23.5], [-2, 2.3, 23], [8, 0.5, 21], null, 44, t0, t1); cardAt(c, tV + 0.2, '🦭 OS VIZINHOS', { y: 70, b: '#7fd8ff' }); }]]);
};

SHOTS.b10 = (c) => { const t = c.t; const tI = at(c, 'Nas pedras'), tU = at(c, 'É o único lagarto'); hide(c, ['lorenzo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day' }); S(c, 'lorenzo', P(4.2, 20.6), 0.2, 'lie', 'happy'); pan(c, [10, 2.2, 25.5], [9.4, 2.0, 25], [6.5, 0.5, 21.5], null, 44, t0, t1); }],
    [tI, (t0, t1) => { GAL(c, { tod: 'day' }); pan(c, [-27.5, 1.8, 16.2], [-28, 1.7, 16.5], [-30, 0.4, 20.6], null, 40, t0, t1); }],
    [tU, (t0, t1) => { GAL(c, { tod: 'day' }); pan(c, [-28.6, 1.3, 17.6], [-28.8, 1.25, 17.8], [-30, 0.4, 20.6], null, 40, t0, t1); cardAt(c, tU + 0.1, '🦎 O ÚNICO LAGARTO MARINHO', { y: 70, b: '#7fd8ff' }); }]]);
  c.sfx('waves', 0.1, 0.35); };

SHOTS.b11 = (c) => { const t = c.t; const tE = at(c, 'as iguanas-marinhas encolhem'); hide(c, []); noMini(c); E(c, 'void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  const k = ease.io(prog(t, tE, tE + 1.6)); const w = lerp(520, 416, k);
  if (t > 0.3) c.ui(`<div class="abs" style="left:${960 - w / 2}px;top:420px;width:${w}px;height:${w * 0.28}px;font-size:${w * 0.36}px;text-align:center;line-height:${w * 0.28}px;transform:scaleX(-1)">🦎</div>`);
  bigAt(c, 0.3, '🌊 ANO DE FOME', { y: 200, size: 90, color: '#fff' }); if (t > tE) bigAt(c, tE + 0.1, `−${Math.round(k * 20)}%`, { y: 800, size: 150, color: '#ff6b6b', glow: 'rgba(255,80,80,.6)' });
  c.ui('<div class="abs" style="left:0;right:0;top:1000px;text-align:center;font-size:30px;color:#fff;opacity:.8">Wikelski & Thom, Nature (2000)</div>'); };

SHOTS.b12 = (c) => { const t = c.t; const tU = at(c, 'É o único pinguim'), tA = at(c, 'E tinha o atobá'); hide(c, []); noMini(c);
  const PG = [[28, 20, 0.3], [29, 20.6, -0.2], [27.2, 20.9, 0.8], [29.8, 19.7, 0.1]]; const BB = [[-3, 16.5, 0.4, 1], [-1.8, 17.1, PI + 0.6, 1], [-4.2, 17.6, 1.2, 0]];
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', peng: PG }); pan(c, [26.2, 1.4, 24.6], [26.5, 1.35, 24.3], [28.5, 0.35, 20.2], null, 40, t0, t1); cardAt(c, 0.3, '🐧 PINGUIM NO EQUADOR', { y: 70, b: '#7fd8ff' }); }],
    [tA, (t0, t1) => { GAL(c, { tod: 'day', boobies: BB }); pan(c, [-1.4, 1.2, 20.8], [-1.6, 1.15, 20.5], [-3, 0.45, 17], null, 40, t0, t1); cardAt(c, tA + 0.2, '💙 ATOBÁ-DE-PÉ-AZUL', { y: 70, b: '#38b8e8' }); }]]);
};

SHOTS.b13 = (c) => { const t = c.t; const tO = at(c, 'O que ele viu'); hide(c, ['darwin']); noMini(c);
  const D = P(4, 20); const many = torts('none', { filo: [6.5, 17.5, -2.4], filoHead: 1 });
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', vila: false, torts: many }); S(c, 'darwin', D, -0.9, 'write', 'surprised', { hold: 'book' }); c.frame('darwin', { yaw: -0.5, d: 3.4, h: 1.3, f: 44, to: { d: 3.0 } }); sepia(c, '15 DE SETEMBRO DE 1835'); }],
    [tO, (t0, t1) => { GAL(c, { tod: 'day', vila: false, torts: many }); S(c, 'darwin', D, -0.9, 'think', 'happy', { hold: 'book' }); pan(c, [9, 3.2, 24], [8, 3, 23], [4.5, 1, 19], null, 44, t0, t1); sepia(c); cardAt(c, tO + 0.2, '🧬 CHARLES DARWIN', { y: 160 }); }]]);
};

SHOTS.b14 = (c) => { const t = c.t; const tM = at(c, 'mais de duzentos'), tV = at(c, 'A mais velha'); hide(c, ['rafaela']); noMini(c);
  const TT = torts('nur'); const RP = P(NX - 8.2, NZ - 1.2);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: TT }); pan(c, [NX - 6, 2.4, NZ + 8], [NX - 5, 2.2, NZ + 7], [NX, 0.5, NZ], null, 44, t0, t1); cardAt(c, 0.3, '👑 TARTARUGA-GIGANTE', { y: 70 }); bigAt(c, 0.8, '100+ ANOS', { y: 880, size: 100, color: '#fff' }); }],
    [tM, (t0, t1) => { GAL(c, { tod: 'day', torts: TT }); S(c, 'rafaela', RP, -PI / 2 - 0.3, 'point', 'happy'); c.frame('rafaela', { yaw: 0.6, d: 3.4, h: 1.3, f: 44, t0, to: { d: 3.0 } }); bigAt(c, tM + 0.1, '⚖️ 250+ kg', { x: 1450, y: 480, size: 120 }); }],
    [tV, (t0, t1) => { GAL(c, { tod: 'day', torts: TT }); S(c, 'rafaela', RP, -PI / 2 - 0.3, 'talk', 'happy'); c.frame('rafaela', { yaw: -0.2, d: 3.0, h: 1.35, f: 44, t0, to: { d: 2.7 } }); bigAt(c, tV + 0.1, '🎂 175 ANOS', { x: 1450, y: 480, size: 120, color: '#7dff9a', glow: 'rgba(120,255,150,.5)' }); }]]);
};

SHOTS.b14b = (c) => { const t = c.t; const tP = at(c, 'Ela passava'); hide(c, ['lorenzo']); noMini(c);
  const fz = lerp(6.5, 11.0, prog(t, 0, c.dur)); const F = [4.5, fz, 0];
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('none', { filo: F, filoWalk: true, filoHead: 0.9 }) }); pan(c, [7.5, 1.6, fz + 3.2], [7.2, 1.5, fz + 3.0], [4.5, 0.6, fz], null, 44, t0, t1); cardAt(c, 0.3, '👵🐢 VÓ FILÓ, ~150 ANOS', { y: 70 }); }],
    [tP, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('none', { filo: F, filoWalk: true, filoHead: 0.9 }) }); crowd(c, 14, 0.5, 8.5, fz - 4.5, fz - 3.2, 0, (i) => i % 2 ? 'cheer' : 'clap', 'happy'); S(c, 'lorenzo', P(7.5, fz - 3.6), -0.3, 'cheer', 'happy');
      pan(c, [12, 3.2, fz + 6], [11, 3, fz + 5], [4.5, 0.8, fz - 1.5], null, 44, t0, t1); const n = Math.min(10, 1 + Math.floor((t - tP) * 2)); bigAt(c, tP + 0.2, `${n}… 🐢`, { y: 160, size: 110, color: '#fff' }); }]]);
};

SHOTS.b15 = (c) => { const t = c.t; const tL = at(c, 'Lá em cima'), tR = at(c, 'E a regra do parque'); hide(c, ['aristides', 'lorenzo']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', mist: 0.6 }); pan(c, [-10, 24, -40], [-14, 22, -46], [-20, 10, -120], null, 44, t0, t1); cardAt(c, 0.3, '🌫️ GAROA NO ALTO', { y: 70, b: '#c0e0ff' }); }],
    [tL, (t0, t1) => { GAL(c, { tod: 'day' }); S(c, 'aristides', P(-31, -1.5), 0.4, 'crouch', 'happy'); crowd(c, 8, -38, -25, -8, 0, 0.3, (i) => i % 2 ? 'crouch' : 'carry'); pan(c, [-26, 4, 6], [-27, 3.8, 5], [-31, 1, -4], null, 44, t0, t1); cardAt(c, tL + 0.2, '🍌 BANANA · MANDIOCA · FEIJÃO', { y: 70, b: '#7dff9a' }); }],
    [tR, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('none', { filo: [1.5, 9.5, -1.2], filoHead: 0.9 }) }); S(c, 'lorenzo', P(0, 12), PI - 0.2, 'idle', 'happy');
      pan(c, [4.5, 1.8, 14], [4.2, 1.7, 13.6], [0.8, 0.6, 10.5], null, 44, t0, t1); cardAt(c, tR + 0.2, '✋ NÃO TOCAR NOS BICHOS', { y: 70, b: '#ff6b6b' }); }]]);
};

// ===================== PREÇO =====================
SHOTS.b16 = (c) => { const t = c.t; const tE = at(c, 'Elas aguentam'), tN = at(c, 'Então os navios'), tF = at(c, 'Foram de cem mil'); hide(c, []); noMini(c);
  const beach = Array.from({ length: 14 }, (_, i) => ({ x: -12 + (i % 7) * 3.5, z: 18 + Math.floor(i / 7) * 2.6, ry: PI * 0.1, s: 0.7, head: 0.5, walk: true }));
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'gray', torts: torts('nur') }); pan(c, [NX - 6, 2.4, NZ + 8], [NX - 5, 2.2, NZ + 7], [NX, 0.5, NZ], null, 44, t0, t1); cardAt(c, 0.3, '⚠️ QUASE SUMIRAM', { y: 70, b: '#ff6b6b' }); }],
    [tE, (t0, t1) => { GAL(c, { tod: 'gray', torts: torts('nur') }); pan(c, [NX - 4, 1.4, NZ + 5], [NX - 3.6, 1.3, NZ + 4.6], [NX - 1, 0.6, NZ + 1], null, 44, t0, t1); bigAt(c, tE + 0.2, '⏳ ~1 ANO SEM COMER', { y: 220, size: 100 }); }],
    [tN, (t0, t1) => { E(c, 'ship', { waves: 0.5, tod: 'gray' }); pan(c, [14, 9, 20], [12, 8, 14], [0, 2, -10], null, 46, t0, t1); sepia(c, 'SÉCULOS 17 A 19'); }],
    [tF, (t0, t1) => { GAL(c, { tod: 'gray', torts: beach, vila: false }); pan(c, [0, 10, 40], [0, 9, 36], [0, 1, 18], null, 44, t0, t1); sepia(c); bigAt(c, tF + 0.2, '100 a 200 MIL', { y: 250, size: 130, color: '#ff6b6b', glow: 'rgba(255,80,80,.6)' }); }]]);
};

SHOTS.b17 = (c) => { const t = c.t; const tD = at(c, 'Aí um macho'), tO = at(c, 'Ele teve mais'), tH = at(c, 'e hoje a ilha'); hide(c, []); noMini(c);
  const fifteen = Array.from({ length: 15 }, (_, i) => ({ x: -10 + (i % 5) * 5, z: -30 + Math.floor(i / 5) * 6, ry: i, s: 0.7, head: 0.6 }));
  const lots = Array.from({ length: 60 }, (_, i) => ({ x: -28 + (i % 12) * 4.6 + (i % 3), z: -42 + Math.floor(i / 12) * 5, ry: i * 1.7, s: i % 3 ? 0.35 : 0.7, head: 0.8, walk: i % 2 === 0 }));
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: fifteen, vila: false }); pan(c, [0, 22, 0], [0, 20, -4], [0, 0, -28], null, 44, t0, t1); bigAt(c, 0.4, 'SÓ 15', { y: 250, size: 150, color: '#ff6b6b', glow: 'rgba(255,80,80,.6)' }); }],
    [tD, (t0, t1) => { GAL(c, { tod: 'day', torts: [{ x: 0, z: -20, ry: 0.5, s: 0.8, head: 1, walk: true }], vila: false }); pan(c, [2.6, 1.3, -16.5], [2.4, 1.2, -16.8], [0, 0.7, -20], null, 40, t0, t1); cardAt(c, tD + 0.2, '🐢 DIEGO', { y: 70 }); }],
    [tO, (t0, t1) => { GAL(c, { tod: 'day', torts: lots, vila: false }); pan(c, [0, 24, 4], [0, 22, 0], [0, 0, -32], null, 44, t0, t1); const n = Math.round(lerp(15, 800, ease.oo(prog(t, tO, tH)))); bigAt(c, tO + 0.1, `${n} FILHOTES`, { y: 250, size: 120, color: '#7dff9a', glow: 'rgba(120,255,150,.5)' }); }],
    [tH, (t0, t1) => { GAL(c, { tod: 'day', torts: lots, vila: false }); pan(c, [-20, 14, 8], [-16, 13, 4], [0, 0, -32], null, 44, t0, t1); bigAt(c, tH + 0.1, '~2.300 HOJE', { y: 250, size: 130, color: '#7dff9a', glow: 'rgba(120,255,150,.5)' }); c.ui('<div class="abs" style="left:0;right:0;top:1000px;text-align:center;font-size:30px;color:#fff;opacity:.8">Parque Nacional Galápagos / PNUMA (2020)</div>'); }]]);
};

SHOTS.b18 = (c) => { const t = c.t; const tO = at(c, 'E o outro preço'), tC = at(c, 'Cada ilha'), tA = at(c, 'E alguns ainda'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur') }); crowd(c, 6, NX - 10, NX - 8, NZ - 2, NZ + 3, PI / 2, 'idle'); pan(c, [NX - 14, 8, NZ + 14], [NX - 12, 7, NZ + 12], [NX, 0, NZ], null, 44, t0, t1); cardAt(c, 0.3, '🐢 O BERÇÁRIO', { y: 70, b: '#7dff9a' }); }],
    [tO, (t0, t1) => { GAL(c, { tod: 'day' }); pan(c, [20, 10, 30], [16, 12, 26], [-30, 40, -250], null, 44, t0, t1); }],
    [tC, (t0, t1) => { GAL(c, { tod: 'day' }); pan(c, [120, 150, 200], [110, 140, 180], [-20, 20, -120], null, 44, t0, t1); cardAt(c, tC + 0.2, '🌋 CADA ILHA = UM VULCÃO', { y: 70, b: '#ff9a50' }); }],
    [tA, (t0, t1) => { GAL(c, { tod: 'dusk', erupt: 0.15 }); pan(c, [10, 20, -60], [6, 22, -70], [-40, 80, -260], null, 44, t0, t1); stampAt(c, tA + 0.3, 'AINDA ACORDADOS', { color: '#ff6a20' }); }]]);
};

SHOTS.b19 = (c) => { const t = c.t; const tP = at(c, 'O parque teve'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'dusk', erupt: 1, lava: 0.35, vila: false }); pan(c, [60, 40, -20], [54, 38, -30], [0, 30, -180], null, 44, t0, t1); sepia(c, '1998 · CERRO AZUL'); }],
    [tP, (t0, t1) => { const u = prog(t, tP, t1) * 0.35; const s1 = stretcher(c, 0, u + 0.1, 0), s2 = stretcher(c, 1, u, 8);
      GAL(c, { tod: 'dusk', erupt: 1, vila: false, carry: [s1.carry, s2.carry], torts: [s1.tort, s2.tort] }); const [x, z] = ROUTE(u + 0.05);
      pan(c, [x - 5, 7, z - 7], [x - 7, 7, z - 6], [x, 1, z], null, 44, t0, t1); sepia(c, '1998 · CERRO AZUL'); cardAt(c, tP + 0.2, '🚁 POR TERRA E DE HELICÓPTERO', { y: 160 }); }]]);
};

SHOTS.b20 = (c) => { const t = c.t; const tS = at(c, 'E o Seu Aristides'), tM = at(c, 'com maca de lona'); hide(c, ['aristides', 'rafaela']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', torts: torts('nur') }); S(c, 'rafaela', P(-4.5, 13.2), PI - 0.2, 'point', 'happy'); pan(c, [-4, 2.2, 18.5], [-4.2, 2.1, 18], [-6, 1.6, 14], null, 44, t0, t1); }],
    [tS, (t0, t1) => { const s1 = stretcher(c, 0, 0.55, 0, PI / 2, 'happy'); GAL(c, { tod: 'day', carry: [s1.carry], torts: [s1.tort] }); const [x, z] = ROUTE(0.55);
      S(c, 'aristides', P(x - 2.2, z + 2.4), -0.8, 'shout', 'happy'); pan(c, [x - 7, 2.6, z + 7], [x - 6.4, 2.5, z + 6.4], [x - 0.5, 1.0, z + 0.5], null, 44, t0, t1); if (t > tM) cardAt(c, tM + 0.1, '🧺 8 PESSOAS · NO TRÊS!', { y: 70 }); }]]);
};

// ===================== CLÍMAX =====================
SHOTS.b21 = (c) => { const t = c.t; const tO = at(c, 'A Rafaela olhou'), tC = at(c, 'e viu o céu'), tS = at(c, 'A sirene tocou'); hide(c, ['rafaela']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, torts: torts('nur') }); pan(c, [20, 8, 30], [18, 7.6, 28], [0, 2, 0], null, 44, t0, t1); c.shake(0.08); }],
    [tO, (t0, t1) => { GAL(c, { ...NIGHT, erupt: prog(t, tC, tC + 1) }); S(c, 'rafaela', P(2, -14), PI + 0.3, 'lookup', 'scared'); c.frame('rafaela', { yaw: 0.35, d: 3.0, h: 1.4, f: 44, t0, to: { d: 2.7 } }); c.shake(0.05); }],
    [tC, (t0, t1) => { GAL(c, { ...NIGHT, erupt: prog(t, tC - 0.3, tC + 1) }); pan(c, [0, 6, -10], [0, 7, -14], [-40, 60, -260], null, 44, t0, t1); }],
    [tS, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lamp: 1 }); crowd(c, 30, -20, 20, -10, 12, PI, 'run', 'scared'); pan(c, [26, 14, 40], [22, 12, 36], [0, 1, -4], null, 44, t0, t1); stampAt(c, tS + 0.2, '🚨 SIRENE!', { color: '#ff3b30', top: 760 }); }]]);
  c.sfx('boom', 0.3, 0.6); c.sfx('boom', tC, 0.7); c.sfx('siren', tS, 0.5); };

SHOTS.b22 = (c) => { const t = c.t; const tD = at(c, 'direto pro berçário'), tL = at(c, 'Lá dentro'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, ash: 0.4, ashAt: [10, -90], lava: 0.35 + prog(t, 0, tD) * 0.2 }); const F = GAL_LAVAAT(0.35 + prog(t, 0, tD) * 0.2); pan(c, [F[0] + 30, F[1] + 18, F[2] + 24], [F[0] + 26, F[1] + 16, F[2] + 22], F, null, 44, t0, t1); }],
    [tD, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.58, torts: torts('nur') }); pan(c, [NX + 4, 30, NZ + 40], [NX + 4, 28, NZ + 36], [NX, 0, NZ - 14], null, 44, t0, t1); stampAt(c, tD + 0.2, '⚠️ DIRETO PRO BERÇÁRIO', { color: '#ff6a20', top: 760 }); }],
    [tL, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.6, torts: torts('nur', { walk: true }) }); pan(c, [NX - 8, 3, NZ + 9], [NX - 7, 2.8, NZ + 8], [NX, 0.5, NZ], null, 44, t0, t1); bigAt(c, tL + 0.2, '40 🐢 + 12 🐢', { y: 220, size: 120 }); }]]);
  c.sfx('crackle', 0.2, 0.5); };

SHOTS.b23 = (c) => { const t = c.t; const tF = at(c, 'Os filhotes iam'), tG = at(c, 'E as gigantes'); hide(c, ['aristides']); noMini(c);
  const lv = 0.6 + prog(t, 0, c.dur) * 0.05;
  // fila de minis do berçário até o morro (índices 40..99)
  const chain = () => { for (let i = 0; i < 60; i++) { const [x, z] = ROUTE(i / 59); c.mini(40 + i, { p: P(x, z + (i % 2 ? 0.6 : -0.6)), ry: i % 2 ? PI : 0, a: Math.floor(t * 2 + i) % 2 ? 'carryidle' : 'idle', e: 'worried', s: 0.95 }); } };
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: lv, lamp: 1, torts: torts('nur', { babies: 30, gone: 2 }) }); chain(); pan(c, [0, 30, 30], [-2, 28, 26], [0, 0, -18], null, 44, t0, t1); cardAt(c, 0.4, '⛰️ FILA ATÉ O MORRO VERDE', { y: 70, b: '#7dff9a' }); }],
    [tF, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: lv, lamp: 1, torts: torts('nur', { babies: 20, gone: 3 }) }); chain(); const [x, z] = ROUTE(0.2); pan(c, [x + 3, 2.0, z + 5], [x + 1.5, 1.9, z + 4.6], [x, 1, z], null, 44, t0, t1); cardAt(c, tF + 0.2, '🧺 DE MÃO EM MÃO', { y: 70 }); }],
    [tG, (t0, t1) => { const u = 0.15 + prog(t, tG, t1) * 0.25; const s1 = stretcher(c, 0, u + 0.2, 0), s2 = stretcher(c, 1, u, 8), s3 = stretcher(c, 2, Math.max(0, u - 0.2), 16);
      GAL(c, { ...NIGHT, erupt: 1, lava: lv, lamp: 1, carry: [s1.carry, s2.carry, s3.carry], torts: [s1.tort, s2.tort, s3.tort, ...torts('nur', { babies: 10, gone: 6 })] }); const [x, z] = ROUTE(u + 0.1);
      S(c, 'aristides', P(x - 1, z - 2.6), -2.4, 'shout', 'worried'); pan(c, [x - 5, 6.5, z - 7], [x - 7, 6.5, z - 6], [x, 1, z], null, 44, t0, t1); cardAt(c, tG + 0.2, '8 EM CADA MACA', { y: 70 }); }]]);
  c.sfx('crackle', 0.2, 0.4); };

SHOTS.b24 = (c) => { const t = c.t; const tF = at(c, 'Faltava uma'), tV = at(c, 'A Vó Filó e o Lorenzo'); hide(c, ['graca']); noMini(c);
  const hillT = torts('hill', { filo: false }); const G = P(HX + 4.5, HZ + 4.5);
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.66, torts: hillT }); S(c, 'graca', G, 0.6, 'write', 'worried', { hold: 'paper' }); crowd(c, 30, HX - 8, HX + 8, HZ - 6, HZ + 8, 0.8, 'idle', 'worried'); c.frame('graca', { yaw: 0.2, d: 3.0, h: 1.4, f: 44, to: { d: 2.7 } }); }],
    [tF, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.67, torts: hillT }); S(c, 'graca', G, 0.6, 'lookaround', 'scared', { hold: 'paper' }); crowd(c, 30, HX - 8, HX + 8, HZ - 6, HZ + 8, 0.8, 'idle', 'worried'); c.frame('graca', { yaw: -0.3, d: 2.6, h: 1.45, f: 44, t0, to: { d: 2.3 } }); stampAt(c, tF + 0.1, 'FALTA 1 + 1', { color: '#ff3b30' }); }],
    [tV, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.68, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0 }) }); pan(c, [NX - 8, 4, NZ + 10], [NX - 7, 3.6, NZ + 9], [NX + 1, 0.5, NZ + 1], null, 44, t0, t1); cardAt(c, tV + 0.2, '🐢 VÓ FILÓ · 👦 LORENZO', { y: 70, b: '#ff6b6b' }); }]]);
  c.sfx('heartbeat', tF, 0.5); };

SHOTS.b25 = (c) => { const t = c.t; const tC = at(c, 'e a Cocada'), tL = at(c, 'A lava já'); hide(c, ['lorenzo']); noMini(c);
  const LP = P(FILO[0] + 1.7, FILO[1] + 0.7); const coc = { x: FILO[0] + 0.75, z: FILO[1] + 0.45, ry: -1.6 };
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.7, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0, coc }) }); S(c, 'lorenzo', LP, -1.5, 'kneel', 'scared'); pan(c, [FILO[0] - 3.2, 1.5, FILO[1] + 2.2], [FILO[0] - 2.9, 1.45, FILO[1] + 2.0], [FILO[0] + 0.8, 0.5, FILO[1] + 0.4], null, 44, t0, t1); }],
    [tC, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: 0.7, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0, coc }) }); S(c, 'lorenzo', LP, -1.5, 'kneel', 'scared'); pan(c, [coc.x - 0.3, 0.6, coc.z + 1.6], [coc.x - 0.25, 0.55, coc.z + 1.4], [coc.x, 0.12, coc.z], null, 40, t0, t1); cardAt(c, tC + 0.2, '🐢 A COCADA', { y: 70, b: '#7dff9a' }); }],
    [tL, (t0, t1) => { const lv = 0.7 + prog(t, tL, t1) * 0.04; GAL(c, { ...NIGHT, erupt: 1, lava: lv, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0, coc }) }); S(c, 'lorenzo', LP, -1.5, 'kneel', 'scared'); const F = GAL_LAVAAT(lv);
      pan(c, [NX - 12, 6, NZ + 8], [NX - 11, 5.6, NZ + 7], [(F[0] + NX) / 2, 1, (F[2] + NZ) / 2], null, 44, t0, t1); stampAt(c, tL + 0.2, '🌋 100 METROS', { color: '#ff6a20', top: 760 }); }]]);
  c.sfx('crackle', 0.2, 0.6); c.sfx('heartbeat', 0.2, 0.4); };

SHOTS.b26 = (c) => { const t = c.t; const tG = at(c, 'é geladeira'), tE = at(c, 'Eles levantaram'); hide(c, ['aristides', 'lorenzo']); noMini(c);
  const AP = P(FILO[0] - 3.2, FILO[1] - 0.6); const lv = 0.74 + prog(t, 0, c.dur) * 0.05;
  cuts(c, [[0, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: lv, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0 }) }); S(c, 'aristides', AP, PI / 2, 'run', 'worried'); S(c, 'lorenzo', P(FILO[0] + 1.7, FILO[1] + 0.7), -1.5, 'carryidle', 'scared');
      crowd(c, 7, FILO[0] - 6, FILO[0] - 3.5, FILO[1] - 2, FILO[1] + 2, PI / 2, 'run', 'worried'); pan(c, [FILO[0] - 8, 3, FILO[1] + 7], [FILO[0] - 7, 2.8, FILO[1] + 6], [FILO[0] - 1.5, 0.8, FILO[1]], null, 44, t0, t1); }],
    [tG, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 1, lava: lv, torts: torts('none', { filo: [FILO[0], FILO[1], 2.2], filoHead: 0 }) }); S(c, 'aristides', AP, PI / 2 - 0.3, 'shout', 'angry'); c.frame('aristides', { yaw: 0.3, d: 2.8, h: 1.45, f: 44, t0, to: { d: 2.5 } }); stampAt(c, tG + 0.1, 'NO TRÊS!', { color: '#ffd21f' }); }],
    [tE, (t0, t1) => { const u = prog(t, tE, t1) * 0.18; const s1 = stretcher(c, 0, u, 0, PI / 2 + 0.1, 'angry'); const LP = P(ROUTE(u)[0] - 1.2, ROUTE(u)[1] + 2.0);
      GAL(c, { ...NIGHT, erupt: 1, lava: lv, carry: [s1.carry], torts: [{ ...s1.tort, s: 0.95, head: 0 }, { s: 0.1, head: 0.9, ...cocHand(LP, PI / 2) }] }); S(c, 'lorenzo', LP, PI / 2, 'carryidle', 'scared');
      S(c, 'aristides', P(ROUTE(u)[0] + 1.6, ROUTE(u)[1] - 1.6), PI / 2, 'run', 'angry'); const [x, z] = ROUTE(u); pan(c, [x - 7, 4.5, z - 8], [x - 9, 4.5, z - 7], [x, 1, z], null, 44, t0, t1); }]]);
  c.sfx('crackle', 0.2, 0.5); c.sfx('cheer', tE + 0.5, 0.3); };

SHOTS.b27 = (c) => { const t = c.t; const tU = at(c, 'No alto do morro'), tT = at(c, 'Trezentas pessoas'); hide(c, ['graca', 'lorenzo', 'aristides']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const lv = 0.82 + prog(t, 0, tU) * 0.18; GAL(c, { ...NIGHT, erupt: 1, lava: lv }); pan(c, [NX - 20, 14, NZ + 20], [NX - 18, 13, NZ + 18], [NX, 0, NZ], null, 44, t0, t1); c.sfx('crackle', 0.1, 0.6); }],
    [tU, (t0, t1) => { GAL(c, { ...NIGHT, erupt: 0.8, lava: 1, torts: torts('hill', { filo: [HX + 2, HZ + 5.5, 0.6], coc: { x: HX + 3.1, z: HZ + 6.3, ry: 0.4 } }) }); S(c, 'graca', P(HX + 5.5, HZ + 4), -0.6, 'write', 'happy', { hold: 'paper' }); S(c, 'lorenzo', P(HX + 3.8, HZ + 6.8), 0.6, 'cheer', 'happy'); S(c, 'aristides', P(HX + 0.5, HZ + 6.6), 0.3, 'tired', 'happy');
      crowd(c, 40, HX - 9, HX + 9, HZ - 7, HZ + 5, 0.6, (i) => i % 3 ? 'cheer' : 'hug', 'happy'); pan(c, [HX + 8, 4.5, HZ + 14], [HX + 7.5, 4.3, HZ + 13], [HX + 3, 1.2, HZ + 5], null, 44, t0, t1); if (t > tT) bigAt(c, tT + 0.2, '300 👤 · 52 🐢 · 1 COCADA', { y: 200, size: 90, color: '#7dff9a', glow: 'rgba(120,255,150,.5)' }); }]]);
  c.sfx('cheer', tT + 0.3, 0.4); };

// ===================== FINAL =====================
SHOTS.b28 = (c) => { const t = c.t; const tI = at(c, 'A ilha ficou'), tA = at(c, 'Alguns meses'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'dawn', lava: 1, cool: ease.io(prog(t, 0, tI)) }); pan(c, [NX - 24, 20, NZ + 30], [NX - 22, 18, NZ + 26], [NX, 0, NZ - 10], null, 44, t0, t1); }],
    [tI, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1 }); pan(c, [60, 60, 60], [50, 56, 50], [20, 0, -60], null, 44, t0, t1); cardAt(c, tI + 0.2, '⬛ CHÃO NOVO', { y: 70 }); }],
    [tA, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1 }); const F = GAL_LAVAAT(0.975); const k = ease.oo(prog(t, tA + 0.3, tA + 1.5));
      pan(c, [F[0] - 1.6, F[1] + 0.6, F[2] + 1.6], [F[0] - 1.3, F[1] + 0.5, F[2] + 1.3], [F[0], F[1] + 0.1, F[2]], null, 40, t0, t1);
      c.ui(`<div class="abs" style="left:945px;top:${560 - 60 * k}px;font-size:${40 + 90 * k}px;transform:translate(-50%,0);opacity:${k}">🌵</div>`); cardAt(c, tA + 0.2, '🌵 O PRIMEIRO CACTO', { y: 70, b: '#7dff9a' }); }]]);
};

SHOTS.b29 = (c) => { const t = c.t; const tP = at(c, 'E a placa'), tQ = at(c, 'aqui, quem tem'); hide(c, ['rafaela']); noMini(c);
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1, torts: torts('hill', { filo: false }) }); crowd(c, 10, HX - 6, HX + 6, HZ - 4, HZ + 6, 0.5, (i) => i % 2 ? 'carry' : 'idle'); pan(c, [HX + 14, 7, HZ + 18], [HX + 12, 6.5, HZ + 16], [HX, 1, HZ], null, 44, t0, t1); cardAt(c, 0.4, '🐢 NOVO BERÇÁRIO', { y: 70, b: '#7dff9a' }); }],
    [tP, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1, sign: t > tQ ? 'AQUI, QUEM TEM CASCO|SAI PRIMEIRO 🐢' : 'VULCÃO ACORDOU?|TARTARUGA SAI PRIMEIRO!' }); S(c, 'rafaela', P(GAL_SIGN[0] + 1.9, GAL_SIGN[1] + 0.6), -0.9, t > tQ ? 'point' : 'write', 'happy', { hold: 'marker' });
      pan(c, [GAL_SIGN[0] + 0.8, 2.0, GAL_SIGN[1] + 5.2], [GAL_SIGN[0] + 0.6, 1.95, GAL_SIGN[1] + 4.8], [GAL_SIGN[0] + 0.5, 1.7, GAL_SIGN[1]], null, 44, t0, t1); }]]);
};

SHOTS.b30 = (c) => { const t = c.t; const tA = at(c, 'Agora com a Cocada'), tE = at(c, 'E a vila inteira'); hide(c, ['lorenzo']); noMini(c);
  const fz = lerp(6.5, 10.5, prog(t, 0, c.dur)); const F = [4.5, fz, 0]; const C = { x: 4.5, z: fz - 1.6, ry: 0, s: 0.16, walk: true, head: 1 };
  cuts(c, [[0, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1, torts: torts('none', { filo: F, filoWalk: true, filoHead: 0.9 }) }); pan(c, [8, 1.8, fz + 4], [7.6, 1.7, fz + 3.7], [4.5, 0.6, fz], null, 44, t0, t1); }],
    [tA, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1, torts: torts('none', { filo: F, filoWalk: true, filoHead: 0.9, coc: C }) }); pan(c, [7.6, 1.1, fz - 2.8], [7.4, 1.05, fz - 2.6], [4.5, 0.3, fz - 1.5], null, 44, t0, t1); cardAt(c, tA + 0.2, '🐢🐢 AS DUAS', { y: 70, b: '#7dff9a' }); }],
    [tE, (t0, t1) => { GAL(c, { tod: 'day', lava: 1, cool: 1, torts: torts('none', { filo: F, filoWalk: true, filoHead: 0.9, coc: C }) }); crowd(c, 16, 0, 9, fz - 6, fz - 4.8, 0, (i) => i % 2 ? 'clap' : 'idle', 'happy'); S(c, 'lorenzo', P(8, fz - 5.2), -0.4, 'cheer', 'happy');
      pan(c, [13, 3.4, fz + 6], [12, 3.2, fz + 5], [4.5, 0.8, fz - 2], null, 44, t0, t1); }]]);
};

SHOTS.b31 = (c) => { hide(c, ['rafaela', 'aristides', 'graca', 'lorenzo']); noMini(c); E(c, 'outro', {});
  S(c, 'rafaela', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'aristides', [-0.8, 0, -0.3], 0.1, 'wave', 'happy'); S(c, 'graca', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'lorenzo', [2.3, 0, 0.2], -0.2, 'cheer', 'happy');
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
