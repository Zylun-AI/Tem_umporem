// LONGO: "E se a humanidade tivesse que recomeçar na Floresta Amazônica?" — palito, 1920x1080.
// Cenário novo: 'jungle' (engine/envs11.js): vila na beira do rio (clareira y=0, z 1..30), palafitas em z≈-3,5, rio para −z, trapiche em x=21,
// galpão da farinha em (-17,0,7), sumaúma em (-27,0,15), roça x 8..24 z 12..24, trilha livre na mata x −4..4 z 30..95.
// Também: farm (praga), market (mercado vazio), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  luana: { style: 'palito', ...P0, shirt: 0x2fa35a, trim: 0xffd21f, shorts: 0x2b3a55, hair: 'lia', scale: 0.96 },
  bene: { style: 'palito', ...P0, shirt: 0xe8e2d0, trim: 0x2a6ad6, shorts: 0x3a3a3a, hair: 'old', cap: 0xd6a31c },
  bruna: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2aa198, hair: 'lia', scale: 0.96 },
  caique: { style: 'palito', ...P0, shirt: 0xffd21f, trim: 0x2a6ad6, shorts: 0x2a6a3a, cap: 0x2a6ad6, scale: 0.66 },
  caiqueA: { style: 'palito', ...P0, shirt: 0xffd21f, trim: 0x2a6ad6, shorts: 0x2a6a3a, cap: 0x2a6ad6, scale: 1.0 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cards = (c, list, y = 90, b = '#7ab8ff') => list.forEach(([w, txt, x], i) => { const t0 = typeof w === 'number' ? w : c.at(w); if (c.t > t0) c.ui(card(txt, { x: x ?? (560 + i * 800), y, size: 46, b, s: pop(c.t, t0, 0.25) || 1 })); });
const at = (c, s) => c.at(s);
const NORMAL = -2.6;
const J = (c, p = {}) => { hideProps(); c.env('jungle', { water: NORMAL, ...p }); };
const gy = (c, x, z) => c.ENV.jungle.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, c.ENV.jungle.g.userData.H(x, z) + dy, z];
const TY = 2.4; // altura do chão na trilha da mata
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,80,30,.28);mix-blend-mode:multiply;box-shadow:inset 0 0 260px 90px rgba(40,25,10,.7);pointer-events:none"></div>`);
const dark = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 300px 140px rgba(0,0,10,${0.75 * k});pointer-events:none"></div>`);
// figurantes em volta de um ponto
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 2), z = Math.cos(a) * r * 0.8 + (o.cz ?? 9);
  const jump = o.jump ? Math.abs(Math.sin(c.t * 2.4 + i * 0.9)) * 0.5 : 0; c.mini((o.i0 || 0) + i, { p: [x, (o.y ?? gy(c, x, z)) + jump, z], ry: o.ry ?? Math.atan2((o.cx ?? 2) - x, (o.cz ?? 9) - z) + (o.dry ?? 0), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: 0.95 * (o.kids && i % 3 === 0 ? 0.65 : 1) }); } };
// porch da palafita k (JUNGLE_HOUSES): personagem em pé na varanda
const HOUSES = [[-8, -3.5, 0], [-1, -4, 0.05], [6, -3.6, -0.05], [13, -3.2, 0.1]];
const porch = (k, dx = 0) => { const [x, z] = HOUSES[k]; return [x + dx, 1.6, z - 2.3]; };

