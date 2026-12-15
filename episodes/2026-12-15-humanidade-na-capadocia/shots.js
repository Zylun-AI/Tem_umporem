// LONGO: "E se a humanidade tivesse que recomeçar na Capadócia?" — palito, 1920x1080.
// Cenário novo: 'capadocia' (engine/envs26.js): Vila Pombal em volta da origem, paredão em z=−24 com a porta/roda de pedra (x −1..1), corredor atrás,
// fogueira CAP_FOGO, sino CAP_SINO, pombal CAP_POMBAL, horta CAP_HORTA; a tempestade vem de +z; salão subterrâneo CAP_SUB ({zone:'sub'}) e corte CAP_CUT ({zone:'cut'}).
// Também: street (Grande Granizo), void (pedra de gelo de 20 cm), porão de 1963 montado aqui dentro do env house em x=60.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { CAP_H, CAP_HOUSES, CAP_POMBAL, CAP_SINO, CAP_FOGO, CAP_HORTA, CAP_SUB, CAP_CUT } from '/engine/envs26.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  olivia: { style: 'palito', ...P0, shirt: 0x1d9a8a, trim: 0xffd21f, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  firmino: { style: 'palito', ...P0, shirt: 0xb5532a, trim: 0xf0ead8, shorts: 0x3a3a4a, hair: 'old', cap: 0xe8c89a },
  samira: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2a3a5a, scale: 0.96 },
  cadu: { style: 'palito', ...P0, shirt: 0x8338ec, trim: 0xffffff, shorts: 0x2a4a8a, cap: 0xffb020, scale: 0.64 },
  caduv: { style: 'palito', ...P0, shirt: 0x8338ec, trim: 0xffffff, shorts: 0x2a4a8a, cap: 0xffb020, scale: 0.92 },
  homem: { style: 'palito', ...P0, shirt: 0x6a8a5a, trim: 0xf0ead8, shorts: 0x4a3a2a, hair: 'old' },
};
const G = (x, z, dy = 0) => [x, CAP_H(x, z) + dy, z];
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 34}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 64}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -300, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const CP = (c, p = {}) => c.env('capadocia', p);
const S = (c, n, x, z, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p: G(x, z, o.dy || 0), ry, a, e2, ...o }]);
const PUSH = { lsx: 1.45, rsx: 1.45, lel: 0.25, rel: 0.25, lsz: 0.05, rsz: 0.05, lean: 0.28, lhx: 0.5, lkn: 0.5, rhx: -0.45, rkn: 0.15, hipY: 0.86 };
const FIRM = { p: [-0.12, 0, -26.05], ry: PI / 2 };              // segurando a roda (porta em ~0,3)
const edgeX = (d) => 3.1 * (1 - d) - 1.9;                          // borda da roda
const firmHold = (c, d, e2 = 'angry', over = PUSH) => c.track('firmino', [{ t: 0, p: [edgeX(d) - 0.72, 0, -26.05], ry: PI / 2, a: 'idle', e2, over }]);
// tripulação no cesto: balão em h = {x,y,z}
const crew = (c, h, O, K) => { const q = (dx, dy, dz) => [h.x + dx, h.y + dy, h.z + dz]; if (O) c.track('olivia', [{ t: 0, p: q(-0.5, 0.09, 0.1), ry: 0, a: 'idle', e2: 'happy', ...O }]); if (K) c.track('cadu', [{ t: 0, p: q(0.35, 0.5, 0.25), ry: 0, a: 'idle', e2: 'happy', ...K }]); };
const bask = (c, h, o = {}) => c.frame([h.x, h.y, h.z], { yaw: o.yaw ?? 0.3, d: o.d ?? 5, h: (o.h ?? 1.5) + 0.28, up: (o.up ?? 0.3) - 0.1, f: o.f ?? 44, t0: o.t0, t1: o.t1, to: o.to, side: o.side });
// gente correndo pra porta: n pessoas em fila por 3 caminhos
const runIn = (c, n, t0, spd = 5) => { for (let i = 0; i < n; i++) { const hs = CAP_HOUSES[i % 6]; const sx = hs[0] + Math.sin(hs[2]) * 5 + (i % 3 - 1) * 0.9, sz = hs[1] + Math.cos(hs[2]) * 5 + (i % 4) * 0.5; const D1 = Math.hypot(sx, sz + 19); const s = Math.max(0, (c.t - t0) * spd + (i * 37 % 60) * 0.28); if (s > D1 + 13) continue; let x, z, ry; if (s < D1) { const u = s / D1; x = lerp(sx, (i % 3 - 1) * 0.5, u); z = lerp(sz, -19, u); ry = Math.atan2(-sx, -19 - sz); } else { x = (i % 3 - 1) * 0.4; z = -19 - (s - D1); ry = PI; } c.mini(i, { p: [x, 0, z], ry, a: 'run', ph: s * 2.1, e: i % 2 ? 'scared' : 'worried', s: i % 5 === 0 ? 0.6 : 0.92 }); } };

// ---------- extras ----------
let HS = null;
function hailStreet(c, k) { const T = c.THREE; if (!HS) { const N = 260, m = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ color: 0xf2f8ff, emissive: 0x405060 }), N); m.frustumCulled = false; c.ENV.street.g.add(m); const s = []; for (let i = 0; i < N; i++) s.push([(Math.sin(i * 12.9) * 43758.5 % 1) * 12, Math.abs(Math.sin(i * 7.3) * 9999 % 1) * 24, 6 - Math.abs(Math.sin(i * 3.7) * 5555 % 1) * 40, 0.12 + (i % 5) * 0.03]); const M2 = new T.InstancedMesh(m.geometry, m.material, N); M2.frustumCulled = false; c.ENV.street.g.add(M2); HS = { m, M2, s, d: new T.Object3D() }; }
  const { m, M2, s, d } = HS; s.forEach(([x, y0, z, r], i) => { const y = ((y0 - c.t * 20) % 24 + 24) % 24; d.position.set(x, y, z); d.rotation.set(c.t * 5 + i, i, 0); d.scale.setScalar(i < k * s.length ? r : 0.0001); d.updateMatrix(); m.setMatrixAt(i, d.matrix); d.position.set(x * 0.9 + 0.5, r * 0.8, z + 1); d.scale.setScalar(i < k * s.length * prog(c.t, 0.5, 6) ? r : 0.0001); d.updateMatrix(); M2.setMatrixAt(i, d.matrix); }); m.instanceMatrix.needsUpdate = M2.instanceMatrix.needsUpdate = true; }
let IB = null;
function iceBall(c, y = 1.4) { const T = c.THREE; if (!IB) { const g = new T.Group(); c.ENV.void.g.add(g); const geo = new T.IcosahedronGeometry(1, 3); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i), z = p.getZ(i); const k = 1 + 0.12 * Math.sin(x * 5 + 1) * Math.cos(yy * 6) + 0.1 * Math.sin(z * 7 + yy * 3); p.setXYZ(i, x * k, yy * k, z * k); } geo.computeVertexNormals(); g.add(new T.Mesh(geo, new T.MeshPhongMaterial({ color: 0xdcecf8, emissive: 0x2a3a4a, shininess: 80, flatShading: true }))); IB = g; } IB.visible = true; IB.position.set(0, y, 0); IB.rotation.y = c.t * 0.5; return IB; }
let CE = null;
function cellar(c, k) { const T = c.THREE; if (!CE) { const g = new T.Group(); g.position.x = 60; c.ENV.house.g.add(g); const box = (w, h, d, col, x, y, z, b) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), b ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
    box(8, 0.2, 8, 0x8a7258, 0, -0.1, 1); box(0.3, 3.6, 8, 0xc4ab88, -4, 1.8, 1); box(0.3, 3.6, 8, 0xc4ab88, 4, 1.8, 1); box(8, 0.3, 8, 0x6a543e, 0, 3.6, 1); box(2.8, 3.6, 0.4, 0xcbb38f, -2.6, 1.8, -2.8); box(2.8, 3.6, 0.4, 0xcbb38f, 2.6, 1.8, -2.8); box(2.4, 1.2, 0.4, 0xcbb38f, 0, 3.0, -2.8);
    const br = []; for (let r = 0; r < 8; r++) for (let q = 0; q < 5; q++) { const b = box(0.46, 0.28, 0.36, (r + q) % 2 ? 0xb89a72 : 0xa88a64, -0.96 + q * 0.48 + (r % 2 ? 0.0 : 0.02), 0.15 + r * 0.3, -2.8); b.userData = { x: b.position.x, y: b.position.y, o: Math.hypot(q - 2, (r - 4) * 0.8), s: (r * 7 + q * 3) % 5 }; br.push(b); }
    for (const [x, z, w] of [[-1.35, -6, 0.3], [1.35, -6, 0.3]]) box(w, 2.8, 6.2, 0xb88a5a, x, 1.4, z); box(3, 0.3, 6.2, 0xb88a5a, 0, 2.7, -6); box(3, 0.2, 6.2, 0x8a6844, 0, -0.1, -6); for (let i = 0; i < 7; i++) box(2.4, 0.25, 0.7, 0x9a7650, 0, -0.1 - i * 0.0, -3.6 - i * 0.7); box(2.4, 2.5, 0.1, 0x2a1a10, 0, 1.25, -9, true);
    for (const x of [-3.2, 3.2]) { for (let i = 0; i < 3; i++) { const j = new T.Mesh(new T.CylinderGeometry(0.28, 0.2, 0.8, 14), new T.MeshLambertMaterial({ color: 0xb5653a })); j.position.set(x, 0.4, -1.8 + i * 0.9); g.add(j); } }
    const L = new T.PointLight(0xffc880, 6, 12, 1.2); L.position.set(1.5, 3.0, 1.5); g.add(L); const L2 = new T.PointLight(0xffa040, 0, 9, 1.2); L2.position.set(0, 1.8, -5); g.add(L2); CE = { g, br, L2 }; }
  CE.g.visible = true; CE.br.forEach(b => { const u = clamp((k * 5.5 - b.userData.o) / 1.0); b.visible = true; b.position.set(b.userData.x + (b.userData.s - 2) * 0.25 * u, u > 0 ? Math.max(0.15, b.userData.y - u * u * 3) : b.userData.y, -2.8 + (u > 0 ? -0.2 - u * 0.8 : 0)); b.rotation.x = u * 2; }); CE.L2.intensity = 10 * clamp(k * 2 - 0.4); return CE; }
