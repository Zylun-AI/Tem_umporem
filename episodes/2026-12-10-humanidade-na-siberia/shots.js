// LONGO: "E se a humanidade tivesse que recomeçar na Sibéria?" — palito, 1920x1080.
// Cenário novo: 'taiga' (engine/envs22.js): vila de casas de tronco em estacas (fileira da frente z=2, de trás z=−12, rua z≈−4), barranco z 8..16,
// rio congelado z 16..92 (gelo y=−2,5), Curva do Urso em TAI_CURVE (66,·,33), morro em TAI_HILL (−46,·,−44), curral do Floco em TAI_SHED (16,·,−16). Também: street (Grande Calorão).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { TAI_H, TAI_HOUSES, TAI_SHED, TAI_HILL, TAI_HOLE, TAI_CURVE } from '/engine/envs22.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  katia: { style: 'palito', ...P0, shirt: 0xe0702a, trim: 0xffd21f, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  ademar: { style: 'palito', ...P0, shirt: 0xb03a2e, trim: 0x2a2a2a, shorts: 0x3a3a48, hair: 'old' },
  vera: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a9d8f, shorts: 0x2a3a5a, scale: 0.96 },
  tico: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffd21f, shorts: 0x3a3a3a, scale: 0.62 },
  ticov: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffd21f, shorts: 0x3a3a3a, scale: 0.85 },
};
const HATS = { katia: 0x2a9d8f, ademar: 0x3a3a3a, vera: 0xd62828, tico: 0xffd21f, ticov: 0xffd21f };
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = TAI_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const ICE = (x, z) => [x, -2.5, z];
let HATDONE = false; const HG = []; const hats = (on) => HG.forEach(h => h.visible = on);
const TE = (c, p) => { c.env('taiga', p); if (!HATDONE) { HATDONE = true; for (const n in HATS) { const ch = c.CH[n]; if (!ch || !ch.head) continue; const T = c.THREE; const g = new T.Group();
  const dome = new T.Mesh(new T.SphereGeometry(0.345, 20, 10, 0, PI * 2, 0, PI * 0.5), new T.MeshLambertMaterial({ color: HATS[n] })); g.add(dome);
  const band = new T.Mesh(new T.TorusGeometry(0.34, 0.05, 8, 24), new T.MeshLambertMaterial({ color: 0xffffff })); band.rotation.x = PI / 2; band.position.y = 0.02; g.add(band);
  const pom = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), new T.MeshLambertMaterial({ color: 0xffffff })); pom.position.y = 0.36; g.add(pom); g.position.y = 0.06; g.rotation.x = -0.15; ch.head.add(g); HG.push(g); } } hats(true); axe(c, false); };
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const flashAt = (c, list, col = '#dfe8ff') => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash(col, (1 - k / 0.35) * 0.7); c.sfx('boom', q, 0.5); return true; } } return false; };
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const street = (c, n, o = {}) => { const R = seeded(o.seed || 3); for (let i = 0; i < n; i++) { const x0 = -34 + R() * 64, z = -5.5 + R() * 3; const walk = i % 3 === 0; const ph = c.t * 0.3 + i; const x = walk ? x0 + Math.sin(ph) * 2 : x0; if (o.avoid && Math.hypot(x - o.avoid[0], z - o.avoid[1]) < o.avoid[2]) continue;
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: walk ? (Math.cos(ph) > 0 ? PI / 2 : -PI / 2) : (R() - 0.5) * 3, a: walk ? 'walk' : (o.a || 'idle'), e: o.e || 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const crowdAt = (c, n, cx, cz, r, o = {}) => { const R = seeded(o.seed || 11); for (let i = 0; i < n; i++) { const a = R() * PI * 2, rr = Math.sqrt(R()) * r; const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
  c.mini((o.i0 || 0) + i, { p: o.ice ? ICE(x, z) : G(x, z), ry: o.ry ?? (R() - 0.5) * 3, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
// gente subindo o morro (vila → topo), com lanternas
const PATH = (u) => [lerp(-30, -44, u) + Math.sin(u * 7) * 2, lerp(-8, -40, u)];
const climbers = (c, n, o = {}) => { const L = []; for (let i = 0; i < n; i++) { const u = ((i / n) + c.t * (o.v ?? 0.012)) % 1; const [x, z] = PATH(u); const [x2, z2] = PATH(Math.min(1, u + 0.01));
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: Math.atan2(x2 - x, z2 - z), a: 'walk', e: 'worried', s: i % 4 === 0 ? 0.62 : 0.95 }); if (i % 2 === 0) L.push([x + 0.3, z, H(x, z) + 1.3]); } return L; };
const hillTop = (c, n, o = {}) => crowdAt(c, n, TAI_HILL[0] + 2, TAI_HILL[1] + 3, 5, Object.assign({ ry: 0.97, e: 'worried' }, o));
// machado do Seu Ademar (preso na mão direita)
let AXE = null;
function axe(c, on) { if (!AXE) { const T = c.THREE; const g = new T.Group(); const h = new T.Mesh(new T.CylinderGeometry(0.03, 0.035, 0.9, 6), new T.MeshLambertMaterial({ color: 0x8a5a34 })); h.position.y = -0.2; g.add(h);
    const bl = new T.Mesh(new T.BoxGeometry(0.06, 0.2, 0.26), new T.MeshLambertMaterial({ color: 0x9aa0a6 })); bl.position.set(0, -0.6, 0.1); g.add(bl); g.rotation.x = PI / 2; c.CH.ademar.arms.R.hold.add(g); AXE = g; }
  AXE.visible = on; }
// Floco (rena) atrás do dono
const flocoAt = (x, z, ry, o = {}) => ({ deer: { x, z, ry, n: 1, s: o.s ?? 0.6, calf: o.calf ?? true, walk: o.walk ? 1 : 0 } });
const NIGHT_FLOOD = (w, o = {}) => ({ tod: 'night', ice: 0, floes: 1, jam: o.jam ?? 0.8, water: w, lamp: 1, muddy: 1, ash: 1, ...o });
const KHOUSE = [0, 2], THOUSE = [12, 2];

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tC = at(c, 'cinquenta graus'), tD = at(c, 'E mesmo assim'); c.sfx('wind', 0, 0.45);
  hide(c, ['katia']); TE(c, { tod: 'night', smoke: 1, lamp: 1, aurora: 1, stars: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [30, 26, 70], [16, 20, 56], [-4, 0, -4], [-4, 0, -6], 46, a, b); c.chip(960, 120, '🌲 SIBÉRIA', 'blue', 0.4, 1e9); if (t > tC) bigAt(c, tC, '−50 °C', { color: '#9ad8ff', glow: 'rgba(120,200,255,.7)', y: 300, size: 160 }); }],
    [tD - 0.1, (a, b) => { street(c, 12, { avoid: [-6.5, -3.2, 4.5] }); c.track('katia', [{ t: 0, p: G(-3, -3.8), ry: -PI / 2 + 0.3, a: 'idle', e2: 'happy', hold: 'light' }]); pan(c, [-8.5, 2.2, -2.4], [-7.8, 2.1, -2.6], [-3, 1.5, -4.2], null, 44, a, b); title(c, '🏘️ 200 PESSOAS', at(c, 'duzentas pessoas'), { bg: '#2a6ad6' }); }],
  ]);
  vig(c, '0,0,30', 0.6);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tR = at(c, 'Um mar de gelo'), tS = at(c, 'a água está subindo'); c.sfx('crash', 0.3, 0.4); c.sfx('water', tR, 0.5); flashAt(c, [0.6]);
  hide(c, []); const w = lerp(-2.4, -0.4, prog(t, tS - 0.5, c.dur));
  cuts(c, [
    [0, (a, b) => { TE(c, NIGHT_FLOOD(-2.4, { jam: 0, ash: 0, muddy: 0 })); pan(c, [-20, 4, 40], [-14, 3.6, 40], [10, -2.4, 52], [16, -2.4, 52], 46, a, b); c.shake(0.015); if (t > tR) title(c, '🧊 O RIO ACORDOU', tR, { bg: '#2a6ad6' }); }],
    [tS - 0.2, (a, b) => { TE(c, NIGHT_FLOOD(w, { ash: 0, muddy: 0 })); pan(c, [-4, 5, 30], [-6, 4.6, 28], [4, -1.2, 6], null, 46, a, b); title(c, '⚠️ A ÁGUA ESTÁ SUBINDO', tS, { top: 760 }); }],
  ]);
  vig(c, '0,0,30', 0.9);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar cinco anos'); c.sfx('whoosh', tV, 0.7);
  hide(c, ['katia']); TE(c, NIGHT_FLOOD(-1.2, { ash: 0, jam: 0.5 }));
  const K = G(TAI_HILL[0] + 4, TAI_HILL[1] + 6); c.track('katia', [{ t: 0, p: K, ry: 0.97, a: 'idle', e2: 'worried', hold: 'light' }]);
  if (t < tV - 0.6) c.frame('katia', { yaw: 0.4, d: 3.0, h: 1.5, f: 44, to: { d: 2.5 } });
  else { pan(c, [K[0] - 2, K[1] + 3, K[2] + 6], [K[0] - 10, K[1] + 40, K[2] + 30], [K[0], K[1] + 1.5, K[2]], [K[0] + 20, K[1], K[2] + 20], 46, tV - 0.6, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 5 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tN = at(c, 'Nessa história'), tR = at(c, 'não consegue mais'); c.sfx('wind', 0, 0.3);
  hide(c, ['katia']); c.env('street', { tod: 'day', cars: false }); hats(false);
  c.track('katia', [{ t: 0, p: [2, 0.12, 2], ry: 0.3, a: 'wipe', e2: 'tired' }, { t: tR, p: [2, 0.12, 2], ry: 0.3, a: 'tired', e2: 'sad' }]);
  if (t < tN) { pan(c, [10, 7, 14], [8, 6, 11], [0, 1.5, 0], [1, 1.5, 0]); title(c, '🌡️ O GRANDE CALORÃO', 0.4, { bg: '#e0702a' }); }
  else { c.frame('katia', { yaw: 0.2, d: 2.8, h: 1.5, f: 44, t0: tN, to: { d: 2.3 } }); if (t > tR) cardAt(c, tR, '🥵 QUENTE E ÚMIDO DEMAIS PRO CORPO', { b: '#ff7a5a', y: 110 }); }
  tint(c, 'rgba(255,120,30,.2)'); c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
};
SHOTS.b05 = (c) => {
  const t = c.t; const tG = at(c, 'E um grupo'), tT = at(c, 'taiga'); c.sfx('wind', tG, 0.35); c.sfx('riser', tT, 0.3);
  hide(c, []);
  if (t < tG - 0.1) { c.env('street', { tod: 'day', cars: false }); hats(false); for (let i = 0; i < 14; i++) { const z = 10 - ((t * 1.3 + i * 3) % 40); c.mini(i, { p: [-4 + (i % 5) * 2, 0, z], ry: PI, a: 'walk', e: 'tired', s: i % 4 ? 0.95 : 0.62 }); }
    pan(c, [0, 4, 16], [0, 4, 12], [0, 1.5, -10]); tint(c, 'rgba(255,120,30,.15)'); cardAt(c, 0.3, '🧭 RUMO AO NORTE ⬆️', { b: '#ffd21f', y: 110 }); }
  else { TE(c, { tod: 'day', smoke: 0 }); pan(c, [80, 70, -60], [40, 60, -90], [0, 0, -150], [-30, 0, -160], 46, tG - 0.1, c.dur); if (t > tT) { title(c, '🌲 TAIGA', tT, { bg: '#2a9d4f' }); cardAt(c, tT + 0.8, 'o maior bioma de terra do planeta', { b: '#7ad88a', y: 220, size: 44 }); } }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tV = at(c, 'duzentas pessoas'), tL = at(c, 'O lariço'), tF = at(c, 'perde as folhas'); c.sfx('wind', 0, 0.3);
  hide(c, ['katia', 'ademar']);
  cuts(c, [
    [0, (a, b) => { TE(c, { tod: 'day', smoke: 1 }); pan(c, [-80, 34, 70], [-60, 30, 60], [10, -2, 40], [20, -2, 30], 46, a, b); cardAt(c, 0.3, '🏞️ UM RIO ENORME, COMO O LENA', { b: '#7ab8ff', y: 110 }); }],
    [tV - 0.1, (a, b) => { TE(c, { tod: 'day', smoke: 1 }); street(c, 12);
      c.track('katia', [{ t: 0, p: G(-14, -3), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }, { t: c.dur, p: G(-4, -3), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }]);
      c.track('ademar', [{ t: 0, p: G(-16, -4.6), ry: PI / 2, a: 'walk', e2: 'happy' }, { t: c.dur, p: G(-6, -4.6), ry: PI / 2, a: 'walk', e2: 'happy' }]);
      pan(c, [2, 2.6, -2.2], [3, 2.5, -2.4], [-10, 1.4, -4], [-4, 1.4, -4], 46, a, b); if (t > at(c, 'Vila Lariço')) title(c, '🌲 VILA LARIÇO', at(c, 'Vila Lariço'), { bg: '#2a9d4f' }); }],
    [tL - 0.1, (a, b) => { TE(c, { tod: 'day', green: t < tF ? 1 : 0, gold: 0 }); pan(c, [10, 6, -26], [16, 6, -26], [10, 6, -60], [16, 7, -60], 44, a, b); if (t > tF) cardAt(c, tF, '🍂 UM PINHEIRO QUE PERDE AS FOLHAS', { b: '#e0b030', y: 110 }); else cardAt(c, tL, '🌲 LARIÇO', { b: '#7ad88a', y: 110 }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tA = at(c, 'O Seu Ademar'), tV = at(c, 'A doutora Vera'), tT = at(c, 'E o Tico');
  hide(c, ['katia', 'ademar', 'vera', 'tico']); TE(c, { tod: 'day', smoke: 1, hole: 1 });
  c.track('katia', [{ t: 0, p: ICE(-4, 24), ry: 0.5, a: 'lookdown', e2: 'happy', hold: 'book' }]);
  c.track('ademar', [{ t: 0, p: G(-14, -19), ry: 0.4, a: 'idle', e2: 'smirk' }]);
  c.track('vera', [{ t: 0, p: G(-6.6, -3.2), ry: 0.2, a: 'idle', e2: 'happy', hold: 'bandage' }]);
  c.track('tico', [{ t: 0, p: G(10.6, 6.2), ry: 0.2, a: 'wave', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { c.frame('katia', { yaw: 0.2, d: 2.8, h: 1.45, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, 0.4, '🧭 KÁTIA · 32 · geógrafa', { b: '#e0702a', x: 1400, y: 120 }); }],
    [tA - 0.1, (a, b) => { axe(c, true); c.frame('ademar', { yaw: 0.2, d: 2.8, h: 1.55, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, tA, '🪓 SEU ADEMAR · lenhador', { b: '#c8603a', x: 1400, y: 120 }); }],
    [tV - 0.1, (a, b) => { c.frame('vera', { yaw: 0.3, d: 2.8, h: 1.55, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, tV, '🩺 DRA. VERA · médica', { b: '#2a9d8f', x: 1400, y: 120 }); }],
    [tT - 0.1, (a, b) => { c.frame('tico', { yaw: 0.1, d: 2.2, h: 1.0, f: 44, t0: a, t1: b, to: { d: 1.9 } }); cardAt(c, tT, '🧒 TICO · 10 anos', { b: '#2a8ad6', x: 1400, y: 120 }); }],
  ]);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tR = at(c, 'rena'), tS = at(c, 'segue ele'); c.sfx('wind', 0, 0.3); c.sfx('aww', tR + 0.4, 0.4);
  hide(c, ['tico']);
  if (t < tS - 0.1) { TE(c, { tod: 'dawn', snowfall: 0.4, ...flocoAt(-20, -40, 0.6) }); c.track('tico', [{ t: 0, p: G(-18.6, -38.4), ry: PI + 0.8, a: 'kneel', e2: 'surprised' }, { t: tR, p: G(-18.6, -38.4), ry: PI + 0.8, a: 'kneel', e2: 'happy' }]);
    c.cam([{ t: 0, p: [-16.4, H(-16.4, -41.6) + 1.6, -41.6], l: [-19.3, H(-19, -39) + 0.8, -39.2], f: 44 }, { t: tS, p: [-16.8, H(-16.8, -41.9) + 1.5, -41.9], l: [-19.3, H(-19, -39) + 0.8, -39.2], f: 44 }]);
    if (t > tR) title(c, '🦌 FLOCO', tR, { bg: '#8a6a4a' }); }
  else { const x = lerp(-6, 6, prog(t, tS - 0.1, c.dur)); TE(c, { tod: 'day', smoke: 1, ...flocoAt(x - 1.8, -5.6, PI / 2, { walk: 1 }) }); c.track('tico', [{ t: 0, p: G(x, -5.6), ry: PI / 2, a: 'walk', e2: 'happy' }]);
    pan(c, [x + 2.5, 1.9, -1.4], [x + 2.5, 1.9, -1.4], [x - 0.8, 0.8, -5.6], null, 44, tS - 0.1, c.dur); cardAt(c, tS, '❤️ SEGUE O TICO PRA TODO LADO', { b: '#ff7a9a', y: 110 }); }
};

// ================= VANTAGENS =================
SHOTS.b09 = (c) => {
  const t = c.t; const tC = at(c, 'Com roupa em camadas'), tL = at(c, 'lenha'); c.sfx('wind', 0, 0.3);
  hide(c, ['katia', 'ademar']); TE(c, { tod: 'day', smoke: 1 });
  c.track('katia', [{ t: 0, p: G(-6, -4.6), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }, { t: c.dur, p: G(-1, -4.6), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }]);
  const chop = Math.sin(t * 5) > 0; c.track('ademar', [{ t: 0, p: G(-12.4, -19.2), ry: PI - 0.3, a: chop ? 'pointup' : 'crank', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [0.5, 2.2, -1.6], [1.8, 2.2, -1.6], [-4.5, 1.4, -4.6], [-2, 1.4, -4.6], 44, a, b); if (t > tC) cardAt(c, tC, '🧥 ROUPA EM CAMADAS: LÃ + PELE', { b: '#7ab8ff', y: 110 }); }],
    [tL - 0.4, (a, b) => { axe(c, true); pan(c, [-9.6, 2.4, -23.4], [-10.2, 2.2, -23.0], [-12.4, 1.3, -18.6], null, 44, a, b); title(c, '🪵 LENHA', tL, { bg: '#8a5a34' }); if (Math.abs((t * 5) % (2 * PI) - PI / 2) < 0.15) c.sfx('hit', t, 0.3); }],
  ]);
};
SHOTS.b10 = (c) => {
  const t = c.t; const tF = at(c, 'com um fogão'), tE = at(c, 'estacas'); c.sfx('crackle', tF, 0.4);
  hide(c, []); TE(c, { tod: 'day', smoke: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [6, 3, 13], [3.5, 2.8, 12], [0, 2.2, 2], null, 44, a, b); cardAt(c, 0.3, '🪵 CASA DE TRONCO', { b: '#c8603a', y: 110 }); if (t > tF) cardAt(c, tF, '🔥 FOGÃO NO MEIO DA CASA', { b: '#ff9a3a', y: 240, size: 44 }); }],
    [tE - 0.3, (a, b) => { pan(c, [4.6, 0.5, 7.8], [3.6, 0.5, 7.4], [2.6, 0.4, 2], null, 40, a, b); title(c, '🪵 ESTACAS', tE, { bg: '#2a6ad6' }); }],
  ]);
};
SHOTS.b11 = (c) => {
  const t = c.t; const tS = at(c, 'Se o calor'), tI = at(c, 'Iakutsk'), tM = at(c, 'a maioria dos prédios'); c.sfx('dramatic', tS, 0.25);
  hide(c, []); TE(c, { tod: 'day', smoke: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [5.4, 0.7, 9.5], [5.0, 0.6, 8.6], [2.6, 0.2, 2], null, 42, a, b); cardAt(c, 0.4, '🧊 PERMAFROST: CHÃO CONGELADO HÁ MILHARES DE ANOS', { b: '#7ad0ff', y: 110, size: 44 }); }],
    [tS - 0.1, (a, b) => { pan(c, [9, 3.4, 14], [8, 3.2, 12], [0, 1.6, 2], null, 44, a, b); const k = ease.io(prog(t, tS + 0.8, tI - 0.4)); c.ui(`<div class="abs" style="left:640px;top:600px;font-size:64px;font-weight:900;color:#ff6a3a;text-shadow:0 4px 0 #000;transform:translateY(${k * 40}px)">🔥 ➜ 💧 ➜ ⬇️ A CASA AFUNDA</div>`); }],
    [tI - 0.1, (a, b) => { c.env('street', { tod: 'gray', cars: false }); pan(c, [0, 14, 30], [0, 12, 20], [0, 8, -60], null, 46, a, b); tint(c, 'rgba(220,235,255,.35)'); cardAt(c, tI, '📍 IAKUTSK: A MAIOR CIDADE NO PERMAFROST', { b: '#7ab8ff', y: 100, size: 46 }); bigAt(c, tI + 1.2, '300 mil+', { y: 330 }); if (t > tM) cardAt(c, tM, '🏢 A MAIORIA DOS PRÉDIOS EM ESTACAS', { b: '#ffd21f', y: 480, size: 44 }); }],
  ]);
};
SHOTS.b12 = (c) => {
  const t = c.t; const tA = at(c, 'dá pra andar'), tP = at(c, 'pescar por um buraco'), tC = at(c, 'O peixe congela'); c.sfx('wind', 0, 0.3);
  hide(c, ['tico', 'ademar']); const sx = lerp(-30, 10, prog(t, 0, tP));
  TE(c, { tod: 'day', smoke: 1, hole: 1, sled: { x: sx, z: 30, ry: PI / 2, y: -2.5 } });
  crowdAt(c, 8, 0, 40, 14, { ice: true, a: (i) => i % 2 ? 'walk' : 'idle', e: 'happy', seed: 4 });
  c.track('ademar', [{ t: 0, p: ICE(sx + 2.2, 30), ry: PI / 2, a: 'walk', e2: 'happy' }]);
  c.track('tico', [{ t: 0, p: ICE(TAI_HOLE[0] - 0.9, TAI_HOLE[1] - 0.3), ry: PI / 2 - 0.3, a: t > tC ? 'cheer' : 'crouch', e2: 'happy', hold: t > tC ? null : 'rod' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [-10, 2, 20], [0, 2, 20], [sx, -1.6, 30], null, 44, a, b); title(c, '🛷 O RIO VIRA ESTRADA', 0.3, { bg: '#2a6ad6' }); }],
    [tP - 0.2, (a, b) => { pan(c, [-6.0, -0.6, 22.6], [-6.4, -0.7, 23.0], [-8.4, -2.0, 26], null, 42, a, b); if (t > tC) cardAt(c, tC, '🐟 ❄️ COMIDA PRO INVERNO INTEIRO', { b: '#7ad0ff', y: 110 }); else cardAt(c, tP, '🎣 PESCA NO GELO', { b: '#7ad0ff', y: 110 }); }],
  ]);
};
SHOTS.b13 = (c) => {
  const t = c.t; const tP = at(c, 'Em poucas semanas'), tD = at(c, 'dia e noite'); c.sfx('wind', 0, 0.15);
  hide(c, ['tico', 'vera']); TE(c, { tod: 'summer', ice: 0, garden: 1, smoke: 0, ...flocoAt(-9, -17.5, 0.4) });
  c.track('tico', [{ t: 0, p: G(-11, -18.2), ry: 0.2, a: 'kneel', e2: 'happy' }]); c.track('vera', [{ t: 0, p: G(-4, -18.0), ry: -0.3, a: 'crouch', e2: 'happy' }]);
  crowdAt(c, 6, 0, -22, 6, { a: (i) => i % 2 ? 'crouch' : 'carry', e: 'happy', seed: 8 });
  cuts(c, [
    [0, (a, b) => { pan(c, [60, 50, 80], [40, 44, 70], [0, 0, 0], null, 46, a, b); title(c, '☀️ O SOL QUASE NÃO SE PÕE', 0.3, { bg: '#e0a020' }); }],
    [tP - 0.1, (a, b) => { pan(c, [-6, 3.2, -11], [-8, 3.0, -12], [-8, 0.8, -20], null, 44, a, b); if (t > tD) cardAt(c, tD, '🥬 A HORTA CRESCE DIA E NOITE', { b: '#7ad88a', y: 110 }); }],
  ]);
};