// ===== props do episódio =====
let PR = null;
function props(c) {
  if (PR) return PR; const T = c.THREE; const g = new T.Group(); c.scene.add(g);
  const lam = (col, o = {}) => new T.MeshLambertMaterial({ color: col, ...o });
  const box = (par, w, h, d, col, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), lam(col)); m.position.set(x, y, z); par.add(m); return m; };
  const sph = (par, r, col, x, y, z, s = [1, 1, 1]) => { const m = new T.Mesh(new T.SphereGeometry(r, 14, 10), lam(col)); m.position.set(x, y, z); m.scale.set(...s); par.add(m); return m; };
  // boto cor-de-rosa
  const boto = new T.Group(); g.add(boto); sph(boto, 0.5, 0xf2a0b4, 0, 0, 0, [1, 0.8, 2.4]); sph(boto, 0.16, 0xf2a0b4, 0, -0.05, 1.45, [1, 0.8, 2.2]); const fin = box(boto, 0.08, 0.4, 0.5, 0xe88aa0, 0, 0.45, -0.2); fin.rotation.x = -0.4;
  const tail = box(boto, 0.9, 0.08, 0.35, 0xe88aa0, 0, 0, -1.25); box(boto, 0.06, 0.06, 0.02, 0x111111, 0.22, 0.12, 0.95); box(boto, 0.06, 0.06, 0.02, 0x111111, -0.22, 0.12, 0.95);
  // pirarucu
  const fish = new T.Group(); g.add(fish); sph(fish, 0.3, 0x4a5a4a, 0, 0, 0, [0.8, 1, 3.6]); for (let i = 0; i < 6; i++) box(fish, 0.5, 0.36 - i * 0.03, 0.12, 0xc8402a, 0, 0, -0.35 - i * 0.12).scale.set(0.9, 1, 1); box(fish, 0.06, 0.5, 0.35, 0xb03020, 0, 0, -1.15); box(fish, 0.05, 0.05, 0.02, 0x111111, 0.2, 0.08, 0.95);
  // cobra
  const snake = new T.Group(); g.add(snake); const sp = []; for (let i = 0; i <= 20; i++) sp.push(new T.Vector3(Math.sin(i * 0.7) * 0.35, 0.06, -i * 0.09)); const sk = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp), 40, 0.05, 8, false), lam(0x6a8a2a)); snake.add(sk); sph(snake, 0.075, 0x5a7a22, 0, 0.08, 0.04, [1, 0.7, 1.4]);
  // forno de farinha (alguidar sobre base de barro)
  const forno = new T.Group(); g.add(forno); box(forno, 2.4, 0.8, 2.4, 0xa0603a, 0, 0.4, 0); const pl = new T.Mesh(new T.CylinderGeometry(1.15, 1.1, 0.12, 24), lam(0x4a4a4a)); pl.position.y = 0.86; forno.add(pl); const far = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.05, 24), lam(0xf0e0b0)); far.position.y = 0.93; forno.add(far);
  box(forno, 0.6, 0.4, 0.1, 0x1a1a1a, 0, 0.3, 1.2);
  // mandioca (raízes)
  const mand = new T.Group(); g.add(mand); const R = seeded(3); for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.CylinderGeometry(0.07, 0.03, 0.7, 7), lam(0x8a5a32)); m.rotation.set(PI / 2, R() * 3, 0); m.rotation.z = R() * 3; m.position.set((R() - 0.5) * 1.2, 0.1, (R() - 0.5) * 0.8); mand.add(m); }
  // pilha de toras de açacu
  const logs = new T.Group(); g.add(logs); for (let i = 0; i < 14; i++) { const row = i < 6 ? 0 : i < 11 ? 1 : 2; const k = row === 0 ? i : row === 1 ? i - 6 : i - 11; const l = new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 6, 10), lam(0xb89a6a)); l.rotation.z = PI / 2; l.position.set(0, 0.25 + row * 0.44, -1.25 + k * 0.5 + row * 0.25); logs.add(l); }
  // mosquiteiro sobre rede
  const net = new T.Group(); g.add(net); const hm = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 2.2, 12, 1, true, 0, PI), lam(0xd84a3a, { side: T.DoubleSide })); hm.rotation.z = PI / 2; hm.rotation.y = PI / 2; hm.position.y = 0.9; hm.scale.set(1, 1, 0.6); net.add(hm);
  const nm = new T.Mesh(new T.BoxGeometry(2.6, 1.6, 1.3), new T.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })); nm.position.y = 1.2; net.add(nm); for (const sx of [-1.4, 1.4]) box(net, 0.1, 2.2, 0.1, 0x6a4a2a, sx, 1.1, 0);
  // tronco marcado (trilha)
  const mark = new T.Group(); g.add(mark); const tr = new T.Mesh(new T.CylinderGeometry(0.45, 0.6, 14, 10), lam(0x6a5440)); tr.position.y = 7; mark.add(tr); const notch = box(mark, 0.25, 0.4, 0.05, 0xf2e2b0, 0, 1.5, 0.47); const notch2 = box(mark, 0.25, 0.4, 0.05, 0xf2e2b0, 0, 1.5, 0.47);
  // mancha de terra preta
  const tp = new T.Mesh(new T.CircleGeometry(3.2, 24), lam(0x1e1612)); tp.rotation.x = -PI / 2; tp.position.y = 0.03; g.add(tp);
  // rádio
  const radio = new T.Group(); g.add(radio); box(radio, 0.6, 0.35, 0.18, 0x8a3a2a, 0, 0, 0); box(radio, 0.22, 0.22, 0.02, 0x222222, -0.14, 0, 0.1); box(radio, 0.02, 0.5, 0.02, 0xaaaaaa, 0.22, 0.4, 0); box(radio, 0.1, 0.06, 0.02, 0xffd21f, 0.15, 0.08, 0.1);
  // vapor (rios voadores)
  const vap = []; for (let i = 0; i < 40; i++) { const m = new T.Mesh(new T.SphereGeometry(1, 10, 8), new T.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); g.add(m); vap.push([m, R() * 180 - 90, -150 - R() * 80, R()]); }
  PR = { g, boto, tail, fish, snake, forno, far, mand, logs, net, mark, notch2, tp, radio, vap }; return PR;
}
function hideProps() { if (!PR) return; for (const k of ['boto', 'fish', 'snake', 'forno', 'mand', 'logs', 'net', 'mark', 'tp', 'radio']) PR[k].visible = false; PR.vap.forEach(([m]) => m.visible = false); }
const show = (c, k, p, ry = 0, s = 1) => { const P = props(c); const o = P[k]; o.visible = true; o.position.set(...p); o.rotation.set(0, ry, 0); o.scale.setScalar(s); return o; };
const fireAt = (c, p) => { const f = c.PROPS.fire; f.visible = true; f.position.set(...p); f.scale.setScalar(1); c.glow([p[0], p[1] + 1, p[2]], 0xff9a40, 9); };
const vapor = (c, k = 1) => { const P = props(c); P.vap.forEach(([m, x, z, r], i) => { const u = ((c.t * 0.12 + r) % 1); m.visible = i < 40 * k; m.position.set(x + u * 6, 26 + u * 40, z); m.scale.set(8 + u * 14, 4 + u * 6, 8 + u * 14); m.material.opacity = 0.55 * Math.sin(u * PI); }); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tC = at(c, 'Essa é'), tQ = at(c, 'seiscentas'); c.sfx('wind', 0, 0.3); c.sfx('water', 0, 0.3); c.sfx('riser', 0.2, 0.3); c.sfx('boom', tQ, 0.5);
  J(c, { water: 0.2, tod: 'day', mist: 0.3 });
  if (t < tQ - 0.4) { c.cam([{ t: 0, p: [70, 40, -120], l: [0, 2, 5], f: 44 }, { t: tQ, p: [38, 18, -55], l: [0, 2, 5], f: 44 }]); c.chip(960, 90, '🌳 VILA SUMAÚMA', 'green', 0.5, 1e9); if (t > at(c, 'Floresta Amazônica')) big(c, 'AMAZÔNIA', at(c, 'Floresta Amazônica'), { y: 250, size: 110, color: '#7dff9a', glow: 'rgba(125,255,154,.6)' }); }
  else { c.cam([{ t: tQ - 0.4, p: [-1.2, 3.8, 15.8], l: [2, 1.9, 7], f: 50 }, { t: c.dur, p: [-1.0, 3.6, 15.0], l: [2, 1.9, 7], f: 50 }]); people(c, 30, { a: (i) => i % 3 ? 'idle' : 'wave', e: 'happy', kids: true, dry: PI, ry: 0, cx: 2, cz: 8 });
    c.track('luana', [{ t: 0, p: G(c, 2, 10), ry: 0, a: 'wave', e2: 'happy' }]); title(c, 'A CASA DE 600 PESSOAS', tQ + 0.1, { size: 78, bg: '#2a8a4a' }); }
};

SHOTS.b02 = (c) => {
  const t = c.t; const tP = at(c, 'um palmo'), tD = at(c, 'primeiro degrau'), tN = at(c, 'noite inteira'); c.sfx('wind', 0, 0.5); c.sfx('water', 0, 0.5); c.sfx('dramatic', tP, 0.5);
  const wy = lerp(0.2, 1.1, prog(t, 0, c.dur)); J(c, { tod: 'storm', water: wy, rain: 0.8 });
  if (t < tD - 0.3) { c.cam([{ t: 0, p: [-4.5, 2.2, -14], l: [-7, 0.5, -3.5], f: 46 }, { t: tD, p: [-5, 2.0, -12.5], l: [-7.5, 0.6, -3.5], f: 46 }]); big(c, '+1 PALMO POR HORA', tP, { y: 220, size: 100, color: '#ff6b4a', glow: 'rgba(255,107,74,.6)' }); }
  else { c.track('bene', [{ t: 0, p: porch(0, 0.8), ry: PI, a: 'lookdown', e2: 'worried' }]); c.cam([{ t: tD - 0.3, p: [-6.2, 3.4, -11.8], l: [-7.4, 2.3, -5.5], f: 44 }, { t: c.dur, p: [-6.6, 3.3, -11.0], l: [-7.4, 2.3, -5.6], f: 44 }]);
    c.tag([-8, 0.3 + wy, -6.6], '🌊 SUBINDO', 'red', tD, 1e9); if (t > tN) c.ui(card('🌧️ AINDA FALTA UMA NOITE DE CHUVA', { y: 90, size: 46, b: '#ff6b4a', s: pop(t, tN, 0.25) || 1 })); }
};