let AN = null;
function animals(c, x, y, z) { const T = c.THREE; if (!AN) { const mk = () => { const g = new T.Group(); c.ENV.capadocia.g.add(g); return g; }; const sp = (g, r, col, X, Y, Z, s) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 9), new T.MeshLambertMaterial({ color: col })); m.position.set(X, Y, Z); if (s) m.scale.set(...s); g.add(m); return m; }; const bx = (g, w, h, d, col, X, Y, Z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({ color: col })); m.position.set(X, Y, Z); g.add(m); return m; }; const eye = (g, X, Y, Z, r) => { for (const s of [-1, 1]) { sp(g, r, 0xffffff, X + s * r * 1.5, Y, Z); sp(g, r * 0.55, 0x050505, X + s * r * 1.5, Y, Z + r * 0.75); } };
    const a = mk(); for (let i = 0; i < 12; i++) sp(a, 0.2, 0xf6f2ea, Math.cos(i * 2.1) * 0.22, 0.75 + Math.sin(i * 1.3) * 0.14, Math.sin(i * 2.1) * 0.28); sp(a, 0.17, 0x3a3030, 0, 1.15, 0.36, [0.85, 1.15, 1]); sp(a, 0.15, 0xf6f2ea, 0, 1.32, 0.3); for (const s of [-1, 1]) sp(a, 0.08, 0x3a3030, s * 0.2, 1.18, 0.3, [1.4, 0.6, 0.6]); eye(a, 0, 1.2, 0.5, 0.045); for (const s of [-1, 1]) bx(a, 0.08, 0.5, 0.08, 0x3a3030, s * 0.15, 0.3, 0.1);
    const d = mk(); sp(d, 0.2, 0xffffff, 0, 0.85, 0, [0.9, 0.85, 1.3]); sp(d, 0.13, 0x2a8a4a, 0, 1.17, 0.17); bx(d, 0.13, 0.04, 0.16, 0xffa020, 0, 1.13, 0.33); eye(d, 0, 1.22, 0.28, 0.034); bx(d, 0.05, 0.6, 0.05, 0xffa020, 0, 0.4, 0);
    const r = mk(); sp(r, 0.2, 0xc0502a, 0, 0.88, 0, [0.85, 1, 1.15]); sp(r, 0.13, 0xe08a3a, 0, 1.24, 0.14); for (let i = 0; i < 3; i++) sp(r, 0.05, 0xe02020, 0, 1.39, 0.2 - i * 0.07, [0.6, 1.4, 1]); bx(r, 0.05, 0.05, 0.12, 0xffc020, 0, 1.23, 0.3); sp(r, 0.04, 0xe02020, 0, 1.13, 0.26); eye(r, 0, 1.28, 0.25, 0.034); for (let i = 0; i < 4; i++) { const f = bx(r, 0.04, 0.4, 0.1, [0x1a5a3a, 0x1a3a6a][i % 2], (i - 1.5) * 0.05, 1.05, -0.25); f.rotation.x = -0.5 - i * 0.1; } bx(r, 0.05, 0.7, 0.05, 0xffc020, 0, 0.4, 0); AN = [a, d, r]; }
  AN.forEach((g, i) => { g.visible = true; g.position.set(x + [-0.1, 0.65, -0.72][i], y + [0.15, 0.05, 0.1][i] + Math.abs(Math.sin(c.t * 4 + i * 2)) * 0.05, z + [0, 0.25, 0.25][i]); g.rotation.y = 0.25 * Math.sin(c.t * 1.5 + i * 2); g.scale.setScalar(1.15); }); }