// ================= PREÇO =================
SHOTS.b14 = (c) => {
  const t = c.t; const tO = at(c, 'Em Oimiakon'), tQ = at(c, 'quase sessenta'), tN = at(c, 'Nesse frio'); c.sfx('wind', 0, 0.5);
  hide(c, ['ademar']); TE(c, { tod: t < tN ? 'day' : 'frost', smoke: 1, snowfall: 0.2 });
  c.track('ademar', [{ t: 0, p: G(4, -5), ry: -PI / 2, a: 'walk', e2: 'tired' }, { t: c.dur, p: G(-4, -5), ry: -PI / 2, a: 'walk', e2: 'tired' }]);
  cuts(c, [
    [0, (a, b) => { const ax = lerp(4, -4, t / c.dur); pan(c, [-7, 2.1, -3.0], [-7, 2.1, -3.0], [4, 1.6, -5], [-3.6, 1.6, -5], 40, a, b); title(c, '💸 A SIBÉRIA COBRA', 0.3); if (t > tO) cardAt(c, tO, '📍 OIMIAKON, 1933', { b: '#7ad0ff', y: 240, size: 44 }); if (t > tQ) bigAt(c, tQ, '−67,8 °C', { color: '#9ad8ff', glow: 'rgba(120,200,255,.7)', y: 520, x: 480, size: 130 }); }],
    [tN - 0.1, (a, b) => { pan(c, [14, 5, 14], [10, 4.4, 12], [0, 2.4, -6], null, 46, a, b); cardAt(c, tN + 0.6, '🌫️ NEBLINA DE GELO', { b: '#dfe8ff', y: 110 }); }],
  ]);
};
SHOTS.b15 = (c) => {
  const t = c.t; const tL = at(c, 'luz azul'), tH = at(c, 'A doutora Vera inventa'), tV = at(c, 'o céu fica verde'); c.sfx('wind', 0, 0.3); c.sfx('twinkle', tV, 0.5);
  hide(c, ['vera']); TE(c, { tod: 'polar', smoke: 1, lamp: 1, aurora: t > tV - 0.2 ? 1 : 0, stars: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [30, 16, 40], [24, 14, 34], [0, 2, -4], null, 46, a, b); if (t > tL) title(c, '🔵 SEMANAS DE LUZ AZUL', tL, { bg: '#2a4ab0' }); }],
    [tH - 0.1, (a, b) => { c.track('vera', [{ t: 0, p: G(-2, 6.6), ry: 0.2, a: 'wave', e2: 'happy', hold: 'light' }]); for (let i = 0; i < 6; i++) { const u = (c.t * 0.25 + i / 6) % 1; c.mini(i, { p: G(lerp(-10, -1.8, u), lerp(-3, 6.4, u)), ry: 0.7, a: 'walk', e: 'happy', s: i % 3 ? 0.95 : 0.62 }); }
      c.glow([1.2, 2.5, 4.8], 0xffd080, 10); pan(c, [3, 2.6, 13], [2, 2.4, 12], [-1, 1.6, 4], null, 44, a, b); title(c, '💡 A HORA DA LÂMPADA', tH + 0.4, { bg: '#e0a020' }); }],
    [tV - 0.2, (a, b) => { pan(c, [-2, 3, 8], [-2, 3.4, 8], [0, 40, 200], [10, 46, 200], 50, a, b); }],
  ]);
};
SHOTS.b16 = (c) => {
  const t = c.t; const tK = at(c, 'Já a Kátia'), tN = at(c, 'ninguém joga fora'), tE = at(c, 'Ninguém entende'); c.sfx('hit', 0.4, 0.3);
  hide(c, ['ademar', 'tico', 'katia']); TE(c, { tod: 'day', smoke: 1 });
  cuts(c, [
    [0, (a, b) => { axe(c, true); const chop = Math.sin(t * 5) > 0; c.track('ademar', [{ t: 0, p: G(-12.4, -19.2), ry: PI - 0.3, a: chop ? 'pointup' : 'crank', e2: 'happy' }]); c.track('tico', [{ t: 0, p: G(-10.6, -20.6), ry: -PI / 2 - 0.4, a: chop ? 'crank' : 'pointup', e2: 'happy' }]);
      pan(c, [-9.2, 2.4, -24.6], [-9.8, 2.2, -24.2], [-11.6, 1.2, -19.6], null, 44, a, b); title(c, '🪓 TODO MUNDO RACHA LENHA', 0.3, { bg: '#8a5a34' }); }],
    [tK - 0.1, (a, b) => { c.track('katia', [{ t: 0, p: G(-1.6, -15.6), ry: PI, a: 'carry', e2: 'smirk', hold: 'can' }, { t: c.dur, p: G(-1.6, -16.6), ry: PI, a: 'carry', e2: 'smirk', hold: 'can' }]);
      c.track('ademar', [{ t: 0, p: G(-4.2, -16.8), ry: PI / 2, a: t > tE ? 'shrug' : 'idle', e2: t > tE ? 'deadpan' : 'neutral' }]);
      const bar = barrel(c); bar.visible = true; pan(c, [-0.4, 2.2, -21.6], [-0.8, 2.0, -21.2], [-2.0, 1.0, -16.8], null, 44, a, b); if (t > tN) title(c, '🪣 NINGUÉM JOGA FORA A CINZA', tN, { bg: '#3a3a3a' }); if (t > tE) cardAt(c, tE, '🤷 POR QUÊ?', { b: '#ffd21f', y: 230 }); }],
  ]);
};
let BAR = null;
function barrel(c) { if (!BAR) { const T = c.THREE; const g = new T.Group(); const b = new T.Mesh(new T.CylinderGeometry(0.45, 0.42, 1.0, 14), new T.MeshLambertMaterial({ color: 0x4a5a6a })); b.position.y = 0.5; g.add(b);
    const top = new T.Mesh(new T.CircleGeometry(0.42, 14), new T.MeshLambertMaterial({ color: 0x5a5a5a })); top.rotation.x = -PI / 2; top.position.y = 0.95; g.add(top); g.position.set(-3.1, H(-3.1, -18.2), -18.2); c.ENV.taiga.g.add(g); BAR = g; }
  return BAR; }