SHOTS.b03 = (c) => {
  const t = c.t; const tG = at(c, 'galpão da farinha'), tC = at(c, 'a comida do ano'), tV = at(c, 'voltar dois anos'); c.sfx('wind', 0, 0.4); c.sfx('heartbeat', tC, 0.5); c.sfx('whoosh', tV, 0.6);
  J(c, { tod: 'storm', water: 1.2 + 0.05 * Math.sin(t * 0.8), rain: 0.8 });
  if (t < tV - 0.2) { c.cam([{ t: 0, p: [-12.5, 3.8, -3.0], l: [-17, 2.6, 7], f: 46 }, { t: tV, p: [-13.5, 3.5, -1.8], l: [-17, 2.5, 7], f: 46 }]); c.tag([-17, 5.6, 4.6], '🌾 GALPÃO DA FARINHA', 'gold', tG, 1e9);
    if (t > tC) title(c, 'A COMIDA DO ANO INTEIRO', tC, { size: 76 }); }
  else { c.cam([{ t: tV - 0.2, p: [-13.5, 3.5, -1.8], l: [-17, 2.5, 7], f: 46 }, { t: c.dur, p: [-14, 30, -30], l: [-17, 1.0, 7], f: 60 }]); c.flash('#fff', clamp(1 - (t - tV) / 0.5) * 0.7); c.ui(stamp('⏪ 2 ANOS ANTES', { top: 420, size: 110, s: pop(t, tV, 0.3) || 1, rot: -3 })); }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tW = at(c, 'o trigo'), tA = at(c, 'o arroz'), tM = at(c, 'o milho'), tG = at(c, 'ficam cinza'); c.sfx('wind', 0, 0.5); [tW, tA, tM].forEach(q => c.sfx('pop', q, 0.5)); c.sfx('dramatic', tG, 0.6);
  hideProps(); c.env('farm', { cycle: 0.2, plant: 1, dead: clamp(prog(t, tW - 0.5, tG + 0.4)) });
  c.track('luana', [{ t: 0, p: [-1.5, 0, 9.0], ry: PI + 0.2, a: 'idle', e2: 'neutral' }, { t: tM, p: [-1.5, 0, 9.0], ry: PI + 0.2, a: 'think', e2: 'worried' }, { t: tG, p: [-1.5, 0, 9.0], ry: 0.3, a: 'idle', e2: 'scared' }]);
  c.cam([{ t: 0, p: [3, 2.6, 16], l: [0, 1.0, 2], f: 48 }, { t: c.dur, p: [2, 2.3, 13.5], l: [-1, 1.2, 4], f: 46 }]);
  title(c, '🦠 UMA PRAGA', at(c, 'praga misteriosa'), { size: 76, bg: '#6a3ad6' });
  cards(c, [['o trigo', '🌾 TRIGO', 460], ['o arroz', '🍚 ARROZ', 960], ['o milho', '🌽 MILHO', 1460]], 830, '#ff3b30');
  { const k = prog(t, tW, tG + 0.3); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;backdrop-filter:grayscale(${k.toFixed(2)})"></div>`); }
  if (t > tG) c.ui(stamp('CAMPOS CINZA', { top: 420, size: 100, s: pop(t, tG, 0.3) || 1 }));
};

SHOTS.b05 = (c) => {
  const t = c.t; const tP = at(c, 'meia dúzia'), tJ = at(c, 'justamente'); c.sfx('alarm', 0.2, 0.2); c.sfx('ding', tP, 0.5); c.sfx('hit', tJ, 0.6);
  hideProps(); c.env('market', { power: 1 });
  if (t < tP - 0.3) { for (let i = 0; i < 14; i++) { const z = 2 - ((t * 3 + i * 1.3) % 11); c.mini(i, { p: [(i % 2 ? 0.7 : -0.7), 0, z], ry: PI, a: 'run', e: 'scared' }); }
    c.cam([{ t: 0, p: [0.6, 2.0, 5.5], l: [0, 1.3, -9], f: 50 }, { t: tP, p: [0.6, 2.0, 4.5], l: [0, 1.3, -9], f: 50 }]); title(c, '🛒 MERCADOS VAZIOS', 0.3, { size: 72, bg: '#d62828' }); }
  else { c.camSet([0, 2.0, 6], [0, 1.4, -9], 50); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(8,10,20,.72)"></div>`);
    const L = ['🌾 TRIGO', '🍚 ARROZ', '🌽 MILHO', '🥔 BATATA', '🫘 SOJA', '🍬 CANA']; L.forEach((l, i) => { const s = pop(t, tP + i * 0.15, 0.25); const x = 380 + (i % 3) * 580, y = 260 + Math.floor(i / 3) * 230; const dead = t > tJ && i < 3;
      c.ui(`<div class="abs" style="left:${x}px;top:${y}px;transform:translate(-50%,0) scale(${s});background:${dead ? '#5a2020' : '#1f2a44'};border:5px solid ${dead ? '#ff3b30' : '#7ab8ff'};border-radius:24px;padding:22px 40px;font-weight:900;font-size:56px;color:#fff;white-space:nowrap">${l}${dead ? ' ❌' : ''}</div>`); });
    big(c, 'MEIA DÚZIA DE PLANTAS', tP, { y: 140, size: 84 }); }
};

SHOTS.b06 = (c) => {
  const t = c.t; const tV = at(c, 'maior variedade'), tA = at(c, 'Amazônia tem'), tD = at(c, 'dezesseis mil'); c.sfx('wind', 0, 0.4); c.sfx('riser', tV, 0.3); c.sfx('ding', tD, 0.6);
  J(c, { mist: 0.4 }); vapor(c, 0.4);
  c.cam([{ t: 0, p: [-120, 70, -260], l: [0, 10, -60], f: 46 }, { t: c.dur, p: [-60, 45, -160], l: [0, 5, 0], f: 46 }]);
  if (t > tV) c.ui(card('🌍 MAIOR VARIEDADE DE VIDA DO PLANETA', { y: 90, size: 46, b: '#7dff9a', s: pop(t, tV, 0.25) || 1 }));
  big(c, '16.000 ESPÉCIES DE ÁRVORES', tD, { y: 280, size: 96, color: '#7dff9a', glow: 'rgba(125,255,154,.6)' });
  if (t > tA - 0.2 && t < tD) c.chip(960, 870, '🌳 AMAZÔNIA', 'green', tA - 0.2, tD);
};

SHOTS.b07 = (c) => {
  const t = c.t; const tB = at(c, 'O Seu Benedito'), tD = at(c, 'A doutora'), tC = at(c, 'E o Caíque'); for (const x of [0.3, tB, tD, tC]) c.sfx('pop', x, 0.5);
  J(c, {});
  if (t < tB) { c.track('luana', [{ t: 0, p: G(c, -3, 9), ry: 0.3, a: 'point', e2: 'happy', hold: 'book' }]); c.frame('luana', { yaw: 0.35, d: 3.4, h: 1.45, f: 46, to: { d: 2.9 } }); c.chip(1300, 500, '🔬 LUANA · BIÓLOGA', 'green', 0.3, 1e9); }
  else if (t < tD) { c.track('bene', [{ t: 0, p: [21, 0.33, -8], ry: 0.6, a: 'idle', e2: 'happy', hold: 'machete' }]); c.frame('bene', { yaw: 0.5, d: 3.4, h: 1.45, f: 46, to: { d: 2.9 }, t0: tB }); c.chip(1300, 500, '🎣 SEU BENEDITO · PESCADOR', 'gold', tB, 1e9); }
  else if (t < tC) { c.track('bruna', [{ t: 0, p: G(c, 4, 12), ry: 0.4, a: 'idle', e2: 'happy', hold: 'bandage' }]); c.frame('bruna', { yaw: 0.3, d: 3.2, h: 1.45, f: 46, to: { d: 2.8 }, t0: tD }); c.chip(1300, 500, '🩺 DRA. BRUNA · MÉDICA', 'blue', tD, 1e9); }
  else { const tb = at(c, 'um boto'); c.track('caique', [{ t: 0, p: [20.5, 0.33, -8.5], ry: PI + 0.3, a: t > tb ? 'point' : 'wave', e2: 'happy' }]); c.frame('caique', { yaw: 0.6, d: 3.0, h: 0.9, f: 46, to: { d: 2.6 }, t0: tC }); c.chip(1300, 500, '🐬 CAÍQUE · 10 ANOS', 'red', tC, 1e9); }
};

SHOTS.b08 = (c) => {
  const t = c.t; const tQ = at(c, 'quente'), tP = at(c, 'se perde'), tI = at(c, 'toda árvore'); c.sfx('crickets', 0, 0.4); c.sfx('heartbeat', tP, 0.4);
  J(c, { mist: 0.8 });
  if (t < tP) { c.track('luana', [{ t: 0, p: [0.2, TY, 50], ry: 0, a: 'walk', e2: 'worried' }, { t: tP, p: [0.2, TY, 50 + tP * 0.9], ry: 0, a: 'walk', e2: 'worried' }]); c.frame('luana', { yaw: 0.25, d: 4.2, h: 1.3, up: 0.4, f: 50 }); }
  else { c.track('luana', [{ t: 0, p: [0.2, TY, 50 + tP * 0.9], ry: 0, a: 'lookaround', e2: 'scared' }]); c.frame('luana', { yaw: PI - 0.3, d: 6, h: 1.3, up: 3.5, f: 50, t0: tP, to: { d: 9, up: 6 } }); }
  if (t > tQ) cards(c, [['quente', '🌡️ QUENTE', 460], ['úmida', '💧 ÚMIDA', 960], ['escura', '🌑 ESCURA', 1460]], 90, '#ffd21f');
  if (t > tP) big(c, '⏱️ 10 MINUTOS', tP, { y: 280, size: 110, color: '#ff6b4a', glow: 'rgba(255,107,74,.6)' });
  dark(c, 0.5);
};

SHOTS.b09 = (c) => {
  const t = c.t; const tR = at(c, 'regra número um'), tS = at(c, 'sozinho'), tM = at(c, 'marca o caminho'), tF = at(c, 'facão'); c.sfx('ding', tR, 0.6); c.sfx('hit', tF, 0.5);
  J(c, { mist: 0.5 }); show(c, 'mark', [2.4, TY, 46], -PI / 2);
  const cut = t > tF; props(c).notch2.visible = cut;
  c.track('bene', [{ t: 0, p: [1.4, TY, 46.2], ry: PI / 2, a: t > tM && t < tF + 0.6 ? 'tinker' : 'talk', e2: 'neutral', hold: 'machete' }]);
  c.track('caique', [{ t: 0, p: [0.0, TY, 44.8], ry: 0.9, a: 'idle', e2: 'happy' }]);
  c.track('luana', [{ t: 0, p: [-0.6, TY, 46.6], ry: 1.4, a: 'idle', e2: 'neutral' }]);
  c.cam([{ t: 0, p: [-2.2, 4.6, 50.5], l: [1.3, 3.7, 45.6], f: 46 }, { t: c.dur, p: [-1.6, 4.4, 49.5], l: [1.6, 3.7, 45.6], f: 42 }]);
  title(c, '☝️ REGRA NÚMERO UM', tR, { size: 72, bg: '#2a6ad6' });
  if (t > tS) cards(c, [['sozinho', '🚫 NUNCA SOZINHO', 560], ['marca o caminho', '🪓 MARCA NOS TRONCOS', 1360]], 860, '#ffd21f');
};

// ================= VANTAGENS =================
SHOTS.b10 = (c) => {
  const t = c.t; const tA = at(c, 'açaí'), tP = at(c, 'O pirarucu'), tD = at(c, 'dois metros'); c.sfx('water', 0, 0.4); c.sfx('splash', tP, 0.6); c.sfx('ding', tD, 0.6);
  J(c, {});
  if (t < tP - 0.3) { c.cam([{ t: 0, p: [-22, 4, -3], l: [-31, 8, 7], f: 44 }, { t: tP, p: [-23, 3.6, -1.5], l: [-31, 8.5, 7], f: 44 }]);
    cards(c, [['açaí', '🫐 AÇAÍ', 380], ['castanha', '🌰 CASTANHA', 760], ['cupuaçu', '🥥 CUPUAÇU', 1160], ['cheio de peixe', '🐟 PEIXE', 1540]], 90, '#7dff9a'); }
  else { const lift = ease.o(prog(t, tP, tP + 0.8)); show(c, 'fish', [21.0, -2.4 + lift * 2.9, -9.6], PI / 2 + 0.2);
    props(c).fish.rotation.z = Math.sin(t * 9) * 0.12 * (1 - lift * 0.6);
    c.track('bene', [{ t: 0, p: [20.6, 0.33, -8.4], ry: PI, a: 'carryidle', e2: 'happy' }]); c.track('caique', [{ t: 0, p: [21.5, 0.33, -7.2], ry: PI - 0.4, a: 'cheer', e2: 'surprised' }]);
    c.cam([{ t: tP - 0.3, p: [25.5, 2.4, -13.5], l: [21, 0.9, -9], f: 46 }, { t: c.dur, p: [25, 2.3, -13], l: [21, 1.0, -9], f: 44 }]);
    title(c, '🐟 PIRARUCU', tP, { size: 72, bg: '#2a8a4a' }); big(c, '> 2 METROS', tD, { y: 260, size: 120 }); }
};

SHOTS.b11 = (c) => {
  const t = c.t; const tV = at(c, 'veneno'), tE = at(c, 'espremer'), tF = at(c, 'farinha'); c.sfx('crackle', 0, 0.4); c.sfx('error', tV, 0.4); c.sfx('tada', tF, 0.5);
  J(c, {});
  if (t < tV - 0.2) { c.track('luana', [{ t: 0, p: G(c, 14, 11.2), ry: PI, a: 'crouch', e2: 'happy' }]); show(c, 'mand', G(c, 14, 10.2)); c.cam([{ t: 0, p: [11, 3.0, 6.5], l: [15, 1.7, 13], f: 46 }, { t: tV, p: [11.5, 2.8, 7.2], l: [15, 1.7, 13], f: 44 }]); c.chip(960, 90, '🌱 MANDIOCA: CRESCE ATÉ EM TERRA FRACA', 'green', 0.3, 1e9); }
  else { show(c, 'forno', G(c, 4, 6)); show(c, 'mand', G(c, 5.7, 4.6), 0.5); fireAt(c, G(c, 4, 7.15)); c.PROPS.fire.scale.setScalar(0.5);
    c.track('bene', [{ t: 0, p: G(c, 4.0, 4.4), ry: 0, a: t > tF ? 'cheer' : 'wipe', e2: t > tV + 1 ? 'happy' : 'neutral', hold: 'pan' }]); c.track('caique', [{ t: 0, p: G(c, 2.3, 4.8), ry: 0.7, a: 'idle', e2: 'surprised' }]);
    c.cam([{ t: tV - 0.2, p: [6.5, 2.9, 0.4], l: [4.0, 1.4, 5.2], f: 46 }, { t: c.dur, p: [6.0, 2.7, 1.2], l: [4.0, 1.4, 5.2], f: 44 }]);
    if (t > tV) c.ui(card('☠️ MANDIOCA BRAVA = VENENO', { y: 90, size: 46, b: '#ff3b30', s: pop(t, tV, 0.25) || 1 })); if (t > tE) c.ui(card('ESPREMER ➜ COZINHAR', { y: 840, size: 46, b: '#ffd21f', s: pop(t, tE, 0.25) || 1 }));
    if (t > tF) title(c, 'FARINHA!', tF, { size: 84, bg: '#d6a31c', top: 230 }); }
};

SHOTS.b12 = (c) => {
  const t = c.t; const tS = at(c, 'um segredo'), tT = at(c, 'terra preta de'), tP = at(c, 'Povos indígenas'), tC = at(c, 'colheita boa'); c.sfx('pop', tS, 0.4); c.sfx('ding', tT, 0.6); c.sfx('tada', tC, 0.5);
  J(c, { plant: t > tC - 0.5 ? 1 : 0.55 }); show(c, 'tp', G(c, 16, 17, 0.06)); props(c).tp.rotation.set(-PI / 2 - 0.08, 0, 0);
  c.track('luana', [{ t: 0, p: G(c, 16, 15.2), ry: -1.2, a: t < tT ? 'kneel' : t < tC ? 'point' : 'cheer', e2: t < tT ? 'surprised' : 'happy' }]);
  if (t < tP) c.cam([{ t: 0, p: [10.6, 3.4, 12.2], l: [16, 2.1, 16.0], f: 48 }, { t: tP, p: [11.2, 3.3, 12.8], l: [16, 2.1, 16.0], f: 46 }]);
  else c.cam([{ t: tP, p: [10, 7, 6], l: [16, 1.5, 18], f: 50 }, { t: c.dur, p: [9, 6, 8], l: [16, 1.5, 18], f: 50 }]);
  if (t > tT) title(c, '🟫 TERRA PRETA DE ÍNDIO', tT, { size: 72, bg: '#4a2a1a' });
  if (t > tP) cards(c, [['carvão', '🔥 CARVÃO', 560], ['restos de comida', '🍂 RESTOS DE COMIDA', 1360]], 860, '#ffd21f');
  if (t > tP && t < at(c, 'carvão')) c.chip(960, 860, 'HÁ SÉCULOS', 'gold', tP, 1e9);
};

SHOTS.b13 = (c) => {
  const t = c.t; const tL = at(c, 'centenas de litros'), tR = at(c, 'rios voadores'), tB = at(c, 'boa parte do Brasil'); c.sfx('wind', 0, 0.4); c.sfx('ding', tL, 0.5); c.sfx('whoosh', tR, 0.6);
  J(c, { mist: 0.3 }); vapor(c, prog(t, 0, tR) * 0.6 + 0.4);
  c.cam([{ t: 0, p: [40, 20, -40], l: [-20, 40, -180], f: 50 }, { t: c.dur, p: [30, 26, -60], l: [-60, 55, -200], f: 50 }]);
  big(c, '💧 CENTENAS DE LITROS POR DIA', tL, { y: 860, size: 70, color: '#7ad8ff', glow: 'rgba(120,216,255,.6)' });
  if (t > tR) title(c, '☁️ RIOS VOADORES', tR, { size: 80, bg: '#2a6ad6' });
  if (t > tB) c.ui(card('🌧️ CHUVA PRA BOA PARTE DO BRASIL', { y: 260, size: 44, b: '#7ad8ff', s: pop(t, tB, 0.25) || 1 }));
};

SHOTS.b14 = (c) => {
  const t = c.t; const tF = at(c, 'festa'), tB = at(c, 'um boto'); c.sfx('tada', tF, 0.4); c.sfx('splash', tB + 0.4, 0.7); c.sfx('cheer', tB + 0.6, 0.5);
  J(c, { tod: 'dusk', power: 1 });
  if (t < tB - 0.3) { fireAt(c, G(c, 2, 7)); people(c, 34, { a: (i) => i % 2 ? 'dance' : 'clap', e: 'happy', kids: true, cx: 2, cz: 7, r0: 2.6, jump: true });
    c.cam([{ t: 0, p: [10, 4.0, 0], l: [2, 1.8, 8], f: 48 }, { t: tB, p: [8, 3.4, 1], l: [2, 1.8, 8], f: 46 }]); title(c, '🎉 PRIMEIRO ANO', 0.2, { size: 72, bg: '#d6a31c' }); }
  else { const u = t < tB - 0.2 ? 0 : ((t - tB + 0.2) / 1.3) % 1; const bo = show(c, 'boto', [15.5, NORMAL - 0.8 + Math.sin(u * PI) * 3.6, -16.5 + u * 4.0], 0); bo.rotation.x = lerp(-0.7, 0.8, u); bo.visible = u > 0 && u < 1;
    c.track('caique', [{ t: 0, p: [20.6, 0.33, -10.8], ry: -2.2, a: t > tB + 0.5 ? 'point' : 'idle', e2: t > tB + 0.5 ? 'surprised' : 'happy' }]);
    c.cam([{ t: tB - 0.3, p: [24.5, 2.0, -11.5], l: [18, 0.4, -9.5], f: 46 }, { t: c.dur, p: [24.5, 1.9, -11.0], l: [18, 0.2, -9.5], f: 44 }]);
    if (t > tB + 0.6) title(c, '🐬 UM BOTO COR-DE-ROSA!', tB + 0.6, { size: 72, bg: '#e85a8a' }); }
};

// ================= PREÇO =================
SHOTS.b15 = (c) => {
  const t = c.t; const tM = at(c, 'malária'), tQ = at(c, 'mosquiteiro'), tC = at(c, 'manga comprida'), tF = at(c, 'fim da tarde'); c.sfx('buzz', 0, 0.5); c.sfx('dramatic', tM, 0.5); c.sfx('pop', tQ, 0.5);
  J(c, { tod: 'dusk', power: 1 });
  const ms = []; const R = seeded(9); for (let i = 0; i < 40; i++) { const x = 300 + R() * 1300 + Math.sin(t * 7 + i) * 30, y = 200 + R() * 500 + Math.cos(t * 9 + i * 2) * 25; ms.push(`<div class="abs" style="left:${x}px;top:${y}px;width:10px;height:6px;border-radius:5px;background:#111"></div>`); }
  if (t < tQ - 0.3) { c.track('bruna', [{ t: 0, p: G(c, -2, 8), ry: 0.2, a: 'talk', e2: 'worried' }]); c.frame('bruna', { yaw: 0.3, d: 3.4, h: 1.45, f: 46, to: { d: 3.0 } }); c.ui(ms.join('')); title(c, '🦟 MALÁRIA', tM, { size: 80 }); }
  else { show(c, 'net', G(c, 0, 10), 0.2); c.track('bruna', [{ t: 0, p: G(c, -1.8, 9.4), ry: 0.9, a: 'point', e2: 'happy' }]); c.track('caique', [{ t: 0, p: G(c, 1.9, 9.0), ry: -0.7, a: 'idle', e2: 'happy' }]);
    c.cam([{ t: tQ - 0.3, p: [1.5, 2.9, 3.6], l: [0, 1.7, 9.8], f: 48 }, { t: c.dur, p: [1.2, 2.7, 4.4], l: [0, 1.7, 9.8], f: 46 }]);
    cards(c, [['mosquiteiro', '🛏️ MOSQUITEIRO', 560], ['manga comprida', '👕 MANGA COMPRIDA', 1360]], 90, '#7ab8ff'); if (t > tF) c.chip(960, 880, '🌆 FIM DA TARDE = MAIS PICADAS', 'red', tF, 1e9); }
};

SHOTS.b16 = (c) => {
  const t = c.t; const tC = at(c, 'tem cobra'), tB = at(c, 'Bota e lanterna'); c.sfx('crickets', 0, 0.5); c.sfx('dramatic', tC, 0.5); c.sfx('ding', tB, 0.5);
  J(c, { tod: 'night', mist: 0.4 }); show(c, 'snake', [0.9, TY, 55], 0.4, 2);
  c.track('bene', [{ t: 0, p: [-0.6, TY, 51.5], ry: 0.25, a: 'hold', e2: 'neutral', hold: 'light' }]); c.track('caique', [{ t: 0, p: [-1.6, TY, 50.6], ry: 0.4, a: 'idle', e2: 'scared' }]);
  c.torch([-0.4, TY + 1.4, 51.8], [0.9, TY, 55], 160);
  c.cam([{ t: 0, p: [3.6, TY + 2.1, 49.4], l: [-0.6, TY + 0.9, 52.6], f: 50 }, { t: c.dur, p: [3.3, TY + 2.0, 49.8], l: [-0.6, TY + 0.9, 52.6], f: 48 }]);
  title(c, '🐍 TEM COBRA', tC, { size: 78 });
  if (t > tB) cards(c, [['Bota e lanterna', '🥾 BOTA', 660], ['Bota e lanterna', '🔦 LANTERNA', 1260]], 860, '#ffd21f');
};

SHOTS.b17 = (c) => {
  const t = c.t; const tR = at(c, 'uma régua'), tQ = at(c, 'quem manda'); c.sfx('water', 0, 0.4); c.sfx('ding', tQ, 0.6);
  J(c, { water: -1.6 });
  c.track('bene', [{ t: 0, p: [21.0, 0.33, -10.8], ry: PI - 0.3, a: t < tQ - 0.3 ? 'lookdown' : 'idle', e2: t < tQ - 0.3 ? 'neutral' : 'smirk' }]);
  if (t < tQ - 0.3) { c.cam([{ t: 0, p: [16.8, 1.9, -14.0], l: [21.4, 1.0, -11.6], f: 54 }, { t: tQ, p: [17.1, 1.8, -14.3], l: [21.4, 0.9, -11.6], f: 52 }]); c.tag([21.95, 1.0, -12.3], '📏 RÉGUA DO RIO', 'white', tR, 1e9); }
  else { c.frame('bene', { yaw: 0.5, d: 3.8, h: 1.7, f: 46, t0: tQ - 0.3, to: { d: 3.4 } }); title(c, '🌊 QUEM MANDA É O RIO', tQ, { size: 76, bg: '#2a6ad6' }); }
};

// ================= CTA =================
SHOTS.b18 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); c.sfx('pop', 0.3, 0.5); c.sfx('click', tI + 1.1, 0.8); c.sfx('ding', tI + 1.15, 0.6);
  J(c, {});
  const jy = Math.max(0, Math.sin(t * 2.2)) * 0.35; c.track('caique', [{ t: 0, p: G(c, 1.4, 8), ry: -0.15, a: t < tI ? 'wave' : 'cheer', e2: 'happy', y: jy }]);
  c.track('bene', [{ t: 0, p: G(c, 3.0, 7.6), ry: -0.3, a: 'wave', e2: 'happy' }]);
  c.cam([{ t: 0, p: [2.2, 2.4, 13.5], l: [2.2, 1.7, 7.5], f: 44 }, { t: c.dur, p: [2.2, 2.4, 12.8], l: [2.2, 1.7, 7.5], f: 44 }]);
  subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tS = at(c, 'sobem e descem'), tM = at(c, 'Em Manaus'), tT = at(c, 'trinta metros'), tX = at(c, 'pior seca'); c.sfx('dramatic', tP, 0.6); c.sfx('ding', tT, 0.5); c.sfx('hit', tX, 0.5);
  const cyc = t > tS ? Math.sin((t - tS) * 1.6) : 0; J(c, { water: lerp(NORMAL, 0.6, (cyc + 1) / 2 * (t > tS ? 1 : 0)) + (t > tS ? 0 : 0) });
  if (t < tM - 0.2) { c.cam([{ t: 0, p: [34, 9, -26], l: [6, 0, -2], f: 46 }, { t: tM, p: [32, 8, -24], l: [6, 0, -2], f: 46 }]); title(c, '⚠️ TEM UM PORÉM', tP, { size: 100 }); if (t > tS) c.chip(960, 880, '⬆️ SOBE E DESCE TODO ANO ⬇️', 'blue', tS, 1e9); }
  else { c.cam([{ t: tM - 0.2, p: [34, 9, -26], l: [6, 0, -2], f: 46 }, { t: c.dur, p: [33, 8.6, -25], l: [6, 0, -2], f: 46 }]); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(8,10,20,.6)"></div>`);
    c.ui(card('📍 RIO NEGRO · MANAUS', { y: 60, size: 50, b: '#ffd21f' }));
    const bar = (x, h, col, lab, val, t0) => { const k = ease.o(prog(t, t0, t0 + 0.8)); c.ui(`<div class="abs" style="left:${x}px;top:${880 - h * k}px;width:260px;height:${h * k}px;background:${col};border-radius:14px 14px 0 0"></div><div class="abs" style="left:${x - 70}px;top:${820 - h * k}px;width:400px;text-align:center;font-weight:900;font-size:64px;color:#fff;opacity:${k};text-shadow:0 4px 0 #000">${val}</div><div class="abs" style="left:${x - 70}px;top:900px;width:400px;text-align:center;font-weight:900;font-size:42px;color:#fff;opacity:${k}">${lab}</div>`); };
    bar(560, 560, '#2a8ad6', 'CHEIA 2021', '30 m', tT - 0.2); if (t > tX - 0.3) bar(1100, 225, '#d6872a', 'SECA 2024', '≈ 12 m', tX - 0.3); }
};