const noAn = () => { if (AN) AN.forEach(g => g.visible = false); };
const arrow = (c, x, y, dir, txt, col, t0) => { const t = c.t; if (t < t0) return; const s = pop(t, t0, 0.3) || 1; const dx = ((t * 60) % 40) * dir; c.ui(`<div class="abs" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${s});font-weight:900;font-size:54px;color:${col};text-shadow:0 5px 0 rgba(0,0,0,.6);white-space:nowrap"><span style="display:inline-block;transform:translateX(${dx}px)">${dir > 0 ? txt + ' ➜➜➜' : '<span style="display:inline-block;transform:scaleX(-1)">➜➜➜</span> ' + txt}</span></div>`); };
const STM = { tod: 'storm', lamp: 1 };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; noAn(); const tP = at(c, 'Atrás dele'), tE = at(c, 'E lá embaixo'), tF = at(c, 'que já está'); hide(c, ['firmino', 'olivia', 'cadu']); c.sfx('wind', 0, 0.5); c.sfx('boom', tP, 0.5);
  const h = { x: 0, y: 34 - t * 0.6, z: 120 - t * 2, fl: 0.4, tilt: 0.05 * Math.sin(t * 1.3), ry: 0 };
  const d = t < tF ? 0.3 : lerp(0.3, 0.42, prog(t, tF, c.dur)); CP(c, { ...STM, hero: h, wall: 250 - t * 6, door: d, torch: 1 });
  crew(c, h, { ry: PI, a: 'panic', e2: 'scared' }, { ry: PI, a: 'panic', e2: 'scared' }); firmHold(c, d);
  if (t < tE - 0.1) { pan(c, [-16, 20, 66], [-12, 22, 74], [2, 42, 130], [0, 42, 124], 52, 0, tE); cardAt(c, tP + 0.2, '🧊 UMA PAREDE DE GELO', { b: '#7ff0ff', y: 90 }); }
  else { pan(c, [-1.6, 2.0, -16.5], [-1.2, 1.8, -19.2], [0, 1.4, -25], null, 46, tE, c.dur); stampAt(c, tF, '🚪 SE FECHANDO', { top: 110, size: 92 }); c.sfx('crank', tE, 0.5); if (t > tE) c.shake(0.4); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; noAn(); const tH = at(c, 'E na frente da porta'), tG = at(c, 'falta gente'); hide(c, ['cadu', 'olivia', 'firmino']); c.sfx('wind', 0, 0.5);
  const h = { x: 0, y: 26, z: 100, fl: 0.3, tilt: 0.05 * Math.sin(t * 1.5) }; CP(c, { ...STM, hero: h, wall: 190, door: 0.35, torch: 1 });
  crew(c, h, { ry: 2.6, a: 'lookaround', e2: 'scared' }, { ry: 0.2, a: 'idle', e2: 'cry' }); firmHold(c, 0.35, t > tG ? 'scared' : 'angry', { ...PUSH, hy: t > tH ? -0.9 : 0 });
  if (t < tH - 0.1) { bask(c, h, { yaw: 0.35, d: 3.6, h: 1.35, up: 0.25, to: { d: 3.0 }, t1: tH }); title(c, '👦 10 ANOS', 0.4, { bg: '#8338ec' }); }
  else { pan(c, [-1.5, 1.75, -21.6], [-1.2, 1.7, -22.6], [-0.25, 1.45, -26], null, 44, tH, c.dur); if (t > tG) { stampAt(c, tG, '🗣️ FALTA GENTE!', { top: 110, size: 110, color: '#ffd21f' }); c.shake(0.5); } }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b03 = (c) => {
  const t = c.t; noAn(); const tV = at(c, 'voltar seis anos'); hide(c, []); c.sfx('whoosh', tV, 0.7);
  if (t < tV - 0.4) { CP(c, { ...STM, wall: 150, door: 0.3 }); pan(c, [0, 12, 40], [0, 16, 52], [0, 5, -20]); }
  else { CP(c, { tod: 'day' }); pan(c, [60, 60, 130], [44, 46, 110], [0, 6, 0], null, 48, tV - 0.4, c.dur); tint(c, `rgba(255,240,200,${0.45 * prog(t, tV - 0.3, c.dur)})`); stampAt(c, tV, '⏪ 6 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tM = at(c, 'do tamanho'), tT = at(c, 'Telhados'), tN = at(c, 'nada aguentava'); hide(c, ['olivia']); c.sfx('crash', tM, 0.6); c.sfx('crash', tT + 0.5, 0.5); c.sfx('wind', 0, 0.5);
  c.env('street', { tod: 'gray', ruin: t > tT, collapse: 0.35 * prog(t, tT, c.dur) }); hailStreet(c, prog(t, 0.2, 3)); if (t > 0.5) c.shake(0.35);
  c.track('olivia', [{ t: 0, p: [-3, 0, -16], ry: 0.15, a: 'run', e2: 'scared', hold: 'bag' }, { t: tT, p: [-1.0, 0, -4], ry: 0.15, a: 'run', e2: 'scared', hold: 'bag' }, { t: c.dur, p: [0.4, 0, 3], ry: 0.15, a: 'run', e2: 'scared', hold: 'bag' }]);
  for (let i = 0; i < 14; i++) { const z = -34 + i * 1.7 + t * 2.6; c.mini(i, { p: [(i % 5 - 2) * 2.2 + 1, 0, z], ry: 0.1, a: 'run', ph: t * 9, e: 'scared', s: i % 4 ? 0.95 : 0.62 }); }
  if (t < tT) { pan(c, [2.5, 1.8, 8], [2, 2.1, 6], [-1, 2.6, -12], null, 50, 0, tT); title(c, '🧊 O GRANDE GRANIZO', 0.4, { bg: '#2a5a8a' }); cardAt(c, tM, '🍈 DO TAMANHO DE UM MELÃO', { b: '#ff5a5a', y: 800 }); }
  else { pan(c, [-5, 7, 14], [-4, 9, 18], [0, 5, -20], null, 52, tT, c.dur); cardAt(c, tT + 0.1, '🏠 TELHADOS · 🪟 VIDROS · 🚗 CARROS · 🌽 LAVOURAS', { b: '#7ff0ff', y: 90, size: 44 }); if (t > tN) stampAt(c, tN, 'NADA AGUENTAVA', { top: 730, size: 90 }); }
  tint(c, 'rgba(30,50,80,.22)'); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tV = at(c, 'vinte centímetros'), tQ = at(c, 'quase novecentos'), tR = at(c, 'Foi recorde'); hide(c, []); c.env('void', { cone: true }); iceBall(c, 1.6);
  pan(c, [0.6, 1.8, 6.6], [0, 1.6, 5.8], [0, 1.15, 0], null, 46); c.glow([2, 3, 3], 0xcfe8ff, 10);
  cardAt(c, 0.3, '📰 VIVIAN, DAKOTA DO SUL (EUA) · 23/07/2010', { b: '#ffd21f', y: 70, size: 42 });
  if (t > tV) { const s = pop(t, tV, 0.3) || 1; c.ui(`<div class="abs" style="left:560px;width:800px;top:770px;transform:scaleX(${s});border-top:10px solid #ffd21f"></div>`); bigAt(c, tV, '20 cm', { y: 835, size: 110 }); }
  if (t > tQ) bigAt(c, tQ, '≈ 880 g', { x: 1560, y: 480, size: 110, color: '#7ff0ff', glow: 'rgba(120,240,255,.6)' }); if (t > tR) bigAt(c, tR, '🏆 RECORDE', { x: 350, y: 480, size: 84 });
};
SHOTS.b06 = (c) => {
  const t = c.t; noAn(); const tC = at(c, 'com teto de pedra'), tA = at(c, 'E acharam'); hide(c, ['olivia']); c.sfx('wind', 0, 0.4);
  if (t < tC - 0.3) { c.env('street', { tod: 'gray', ruin: true, collapse: 0.5 }); hailStreet(c, 0.7); c.track('olivia', [{ t: 0, p: [0.5, 0, -2], ry: 0.3, a: 'tired', e2: 'worried', hold: 'bag' }]); for (let i = 0; i < 8; i++) c.mini(i, { p: [-3 + i * 1.1, 0, -4.5 - (i % 3)], ry: 0.2, a: 'tired', e: 'sad', s: i % 4 ? 0.95 : 0.62 }); pan(c, [3.4, 1.8, 3.8], [2.6, 1.8, 3.0], [0, 1.4, -3], null, 48, 0, tC); cardAt(c, 0.4, '📅 TODA SEMANA · 🌍 NO MUNDO INTEIRO', { b: '#ff5a5a', y: 90 }); tint(c, 'rgba(30,50,80,.2)'); }
  else { CP(c, { tod: 'day' }); for (let i = 0; i < 30; i++) c.mini(i, { p: G(-5 + (i % 6) * 1.9, 120 - i * 1.1 - t * 1.4), ry: PI, a: 'walk', e: 'happy', s: i % 4 ? 0.95 : 0.62 });
    c.track('olivia', [{ t: 0, p: G(0, 84 - t * 1.4), ry: PI, a: 'walk', e2: 'happy', hold: 'bag' }]);
    if (t < tA) { pan(c, [-14, 5, 46], [-10, 4, 42], [0, 3, 80], null, 50, tC - 0.3, tA); stampAt(c, tC, '🪨 TETO DE PEDRA', { top: 110, size: 92, color: '#ffd21f' }); }
    else { pan(c, [26, 30, 150], [20, 24, 138], [0, 6, 0], null, 50, tA, c.dur); cardAt(c, tA + 0.3, '📍 TURQUIA 🇹🇷', { b: '#ffd21f', y: 90, size: 60 }); } }
};
SHOTS.b07 = (c) => {
  const t = c.t; noAn(); const tC = at(c, 'chaminés de fada'), tM = at(c, 'As maiores'); hide(c, []);
  CP(c, { tod: 'day', balloons: 0 });
  if (t < tM - 0.1) { pan(c, [-40, 26, 120], [-20, 18, 96], [0, 8, 0], null, 50, 0, tM); title(c, '🏜️ CAPADÓCIA', 0.3, { bg: '#b5532a' }); cardAt(c, tC, '🧚 CHAMINÉS DE FADA', { b: '#ffd21f', y: 820 }); }
  else { pan(c, [12, 2.5, 60], [14, 5, 56], [46, 14, 40], [46, 18, 40], 56, tM - 0.1, c.dur); bigAt(c, tM + 0.5, 'ATÉ 40 m', { y: 220, size: 150 }); }
};
SHOTS.b08 = (c) => {
  const t = c.t; noAn(); const tV = at(c, 'há milhões'), tT = at(c, 'A cinza virou'), tE = at(c, 'E o vento e a água'); hide(c, ['olivia']);
  CP(c, { tod: t > tV && t < tT ? 'storm' : 'day' }); const ox = -12.6, oz = -0.2;
  c.track('olivia', [{ t: 0, p: [4, 0, 8], ry: 0.4, a: 'talk', e2: 'happy' }, { t: tT, p: [4, 0, 8], ry: 0.4, a: 'point', e2: 'happy' }]);
  if (t < tV) { c.frame('olivia', { yaw: 0.3, d: 3.6, h: 1.7, f: 44, to: { d: 3.2 } }); title(c, '🏺 OLÍVIA, ARQUEÓLOGA', 0.2, { bg: '#1d9a8a' }); }
  else if (t < tT) { pan(c, [0, 8, 70], [0, 10, 64], [0, 24, -60], null, 54, tV, tT); c.puffs([0, 16, -50], 1, { color: 0x4a4440, rise: 46, grow: 26, spread: 40, op: 0.8, speed: 0.5 }); c.glow([0, 20, -44], 0xff5020, 60); cardAt(c, tV + 0.2, '🌋 CINZA DE VULCÃO', { b: '#ff7a3a', y: 90 }); c.shake(0.4); c.sfx('boom', tV, 0.6); }
  else if (t < tE) { c.frame('olivia', { yaw: 0.75, d: 3.9, h: 1.65, f: 46, t0: tT, t1: tE, to: { d: 3.4 } }); cardAt(c, tT + 0.3, 'TUFO = <span style="color:#ffd21f">ROCHA LEVE E MACIA</span>', { b: '#ffd21f', y: 90 }); }
  else { pan(c, [-60, 12, 90], [-40, 14, 96], [10, 10, 40], null, 50, tE, c.dur); cardAt(c, tE + 0.2, '💨 VENTO + 💧 ÁGUA = ESCULTURA', { b: '#7ff0ff', y: 90 }); }
};
SHOTS.b09 = (c) => {
  const t = c.t; noAn(); const tP = at(c, 'Povos antigos'), tC = at(c, 'cidades inteiras'); hide(c, ['firmino', 'olivia']);
  if (t < tC - 0.1) { CP(c, { tod: 'day' }); const [hx, hz, ry] = CAP_HOUSES[1]; const X = hx + Math.sin(ry) * 5.2, Z = hz + Math.cos(ry) * 5.2;
    c.track('firmino', [{ t: 0, p: [X, 0, Z], ry: ry + PI, a: 'crank', e2: 'happy', hold: 'hoe' }]); c.puffs([hx + Math.sin(ry) * 4, 0.6, hz + Math.cos(ry) * 4], 0.4, { color: 0xe6cda6, rise: 1.2, grow: 1 }); c.sfx('hit', 0.4, 0.4); c.sfx('hit', 1.6, 0.4);
    S(c, 'olivia', X + 1.8, Z + 1.6, ry + PI, 'idle', 'happy');
    if (t < tP) { c.frame([X, 0, Z], { yaw: ry + 0.9, d: 5.5, h: 1.4, up: 0.5, f: 46 }); cardAt(c, 0.3, '⛏️ ROCHA QUE DÁ PRA CAVAR', { b: '#ffd21f', y: 90 }); } else pan(c, [4, 5, 14], [2, 5, 12], [hx, 5, hz], null, 50, tP, tC); }
  else { CP(c, { zone: 'cut' }); const [X] = CAP_CUT; pan(c, [X, 16, 46], [X, -20, 60], [X, 4, 0], [X, -24, 0], 50, tC - 0.1, c.dur); stampAt(c, tC + 0.2, '🏙️ DEBAIXO DA TERRA', { top: 110, size: 90, color: '#ffd21f' }); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const t6 = at(c, 'Em 1963'), tQ = at(c, 'quebrou'), tA = at(c, 'e achou um túnel'), tD = at(c, 'Embaixo dele'), t18 = at(c, 'dezoito'); hide(c, ['homem']);
  if (t < t6 - 0.1) { CP(c, { zone: 'cut' }); const [X] = CAP_CUT; pan(c, [X - 12, 8, 34], [X, 6, 30], [X, 0, 0], null, 50, 0, t6); title(c, '🕳️ DERINKUYU', 0.2, { bg: '#6a3a1a' }); }
  else if (t < tD - 0.1) { c.env('house', { night: true, tv: false }); const k = prog(t, tQ, tA + 0.5); cellar(c, k); c.track('homem', [{ t: 0, p: [60.7, 0, -1.6], ry: PI + 0.35, a: 'crank', e2: 'angry', hold: 'hoe' }, { t: tA, p: [60.9, 0, -1.2], ry: PI + 0.35, a: 'idle', e2: 'surprised', hold: 'hoe' }, { t: tA + 0.5, p: [60.9, 0, -1.0], ry: -0.6, a: 'shrug', e2: 'surprised' }]);
    if (t < tA) c.cam([{ t: t6, p: [57.4, 2.0, 3.2], l: [60.2, 1.3, -2.6], f: 50 }, { t: tA, p: [58, 1.9, 2.4], l: [60.2, 1.3, -2.6], f: 50 }]); else c.cam([{ t: tA, p: [59.2, 1.7, 2.6], l: [60.2, 1.35, -3], f: 46 }, { t: tD, p: [59.5, 1.65, 1.9], l: [60.2, 1.35, -3], f: 46 }]);
    if (k > 0.1 && k < 1) { c.puffs([60, 0.8, -2.5], 0.6, { color: 0xc8b090, rise: 1.6, grow: 1.4 }); c.sfx('hit', tQ, 0.6); c.sfx('crash', tQ + 0.8, 0.5); } cardAt(c, t6, '📅 1963', { b: '#ffd21f', y: 80, size: 64 }); if (t > tA) stampAt(c, tA, 'UM TÚNEL! 😱', { top: 760, size: 84, color: '#ffd21f' }); }
  else { CP(c, { zone: 'cut' }); const [X] = CAP_CUT; pan(c, [X, -6, 40], [X, -60, 46], [X, -10, 0], [X, -62, 0], 50, tD - 0.1, c.dur); cardAt(c, t18, '18 ANDARES', { b: '#ffd21f', y: 90, size: 100 }); }
};
SHOTS.b11 = (c) => {
  const t = c.t; const tV = at(c, 'vinte mil'), tP = at(c, 'com poços'); hide(c, []); CP(c, { zone: t < tP ? 'cut' : 'sub' });
  if (t < tP) { const [X] = CAP_CUT; pan(c, [X + 6, -44, 106], [X, -44, 98], [X + 6, -44, 0], [X, -44, 0], 52, 0, tP); const k = ease.io(prog(t, 0.2, 2.2)); c.ui(`<div class="abs" style="left:400px;top:110px;width:14px;height:${760 * k}px;background:#ffd21f;border-radius:8px"></div>`); bigAt(c, 0.6, '+80 m', { x: 190, y: 460, size: 100 }); if (t > tV) bigAt(c, tV, '👥 20 MIL', { x: 1640, y: 460, size: 100 }); }
  else { const [X, Y] = CAP_SUB; for (let i = 0; i < 34; i++) c.mini(i, { p: [X - 10 + (i * 37 % 20), Y, -6 + (i * 53 % 110) / 10], ry: i, a: i % 3 ? 'walk' : 'talk', e: 'happy', s: i % 4 ? 0.95 : 0.62, ph: t * 5 }); pan(c, [X - 8, Y + 5, 11], [X - 4, Y + 4.6, 10.4], [X + 1, Y + 3, -6], null, 56, tP, c.dur); cardAt(c, tP + 0.1, '💧 POÇOS · ⛪ IGREJAS · 🐐 ANIMAIS · 🌬️ DUTOS DE AR', { b: '#7ad88a', y: 80, size: 44 }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; noAn(); const tR = at(c, 'Rodas de pedra'), tF = at(c, 'fechavam a cidade'); hide(c, ['firmino']); const d = t < tF - 0.2 ? 0.05 : lerp(0.05, 1, ease.io(prog(t, tF - 0.2, tF + 1.6)));
  CP(c, { tod: 'day', door: d, torch: 1 }); c.track('firmino', [{ t: 0, p: [-1.0, 0, -27.6], ry: PI * 0.35, a: 'idle', e2: 'happy' }]);
  if (t < tF - 0.2) { pan(c, [-3.2, 1.8, -17], [-1.8, 1.7, -19.5], [0.5, 1.6, -25], null, 48, 0, tF); cardAt(c, tR, '🪨 PORTA DE PEDRA', { b: '#ffd21f', y: 90 }); }
  else { pan(c, [0.3, 1.8, -34.4], [0.2, 1.75, -33.4], [0.1, 1.4, -26], null, 56, tF - 0.2, c.dur); c.sfx('crank', tF, 0.6); c.sfx('boom', tF + 1.5, 0.6); stampAt(c, tF + 1.5, '🔒 SÓ POR DENTRO', { top: 110, size: 90 }); if (t > tF && t < tF + 1.6) c.shake(0.4); }
};
SHOTS.b13 = (c) => {
  const t = c.t; noAn(); const tS = at(c, 'A doutora Samira'), tC = at(c, 'E o Cadu'), tP = at(c, 'dos pombos'); hide(c, ['firmino', 'samira', 'cadu']);
  if (t < tS || t > tC - 0.1) CP(c, { tod: 'day', door: 0, torch: 1, flock: t > tC - 0.1 ? { x: 9, y: 6, z: -19, n: 14, r: 5 } : null, pigeon: t > tC - 0.1 ? { x: 9.75, y: 1.02, z: -17.6, ry: -0.2, s: 1.5 } : null }); else CP(c, { zone: 'sub' });
  if (t < tS) { c.track('firmino', [{ t: 0, p: [-1.4, 0, -21.8], ry: 0.1, a: 'idle', e2: 'happy', hold: 'hoe' }]); c.frame('firmino', { yaw: 0.25, d: 3.9, h: 1.72, f: 46, to: { d: 3.3 }, t1: tS }); title(c, '🧱 SEU FIRMINO, PEDREIRO', 0.3, { bg: '#b5532a' }); }
  else if (t < tC - 0.1) { const [X, Y] = CAP_SUB; c.track('samira', [{ t: 0, p: [X + 8.2, Y, 5.2], ry: -0.1, a: 'idle', e2: 'happy', hold: 'bandage' }]); c.mini(3, { p: [X + 9.6, Y + 0.28, 5.7], ry: 0, a: 'sitleg', e: 'happy', s: 0.9 }); c.frame('samira', { yaw: -0.25, d: 4.3, h: 1.72, up: 0.2, f: 46, t0: tS, t1: tC, to: { d: 3.7 } }); title(c, '🩺 DOUTORA SAMIRA', tS + 0.1, { bg: '#d62828' }); }
  else { c.track('cadu', [{ t: 0, p: [9, 0, -18], ry: 0.2, a: 'cheer', e2: 'happy' }, { t: tP + 0.4, p: [9, 0, -18], ry: 0.5, a: 'idle', e2: 'happy' }]); c.prop('suitcase', { p: [9.75, 1.0, -17.8], s: 1.6 }); c.frame('cadu', { yaw: -0.1, d: 3.7, h: 1.3, up: 0.1, f: 48, t0: tC, to: { d: 3.1 } }); title(c, '🕊️ CADU, 10 ANOS', tC, { bg: '#8338ec' }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; noAn(); const tE = at(c, 'Em cima'), tB = at(c, 'Embaixo'), tS = at(c, 'Tocou o sino'), tT = at(c, 'Todo mundo desce'); hide(c, ['samira']);
  const sub = t > tB - 0.1 && t < tS - 0.1; CP(c, { tod: 'dusk', lamp: 1, zone: sub ? 'sub' : 'vale', bell: t > tS ? 1 : 0, torch: 1, flock: { x: 9, y: 10, z: -10, n: 10, r: 6 } }); const [bx, bz] = CAP_SINO;
  if (t < tB - 0.1) { for (let i = 0; i < 16; i++) c.mini(i, { p: [Math.cos(i * 0.9) * (4 + i % 3 * 1.6), 0, Math.sin(i * 0.9) * (4 + i % 3 * 1.6)], ry: i, a: i % 2 ? 'walk' : 'talk', e: 'happy', s: i % 4 ? 0.95 : 0.62 }); pan(c, [10, 16, 48], [6, 11, 34], [0, 4, -6], null, 50, 0, tB); title(c, '🕊️ VILA POMBAL', 0.3, { bg: '#5a4a8a' }); }
  else if (sub) { const [X, Y] = CAP_SUB; for (let i = 0; i < 20; i++) c.mini(i, { p: [X - 8 + (i * 37 % 16), Y, -5 + (i * 53 % 90) / 10], ry: i, a: i % 3 ? 'walk' : 'talk', e: 'happy', s: i % 4 ? 0.95 : 0.62 }); pan(c, [X + 6, Y + 5.4, 11], [X + 3, Y + 5, 10.5], [X - 1, Y + 3, -6], null, 56, tB - 0.1, tS); }
  else { c.track('samira', [{ t: 0, p: [bx + 0.15, 0, bz + 0.75], ry: 0.3, a: 'shout', e2: 'neutral', over: { rsx: 2.4 + 0.4 * Math.sin(t * 8), rel: 0.2, rsz: 0.1 } }]); runIn(c, 40, tS - 0.5); c.sfx('ding', tS, 0.7); c.sfx('ding', tS + 0.8, 0.7); if (t < tT) pan(c, [bx + 2.6, 2.0, bz + 6], [bx + 2.2, 2.0, bz + 5.2], [bx + 0.3, 2.0, bz], null, 48, tS - 0.1, tT); else pan(c, [6, 6, -2], [4, 5, -6], [0, 1, -22], null, 52, tT, c.dur); if (t > tT) stampAt(c, tT, '🔔 TODO MUNDO DESCE', { top: 110, size: 86, color: '#ffd21f' }); }
};

// ================= VANTAGENS =================
SHOTS.b15 = (c) => {
  const t = c.t; noAn(); const tF = at(c, 'fresquinho'), tA = at(c, 'abrigado'), tC = at(c, 'E quem queria'), tE = at(c, 'era só cavar'); hide(c, ['olivia', 'firmino', 'cadu']); const [X, Y] = CAP_SUB;
  CP(c, { zone: 'sub', beam: 0.35 }); if (t < tC) { S0(c, 'olivia', [X - 1.4, Y, 2.5], 0.2, 'idle', 'happy', { hold: 'cup' }); S0(c, 'cadu', [X + 0.4, Y, 3.0], -0.2, 'idle', 'happy'); } else hide(c, ['firmino']); c.track('firmino', [{ t: 0, p: [X - 4.6, Y, -7.4], ry: PI, a: 'crank', e2: 'happy', hold: 'hoe' }]);
  if (t < tC) for (let i = 0; i < 10; i++) c.mini(i, { p: [X - 2 + (i * 37 % 10), Y, -5 + (i * 53 % 50) / 10], ry: i, a: i % 3 ? 'idle' : 'talk', e: 'happy', s: i % 4 ? 0.95 : 0.62 });
  if (t < tC) { c.cam([{ t: 0, p: [X - 1.2, Y + 2.0, 8.6], l: [X - 0.5, Y + 1.5, 1], f: 48 }, { t: tC, p: [X - 1.0, Y + 1.8, 7.2], l: [X - 0.5, Y + 1.4, 1], f: 48 }]); if (t > tF) cardAt(c, tF, '☀️ VERÃO: <span style="color:#7ff0ff">FRESQUINHO</span>', { x: 520, y: 90, b: '#7ff0ff' }); if (t > tA) cardAt(c, tA, '❄️ INVERNO: <span style="color:#ffb040">ABRIGADO</span>', { x: 1400, y: 90, b: '#ffb040' }); }
  else { c.puffs([X - 4.6, Y + 0.8, -8.2], 0.5, { color: 0xe6cda6, rise: 1.4, grow: 1.2 }); c.cam([{ t: tC, p: [X - 1.6, Y + 1.9, -3.4], l: [X - 4.4, Y + 1.2, -8], f: 48 }, { t: c.dur, p: [X - 2.0, Y + 1.8, -4.0], l: [X - 4.4, Y + 1.2, -8], f: 48 }]); c.sfx('hit', tC + 0.4, 0.4); if (t > tE) stampAt(c, tE, '⛏️ +1 QUARTO', { top: 110, size: 96, color: '#ffd21f' }); }
};
const S0 = (c, n, p, ry, a, e2, o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
SHOTS.b16 = (c) => {
  const t = c.t; noAn(); const tN = at(c, 'Naquela região'), tC = at(c, 'porque cocô'), tH = at(c, 'A horta do vale'); hide(c, ['cadu', 'samira']); const [hx, hz] = CAP_HORTA; const [px, py] = CAP_POMBAL;
  CP(c, { tod: 'day', plant: t < tH ? 0.12 : lerp(0.12, 1, ease.oo(prog(t, tH, tH + 1.6))), flock: { x: px, y: py, z: -17, n: 22, r: 6 } });
  c.track('cadu', [{ t: 0, p: t < tH ? [px - 1, 0, -20.6] : [hx - 2, 0, hz + 5.4], ry: t < tH ? 0.3 : 0.2, a: t < tH ? (t > tC ? 'carryidle' : 'idle') : 'cheer', e2: 'happy', hold: t > tC && t < tH ? 'bag' : null }]); c.track('samira', [{ t: 0, p: [hx + 1, 0, hz + 5.2], ry: -0.2, a: 'clap', e2: 'happy' }]);
  if (t < tC) { pan(c, [px - 4, 4, -7], [px - 2, 4.6, -9], [px, py - 0.6, -24], null, 50, 0, tC); cardAt(c, tN, '🕊️ POMBAIS CAVADOS NA ROCHA', { b: '#ffd21f', y: 80 }); }
  else if (t < tH) { c.frame('cadu', { yaw: 0.2, d: 3.4, h: 1.3, up: 0.2, f: 46, t0: tC, t1: tH, to: { d: 2.8 } }); stampAt(c, tC + 0.4, '💩 = ADUBO PODEROSO', { top: 110, size: 86, color: '#7ad88a' }); }
  else { pan(c, [hx - 7, 4, hz + 12], [hx - 5, 3.6, hz + 10.5], [hx, 0.7, hz], null, 48, tH, c.dur); title(c, '🥬 A HORTA EXPLODIU', tH + 0.3, { bg: '#3a8a3a' }); c.sfx('pop', tH + 0.3, 0.5); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const t7 = at(c, 'em 1783'), tS = at(c, 'E sabe quem'), tO = at(c, 'Uma ovelha'), tP = at(c, 'um pato'), tG = at(c, 'um galo'); hide(c, []);
  const h = { x: 0, y: t < tS ? 0.1 + t * 0.5 : 14 + (t - tS) * 0.5, z: 30, fl: 0.9, ry: 0, tilt: 0.02 * Math.sin(t) }; CP(c, { tod: 'day', hero: h });
  if (t < tS) { noAn(); for (let i = 0; i < 14; i++) c.mini(i, { p: [-9 + i * 1.4, 0, 24 - (i % 3)], ry: 0, a: 'cheer', e: 'surprised', s: i % 4 ? 0.95 : 0.62 }); pan(c, [-12, 4, 58], [-8, 5, 54], [0, 8, 30], null, 52, 0, tS); cardAt(c, t7, '🎈 1783 · IRMÃOS MONTGOLFIER · PALHA E LÃ', { b: '#ffd21f', y: 70, size: 46 }); }
  else { animals(c, h.x, h.y, h.z); bask(c, h, { yaw: 0.15, d: 4.2, h: 1.1, up: 0.35, f: 46, t0: tS, to: { d: 3.6 } }); let s = ''; if (t > tO) s += '🐑 '; if (t > tP) s += '🦆 '; if (t > tG) s += '🐓'; if (s) bigAt(c, tO, s, { y: 160, size: 130 }); if (t > tO) c.sfx('pop', tO, 0.5); c.sfx('pop', tP, 0.5); c.sfx('pop', tG, 0.5); }
};
SHOTS.b18 = (c) => {
  const t = c.t; noAn(); const tO = at(c, 'a Olívia subia'), tV = at(c, 'vigiar o céu'), tS = at(c, 'Se o granizo'); hide(c, ['olivia']); const h = { x: 0, y: 1 + t * 3.2, z: 24, fl: 0.9, straw: true, tilt: 0.02 * Math.sin(t) };
  CP(c, { tod: 'dawn', hero: h, balloons: 0, lamp: 0.5 }); crew(c, h, { ry: 0.2, a: t > tS ? 'lookaround' : 'idle', e2: 'happy' });
  if (t < tO) pan(c, [-20, 3, 56], [-16, 5, 52], [0, 8, 20], [0, 14, 20], 54, 0, tO); else if (t < tS) { bask(c, h, { yaw: 0.4, d: 4.0, h: 1.45, up: 0.2, t0: tO, t1: tS, to: { d: 3.5 } }); title(c, '👀 VIGIA DO CÉU', tV, { bg: '#1d9a8a' }); } else { bask(c, h, { yaw: PI - 0.5, d: 6.5, h: 2.0, up: 1.2, f: 52, t0: tS }); }
};

// ================= O PREÇO =================
SHOTS.b19 = (c) => {
  const t = c.t; noAn(); const tB = at(c, 'Balão não tem'), tE = at(c, 'Ele vai'), tA = at(c, 'só escolhe a altura'), tC = at(c, 'E em cada altura'); hide(c, ['olivia']);
  const hi = t < tC ? { x: -14 + t * 2.4, y: 46, z: 40 } : { x: lerp(14, -16, prog(t, tC + 0.6, c.dur + 1)), y: lerp(46, 22, ease.io(prog(t, tC, tC + 1.4))), z: 40 }; if (t >= tC) hi.x = lerp(-14 + tC * 2.4, -22, ease.i(prog(t, tC, c.dur + 0.5)));
  const h = { ...hi, fl: t > tC ? 0.15 : 0.6, straw: true, tilt: 0.04 * Math.sin(t * 1.4) }; CP(c, { tod: 'day', hero: h }); crew(c, h, { ry: 0.2, a: t < tB ? 'idle' : 'shrug', e2: 'worried' });
  if (t < tB) { bask(c, h, { yaw: 0.3, d: 4.4, h: 1.5, up: 0.3 }); title(c, '⚠️ MAS TEM UM PORÉM', 0.2, { bg: '#d62828' }); }
  else if (t < tE - 0.1) { bask(c, h, { yaw: 0.2, d: 3.6, h: 1.5, up: 0.2, f: 44 }); stampAt(c, tB, '🚫 SEM VOLANTE', { top: 110, size: 100 }); }
  else { pan(c, [0, 30, 112], [0, 28, 108], [0, 36, 40], [0, 34, 40], 50, tE - 0.1, c.dur); arrow(c, 960, 60, 1, '💨 VENTO ALTO', '#ffd21f', tE); if (t > tC) arrow(c, 960, 800, -1, 'VENTO BAIXO 💨', '#7ff0ff', tC + 0.3); if (t > tA && t < tC) cardAt(c, tA, '↕️ O PILOTO SÓ ESCOLHE A ALTURA', { b: '#ffd21f', y: 790, size: 46 }); }
};
SHOTS.b20 = (c) => {
  const t = c.t; noAn(); const tS = at(c, 'Lá embaixo'), tH = at(c, 'não tem horta'), tA = at(c, 'e o ar depende'), tN = at(c, 'Ninguém queria'); hide(c, ['samira', 'cadu']); const [X, Y] = CAP_SUB; CP(c, { zone: 'sub', dim: 0.6, beam: 0.4 });
  S0(c, 'cadu', [X + 0.6, Y, 1.4], -0.2, t > tN ? 'tired' : 'lookup', 'sad'); S0(c, 'samira', [X - 0.8, Y, 1.2], 0.2, 'idle', 'worried', { hold: 'light' }); for (let i = 0; i < 12; i++) c.mini(i, { p: [X - 7 + (i * 37 % 14), Y, -5 + (i * 53 % 40) / 10], ry: i, a: i % 2 ? 'tired' : 'floor', e: 'tired', s: i % 4 ? 0.95 : 0.62 });
  if (t < tA) { pan(c, [X - 1, Y + 1.8, 6.6], [X - 0.6, Y + 1.7, 5.4], [X - 0.1, Y + 1.15, 1], null, 48, 0, tA); let s = []; if (t > tS) s.push('☀️❌'); if (t > tH) s.push('🥬❌'); if (s.length) bigAt(c, tS, s.join('  '), { y: 160, size: 110 }); }
  else if (t < tN) { pan(c, [X + 3, Y + 1.6, 6], [X + 2, Y + 1.5, 5.4], [X, Y + 6.5, 0], null, 60, tA, tN); cardAt(c, tA + 0.1, '🌬️ O AR SÓ ENTRA PELOS DUTOS', { b: '#7ff0ff', y: 830 }); }
  else { pan(c, [X + 7, Y + 5, 11], [X + 5, Y + 4.4, 10], [X, Y + 1, 0], null, 54, tN, c.dur); stampAt(c, tN + 0.2, '😮‍💨 ABRIGO, NÃO CASA', { top: 110, size: 84, color: '#cfe0ff' }); }
};
SHOTS.b21 = (c) => {
  const t = c.t; noAn(); const tR = at(c, 'a porta só fecha'), tT = at(c, 'Todo mundo achava'), tN = at(c, 'Ninguém imaginava'); hide(c, ['firmino', 'cadu', 'olivia']); CP(c, { tod: 'dusk', lamp: 1, torch: 1, door: 0 });
  c.track('firmino', [{ t: 0, p: [0.0, 0, -22.4], ry: 0.15, a: 'talk', e2: 'neutral' }]); if (t > tT) { S(c, 'cadu', -1.3, -20.4, PI - 0.5, 'idle', 'happy'); S(c, 'olivia', 1.5, -20.2, PI + 0.5, 'idle', 'happy'); } else hide(c, ['firmino']);
  if (t < tT) { c.frame('firmino', { yaw: 0.1, d: 3.7, h: 1.95, f: 46, to: { d: 3.2 }, t1: tT }); if (t > tR) c.ui(card('📜 A PORTA SÓ FECHA QUANDO<br><span style="color:#ffd21f">A ÚLTIMA PESSOA ENTRAR</span>', { y: 60, b: '#ffd21f', s: pop(t, tR, 0.3) || 1 })); }
  else if (t < tN) pan(c, [5, 2.6, -14.5], [4.4, 2.4, -15.4], [0, 1.3, -22], null, 46, tT, tN); else { pan(c, [-1.5, 2, -17.5], [-0.6, 1.9, -20.2], [1.6, 1.6, -26], null, 48, tN, c.dur); vig(c, '40,0,0', prog(t, tN, c.dur)); c.sfx('dramatic', tN, 0.35); }
};

// ================= O BALÃO DE VIGIA =================
const H22 = (t, z0 = 60) => ({ x: 0, y: 62 + Math.sin(t * 0.7) * 0.4, z: z0, fl: 0.7, straw: true, tilt: 0.03 * Math.sin(t * 1.2) });
SHOTS.b22 = (c) => {
  const t = c.t; noAn(); const tV = at(c, 'A vila já tinha'), tS = at(c, 'E só lá em cima'), tE = at(c, 'ela ouviu'), tD = at(c, 'dentro do cesto'); hide(c, ['olivia', 'cadu']); const h = H22(t, 50); const pk = ease.oo(prog(t, tD, tD + 0.4));
  CP(c, { tod: 'dawn', hero: t < tV ? { ...h, y: 10 + t * 4 } : h, more: 1, lamp: 0.4 }); const H2 = t < tV ? { ...h, y: 10 + t * 4 } : h;
  crew(c, H2, t < tE ? { ry: 0.3, a: 'lookaround', e2: 'happy' } : { ry: 0.9, a: 'lookdown', e2: 'surprised' }); c.track('cadu', [{ t: 0, p: [h.x + 0.4, h.y - 0.6 + 1.1 * pk, h.z + 0.25], ry: 0, a: 'idle', e2: 'worried' }]); if (t < tS) c.CH.cadu.root.visible = false;
  if (t < tV) pan(c, [-22, 8, 96], [-18, 14, 90], [0, 16, 45], [0, 32, 45], 54, 0, tV); else if (t < tS) { pan(c, [18, 44, 76], [14, 38, 66], [0, 0, 0], null, 50, tV, tS); bigAt(c, tV + 0.3, '👥 300 PESSOAS', { y: 200 }); c.CH.olivia.root.visible = false; }
  else { bask(c, h, { yaw: 0.2, d: 4.0, h: 1.35, up: 0.3, t0: tS, to: { d: 3.1 } }); if (t > tE + 0.3) c.ui(`<div class="abs" style="left:1180px;top:640px;font-size:90px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000;transform:rotate(6deg) scale(${pop(t, tE + 0.3, 0.25) || 1})">ATCHIM! 🤧</div>`); c.sfx('cough', tE + 0.3, 0.7); }
};
SHOTS.b23 = (c) => {
  const t = c.t; noAn(); const tE = at(c, 'Ele só queria'), tA = at(c, 'Aí os dois'), tH = at(c, 'e o horizonte'); hide(c, ['olivia', 'cadu']); const h = H22(t, 50);
  CP(c, { tod: t < tH ? 'dawn' : 'storm', hero: h, more: 1, wall: t < tA ? undefined : 430 - t * 3, pigeon: { x: h.x + 0.98, y: h.y + 1.28, z: h.z + 0.72, ry: -0.3, s: 1.4 } });
  crew(c, h, t < tA ? { ry: 0.7, a: 'idle', e2: t < 1.6 ? 'angry' : 'smirk' } : { ry: t < tH ? PI * 0.55 : 0, a: t < tH ? 'idle' : 'panic', e2: 'scared' }, t < tA ? { ry: -0.5, a: 'shrug', e2: 'sad' } : { ry: t < tH ? -PI * 0.5 : 0, a: 'idle', e2: 'scared' });
  if (t < tA) { bask(c, h, { yaw: 0.1, d: 3.4, h: 1.4, up: 0.25, to: { d: 3.0 }, t1: tA }); title(c, '🕊️ BISCOITO', 0.6, { bg: '#b5733a' }); if (t > tE) cardAt(c, tE, '🌅 ELE SÓ QUERIA VER O SOL NASCER', { b: '#ffb040', y: 830, size: 44 }); }
  else if (t < tH) bask(c, h, { yaw: 0, d: 3.2, h: 1.4, up: 0.2, t0: tA, t1: tH, to: { d: 2.9 } });
  else { pan(c, [h.x - 5, h.y + 5, h.z - 14], [h.x - 4, h.y + 4.6, h.z - 12], [4, h.y + 6, 380], null, 58, tH, c.dur); stampAt(c, tH + 0.2, '😱 O HORIZONTE SUMIU', { top: 110, size: 90 }); c.sfx('boom', tH, 0.7); c.sfx('dramatic', tH, 0.5); }
};
SHOTS.b24 = (c) => {
  const t = c.t; noAn(); const tV = at(c, 'vinha na direção'), tE = at(c, 'E lá embaixo'), tN = at(c, 'Ninguém tinha visto'); hide(c, []); c.sfx('wind', 0, 0.5); c.sfx('boom', 0, 0.5);
  CP(c, { tod: t < tE ? 'storm' : 'dawn', more: 1, lamp: 0, wall: t < tE ? 330 - t * 14 : undefined, hail: t < tE ? 0 : 0 });
  if (t < tE) { pan(c, [30, 26, 60], [26, 22, 50], [0, 46, 300], null, 60, 0, tE); cardAt(c, tV, '⬇️ NA DIREÇÃO DO VALE', { b: '#ff5a5a', y: 820 }); c.shake(0.3); }
  else { pan(c, [0, 9, 34], [0, 7, 27], [-3, 4, -6], null, 50, tE, c.dur); CAP_HOUSES.forEach(([x, z], i) => { if (i !== 2 && i !== 5) { const q = c.proj([x, 9 + Math.sin(t * 2 + i) * 0.4, z]); if (t > tE + 0.2 + i * 0.3) c.ui(`<div class="abs" style="left:${q.x}px;top:${q.y}px;font-size:90px">💤</div>`); }; }); if (t > tN) stampAt(c, tN, '🚨 NINGUÉM VIU', { top: 110, size: 100 }); }
};
SHOTS.b25 = (c) => {
  const t = c.t; noAn(); const tA = at(c, 'Aí o Cadu olhou'), tP = at(c, 'Pombo-correio'), tR = at(c, 'A Olívia rasgou'), tG = at(c, 'granizo'); hide(c, ['olivia', 'cadu']); const h = H22(t, 70); const go = prog(t, c.dur - 1.0, c.dur);
  CP(c, { tod: 'storm', hero: h, more: 1, wall: 300 - t * 3, pigeon: { x: h.x + 0.98 + go * 1.5, y: h.y + 1.28 + go * 1.6, z: h.z + 0.72 - go * 3, ry: go > 0 ? PI : -0.3 + (t > tA && t < tR ? -0.4 : 0), s: 1.4, msg: t > tG, flap: go > 0 } });
  crew(c, h, t < tA ? { ry: 2.9, a: 'shout', e2: 'scared' } : t < tR ? { ry: 0.6, a: 'idle', e2: 'worried' } : { ry: 0.5, a: 'write', e2: 'neutral', hold: 'cloth' }, { ry: t < tA ? 2.6 : 0.6, a: t < tA ? 'shout' : 'idle', e2: t < tA ? 'scared' : t < tP ? 'surprised' : 'happy' });
  if (t < tA) bask(c, h, { yaw: 2.2, d: 4.2, h: 1.6, up: 0.5 }); else if (t < tP) { const bx = h.x + 0.98, by = h.y + 1.3; c.cam([{ t: tA, p: [bx + 0.9, by + 0.35, h.z + 2.0], l: [bx - 0.1, by + 0.1, h.z + 0.5], f: 40 }, { t: tP, p: [bx + 0.7, by + 0.3, h.z + 1.7], l: [bx - 0.1, by + 0.1, h.z + 0.5], f: 40 }]); } else bask(c, h, { yaw: 0.3, d: 3.5, h: 1.4, up: 0.25, t0: tP, to: { d: 3.0 } });
  if (t > tP && t < tR) title(c, '🏠 SEMPRE VOLTA PRA CASA', tP, { bg: '#b5733a', size: 64 }); if (t > tG) c.ui(`<div class="abs" style="left:0;right:0;margin:0 auto;width:max-content;top:30px;transform:rotate(-2deg) scale(${pop(t, tG, 0.3) || 1});background:#f6ecd2;border:6px solid #b59a6a;padding:8px 50px;color:#7a1a1a;font-weight:900;font-size:72px;white-space:nowrap">GRANIZO. DESÇAM.</div>`); if (go > 0) c.sfx('whoosh', c.dur - 1, 0.5); vig(c, '0,0,20', 0.6);
};
SHOTS.b26 = (c) => {
  const t = c.t; noAn(); const tS = at(c, 'A doutora Samira'), tT = at(c, 'tocou o sino'), tQ = at(c, 'Quase trezentas'); hide(c, ['samira']); const [bx, bz] = CAP_SINO; const [px] = CAP_POMBAL;
  const u = ease.io(prog(t, 0, tS - 0.4)); CP(c, { ...STM, more: 1, torch: 1, door: 0, wall: 280 - t * 8, bell: t > tT ? 1 : 0, pigeon: t < tS ? { x: lerp(-6, px - 1, u), y: lerp(16, 2.2, u), z: lerp(26, -19.5, u), ry: PI - 0.3, s: 2.2, flap: true, msg: true, rx: 0.2 } : { x: bx + 1.15, y: 3.65, z: bz, ry: 0.3, s: 1.5 } });
  c.track('samira', [{ t: 0, p: [px - 1, 0, -20.6], ry: 0.2, a: 'lookup', e2: 'surprised' }, { t: tS, p: [bx + 0.3, 0, bz + 1.2], ry: 0.2, a: 'idle', e2: 'surprised', hold: 'cloth', over: { rsx: 1.2, rel: 1.4, hx: 0.3 } }, { t: tT, p: [bx + 0.15, 0, bz + 0.75], ry: 0.3, a: 'shout', e2: 'scared', over: { rsx: 2.4 + 0.4 * Math.sin(t * 8), rel: 0.2, rsz: 0.1 } }]);
  if (t < tS) { const z = lerp(26, -19.5, u), x = lerp(-6, px - 1, u), y = lerp(16, 2.2, u); c.camSet([x + 1.8, y + 0.9, z + 4.2], [x, y + 0.1, z - 2], 48); cardAt(c, 0.3, '🕊️ MENSAGEM URGENTE', { b: '#ffd21f', y: 80 }); c.sfx('whoosh', 0.1, 0.5); }
  else if (t < tQ - 0.1) { pan(c, [bx + 2.2, 1.9, bz + 5.4], [bx + 1.8, 1.9, bz + 4.8], [bx + 0.3, 1.9, bz], null, 48, tS, tQ); for (let k = 0; k < 4; k++) c.sfx('ding', tT + k * 0.7, 0.8); }
  else { runIn(c, 110, tQ - 1.2, 5.5); pan(c, [12, 11, 8], [8, 8.5, 2], [0, 1, -20], null, 54, tQ - 0.1, c.dur); stampAt(c, tQ + 0.2, '🏃 PRA DENTRO DA PEDRA!', { top: 110, size: 84, color: '#ffd21f' }); c.sfx('footsteps', tQ, 0.6); } vig(c, '0,0,20', 0.5);
};

// ================= A FUMAÇA =================
SHOTS.b27 = (c) => {
  const t = c.t; noAn(); const tE = at(c, 'E o vento empurrava'), tF = at(c, 'Aí o Seu Firmino'), tV = at(c, 'E a Olívia viu'), tC = at(c, 'ia pro lado'); hide(c, ['firmino', 'olivia', 'cadu']); const h = { x: 0, y: 58, z: 110 + t * 1.6, fl: 0.6, straw: true, tilt: 0.06 * Math.sin(t * 1.4) }; const [fx, fz] = CAP_FOGO;
  CP(c, { ...STM, more: 1, torch: 1, hero: h, wall: 300 - t * 3, signal: prog(t, tF + 0.8, tF + 1.6), smokeDir: [-0.15, -1] });
  crew(c, h, t < tV ? { ry: PI - 0.4, a: 'panic', e2: 'scared' } : { ry: PI - 0.6, a: 'point', e2: 'surprised' }, { ry: PI - 0.2, a: t < tV ? 'panic' : 'idle', e2: t < tV ? 'scared' : 'surprised' }); c.track('firmino', [{ t: 0, p: [fx - 2.2, 0, fz + 1.2], ry: 2.0, a: 'crouch', e2: 'worried' }, { t: tF + 1.4, p: [fx - 2.4, 0, fz + 1.4], ry: 0.2, a: 'cheer', e2: 'scared' }]);
  if (t < tE) { bask(c, h, { yaw: PI - 0.5, d: 4.2, h: 1.5, up: 0.4 }); bigAt(c, 0.2, '298 / 300', { y: 180, color: '#ff6a6a', glow: 'rgba(255,90,90,.6)' }); }
  else if (t < tF) { pan(c, [26, 60, 62], [26, 60, 64], [0, 60, 125], null, 58, tE, tF); arrow(c, 960, 160, 1, '💨 PRA LONGE DA VILA', '#ff8a80', tE); }
  else if (t < tV) { pan(c, [fx - 6, 2.4, fz + 9], [fx - 5, 2.4, fz + 8], [fx - 1, 2.2, fz], null, 48, tF, tV); c.sfx('crackle', tF + 1, 0.6); title(c, '🔥 FOGUEIRA DE SINAL', tF + 0.9, { bg: '#e07a1a', size: 64 }); }
  else if (t < tC - 0.5) bask(c, h, { yaw: PI - 0.3, d: 3.6, h: 1.4, up: 0.2, t0: tV });
  else { pan(c, [27, 11, -2], [25, 11, -5], [4, 7, -24], null, 52, tC - 0.5, c.dur); arrow(c, 900, 160, 1, '💨 A FUMAÇA VOLTA PRA VILA', '#7dff9a', tC); }
  vig(c, '0,0,20', 0.6);
};
SHOTS.b28 = (c) => {
  const t = c.t; noAn(); const tP = at(c, 'Ela parou'), tD = at(c, 'o balão desceu'), tV = at(c, 'voltar pra casa'), tG = at(c, 'Com o gelo'); hide(c, ['olivia', 'cadu']); const u = ease.io(prog(t, tD, tD + 2.0)); const z = 120 - Math.max(0, t - tD - 0.8) * 9;
  const h = { x: 0, y: lerp(58, 16, u), z, fl: t < tP + 0.3 ? 0.6 : 0.05, straw: true, tilt: 0.07 * Math.sin(t * 1.8) }; const wz = t < tD ? 260 : Math.max(z + 46, 200 - (t - tD) * 12); CP(c, { ...STM, more: 1, hero: h, wall: wz, hail: t > tG - 1 ? 1 : 0, hailAt: [0, z + 32], ice: 0, signal: 1, smokeDir: [-0.15, -1], torch: 1 });
  crew(c, h, t < tP ? { ry: 0.6, a: 'pointup', e2: 'surprised' } : { ry: t > tG - 0.1 ? PI + 0.25 : 0.3, a: t > tG - 0.1 ? 'panic' : 'lookaround', e2: t > tG - 0.1 ? 'scared' : 'angry' }, { ry: t > tG - 0.1 ? PI + 0.25 : 0.1, a: t > tG - 0.1 ? 'panic' : 'idle', e2: 'scared' });
  if (t < tD) { bask(c, h, { yaw: 0.3, d: 3.8, h: 1.5, up: 0.4, f: 48 }); cardAt(c, 0.3, '💨 VENTO BAIXO = DIREÇÃO CONTRÁRIA', { b: '#7dff9a', y: 70, size: 46 }); }
  else if (t < tG - 0.1) { pan(c, [34, 26, 70], [30, 20, 60], [0, 46, 118], [0, 20, 100], 56, tD, tG); if (t > tV) title(c, '🏠 VOLTANDO PRA CASA', tV, { bg: '#3a8a3a' }); }
  else { c.camSet([h.x - 2.4, h.y + 1.9, h.z - 7.2], [h.x + 0.3, h.y + 1.7, h.z + 1], 56); c.shake(0.6); c.sfx('boom', tG, 0.8); c.sfx('crash', tG + 0.6, 0.5); } vig(c, '0,0,20', 0.5);
};
SHOTS.b29 = (c) => {
  const t = c.t; noAn(); const tR = at(c, 'A roda de pedra'), tL = at(c, 'Lá dentro'), tA = at(c, 'ainda não'), tF = at(c, 'Falta gente'); hide(c, ['olivia', 'cadu', 'firmino']); const ld = prog(t, 0, 0.9); const h = { x: 0.5, y: lerp(5, 0.05, ease.i(ld)), z: 27, fl: 0, straw: true, tilt: ld < 1 ? 0.12 : 0, flat: prog(t, 0.9, 2.6) };
  const d = lerp(0.36, 0.42, 0.5 + 0.5 * Math.sin(t * 3)); CP(c, { ...STM, more: 1, hero: h, wall: Math.max(70, 95 - t * 3), door: d, torch: 1, hail: 0.5, hailAt: [0, 52], signal: 1, smokeDir: [-0.15, -1] });
  const J = 1.5; if (t < J) crew(c, h, { ry: PI, a: 'panic', e2: 'scared' }, { ry: PI, a: 'panic', e2: 'scared' }); else { const s = (t - J) * 4.6; c.track('olivia', [{ t: 0, p: [-0.9, 0, 24.5 - s], ry: PI, a: 'run', e2: 'scared' }, { t: 60, p: [-0.9, 0, 24.5 - s], ry: PI, a: 'run', e2: 'scared' }]); c.track('cadu', [{ t: 0, p: [0.7, 0, 23.8 - s], ry: PI, a: 'run', e2: 'scared' }]); for (const n of ['olivia', 'cadu']) { const A = runPose(t * 13); c.CH[n].pose(A, { name: 'scared', eye: 1.25, lid: 0, tilt: -0.25, pr: 0.5, mouth: 'wide', mw: 1 }); } }
  firmHold(c, d, t > tA ? 'angry' : 'worried', { ...PUSH, hy: t > tA ? -1.0 : 0 });
  if (t > tL - 0.3) for (let i = 0; i < 12; i++) c.mini(i, { p: [(i % 2 ? 1 : -1) * 0.95, 0, -27.9 - Math.floor(i / 2) * 0.95], ry: 0, a: i % 2 ? 'panic' : 'shout', e: 'scared', s: i % 4 ? 0.9 : 0.62 });
  if (t < tR) { pan(c, [3.6, 2.2, 13], [3.2, 2.0, 6], [0, 4.2, 27], [0, 2.0, 20], 56, 0, tR); cardAt(c, 1.2, '📏 50 METROS ATÉ A PORTA', { b: '#ff5a5a', y: 70 }); c.sfx('crash', 0.8, 0.6); c.shake(0.4); }
  else if (t < tL) pan(c, [-2.2, 1.9, -17.5], [-1.6, 1.8, -19.5], [0.2, 1.4, -26], null, 46, tR, tL);
  else if (t < tA) { pan(c, [0, 2.35, -35.2], [0, 2.3, -34.4], [-0.2, 1.1, -26], null, 56, tL, tA); stampAt(c, tL + 0.4, '😱 FECHA, FIRMINO!', { top: 110, size: 92 }); }
  else { pan(c, [-1.3, 1.75, -21.4], [-1.1, 1.7, -22.4], [-0.45, 1.45, -26], null, 42, tA, c.dur); stampAt(c, tF, '✋ FALTA GENTE', { top: 110, size: 110, color: '#ffd21f' }); }
  vig(c, '0,0,20', 0.6);
};
const runPose = (ph) => { const s = Math.sin(ph), k = Math.cos(ph); return { hipY: 0.88 - 0.07 * Math.abs(s), lean: 0.3, roll: 0, twist: 0.2 * s, hx: 0, hy: 0, hz: 0, lsx: -0.9 * s, rsx: 0.9 * s, lel: 1.5, rel: 1.5, lsz: 0.2, rsz: 0.2, lhx: s, rhx: -s, lkn: 1.9 * Math.max(0, k), rkn: 1.9 * Math.max(0, -k) }; };
SHOTS.b30 = (c) => {
  const t = c.t; noAn(); const tS = at(c, 'e segurou'), tC = at(c, 'O Cadu passou'), tO = at(c, 'A Olívia passou'), tF = at(c, 'E a porta se fechou'), tU = at(c, 'um segundo'); hide(c, ['olivia', 'cadu', 'firmino']);
  const D0 = 0.3; const d = t < tF ? D0 + 0.015 * Math.sin(t * 9) : lerp(D0, 1, ease.i(prog(t, tF, tU + 0.1))); CP(c, { ...STM, more: 1, wall: lerp(60, 4, prog(t, 0, tU)), door: d, torch: 1, hail: 1, hailAt: [0, lerp(34, 0, prog(t, 0, tF))], ice: t > tU ? 0.6 : 0 });
  if (t < tF + 0.1) firmHold(c, d, t < tS ? 'worried' : 'angry'); else c.track('firmino', [{ t: 0, p: [-0.9, 0, -27.4], ry: 0.6, a: 'idle', e2: 'tired' }, { t: tU + 0.4, p: [-0.9, 0, -27.8], ry: PI - 0.5, a: 'idle', e2: 'happy' }]);
  const run = (n, t1, x, zEnd) => c.track(n, [{ t: 0, p: [x, 0, -24 + (t1 + 0.1) * 5.2], ry: PI, a: 'run', e2: 'scared' }, { t: t1 + 0.1, p: [x, 0, -24], ry: PI, a: 'run', e2: 'scared' }, { t: t1 + 0.1 + (-24 - zEnd) / 5.2, p: [x + 0.1, 0, zEnd], ry: PI, a: 'run', e2: 'scared' }, { t: t1 + 0.11 + (-24 - zEnd) / 5.2, p: [x + 0.1, 0, zEnd], ry: 0.2, a: 'tired', e2: 'scared' }]);
  run('cadu', tC, -0.72, -28.6); run('olivia', tO, -0.72, -30.0);
  if (t < tC - 0.1) { pan(c, [-1.6, 1.8, -20.4], [-1.25, 1.7, -21.8], [-0.1, 1.45, -26], null, 44, 0, tC); if (t > tS) { stampAt(c, tS, '💪 SEGUROU', { top: 110, size: 110, color: '#ffd21f' }); c.shake(0.7); c.sfx('crank', tS, 0.6); } }
  else { c.cam([{ t: tC - 0.1, p: [0.95, 2.2, -34.6], l: [-0.25, 1.25, -26], f: 56 }, { t: c.dur, p: [0.8, 2.1, -33.6], l: [-0.2, 1.25, -26], f: 56 }]); if (t > tC && t < tF) { c.ui(bigNum(t > tO ? '300 / 300' : '299 / 300', 960, 160, { size: 110, color: t > tO ? '#7dff9a' : '#ffd21f' })); } if (t > tF) { c.sfx('boom', tU, 0.9); c.sfx('crash', tU + 0.5, 0.7); if (t > tU) { c.shake(0.8 * (1 - prog(t, tU, tU + 1)) + 0.2); stampAt(c, tU + 0.2, '🚪 BUM!', { top: 110, size: 120 }); } } }
};
SHOTS.b31 = (c) => {
  const t = c.t; noAn(); const tQ = at(c, 'Quando a porta'), tB = at(c, 'e o balão'), tM = at(c, 'Mas na contagem'), tT = at(c, 'trezentos de trezentos'); hide(c, ['samira', 'firmino', 'olivia', 'cadu']);
  if (t < tQ) { const [X, Y] = CAP_SUB; CP(c, { zone: 'sub', dim: 0.5, beam: 0.2 }); S0(c, 'firmino', [X, Y, 2], 0, 'floor', 'tired'); S0(c, 'cadu', [X + 0.9, Y, 2.2], -0.3, 'floor', 'worried'); S0(c, 'olivia', [X - 1.0, Y, 2.1], 0.3, 'floor', 'worried'); for (let i = 0; i < 30; i++) c.mini(i, { p: [X - 8 + (i * 37 % 16), Y, -6 + (i * 53 % 60) / 10], ry: 0.3 * Math.sin(i), a: 'floor', e: i % 2 ? 'worried' : 'scared', s: i % 4 ? 0.95 : 0.62 }); pan(c, [X + 0.5, Y + 2.0, 8.0], [X + 0.2, Y + 1.8, 7.0], [X, Y + 0.9, 1], null, 48, 0, tQ); bigAt(c, 0.4, '⏱️ 4 HORAS', { y: 170 }); c.shake(0.25); c.sfx('boom', 0.2, 0.6); }
  else if (t < tM) { CP(c, { tod: 'day', more: 1, ice: 1, rags: [0, 12], door: 0 }); if (t < tB) pan(c, [0.6, 2.0, -30], [0.2, 2.2, -20], [0, 3, 10], null, 56, tQ, tB); else pan(c, [-7, 4, 22], [-5, 3.4, 20], [0, 0.6, 12], null, 48, tB, tM); hide(c, []); if (t < tB) tint(c, `rgba(255,255,255,${0.8 * (1 - prog(t, tQ, tQ + 0.8))})`); else cardAt(c, tB, '🎈💔 EM PEDAÇOS', { b: '#ff5a5a', y: 80 }); }
  else { CP(c, { tod: 'day', more: 1, ice: 1, door: 0, torch: 1, balloons: 0 }); S(c, 'samira', 0, -14, 0.1, 'idle', t > tT ? 'happy' : 'neutral', { hold: 'paper', over: { rsx: 1.1, rel: 1.3 } }); S(c, 'firmino', -1.7, -14.8, 0.2, t > tT ? 'cheer' : 'idle', 'happy'); S(c, 'olivia', 1.6, -14.8, -0.2, t > tT ? 'cheer' : 'idle', 'happy'); S(c, 'cadu', 0.9, -13.4, -0.1, t > tT ? 'cheer' : 'idle', 'happy'); for (let i = 0; i < 40; i++) c.mini(i, { p: [-7 + (i % 10) * 1.5, 0, -17 - Math.floor(i / 10) * 1.3], ry: 0, a: t > tT ? 'cheer' : 'idle', e: 'happy', s: i % 4 ? 0.95 : 0.62 });
    pan(c, [0.5, 2.6, -5.5], [0.3, 2.3, -7], [0, 1.6, -15], null, 48, tM, c.dur); if (t > tT) { bigAt(c, tT, '300 / 300 ✅', { y: 170, size: 150, color: '#7dff9a', glow: 'rgba(120,255,150,.6)' }); c.sfx('tada', tT, 0.6); c.sfx('cheer', tT + 0.2, 0.5); } }
};

// ================= FINAL =================
let PLQ = null;
function plaque(c) { if (!PLQ) { const T = c.THREE; const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 220; const x = cv.getContext('2d'); x.fillStyle = '#cdb48e'; x.fillRect(0, 0, 1024, 220); x.strokeStyle = '#7d6350'; x.lineWidth = 12; x.strokeRect(6, 6, 1012, 208); x.fillStyle = '#4a2f1e'; x.font = '900 120px Inter'; x.textAlign = 'center'; x.fillText('FALTA GENTE?', 512, 152); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; PLQ = new T.Mesh(new T.PlaneGeometry(3.4, 0.73), new T.MeshLambertMaterial({ map: tx })); PLQ.position.set(0, 3.35, -23.9); c.ENV.capadocia.g.add(PLQ); } PLQ.visible = true; }
for (const k of Object.keys(SHOTS)) { const f = SHOTS[k]; SHOTS[k] = (c) => { if (PLQ) PLQ.visible = false; f(c); }; }
SHOTS.b32 = (c) => {
  const t = c.t; noAn(); const tP = at(c, 'um pombo em cada'), tC = at(c, 'é o Cadu'), tE = at(c, 'E na pedra'), tF = at(c, 'falta gente'); hide(c, ['caduv']); CP(c, { tod: 'dawn', more: 1, balloons: 1, plant: 1, flock: { x: 4, y: 8, z: -4, n: 30, r: 9 }, door: 0, torch: 1, pigeon: { x: 4.05, y: 2.35, z: -8, ry: 0.2, s: 1.5, flap: t < tC + 0.5 } }); plaque(c);
  c.track('caduv', [{ t: 0, p: [4.7, 0, -8.1], ry: 0.1, a: 'idle', e2: 'happy', over: { rsx: 1.6, rel: 0.5, rsz: 0.25 } }]); for (let i = 0; i < 4; i++) c.mini(i, { p: [6.4 + i * 0.9, 0, -7.4 - (i % 2) * 0.8], ry: -0.4, a: 'cheer', e: 'happy', s: 0.62 });
  if (t < tP + 1.2) { pan(c, [-30, 26, -14], [-24, 32, -10], [20, 34, 110], null, 58, 0, tP + 1.2); title(c, '⏩ ANOS DEPOIS', 0.3, { bg: '#3a7a4a' }); }
  else if (t < tE) { pan(c, [5.6, 2.1, -2.8], [5.4, 2.0, -3.6], [5.0, 1.75, -8], null, 48, tP + 1.2, tE); if (t > tC) title(c, '🕊️ MESTRE DOS POMBOS', tC, { bg: '#8338ec', size: 66 }); }
  else { pan(c, [-1.5, 2.2, -14], [-0.4, 2.5, -18.6], [0, 2.5, -24], null, 48, tE, c.dur); if (t > tF) c.sfx('twinkle', tF, 0.5); }
};
SHOTS.b33 = (c) => {
  const t = c.t; noAn(); const tS = at(c, 'Sobreviveu porque'), tA = at(c, 'alguém perguntou'); hide(c, ['firmino', 'olivia', 'caduv', 'samira']); CP(c, { tod: 'dawn', more: 1, balloons: 1, plant: 1, door: 0, torch: 1, lamp: 0.6 }); plaque(c);
  S(c, 'firmino', 0, -20.6, 0.05, 'idle', 'happy'); S(c, 'olivia', -1.6, -20.2, 0.15, 'idle', 'happy'); S(c, 'caduv', 1.6, -20.2, -0.1, 'idle', 'happy'); S(c, 'samira', 3.0, -20.0, -0.2, 'idle', 'happy');
  if (t < tS) pan(c, [0, 9, -30 + 66], [0, 7, 22], [0, 5, -24], null, 50, 0, tS); else { pan(c, [0.6, 2.2, -12.5], [0.2, 2.1, -15.4], [0.2, 1.75, -22], null, 48, tS, c.dur); if (t > tA) cardAt(c, tA, 'ALGUÉM PERGUNTOU <span style="color:#ffd21f">QUEM FALTAVA</span>', { b: '#ffd21f', y: 60 }); }
};
SHOTS.b34 = (c) => {
  const t = c.t; noAn(); const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['firmino', 'olivia', 'caduv', 'samira']); CP(c, { tod: 'dawn', more: 1, balloons: 1, plant: 1, flock: { x: 0, y: 12, z: -6, n: 20, r: 9 }, lamp: 0.6, torch: 1 });
  S(c, 'olivia', -3.0, -2.4, 0.1, 'wave'); S(c, 'caduv', -1.7, -2.1, 0, 'wave'); S(c, 'firmino', -0.4, -2.2, -0.1, 'idle'); S(c, 'samira', 0.9, -2.5, -0.2, 'wave');
  c.cam([{ t: 0, p: [0, 2.4, 5.2], l: [0, 1.4, -2.4], f: 46 }, { t: c.dur, p: [0, 2.2, 4.3], l: [0, 1.4, -2.4], f: 46 }]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 }); c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
