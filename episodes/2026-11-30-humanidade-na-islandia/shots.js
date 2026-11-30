// LONGO: "E se a humanidade tivesse que recomeçar na Islândia?" — palito, 1920x1080.
// Cenário novo: 'volcano' (engine/envs12.js): vila na Islândia. Rua x −4..4 (z −6..24), casas em VOLC_HOUSES, estufas em x −14/−4/6 z=−12,
// piscina quente (−24,16), usina (30,−30), píer x=12 z 24..46, barcos (16,*,32/41), fenda z=−95, lava (frente até z=−19), mangueiras até z=−15.
// Também: street (fim do combustível), house (frio), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  sofia: { style: 'palito', ...P0, shirt: 0xd23c2a, trim: 0xffd21f, shorts: 0x2b3a55, hair: 'lia', scale: 0.96 },
  joa: { style: 'palito', ...P0, shirt: 0x2f5fa5, trim: 0xf2c230, shorts: 0x2f5fa5, hair: 'old', cap: 0xf2c230 },
  livia: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2aa198, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  lelo: { style: 'palito', ...P0, shirt: 0xf2c230, trim: 0x2a6ad6, shorts: 0x2a3a6a, cap: 0x3a9a5a, scale: 0.66 },
  leloA: { style: 'palito', ...P0, shirt: 0xf2c230, trim: 0x2a6ad6, shorts: 0x2a3a6a, cap: 0x3a9a5a, scale: 1.0 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cards = (c, list, y = 90, b = '#7ab8ff') => list.forEach(([w, txt, x], i) => { const t0 = typeof w === 'number' ? w : c.at(w); if (c.t > t0) c.ui(card(txt, { x: x ?? (560 + i * 800), y, size: 46, b, s: pop(c.t, t0, 0.25) || 1 })); });
const at = (c, s) => c.at(s);
const V = (c, p = {}) => c.env('volcano', p);
const H = (c, x, z) => c.ENV.volcano.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, c.ENV.volcano.g.userData.H(x, z) + dy, z];
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,80,30,.28);mix-blend-mode:multiply;box-shadow:inset 0 0 260px 90px rgba(40,25,10,.7);pointer-events:none"></div>`);
const dark = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 300px 140px rgba(0,0,10,${0.75 * k});pointer-events:none"></div>`);
const frost = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 240px 120px rgba(200,230,255,${0.85 * k});background:rgba(160,200,255,${0.12 * k});pointer-events:none"></div>`);
// figurantes em volta de um ponto
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 8);
  const jump = o.jump ? Math.abs(Math.sin(c.t * 2.4 + i * 0.9)) * 0.5 : 0; c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z) + jump, z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 8) - z) + (o.dry ?? 0), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: 0.95 * (o.kids && i % 3 === 0 ? 0.65 : 1) }); } };
// fila de figurantes ao longo da rua (carregando mangueira)
const line = (c, n, o = {}) => { for (let i = 0; i < n; i++) { const z = (o.z0 ?? 20) - i * (o.dz ?? 2.2); const x = (o.x ?? 1.6) + ((i % 2) ? 0.5 : -0.5); c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z), z], ry: o.ry ?? PI, a: o.a || 'carry', e: o.e || 'worried', s: 0.95 }); } };
// sismógrafo (UI)
const seis = (c, amp, o = {}) => { const t = c.t; const W = o.w ?? 760, Hh = o.h ?? 220; const R = seeded(7); let d = ''; for (let i = 0; i <= 160; i++) { const x = i / 160 * W; const k = i + Math.floor(t * 40); const n = Math.sin(k * 1.7) * 0.5 + Math.sin(k * 0.37) * 0.3 + Math.sin(k * 3.1 + 1) * 0.2; const burst = amp * (0.25 + 0.75 * Math.abs(Math.sin(k * 0.11))); d += `${i ? 'L' : 'M'}${x.toFixed(1)},${(Hh / 2 + n * burst * Hh * 0.45).toFixed(1)} `; }
  c.ui(`<div class="abs" style="left:${o.x ?? 1080}px;top:${o.y ?? 170}px;width:${W}px;height:${Hh + 60}px;background:#f6f2e6;border:6px solid #222;border-radius:18px;box-shadow:0 14px 34px rgba(0,0,0,.45);opacity:${o.a ?? 1}">
   <div style="position:absolute;left:18px;top:8px;font-weight:900;font-size:30px;color:#222">📈 SISMÓGRAFO</div>
   <svg width="${W}" height="${Hh}" style="position:absolute;left:0;top:50px"><path d="${d}" stroke="${amp > 0.6 ? '#d62828' : '#1a3a8a'}" stroke-width="4" fill="none"/></svg></div>`); };
const sun = (c, x, y, h) => c.ui(`<div class="abs" style="left:${x}px;top:${y}px;width:560px;padding:20px 26px;background:rgba(10,14,28,.88);border:5px solid #ffd21f;border-radius:24px;color:#fff;font-weight:900;font-size:40px">☀️ LUZ DO DIA EM DEZEMBRO<div style="margin-top:14px;height:46px;background:#1a2040;border-radius:10px;position:relative;overflow:hidden"><div style="position:absolute;left:${(12 - h / 2) / 24 * 100}%;width:${h / 24 * 100}%;top:0;bottom:0;background:linear-gradient(90deg,#ff9a40,#ffd21f,#ff9a40)"></div></div><div style="display:flex;justify-content:space-between;font-size:26px;color:#aab;margin-top:6px"><span>0h</span><span>12h</span><span>24h</span></div></div>`);