SHOTS.b20 = (c) => {
  const t = c.t; const tR = at(c, 'A régua'), tA = at(c, 'O Seu Benedito avisa'), tN = at(c, 'essa não é normal'); c.sfx('wind', 0, 0.5); c.sfx('water', 0, 0.5); c.sfx('dramatic', tN, 0.6);
  const wy = lerp(-0.6, 1.0, prog(t, 0, tA)); J(c, { tod: 'storm', water: wy, rain: 1 });
  if (t < tA - 0.2) { c.cam([{ t: 0, p: [18, 1.6, -15.5], l: [21.9, 0.2, -12.3], f: 44 }, { t: tA, p: [18.3, 1.7, -15], l: [21.9, 0.4, -12.3], f: 42 }]); if (t > tR) c.chip(960, 90, '📏 A RÉGUA SUMIU', 'red', tR, 1e9); }
  else { c.track('bene', [{ t: 0, p: porch(1, -1.0), ry: PI + 0.3, a: t > tN ? 'shout' : 'talk', e2: 'worried' }]); c.frame('bene', { yaw: 0.3, d: 3.8, h: 1.75, f: 46, t0: tA - 0.2, to: { d: 3.4 } });
    if (t < tN) c.chip(960, 90, '🏠 PALAFITA: AGUENTA CHEIA NORMAL', 'blue', tA, tN); else title(c, '⚠️ ESSA NÃO É NORMAL', tN, { size: 80 }); }
};