// ================= CTA MEIO =================
SHOTS.b17 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); hide(c, ['tico']); TE(c, { tod: 'dusk', smoke: 1, lamp: 1, ...flocoAt(8.6, 6.4, 0.5) });
  if (BAR) BAR.visible = false;
  c.track('tico', [{ t: 0, p: G(10.4, 6.6), ry: -0.3, a: 'wave', e2: 'happy' }]);
  pan(c, [11.8, 1.9, 11.6], [11.4, 1.8, 11.0], [9.6, 0.9, 6.4]); subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b18 = (c) => {
  const t = c.t; const tS = at(c, 'no sul'), tA = at(c, 'A água desce'), tC = at(c, 'ainda está congelado'); c.sfx('dramatic', 0.2, 0.4); c.sfx('water', tA, 0.4);
  hide(c, []); if (BAR) BAR.visible = false;
  cuts(c, [
    [0, (a, b) => { TE(c, { tod: 'day', smoke: 1 }); pan(c, [-40, 24, 14], [-34, 22, 12], [0, 0, 6], null, 46, a, b); title(c, '⚠️ TEM UM PORÉM', 0.3); }],
    [tS - 0.1, (a, b) => { TE(c, { tod: 'day', ice: 0, floes: 1, speed: 3, water: -2.4 }); pan(c, [-70, 10, 20], [-50, 10, 20], [-20, -2.4, 50], [0, -2.4, 50], 46, a, b); cardAt(c, tS, '☀️ SUL: O GELO DERRETE PRIMEIRO', { b: '#ffd21f', y: 110 }); if (t > tA) cardAt(c, tA, '➡️ OS BLOCOS DESCEM O RIO', { b: '#7ab8ff', y: 240, size: 44 }); }],
    [tC - 0.3, (a, b) => { TE(c, { tod: 'day' }); pan(c, [40, 12, 0], [44, 12, 4], [70, -2.5, 40], null, 46, a, b); cardAt(c, tC, '❄️ NORTE: AINDA CONGELADO', { b: '#9ad8ff', y: 110 }); }],
  ]);
};
SHOTS.b19 = (c) => {
  const t = c.t; const tB = at(c, 'barragem de gelo'), tS = at(c, 'e sobe'); c.sfx('crash', 0.5, 0.4); c.sfx('water', tS, 0.5);
  hide(c, []); const jam = ease.io(prog(t, 0, tB + 1)); const w = lerp(-2.4, -1.0, prog(t, tB, c.dur));
  TE(c, { tod: 'day', ice: 0, floes: 1, jam, water: w });
  cuts(c, [
    [0, (a, b) => { pan(c, [36, 12, -6], [40, 11, -4], [64, -2, 33], null, 46, a, b); if (t > tB) title(c, '🧊 BARRAGEM DE GELO', tB, { bg: '#2a6ad6' }); }],
    [tS - 1.0, (a, b) => { pan(c, [-4, 3, 22], [-6, 2.6, 20], [6, -0.5, 0], null, 46, a, b); if (t > tS) stampAt(c, tS, '⬆️ A ÁGUA SOBE', { top: 160, color: '#ff6a3a' }); }],
  ]);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tC = at(c, 'cinco metros'), tM = at(c, 'A maioria dos prédios'), tD = at(c, 'umas doze mil'); c.sfx('water', 0, 0.4); c.sfx('dramatic', tC, 0.3);
  hide(c, []); TE(c, { tod: 'day', ice: 0, floes: 0.6, water: t < tM ? 0.4 : 1.6, muddy: 1, smoke: 0 });
  pan(c, [30, 10, 30], [22, 8, 26], [0, 1, -2], null, 46);
  cardAt(c, 0.3, '📍 LENSK, RIO LENA, 2001', { b: '#ff7a5a', y: 90 });
  if (t > tC) bigAt(c, tC, '+5 m', { color: '#ff7a5a', glow: 'rgba(255,120,80,.6)', y: 310 });
  if (t > tD) cardAt(c, tD, '🚤 🚁 ~12 MIL PESSOAS RETIRADAS', { b: '#7ab8ff', y: 440, size: 46 });
  tint(c, 'rgba(80,90,110,.18)'); c.ui('<div class="abs" style="left:1500px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ilustração)</div>');
};
SHOTS.b21 = (c) => {
  const t = c.t; const tK = at(c, 'A Kátia aponta'), tC = at(c, 'Curva do Urso'), tT = at(c, 'É ali'); c.sfx('water', 0, 0.3);
  hide(c, ['katia', 'ademar']); TE(c, { tod: 'day', ice: 0, floes: 0.5, water: -1.3, smoke: 1 });
  c.track('katia', [{ t: 0, p: G(8, 8.4), ry: 0.6, a: 'idle', e2: 'worried' }, { t: tK, p: G(8, 8.4), ry: 0.8, a: 'point', e2: 'neutral' }]);
  c.track('ademar', [{ t: 0, p: G(6.6, 8.0), ry: 0.6, a: 'idle', e2: 'neutral' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [20, 5, 28], [18, 4.6, 27], [4, -0.6, 6], null, 46, a, b); title(c, '😮‍💨 A ÁGUA PARA NO BARRANCO', 0.3, { bg: '#2a9d4f', size: 62 }); }],
    [tK - 0.1, (a, b) => { c.frame('katia', { yaw: -0.6, d: 3.0, h: 1.45, f: 44, t0: a, t1: b }); }],
    [tC - 0.1, (a, b) => { pan(c, [30, 14, 0], [36, 12, 4], [66, -2, 33], null, 46, a, b); c.tag([66, 2, 33], '🐻 CURVA DO URSO', 'gold', tC, 1e9); if (t > tT) cardAt(c, tT, '🔒 É ALI QUE O RIO VAI TRANCAR', { b: '#ff7a5a', y: 110 }); }],
  ]);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tG = at(c, 'O inverno inteiro'), tD = at(c, 'todo mundo desce'), tF = at(c, 'faixas pretas'); c.sfx('wind', 0, 0.3); c.sfx('swoosh', tF, 0.4);
  hide(c, ['katia', 'tico']);
  cuts(c, [
    [0, (a, b) => { TE(c, { tod: 'day', smoke: 1 }); title(c, '⚫ A HORA DA CINZA', 0.3, { bg: '#3a3a3a' }); pan(c, [-60, 20, 40], [-50, 18, 30], [0, 0, 0], null, 46, a, b); }],
    [tG - 0.1, (a, b) => { TE(c, { tod: 'day', smoke: 1 }); const bar = barrel(c); bar.visible = true; c.track('katia', [{ t: 0, p: G(-1.6, -16.8), ry: PI, a: 'carry', e2: 'happy', hold: 'can' }]);
      pan(c, [-0.4, 2.2, -21.6], [-0.8, 2.0, -21.2], [-2.0, 1.0, -16.8], null, 44, a, b); cardAt(c, tG, '🪣 CINZA DE TODOS OS FOGÕES', { b: '#aaaaaa', y: 110 }); }],
    [tD - 0.1, (a, b) => { if (BAR) BAR.visible = false; const ash = ease.io(prog(t, tD, c.dur)); TE(c, { tod: 'day', ash });
      for (let i = 0; i < 16; i++) { const row = i % 9; const x = lerp(52, 86, ((c.t * 0.12 + i * 0.37) % 1)); c.mini(i, { p: ICE(x, 19.5 + row * 3.3 + 1), ry: PI / 2, a: 'walk', e: 'happy', s: i % 4 ? 0.95 : 0.62 }); }
      const kx = lerp(56, 70, prog(t, tD, c.dur)); c.track('katia', [{ t: 0, p: ICE(kx, 26.9), ry: PI / 2, a: 'walk', e2: 'happy', hold: 'can' }]); c.track('tico', [{ t: 0, p: ICE(kx - 1.8, 28.4), ry: PI / 2, a: 'walk', e2: 'happy', hold: 'can' }]);
      pan(c, [kx - 8, 4.5, 16], [kx - 4, 4.5, 16], [kx + 2, -2, 30], null, 46, a, b); if (t > tF) cardAt(c, tF, '⚫ FAIXAS DE CINZA NA CURVA DO URSO', { b: '#aaaaaa', y: 110 }); }],
  ]);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tE = at(c, 'Gelo escuro'), tR = at(c, 'Isso existe de verdade'); c.sfx('pop', tE, 0.4); c.sfx('tada', tR, 0.3);
  hide(c, []); TE(c, { tod: 'day', ash: 1 });
  pan(c, [60, 3.2, 14], [64, 3.0, 15], [70, -2.5, 30], null, 46);
  cardAt(c, 0.3, '⬜ GELO BRANCO: DEVOLVE O SOL', { b: '#ffffff', x: 520, y: 110, size: 38 });
  if (t > tE) cardAt(c, tE, '⬛ GELO ESCURO: ESQUENTA ☀️', { b: '#ff9a3a', x: 1410, y: 110, size: 38 });
  if (t > tR) cardAt(c, tR, '✅ EXISTE DE VERDADE: ALASCA E EUA ("ICE DUSTING")', { b: '#7ad88a', y: 260, size: 42 });
};

