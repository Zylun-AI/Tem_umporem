// LONGO: "E se a humanidade tivesse que recomeçar no Pantanal?" — palito, 1920x1080.
// Cenário novo: 'pantanal' (engine/envs16.js): vila em palafitas numa cordilheira em volta da origem (topo y≈1,2), baía com jacarés em (−46,22),
// ninhal do tuiuiú em (15,−15), curral em (24,12). Fogo vem de −z; aceiro em z≈−27,5. Também: citynight, street, outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { PAN_HOUSES, PAN_BAIA } from '/engine/envs16.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  cris: { style: 'palito', ...P0, shirt: 0xc8a860, trim: 0x4a3a1a, shorts: 0x3a4a3a, hair: 'lia', scale: 0.96 },
  abilio: { style: 'palito', ...P0, shirt: 0xa83a22, trim: 0xe8d8b0, shorts: 0x2a2a30, hair: 'old', cap: 0x6a4a2a },
  joana: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a7ad6, shorts: 0x2a3a5a, scale: 0.96 },
  taina: { style: 'palito', ...P0, shirt: 0xffc21a, trim: 0x2a8a4a, shorts: 0x2a5a8a, hair: 'lia', scale: 0.66 },
};
const [BX, BZ] = PAN_BAIA;
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (c, x, z) => c.ENV.pantanal.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, H(c, x, z) + dy, z];
const PA = (c, p) => c.env('pantanal', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
// varanda da casa i (assoalho em H+1,3): posição no mundo e direção (olhando pro centro)
const porch = (c, i, dx = 0, dz = 2.3) => { const [x, z] = PAN_HOUSES[i]; const ry = Math.atan2(-x, -z - 1); const s = Math.sin(ry), co = Math.cos(ry); return { p: [x + co * dx + s * dz, H(c, x, z) + 1.33, z - s * dx + co * dz], ry }; };
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z), z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 0) - z), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
const FIRE_N = { tod: 'night', dry: 1, smoke: 1 };
const FIRE_D = { tod: 'smoke', dry: 1, smoke: 1 };
// mapa: América do Sul com o Pantanal (ilustrativo)
const mapCard = (c, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:1460px;top:110px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #7ab8ff;border-radius:26px;padding:16px 22px">
  <svg width="520" height="600" viewBox="0 0 520 600">
   <path d="M150,40 Q250,10 330,60 Q430,120 470,200 Q480,260 420,310 Q380,360 340,420 Q300,480 270,560 Q250,590 235,560 Q220,480 200,420 Q170,360 150,300 Q110,250 90,190 Q80,110 150,40 Z" fill="#3a6a4a" stroke="#fff" stroke-width="5"/>
   <path d="M245,250 Q280,235 300,260 Q310,300 285,330 Q255,345 240,320 Q228,285 245,250 Z" fill="#4ab8e8" stroke="#ffd21f" stroke-width="5"/>
   <text x="330" y="290" font-size="34" font-weight="900" fill="#ffd21f">PANTANAL</text>
   <text x="260" y="140" font-size="40" font-weight="900" fill="#fff" opacity=".85">BRASIL</text>
  </svg></div>`); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tL = at(c, 'laranja'), tP = at(c, 'uma parede de fogo'), tY = at(c, 'Pantanal'); c.sfx('wind', 0, 0.6); c.sfx('crackle', 0.3, 0.8); c.sfx('dramatic', tP, 0.6);
  hide(c, ['abilio', 'cris']); const fz = lerp(-112, -100, t / c.dur);
  PA(c, { ...FIRE_N, fireZ: fz, embers: 0.2 });
  c.track('abilio', [{ t: 0, p: G(c, -3.2, -19.5), ry: PI, a: 'idle', e2: 'worried' }]); c.track('cris', [{ t: 0, p: G(c, -1.6, -19.8), ry: PI + 0.2, a: 'idle', e2: 'scared' }]);
  if (t < tP - 0.2) c.cam([{ t: 0, p: [6, 18, 26], l: [0, 6, -90], f: 44 }, { t: tP, p: [5, 15, 20], l: [0, 6, -90], f: 44 }]);
  else c.cam([{ t: tP - 0.2, p: [-1.2, 3.0, -13.5], l: [-4, 4, -100], f: 46 }, { t: c.dur, p: [-1.6, 2.8, -15], l: [-4, 4, -100], f: 46 }]);
  if (t > tL) c.chip(320, 120, '🕛 00:40', 'blue', tL, 1e9); if (t > tY) title(c, 'PANTANAL', tY, { bg: '#d6741c' });
  vig(c, '255,90,20', 0.7);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tV = at(c, 'uma vila'), tQ = at(c, 'quarenta pessoas'), tN = at(c, 'Não tem bombeiro'), tA = at(c, 'Não tem avião'), tC = at(c, 'pra onde correr'); c.sfx('wind', 0, 0.7); c.sfx('crackle', 0, 0.5); c.sfx('heartbeat', tC, 0.6);
  hide(c, []); PA(c, { ...FIRE_N, fireZ: lerp(-98, -90, t / c.dur), embers: 0.4, lamp: 1 });
  people(c, 10, { cx: 0, cz: 0, r0: 3.5, dr: 2.5, a: (i) => i % 2 ? 'lookaround' : 'panic', e: 'scared' });
  if (t < tN - 0.2) c.cam([{ t: 0, p: [18, 10, 24], l: [0, 2, -4], f: 46 }, { t: tN, p: [14, 8, 20], l: [0, 2, -4], f: 46 }]);
  else c.cam([{ t: tN - 0.2, p: [0, 4, 14], l: [0, 3, -60], f: 50 }, { t: c.dur, p: [0, 3.5, 10], l: [0, 3, -60], f: 50 }]);
  if (t > tQ) c.chip(1600, 120, '👥 40 PESSOAS', 'gold', tQ, 1e9);
  [[tN, '🚒 SEM BOMBEIRO'], [tA, '✈️ SEM AVIÃO'], [tC, '🏃 SEM SAÍDA']].forEach(([q, l], i) => { if (t > q) c.chip(330, 330 + i * 90, l, 'red', q, 1e9); });
  vig(c, '255,90,20', 0.6);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tA = at(c, 'a gente vai ter'), tP = at(c, 'Mas pra entender'), tU = at(c, 'voltar um ano'); c.sfx('crackle', 0, 0.5); c.sfx('whoosh', tU, 0.6);
  hide(c, ['abilio', 'cris']); PA(c, { ...FIRE_N, fireZ: -88, embers: 0.4 });
  c.track('abilio', [{ t: 0, p: G(c, -3.2, -19.5), ry: PI - 0.3, a: t < tA ? 'idle' : 'point', e2: 'deadpan' }]); c.track('cris', [{ t: 0, p: G(c, -1.6, -19.8), ry: PI + 0.8, a: 'idle', e2: t < tA + 1 ? 'worried' : 'surprised' }]);
  c.frame('abilio', { yaw: 0.55, d: 4.4, h: 1.85, up: 0.1, f: 40, to: { d: 3.8 } });
  if (t > tA && t < tP) c.bubble(c.CH.abilio, 'Vamos ter que acender<br>outro fogo. 🔥', tA, tP);
  const k = prog(t, tU + 0.3, tU + 1.0); if (k > 0) { c.state.fade = k; c.ui(`<div class="abs" style="left:0;right:0;top:440px;text-align:center;font-weight:900;font-size:130px;color:#fff;opacity:${k};text-shadow:0 8px 0 #000">1 ANO ANTES</div>`); }
  vig(c, '255,90,20', 0.6);
};
// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tG = at(c, 'Grande Apagão'), tD = at(c, 'Um defeito'), tF = at(c, 'Isso é ficção'); c.sfx('blackout', tD + 0.6, 0.8); c.sfx('power', tG, 0.5);
  hide(c, []); c.env('citynight', { black: prog(t, tD, tD + 3.0) });
  c.cam([{ t: 0, p: [0, 40, 120], l: [0, 50, -120], f: 46 }, { t: c.dur, p: [0, 35, 95], l: [0, 45, -120], f: 46 }]);
  if (t > tG) title(c, 'O GRANDE APAGÃO', tG); if (t > tF) c.chip(960, 270, '⚠️ FICÇÃO', 'white', tF, 1e9);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tC = at(c, 'Sem caminhão'), tS = at(c, 'sem tomada'); c.sfx('wind', 0, 0.4);
  hide(c, []); c.env('street', { tod: 'gray', cars: 0 });
  for (let i = 0; i < 14; i++) { const x = -5 + (i % 5) * 2.4, z = 6 - Math.floor(i / 5) * 3; c.mini(i, { p: [x, 0, z - t * 1.2], ry: PI, a: 'walk', e: 'worried', s: 0.95 }); }
  c.cam([{ t: 0, p: [3, 3, 16], l: [0, 1.5, -10], f: 48 }, { t: c.dur, p: [2, 3.2, 12], l: [0, 1.5, -14], f: 48 }]);
  if (t > tC) c.chip(330, 120, '🚚 SEM COMIDA', 'red', tC, 1e9); if (t > tS) stampAt(c, tS, '🔌 SEM TOMADA', { top: 330, size: 110 });
};
SHOTS.b06 = (c) => {
  const t = c.t; const tM = at(c, 'maior planície'), tB = at(c, 'cento e cinquenta'), tR = at(c, 'O resto'); c.sfx('whoosh', 0.2, 0.5); c.sfx('pop', tB, 0.6);
  hide(c, []); PA(c, { water: 0.6, fly: 1, tuiu: 1 });
  c.cam([{ t: 0, p: [90, 60, 140], l: [0, 0, -20], f: 46 }, { t: c.dur, p: [60, 45, 110], l: [0, 0, -10], f: 46 }]);
  mapCard(c, 0.3);
  if (t > tM) cardAt(c, tM, '🌊 MAIOR PLANÍCIE ALAGÁVEL<br>DO PLANETA', { x: 560, y: 120, size: 44, b: '#4ab8e8' });
  if (t > tB) big(c, '~150.000 km²', tB, { x: 560, y: 420, size: 100 });
  if (t > tR) c.chip(560, 600, '🇧🇴 BOLÍVIA · 🇵🇾 PARAGUAI', 'white', tR, 1e9);
};
const BOAT = (t, dur) => ({ x: 6, z: lerp(70, 40, ease.o(clamp(t / dur))), ry: PI });
const onBoat = (c, b, dx, dz, o = {}) => { const wl = -1 + 1.9 * 0.6; return { t: 0, p: [b.x + dx, wl + 0.6, b.z + dz], ry: b.ry, a: 'idle', e2: 'neutral', ...o }; };
SHOTS.b07 = (c) => {
  const t = c.t; const tC = at(c, 'a Cris'), tJ = at(c, 'a doutora Joana'), tT = at(c, 'e a Tainá'), tJa = at(c, 'nunca tinha visto'); [tC, tJ, tT].forEach(q => c.sfx('pop', q + 0.3, 0.6)); c.sfx('waves', 0, 0.4);
  hide(c, ['cris', 'joana', 'taina']); const b = BOAT(t, c.dur); PA(c, { water: 0.6, boat: b, jac: 0.5 });
  c.track('cris', [onBoat(c, b, -0.5, -1.6, { e2: 'happy' })]); c.track('joana', [onBoat(c, b, 0.5, -0.6, { e2: 'neutral' })]); c.track('taina', [onBoat(c, b, 0, 1.6, { a: t > tJa ? 'point' : 'idle', e2: t > tJa ? 'surprised' : 'happy' })]);
  const who = [['cris', tC, tJ, 'CRIS · BIÓLOGA DE ONÇAS', 'green'], ['joana', tJ, tT, 'DRA. JOANA · A ÚNICA MÉDICA', 'blue'], ['taina', tT, c.dur, 'TAINÁ · 11 ANOS', 'gold']];
  const cur = who.find(w => t >= w[1] && t < w[2]);
  if (!cur) c.cam([{ t: 0, p: [b.x + 9, 4, b.z - 10], l: [b.x, 1, b.z], f: 46 }, { t: tC, p: [b.x + 8, 3.5, b.z - 9], l: [b.x, 1, b.z], f: 46 }]);
  else { c.frame(cur[0], { yaw: cur[0] === 'joana' ? -0.5 : 0.5, d: cur[0] === 'taina' ? 2.6 : 3.2, h: cur[0] === 'taina' ? 1.0 : 1.5, f: 40, t0: cur[1], t1: cur[2], to: { yaw: 0.35 } }); c.tag([c.CH[cur[0]].root.position.x, c.CH[cur[0]].root.position.y + (cur[0] === 'taina' ? 1.7 : 2.4), c.CH[cur[0]].root.position.z], cur[3], cur[4], cur[1], cur[2]); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tB = at(c, 'barco'), tQ = at(c, 'Quem recebeu'), tBe = at(c, 'berrante'), tA = at(c, 'aqui, quem manda'); c.sfx('waves', 0, 0.4); c.sfx('echo', tBe, 0.6);
  hide(c, ['abilio', 'cris', 'joana', 'taina']); const b = { x: 6, z: 38.5, ry: PI }; PA(c, { water: 0.6, boat: b, tuiu: 1 });
  c.track('cris', [onBoat(c, b, -0.5, -1.6, { e2: 'happy', ry: PI + 0.3 })]); c.track('joana', [onBoat(c, b, 0.5, -0.6, { ry: PI - 0.2 })]); c.track('taina', [onBoat(c, b, 0, -2.8, { e2: 'happy' })]);
  c.track('abilio', [{ t: 0, p: G(c, 5.2, 30.5), ry: 0.1, a: t > tBe && t < tA ? 'cheer' : t > tA ? 'point' : 'wave', e2: 'happy', hold: 'horn' }]);
  if (t < tQ - 0.2) c.cam([{ t: 0, p: [-18, 9, 52], l: [5, 1, 32], f: 46 }, { t: tQ, p: [-14, 7, 48], l: [5, 1, 32], f: 46 }]);
  else c.frame('abilio', { yaw: 0.45, d: 3.4, h: 1.5, f: 40, t0: tQ - 0.2, to: { d: 3.0 } });
  if (t > tQ && t < tA) c.tag([5.2, H(c, 5.2, 30.5) + 2.5, 30.5], 'SEU ABÍLIO · PEÃO DE COMITIVA', 'gold', tQ, tA);
  if (t > tA) cardAt(c, tA, '🌊 AQUI, QUEM MANDA É A ÁGUA', { y: 70, b: '#4ab8e8' });
};
// ================= ÁGUA =================
const slope = (c, t0, k) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; const w = 40 + 760 * k;
  c.ui(`<div class="abs" style="left:960px;top:110px;transform:translate(-50%,0) scale(${s});background:rgba(10,14,28,.9);border:5px solid #7ab8ff;border-radius:26px;padding:16px">
  <svg width="900" height="300" viewBox="0 0 900 300"><rect width="900" height="300" fill="#bfe0f6"/>
   <path d="M0,170 L900,196 L900,300 L0,300 Z" fill="#7a9a4a"/><path d="M50,${170 - 4} L${50 + w},${170 + w * 0.029 - 6} L${50 + w},${172 + w * 0.029} L50,172 Z" fill="#2a7ad6" opacity=".85"/>
   <text x="450" y="90" text-anchor="middle" font-size="40" font-weight="900" fill="#0a1a3a">ALGUNS CENTÍMETROS POR QUILÔMETRO</text>
   <text x="60" y="270" font-size="30" font-weight="900" fill="#fff">CABECEIRAS</text><text x="840" y="270" text-anchor="end" font-size="30" font-weight="900" fill="#fff">RIO PARAGUAI</text>
  </svg></div>`); };
SHOTS.b09 = (c) => {
  const t = c.t; const tA = at(c, 'alguns centímetros'), tQ = at(c, 'Quando chove'), tM = at(c, 'leva meses'); c.sfx('water', tQ, 0.5); c.sfx('pop', tA, 0.5);
  hide(c, []); PA(c, { water: lerp(0.3, 0.6, prog(t, tQ, c.dur)), rain: t > tQ ? 0.3 : 0 });
  c.cam([{ t: 0, p: [-40, 14, 70], l: [40, 0, -60], f: 50 }, { t: c.dur, p: [-34, 12, 62], l: [40, 0, -60], f: 50 }]);
  slope(c, tA - 0.2, prog(t, tQ, c.dur)); if (t > tM) c.chip(960, 460, '⏳ MESES', 'gold', tM, 1e9);
};
SHOTS.b10 = (c) => {
  const t = c.t; const tC = at(c, 'cordilheiras'), tE = at(c, 'É ali'), tV = at(c, 'Vila Tuiuiú'); c.sfx('whoosh', tC, 0.5); c.sfx('pop', tV, 0.6);
  hide(c, []); PA(c, { water: 0.62, herd: { x: 24, z: 12, r: 4, n: 0.5 }, tuiu: 1, fly: 0.5 });
  people(c, 8, { cx: 0, cz: 1, r0: 3, dr: 3, a: (i) => i % 3 ? 'idle' : 'walk' });
  if (t < tE - 0.2) c.cam([{ t: 0, p: [70, 30, 70], l: [0, 0, 0], f: 44 }, { t: tE, p: [60, 26, 60], l: [0, 0, 0], f: 44 }]);
  else c.cam([{ t: tE - 0.2, p: [26, 9, 34], l: [2, 2, -2], f: 46 }, { t: c.dur, p: [22, 8, 29], l: [2, 2, -2], f: 46 }]);
  if (t > tC && t < tE + 0.5) c.tag([18, 6, -20], 'CORDILHEIRA (NÃO ALAGA)', 'green', tC, tE + 0.5);
  if (t > tV) title(c, 'VILA TUIUIÚ', tV, { bg: '#2a8f5a' });
};
SHOTS.b11 = (c) => {
  const t = c.t; const tP = at(c, 'palafitas'), tT = at(c, 'tem ano'); c.sfx('water', tT, 0.6);
  hide(c, ['taina', 'joana']); const w = lerp(0.62, 1.45, ease.io(prog(t, tT, c.dur - 0.3))); PA(c, { water: w });
  const P = porch(c, 2, -0.5), Q = porch(c, 2, 0.8);
  c.track('taina', [{ t: 0, p: P.p, ry: P.ry, a: t > tT + 1.5 ? 'lookdown' : 'idle', e2: t > tT + 1.5 ? 'surprised' : 'happy' }]); c.track('joana', [{ t: 0, p: Q.p, ry: Q.ry, a: 'idle', e2: t > tT + 1.5 ? 'worried' : 'neutral' }]);
  const [hx, hz] = PAN_HOUSES[2]; const L = porch(c, 2, 0.2, 1.0).p, C = porch(c, 2, -4.5, 7.5).p;
  c.cam([{ t: 0, p: [C[0], 2.4, C[2]], l: [L[0], L[1] + 0.3, L[2]], f: 46 }, { t: c.dur, p: [lerp(C[0], L[0], 0.12), 2.4, lerp(C[2], L[2], 0.12)], l: [L[0], L[1] + 0.3, L[2]], f: 46 }]);
  const S = porch(c, 2, 2.0, 1.6).p; if (t > tP) c.tag([S[0], S[1] - 0.6, S[2]], 'PALAFITAS', 'gold', tP, 1e9);
};
// ================= VANTAGENS =================
const fishCard = (c, t0) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(card('🐟 <span style="color:#ffd21f">260+</span> ESPÉCIES DE PEIXE<div style="font-size:38px;margin-top:8px;color:#9fd0ff">PACU · PINTADO · DOURADO</div>', { y: 70, s, b: '#4ab8e8' })); };
SHOTS.b12 = (c) => {
  const t = c.t; const tD = at(c, 'duzentas e sessenta'), tT = at(c, 'A Tainá aprendeu'); c.sfx('splash', tT + 1.2, 0.6); c.sfx('ding', tD, 0.5);
  hide(c, ['taina', 'abilio']); PA(c, { water: 0.35, jac: 0.2, capy: 0.4 });
  const sx = BX + 15.2, sz = BZ - 4;
  c.track('taina', [{ t: 0, p: G(c, sx, sz), ry: -PI / 2 - 0.3, a: t > tT + 1.2 ? 'cheer' : 'hold', e2: t > tT + 1.2 ? 'happy' : 'neutral', hold: 'rod' }]);
  c.track('abilio', [{ t: 0, p: G(c, sx + 1.6, sz + 1.0), ry: -PI / 2 - 0.5, a: t > tT + 1.2 ? 'clap' : 'idle', e2: 'happy' }]);
  if (t > tT + 1.2) c.prop('bean', { p: [sx - 0.6, H(c, sx, sz) + 1.6 + 0.1 * Math.sin(t * 8), sz - 0.2], s: 3.5 });
  if (t < tT - 0.2) c.cam([{ t: 0, p: [sx - 14, 4, sz + 12], l: [sx, 1, sz], f: 46 }, { t: tT, p: [sx - 11, 3.5, sz + 10], l: [sx, 1, sz], f: 46 }]);
  else c.frame('taina', { yaw: 0.6, d: 3.0, h: 1.0, f: 42, t0: tT - 0.2, to: { d: 2.6 } });
  fishCard(c, tD - 0.3);
};
SHOTS.b13 = (c) => {
  const t = c.t; const tB = at(c, 'o capim brota'), tG = at(c, 'gado pantaneiro'), tD = at(c, 'duzentos anos'); c.sfx('whoosh', tB, 0.4); c.sfx('pop', tD, 0.6);
  hide(c, []); PA(c, { water: lerp(0.45, 0.25, t / c.dur), green: prog(t, tB, tB + 2.5), herd: { x: 30, z: 24, r: 9, n: 1 } });
  c.cam([{ t: 0, p: [52, 5, 44], l: [28, 1, 20], f: 46 }, { t: c.dur, p: [46, 4.5, 40], l: [28, 1, 20], f: 46 }]);
  if (t > tB) c.chip(330, 120, '🌱 CAPIM NOVO', 'green', tB, 1e9); if (t > tD) big(c, '200+ ANOS', tD, { y: 260 });
};
SHOTS.b14 = (c) => {
  const t = c.t; const tC = at(c, 'como as comitivas'), tB = at(c, 'berrante'), tA = at(c, 'a boiada inteira'); c.sfx('echo', tB, 0.7); c.sfx('echo', tB + 1.8, 0.5); c.sfx('footsteps', tA, 0.5);
  hide(c, ['abilio']); const hx = 30 + t * 1.1 * Math.sin(-2.2), hz = 34 + t * 1.1 * Math.cos(-2.2);
  PA(c, { green: 0.8, water: 0.2, herd: { x: 36, z: 42, r: 7, n: 1, walk: true, ry: -2.2 }, horses: [[hx, hz, -2.2, 1]] });
  c.track('abilio', [{ t: 0, p: [hx, H(c, hx, hz) + 1.25, hz - 0.05], ry: -2.2, a: t > tB ? 'cheer' : 'ride', e2: 'happy', hold: 'horn' }]);
  c.cam([{ t: 0, p: [hx + 2, 4.5, hz - 12], l: [hx + 4, 1.5, hz + 4], f: 46 }, { t: c.dur, p: [hx + 2 - 8, 4.5, hz - 12 - 5.5], l: [hx + 4 - 9, 1.5, hz + 4 - 6.5], f: 46 }]);
  if (t > tB) c.tag([hx, H(c, hx, hz) + 3.6, hz], '📯 BERRANTE', 'gold', tB, 1e9);
};
SHOTS.b15 = (c) => {
  const t = c.t; const tC = at(c, 'Capivara'), tTu = at(c, 'tuiuiú'), tJ = at(c, 'e jacaré'), tT = at(c, 'contava trinta'), tL = at(c, 'De longe'); c.sfx('pop', tC, 0.5); c.sfx('pop', tTu, 0.5); c.sfx('pop', tJ, 0.5); c.sfx('laugh', tL, 0.4);
  hide(c, ['taina', 'cris']); PA(c, { water: 0.3, jac: 1, capy: 1, tuiu: 1, fly: 1 });
  const sx = BX + 21, sz = BZ - 9;
  c.track('taina', [{ t: 0, p: G(c, sx, sz), ry: -2.1, a: t > tT ? 'point' : 'idle', e2: t > tL ? 'smirk' : 'surprised' }]); c.track('cris', [{ t: 0, p: G(c, sx + 1.2, sz - 0.8), ry: -2.0, a: 'idle', e2: 'happy' }]);
  if (t < tJ - 0.2) c.cam([{ t: 0, p: [BX + 6, 6, BZ + 22], l: [BX, 0, BZ - 2], f: 46 }, { t: tJ, p: [BX + 4, 5, BZ + 20], l: [BX, 0, BZ - 2], f: 46 }]);
  else if (t < tT - 0.2) c.cam([{ t: tJ - 0.2, p: [BX + 19, 1.4, BZ + 4], l: [BX + 12, -0.5, BZ + 1], f: 44 }, { t: tT, p: [BX + 18, 1.3, BZ + 3.6], l: [BX + 12, -0.5, BZ + 1], f: 44 }]);
  else c.frame('taina', { yaw: 0.5, d: 2.8, h: 1.0, f: 42, t0: tT - 0.2, to: { d: 2.5 } });
  [[tC, '🦫 CAPIVARA'], [tTu, '🦩 TUIUIÚ'], [tJ, '🐊 JACARÉ']].forEach(([q, l], i) => { if (t > q) c.chip(330, 120 + i * 90, l, 'green', q, 1e9); });
  if (t > tJ) big(c, 'MILHÕES', tJ + 0.4, { x: 1420, y: 160, size: 100 });
  if (t > tT) c.ui(bigNum('🐊 ' + Math.min(30, Math.floor(1 + (t - tT) * 18)), 1420, 380, { size: 90, color: '#5ad88a', glow: 'rgba(90,216,138,.6)' }));
};
// ================= PREÇO =================
const mosq = (c, k) => { if (k <= 0) return; const R = seeded(11); let h = ''; for (let i = 0; i < 90; i++) { const x = (R() * 1920 + Math.sin(c.t * 7 + i) * 30) | 0, y = (R() * 900 + Math.cos(c.t * 9 + i * 2) * 25) | 0; h += `<div class="abs" style="left:${x}px;top:${y}px;width:12px;height:12px;border-radius:50%;background:#111;box-shadow:0 0 4px #fff;opacity:${0.85 * k}"></div>`; } c.ui(h); };
SHOTS.b16 = (c) => {
  const t = c.t; const tM = at(c, 'mosquito'), tJ = at(c, 'A doutora Joana'), tF = at(c, 'fazer fumaça'); c.sfx('buzz', tM - 0.3, 0.7); c.sfx('crackle', tF, 0.4);
  hide(c, ['joana', 'taina']); PA(c, { tod: 'dusk', water: 0.45, fire: t > tF ? 1 : 0, lamp: 1 });
  c.track('joana', [{ t: 0, p: G(c, 1.6, 4.2), ry: 0.3, a: t > tJ ? 'talk' : 'wipe', e2: t > tJ ? 'neutral' : 'angry' }]); c.track('taina', [{ t: 0, p: G(c, -0.6, 4.6), ry: -0.4, a: t < tJ ? 'panic' : 'idle', e2: t < tJ ? 'scared' : 'neutral' }]);
  if (t < tJ - 0.2) c.cam([{ t: 0, p: [3, 2.6, 11], l: [0.6, 1.9, 3.6], f: 46 }, { t: tJ, p: [2.6, 2.5, 10], l: [0.6, 1.9, 3.6], f: 46 }]);
  else c.frame('joana', { yaw: 0.3, d: 3.4, h: 1.5, f: 42, t0: tJ - 0.2, to: { d: 3.0 } });
  mosq(c, prog(t, tM - 0.4, tM + 0.4) * (t > tF + 1 ? 0.4 : 1));
  if (t > tJ) cardAt(c, tJ + 0.5, '🛏️ MOSQUITEIRO · 🔥 FUMAÇA', { y: 70, b: '#5ad88a' });
};
SHOTS.b17 = (c) => {
  const t = c.t; const tR = at(c, 'ninguém anda sozinho'), tO = at(c, 'onças-pintadas'), tQ = at(c, 'Elas quase nunca'), tN = at(c, 'Mas quase nunca não'); c.sfx('crickets', 0, 0.5); c.sfx('dramatic', tN, 0.5);
  hide(c, ['cris', 'taina']); PA(c, { tod: 'night', water: 0.45, lamp: 1, fire: 0.6 });
  c.track('cris', [{ t: 0, p: G(c, -1.2, 5.6), ry: 0.4, a: t > tR && t < tO ? 'point' : 'talk', e2: 'worried', hold: 'light' }]); c.track('taina', [{ t: 0, p: G(c, 0.6, 5.2), ry: -1.3, a: 'idle', e2: 'scared' }]);
  c.frame('cris', { yaw: -0.3, d: 3.6, h: 1.4, f: 42, to: { d: 3.1 } });
  if (t > tR) cardAt(c, tR, '🌙 NINGUÉM ANDA SOZINHO À NOITE', { y: 70, b: '#ff6b4a' });
  if (t > tO) c.chip(1600, 320, '🐆 ONÇAS GIGANTES', 'gold', tO, 1e9);
  if (t > tN) { const k = clamp((t - tN) / 0.4); c.ui(`<div class="abs" style="left:1450px;top:650px;opacity:${k};font-size:90px">👀</div>`); }
};
SHOTS.b18 = (c) => {
  const t = c.t; const tQ = at(c, 'Quando a água'), tS = at(c, 'seco, seco'), tP = at(c, 'isso aqui é pasto'); c.sfx('wind', 0, 0.4); c.sfx('rustle', tS, 0.5);
  hide(c, ['abilio']); PA(c, { water: lerp(0.4, 0.05, prog(t, tQ, tS + 1)), dry: prog(t, tQ, tS + 1) });
  c.track('abilio', [{ t: 0, p: G(c, 3, -33), ry: PI - 0.4, a: t > tS ? 'kneel' : 'lookaround', e2: 'worried' }]);
  if (t < tP - 0.2) c.cam([{ t: 0, p: [-6, 6, -16], l: [6, 0.5, -50], f: 46 }, { t: tP, p: [-4, 5, -20], l: [6, 0.5, -50], f: 46 }]);
  else c.frame('abilio', { yaw: 0.5, d: 3.2, h: 1.1, f: 42, t0: tP - 0.2, to: { d: 2.8 } });
  if (t > tP) cardAt(c, tP, '🌾 PASTO = 🪵 LENHA', { y: 70, b: '#ffd21f' });
};
// ================= SECA =================
SHOTS.b19 = (c) => {
  const t = c.t; const tN = at(c, 'não veio'), tD = at(c, 'dourada'), tJ = at(c, 'Os jacarés'); c.sfx('wind', 0, 0.5); c.sfx('dramatic', tN, 0.5);
  hide(c, []); PA(c, { water: 0, dry: lerp(0.5, 1, prog(t, tD, tD + 2)), jac: 1, capy: 0.5 });
  if (t < tJ - 0.2) c.cam([{ t: 0, p: [40, 30, 60], l: [0, 0, 0], f: 44 }, { t: tJ, p: [32, 26, 50], l: [0, 0, 0], f: 44 }]);
  else c.cam([{ t: tJ - 0.2, p: [BX + 14, 5, BZ + 14], l: [BX, -1, BZ], f: 44 }, { t: c.dur, p: [BX + 11, 4, BZ + 11], l: [BX, -1, BZ], f: 44 }]);
  if (t > tN) title(c, 'A CHEIA NÃO VEIO', tN);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tV = at(c, 'de verdade'), tT = at(c, 'trinta por cento'), tU = at(c, 'Um estudo'), tD = at(c, 'dezessete milhões'); c.sfx('boom', tT, 0.6); c.sfx('boom', tD, 0.7);
  hide(c, []); PA(c, { tod: 'smoke', dry: 1, burnt: 400, smoke: 0.6 });
  c.cam([{ t: 0, p: [-30, 14, 60], l: [0, 2, -30], f: 46 }, { t: c.dur, p: [-24, 12, 50], l: [0, 2, -30], f: 46 }]);
  if (t > tV) c.chip(960, 90, '📰 PANTANAL, 2020 (REAL)', 'white', tV, 1e9);
  if (t > tT) big(c, '~30% QUEIMADO', tT, { y: 200, color: '#ff7a3a', glow: 'rgba(255,110,40,.7)' });
  if (t > tD) big(c, '~17 MILHÕES DE ANIMAIS', tD, { y: 420, size: 100, color: '#ffffff', glow: 'rgba(255,255,255,.4)' });
  if (t > tU) c.chip(960, 560, 'ESTIMATIVA · SCIENTIFIC REPORTS (2021)', 'blue', tU, 1e9);
};
const soil = (c, t0) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; const R = seeded(3); let dots = ''; for (let i = 0; i < 26; i++) { const f = 0.5 + 0.5 * Math.sin(c.t * 5 + i); dots += `<circle cx="${40 + R() * 620}" cy="${200 + R() * 110}" r="${5 + R() * 7}" fill="#ff8a2a" opacity="${0.4 + 0.6 * f}"/>`; }
  c.ui(`<div class="abs" style="left:960px;top:110px;transform:translate(-50%,0) scale(${s});background:rgba(10,14,28,.9);border:5px solid #ff7a3a;border-radius:26px;padding:16px">
  <svg width="700" height="360" viewBox="0 0 700 360"><rect width="700" height="160" fill="#5a4a46"/><rect y="160" width="700" height="170" fill="#2a1a14"/><rect y="330" width="700" height="30" fill="#4a3a2a"/>${dots}
   <text x="20" y="60" font-size="34" font-weight="900" fill="#fff">CINZA</text><text x="20" y="200" font-size="30" font-weight="900" fill="#ffb07a">FOLHAS E RAÍZES MORTAS (QUEIMANDO)</text></svg></div>`); };
SHOTS.b21 = (c) => {
  const t = c.t; const tD = at(c, 'debaixo da terra'), tB = at(c, 'Os brigadistas'), tV = at(c, 'ela voltava'); c.sfx('crackle', 0, 0.4); c.sfx('sizzle', tB + 1, 0.5);
  hide(c, []); PA(c, { tod: 'smoke', dry: 1, burnt: 400, smoke: 0.5 });
  for (let i = 0; i < 4; i++) c.mini(i, { p: G(c, -6 + i * 2.6, -40 + (i % 2)), ry: PI, a: t > tB && t < tV ? 'wipe' : 'idle', e: 'tired', s: 0.95 });
  c.cam([{ t: 0, p: [4, 3.5, -30], l: [-2, 0.5, -44], f: 46 }, { t: c.dur, p: [3, 3, -32], l: [-2, 0.5, -44], f: 46 }]);
  soil(c, tD - 0.2); if (t > tV) c.chip(960, 560, '🔁 A CHAMA VOLTAVA', 'red', tV, 1e9);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tR = at(c, 'caiu um raio'), tL = at(c, 'longe'), tE = at(c, 'E em uma hora'), tS = at(c, 'cobria o sol'); c.sfx('wind', 0, 0.6); c.sfx('crash', tR + 0.2, 0.8); c.sfx('dramatic', tS, 0.5);
  hide(c, ['cris', 'abilio']); const fired = t > tR + 0.4;
  PA(c, { tod: t < tE ? 'dusk' : 'smoke', dry: 1, bolt: t > tR && t < tR + 0.35 ? [-30, -170] : null, fireZ: fired ? (t < tE ? -172 : -150) : undefined, fireS: t < tE ? 0.6 : 1.4, smoke: fired ? (t < tE ? 0.4 : 1) : 0 });
  c.track('cris', [{ t: 0, p: G(c, -1, -25.5), ry: PI, a: t > tR ? 'point' : 'idle', e2: t > tR ? 'scared' : 'neutral' }]); c.track('abilio', [{ t: 0, p: G(c, 1, -26.1), ry: PI + 0.2, a: 'idle', e2: 'worried' }]);
  c.cam([{ t: 0, p: [3.5, 3.0, -20.5], l: [-10, 6, -120], f: 48 }, { t: c.dur, p: [3.2, 2.9, -21.2], l: [-10, 6, -120], f: 48 }]);
  if (t > tR && t < tR + 0.3) c.flash('#ffffff', 0.6 * (1 - (t - tR) / 0.3));
  if (t > tE) c.chip(330, 120, '⏱️ 1 HORA DEPOIS', 'red', tE, 1e9);
};
// ================= FOGO CONTRA FOGO =================
SHOTS.b23 = (c) => {
  const t = c.t; const tA = at(c, 'aceiro'), tU = at(c, 'uma faixa'), tT = at(c, 'Todo mundo pegou'), tTa = at(c, 'Até a Tainá'); c.sfx('crackle', 0, 0.3); c.sfx('chalk', tT, 0.3); for (let k = 0; k < 6; k++) c.sfx('hit', tT + 0.3 + k * 0.55, 0.25);
  hide(c, ['abilio', 'cris', 'joana', 'taina']); PA(c, { ...FIRE_D, fireZ: -130, aceiro: lerp(0.38, 0.62, prog(t, 0, c.dur)) });
  const xs = [-8, -5.5, -3, -0.5, 2]; const dig = (i) => ({ a: (Math.floor(t * 2 + i) % 2) ? 'crank' : 'idle' });
  [['abilio', 0], ['cris', 1], ['joana', 2], ['taina', 3]].forEach(([n, i]) => c.track(n, [{ t: 0, p: G(c, xs[i] + 1.6, -25.4), ry: PI, ...dig(i), e2: 'worried', hold: 'hoe' }]));
  for (let i = 0; i < 6; i++) c.mini(i, { p: G(c, -12 - i * 2.4, -25.4), ry: PI, a: (Math.floor(t * 2 + i) % 2) ? 'crank' : 'idle', e: 'worried', s: 0.95 });
  if (t < tT - 0.2) c.cam([{ t: 0, p: [4, 9, -16], l: [-6, 0.5, -28], f: 46 }, { t: tT, p: [3, 8, -17], l: [-6, 0.5, -28], f: 46 }]);
  else if (t < tTa - 0.2) c.cam([{ t: tT - 0.2, p: [-2, 2.5, -35], l: [-4, 1, -25], f: 46 }, { t: tTa, p: [-1, 2.4, -34], l: [-4, 1, -25], f: 46 }]);
  else c.frame('taina', { yaw: 0.4, d: 2.8, h: 1.0, f: 42, t0: tTa - 0.2, to: { d: 2.5 } });
  if (t > tA) title(c, 'ACEIRO', tA, { bg: '#8a6a4a' }); if (t > tU) c.chip(960, 190, 'FAIXA SEM CAPIM ENTRE O FOGO E A VILA', 'white', tU, 1e9);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tF = at(c, 'As fagulhas'), tJ = at(c, 'A doutora Joana'), tA = at(c, 'ardia nos olhos'); c.sfx('crackle', 0, 0.8); c.sfx('wind', 0, 0.6); c.sfx('cough', tA, 0.6); c.sfx('cough', tA + 1.2, 0.5);
  hide(c, ['joana', 'taina', 'cris']); PA(c, { ...FIRE_D, fireZ: lerp(-72, -62, t / c.dur), aceiro: 0.75, embers: 1 });
  c.track('joana', [{ t: 0, p: G(c, 0.6, -21), ry: -PI / 2 - 0.5, a: t > tJ ? 'hold' : 'idle', e2: 'worried', hold: 'cloth' }]);
  c.track('taina', [{ t: 0, p: G(c, 0.9, -22.4), ry: PI - 0.3, a: t > tA ? 'wipe' : 'idle', e2: t > tA ? 'cry' : 'scared' }]);
  c.track('cris', [{ t: 0, p: G(c, -0.4, -19.8), ry: 2.2, a: t > tA ? 'wipe' : 'idle', e2: 'tired', hold: 'cloth' }]);
  if (t < tJ - 0.2) c.cam([{ t: 0, p: [6, 3.5, -16], l: [-4, 4, -60], f: 48 }, { t: tJ, p: [5, 3.2, -17], l: [-4, 4, -60], f: 48 }]);
  else c.frame('joana', { yaw: 0.2, d: 3.4, h: 1.4, f: 42, t0: tJ - 0.2, to: { d: 3.0 } });
  if (t > tF && t < tJ) c.chip(960, 120, '✨ FAGULHAS VOAM 3 METROS FÁCIL', 'red', tF, tJ); vig(c, '255,90,20', 0.8);
};
const plan = (c, t0, stage) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:960px;top:170px;transform:translate(-50%,0) scale(${s});background:rgba(10,14,28,.9);border:5px solid #ffd21f;border-radius:26px;padding:16px">
  <svg width="1000" height="300" viewBox="0 0 1000 300"><rect width="1000" height="300" fill="#c8b070"/>
   <rect x="0" width="${stage >= 2 ? 560 : 0}" height="300" fill="#2a2522"/>
   <rect x="0" width="150" height="300" fill="#2a2522" opacity="${stage >= 2 ? 1 : 0}"/>
   <rect x="${stage >= 1 ? 700 : 2000}" width="${stage >= 2 ? 150 : 60}" x2="0" height="300" fill="#2a2522"/>
   <rect x="760" width="40" height="300" fill="#8a6a4a"/>
   <text x="880" y="160" text-anchor="middle" font-size="40" font-weight="900" fill="#0a1a3a">🏠 VILA</text>
   <text x="780" y="290" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">ACEIRO</text>
   <text x="100" y="140" font-size="44" font-weight="900" fill="#ff6a2a">🔥🔥 INCÊNDIO →</text>
   ${stage >= 1 ? '<text x="560" y="210" font-size="34" font-weight="900" fill="#ffd21f">← 🔥 CONTRAFOGO</text>' : ''}
  </svg></div>`); };