// ================= CLÍMAX =================
SHOTS.b21 = (c) => {
  const t = c.t; const tA = at(c, 'Agora, aconteceu'), tE = at(c, 'A água entra'), tG = at(c, 'o galpão da farinha'), tC = at(c, 'a comida do ano'); c.sfx('boom', 0.1, 0.5); c.sfx('wind', 0, 0.6); c.sfx('water', tE, 0.7); c.sfx('alarm', tG, 0.3);
  const wy = lerp(1.3, 1.75, prog(t, 0, c.dur)); J(c, { tod: 'storm', water: wy, rain: 1, power: 1 });
  if (t < tE - 0.2) { c.cam([{ t: 0, p: [8, 7, -24], l: [0, 1.5, -3], f: 46 }, { t: tE, p: [6, 6, -21], l: [0, 1.5, -3], f: 46 }]); c.shake(0.15); title(c, 'A NOITE DA TEMPESTADE', 0.2, { size: 72, bg: '#1f2a44' }); }
  else if (t < tG - 0.2) { c.track('luana', [{ t: 0, p: porch(2, 0.6), ry: PI, a: 'panic', e2: 'scared' }]); c.cam([{ t: tE - 0.2, p: [7.5, 3.6, -11.5], l: [6, 1.6, -5.8], f: 46 }, { t: tG, p: [7.2, 3.4, -10.8], l: [6, 1.6, -5.8], f: 44 }]); c.tag([6, 2.2, -6.4], '🌊 ÁGUA NO ASSOALHO', 'red', tE, 1e9); }
  else { c.cam([{ t: tG - 0.2, p: [-12.5, 4.2, -3.5], l: [-17, 2.5, 6.5], f: 46 }, { t: c.dur, p: [-13, 4.0, -2.2], l: [-17, 2.5, 6.5], f: 44 }]); c.tag([-17, 5.6, 4.6], '🌾 GALPÃO DA FARINHA', 'gold', tG, 1e9); if (t > tC) title(c, 'A COMIDA DO ANO INTEIRO', tC, { size: 72 }); }
  dark(c, 0.6);
};