// ===== props do episódio =====
let PR = null;
function props(c) {
  if (PR) return PR; const T = c.THREE; const g = new T.Group(); c.scene.add(g);
  const lam = (col, o = {}) => new T.MeshLambertMaterial({ color: col, ...o });
  const box = (par, w, h, d, col, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), lam(col)); m.position.set(x, y, z); par.add(m); return m; };
  // buraco do pão no chão (terra + panela tampada)
  const hole = new T.Group(); g.add(hole); const hm = new T.Mesh(new T.CircleGeometry(0.7, 16), lam(0x2a1a12)); hm.rotation.x = -PI / 2; hm.position.y = 0.03; hole.add(hm);
  const pot = new T.Mesh(new T.CylinderGeometry(0.35, 0.3, 0.35, 14), lam(0x6a6a6a)); pot.position.y = 0.12; hole.add(pot); const lid = new T.Mesh(new T.CylinderGeometry(0.37, 0.37, 0.05, 14), lam(0x4a4a4a)); lid.position.y = 0.32; hole.add(lid);
  const loaf = new T.Mesh(new T.BoxGeometry(0.6, 0.3, 0.35), lam(0x4a2a18)); loaf.position.set(0.8, 0.2, 0.3); hole.add(loaf);
  // lava na praia (lembrança do Lelo)
  const beach = new T.Group(); g.add(beach); const bl = new T.Mesh(new T.SphereGeometry(1.4, 12, 8), new T.MeshBasicMaterial({ color: 0xff7a18 })); bl.scale.set(1.6, 0.5, 1); beach.add(bl); const bc = new T.Mesh(new T.SphereGeometry(1.2, 12, 8), lam(0x1a1412)); bc.scale.set(1.3, 0.55, 0.9); bc.position.set(0, 0.05, 1.3); beach.add(bc);
  // rádio
  const radio = new T.Group(); g.add(radio); box(radio, 0.9, 0.9, 0.6, 0x6a4a2a, 0, -0.45, 0); box(radio, 0.6, 0.35, 0.22, 0x8a4a2a, 0, 0.18, 0); box(radio, 0.25, 0.2, 0.02, 0x222222, -0.12, 0.2, 0.12); const ant = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 0.6), lam(0x999999)); ant.position.set(0.2, 0.6, 0); ant.rotation.z = -0.3; radio.add(ant);
  // corda de casa em casa (tempestade)
  const rope = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 18, 6), lam(0xf2c230)); rope.rotation.x = PI / 2; g.add(rope);
  PR = { hole, beach, radio, rope }; return PR;
}
function hideProps() { if (!PR) return; for (const k of ['hole', 'beach', 'radio', 'rope']) PR[k].visible = false; }
const VP = (c, p = {}) => { props(c); hideProps(); V(c, p); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tI = at(c, 'Islândia'), tQ = at(c, 'quinhentas'); c.sfx('wind', 0, 0.5); c.sfx('pop', tQ, 0.5);
  VP(c, { tod: 'dusk', power: 1, snow: 0.35 });
  people(c, 14, { cx: 0, cz: 9, r0: 3, dr: 5, a: (i) => i % 3 ? 'idle' : 'walk', seed: 3 });
  c.cam([{ t: 0, p: [70, 46, 95], l: [0, 0, 0], f: 40 }, { t: c.dur, p: [26, 16, 42], l: [0, 1, 4], f: 44 }]);
  title(c, '🌋 VILA BRASA', 0.6, { bg: '#d23c2a' }); if (t > tI) c.chip(1500, 300, '🇮🇸 ISLÂNDIA', 'blue', tI, 1e9);
  big(c, '500 PESSOAS', tQ, { y: 880, size: 110 });
};
SHOTS.b02 = (c) => {
  const t = c.t; const tA = at(c, 'se abriu'), tR = at(c, 'rio de lava'), tE = at(c, 'estrada'); c.sfx('boom', tA, 0.8); c.sfx('crash', tA + 0.1, 0.4); c.sfx('dramatic', tR, 0.6);
  const er = t < tA ? 0 : clamp((t - tA) / 0.8); VP(c, { tod: 'night', power: 1, erupt: er, lava: lerp(0.2, 0.42, prog(t, tR, c.dur)), ash: 0.4 * er });
  if (t > tA && t < tA + 1.2) c.shake(0.6 * (1 - (t - tA) / 1.2));
  if (t < tR - 0.2) c.cam([{ t: 0, p: [10, 8, 22], l: [-6, 8, -80], f: 44 }, { t: tR, p: [8, 9, 18], l: [-6, 10, -80], f: 42 }]);
  else c.cam([{ t: tR - 0.2, p: [36, 30, -20], l: [-6, 0, -70], f: 44 }, { t: c.dur, p: [30, 24, -28], l: [-6, 0, -66], f: 42 }]);
  if (t > tA) c.chip(1500, 200, '📍 3 KM DA VILA', 'red', tA + 0.4, 1e9);
  if (t > tE) c.ui(stamp('PASSOU DA ESTRADA', { top: 820, size: 80, s: pop(t, tE, 0.3) || 1 }));
};
SHOTS.b03 = (c) => {
  const t = c.t; const tE = at(c, 'estufas'), tC = at(c, 'toda a comida'), tV = at(c, 'voltar'); c.sfx('heartbeat', 0, 0.5); c.sfx('whoosh', tV, 0.5);
  VP(c, { tod: 'night', power: 1, erupt: 1, lava: 0.62, ash: 0.4 });
  c.track('lelo', [{ t: 0, p: G(c, -2, -6), ry: PI, a: 'idle', e2: 'scared' }]); c.track('sofia', [{ t: 0, p: G(c, -0.6, -6.4), ry: PI, a: 'point', e2: 'worried' }]);
  c.cam([{ t: 0, p: [3.5, 3.2, -0.5], l: [-4, 1.5, -16], f: 46 }, { t: c.dur, p: [2.6, 2.8, -2], l: [-4, 1.3, -16], f: 44 }]);
  if (t > tE) c.tag([-4, 2.6, -12], '🍅 ESTUFAS', 'green', tE, 1e9);
  if (t > tC) c.ui(stamp('TODA A COMIDA DO INVERNO', { top: 840, size: 70, s: pop(t, tC, 0.3) || 1 }));
  if (t > tV) { big(c, '3 ANOS ANTES', tV, { y: 230, size: 120, color: '#fff', glow: 'rgba(120,180,255,.7)' }); c.state.fade = prog(t, c.dur - 0.5, c.dur) * 0.8; }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tP = at(c, 'petróleo'), tG = at(c, 'gás'), tK = at(c, 'carvão'), tA = at(c, 'o combustível acaba'); [tP, tG, tK].forEach(q => c.sfx('pop', q, 0.5)); c.sfx('dramatic', tA, 0.6);
  hideProps(); c.env('street', { tod: 'gray', light: 'red' });
  c.track('sofia', [{ t: 0, p: [11.5, 0.12, 4], ry: -PI / 2 + 0.4, a: 'idle', e2: 'neutral', hold: 'phone' }, { t: tA, p: [11.5, 0.12, 4], ry: -PI / 2 + 0.4, a: 'think', e2: 'worried' }]);
  c.cam([{ t: 0, p: [14.5, 2.6, 12], l: [8, 1.6, 0], f: 48 }, { t: c.dur, p: [13.6, 2.3, 9.5], l: [8, 1.6, 0], f: 46 }]);
  cards(c, [['petróleo', '🛢️ PETRÓLEO', 460], ['gás', '🔥 GÁS', 960], ['carvão', '⚫ CARVÃO', 1460]], 90, '#ff3b30');
  if (t > tA) c.ui(stamp('O COMBUSTÍVEL ACABOU', { top: 440, size: 96, s: pop(t, tA, 0.3) || 1 }));
};
SHOTS.b05 = (c) => {
  const t = c.t; const tC = at(c, 'os carros param'), tL = at(c, 'as luzes'), tG = at(c, 'congelam'), tN = at(c, 'como se esquentar'); c.sfx('blackout', tL, 0.6); c.sfx('wind', tG - 0.5, 0.6); c.sfx('hit', tN, 0.5);
  if (t < tG - 0.3) { hideProps(); c.env('street', { tod: t < tL ? 'dusk' : 'night', light: 'red', flick: t < tL ? 1 : 0 }); c.cam([{ t: 0, p: [3, 4, 26], l: [0, 1.5, 0], f: 46 }, { t: tG, p: [2, 3.6, 22], l: [0, 1.5, 0], f: 46 }]);
    if (t > tC) c.chip(560, 160, '🚗 PARADOS', 'white', tC, tG); if (t > tL) c.chip(1360, 160, '💡 APAGADO', 'white', tL, tG); }
  else { hideProps(); c.env('house', { night: true });
    c.track('joa', [{ t: 0, p: [-0.6, 0.42, 2.2], ry: PI, a: 'sit', e2: 'sad' }]); c.track('lelo', [{ t: 0, p: [0.5, 0.42, 2.2], ry: PI, a: 'sit', e2: 'sad' }]);
    c.cam([{ t: tG - 0.3, p: [0.3, 1.7, -2.6], l: [0, 1.0, 2.2], f: 46 }, { t: c.dur, p: [0.2, 1.6, -1.8], l: [0, 1.0, 2.2], f: 46 }]); frost(c, prog(t, tG - 0.3, tG + 1));
    big(c, '🥶 −20 °C', tG, { y: 220, size: 120, color: '#bfe6ff', glow: 'rgba(120,200,255,.8)' });
    if (t > tN) c.ui(card('PROBLEMA Nº 1: <span style="color:#ffd21f">SE ESQUENTAR</span>', { y: 820, s: pop(t, tN, 0.3) || 1 })); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tS = at(c, 'sai do chão'), tN = at(c, 'nove em cada'), tT = at(c, 'dentro da Terra'); c.sfx('whoosh', 0.2, 0.5); c.sfx('ding', tN, 0.6);
  VP(c, { tod: 'polar', power: 1, snow: 0.6 });
  c.cam([{ t: 0, p: [-60, 40, 70], l: [0, 0, -5], f: 42 }, { t: c.dur, p: [-38, 24, 46], l: [0, 2, -5], f: 42 }]);
  if (t > tS) c.tag([30, 12, -30], '♨️ CALOR DO CHÃO', 'gold', tS, 1e9);
  if (t > tN) { c.ui(card('🏠🏠🏠🏠🏠🏠🏠🏠🏠<span style="opacity:.35">🏠</span><br><span style="color:#ffd21f;font-size:60px">9 EM CADA 10 CASAS</span>', { y: 120, s: pop(t, tN, 0.3) || 1 })); }
  if (t > tT) c.chip(960, 900, '🔥 ÁGUA QUENTE DE DENTRO DA TERRA', 'red', tT, 1e9);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tJ = at(c, 'O Seu Joaquim'), tL = at(c, 'A doutora'), tE = at(c, 'E o Lelo'); for (const x of [0.3, tJ, tL, tE]) c.sfx('pop', x, 0.5);
  VP(c, { tod: 'day', snow: 0.2 });
  if (t < tJ) { c.track('sofia', [{ t: 0, p: G(c, -1, 6), ry: 0.3, a: 'point', e2: 'happy', hold: 'laptop' }]); c.frame('sofia', { yaw: 0.35, d: 3.4, h: 1.45, f: 46, to: { d: 2.9 } }); c.chip(1300, 500, '🌋 SOFIA · VULCANÓLOGA', 'red', 0.3, 1e9); }
  else if (t < tL) { c.track('joa', [{ t: 0, p: G(c, 1, 5), ry: -0.4, a: 'idle', e2: 'happy', hold: 'wrench' }]); c.frame('joa', { yaw: 0.4, d: 3.4, h: 1.45, f: 46, to: { d: 2.9 }, t0: tJ }); c.chip(1300, 500, '🔧 SEU JOAQUIM · ENCANADOR', 'blue', tJ, 1e9); }
  else if (t < tE) { c.track('livia', [{ t: 0, p: G(c, 0, 10), ry: 0.4, a: 'idle', e2: 'happy', hold: 'bandage' }]); c.frame('livia', { yaw: 0.3, d: 3.2, h: 1.45, f: 46, to: { d: 2.8 }, t0: tL }); c.chip(1300, 500, '🩺 DRA. LÍVIA · MÉDICA', 'green', tL, 1e9); }
  else { const tA = at(c, 'aurora'); c.track('lelo', [{ t: 0, p: G(c, 0.5, 8), ry: 0.2, a: t > tA ? 'pointup' : 'wave', e2: 'happy' }]); c.frame('lelo', { yaw: 0.5, d: 3.0, h: 0.9, f: 46, to: { d: 2.6 }, t0: tE }); c.chip(1300, 500, '🌌 LELO · 9 ANOS', 'gold', tE, 1e9); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tA = at(c, 'Quase não tem'), tF = at(c, 'fumaça e água'); c.sfx('wind', 0, 0.6); c.sfx('sizzle', tF, 0.5);
  VP(c, { tod: 'day', wind: 0.3 });
  const w = (n, x, dz) => c.track(n, [{ t: 0, p: G(c, x, -24 + dz), ry: PI + 0.1, a: 'walk', e2: 'surprised' }, { t: c.dur, p: G(c, x - 1.2, -31 + dz), ry: PI + 0.1, a: 'walk', e2: 'surprised' }]);
  w('sofia', -21, 0); w('joa', -19.5, 1.5); w('livia', -22.5, 2.2); w('lelo', -20.7, 3);
  if (t < tF - 0.3) c.cam([{ t: 0, p: [-8, 3, -18], l: [-24, 1.5, -34], f: 46 }, { t: tF, p: [-9, 3.2, -21], l: [-25, 1.5, -36], f: 46 }]);
  else c.cam([{ t: tF - 0.3, p: [-24, 2.2, -27], l: [-30, 2.5, -34], f: 46 }, { t: c.dur, p: [-25, 2.4, -28.5], l: [-30, 3, -34], f: 44 }]);
  cards(c, [['Quase não tem', '🌲❌ QUASE SEM ÁRVORES', 640], ['pedra preta', '🪨 PEDRA E MUSGO', 1300]], 90, '#9aa4ac');
  if (t > tF) c.tag([-30, 3, -34], '♨️ FERVENDO', 'red', tF, 1e9);
};
SHOTS.b09 = (c) => {
  const t = c.t; const tR = at(c, 'regra número um'), tC = at(c, 'casquinha'), tG = at(c, 'cem graus'); c.sfx('ding', tR, 0.6); c.sfx('sizzle', tC, 0.5);
  VP(c, { tod: 'day' });
  c.track('sofia', [{ t: 0, p: G(c, -26, -30), ry: -0.6, a: t < tC ? 'shout' : 'point', e2: t < tC ? 'angry' : 'worried' }]);
  c.track('lelo', [{ t: 0, p: G(c, -23.0, -31.8), ry: -1.6, a: 'idle', e2: 'surprised' }]);
  if (t < tC - 0.2) c.frame('sofia', { yaw: 0.5, d: 3.4, h: 1.45, f: 46, to: { d: 2.9 } });
  else c.cam([{ t: tC - 0.2, p: [-34, 2.6, -27], l: [-30, 1.8, -34], f: 44 }, { t: c.dur, p: [-33.5, 2.4, -28.5], l: [-30, 2.0, -34], f: 42 }]);
  title(c, '☝️ REGRA Nº 1', tR, { bg: '#d6a31c', size: 76 }); if (t > tR + 1) c.chip(960, 230, '🚶 SÓ NA TRILHA MARCADA', 'white', tR + 1, 1e9);
  if (t > tG) big(c, '+100 °C', tG, { y: 820, color: '#ff6a3a', glow: 'rgba(255,90,40,.7)' });
};

// ================= VANTAGENS =================
SHOTS.b10 = (c) => {
  const t = c.t; const tC = at(c, 'liga canos'), tA = at(c, 'água quente corre'), tG = at(c, 'Aquecimento de graça'); c.sfx('clang', tC, 0.5); c.sfx('water', tA, 0.4); c.sfx('tada', tG, 0.5);
  VP(c, { tod: 'polar', power: 1, snow: 0.5 });
  c.track('joa', [{ t: 0, p: G(c, 3.6, -4.4), ry: 2.55, a: t < tA ? 'tinker' : 'cheer', e2: 'happy', hold: t < tA ? 'wrench' : null }]);
  if (t < tA) c.frame('joa', { yaw: 0.5, d: 3.4, h: 1.3, f: 46, to: { d: 3.0 } });
  else c.cam([{ t: tA, p: [22, 9, 14], l: [0, 1.5, 4], f: 46 }, { t: c.dur, p: [19, 8, 12], l: [0, 1.5, 4], f: 46 }]);
  if (t > tA) { for (const [x, z] of [[-9, 2], [-9, 11], [9, 3], [9, 12], [-17, 5]]) c.tag([x, 5.4, z], '♨️', 'red', tA + Math.abs(x + z) * 0.03, 1e9); }
  if (t > tG) c.ui(stamp('AQUECIMENTO DE GRAÇA', { top: 820, size: 90, rot: -3, s: pop(t, tG, 0.3) || 1 }));
};
SHOTS.b11 = (c) => {
  const t = c.t; const tR = at(c, 'Os rios'), tV = at(c, 'o vapor'), tA = at(c, 'acende as luzes'); c.sfx('power', tA - 0.2, 0.6); c.sfx('ding', tA, 0.5);
  VP(c, { tod: 'night', power: t > tA - 0.2 ? 1 : 0, stars: true, snow: 0.5 });
  c.cam([{ t: 0, p: [52, 22, 10], l: [8, 2, -14], f: 46 }, { t: c.dur, p: [44, 18, 16], l: [4, 2, -8], f: 44 }]);
  cards(c, [['Os rios', '🏔️💧 RIOS DAS GELEIRAS', 600], ['o vapor', '♨️ VAPOR DO CHÃO', 1320]], 90, '#5ad88a');
  if (t > tA) c.ui(stamp('💡 LUZES ACESAS', { top: 840, size: 90, s: pop(t, tA, 0.3) || 1 }));
};
SHOTS.b12 = (c) => {
  const t = c.t; const tH = at(c, 'Hveragerði'), tB = at(c, 'banana'), tP = at(c, 'Círculo Polar'); c.sfx('pop', tB, 0.6);
  VP(c, { tod: 'polar', power: 1, snow: 0.7, plant: clamp(0.3 + t / 4) });
  c.track('sofia', [{ t: 0, p: G(c, -4, -8.2), ry: PI - 0.3, a: 'point', e2: 'happy' }]); c.track('lelo', [{ t: 0, p: G(c, -2.6, -8.6), ry: PI + 0.3, a: t > tB ? 'cheer' : 'idle', e2: 'happy' }]);
  if (t < tH - 0.2) c.cam([{ t: 0, p: [-0.5, 2.6, -4], l: [-4, 0.8, -12], f: 46 }, { t: tH, p: [-1, 2.4, -5], l: [-4, 0.8, -12], f: 46 }]);
  else c.cam([{ t: tH - 0.2, p: [0.6, 1.6, -11.6], l: [-5, 0.9, -12], f: 46 }, { t: c.dur, p: [-0.2, 1.6, -11.8], l: [-5, 0.9, -12], f: 44 }]);
  if (t > tH) c.chip(960, 140, '📍 HVERAGERÐI, ISLÂNDIA', 'blue', tH, 1e9);
  if (t > tB) big(c, '🍌🍅', tB, { y: 300, size: 140 });
  if (t > tP) c.chip(960, 860, '❄️ PERTO DO CÍRCULO POLAR', 'white', tP, 1e9);
};
SHOTS.b13 = (c) => {
  const t = c.t; const tE = at(c, 'enterrar'), tD = at(c, 'um dia inteiro'), tP = at(c, 'pão de centeio'); c.sfx('rustle', tE, 0.5); c.sfx('tick', tD, 0.5); c.sfx('tada', tP, 0.5);
  VP(c, { tod: 'day', snow: 0.3 }); PR.hole.visible = true; PR.hole.position.set(...G(c, -19.5, 13)); PR.hole.children[3].visible = t > tP;
  c.track('joa', [{ t: 0, p: G(c, -18.5, 12.5), ry: -1.1, a: t < tD ? 'crouch' : 'idle', e2: 'happy' }]);
  c.track('lelo', [{ t: 0, p: G(c, -20.3, 14.2), ry: 2.55, a: t > tP ? 'eat' : 'idle', e2: 'happy', hold: t > tP ? 'bread' : null }]);
  c.cam([{ t: 0, p: [-21.8, 2.6, 8.4], l: [-19.4, 1.0, 13], f: 46 }, { t: c.dur, p: [-21.5, 2.5, 8.9], l: [-19.4, 1.0, 13], f: 46 }]);
  if (t > tD) { const k = clamp((t - tD) / 1.5); c.ui(card(`⏱️ ${Math.round(k * 24)} HORAS`, { y: 120, s: pop(t, tD, 0.3) || 1 })); }
  if (t > tP) c.chip(960, 880, '🍞 PÃO DO CHÃO', 'gold', tP, 1e9);
};
SHOTS.b14 = (c) => {
  const t = c.t; const tP = at(c, 'pão do chão'), tA = at(c, 'a aurora boreal'); c.sfx('water', 0.2, 0.3); c.sfx('twinkle', tA, 0.6); c.sfx('cheer', tA + 0.4, 0.3);
  VP(c, { tod: 'night', power: 1, snow: 0.8, snowfall: 0.35, aurora: t > tA - 0.5, stars: true });
  const sit = (n, x, z, ry, a = 'sit') => c.track(n, [{ t: 0, p: [x, H(c, x, z) - 0.55, z], ry, a, e2: 'happy' }]);
  sit('sofia', -25.6, 15.2, PI - 0.4); sit('joa', -22.4, 15.4, PI + 0.4); sit('livia', -24.2, 17.8, PI); c.track('lelo', [{ t: 0, p: [-24, H(c, -24, 14.2) - 0.25, 14.2], ry: PI, a: t > tA ? 'pointup' : 'idle', e2: 'happy' }]);
  if (t < tA - 0.3) c.cam([{ t: 0, p: [-24, 3.2, 8.5], l: [-24, 0.6, 15.5], f: 46 }, { t: tA, p: [-24, 2.8, 9.5], l: [-24, 0.7, 15.5], f: 46 }]);
  else c.cam([{ t: tA - 0.3, p: [-24, 1.6, 22], l: [-24, 12, -20], f: 52 }, { t: c.dur, p: [-24, 1.6, 22.5], l: [-24, 20, -20], f: 52 }]);
  title(c, '❄️ PRIMEIRO INVERNO', 0.3, { bg: '#2f6fb5', size: 70 });
  if (t > tA) big(c, '🌌 AURORA BOREAL', tA, { y: 880, size: 100, color: '#5affb0', glow: 'rgba(80,255,160,.7)' });
};

// ================= PREÇO =================
SHOTS.b15 = (c) => {
  const t = c.t; const tH = at(c, 'quatro ou cinco'), tL = at(c, 'A doutora Lívia'); c.sfx('wind', 0, 0.3); c.sfx('hit', tH, 0.5);
  VP(c, { tod: 'polar', power: 1, snow: 0.9 });
  c.track('livia', [{ t: 0, p: G(c, 0, 6), ry: 0, a: t > tL ? 'point' : 'idle', e2: 'happy' }]);
  people(c, 8, { cx: 0, cz: 9.5, r0: 2.5, dr: 2, a: 'walk', seed: 9, ry: 0 });
  c.cam([{ t: 0, p: [3, 3.0, 17], l: [0, 1.5, 6], f: 46 }, { t: c.dur, p: [2.2, 2.6, 15], l: [0, 1.5, 6], f: 46 }]);
  if (t > tH - 0.4) sun(c, 680, 100, lerp(24, 4.5, clamp((t - tH + 0.4) / 1.2)));
  if (t > tL) cards(c, [['sair no claro', '☀️ SAIR NO CLARO', 460], ['comer peixe', '🐟 PEIXE', 960], ['trancado', '🏠❌ NÃO SE TRANCAR', 1460]], 860, '#5ad88a');
};
SHOTS.b16 = (c) => {
  const t = c.t; const tD = at(c, 'derruba gente'), tC = at(c, 'corda até'); c.sfx('wind', 0, 0.9); c.sfx('hit', tD, 0.5);
  VP(c, { tod: 'storm', wind: 1, snow: 1, power: 1 }); PR.rope.visible = t > tC - 0.3; PR.rope.position.set(-6, 1.2, 6.5);
  const lean = Math.sin(t * 3) * 0.15;
  c.track('joa', [{ t: 0, p: G(c, -2, 1), ry: 0.1, a: 'walk', e2: 'worried' }, { t: c.dur, p: G(c, -2, 7), ry: 0.1, a: 'walk', e2: 'worried' }]);
  c.track('lelo', [{ t: 0, p: G(c, -1.2, 0.2), ry: 0.1, a: t > tD && t < tD + 0.8 ? 'fall' : 'walk', e2: 'scared' }, { t: c.dur, p: G(c, -1.2, 6), ry: 0.1, a: 'walk', e2: 'scared' }]);
  c.cam([{ t: 0, p: [2.2, 2.4, 13], l: [-1.5, 1.2, 2], f: 46 }, { t: c.dur, p: [1.8, 2.3, 14.5], l: [-1.5, 1.2, 6], f: 46 }]); c.shake(0.08);
  if (t > tD) c.ui(stamp('💨 VENTO QUE DERRUBA', { top: 160, size: 80, s: pop(t, tD, 0.3) || 1 }));
  if (t > tC) c.chip(960, 880, '🪢 CORDA DE CASA EM CASA', 'gold', tC, 1e9);
};
SHOTS.b17 = (c) => {
  const t = c.t; const tS = at(c, 'sismógrafo'), tP = at(c, 'duas placas'), tF = at(c, 'sai fogo'); c.sfx('tick', tS, 0.4); c.sfx('dramatic', tF, 0.5);
  VP(c, { tod: 'polar', power: 1, snow: 0.6 });
  c.track('sofia', [{ t: 0, p: G(c, 2, 8), ry: -0.5, a: 'think', e2: 'worried', hold: 'laptop' }]);
  if (t < tP - 0.2) { c.frame('sofia', { yaw: 0.6, d: 3.6, h: 1.4, side: 1.2, f: 46, to: { d: 3.2 } }); if (t > tS) seis(c, 0.2, { x: 1060, y: 220 }); }
  else { c.cam([{ t: tP - 0.2, p: [0, 260, 120], l: [0, 0, -20], f: 46 }, { t: c.dur, p: [0, 300, 90], l: [0, 0, -20], f: 46 }]);
    const k = prog(t, tP, tP + 3); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;pointer-events:none"><div style="position:absolute;left:${930 - k * 60}px;top:0;bottom:0;width:${8 + k * 120}px;background:linear-gradient(90deg,transparent,#ff6a10,#ffd21f,#ff6a10,transparent);opacity:.85"></div>
      <div style="position:absolute;left:${560 - k * 90}px;top:480px;font-size:90px">⬅️</div><div style="position:absolute;left:${1260 + k * 90}px;top:480px;font-size:90px">➡️</div></div>`);
    c.chip(560, 220, '🌎 PLACA AMERICANA', 'blue', tP, 1e9); c.chip(1360, 220, '🌍 PLACA EURASIÁTICA', 'green', tP, 1e9); c.chip(960, 900, '↔️ ~2 CM POR ANO', 'gold', tP + 1.2, 1e9); }
};

// ================= CTA =================
SHOTS.b18 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); c.sfx('pop', 0.3, 0.5); c.sfx('click', tI + 1.1, 0.8); c.sfx('ding', tI + 1.15, 0.6);
  VP(c, { tod: 'day', snow: 0.3 });
  const jy = Math.max(0, Math.sin(t * 2.2)) * 0.35; c.track('lelo', [{ t: 0, p: G(c, -0.6, 8), ry: -0.15, a: t < tI ? 'wave' : 'cheer', e2: 'happy', y: H(c, -0.6, 8) + jy }]);
  c.track('joa', [{ t: 0, p: G(c, 1.0, 7.6), ry: -0.3, a: 'wave', e2: 'happy' }]);
  c.cam([{ t: 0, p: [0.2, 2.4, 13.5], l: [0.2, 1.7, 7.5], f: 44 }, { t: c.dur, p: [0.2, 2.4, 12.8], l: [0.2, 1.7, 7.5], f: 44 }]);
  subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tT = at(c, 'trinta sistemas'), tL = at(c, 'Laki'), tQ = at(c, 'um quinto'); c.sfx('dramatic', tP, 0.7); c.sfx('boom', tL, 0.5);
  if (t < tL - 0.3) { VP(c, { tod: 'dusk', power: 1, snow: 0.3 }); c.cam([{ t: 0, p: [-40, 30, 40], l: [-10, 6, -60], f: 46 }, { t: tL, p: [-34, 26, 30], l: [-10, 8, -70], f: 46 }]);
    if (t > tP) title(c, '⚠️ TEM UM PORÉM', tP); if (t > tT) big(c, '~30 SISTEMAS DE VULCÕES', tT, { y: 880, size: 80, color: '#ff6a3a', glow: 'rgba(255,90,40,.7)' }); }
  else { VP(c, { tod: 'dusk', erupt: 1, lava: 0.3, ash: 0.8, plant: 0 }); c.cam([{ t: tL - 0.3, p: [30, 30, -30], l: [-8, 6, -90], f: 46 }, { t: c.dur, p: [24, 26, -40], l: [-8, 8, -90], f: 44 }]); sepia(c);
    big(c, 'LAKI · 1783', tL, { y: 200, size: 120, color: '#ffd9a0', glow: 'rgba(255,160,60,.6)' }); if (t > tL + 1.2) c.chip(960, 330, '⏳ 8 MESES DE LAVA E GÁS', 'white', tL + 1.2, 1e9);
    if (t > tQ) c.ui(stamp('1 EM CADA 5 MORREU DE FOME', { top: 820, size: 76, s: pop(t, tQ, 0.3) || 1 })); }
};
SHOTS.b20 = (c) => {
  const t = c.t; const tC = at(c, 'centenas'), tB = at(c, 'balão'), tA = at(c, 'Vai abrir'); c.sfx('alarm', tC, 0.3); c.sfx('dramatic', tA, 0.7);
  VP(c, { tod: 'night', power: 1, snow: 0.4 }); c.shake(0.05 + 0.12 * Math.abs(Math.sin(t * 7)) * prog(t, tC, c.dur));
  c.track('sofia', [{ t: 0, p: G(c, 1.5, 7), ry: -0.4, a: t < tA ? 'think' : 'shout', e2: t < tA ? 'worried' : 'scared', hold: t < tA ? 'laptop' : null }]);
  c.frame('sofia', { yaw: 0.6, d: 3.4, h: 1.4, side: 1.2, f: 46, to: { d: 2.9 } });
  seis(c, lerp(0.3, 1, prog(t, 0.5, tC + 1)), { x: 1060, y: 200 }); if (t > tC) c.chip(1440, 560, '⚡ CENTENAS DE TREMORES POR DIA', 'red', tC, 1e9);
  if (t > tB) { const k = 1 + 0.15 * Math.sin(t * 3); c.ui(`<div class="abs" style="left:240px;top:200px;font-size:${150 * k}px">🎈</div>`); }
  if (t > tA) c.ui(stamp('VAI ABRIR', { top: 780, size: 110, s: pop(t, tA, 0.3) || 1 }));
};

// ================= CLÍMAX =================
SHOTS.b21 = (c) => {
  const t = c.t; const tA = at(c, 'Agora, aconteceu'), tF = at(c, 'fontes de lava'), tR = at(c, 'o rio de fogo'), tE = at(c, 'as estufas'); c.sfx('boom', 0.4, 0.9); c.sfx('crash', 0.5, 0.4); c.sfx('siren', tR, 0.3); c.sfx('dramatic', tE, 0.6);
  const er = clamp((t - 0.4) / 0.6); VP(c, { tod: 'night', power: 1, erupt: er, lava: lerp(0.3, 0.55, prog(t, tR, c.dur)), ash: 0.5 * er, snow: 0.3 });
  if (t < 1.4) c.shake(0.7 * (1 - t / 1.4));
  if (t < tR - 0.2) { c.cam([{ t: 0, p: [-4, 30, -40], l: [-8, 12, -95], f: 46 }, { t: tR, p: [-4, 34, -46], l: [-8, 16, -95], f: 44 }]); if (t > tF) c.chip(1440, 200, '🏢 MAIS ALTAS QUE UM PRÉDIO', 'red', tF, 1e9); }
  else { c.cam([{ t: tR - 0.2, p: [6, 6, -4], l: [-6, 2, -40], f: 46 }, { t: c.dur, p: [4, 5, -6], l: [-6, 2, -36], f: 44 }]);
    people(c, 10, { cx: 1, cz: 2, r0: 1.5, dr: 3, a: (i) => i % 2 ? 'panic' : 'run', e: 'scared', seed: 4, dry: PI });
    if (t > tE) c.tag([-4, 3, -12], '🍅 ESTUFAS', 'green', tE, 1e9); }
  title(c, '🌋 A FENDA ABRIU', 0.6, { size: 76 });
};
SHOTS.b22 = (c) => {
  const t = c.t; const tB = at(c, 'barreira'), tM = at(c, 'máquinas'), tN = at(c, 'não para'); c.sfx('crackle', 0, 0.5); c.sfx('hit', tN, 0.6);
  VP(c, { tod: 'night', power: 1, erupt: 1, lava: lerp(0.62, 0.72, t / c.dur), ash: 0.5 });
  c.track('joa', [{ t: 0, p: G(c, -9, -10.5), ry: PI + 0.2, a: t < tM ? 'think' : 'shrug', e2: 'worried', hold: 'light' }]);
  c.track('sofia', [{ t: 0, p: G(c, -7.6, -11), ry: PI - 0.2, a: 'idle', e2: 'scared' }]);
  if (t < tN - 0.3) c.frame('joa', { yaw: 2.7, d: 4.0, h: 1.5, side: -0.8, f: 46, to: { d: 3.4 } });
  else c.cam([{ t: tN - 0.3, p: [-6, 1.6, -21], l: [-10, 0.8, -34], f: 44 }, { t: c.dur, p: [-6.5, 1.4, -23], l: [-10, 0.6, -34], f: 42 }]);
  cards(c, [['barreira', '🚜 CAVAR BARREIRA? ⏱️❌', 640], ['máquinas', '⛽❌ SEM COMBUSTÍVEL', 1320]], 90, '#ff3b30');
  if (t > tN) c.ui(stamp('A LAVA NÃO PARA', { top: 820, size: 96, s: pop(t, tN, 0.3) || 1 }));
};
SHOTS.b23 = (c) => {
  const t = c.t; const tP = at(c, 'na praia'), tC = at(c, 'chiava'), tPP = at(c, 'pedra preta'); c.sfx('waves', 0, 0.5); c.sfx('sizzle', tC, 0.7); c.sfx('ding', tPP, 0.6);
  if (t < tP - 0.2) { VP(c, { tod: 'night', power: 1, erupt: 1, lava: 0.72, ash: 0.5 }); c.track('lelo', [{ t: 0, p: G(c, -5.5, -10.8), ry: PI, a: 'think', e2: 'worried' }]); c.frame('lelo', { yaw: 0.5, d: 2.6, h: 0.9, f: 46, to: { d: 2.3 } }); }
  else { VP(c, { tod: 'day' }); PR.beach.visible = true; PR.beach.position.set(-16, -0.25, 28.5); const bb = PR.beach.children; bb[0].material.color.set(t > tC ? 0x2a1a14 : 0xff7a18);
    c.track('lelo', [{ t: 0, p: G(c, -10.8, 26.0), ry: -1.3, a: t > tPP ? 'point' : 'idle', e2: 'surprised' }]);
    c.cam([{ t: tP - 0.2, p: [-9.5, 2.2, 21], l: [-15.5, 0, 28.5], f: 46 }, { t: c.dur, p: [-10, 2.0, 21.8], l: [-15.5, 0, 28.5], f: 44 }]); sepia(c);
    c.chip(300, 120, '💭 LEMBRANÇA', 'white', tP, 1e9); if (t > tC) c.ui(`<div class="abs" style="left:900px;top:280px;font-size:110px;opacity:${clamp((t - tC) / 0.4)}">💨</div>`);
    if (t > tPP) big(c, '🌊 + 🔥 = 🪨', tPP, { y: 860, size: 120, color: '#fff' }); }
};
SHOTS.b24 = (c) => {
  const t = c.t; const tH = at(c, 'Heimaey'), tA = at(c, 'água do mar'), tS = at(c, 'salvaram o porto'); c.sfx('ding', 0.3, 0.6); c.sfx('whoosh', tH, 0.5); c.sfx('tada', tS, 0.5);
  if (t < tH - 0.2) { VP(c, { tod: 'night', power: 1, erupt: 1, lava: 0.74, ash: 0.5 }); c.track('sofia', [{ t: 0, p: G(c, -7.6, -10.5), ry: PI - 0.4, a: 'pointup', e2: 'surprised' }]); c.frame('sofia', { yaw: 0.4, d: 2.8, h: 1.5, f: 44, to: { d: 2.4 } }); }
  else { VP(c, { tod: 'dusk', erupt: 0.6, lava: 0.7, cool: prog(t, tA, tS), spray: t > tA ? 1 : 0, hoses: 1, ash: 0.3 }); sepia(c);
    c.cam([{ t: tH - 0.2, p: [18, 14, 2], l: [-6, 0, -22], f: 46 }, { t: c.dur, p: [14, 11, -2], l: [-6, 0, -22], f: 44 }]);
    big(c, 'HEIMAEY · 1973', tH, { y: 200, size: 120, color: '#ffd9a0', glow: 'rgba(255,160,60,.6)' });
    if (t > tA) c.chip(960, 330, '🌊 ÁGUA DO MAR NA LAVA', 'blue', tA, 1e9); if (t > tS) c.ui(stamp('O PORTO FOI SALVO', { top: 820, size: 90, s: pop(t, tS, 0.3) || 1 })); }
};
SHOTS.b25 = (c) => {
  const t = c.t; const tB = at(c, 'bombas dos barcos'), tV = at(c, 'A vila inteira'), tA = at(c, 'a água do mar'); c.sfx('engine', tB, 0.5); c.sfx('footsteps', tV, 0.5); c.sfx('water', tA, 0.6); c.sfx('sizzle', tA + 0.4, 0.6);
  const hk = lerp(0.25, 1, prog(t, tB, tA)); VP(c, { tod: 'night', power: 1, erupt: 0.8, lava: 0.76, ash: 0.5, hoses: hk, spray: t > tA ? prog(t, tA, tA + 0.8) : 0 });
  if (t < tV - 0.2) { c.track('joa', [{ t: 0, p: [13.2, 0.53, 30.5], ry: PI / 2, a: 'tinker', e2: 'angry', hold: 'wrench' }]); c.frame('joa', { yaw: -0.7, d: 3.4, h: 1.4, f: 46, to: { d: 3.0 } }); c.chip(1440, 200, '⛵ BOMBAS DOS BARCOS', 'blue', 0.3, 1e9); }
  else if (t < tA - 0.2) { line(c, 12, { z0: 18, dz: 2.4, x: 0.3, a: 'carry' }); c.track('lelo', [{ t: 0, p: G(c, -1, 4), ry: PI, a: 'carry', e2: 'angry' }]);
    c.cam([{ t: tV - 0.2, p: [5, 3.0, 12], l: [0, 1.0, -2], f: 46 }, { t: tA, p: [4.4, 3.4, 8], l: [0, 1.0, -6], f: 46 }]); c.chip(960, 140, '🧑‍🤝‍🧑 METRO POR METRO', 'gold', tV, 1e9); }
  else { c.track('sofia', [{ t: 0, p: G(c, -9.5, -14.2), ry: PI, a: 'hold', e2: 'angry' }]); c.track('joa', [{ t: 0, p: G(c, -2.4, -14.2), ry: PI, a: 'hold', e2: 'angry' }]);
    c.cam([{ t: tA - 0.2, p: [6, 5, -6], l: [-6, 1.5, -20], f: 46 }, { t: c.dur, p: [5, 4.4, -8], l: [-6, 1.5, -20], f: 44 }]); if (t > tA) c.ui(stamp('ABRE A ÁGUA!', { top: 140, size: 96, s: pop(t, tA, 0.3) || 1 })); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tV = at(c, 'Sobe vapor'), tE = at(c, 'endurece'), tQ = at(c, 'Quinhentas'); c.sfx('sizzle', 0, 0.6); c.sfx('tada', tE + 0.6, 0.6); c.sfx('cheer', tQ, 0.6);
  const night = t < tE; VP(c, { tod: night ? 'night' : 'dusk', power: 1, erupt: night ? 0.5 : 0.1, lava: 0.78, cool: prog(t, tV, tE + 0.8), hoses: 1, spray: t < tQ ? 1 : 0.4, ash: night ? 0.4 : 0.1 });
  if (t < tE - 0.2) c.cam([{ t: 0, p: [22, 14, 4], l: [-6, 4, -22], f: 46 }, { t: tE, p: [18, 12, 0], l: [-6, 5, -22], f: 44 }]);
  else if (t < tQ - 0.2) { c.cam([{ t: tE - 0.2, p: [-0.5, 4.0, -5.5], l: [-6, 0.5, -19], f: 46 }, { t: tQ, p: [-1, 3.6, -6.5], l: [-6, 0.5, -19], f: 46 }]); c.ui(stamp('A LAVA PAROU', { top: 820, size: 100, s: pop(t, tE, 0.3) || 1 })); c.chip(960, 160, '📏 A POUCOS METROS DAS ESTUFAS', 'green', tE + 0.6, 1e9); }
  else { people(c, 18, { cx: 0, cz: -5, r0: 2.5, dr: 4.5, a: (i) => i % 3 ? 'cheer' : 'dance', e: 'happy', jump: true, seed: 11 });
    c.track('lelo', [{ t: 0, p: G(c, 0, -6), ry: 0.2, a: 'cheer', e2: 'happy', y: H(c, 0, -6) + Math.abs(Math.sin(t * 5)) * 0.4 }]); c.track('joa', [{ t: 0, p: G(c, 1.4, -5.4), ry: -0.3, a: 'cheer', e2: 'happy' }]); c.track('sofia', [{ t: 0, p: G(c, -1.4, -5.6), ry: 0.4, a: 'hug', e2: 'happy' }]);
    c.cam([{ t: tQ - 0.2, p: [2, 3.2, 5], l: [0, 1.3, -6], f: 46 }, { t: c.dur, p: [1.5, 3.0, 3.5], l: [0, 1.3, -6], f: 46 }]); }
};

// ================= FINAL =================
SHOTS.b27 = (c) => {
  const t = c.t; const tC = at(c, 'canos que puxam'), tR = at(c, 'o rádio'), tL = at(c, 'energia limpa'); c.sfx('pad', 0, 0.5); c.sfx('radio', tR, 0.5); c.sfx('tada', tL, 0.5);
  VP(c, { tod: 'day', snow: 0.4, lava: 0.78, cool: 1, more: true, pipes: t > tC - 0.3, power: 1 });
  if (t < tR - 0.2) { c.cam([{ t: 0, p: [40, 26, 30], l: [-4, 0, -8], f: 44 }, { t: tR, p: [30, 20, 22], l: [-4, 0, -10], f: 44 }]); if (t > tC) c.tag([-9, 2, -8], '♨️ CALOR DA LAVA FRIA', 'gold', tC, 1e9); title(c, '⏩ OS ANOS PASSAM', 0.5, { bg: '#2f6fb5', size: 70 }); }
  else { PR.radio.visible = true; PR.radio.position.set(...G(c, 1.0, 6.5, 0.9)); c.track('livia', [{ t: 0, p: G(c, 0.2, 7.2), ry: 0.6, a: 'idle', e2: 'surprised' }]); c.track('sofia', [{ t: 0, p: G(c, 1.9, 7.4), ry: -0.7, a: t > tL ? 'cheer' : 'idle', e2: 'happy' }]);
    c.cam([{ t: tR - 0.2, p: [1.2, 2.4, 11.6], l: [1.0, 1.3, 6.5], f: 44 }, { t: c.dur, p: [1.1, 2.3, 10.8], l: [1.0, 1.3, 6.5], f: 44 }]);
    c.ui(`<div class="abs" style="left:1240px;top:160px;font-size:80px">📻</div>`); if (t > tL) c.ui(card('🌍 <span style="color:#5ad88a">ENERGIA LIMPA EM TODO LUGAR</span>', { y: 820, s: pop(t, tL, 0.3) || 1 })); }
};
SHOTS.b28 = (c) => {
  const t = c.t; const tF = at(c, 'fica'), tA = at(c, 'agora adulto'); c.sfx('pad', 0, 0.4); c.sfx('ding', tA, 0.4);
  VP(c, { tod: 'dusk', snow: 0.5, lava: 0.78, cool: 1, more: true, pipes: true, power: 1 });
  if (t < tA - 0.2) { c.cam([{ t: 0, p: [8, 3.2, 52], l: [8, 2, 22], f: 46 }, { t: tA, p: [8.5, 3.0, 49], l: [7, 2, 20], f: 46 }]); people(c, 6, { cx: 12, cz: 34, r0: 0.6, dr: 1, a: 'wave', seed: 2 });
    if (t > tF) c.ui(stamp('MUITA GENTE FICA', { top: 140, size: 90, s: pop(t, tF, 0.3) || 1 })); }
  else { c.track('leloA', [{ t: 0, p: G(c, 1.5, 7), ry: -0.4, a: 'think', e2: 'happy', hold: 'laptop' }]); c.frame('leloA', { yaw: 0.6, d: 3.4, h: 1.45, side: 1.2, f: 46, t0: tA - 0.2, to: { d: 3.0 } });
    seis(c, 0.15, { x: 1060, y: 220 }); c.chip(1440, 560, '🌋 LELO · VULCANÓLOGO', 'gold', tA + 0.5, 1e9); }
};
SHOTS.b29 = (c) => {
  const t = c.t; const tV = at(c, 'viver em cima do fogo'); c.sfx('pad', 0, 0.5); c.sfx('tada', tV, 0.4);
  VP(c, { tod: 'night', power: 1, snow: 0.6, aurora: true, stars: true, lava: 0.78, cool: 1, more: true, pipes: true });
  c.cam([{ t: 0, p: [60, 26, 70], l: [0, 10, -10], f: 46 }, { t: c.dur, p: [40, 18, 50], l: [0, 14, -10], f: 46 }]);
  if (t > tV) title(c, '🔥 VIVER EM CIMA DO FOGO', tV, { bg: '#d23c2a', size: 84 });
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Moraria'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  hideProps(); c.env('outro');
  const w = t > tB;
  [['sofia', -3.0, 0.3], ['livia', -1.0, 0.1], ['joa', 1.0, -0.1], ['lelo', 3.0, -0.3]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 12.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 11.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">MORARIA EM CIMA DE UM VULCÃO?</div>`);
    ['MORARIA ♨️', 'NEM PENSAR 🌋'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#ff6b4a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
