// LONGO: "E se a humanidade tivesse que recomeçar no Pampa?" — palito, 1920x1080.
// Cenário novo: 'pampa' (engine/envs24.js): Vila Querência em volta da origem (casas PAM_HOUSES, porta pro centro), galpão em (0,−22) aberto pra +z,
// figueira em (0,10), curral em (26,−14) (porteira em +z, cerca de trás em z=−19 cai com broken), coxilha em −z (de onde a boiada desce),
// arroio em z=36 com ponte em x=0, lavoura em x 32..90. Também: street (Grande Bafo).
// Desenhados aqui: chapéu do Seu Tibúrcio, terneira Pitanga (calf()), ema (ema()).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { PAM_H, PAM_HOUSES, PAM_GALPAO, PAM_FIG, PAM_CURRAL } from '/engine/envs24.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  gabi: { style: 'palito', ...P0, shirt: 0x2a9a6a, trim: 0xffd21f, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  tiburcio: { style: 'palito', ...P0, shirt: 0xf0ead8, trim: 0xc0392b, shorts: 0x2a2a30, hair: 'old' },
  claudia: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a6ad6, shorts: 0x2a3a5a, scale: 0.96 },
  joca: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffd21f, shorts: 0x2a4a8a, cap: 0x2a4a8a, scale: 0.64 },
  jocav: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffd21f, shorts: 0x2a4a8a, cap: 0x2a4a8a, scale: 0.92 },
};
const H = PAM_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const RIDE = (x, z) => [x, H(x, z) + 0.78, z];
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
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