SHOTS.b22 = (c) => {
  const t = c.t; const tT = at(c, 'toneladas'), tL = at(c, 'virou lama'), tE = at(c, 'o rio não espera'); c.sfx('wind', 0, 0.5); c.sfx('ouch', tL + 0.5, 0.5); c.sfx('dramatic', tE, 0.5);
  J(c, { tod: 'storm', water: 1.7, rain: 1 });
  for (let i = 0; i < 6; i++) { const z = 34 + ((t * 0.7 + i * 1.7) % 10); c.mini(i, { p: [(i % 2 ? 0.8 : -0.8), gy(c, 0, z), z], ry: 0, a: 'carry', e: 'tired' }); }
  const slip = t > tL + 0.3; c.track('luana', [{ t: 0, p: [0.3, TY, 33.4], ry: 0.1, a: slip ? 'fall' : 'carry', e2: slip ? 'hurt' : 'tired', hold: 'bag' }]);
  c.cam([{ t: 0, p: [2.6, TY + 2.4, 28.5], l: [0, TY + 1.0, 37], f: 46 }, { t: c.dur, p: [2.4, TY + 2.2, 29.2], l: [0, TY + 1.0, 37], f: 44 }]);
  if (t > tT) big(c, 'TONELADAS DE FARINHA', tT, { y: 200, size: 90 }); if (t > tL) c.ui(stamp('LAMA', { top: 420, size: 110, s: pop(t, tL, 0.3) || 1 }));
  dark(c, 0.6);
};