// ================= CLÍMAX =================
SHOTS.b24 = (c) => {
  const t = c.t; const tE = at(c, 'Um estrondo'), tC = at(c, 'Na Curva do Urso'); flashAt(c, [tE + 0.1]); c.sfx('ice', tE + 0.1, 0.7); c.sfx('crash', tE + 0.2, 0.5); c.sfx('water', tE + 0.6, 0.5);
  hide(c, ['katia']); const broke = t > tE + 0.15;
  cuts(c, [
    [0, (a, b) => { TE(c, { tod: 'night', lamp: 1, smoke: 1, ash: 1, ice: broke ? 0 : 1, floes: broke ? 1 : 0, water: -2.4, stars: 1 });
      c.track('katia', [{ t: 0, p: G(-6, 7.8), ry: 0.2, a: broke ? 'panic' : 'idle', e2: broke ? 'scared' : 'worried', hold: 'light' }]);
      pan(c, [-6.5, 2.6, 3.6], [-6.8, 2.6, 4.0], [-2, -1.4, 24], null, 46, a, b); title(c, '🌙 A NOITE DO DEGELO', 0.3, { bg: '#2a4ab0' }); if (broke) c.shake(0.03 * (1 - prog(t, tE, tE + 1.5))); }],
    [tC - 0.1, (a, b) => { const jam = ease.io(prog(t, tC, c.dur)) * 0.8; TE(c, { tod: 'night', ice: 0, floes: 1, ash: 1, jam, water: lerp(-2.4, -1.6, prog(t, tC, c.dur)), stars: 1 }); pan(c, [36, 14, -4], [40, 13, -2], [64, -1.5, 33], null, 46, a, b); title(c, '🧊 OS BLOCOS EMPILHAM', tC + 0.5, { bg: '#2a6ad6' }); }],
  ]);
  vig(c, '0,0,30', 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tB = at(c, 'Passa o barranco'), tM = at(c, 'A vila inteira sobe'); c.sfx('water', 0, 0.5); c.sfx('alarm', tB, 0.15);
  hide(c, ['vera']); const w = lerp(-1.6, 0.35, ease.io(prog(t, 0, c.dur)));
  cuts(c, [
    [0, (a, b) => { TE(c, NIGHT_FLOOD(w)); pan(c, [6, 2.4, 14], [5, 2.6, 13], [0, 0.2, 2], null, 46, a, b); if (t > tB) title(c, '⬆️ CHEGOU NAS ESTACAS', tB, { top: 760 }); }],
    [tM - 0.1, (a, b) => { const L = climbers(c, 24); c.track('vera', [{ t: 0, p: G(...PATH(0.4)), ry: PI + 0.4, a: 'wave', e2: 'worried', hold: 'light' }]);
      TE(c, NIGHT_FLOOD(w, { lights: L })); pan(c, [-18, 8, 2], [-20, 9, 0], [-40, 4, -30], null, 46, a, b); title(c, '⛰️ TODOS PRO MORRO', tM, { bg: '#e0702a' }); }],
  ]);
  vig(c, '0,0,30', 0.8);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tC = at(c, 'Ele voltou pro curral'), tA = at(c, 'A água já está'), tG = at(c, 'acha os dois'); c.sfx('water', 0, 0.4); c.sfx('dramatic', 0.2, 0.3);
  hide(c, ['vera', 'tico', 'ademar']);
  cuts(c, [
    [0, (a, b) => { TE(c, NIGHT_FLOOD(0.4)); hillTop(c, 12); c.track('vera', [{ t: 0, p: G(TAI_HILL[0] + 3, TAI_HILL[1] + 8), ry: 0.5, a: 'lookaround', e2: 'scared', hold: 'light' }]);
      c.frame('vera', { yaw: 0.1, d: 3.0, h: 1.5, f: 44, t0: a, t1: b }); title(c, '❗ CADÊ O TICO?', 0.2); }],
    [tC - 0.1, (a, b) => { const sh = TAI_SHED; TE(c, NIGHT_FLOOD(0.55, flocoAt(sh[0] + 1.0, sh[1] + 2.6, -0.4)));
      const found = t > tG; const ax = found ? sh[0] - 0.4 : lerp(sh[0] - 6, sh[0] - 1.4, prog(t, tA - 0.3, tG));
      c.track('ademar', [{ t: 0, p: G(ax, sh[1] + 3.6), ry: found ? PI / 2 + 0.4 : PI / 2, a: found ? 'carryidle' : 'walk', e2: found ? 'happy' : 'worried', hold: found ? null : 'light' }]);
      c.track('tico', found ? [{ t: 0, p: G(ax + 0.35, sh[1] + 3.8, 0.75), ry: -PI / 2, a: 'hug', e2: 'cry' }] : [{ t: 0, p: G(sh[0] - 0.2, sh[1] + 2.4), ry: 0.6, a: 'hug', e2: 'scared' }]);
      c.glow([sh[0] - 2, 2.5, sh[1] + 4], 0xffd080, 6);
      pan(c, [sh[0] - 2.5, 2.2, sh[1] + 9.5], [sh[0] - 2.0, 2.0, sh[1] + 8.8], [sh[0] - 0.6, 1.1, sh[1] + 2.8], null, 44, a, b); if (t > tA) cardAt(c, tA, '🌊 ÁGUA NO JOELHO', { b: '#7ab8ff', y: 110 }); if (found) title(c, '🫂 ACHOU OS DOIS', tG, { bg: '#2a9d4f', top: 230 }); }],
  ]);
  vig(c, '0,0,30', 0.8);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tR = at(c, 'range, range'), tC = at(c, 'cede'), tB = at(c, 'A barragem estoura'), tW = at(c, 'a água começa a baixar'); flashAt(c, [tC + 0.1], '#ffffff'); c.sfx('crash', tC + 0.15, 0.7); c.sfx('cheer', tW, 0.5);
  hide(c, ['katia']); const burst = ease.io(prog(t, tC, tC + 2.5)); const w = lerp(0.5, -1.4, ease.io(prog(t, tB, c.dur)));
  const K = G(TAI_HILL[0] + 4, TAI_HILL[1] + 6);
  cuts(c, [
    [0, (a, b) => { TE(c, NIGHT_FLOOD(0.5)); hillTop(c, 14); c.track('katia', [{ t: 0, p: K, ry: 0.97, a: 'idle', e2: 'worried', hold: 'light' }]); c.frame('katia', { yaw: 0.35, d: 2.8, h: 1.5, f: 44, t0: a, t1: b, to: { d: 2.4 } }); }],
    [tR - 0.4, (a, b) => { TE(c, NIGHT_FLOOD(w, { burst, jam: 0.8 })); pan(c, [40, 8, 6], [42, 8, 7], [64, -1, 33], null, 44, a, b); if (t < tC) c.shake(0.008); else c.shake(0.035 * (1 - prog(t, tC, tC + 1.2))); if (t > tC) title(c, '💥 A BARRAGEM ESTOUROU', tC + 0.2, { bg: '#2a9d4f' }); }],
    [tW - 0.2, (a, b) => { TE(c, NIGHT_FLOOD(w, { burst: 1, jam: 0.8 })); hillTop(c, 14, { a: 'cheer', e: 'happy' }); c.track('katia', [{ t: 0, p: K, ry: 0.97, a: 'cheer', e2: 'happy', hold: 'light' }]);
      pan(c, [K[0] - 4, K[1] + 3, K[2] - 4], [K[0] - 5, K[1] + 3.4, K[2] - 5], [K[0] + 3, K[1] + 0.5, K[2] + 5], null, 46, a, b); cardAt(c, tW, '⬇️ A ÁGUA BAIXA', { b: '#7ad88a', y: 110 }); }],
  ]);
};
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'de pé'), tN = at(c, 'Nenhuma casa'), tC = at(c, 'E a cinza'); c.sfx('wind', 0, 0.15);
  hide(c, ['katia', 'ademar']); TE(c, { tod: 'dawn', ice: 0, floes: 0.4, water: -2.2, mud: 1, smoke: 1 }); street(c, 12, { a: 'wipe', e: 'tired', seed: 6 });
  c.track('katia', [{ t: 0, p: G(-2, -2.8), ry: 0.4, a: 'idle', e2: 'happy' }]); c.track('ademar', [{ t: 0, p: G(-0.6, -3.4), ry: -0.3, a: 'idle', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [20, 10, 22], [14, 8, 18], [0, 1, -2], null, 46, a, b); if (t > tP) title(c, '🏠 DE PÉ', tP, { bg: '#2a9d4f' }); if (t > tN) cardAt(c, tN, 'NENHUMA CASA SAIU DAS ESTACAS', { b: '#7ad88a', y: 230, size: 44 }); }],
    [tC - 0.1, (a, b) => { c.frame([-1.3, H(-1.3, -3), -3.1], { yaw: 0.15, d: 4.0, h: 1.5, f: 44, t0: a, t1: b, to: { d: 3.4 } }); cardAt(c, tC + 1.0, '⚫ A CINZA SALVOU TODO MUNDO', { b: '#ffd21f', y: 110 }); }],
  ]);
};