// ---------- cenário + extras ----------
let EX = null;
function extras(c) {
  if (EX) return EX; const T = c.THREE; const g = c.ENV.pampa.g; const L = (col) => new T.MeshLambertMaterial({ color: col });
  // terneira (frente +z)
  const calf = new T.Group(); g.add(calf); const cm = L(0xb5552a), cw = L(0xf0e6d8), cd = L(0x2a1a14);
  const b = new T.Mesh(new T.BoxGeometry(0.42, 0.42, 0.85), cm); b.position.y = 0.72; calf.add(b);
  const hd = new T.Mesh(new T.BoxGeometry(0.26, 0.3, 0.36), cw); hd.position.set(0, 0.92, 0.55); calf.add(hd);
  for (const s of [-1, 1]) { const ear = new T.Mesh(new T.BoxGeometry(0.14, 0.05, 0.08), cm); ear.position.set(s * 0.18, 1.0, 0.5); calf.add(ear); const ey = new T.Mesh(new T.SphereGeometry(0.03, 6, 5), cd); ey.position.set(s * 0.08, 0.98, 0.73); calf.add(ey); }
  const nose = new T.Mesh(new T.BoxGeometry(0.2, 0.12, 0.06), L(0xe8a0a0)); nose.position.set(0, 0.84, 0.74); calf.add(nose);
  const clegs = []; for (const [x, z] of [[-0.13, 0.3], [0.13, 0.3], [-0.13, -0.3], [0.13, -0.3]]) { const lg = new T.Group(); lg.position.set(x, 0.52, z); calf.add(lg); const m = new T.Mesh(new T.BoxGeometry(0.09, 0.52, 0.09), cw); m.position.y = -0.26; lg.add(m); clegs.push(lg); }
  const tail = new T.Mesh(new T.BoxGeometry(0.04, 0.4, 0.04), cm); tail.position.set(0, 0.68, -0.45); tail.rotation.x = 0.3; calf.add(tail);
  // ema (frente +z)
  const ema = new T.Group(); g.add(ema); const eg = L(0x8a8478);
  const eb = new T.Mesh(new T.SphereGeometry(0.45, 10, 8), eg); eb.scale.set(0.85, 0.75, 1.2); eb.position.y = 1.15; ema.add(eb);
  const nk = new T.Mesh(new T.CylinderGeometry(0.05, 0.08, 0.9, 6), eg); nk.position.set(0, 1.65, 0.38); nk.rotation.x = 0.25; ema.add(nk); const eh = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), eg); eh.position.set(0, 2.1, 0.5); ema.add(eh);
  const bk = new T.Mesh(new T.ConeGeometry(0.035, 0.14, 5), L(0x5a5040)); bk.rotation.x = PI / 2; bk.position.set(0, 2.08, 0.62); ema.add(bk);
  const elegs = []; for (const s of [-1, 1]) { const lg = new T.Group(); lg.position.set(s * 0.15, 0.95, 0); ema.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.04, 0.035, 0.95, 5), L(0x9a8a6a)); m.position.y = -0.47; lg.add(m); elegs.push(lg); }
  // chapéu do Seu Tibúrcio (aba larga) + lenço
  const hat = new T.Group(); const hm = L(0x2a2420); const brim = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.03, 24), hm); hat.add(brim); const crown = new T.Mesh(new T.CylinderGeometry(0.25, 0.28, 0.22, 20), hm); crown.position.y = 0.12; hat.add(crown);
  const band = new T.Mesh(new T.CylinderGeometry(0.285, 0.285, 0.05, 20), L(0x8a2a1a)); band.position.y = 0.04; hat.add(band); hat.position.set(0, 0.3, -0.02); hat.rotation.x = -0.08;
  EX = { calf, clegs, ema, elegs, hat }; return EX;
}
const PE = (c, p = {}) => {
  c.env('pampa', p); const E = extras(c); E.calf.visible = false; E.ema.visible = false;
  const ch = c.CH && c.CH.tiburcio; if (ch && ch.head && E.hat.parent !== ch.head) ch.head.add(E.hat);
  const hs = c.ENV.pampa.g.userData.horses; hs.forEach(h => h.scale.setScalar(1));
  return E;
};
const calf = (c, x, z, ry, o = {}) => { const E = extras(c); const C = E.calf; C.visible = true; C.position.set(x, H(x, z) + (o.y || 0), z); C.rotation.y = ry; C.scale.setScalar(o.s ?? 1); const w = o.walk ? Math.sin(c.t * (o.run ? 14 : 7)) : 0; E.clegs.forEach((l, k) => l.rotation.x = w * 0.6 * (k === 0 || k === 3 ? 1 : -1)); };
const ema = (c, x, z, ry, walk = 1) => { const E = extras(c); E.ema.visible = true; E.ema.position.set(x, H(x, z), z); E.ema.rotation.y = ry; const w = walk ? Math.sin(c.t * 9) : 0; E.elegs[0].rotation.x = w * 0.7; E.elegs[1].rotation.x = -w * 0.7; };
// figurantes
const crowdAt = (c, n, cx, cz, r, o = {}) => { const R = seeded(o.seed || 11); for (let i = 0; i < n; i++) { const a = R() * PI * 2, rr = (o.r0 ?? 0) + Math.sqrt(R()) * r; const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: o.ry ?? (o.face ? Math.atan2(o.face[0] - x, o.face[1] - z) : (R() - 0.5) * 3), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? (i % 4 === 0 ? 0.62 : 0.95) }); } };
const villagers = (c, n, o = {}) => { const R = seeded(o.seed || 3); for (let i = 0; i < n; i++) { const a = R() * PI * 2, r = 6 + R() * 10; const walk = i % 3 === 0; const ph = c.t * 0.25 + i; const x = Math.cos(a) * r + (walk ? Math.sin(ph) * 1.5 : 0), z = Math.sin(a) * r * 0.8 - 4;
  if (Math.hypot(x - PAM_FIG[0], z - PAM_FIG[1]) < 2.2) continue; c.mini((o.i0 || 0) + i, { p: G(x, z), ry: walk ? (Math.cos(ph) > 0 ? PI / 2 : -PI / 2) : (R() - 0.5) * 3, a: walk ? 'walk' : (o.a || 'idle'), e: o.e || 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const GAL = [PAM_GALPAO[0], 0, PAM_GALPAO[1]];
const CUR = PAM_CURRAL, FIG = PAM_FIG;
const STORM = { tod: 'storm', rain: 1, rainAt: [10, -20], lamp: 1, fire: 1 };
const GRAZE = { x: -6, z: -72, r: 28, n: 1, eat: 1, ry: 0.4 };
const rodaW = (u) => lerp(0.55, 0.0, u);

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tR = at(c, 'Um raio'), tM = at(c, 'mil bois'), tV = at(c, 'uma vila'); hide(c, []);
  const run = t > tR + 0.4; const u = prog(t, tR + 0.4, c.dur + 3);
  const E = PE(c, { ...STORM, herd: run ? { x: lerp(4, 10, u), z: lerp(-70, -40, u), r: 22, n: 1, run: true, ry: 0.15 } : { ...GRAZE, eat: 0.2 }, bolt: t > tR && t < tR + 0.35 ? [-10, -78] : null });
  c.sfx('wind', 0, 0.4); c.sfx('crash', tR, 0.7);
  cuts(c, [
    [0, (a, b) => { pan(c, [30, 14, -20], [26, 12, -24], [-6, 2, -66], [-6, 2, -66], 44, a, b); title(c, '🌩️ MEIA-NOITE', 0.4, { bg: '#2a3a5a' }); flash(c, tR); }],
    [tM - 0.2, (a, b) => { pan(c, [12, 2.2, -18], [12, 2.0, -22], [8, 1.5, -50], null, 40, a, b); stampAt(c, tM + 0.1, '🐂 MIL BOIS', { top: 120, size: 100, color: '#ff6a4a' }); c.shake(0.02); c.sfx('crash', tM, 0.4); }],
    [tV - 0.1, (a, b) => { pan(c, [-14, 5, 14], [-12, 4.6, 12], [8, 1, -20], null, 44, a, b); cardAt(c, tV + 0.2, '🏡 A VILA DORMINDO', { b: '#ffd21f', y: 110 }); c.shake(0.01); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tN = at(c, 'não dá pra parar'); hide(c, ['tiburcio']);
  const hx = -12, hz = -34; PE(c, { ...STORM, horses: [[hx, hz, PI - 0.3, 0]], herd: { x: 8, z: -60, r: 22, n: 1, run: true, ry: 0.15 } });
  c.track('tiburcio', [{ t: 0, p: RIDE(hx, hz), ry: PI - 0.3, a: 'ride', e2: 'worried' }]);
  if (t < tN - 0.1) { c.frame('tiburcio', { yaw: 0.4, d: 4.2, h: 2.3, f: 42, to: { d: 3.6 } }); title(c, '🤠 SEU TIBÚRCIO', 0.4, { bg: '#8a3a1a' }); }
  else { pan(c, [-16, 3.6, -26], [-15, 3.4, -28], [6, 1.6, -58], null, 44, tN - 0.1, c.dur); cardAt(c, tN + 0.2, '❌ NÃO DÁ PRA PARAR DE FRENTE', { b: '#ff5a5a', y: 110 }); }
  c.sfx('wind', 0, 0.4); vig(c, '0,0,20', 0.7);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar cinco anos'); hide(c, []); c.sfx('whoosh', tV, 0.7);
  PE(c, { ...STORM });
  if (t < tV - 0.4) pan(c, [20, 10, 10], [18, 14, 8], [0, 6, -40], [0, 16, -40]);
  else { PE(c, { tod: 'day' }); pan(c, [60, 30, 60], [40, 40, 40], [0, 0, 0], null, 46, tV - 0.4, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 5 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tN = at(c, 'No Norte'), tC = at(c, 'As cidades'); hide(c, ['gabi']); c.sfx('wind', 0, 0.3);
  c.env('street', { tod: 'day', cars: false });
  c.track('gabi', [{ t: 0, p: [11, 0.12, 2], ry: 0.4, a: 'tired', e2: 'tired' }]);
  for (let i = 0; i < 6; i++) c.mini(i, { p: [10 + (i % 3) * 1.6, 0.12, -1 - i * 1.8], ry: (i % 2 ? 1 : -1) * 0.6, a: i % 2 ? 'wipe' : 'tired', e: 'tired', s: i % 3 ? 0.95 : 0.62 });
  if (t < tN) { pan(c, [4, 8, 16], [2, 7, 12], [8, 3, -4], [9, 3, -6]); title(c, '🥵 O GRANDE BAFO', 0.4, { bg: '#d2601a' }); }
  else if (t < tC) { c.frame('gabi', { yaw: 0.3, d: 3.0, h: 1.5, f: 44, t0: tN, to: { d: 2.5 } }); cardAt(c, tN + 0.5, '🌡️ AO AR LIVRE = PERIGO', { b: '#ff7a3a', y: 110 }); }
  else { hide(c, []); for (let i = 0; i < 6; i++) c.mini(i, { p: [0, -50, 0] }); pan(c, [0, 14, 30], [0, 18, 36], [6, 4, -20]); stampAt(c, tC + 0.2, '🏚️ CIDADES VAZIAS', { top: 150, size: 90, color: '#ff8a4a' }); }
  tint(c, 'rgba(255,120,30,.16)'); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tA = at(c, 'Até onde'); hide(c, []); c.sfx('riser', tA, 0.3);
  if (t < tA - 0.1) { c.env('street', { tod: 'dusk', cars: false }); for (let i = 0; i < 14; i++) { const z = 10 - ((t * 1.3 + i * 3) % 40); c.mini(i, { p: [-4 + (i % 5) * 2, 0, z], ry: PI, a: 'walk', e: 'tired', s: i % 4 ? 0.95 : 0.62 }); }
    pan(c, [0, 4, 16], [0, 4, 12], [0, 1.5, -10]); cardAt(c, 0.3, '🧭 RUMO AO SUL ⬇️', { b: '#ffd21f', y: 110 }); tint(c, 'rgba(255,120,30,.12)'); }
  else { PE(c, { tod: 'day', herd: GRAZE }); pan(c, [140, 70, 150], [100, 56, 110], [0, 0, -20], [-10, 0, -30], 46, tA - 0.1, c.dur); title(c, '🌾 CAMPO ABERTO', tA + 0.4, { bg: '#2a9d4f' }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tQ = at(c, 'quíchua'), tU = at(c, 'único bioma'), tR = at(c, 'Rio Grande do Sul'); hide(c, []);
  PE(c, { tod: 'day', herd: GRAZE, birds: { x: 14, z: 20, n: 4 } });
  cuts(c, [
    [0, (a, b) => { pan(c, [-40, 3, 60], [-20, 3, 60], [-10, 1, -40], [10, 1, -40], 40, a, b); title(c, '🌾 O PAMPA', 0.3, { bg: '#2a9d4f' }); if (t > tQ) cardAt(c, tQ, 'PAMPA = <span style="color:#ffd21f">PLANÍCIE</span> (quíchua)', { y: 200, b: '#ffd21f' }); }],
    [tU - 0.2, (a, b) => { pan(c, [80, 50, 80], [70, 60, 70], [0, 0, -20], null, 46, a, b); cardAt(c, tU, '📍 UM BIOMA, UM ESTADO SÓ', { y: 110, b: '#7ad88a' }); if (t > tR) bigAt(c, tR + 0.2, '2,3% DO BRASIL', { y: 520 }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tU = at(c, 'Uruguai'), tN = at(c, '750 mil'); hide(c, []);
  PE(c, { tod: 'day', herd: { ...GRAZE, x: 40, z: -90 } });
  pan(c, [0, 30, 60], [0, 46, 90], [0, 0, -120], [0, 0, -160], 46);
  if (t > tU) cardAt(c, tU, '🇧🇷 → 🇺🇾 → 🇦🇷', { y: 110, b: '#7ab8ff', size: 70 });
  bigAt(c, tN + 0.1, '750 MIL km²', { y: 560, size: 150 });
};
SHOTS.b08 = (c) => {
  const t = c.t; const tI = at(c, 'isso aqui'); hide(c, ['gabi']);
  PE(c, { tod: 'day' });
  c.track('gabi', [{ t: 0, p: G(18, 20), ry: -0.6, a: 'walk', e2: 'happy' }, { t: 1.6, p: G(16.5, 21.5), ry: -0.6, a: 'crouch', e2: 'happy' }, { t: tI, p: G(16.5, 21.5), ry: -0.3, a: 'crouch', e2: 'smirk' }]);
  if (t < tI - 0.1) { c.frame('gabi', { yaw: 0.3, d: 4.6, h: 1.4, f: 44, to: { d: 3.4 } }); title(c, '🔬 GABI', 0.4, { bg: '#2a9a6a' }); }
  else { c.frame('gabi', { yaw: -0.2, d: 2.6, h: 1.0, f: 42 }); cardAt(c, tI + 0.2, '🌾 NÃO É SÓ CAPIM', { y: 110 }); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tT = at(c, 'três mil'), tQ = at(c, 'Quaraí'), tE = at(c, 'a ema'); hide(c, ['gabi']);
  PE(c, { tod: 'day' });
  if (t < tQ - 0.2) { pan(c, [14, 0.7, 26], [15.6, 0.6, 25], [18, 0.2, 18], [18, 0.3, 19], 40); if (t > tT) bigAt(c, tT, '🌱 3.000 ESPÉCIES', { y: 200 }); }
  else if (t < tE - 0.2) { pan(c, [16.5, 3.4, 23.5], [16.5, 2.8, 23.2], [16.5, 0, 21], null, 44, tQ - 0.2, tE);
    c.track('gabi', [{ t: 0, p: G(19.5, 21.5), ry: -1.2, a: 'crouch', e2: 'surprised' }]);
    if (t > tQ) { const k = pop(t, tQ, 0.3) || 1; c.ui(`<div class="abs" style="left:960px;top:640px;width:300px;height:300px;transform:translate(-50%,-50%) scale(${k});border:8px dashed #ffd21f;border-radius:10px"></div>`); bigAt(c, tQ + 0.3, '56 TIPOS DE GRAMA', { y: 180, size: 100 }); cardAt(c, tQ + 0.6, '1 m²', { y: 830, b: '#ffd21f' }); } }
  else { const u = prog(t, tE - 0.2, c.dur); const ex = lerp(-26, -10, u), ez = lerp(24, 28, u); ema(c, ex, ez, PI / 2 - 0.25); c.camSet([ex + 2, 2.4, ez + 10], [ex, 1.3, ez], 42); cardAt(c, tE + 0.2, '🦤 EMA: A MAIOR AVE DAS AMÉRICAS', { y: 110 }); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const tL = at(c, 'Lê o céu'), tG = at(c, 'o gado sente'); hide(c, ['tiburcio']);
  const hx = -10, hz = -38; PE(c, { tod: 'day', horses: [[hx, hz, PI + 0.5, 0]], herd: GRAZE });
  c.track('tiburcio', [{ t: 0, p: RIDE(hx, hz), ry: PI + 0.5, a: 'ride', e2: 'happy' }, { t: tL, p: RIDE(hx, hz), ry: PI + 0.5, a: 'lookup', e2: 'neutral' }]);
  if (t < tG - 0.1) { c.frame('tiburcio', { yaw: 0.3, d: 4.4, h: 2.2, f: 42, to: { d: 3.6 } }); title(c, '🤠 SEU TIBÚRCIO', 0.4, { bg: '#8a3a1a' }); }
  else { pan(c, [hx + 6, 3.2, hz + 6], [hx + 5, 3.0, hz + 5], [-4, 1.2, -62], null, 40, tG - 0.1, c.dur); cardAt(c, tG + 0.2, '☁️ O GADO SENTE O TEMPORAL', { y: 110, b: '#9ab0c8' }); }
};
SHOTS.b11 = (c) => {
  const t = c.t; const tJ = at(c, 'E o Joca'), tP = at(c, 'a Pitanga'); hide(c, ['claudia', 'joca']);
  PE(c, { tod: 'day', fire: 0.6 });
  if (t < tJ - 0.1) { c.track('claudia', [{ t: 0, p: [GAL[0] - 1.6, 0, GAL[2] + 0.6], ry: 0.4, a: 'idle', hold: 'bandage', e2: 'happy' }]); crowdAt(c, 4, GAL[0] + 2, GAL[2] + 1.5, 1.4, { face: [GAL[0] - 1.6, GAL[2] + 0.6], a: 'idle', seed: 4 });
    pan(c, [GAL[0] - 0.5, 2.0, GAL[2] + 6.5], [GAL[0] - 0.8, 1.9, GAL[2] + 5.8], [GAL[0] - 1.0, 1.2, GAL[2] + 0.5], null, 42); title(c, '🩺 DOUTORA CLÁUDIA', 0.4, { bg: '#2a6ad6' }); }
  else { calf(c, CUR[0] - 1.2, CUR[1] + 7.5, -PI / 2 + 0.3); c.track('joca', [{ t: 0, p: G(CUR[0] - 2.3, CUR[1] + 7.2), ry: PI / 2 - 0.2, a: 'idle', e2: 'happy' }, { t: tP, p: G(CUR[0] - 2.3, CUR[1] + 7.2), ry: PI / 2 - 0.2, a: 'hug', e2: 'happy' }]);
    pan(c, [CUR[0] - 1.6, 1.5, CUR[1] + 11], [CUR[0] - 1.7, 1.3, CUR[1] + 10.2], [CUR[0] - 1.7, 0.8, CUR[1] + 7.4], null, 40, tJ - 0.1, c.dur); if (t > tP) title(c, '🐮 A PITANGA', tP, { bg: '#c0602a' }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tC = at(c, 'Casa branca'), tE = at(c, 'Era ali'); hide(c, ['gabi', 'tiburcio', 'claudia', 'joca']);
  PE(c, { tod: 'dusk', fire: 1, lamp: 1 });
  cuts(c, [
    [0, (a, b) => { villagers(c, 16); pan(c, [-30, 22, 40], [-22, 18, 34], [0, 3, -4], null, 46, a, b); title(c, '🏡 VILA QUERÊNCIA', 0.5, { bg: '#2a9d4f' }); }],
    [tC - 0.1, (a, b) => { villagers(c, 16); pan(c, [6, 2.4, 6], [4, 2.4, 5], [-13, 1.8, -3], null, 44, a, b); }],
    [tE - 0.4, (a, b) => { const g = GAL; const S = (n, x, z) => c.track(n, [{ t: 0, p: [g[0] + x, 0.02, g[2] + z], ry: Math.atan2(-x, -z), a: 'floor', e2: 'happy' }]);
      S('gabi', -1.6, 0.6); S('tiburcio', 1.5, -0.6); S('claudia', -1.2, -1.4); S('joca', 1.2, 1.2); crowdAt(c, 7, g[0], g[2], 0.6, { r0: 2.2, face: [g[0], g[2]], a: 'floor', e: 'happy', seed: 9 });
      pan(c, [g[0] + 0.6, 2.2, g[2] + 6.5], [g[0] + 0.4, 2.0, g[2] + 5.4], [g[0], 0.6, g[2]], null, 42, a, b); cardAt(c, tE + 0.2, '🔥 FOGO DE CHÃO', { y: 110, b: '#ff9a3a' }); c.sfx('crackle', tE, 0.4); }],
  ]);
};

// ================= VANTAGENS =================
SHOTS.b13 = (c) => {
  const t = c.t; const tJ = at(c, 'jesuítas'); hide(c, ['tiburcio']);
  const u = t / c.dur; const hx = lerp(-16, -8, u), hz = -46; PE(c, { tod: 'day', herd: { ...GRAZE, walk: false }, horses: [[hx, hz, PI / 2, 1]] });
  c.track('tiburcio', [{ t: 0, p: RIDE(-16, hz), ry: PI / 2, a: 'ride', e2: 'happy' }, { t: c.dur, p: RIDE(-8, hz), ry: PI / 2, a: 'ride', e2: 'happy' }]);
  if (t < tJ - 0.2) { pan(c, [-30, 12, -20], [-26, 11, -24], [-6, 1, -60], null, 44); cardAt(c, 0.4, '🌾 PASTO PRONTO', { y: 110 }); }
  else { c.frame('tiburcio', { yaw: 1.2, d: 6.5, h: 2.4, f: 42, t0: tJ - 0.2 }); bigAt(c, tJ, '⛪ 1634', { y: 200 }); cardAt(c, tJ + 0.5, 'O GADO CHEGA COM OS JESUÍTAS', { y: 820, b: '#ffd21f' }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tC = at(c, 'virou o chimarrão'), tV = at(c, 'dá pra ver a chuva'), tB = at(c, 'butiazeiros'); hide(c, ['gabi', 'tiburcio', 'claudia', 'joca']);
  cuts(c, [
    [0, (a, b) => { PE(c, { tod: 'dusk', lamp: 1 }); const S = (n, x, z, h) => c.track(n, [{ t: 0, p: G(x, z, 0.02), ry: Math.atan2(4 - x, 2 - z), a: 'floor', e2: 'happy', hold: h }]);
      S('tiburcio', 4, 0.4, 'cup'); S('gabi', 2.5, 2.6); S('claudia', 5.6, 2.8, 'cup'); S('joca', 4.2, 3.8);
      pan(c, [9, 2.4, 6], [8.5, 2.2, 5.4], [4, 0.6, 2], null, 42, a, b); if (t > tC) cardAt(c, tC, '🧉 CHIMARRÃO (ERVA-MATE DOS GUARANIS)', { y: 110, b: '#7ad88a', size: 46 }); }],
    [tV - 0.1, (a, b) => { PE(c, { tod: 'gray', rain: 1, rainAt: [-30, -60] }); pan(c, [40, 8, 30], [40, 8, 28], [-30, 8, -60], null, 40, a, b); cardAt(c, tV + 0.2, '🌧️ A CHUVA VEM DE LONGE', { y: 110, b: '#9ab0c8' }); }],
    [tB - 0.2, (a, b) => { PE(c, { tod: 'day' }); c.track('joca', [{ t: 0, p: G(-31.6, 12.6), ry: -0.9, a: 'eat', e2: 'happy', hold: 'ball' }]);
      pan(c, [-34.5, 2.2, 17], [-34.2, 2.6, 16.4], [-31.6, 1.6, 13], [-31.6, 2.2, 13.6], 42, a, b); cardAt(c, tB + 0.3, '🌴 BUTIÁ', { y: 110, b: '#f0a020' }); }],
  ]);
};
SHOTS.b15 = (c) => {
  const t = c.t; const tN = at(c, 'faz o ninho'), tG = at(c, 'grita quando'), tJ = at(c, 'O Joca achava'); hide(c, ['joca']);
  const fly = prog(t, tG - 0.2, tG + 0.6) * (1 - prog(t, c.dur - 1.0, c.dur)); PE(c, { tod: 'day', birds: { x: 10, z: 22, n: 6, fly } });
  c.track('joca', [{ t: 0, p: G(18, 26), ry: -2.2, a: 'walk', e2: 'happy' }, { t: tG - 0.3, p: G(14, 24), ry: -2.2, a: 'walk', e2: 'happy' }, { t: tG, p: G(14, 24), ry: -2.2, a: 'panic', e2: 'scared' }, { t: tJ, p: G(14, 24), ry: -1.0, a: 'shrug', e2: 'deadpan' }]);
  if (t < tG - 0.1) { pan(c, [7, 0.8, 26], [7.4, 0.8, 25.6], [10, 0.4, 22], null, 40); title(c, '🐦 QUERO-QUERO', 0.3, { bg: '#5a6a7a' }); if (t > tN) cardAt(c, tN, '🥚 NINHO NO CHÃO', { y: 900, b: '#ffd21f' }); }
  else if (t < tJ - 0.1) { pan(c, [6, 2, 32], [6, 2.4, 31], [12, 3, 22], null, 46, tG - 0.1, tJ); stampAt(c, tG + 0.2, 'QUÉRO-QUÉRO! 📢', { top: 120, size: 90, color: '#ffd21f' }); c.sfx('alarm', tG, 0.15); }
  else { c.frame('joca', { yaw: 0.2, d: 2.6, h: 1.0, f: 42, t0: tJ - 0.1 }); cardAt(c, tJ + 0.3, '🙄 CHATO DEMAIS', { y: 110, b: '#ffffff' }); }
};

// ================= O PREÇO =================
SHOTS.b16 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tG = at(c, 'a geada'), tN = at(c, 'Quem veio'), tS = at(c, 'O chimarrão virou'); hide(c, ['gabi', 'tiburcio']); c.sfx('dramatic', tP, 0.5); c.sfx('wind', 0, 0.5);
  PE(c, { tod: 'dawn', frost: 1, wind: 0.9, lamp: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [30, 6, 30], [24, 5, 26], [0, 2, -10], null, 44, a, b); if (t > tP) stampAt(c, tP, '⚠️ TEM UM PORÉM', { top: 120, size: 100, color: '#ffd21f' }); }],
    [tG - 0.3, (a, b) => { pan(c, [18, 0.6, 22], [17, 0.6, 21], [10, 0.2, 14], null, 40, a, b); cardAt(c, tG, '🌬️ MINUANO · ❄️ GEADA', { y: 110, b: '#aee0ff' }); }],
    [tN - 0.1, (a, b) => { c.track('gabi', [{ t: 0, p: G(4, 2), ry: 0.3, a: 'tired', e2: 'scared' }]); c.track('tiburcio', [{ t: 0, p: G(5.6, 2.4), ry: -0.7, a: 'idle', hold: 'cup', e2: 'smirk' }]);
      c.frame([4.8, H(4.8, 2.2), 2.2], { yaw: 0.1, d: 4.6, h: 1.4, f: 42, t0: a, t1: b, to: { d: 3.8 } }); if (t > tS) cardAt(c, tS, '🧉 QUESTÃO DE SOBREVIVÊNCIA', { y: 110, b: '#7ad88a' }); }],
  ]);
  tint(c, 'rgba(160,210,255,.12)');
};
SHOTS.b17 = (c) => {
  const t = c.t; const tP = at(c, 'perdeu cerca'), tS = at(c, 'lavoura de soja'); hide(c, []);
  const k = prog(t, 0.2, tP); PE(c, { tod: 'day', plow: k, crop: prog(t, tS, tS + 1.5) });
  pan(c, [120, 60, 60], [110, 66, 40], [60, 0, -15], null, 46);
  title(c, '📉 1985 → 2022', 0.3, { bg: '#4a5a6a' }); bigAt(c, tP + 0.2, '-30%', { y: 360, color: '#ff5a4a', glow: 'rgba(255,60,40,.6)', size: 170 });
  if (t > tS) cardAt(c, tS, '🌱 SOJA · 🌲 PINUS · EUCALIPTO', { y: 560, b: '#ff8a5a' });
};
SHOTS.b18 = (c) => {
  const t = c.t; const tC = at(c, 'campo arado'), tE = at(c, 'Então eles'); hide(c, ['tiburcio', 'gabi']);
  if (t < tE - 0.1) { PE(c, { tod: 'day', fire: 0.5 }); const g = GAL; crowdAt(c, 9, g[0] - 1, g[2] + 3.2, 1.8, { face: [g[0] + 1.5, g[2] + 0.6], a: (i) => i % 3 ? 'point' : 'shout', e: 'angry', seed: 6 });
    c.track('tiburcio', [{ t: 0, p: [g[0] + 1.5, 0, g[2] + 0.6], ry: -2.6, a: 'idle', e2: 'deadpan' }, { t: tC, p: [g[0] + 1.5, 0, g[2] + 0.6], ry: -2.6, a: 'talk', e2: 'angry' }]); c.track('gabi', [{ t: 0, p: [g[0] + 2.6, 0, g[2] + 1.2], ry: -2.2, a: 'think', e2: 'worried' }]);
    if (t < tC - 0.1) pan(c, [g[0] + 5, 2.4, g[2] + 7], [g[0] + 4.5, 2.2, g[2] + 6.2], [g[0], 1.2, g[2] + 1.5], null, 44); else { c.frame('tiburcio', { yaw: 0.3, d: 3.0, h: 1.5, f: 42, t0: tC - 0.1 }); title(c, '“CAMPO ARADO NÃO VOLTA”', tC + 0.2, { bg: '#8a3a1a', size: 64 }); } }
  else { PE(c, { tod: 'day', plow: 0.35, crop: 1, herd: { x: 10, z: -60, r: 15, n: 0.8, eat: 1 } }); pan(c, [90, 50, 40], [80, 54, 30], [30, 0, -25], null, 46, tE - 0.1, c.dur); cardAt(c, tE + 0.3, '🌱 UMA PARTE PRA LAVOURA · 🐂 O RESTO PRO GADO', { y: 110, b: '#7ad88a', size: 46 }); }
};

// ================= O ESTOURO =================
SHOTS.b19 = (c) => {
  const t = c.t; const tM = at(c, 'mil cabeças'), tB = at(c, 'boi demais'), tE = at(c, 'a boiada estoura'); hide(c, ['tiburcio']);
  if (t < tB - 0.1) { PE(c, { tod: 'day', herd: { ...GRAZE }, plow: 0.35, crop: 1 }); pan(c, [-50, 30, 0], [-40, 34, -10], [-4, 0, -62], null, 46); bigAt(c, tM, '🐂 1.000 CABEÇAS', { y: 200 }); }
  else { PE(c, { tod: 'gray', herd: { ...GRAZE } }); const hx = -14, hz = -36;
    c.track('tiburcio', [{ t: 0, p: G(hx, hz), ry: PI + 0.4, a: 'point', e2: 'worried' }]); c.frame('tiburcio', { yaw: 0.7, d: 4.0, h: 1.5, f: 42, t0: tB - 0.1, to: { d: 3.4 } });
    cardAt(c, tB + 0.2, '⚡ RAIO + 🐂 BOI DEMAIS', { y: 110, b: '#ffd21f' }); if (t > tE) stampAt(c, tE, 'ESTOURO!', { top: 260, size: 110, color: '#ff5a4a' }); }
};
SHOTS.b20 = (c) => {
  const t = c.t; const tN = at(c, 'não quis dormir'), tM = at(c, 'À meia-noite'), tR = at(c, 'o primeiro raio'), tD = at(c, 'mil bois dispararam'); hide(c, ['tiburcio']);
  const run = t > tR + 0.3; const u = prog(t, tR + 0.3, c.dur + 2);
  const hx = -12, hz = -36;
  const P = t < tM ? { tod: 'dusk', herd: { ...GRAZE, eat: 0.3 } } : { ...STORM, herd: run ? { x: lerp(-2, 6, u), z: lerp(-70, -46, u), r: 22, n: 1, run: true, ry: 0.2 } : { ...GRAZE, eat: 0 }, bolt: t > tR && t < tR + 0.35 ? [-14, -80] : null };
  PE(c, { ...P, horses: [[hx, hz, PI + 0.3, 0]] }); c.track('tiburcio', [{ t: 0, p: RIDE(hx, hz), ry: PI + 0.3, a: 'ride', e2: 'worried' }, { t: tR + 0.2, p: RIDE(hx, hz), ry: PI + 0.3, a: 'ride', e2: 'scared' }]);
  c.sfx('wind', tM, 0.4); c.sfx('crash', tR, 0.8);
  cuts(c, [
    [0, (a, b) => { pan(c, [-60, 30, 20], [-50, 26, 10], [-6, 4, -80], null, 44, a, b); cardAt(c, 0.4, '☁️ NUVENS SE EMPILHANDO', { y: 110, b: '#9ab0c8' }); }],
    [tN - 0.1, (a, b) => { c.frame('tiburcio', { yaw: -0.5, d: 4.2, h: 2.2, f: 42, t0: a, t1: b, to: { d: 3.6 } }); }],
    [tM - 0.1, (a, b) => { pan(c, [hx + 3, 3.6, hz + 6], [hx + 3, 3.4, hz + 5], [0, 4, -76], null, 44, a, b); flash(c, tR); if (t > tM) title(c, '🕛 MEIA-NOITE', tM, { bg: '#2a3a5a' }); }],
    [tD - 0.1, (a, b) => { pan(c, [24, 3.2, -22], [24, 3.4, -24], [4, 1.2, -52], null, 40, a, b); stampAt(c, tD + 0.2, '💥 ESTOURO!', { top: 120, size: 110, color: '#ff5a4a' }); c.shake(0.025); }],
  ]);
  vig(c, '0,0,20', 0.7);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tG = at(c, 'gritando no escuro'), tF = at(c, 'As famílias'); hide(c, []);
  PE(c, { ...STORM, birds: { x: 2, z: -6, n: 12, fly: 1 } }); c.sfx('alarm', 0.2, 0.15);
  if (t < tF - 0.1) { pan(c, [6, 1.8, 8], [5, 2.2, 7], [2, 4, -6], null, 46); stampAt(c, tG, 'QUÉRO-QUÉRO! 📢', { top: 120, size: 90, color: '#ffd21f' }); }
  else { for (let i = 0; i < 16; i++) { const u = ((i / 16) + (t - tF) * 0.25) % 1; const sx = (i % 2 ? -1 : 1) * (4 + (i % 5) * 2); const x = lerp(sx, GAL[0] + (i % 5 - 2) * 0.8, u), z = lerp(4 + (i % 3) * 2, GAL[2] + 3, u); c.mini(i, { p: G(x, z), ry: Math.atan2(GAL[0] - x, GAL[2] - z), a: 'run', e: 'scared', s: i % 4 === 0 ? 0.62 : 0.95 }); }
    pan(c, [10, 4, 8], [9, 4, 6], [0, 1, -16], null, 46, tF - 0.1, c.dur); cardAt(c, tF + 0.2, '🏃 TODO MUNDO PRO GALPÃO', { y: 110, b: '#ffd21f' }); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tC = at(c, 'Ele tinha ido'), tM = at(c, 'morria de medo'), tK = at(c, 'E o curral'); hide(c, ['joca', 'gabi']);
  PE(c, { ...STORM, herd: { x: 14, z: -56, r: 20, n: 1, run: true, ry: 0.4 } });
  const JP = G(CUR[0] - 0.6, CUR[1] - 1.6); calf(c, CUR[0] + 0.3, CUR[1] - 1.4, -PI / 2 - 0.2);
  c.track('joca', [{ t: 0, p: JP, ry: PI / 2, a: 'hug', e2: 'scared' }]);
  if (t < tC - 0.1) { c.track('gabi', [{ t: 0, p: G(-3, 6), ry: 0.6, a: 'lookaround', e2: 'scared', hold: 'light' }]); c.frame('gabi', { yaw: 0.2, d: 3.0, h: 1.5, f: 42 }); cardAt(c, 0.3, '🛏️ CAMA VAZIA', { y: 110, b: '#ff5a5a' }); }
  else if (t < tK - 0.1) { pan(c, [CUR[0] - 0.4, 1.4, CUR[1] + 2.6], [CUR[0] - 0.3, 1.3, CUR[1] + 2.2], [CUR[0], 0.8, CUR[1] - 1.5], null, 40, tC - 0.1, tK); stampAt(c, tC + 0.2, '🐮 NO CURRAL', { top: 120, size: 90, color: '#ffd21f' }); }
  else { pan(c, [CUR[0] + 14, 8, CUR[1] + 14], [CUR[0] + 12, 7, CUR[1] + 12], [CUR[0] - 4, 0, CUR[1] - 20], null, 44, tK - 0.1, c.dur); cardAt(c, tK + 0.3, '⚠️ NO CAMINHO DA BOIADA', { y: 110, b: '#ff5a5a' }); c.sfx('heartbeat', tK, 0.5); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tT = at(c, 'O Tordilho'), tL = at(c, 'Foi pro lado'); hide(c, ['tiburcio']);
  const u = prog(t, 0.6, c.dur); const hx = lerp(-8, -3, u), hz = lerp(-30, -54, u); const ry = Math.atan2(5, -24);
  PE(c, { ...STORM, horses: [[hx, hz, ry, t > 0.6 ? 2 : 0]], herd: { x: lerp(14, 16, u), z: lerp(-74, -56, u), r: 13, n: 1, run: true, ry: 0.1 } });
  c.track('tiburcio', [{ t: 0, p: RIDE(-8, -30), ry, a: 'ride', e2: 'angry' }, { t: 0.6, p: RIDE(-8, -30), ry, a: 'ride', e2: 'angry' }, { t: c.dur, p: RIDE(-3, -54), ry, a: 'ride', e2: 'angry' }]);
  if (t < tT - 0.1) { c.frame('tiburcio', { yaw: 0.5, d: 4.4, h: 2.2, f: 44 }); title(c, '🐎 A CAVALO', 0.3, { bg: '#8a3a1a' }); }
  else if (t < tL - 0.1) c.frame('tiburcio', { yaw: PI / 2 + 0.3, d: 6, h: 2.2, f: 42, t0: tT - 0.1 });
  else { c.frame('tiburcio', { yaw: -PI / 2 - 0.4, d: 9, h: 3.4, f: 44, t0: tL - 0.1 }); cardAt(c, tL + 0.2, '➡️ PRO LADO, NÃO PRA FRENTE', { y: 110, b: '#ffd21f' }); }
  c.sfx('crash', 0.2, 0.3); vig(c, '0,0,20', 0.6);
};

// ================= A RODA =================
const MILL = { x: 10, z: -56 };
const rider = (c, ang, R, w, i = 0) => { const a = ang; const x = MILL.x + Math.cos(a) * R, z = MILL.z + Math.sin(a) * R; const ry = Math.atan2(-Math.sin(a), Math.cos(a)); return { x, z, ry }; };
SHOTS.b24 = (c) => {
  const t = c.t; const tP = at(c, 'bois da ponta'), tV = at(c, 'vira de novo'), tR = at(c, 'correr em roda'); hide(c, ['tiburcio']);
  const millK = prog(t, tP, tR); const R = lerp(22, 15, millK); const w = 0.5;
  const herd = t < tP ? { x: 14, z: -60, r: 16, n: 1, run: true, ry: 0.3 } : { mill: { x: MILL.x, z: MILL.z, R, w }, n: 1 };
  const a = PI + 0.4 + t * w; const rr = 31; const q = rider(c, a, rr, w);
  PE(c, { ...STORM, herd, horses: [[q.x, q.z, q.ry, 2]] });
  c.track('tiburcio', [{ t: 0, p: RIDE(q.x, q.z), ry: q.ry, a: 'ride', e2: 'angry', over: { rsx: 2.6, rel: 0.3 } }]);
  if (t < tV - 0.1) { c.camSet([q.x + Math.cos(a) * 8 + Math.sin(q.ry) * 2, H(q.x, q.z) + 4.2, q.z + Math.sin(a) * 8 + Math.cos(q.ry) * 2], [q.x - Math.cos(a) * 4, H(q.x, q.z) + 1.4, q.z - Math.sin(a) * 4], 46); cardAt(c, tP + 0.2, '🐂 VIRAR OS BOIS DA PONTA', { y: 110, b: '#ffd21f' }); }
  else { pan(c, [MILL.x + 36, 40, MILL.z + 36], [MILL.x + 30, 44, MILL.z + 30], [MILL.x, 0, MILL.z], null, 46, tV - 0.1, c.dur); if (t > tR) title(c, '🔄 A RODA', tR, { bg: '#c0602a' }); }
  vig(c, '0,0,20', 0.6);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tF = at(c, 'pra trás da figueira'), tC = at(c, 'A cerca'); hide(c, ['gabi', 'joca']);
  PE(c, { ...STORM, herd: { mill: { x: MILL.x, z: MILL.z, R: 14, w: 0.5 }, n: 1 }, broken: prog(t, tC, tC + 0.6) });
  if (t < tF - 0.4) { const g = G(CUR[0] - 0.6, CUR[1] - 1.6); c.track('joca', [{ t: 0, p: g, ry: PI / 2, a: 'hug', e2: 'scared' }]); calf(c, CUR[0] + 0.3, CUR[1] - 1.4, -PI / 2 - 0.2);
    c.track('gabi', [{ t: 0, p: G(CUR[0] - 4, CUR[1] + 3), ry: PI - 0.7, a: 'run', e2: 'scared' }, { t: 1.2, p: G(CUR[0] - 1.6, CUR[1] - 0.6), ry: PI - 0.7, a: 'idle', e2: 'worried' }]);
    pan(c, [CUR[0] - 5, 1.8, CUR[1] + 4], [CUR[0] - 4.6, 1.7, CUR[1] + 3.6], [CUR[0] - 1, 0.9, CUR[1] - 1], null, 40); }
  else if (t < tC - 0.1) { const u = prog(t, tF - 0.4, tC); const W = [[CUR[0] - 4, CUR[1] + 4], [21, 17], [3, 15]]; const f = u * 2, k = Math.min(1, Math.floor(f)), w = f - k; const A = W[k], B = W[k + 1];
    const x = lerp(A[0], B[0], Math.min(1, w)), z = lerp(A[1], B[1], Math.min(1, w)); const ry = Math.atan2(B[0] - A[0], B[1] - A[1]);
    c.track('gabi', [{ t: 0, p: G(x, z), ry, a: 'run', e2: 'scared' }]); c.track('joca', [{ t: 0, p: G(x + 0.9 * Math.cos(ry), z - 0.9 * Math.sin(ry)), ry, a: 'run', e2: 'scared' }]); calf(c, x - 1.4 * Math.sin(ry), z - 1.4 * Math.cos(ry), ry, { walk: 1, run: 1 });
    c.camSet([x + 7 * Math.cos(ry) - 3 * Math.sin(ry), H(x, z) + 3.2, z - 7 * Math.sin(ry) - 3 * Math.cos(ry)], [x, H(x, z) + 1.0, z], 44); cardAt(c, tF, '🌳 PRA FIGUEIRA!', { y: 110, b: '#7ad88a' }); }
  else { pan(c, [CUR[0] - 8, 3, CUR[1] + 8], [CUR[0] - 8, 3.2, CUR[1] + 7], [CUR[0], 0.6, CUR[1] - 5], null, 44, tC - 0.1, c.dur); stampAt(c, tC + 0.3, '💥 A CERCA FOI PRO CHÃO', { top: 120, size: 84, color: '#ff6a4a' }); c.sfx('crash', tC, 0.6); }
  vig(c, '0,0,20', 0.6);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tP = at(c, 'foram parando'), tS = at(c, 'cantar baixinho'); hide(c, ['tiburcio']);
  const k = prog(t, 0, tP + 1.5); const R = lerp(14, 9, k), w = lerp(0.5, 0.0, ease.io(k));
  const stopped = t > tP + 1.5; const herd = stopped ? { x: MILL.x, z: MILL.z, r: 9, n: 1, eat: 0.2 } : { mill: { x: MILL.x, z: MILL.z, R, w }, n: 1 };
  const hx = MILL.x - 12, hz = MILL.z + 4; const ry = Math.atan2(MILL.x - hx, MILL.z - hz);
  PE(c, { tod: 'storm', rain: lerp(1, 0.25, prog(t, tP, c.dur)), rainAt: [MILL.x, MILL.z], herd, horses: [[hx, hz, ry, 0]] });
  c.track('tiburcio', [{ t: 0, p: RIDE(hx, hz), ry, a: 'ride', e2: 'tired' }, { t: tS, p: RIDE(hx, hz), ry, a: 'ride', e2: 'happy', over: { hz: 0.1 } }]);
  if (t < tS - 0.1) { pan(c, [MILL.x - 22, 18, MILL.z + 22], [MILL.x - 20, 15, MILL.z + 18], [MILL.x, 0, MILL.z], null, 46); cardAt(c, 0.3, '🔄 CADA VOLTA MENOR', { y: 110, b: '#ffd21f' }); }
  else { c.frame('tiburcio', { yaw: 1.3, d: 4.6, h: 2.7, up: 0.2, f: 42, t0: tS - 0.1, to: { d: 4.0 } }); cardAt(c, tS + 0.2, '🎵 CANTANDO PRA TROPA', { y: 110, b: '#7ad88a' }); }
  vig(c, '0,0,20', 0.5 * (1 - prog(t, tP, c.dur)));
};
SHOTS.b27 = (c) => {
  const t = c.t; const tE = at(c, 'enfaixou'), tJ = at(c, 'E o Joca nunca'), tD = at(c, 'No dia seguinte'); hide(c, ['tiburcio', 'claudia', 'joca']);
  PE(c, { tod: 'dawn', broken: t < tD ? 1 : 1 - prog(t, tD + 0.5, c.dur), herd: { x: 2, z: -60, r: 15, n: 1, eat: 1 }, birds: { x: 3, z: 6, n: 5 } });
  cuts(c, [
    [0, (a, b) => { c.track('tiburcio', [{ t: 0, p: G(1.2, 2.4), ry: -0.8, a: 'idle', e2: 'tired', over: { lsx: 0.9, lel: 1.4 } }]); c.track('claudia', [{ t: 0, p: G(0.2, 2.9), ry: 2.0, a: 'idle', hold: 'bandage', e2: 'happy' }]);
      c.frame([0.7, H(0.7, 2.6), 2.6], { yaw: 0.5, d: 5.0, h: 1.4, f: 42, t0: a, t1: b, to: { d: 4.4 } }); cardAt(c, 0.3, '✅ NINGUÉM SE MACHUCOU', { y: 110, b: '#7ad88a' }); }],
    [tJ - 0.1, (a, b) => { c.track('joca', [{ t: 0, p: G(5, 9), ry: -2.0, a: 'wave', e2: 'happy' }]); c.frame('joca', { yaw: 0.4, d: 3.0, h: 1.0, f: 42, t0: a, t1: b }); cardAt(c, tJ + 0.3, '🐦 OBRIGADO, QUERO-QUERO', { y: 110, b: '#ffd21f' }); }],
    [tD - 0.1, (a, b) => { crowdAt(c, 8, CUR[0], CUR[1] - 6.2, 2.5, { a: (i) => i % 2 ? 'carry' : 'tinker', e: 'happy', seed: 13, face: [CUR[0], CUR[1] - 5] }); pan(c, [CUR[0] - 6, 3.4, CUR[1] + 3], [CUR[0] - 5, 3.2, CUR[1] + 2], [CUR[0], 0.8, CUR[1] - 5.5], null, 44, a, b); cardAt(c, tD + 0.2, '🔨 A CERCA DE PÉ DE NOVO', { y: 110, b: '#7ad88a' }); }],
  ]);
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'a Pitanga virou'), tJ = at(c, 'quem aprende'); hide(c, ['jocav', 'tiburcio']);
  cuts(c, [
    [0, (a, b) => { PE(c, { tod: 'day', more: 1, green: 0.6, plow: 0.35, crop: 1, herd: GRAZE }); villagers(c, 20); pan(c, [-40, 26, 40], [-30, 22, 32], [0, 2, -6], null, 46, a, b); title(c, '⏩ ANOS DEPOIS', 0.4, { bg: '#2a9d4f' }); }],
    [tP - 0.1, (a, b) => { PE(c, { tod: 'day', more: 1, green: 0.6 }); calf(c, 6, 18, -2.4, { s: 1.7 }); pan(c, [9, 2.2, 23], [8.6, 2.1, 22.2], [6, 1.2, 18], null, 42, a, b); cardAt(c, tP + 0.2, '🐄 A PITANGA, VACA', { y: 110, b: '#c0602a' }); }],
    [tJ - 0.1, (a, b) => { const ang = 0.4 + (t - a) * 0.45; const R = 13; const x = MILL.x + Math.cos(ang) * R, z = MILL.z + Math.sin(ang) * R, ry = Math.atan2(-Math.sin(ang), Math.cos(ang));
      PE(c, { tod: 'dusk', more: 1, green: 0.6, herd: { mill: { x: MILL.x, z: MILL.z, R: 9, w: 0.3 }, n: 0.6 }, horses: [[x, z, ry, 2]] }); c.track('jocav', [{ t: 0, p: RIDE(x, z), ry, a: 'ride', e2: 'happy' }]);
      c.track('tiburcio', [{ t: 0, p: G(MILL.x - 18, MILL.z + 8), ry: 2.0, a: 'idle', e2: 'happy', hold: 'cup' }]); c.frame('jocav', { yaw: PI / 2 + 0.2, d: 7, h: 2.3, f: 44 }); title(c, '🤠 O JOCA', tJ + 0.2, { bg: '#d62828' }); }],
  ]);
};
SHOTS.b29 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou quando'), tE = at(c, 'escutar o campo'); hide(c, ['gabi', 'jocav', 'tiburcio']);
  PE(c, { tod: 'dusk', more: 1, green: 0.5, lamp: 1, fire: 1, herd: GRAZE, birds: { x: -4, z: 18, n: 6 } });
  const S = (n, x, z, ry, h) => c.track(n, [{ t: 0, p: G(x, z), ry, a: 'idle', e2: 'happy', hold: h }]); S('gabi', -2, 14.5, 0.2); S('jocav', -3.2, 14.8, 0.4); S('tiburcio', -0.7, 14.4, -0.2, 'cup');
  if (t < tR) pan(c, [-70, 34, 60], [-56, 30, 50], [0, 3, 0]);
  else { pan(c, [-2, 2.2, 21.5], [-2, 2.3, 20.4], [-2, 1.2, 14.4], null, 46, tR, c.dur); if (t > tE) title(c, '👂 ESCUTAR O CAMPO', tE, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['gabi', 'jocav', 'tiburcio', 'claudia']);
  PE(c, { tod: 'dusk', more: 1, green: 0.5, lamp: 1, fire: 1 });
  const S = (n, x, z, ry, a) => c.track(n, [{ t: 0, p: G(x, z), ry, a, e2: 'happy' }]);
  S('gabi', -2.2, 14.6, 0.1, 'wave'); S('jocav', -3.4, 14.9, 0.3, 'wave'); S('tiburcio', -0.9, 14.5, -0.1, 'idle'); S('claudia', 0.3, 14.4, -0.3, 'wave');
  pan(c, [-1.6, 2.4, 22.5], [-1.6, 2.2, 21.4], [-1.6, 1.2, 14.5]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