SHOTS.b23 = (c) => {
  const t = c.t; const tL = at(c, 'o Caíque lembra'), tM = at(c, 'em Manaus'), tB = at(c, 'boiando'), tF = at(c, 'São os flutuantes'); c.sfx('ding', tL, 0.6); c.sfx('whoosh', tM, 0.5); c.sfx('tada', tF, 0.5);
  if (t < tM - 0.2) { J(c, { tod: 'storm', water: 1.7, rain: 1, power: 1 }); c.track('caique', [{ t: 0, p: porch(3, -0.6), ry: PI, a: t > tL + 0.5 ? 'pointup' : 'think', e2: t > tL + 0.5 ? 'surprised' : 'worried' }]); c.frame('caique', { yaw: 0.25, d: 2.6, h: 0.95, f: 46, to: { d: 2.3 } }); if (t > tL + 0.5) big(c, '💡', tL + 0.5, { x: 1500, y: 300, size: 160 }); dark(c, 0.5); }
  else { J(c, { tod: 'day', water: 0.4, float: 3, canoes: false }); c.cam([{ t: tM - 0.2, p: [24, 5, -40], l: [4, 1, -20], f: 46 }, { t: c.dur, p: [20, 4, -36], l: [4, 1, -20], f: 46 }]); sepia(c);
    c.chip(960, 90, '📍 MANAUS (LEMBRANÇA)', 'white', tM, 1e9); if (t > tB) title(c, '🏠 CASA QUE BOIA', tB, { size: 76, bg: '#2a6ad6', top: 180 }); if (t > tF) c.ui(card('FLUTUANTES', { y: 860, size: 60, b: '#ffd21f', s: pop(t, tF, 0.25) || 1 })); }
};

SHOTS.b24 = (c) => {
  const t = c.t; const tA = at(c, 'açacu'), tP = at(c, 'uma pilha'), tE = at(c, 'nova escola'); c.sfx('wind', 0, 0.4); c.sfx('ding', tA, 0.6); c.sfx('pop', tP, 0.5);
  J(c, { tod: 'storm', water: 1.7, rain: 1, power: 1 }); show(c, 'logs', G(c, -8, 27));
  if (t < tP - 0.3) { c.track('bene', [{ t: 0, p: G(c, -6.4, 24.4), ry: PI - 0.5, a: t > tA ? 'point' : 'idle', e2: 'surprised' }]); c.track('caique', [{ t: 0, p: G(c, -4.4, 25.2), ry: -1.2, a: 'idle', e2: 'happy' }]); c.frame('bene', { yaw: -0.4, d: 3.4, h: 1.4, f: 46, to: { d: 3.0 } });
    if (t > tA) c.ui(card('🪵 AÇACU: MADEIRA QUE BOIA', { y: 90, size: 46, b: '#ffd21f', s: pop(t, tA, 0.25) || 1 })); }
  else { c.track('bene', [{ t: 0, p: G(c, -5.0, 24.6), ry: -0.6, a: 'point', e2: 'happy' }]); c.cam([{ t: tP - 0.3, p: [-2.5, 5.0, 20.0], l: [-8, 2.8, 27], f: 46 }, { t: c.dur, p: [-3, 4.8, 20.8], l: [-8, 2.8, 27], f: 44 }]); c.tag([-8, 4.4, 27], 'TORAS DA NOVA ESCOLA', 'gold', tP, 1e9); }
  dark(c, 0.5);
};