// ================= FINAL =================
SHOTS.b29 = (c) => {
  const t = c.t; const tF = at(c, 'a vila faz a festa'), tE = at(c, 'E o Floco'), tT = at(c, 'puxa o trenó'); c.sfx('cheer', tF, 0.3); c.sfx('twinkle', tT, 0.4);
  hide(c, ['ticov']);
  if (t < tE - 0.1) { TE(c, { tod: 'day', ash: 1, more: 1 }); crowdAt(c, 18, 68, 32, 12, { ice: true, a: (i) => ['cheer', 'dance', 'walk'][i % 3], e: 'happy', seed: 9 });
    pan(c, [44, 10, 0], [48, 10, 2], [68, -2, 32], null, 46); if (t > tF) title(c, '🎉 A FESTA DA CINZA', tF, { bg: '#3a3a3a' }); }
  else { const x = lerp(-24, 8, prog(t, tE, c.dur)); TE(c, { tod: 'day', ash: 0, more: 1, deer: { x: x + 3.4, z: 30, y: -2.5, ry: PI / 2, n: 1, s: 1.05, walk: 1 }, sled: { x, z: 30, ry: PI / 2, y: -2.5 } });
    c.track('ticov', [{ t: 0, p: [x, -1.95, 30], ry: PI / 2, a: 'sit', e2: 'happy' }]);
    pan(c, [x + 2, -0.4, 36], [x + 2.5, -0.4, 36], [x + 1.5, -1.4, 30], null, 44, tE - 0.1, c.dur); if (t > tT) cardAt(c, tT, '🦌🛷 O FLOCO PUXA O TRENÓ DO TICO', { b: '#ffd21f', y: 110 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou quando'), tL = at(c, 'ler o rio');
  hide(c, ['katia', 'ticov', 'ademar']); TE(c, { tod: 'dusk', smoke: 1, lamp: 1, more: 1, aurora: 0.6 });
  c.track('katia', [{ t: 0, p: G(-6, 8.2), ry: 0.1, a: 'idle', e2: 'happy' }]); c.track('ticov', [{ t: 0, p: G(-7.2, 8.4), ry: 0.3, a: 'idle', e2: 'happy' }]); c.track('ademar', [{ t: 0, p: G(-4.7, 8.0), ry: -0.1, a: 'idle', e2: 'happy' }]);
  if (t < tR) pan(c, [-70, 30, 70], [-56, 26, 60], [0, 0, 0]);
  else { pan(c, [-6, 2.4, 3.2], [-6, 2.6, 2.4], [-6, 0, 40], null, 46, tR, c.dur); if (t > tL) title(c, '📖 LER O RIO', tL, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b31 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde');
  hide(c, ['katia', 'ticov', 'ademar', 'vera']); TE(c, { tod: 'dusk', smoke: 1, lamp: 1, more: 1, ...flocoAt(-9.4, -3.0, 0.5, { s: 1.0, calf: false }) });
  const S = (n, x, z, ry, a) => c.track(n, [{ t: 0, p: G(x, z), ry, a, e2: 'happy' }]);
  S('katia', -6.6, -3.6, 0.1, 'wave'); S('ticov', -7.8, -3.2, 0.3, 'wave'); S('ademar', -5.4, -3.4, -0.1, 'idle'); S('vera', -4.3, -3.8, -0.3, 'wave');
  pan(c, [-6.2, 2.4, 5.8], [-6.2, 2.2, 4.8], [-6.4, 1.2, -3.4]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