SHOTS.b25 = (c) => {
  const t = c.t; const tC = at(c, 'contrafogo'), tB = at(c, 'Os brigadistas'), tV = at(c, 'você acende'), tE = at(c, 'E ele vai queimando'); c.sfx('crackle', 0, 0.6); c.sfx('pop', tC, 0.5);
  hide(c, ['abilio', 'cris']); PA(c, { ...FIRE_D, fireZ: -80, aceiro: 1, embers: 0.4 });
  c.track('abilio', [{ t: 0, p: G(c, 1, -23), ry: 2.6, a: t > tV ? 'point' : 'talk', e2: 'deadpan' }]); c.track('cris', [{ t: 0, p: G(c, -0.6, -22), ry: PI / 2 + 0.6, a: 'idle', e2: 'worried' }]);
  c.cam([{ t: 0, p: [4, 2.2, -17.5], l: [0, 1.8, -23], f: 44 }, { t: c.dur, p: [3.6, 2.1, -18.2], l: [0, 1.8, -23], f: 44 }]);
  if (t > tC) title(c, 'CONTRAFOGO', tC, { bg: '#d6741c', top: 40, size: 70 }); plan(c, tV, t > tE ? 2 : 1);
  if (t > tB) c.chip(960, 560, 'TÉCNICA DE BRIGADISTAS · NÃO TENTE EM CASA', 'white', tB, 1e9);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tE = at(c, 'Eles esperaram'), tQ = at(c, 'Quando o vento virou'), tR = at(c, 'riscou o fósforo'), tA = at(c, 'andar contra'); c.sfx('wind', 0, 0.7); c.sfx('whoosh', tQ, 0.6); c.sfx('click', tR + 0.3, 0.6); c.sfx('crackle', tR + 0.6, 0.8);
  hide(c, ['abilio', 'cris', 'taina']); const lit = t > tR + 0.5;
  PA(c, { ...FIRE_D, fireZ: lerp(-72, -62, t / c.dur), aceiro: 1, backZ: lit ? lerp(-29.6, -40, ease.o(prog(t, tR + 0.5, c.dur))) : undefined, backS: lerp(0.4, 1.0, prog(t, tR + 0.5, tR + 2)) });
  c.track('abilio', [{ t: 0, p: G(c, 0.5, -28.6), ry: PI, a: t > tR - 0.2 && t < tR + 1.2 ? 'kneel' : 'idle', e2: 'deadpan', hold: t > tR - 0.2 && t < tR + 1.2 ? 'light' : null }]);
  c.track('cris', [{ t: 0, p: G(c, 3, -24.5), ry: PI + 0.3, a: 'idle', e2: 'scared' }]); c.track('taina', [{ t: 0, p: G(c, 4.2, -24), ry: PI + 0.4, a: t > tA ? 'point' : 'idle', e2: 'worried' }]);
  if (t < tQ - 0.2) c.frame('abilio', { yaw: 0.3, d: 3.4, h: 1.5, f: 42, to: { d: 3 }, t1: tQ });
  else if (t < tA - 0.2) c.cam([{ t: tQ - 0.2, p: [7.5, 2.4, -21], l: [0, 0.6, -31], f: 44 }, { t: tA, p: [7.2, 2.3, -21.6], l: [0, 0.6, -31], f: 44 }]);
  else c.cam([{ t: tA - 0.2, p: [10, 14, -12], l: [0, 0, -50], f: 46 }, { t: c.dur, p: [8, 16, -10], l: [0, 0, -52], f: 46 }]);
  if (t > tQ && t < tR) c.chip(330, 120, '🌬️ O VENTO VIROU', 'blue', tQ, tR);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tQ = at(c, 'Quando os dois'), tM = at(c, 'morreu ali'), tV = at(c, 'A vila estava'); c.sfx('crackle', 0, 0.6); c.sfx('sizzle', tM - 0.4, 0.6); c.sfx('cheer', tV, 0.6);
  hide(c, ['abilio', 'cris', 'joana', 'taina']); const meet = prog(t, 0, tM - 0.2); const done = t > tM - 0.2;
  PA(c, { ...FIRE_D, tod: done ? 'dawn' : 'smoke', aceiro: 1, fireZ: done ? undefined : lerp(-60, -47, meet), backZ: done ? undefined : lerp(-40, -46, meet), burnt: done ? -28.4 : undefined, smoke: done ? 0.3 : 1, fireS: lerp(1.6, 0.6, meet) });
  [['abilio', 0.5], ['cris', 2.2], ['joana', -1.2], ['taina', 3.4]].forEach(([n, x]) => c.track(n, [{ t: 0, p: G(c, x, -24.5), ry: PI, a: t > tV ? 'cheer' : 'idle', e2: t > tM ? 'happy' : 'worried' }]));
  for (let i = 0; i < 6; i++) c.mini(i, { p: G(c, -4 - i * 1.8, -23.8 - (i % 2) * 0.8), ry: PI, a: t > tV ? 'cheer' : 'idle', e: t > tM ? 'happy' : 'worried', s: 0.95 });
  if (t < tM - 0.2) c.cam([{ t: 0, p: [20, 22, -18], l: [0, 0, -48], f: 46 }, { t: tM, p: [18, 20, -20], l: [0, 0, -48], f: 46 }]);
  else c.cam([{ t: tM - 0.2, p: [4, 2.6, -34], l: [0, 1.6, -24], f: 46 }, { t: c.dur, p: [3.5, 2.4, -32.5], l: [0, 1.6, -24], f: 46 }]);
  if (t > tV) title(c, 'A VILA ESTAVA DE PÉ', tV, { bg: '#2a8f5a' });
};
// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tC = at(c, 'a chuva voltou'), tE = at(c, 'em poucos dias'), tV = at(c, 'verde'), tO = at(c, 'O Pantanal sabe'); c.sfx('water', tC, 0.5); c.sfx('twinkle', tV, 0.6);
  hide(c, ['taina']); const regrow = t > tE;
  PA(c, regrow ? { green: prog(t, tE, tV + 1), dry: 0, burnt: t < tV ? -28.4 : undefined, water: 0.1 } : { tod: 'storm', rain: 1, burnt: -28.4, dry: 1 });
  c.track('taina', [{ t: 0, p: G(c, 1, -24.5), ry: PI, a: regrow ? (t > tV ? 'cheer' : 'lookaround') : 'lookup', e2: regrow ? 'happy' : 'surprised' }]);
  if (!regrow) c.frame('taina', { yaw: 0.5, d: 3, h: 1.1, f: 42, to: { d: 2.6 } });
  else c.cam([{ t: tE, p: [6, 4, -18], l: [-2, 0.5, -40], f: 46 }, { t: c.dur, p: [5, 3.5, -20], l: [-2, 0.5, -40], f: 46 }]);
  if (t > tC && !regrow) c.chip(330, 120, '🌧️ SEMANAS DEPOIS', 'blue', tC, 1e9);
  if (t > tO) cardAt(c, tO, '🌱 O PANTANAL SE RECUPERA<div style="font-size:36px;color:#ffb07a;margin-top:6px">QUANDO O FOGO NÃO PASSA DA CONTA</div>', { y: 70, b: '#5ad88a' });
};
SHOTS.b29 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou no ritmo'), tF = at(c, 'respeitar o fogo'); c.sfx('whoosh', 0.2, 0.4);
  hide(c, []); PA(c, { tod: 'dusk', water: 0.6, more: true, fire: 1, lamp: 1, tuiu: 1, fly: 1, herd: { x: 24, z: 12, r: 4, n: 0.6 } });
  people(c, 12, { cx: 0, cz: 2, r0: 3.5, dr: 3, a: (i) => i % 3 ? 'idle' : 'walk', seed: 7 });
  c.cam([{ t: 0, p: [50, 22, 60], l: [0, 1, 0], f: 42 }, { t: c.dur, p: [42, 18, 52], l: [0, 1, 0], f: 42 }]);
  if (t > tR) c.ui(`<div class="abs" style="left:0;right:0;top:110px;text-align:center;font-weight:900;font-size:66px;color:#fff;text-shadow:0 6px 0 #000;opacity:${clamp((t - tR) / 0.4)}">SUBINDO E BAIXANDO COM A ÁGUA</div>`);
  if (t > tF) title(c, '🔥 RESPEITAR O FOGO', tF, { top: 230, bg: '#d6741c', size: 70 });
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Moraria'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  hide(c, ['cris', 'joana', 'abilio', 'taina']); c.env('outro');
  const w = t > tB;
  [['cris', -3.0, 0.25], ['joana', -1.0, 0.1], ['abilio', 1.0, -0.1], ['taina', 3.0, -0.25]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy', hold: n === 'abilio' ? 'horn' : null }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">MORARIA NUMA PALAFITA NO PANTANAL?</div>`);
    ['MORARIA 🐊', 'NEM PENSAR 🦟'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#7ab8ff'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