SHOTS.b25 = (c) => {
  const t = c.t; const tC = at(c, 'A vila inteira corre'), tA = at(c, 'amarram as toras'), tS = at(c, 'de mão em mão'), tR = at(c, 'Cada corda'), tSu = at(c, 'sumaúma'); c.sfx('wind', 0, 0.5); c.sfx('hit', tA, 0.4); c.sfx('hit', tA + 0.5, 0.4); c.sfx('ding', tSu, 0.5);
  const rs = prog(t, tS - 0.5, tR + 1.0); J(c, { tod: 'storm', water: 1.7, rain: 1, power: 1, raft: 1, raftSacks: rs, ropes: t > tR - 0.3 });
  const RF = c.ENV.jungle.g.userData.raft; const ryy = RF.position.y + 0.36;
  for (let i = 0; i < 8; i++) { const onRaft = i >= 4; const x = -19.2 + (i % 4) * 1.4; c.mini(i, { p: [x, onRaft ? ryy : 1.8, onRaft ? 2.6 : 5.0], ry: PI, a: (Math.floor(c.t * 2 + i) % 2) ? 'carry' : 'carryidle', e: 'worried' }); }
  if (t < tR - 0.3) { c.cam([{ t: 0, p: [-12.6, 5.0, -6.8], l: [-17, 2.4, 3], f: 48 }, { t: tR, p: [-13, 4.8, -6.0], l: [-17, 2.4, 3], f: 46 }]); if (t > tS) c.chip(960, 90, '🤝 DE MÃO EM MÃO', 'gold', tS, 1e9); }
  else { c.cam([{ t: tR - 0.3, p: [-6, 9, -4], l: [-22, 3, 9], f: 52 }, { t: c.dur, p: [-5, 10, -6], l: [-23, 4, 9], f: 52 }]); c.tag([-27, 6, 15], '🌳 SUMAÚMA', 'green', tR, 1e9); }
  dark(c, 0.5);
};

SHOTS.b26 = (c) => {
  const t = c.t; const tM = at(c, 'De madrugada'), tS = at(c, 'sobe junto'), tN = at(c, 'Quando o sol'), tF = at(c, 'sequinha'); c.sfx('water', 0, 0.6); c.sfx('riser', tS - 0.5, 0.4); c.sfx('cheer', tN + 0.4, 0.7); c.sfx('tada', tF, 0.5);
  const day = t > tN - 0.2; const wy = lerp(1.7, 2.8, prog(t, 0, tN)); J(c, { tod: day ? 'dawn' : 'storm', rain: day ? 0 : 1, water: wy, raft: 1, raftSacks: 1, ropes: true, power: day ? 0 : 1, mist: day ? 0.5 : 0 });
  if (!day) { c.cam([{ t: 0, p: [-12.6, 5.2, -7], l: [-17, 2.4, 3], f: 48 }, { t: tN, p: [-13, 5.6, -7.5], l: [-17, 3.0, 3], f: 48 }]); if (t > tS) title(c, '⬆️ SOBE JUNTO COM O RIO', tS, { size: 72, bg: '#2a8a4a' }); dark(c, 0.5); }
  else { const R = c.ENV.jungle.g.userData.raft; const ry = R.position.y + 0.38; for (let i = 0; i < 8; i++) c.mini(i, { p: [-19.4 + (i % 4) * 1.2, ry + Math.abs(Math.sin(t * 3 + i)) * 0.15, 1.6 + Math.floor(i / 4) * 1.2 + 1.0], ry: PI - 0.4, a: 'cheer', e: 'happy' });
    c.cam([{ t: tN - 0.2, p: [-12.6, 5.4, -7.5], l: [-17, ry, 2], f: 48 }, { t: c.dur, p: [-13, 5.0, -6.8], l: [-17, ry + 0.4, 2], f: 46 }]); if (t > tF) title(c, '🌾 A FARINHA ESTÁ SECA!', tF, { size: 76, bg: '#d6a31c' }); }
};

// ================= FINAL =================
SHOTS.b27 = (c) => {
  const t = c.t; const tA = at(c, 'Os anos passam'), tR = at(c, 'o rádio traz'), tS = at(c, 'sementes que resistem'); c.sfx('pad', 0, 0.4); c.sfx('radio', tR, 0.5); c.sfx('tada', tS, 0.5);
  J(c, { water: -0.8, float: 3, ropes: true });
  if (t < tR - 0.3) { c.cam([{ t: 0, p: [26, 9, -40], l: [2, 1, -18], f: 46 }, { t: tR, p: [20, 7, -36], l: [2, 1, -18], f: 46 }]); if (t > tA) c.chip(960, 90, '📅 OS ANOS PASSAM', 'white', tA, 1e9); c.tag([4, 3.6, -21], '🏠 FLUTUANTES', 'gold', 0.6, 1e9); }
  else { show(c, 'radio', G(c, 2.6, 8.0, 0.95), -0.3); c.track('luana', [{ t: 0, p: G(c, 1.6, 9.0), ry: 0.8, a: t > tS ? 'cheer' : 'lookdown', e2: t > tS ? 'happy' : 'neutral' }]); c.track('bruna', [{ t: 0, p: G(c, 3.4, 9.6), ry: -0.9, a: t > tS ? 'clap' : 'idle', e2: 'happy' }]);
    c.cam([{ t: tR - 0.3, p: [2.6, 2.6, 4.5], l: [2.4, 1.85, 9], f: 46 }, { t: c.dur, p: [2.6, 2.5, 5.2], l: [2.4, 1.85, 9], f: 44 }]); c.tag([2.6, 2.1, 8.0], '📻', 'white', tR, 1e9);
    if (t > tS) title(c, '🌱 SEMENTES RESISTENTES', tS, { size: 76, bg: '#2a8a4a' }); }
};

SHOTS.b28 = (c) => {
  const t = c.t; const tV = at(c, 'volta pras cidades'), tF = at(c, 'fica'), tC = at(c, 'o Caíque, agora adulto'); c.sfx('pad', 0, 0.4); c.sfx('ding', tF, 0.4);
  J(c, { water: -1.2, float: 3, ropes: true });
  if (t < tC - 0.2) { for (let i = 0; i < 8; i++) c.mini(i, { p: [20.6 + (i % 2) * 0.8, 0.33, -2 - i * 1.2], ry: PI, a: 'walk', e: 'happy' }); people(c, 16, { a: 'wave', e: 'happy', cx: 18, cz: 6, r0: 2, dr: 2, ry: PI, i0: 10 });
    c.cam([{ t: 0, p: [10, 4, 12], l: [21, 0.5, -6], f: 46 }, { t: tC, p: [11, 4, 10], l: [21, 0.5, -6], f: 46 }]); if (t > tF) title(c, '❤️ MUITA GENTE FICA', tF, { size: 72, bg: '#2a8a4a' }); }
  else { c.track('caiqueA', [{ t: 0, p: [21.0, 0.33, -10.8], ry: PI - 0.4, a: 'lookdown', e2: 'happy' }]); c.frame('caiqueA', { yaw: 0.6, d: 3.4, h: 1.45, f: 46, t0: tC - 0.2, to: { d: 3.0 } }); c.chip(960, 90, '📏 CAÍQUE · O GUARDA DA RÉGUA', 'gold', tC, 1e9); }
};

SHOTS.b29 = (c) => {
  const t = c.t; const tR = at(c, 'viver no ritmo'); c.sfx('pad', 0, 0.5); c.sfx('tada', tR, 0.4);
  J(c, { tod: 'dusk', power: 1, float: 3, ropes: true, water: -0.5, mist: 0.2 });
  c.cam([{ t: 0, p: [60, 30, -90], l: [0, 4, -5], f: 44 }, { t: c.dur, p: [45, 22, -70], l: [-4, 5, 0], f: 44 }]);
  if (t > tR) title(c, '🌊 VIVER NO RITMO DO RIO', tR, { bg: '#d6a31c', size: 88 });
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};

SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Aguentaria'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  hideProps(); c.env('outro');
  const w = t > tB;
  [['luana', -3.0, 0.3], ['bruna', -1.0, 0.1], ['bene', 1.0, -0.1], ['caique', 3.0, -0.3]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 12.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 11.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">VIVER NO MEIO DA AMAZÔNIA?</div>`);
    ['AGUENTO 🌳', 'NEM PENSAR 🦟'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#ff6b4a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
