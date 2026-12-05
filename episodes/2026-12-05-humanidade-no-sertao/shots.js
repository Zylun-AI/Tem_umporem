// LONGO: "E se a humanidade tivesse que recomeçar no sertão?" — palito, 1920x1080.
// Cenário novo: 'caatinga' (engine/envs17.js): Vila Mandacaru na origem; açude com parede de terra em z=−43 (topo y=3,2), bacia atrás (−z);
// sangradouro (canal) em x≈16,5 com entulho em (16,5; 2,4; −46); riacho em x=16,5 (z>−30); igrejinha no morrinho (−27,·,16); umbuzeiro (3,0,25).
// Também: farm, lab, outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { CAA_HOUSES, CAA_CHAPEL, CAA_UMBU, CAA_MAND, CAA_LVL, CAA_H } from '/engine/envs17.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  cicera: { style: 'palito', ...P0, shirt: 0xd8572a, trim: 0xf2e2b0, shorts: 0x3a4a6a, hair: 'lia', scale: 0.96 },
  damiao: { style: 'palito', ...P0, shirt: 0x8a5a2a, trim: 0x5a3a1a, shorts: 0x4a3424, hair: 'old', cap: 0x6a4424 },
  helo: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a9d8f, shorts: 0x2a3a5a, scale: 0.96 },
  tonim: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffd21f, shorts: 0x6a4a2a, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (x, z) => CAA_H(x, z);
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const CA = (c, p) => c.env('caatinga', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const sepia = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at center, rgba(255,190,110,${0.12 * k}) 35%, rgba(70,40,10,${0.6 * k}) 100%);pointer-events:none"></div>`);
// frente da casa i: ponto a d metros da porta, olhando pro centro (ry) — side desloca pro lado
const front = (i, d = 3.4, side = 0) => { const [x, z] = CAA_HOUSES[i]; const ry = Math.atan2(-x, -z); const s = Math.sin(ry), co = Math.cos(ry); const px = x + s * d + co * side, pz = z + co * d - s * side; return { p: [px, H(px, pz), pz], ry, back: ry + PI }; };
const cist = (c, i) => c.ENV.caatinga.g.userData.cist[i];
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z), z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 0) - z), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
const flashAt = (c, list) => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash('#dfe8ff', (1 - k / 0.35) * 0.75); c.sfx('boom', q, 0.6); return true; } } return false; };
const STORM = { tod: 'storm', dry: 0.9, rain: 1, lamp: 0.6, muddy: true };
// cortes: lista de [t0, fn]
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
// mapa do Brasil com o semiárido (ilustrativo)
const mapCard = (c, t0, o = {}) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:${o.x ?? 1470}px;top:${o.y ?? 110}px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #ffd21f;border-radius:26px;padding:16px 22px">
  <svg width="520" height="560" viewBox="0 0 520 560">
   <path d="M120,60 Q230,20 330,70 Q420,90 480,160 Q500,200 470,240 Q430,300 400,360 Q360,420 300,470 Q250,520 220,540 Q200,500 190,450 Q150,400 110,350 Q60,300 50,230 Q40,140 120,60 Z" fill="#3a6a4a" stroke="#fff" stroke-width="5"/>
   <path d="M330,130 Q420,130 455,175 Q465,215 430,250 Q400,300 360,330 Q320,330 300,290 Q290,230 300,180 Q310,140 330,130 Z" fill="#d8a64a" stroke="#ffd21f" stroke-width="5"/>
   <text x="378" y="232" text-anchor="middle" font-size="30" font-weight="900" fill="#3a1a0a">SEMIÁRIDO</text>
   <text x="200" y="300" font-size="44" font-weight="900" fill="#fff" opacity=".85">BRASIL</text>
  </svg></div>`); };
const S_DAM = [16.5, 2.4, -46];   // entulho do sangradouro

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tD = at(c, 'desabou'), tE = at(c, 'Em poucas horas'); c.sfx('wind', 0, 0.4); c.sfx('water', tD, 0.6);
  const rn = t < tD ? 0.05 : 1; const fl = flashAt(c, [tD, tD + 3.1, tE + 2.2]);
  hide(c, ['damiao']); CA(c, { ...STORM, rain: rn, bolt: fl ? [-30, -60] : null });
  cuts(c, [[0, () => c.cam([{ t: 0, p: [40, 22, 70], l: [0, 6, -30], f: 46 }, { t: tD, p: [34, 18, 60], l: [0, 6, -30], f: 46 }])],
    [tD + 0.1, (a, b) => { const f = front(4, 3.6); c.track('damiao', [{ t: 0, p: f.p, ry: f.ry, a: 'lookup', e2: 'surprised' }]); const P = f.p, dx = Math.sin(f.ry), dz = Math.cos(f.ry); c.cam([{ t: a, p: [P[0] + dx * 4.2 + dz * 1.4, 2.3, P[2] + dz * 4.2 - dx * 1.4], l: [P[0], 1.7, P[2]], f: 40 }, { t: b, p: [P[0] + dx * 3.6 + dz * 1.2, 2.2, P[2] + dz * 3.6 - dx * 1.2], l: [P[0], 1.7, P[2]], f: 40 }]); }],
    [at(c, 'caiu mais') - 0.1, (a, b) => c.cam([{ t: a, p: [-10, 9, 36], l: [0, 2, -10], f: 46 }, { t: b, p: [-7, 7.5, 29], l: [0, 2, -10], f: 46 }])]]);
  if (t < tD) c.chip(960, 140, '☀️ 2 ANOS SEM CHUVA', 'red', 0.3, tD);
  if (t > tD) title(c, '⛈️ O SERTÃO DESABOU', tD + 0.1, { bg: '#2a4a8a' });
  if (t > tE) cardAt(c, tE + 0.3, 'MAIS ÁGUA QUE EM 2 ANOS', { y: 750, b: '#4ab8e8' });
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tA = at(c, 'Toda essa água'), tE = at(c, 'enchendo rápido'), tS = at(c, 'Se a parede'); c.sfx('water', 0, 0.6); flashAt(c, [tS + 0.6]);
  hide(c, ['cicera']); CA(c, { ...STORM, acude: lerp(0.78, 0.9, prog(t, 0, tS)) });
  cuts(c, [[0, (a, b) => { c.track('cicera', [{ t: 0, p: [-6, 3.2, -42.6], ry: PI - 0.2, a: 'lookdown', e2: 'scared', hold: 'light' }]); c.cam([{ t: a, p: [2, 6.5, -36], l: [-8, 2.5, -52], f: 46 }, { t: b, p: [0, 6, -38], l: [-8, 2.5, -52], f: 46 }]); }],
    [tS - 0.1, (a, b) => c.cam([{ t: a, p: [10, 14, 40], l: [-6, 2, -40], f: 44 }, { t: b, p: [8, 11, 32], l: [-6, 2, -40], f: 44 }])]]);
  if (t > tE && t < tS) c.chip(960, 140, '📈 ENCHENDO RÁPIDO DEMAIS', 'red', tE, tS);
  if (t > tS) { c.tag([-8, 5.2, -43], '⚠️ PAREDE DE TERRA', 'red', tS, 1e9); c.tag([0, 4.5, 2], '🏠 80 CASAS', 'gold', tS + 1.5, 1e9); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tE = at(c, 'entupido'), tM = at(c, 'Mas pra entender'), tV = at(c, 'voltar três anos'); c.sfx('water', 0, 0.5); c.sfx('whoosh', tV, 0.6);
  hide(c, []); CA(c, { ...STORM, acude: 0.9, block: 1 });
  c.cam([{ t: 0, p: [16.5, 6.5, -35], l: [16.5, 2.6, -46], f: 44 }, { t: c.dur, p: [16.5, 5.6, -38.5], l: [16.5, 2.6, -46], f: 44 }]);
  c.tag([16.5, 4.6, -46], 'SANGRADOURO', 'gold', 0.3, tM);
  if (t > tE) stampAt(c, tE, '🚫 ENTUPIDO', { top: 760, size: 100 });
  const k = prog(t, tV + 0.3, tV + 1.0); if (k > 0) { c.state.fade = k; c.ui(`<div class="abs" style="left:0;right:0;top:440px;text-align:center;font-weight:900;font-size:130px;color:#fff;opacity:${k};text-shadow:0 8px 0 #000">3 ANOS ANTES</div>`); }
  vig(c, '0,0,20', 0.8);
};
// ================= COMEÇO =================
const fungus = (c, k, n = 40) => c.puffs([0, 0.6, 2], k, { color: 0x9a9a9a, spread: 14, rise: 1.4, grow: 1.4, op: 0.5, speed: 0.35 });
SHOTS.b04 = (c) => {
  const t = c.t; const tF = at(c, 'Ferrugem Cinza'), tU = at(c, 'umidade'), tI = at(c, 'Isso é ficção'); c.sfx('wind', 0, 0.4);
  hide(c, []); const k = prog(t, tU - 0.5, c.dur); c.env('farm', { plant: 1, dead: k, cycle: 0.25 }); fungus(c, k);
  c.cam([{ t: 0, p: [0, 3.2, 12], l: [0, 0.8, 0], f: 44 }, { t: c.dur, p: [0, 2.4, 8], l: [0, 0.6, 0], f: 44 }]);
  c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,120,120,${0.35 * k});pointer-events:none"></div>`);
  if (t > tF) title(c, '🍄 A FERRUGEM CINZA', tF, { bg: '#5a5a5a' }); if (t > tI) c.chip(960, 270, '⚠️ FICÇÃO', 'white', tI, 1e9);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tA = at(c, 'Em poucos anos'), tC = at(c, 'Até que os cientistas'), tN = at(c, 'não aguentava'); c.sfx('pop', tN, 0.6);
  hide(c, []);
  if (t < tC - 0.1) { c.env('farm', { plant: 1, dead: 1, cycle: 0.25 }); fungus(c, 1); c.cam([{ t: 0, p: [14, 6, 14], l: [0, 0.5, 0], f: 44 }, { t: tC, p: [10, 5, 10], l: [0, 0.5, 0], f: 44 }]);
    ['🌾 TRIGO', '🍚 ARROZ', '🌽 MILHO'].forEach((l, i) => { const q = tA + 0.6 + i * 0.7; if (t > q) c.chip(560 + i * 400, 160, l + ' ❌', 'red', q, 1e9); }); }
  else { c.env('lab', { power: 1, dispOk: true, timer: '☀️ 45 °C', level: 0.9, mist: 0 }); for (let i = 0; i < 4; i++) c.mini(i, { p: [-1.5 + i * 1.1, 0, 1.2], ry: 0.2 - i * 0.12, a: i % 2 ? 'think' : 'write', e: 'surprised' });
    c.cam([{ t: tC, p: [1.5, 2.4, 6.8], l: [0.5, 1.6, -2], f: 46 }, { t: c.dur, p: [1.2, 2.3, 6.0], l: [0.5, 1.6, -2], f: 46 }]);
    if (t > tN) cardAt(c, tN, '☀️ SOL FORTE + 🏜️ AR SECO = 🍄❌', { y: 120, b: '#ffd21f', size: 58 }); }
  c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,120,120,${t < tC ? 0.3 : 0});pointer-events:none"></div>`);
};
SHOTS.b06 = (c) => {
  const t = c.t; const tO = at(c, 'Ou seja'), tN = at(c, 'esse lugar tem nome'), tS = at(c, 'o sertão'); c.sfx('whoosh', 0.2, 0.5); c.sfx('pop', tS, 0.6);
  hide(c, []); CA(c, { dry: 0.8, heat: 1, acude: 0.55, goats: { x: 20, z: 30, r: 5, n: 0.6 } });
  c.cam([{ t: 0, p: [-60, 30, 110], l: [0, 0, -10], f: 44 }, { t: c.dur, p: [-45, 22, 85], l: [0, 0, -10], f: 44 }]);
  if (t > tO) cardAt(c, tO, '🏜️ O MAIS SECO = O MAIS SEGURO', { x: 560, y: 120, b: '#ffd21f', size: 46 });
  mapCard(c, tN); if (t > tS) title(c, '🌵 O SERTÃO', tS, { top: 640, bg: '#c8741c' });
};
SHOTS.b07 = (c) => {
  const t = c.t; const tC = at(c, 'Caatinga'), tS = at(c, 'São uns'), tD = at(c, 'um décimo'); c.sfx('whoosh', 0.2, 0.4); c.sfx('pop', tS, 0.6);
  hide(c, []); CA(c, { dry: 0.85, flower: 0 });
  const [mx, mz] = CAA_MAND; c.cam([{ t: 0, p: [-26, 3.2, -8], l: [mx, 3.5, mz], f: 44 }, { t: c.dur, p: [-36, 10, 4], l: [-10, 1, -20], f: 46 }]);
  if (t > tC) title(c, 'CAATINGA', tC, { bg: '#5a8a3a' }); if (t > tC + 0.8) c.chip(960, 240, '🇧🇷 SÓ EXISTE NO BRASIL', 'green', tC + 0.8, 1e9);
  if (t > tS) big(c, '~860.000 km²', tS, { y: 520, size: 120 }); if (t > tD) c.chip(960, 680, '≈ 1/10 DO PAÍS', 'gold', tD, 1e9);
};
const WALK = (t, dur, z0 = 58, z1 = 34) => lerp(z0, z1, ease.o(clamp(t / dur)));
SHOTS.b08 = (c) => {
  const t = c.t; const tC = at(c, 'a Cícera'), tH = at(c, 'a doutora Helô'), tT = at(c, 'e o Tonim'), tN = at(c, 'nunca tinha visto'); [tC, tH, tT].forEach(q => c.sfx('pop', q + 0.3, 0.6)); c.sfx('footsteps', 0, 0.4);
  hide(c, ['cicera', 'helo', 'tonim']); CA(c, { dry: 0.9 });
  const z = WALK(t, c.dur); const walking = t < c.dur - 0.6;
  c.track('cicera', [{ t: 0, p: G(-3.6, z - 0.6), ry: PI, a: walking ? 'walk' : 'idle', e2: 'happy', hold: 'bag' }]);
  c.track('helo', [{ t: 0, p: G(-2.0, z + 0.8), ry: PI, a: walking ? 'walk' : 'idle', e2: 'worried', hold: 'suitcase' }]);
  c.track('tonim', [{ t: 0, p: G(-0.4, z - 2.2), ry: PI, a: t > tN ? 'point' : (walking ? 'walk' : 'idle'), e2: t > tN ? 'surprised' : 'happy' }]);
  const who = [['cicera', tC, tH, 'CÍCERA · AGRÔNOMA CEARENSE', 'green'], ['helo', tH, tT, 'DRA. HELÔ · A ÚNICA MÉDICA', 'blue'], ['tonim', tT, c.dur, 'TONIM · 10 ANOS', 'gold']];
  const cur = who.find(w => t >= w[1] && t < w[2]);
  if (!cur) c.cam([{ t: 0, p: [6, 3, z - 9], l: [-2.5, 1.2, z], f: 46 }, { t: tC, p: [5, 2.8, z - 8], l: [-2.5, 1.2, z], f: 46 }]);
  else { const Y = { cicera: [0.5, 0.3], helo: [-0.45, -0.3], tonim: [-0.5, -0.3] }[cur[0]]; c.frame(cur[0], { yaw: Y[0], d: cur[0] === 'tonim' ? 2.8 : 3.4, h: cur[0] === 'tonim' ? 0.95 : 1.5, f: 40, t0: cur[1], t1: cur[2], to: { yaw: Y[1] } });
    const P = c.CH[cur[0]].root.position; c.tag([P.x, P.y + (cur[0] === 'tonim' ? 1.7 : 2.4), P.z], cur[3], cur[4], cur[1], cur[2]); }
  if (t > tN) { const [mx, mz] = CAA_MAND; c.tag([mx, 7.4, mz], '🌵 MANDACARU', 'green', tN + 0.2, 1e9); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tQ = at(c, 'Quem recebeu'), tO = at(c, 'Ele olhou'), tA = at(c, 'aqui ninguém'); c.sfx('pop', tQ + 0.4, 0.5);
  hide(c, ['damiao', 'cicera', 'helo', 'tonim']); CA(c, { dry: 0.9, goats: { x: 8, z: 30, r: 3, n: 0.5 } });
  const DP = G(-2.6, 28.0); c.track('damiao', [{ t: 0, p: DP, ry: 0, a: t > tA ? 'talk' : (t < tO ? 'wave' : 'idle'), e2: t > tA ? 'smirk' : 'happy' }]);
  c.track('cicera', [{ t: 0, p: G(-3.5, 32.6), ry: PI, a: 'idle', e2: 'happy', hold: 'bag' }]); c.track('helo', [{ t: 0, p: G(-1.6, 33.0), ry: PI - 0.2, a: 'idle', e2: 'worried', hold: 'suitcase' }]); c.track('tonim', [{ t: 0, p: G(-2.7, 31.6), ry: PI, a: 'idle', e2: 'scared' }]);
  if (t < tA - 0.2) { c.frame('damiao', { yaw: -0.4, d: 3.8, h: 1.6, f: 40, to: { d: 3.2 } }); if (t > tQ) c.tag([DP[0], DP[1] + 2.6, DP[2]], 'SEU DAMIÃO · VAQUEIRO', 'gold', tQ, tA); }
  else { c.cam([{ t: tA - 0.2, p: [4.5, 2.6, 27.5], l: [-2.6, 1.4, 30.2], f: 42 }, { t: c.dur, p: [4.0, 2.5, 28.4], l: [-2.6, 1.4, 30.2], f: 42 }]);
    cardAt(c, tA, '💧 AQUI NINGUÉM MORRE DE SEDE,<br>SE SOUBER GUARDAR ÁGUA', { y: 70, b: '#4ab8e8', size: 48 }); }
};
// ================= MATA BRANCA =================
SHOTS.b10 = (c) => {
  const t = c.t; const tA = at(c, 'Árvore sem folha'), tN = at(c, 'O nome Caatinga'), tM = at(c, 'mata branca'); c.sfx('wind', 0, 0.5);
  hide(c, ['cicera', 'helo', 'tonim']); CA(c, { dry: 1, heat: 1, acude: 0.25 });
  const P = [-24, -28]; c.track('cicera', [{ t: 0, p: G(P[0], P[1]), ry: PI + 0.5, a: 'lookaround', e2: 'worried' }]); c.track('helo', [{ t: 0, p: G(P[0] + 1.6, P[1] + 0.6), ry: PI - 0.3, a: 'idle', e2: 'sad' }]); c.track('tonim', [{ t: 0, p: G(P[0] + 0.8, P[1] + 1.4), ry: PI, a: 'idle', e2: 'worried' }]);
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [P[0] + 6, 4, P[1] + 12], l: [P[0] - 4, 1, P[1] - 10], f: 44 }, { t: b, p: [P[0] + 4, 3.5, P[1] + 9], l: [P[0] - 4, 1, P[1] - 10], f: 44 }])],
    [tN - 0.2, (a, b) => c.cam([{ t: a, p: [P[0] - 5, 2.0, P[1] - 7], l: [P[0] + 0.8, 1.3, P[1] + 0.6], f: 40 }, { t: b, p: [P[0] - 4.5, 2.0, P[1] - 6], l: [P[0] + 0.8, 1.3, P[1] + 0.6], f: 40 }])]]);
  ['🍂 SEM FOLHA', '🪵 GALHO CINZA', '🟫 CHÃO RACHADO'].forEach((l, i) => { const q = tA + i * 0.8; if (t > q && t < tN) c.chip(400 + i * 560, 140, l, 'white', q, tN); });
  if (t > tM) cardAt(c, tM, 'CAA = MATA · TINGA = BRANCA', { y: 110, b: '#ffffff', size: 56 });
};
const twig = (c, t0, open) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:1450px;top:150px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #5ad88a;border-radius:26px;padding:18px">
   <svg width="460" height="300" viewBox="0 0 460 300"><rect x="20" y="120" width="${open ? 190 : 420}" height="60" rx="18" fill="#8a8478"/>${open ? '<rect x="250" y="120" width="190" height="60" rx="18" fill="#8a8478"/><ellipse cx="210" cy="150" rx="14" ry="30" fill="#6abf3a" stroke="#d8d0b8" stroke-width="5"/><ellipse cx="250" cy="150" rx="14" ry="30" fill="#6abf3a" stroke="#d8d0b8" stroke-width="5"/>' : ''}
   <text x="230" y="60" text-anchor="middle" font-size="34" font-weight="900" fill="#fff">${open ? 'POR DENTRO: VERDE 🌱' : 'POR FORA: SECO'}</text></svg></div>`); };
SHOTS.b11 = (c) => {
  const t = c.t; const tQ = at(c, 'quebrou'), tV = at(c, 'por dentro'), tE = at(c, 'Elas derrubam'); c.sfx('click', tQ + 0.4, 0.7);
  hide(c, ['damiao', 'tonim']); CA(c, { dry: 1, acude: 0.25 });
  const P = G(-22, -24); c.track('damiao', [{ t: 0, p: P, ry: 0.8, a: t > tQ ? 'hold' : 'idle', e2: t > tV ? 'smirk' : 'neutral', hold: t > tQ ? 'marker' : null }]); c.track('tonim', [{ t: 0, p: G(-20.6, -23.0), ry: -2.2, a: 'idle', e2: t > tV ? 'surprised' : 'neutral' }]);
  c.frame([-21.4, P[1], -23.6], { yaw: 1.9, d: 4.6, h: 1.4, f: 40, to: { d: 4.0 } });
  twig(c, tQ + 0.3, t > tV); if (t > tE) cardAt(c, tE, '🍂 DERRUBAM AS FOLHAS PRA NÃO PERDER ÁGUA', { y: 750, b: '#5ad88a', size: 44 });
};
SHOTS.b12 = (c) => {
  const t = c.t; const tQ = at(c, 'E quando a chuva'), tV = at(c, 'o cinza vira'), tT = at(c, 'ligado a mata'); c.sfx('water', tQ, 0.4); c.sfx('twinkle', tV, 0.6);
  hide(c, []); const g = prog(t, tV - 0.6, tV + 1.8); CA(c, { dry: 1 - g, green: g, rain: t > tQ && t < tV + 0.6 ? 0.6 : 0, acude: lerp(0.25, 0.6, g) });
  c.cam([{ t: 0, p: [-50, 18, 40], l: [-10, 0, -20], f: 46 }, { t: c.dur, p: [-38, 13, 30], l: [-10, 0, -20], f: 46 }]);
  if (t > tV) title(c, '⬜ ➜ 🟩', tV, { bg: '#2a8f5a' }); if (t > tT) cardAt(c, tT, '🔌 A MATA LIGADA NA TOMADA', { y: 750, b: '#5ad88a' });
};
// ================= SABEDORIA =================
const roots = (c, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:1500px;top:230px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #ffd21f;border-radius:26px;padding:16px">
   <svg width="480" height="420" viewBox="0 0 480 420"><rect width="480" height="150" fill="#bfe0f6"/><rect y="150" width="480" height="270" fill="#8a5a32"/>
   <ellipse cx="240" cy="70" rx="150" ry="45" fill="#5a8a3a"/><rect x="225" y="90" width="30" height="62" fill="#7a6a5a"/>
   <path d="M240,150 Q200,210 120,250 M240,150 Q260,230 330,280 M240,150 Q240,240 230,330 M240,150 Q300,180 380,200" stroke="#6a4a2a" stroke-width="9" fill="none"/>
   ${[[120, 255], [330, 285], [230, 335], [380, 205], [170, 225]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#e8d8a8" stroke="#6a4a2a" stroke-width="4"/>`).join('')}
   <text x="240" y="400" text-anchor="middle" font-size="32" font-weight="900" fill="#ffd21f">💧 BATATAS NAS RAÍZES</text></svg></div>`); };
SHOTS.b13 = (c) => {
  const t = c.t; const tU = at(c, 'umbuzeiro'), tG = at(c, 'Ele guarda'), tE = at(c, 'Euclides'), tS = at(c, 'a árvore sagrada'); c.sfx('pop', tU, 0.5); c.sfx('pop', tG + 0.3, 0.5);
  hide(c, ['tonim']); CA(c, { dry: 0.7, umbu: 1, goats: { x: 9, z: 30, r: 2.5, n: 0.4 } });
  const [ux, uz] = CAA_UMBU; c.track('tonim', [{ t: 0, p: G(ux + 2.0, uz + 3.0), ry: -0.6 + PI, a: t < tG ? 'lookup' : 'eat', e2: 'happy', hold: t > tG ? 'ball' : null }]);
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [ux + 6.5, 2.6, uz + 7.5], l: [ux + 1, 2.2, uz + 1], f: 44 }, { t: b, p: [ux + 5.5, 2.4, uz + 6.5], l: [ux + 1, 2.2, uz + 1], f: 44 }])],
    [tE - 0.1, (a, b) => c.frame('tonim', { yaw: 0.5, d: 3.0, h: 1.0, f: 40, t0: a, t1: b, to: { d: 2.6 } })]]);
  if (t > tU && t < tE) title(c, '🌳 UMBUZEIRO', tU, { bg: '#5a8a3a' }); roots(c, tG + 0.2);
  if (t > tS) cardAt(c, tS, '“A ÁRVORE SAGRADA DO SERTÃO”<br><span style="font-size:32px;color:#ffd21f">— Euclides da Cunha, Os Sertões (1902)</span>', { x: 640, y: 110, b: '#ffd21f', size: 46 });
};
SHOTS.b14 = (c) => {
  const t = c.t; const tR = at(c, 'virou relógio'), tP = at(c, 'E a palma'), tC = at(c, 'cabras'), tV = at(c, 'que as vacas'); c.sfx('twinkle', tR, 0.5);
  hide(c, ['cicera']); const [mx, mz] = CAA_MAND;
  if (t < tP - 0.1) { CA(c, { dry: 0.8, flower: prog(t, tR, tR + 2.5) }); c.track('cicera', [{ t: 0, p: G(mx - 2.2, mz + 2.4), ry: -1.07, a: 'pointup', e2: 'happy' }]);
    c.cam([{ t: 0, p: [mx - 9, 2.8, mz + 7], l: [mx - 1, 3.0, mz + 1], f: 42 }, { t: tP, p: [mx - 8.4, 2.9, mz + 6.5], l: [mx - 1, 3.4, mz + 1], f: 42 }]);
    if (t > tR) cardAt(c, tR, '🌼 FLORIU? A CHUVA VEM AÍ', { y: 90, b: '#ffd21f' }); if (t > tR) c.chip(960, 920, 'SABEDORIA POPULAR', 'white', tR + 1.5, 1e9); }
  else { CA(c, { dry: 0.6, palma: 1, goats: { x: 29, z: 20.5, r: 3.5, n: 0.9, ry: PI } }); c.cam([{ t: tP - 0.1, p: [36, 4, 30], l: [29, 0.6, 15], f: 44 }, { t: c.dur, p: [34, 3.4, 27], l: [29, 0.6, 15], f: 44 }]);
    if (t > tP) title(c, '🌵 PALMA: CACTO QUASE SEM ESPINHO', tP, { bg: '#5a8a3a', size: 66 }); if (t > tC) c.chip(700, 300, '🐐 CABRA AGUENTA A SECA', 'green', tC, 1e9); if (t > tV) c.chip(1220, 300, '🐄 VACA SOFRE MAIS', 'red', tV, 1e9); }
};
const cistDiag = (c, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:1450px;top:150px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #4ab8e8;border-radius:26px;padding:16px">
   <svg width="500" height="360" viewBox="0 0 500 360"><path d="M30,140 L170,60 L310,140 Z" fill="#b5532f"/><rect x="50" y="140" width="240" height="170" fill="#f2ece0"/><rect x="120" y="220" width="50" height="90" fill="#3a5a8a"/>
   <path d="M300,140 L340,140 L340,200" stroke="#9a9a9a" stroke-width="10" fill="none"/><rect x="330" y="200" width="150" height="110" rx="20" fill="#eceae2"/><rect x="338" y="${300 - 90 * Math.min(1, (c.t - t0) / 3)}" width="134" height="${90 * Math.min(1, (c.t - t0) / 3)}" rx="10" fill="#4ab8e8"/>
   ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${60 + i * 45}" y1="${10 + ((c.t * 120 + i * 37) % 40)}" x2="${55 + i * 45}" y2="${30 + ((c.t * 120 + i * 37) % 40)}" stroke="#7ab8ff" stroke-width="5"/>`).join('')}
   <text x="250" y="345" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">TELHADO ➜ CALHA ➜ CISTERNA</text></svg></div>`); };
SHOTS.b15 = (c) => {
  const t = c.t; const tC = at(c, 'cisterna de placa'), tU = at(c, 'Uma caixa redonda'), tD = at(c, 'dezesseis mil'), tA = at(c, 'água de beber'); c.sfx('pop', tC, 0.5); c.sfx('pop', tD, 0.7); c.sfx('water', tU + 1, 0.4);
  hide(c, ['helo', 'cicera']); CA(c, { dry: 0.6 });
  const [cx, cz] = cist(c, 0); c.track('cicera', [{ t: 0, p: G(cx + 1.6, cz + 2.2), ry: -2.51, a: t > tU ? 'point' : 'idle', e2: 'happy' }]); c.track('helo', [{ t: 0, p: G(cx + 1.9, cz - 1.7), ry: -0.84, a: 'idle', e2: 'surprised' }]);
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [cx + 9, 3.4, cz + 6], l: [cx, 1.2, cz], f: 42 }, { t: b, p: [cx + 7.5, 3.0, cz + 5], l: [cx, 1.2, cz], f: 42 }])],
    [tD - 0.2, (a, b) => c.cam([{ t: a, p: [cx + 7.4, 2.5, cz + 0.3], l: [cx + 0.5, 1.2, cz + 0.2], f: 42 }, { t: b, p: [cx + 6.8, 2.4, cz + 0.3], l: [cx + 0.5, 1.2, cz + 0.2], f: 42 }])]]);
  if (t > tC && t < tD) title(c, '💧 CISTERNA DE PLACA', tC, { bg: '#2a6ab8' }); cistDiag(c, tU + 0.2);
  if (t > tD) big(c, '16.000 LITROS', tD, { x: 560, y: 220, size: 120, color: '#7ad8ff', glow: 'rgba(120,200,255,.6)' });
  if (t > tA) cardAt(c, tA, '🥤 BEBER + 🍲 COZINHAR NA ESTIAGEM', { x: 560, y: 360, b: '#4ab8e8', size: 42 });
};
// ================= O PREÇO =================
const months = (c, t0) => { if (c.t < t0) return; const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:960px;top:120px;transform:translate(-50%,0) scale(${k});display:flex;gap:10px">${M.map((m, i) => `<div style="width:84px;padding:12px 0;border-radius:14px;text-align:center;font-weight:900;font-size:40px;color:#fff;background:${i >= 1 && i <= 4 ? '#2a7ad6' : '#c8741c'}">${m}<div style="font-size:34px">${i >= 1 && i <= 4 ? '🌧️' : '☀️'}</div></div>`).join('')}</div>`); };
SHOTS.b16 = (c) => {
  const t = c.t; const tC = at(c, 'Chove pouco'), tN = at(c, 'No resto do ano'), tE = at(c, 'evaporando'); c.sfx('wind', 0, 0.4);
  hide(c, []); CA(c, { dry: 0.9, heat: 1, acude: lerp(0.55, 0.3, prog(t, tN, c.dur)) });
  c.cam([{ t: 0, p: [-30, 12, -20], l: [-12, 0, -65], f: 44 }, { t: c.dur, p: [-26, 10, -24], l: [-12, 0, -65], f: 44 }]);
  months(c, tC + 0.5); if (t > tE) { stampAt(c, tE, '☀️ EVAPORA', { top: 800, size: 100 }); c.puffs([-12, CAA_LVL(0.35), -62], 1, { color: 0xffffff, spread: 18, rise: 4, op: 0.25, speed: 0.4 }); }
  c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(255,200,120,.12);pointer-events:none"></div>`);
};
SHOTS.b17 = (c) => {
  const t = c.t; const tG = at(c, 'Grande Seca'), tQ = at(c, 'quinhentas mil'); c.sfx('wind', 0, 0.6); c.sfx('dramatic', tG, 0.5);
  hide(c, []); CA(c, { dry: 1, heat: 1, acude: 0, plant: 0.8, dead: 1, cist: false });
  c.cam([{ t: 0, p: [40, 8, 6], l: [20, 1, -10], f: 44 }, { t: c.dur, p: [34, 7, 2], l: [20, 1, -10], f: 44 }]);
  sepia(c, 1); if (t > tG) big(c, '1877', tG, { y: 220, size: 160, color: '#ff6a4a', glow: 'rgba(255,80,40,.6)' }); if (t > tQ) cardAt(c, tQ, '≈ 500 MIL MORTES NO NORDESTE<br><span style="font-size:30px;color:#ccc">estimativa · Agência Senado</span>', { y: 360, b: '#ff6a4a', size: 50 });
};
SHOTS.b18 = (c) => {
  const t = c.t; const tN = at(c, 'no sertão, a gente'), tT = at(c, 'Toda gota'); c.sfx('water', tT, 0.4);
  hide(c, ['damiao', 'tonim']); CA(c, { dry: 0.7 });
  const f = front(3, 3.8, 0), f2 = front(3, 4.6, -1.3); c.track('damiao', [{ t: 0, p: f.p, ry: f.ry, a: t > tN ? 'talk' : 'idle', e2: 'smirk' }]); c.track('tonim', [{ t: 0, p: f2.p, ry: f2.ry - 0.9, a: 'idle', e2: 'happy' }]);
  c.frame('damiao', { yaw: 0.45, d: 4.8, h: 1.75, up: 0.3, f: 40, to: { d: 4.3 } });
  if (t > tN) cardAt(c, tN, 'NO SERTÃO, A GENTE NÃO PLANTA SÓ FEIJÃO.<br><span style="color:#7ad8ff">A GENTE PLANTA ÁGUA. 💧</span>', { y: 70, b: '#ffd21f', size: 46 });
};
// ================= A SECA =================
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'E veio o primeiro'), tV = at(c, 'Vila Mandacaru'), tC = at(c, 'cada uma com'), tA = at(c, 'um açude grande'); c.sfx('twinkle', tP, 0.5); c.sfx('pop', tV, 0.6);
  hide(c, []); CA(c, { dry: 0, green: 1, more: true, acude: 0.62, plant: 1, umbu: 1, goats: { x: 29, z: 20, r: 4, n: 1 } }); people(c, 14, { cx: 0, cz: 2, r0: 3, dr: 4, a: (i) => i % 3 ? 'idle' : 'walk', seed: 3 });
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [60, 30, 70], l: [5, 0, -5], f: 44 }, { t: b, p: [50, 25, 60], l: [5, 0, -5], f: 44 }])],
    [tA - 0.2, (a, b) => c.cam([{ t: a, p: [24, 18, 0], l: [-12, 1, -50], f: 44 }, { t: b, p: [20, 16, -4], l: [-12, 1, -50], f: 44 }])]]);
  ['🌽 MILHO', '🫘 FEIJÃO', '🟢 UMBU'].forEach((l, i) => { const q = tP + 0.8 + i * 0.6; if (t > q && t < tV) c.chip(560 + i * 400, 150, l, 'green', q, tV); });
  if (t > tV && t < tA) { title(c, 'VILA MANDACARU', tV, { bg: '#2a8f5a' }); if (t > tC) c.chip(960, 270, '🏠 80 CASAS · 💧 80 CISTERNAS', 'gold', tC, 1e9); }
  if (t > tA) { c.tag([-14, 6, -43], 'PAREDE DE TERRA', 'gold', tA, 1e9); c.tag([-14, 5, -66], 'AÇUDE', 'blue', tA + 0.5, 1e9); }
};
SHOTS.b20 = (c) => {
  const t = c.t; const tU = at(c, 'Um ano'), tD = at(c, 'Dois anos'), tC = at(c, 'As cisternas'), tB = at(c, 'barro rachado'); c.sfx('wind', 0, 0.6); c.sfx('hit', tB, 0.5);
  hide(c, []); const k = prog(t, tU - 0.5, tD + 1.5); CA(c, { dry: Math.min(1, 0.3 + k), green: Math.max(0, 0.6 - k * 1.5), acude: lerp(0.55, 0, k), heat: 1, plant: 1, dead: k });
  if (t < tB - 0.2) c.cam([{ t: 0, p: [-30, 14, -26], l: [-12, 0, -65], f: 44 }, { t: tB, p: [-26, 12, -30], l: [-12, 0, -65], f: 44 }]);
  else c.cam([{ t: tB - 0.2, p: [-12, 4.5, -52], l: [-14, -1, -64], f: 44 }, { t: c.dur, p: [-12, 3.6, -55], l: [-14, -1, -64], f: 44 }]);
  if (t > tU) c.chip(700, 140, '☀️ 1 ANO', 'red', tU, 1e9); if (t > tD) c.chip(1220, 140, '☀️☀️ 2 ANOS', 'red', tD, 1e9); if (t > tC && t < tB) c.chip(960, 260, '💧 CISTERNAS AGUENTARAM', 'blue', tC, tB);
  if (t > tB) stampAt(c, tB, 'BARRO RACHADO', { top: 560, size: 100 });
};
SHOTS.b21 = (c) => {
  const t = c.t; const tJ = at(c, 'jogou galho'), tS = at(c, 'no sangradouro'), tO = at(c, 'o canal do lado'), tP = at(c, 'Pra que sangradouro'); c.sfx('crash', tJ + 0.6, 0.4); c.sfx('crash', tJ + 2.2, 0.4);
  hide(c, []); CA(c, { dry: 1, heat: 1, acude: 0.05, block: prog(t, tJ - 0.3, tO + 1) });
  for (let i = 0; i < 4; i++) { const ph = ((t * 0.18 + i * 0.25) % 1); const z = lerp(-34, -43.6, ph); c.mini(i, { p: [15.6 + (i % 2) * 1.6, H(16.5, z), z], ry: PI, a: 'carry', e: 'neutral', s: 0.95 }); }
  if (t < tO - 0.1) c.cam([{ t: 0, p: [24, 7, -30], l: [16.5, 2.2, -44], f: 44 }, { t: tO, p: [22, 6.4, -32], l: [16.5, 2.2, -44], f: 44 }]);
  else c.cam([{ t: tO - 0.1, p: [-2, 14, -20], l: [8, 1.5, -46], f: 44 }, { t: c.dur, p: [0, 12, -22], l: [8, 1.5, -46], f: 44 }]);
  if (t > tS) c.tag([16.5, 5.2, -46], 'SANGRADOURO', 'gold', tS, 1e9); if (t > tO) c.tag([-12, 5, -43], 'PAREDE', 'white', tO, 1e9);
  if (t > tO) { const k = pop(t, tO, 0.3) || 1; c.ui(`<div class="abs" style="left:420px;top:140px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #4ab8e8;border-radius:22px;padding:12px"><svg width="380" height="200" viewBox="0 0 380 200"><rect width="380" height="200" fill="#c8a878"/><rect x="0" y="0" width="380" height="80" fill="#4a7a9a"/><rect x="0" y="80" width="280" height="30" fill="#8a6a4a"/><path d="M290,40 L290,200 L360,200 L360,40" fill="#6aa8d8"/><text x="190" y="160" text-anchor="middle" font-size="28" font-weight="900" fill="#3a1a0a">PAREDE</text><text x="325" y="30" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">SANGRA-</text><text x="325" y="190" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">DOURO ⬇</text></svg></div>`); }
  if (t > tP) cardAt(c, tP, '🤷 PRA QUE SANGRADOURO, SE NÃO CHOVE?', { y: 750, b: '#ff6a4a', size: 50 });
};
SHOTS.b22 = (c) => {
  const t = c.t; const tS = at(c, 'O Seu Damião sentiu'), tE = at(c, 'ela vem'); c.sfx('wind', 0, 0.6); c.sfx('twinkle', 0.3, 0.5); c.sfx('boom', tE + 0.6, 0.4);
  hide(c, ['damiao']); const [mx, mz] = CAA_MAND; CA(c, { tod: 'dusk', dry: 1, flower: 1, acude: 0.05, block: 1, lamp: 0.4 });
  if (t < tS - 0.1) c.cam([{ t: 0, p: [mx + 6, 3.0, mz + 6], l: [mx, 4.8, mz], f: 42 }, { t: tS, p: [mx + 5, 3.2, mz + 5], l: [mx, 5.2, mz], f: 42 }]);
  else { c.track('damiao', [{ t: 0, p: G(mx - 2.5, mz + 2.5), ry: -0.9, a: t < tE ? 'lookup' : 'talk', e2: t < tE ? 'neutral' : 'deadpan' }]); c.frame('damiao', { yaw: 0.25, d: 3.6, h: 1.6, f: 40, t0: tS, to: { d: 3.1 } }); }
  if (t < tS) cardAt(c, 0.4, '🌼 O MANDACARU FLORIU', { y: 90, b: '#ffd21f' });
  if (t > tE) cardAt(c, tE, '“ELA VEM. E VEM BRAVA.” ⛈️', { y: 90, b: '#ff6a4a', size: 56 });
};
// ================= O AÇUDE =================
SHOTS.b23 = (c) => {
  const t = c.t; const tV = at(c, 'E é aqui'), tA = at(c, 'o açude sobe'), tM = at(c, 'Já tem água'); c.sfx('water', 0, 0.6); flashAt(c, [0.6, tM + 0.4]);
  hide(c, ['cicera']); CA(c, { ...STORM, acude: lerp(0.86, 0.92, t / c.dur), block: 1, leak: prog(t, tM - 0.3, tM + 1.2) });
  if (t < tM - 0.2) { c.cam([{ t: 0, p: [-6, 6.5, -38], l: [-10, 2.6, -55], f: 44 }, { t: tM, p: [-6, 6, -39.5], l: [-10, 2.6, -55], f: 44 }]); c.torch([-6, 9, -41], [-10, 2.6, -52], 90); if (t > tA) big(c, '+50 cm/h', tA, { y: 200, size: 120, color: '#ff6a4a', glow: 'rgba(255,80,40,.6)' }); }
  else { c.track('cicera', [{ t: 0, p: G(-4.6, -36.2), ry: PI + 0.5, a: 'hold', e2: 'scared', hold: 'light' }]); c.cam([{ t: tM - 0.2, p: [-12.5, 2.3, -32.5], l: [-7.5, 1.2, -39.5], f: 42 }, { t: c.dur, p: [-12, 2.1, -33.2], l: [-7.5, 1.2, -39.5], f: 42 }]); c.torch([-4.6, 1.5, -36.2], [-8, 1.0, -40], 60);
    stampAt(c, tM + 0.2, '💧 MINANDO', { top: 120, size: 100 }); }
  vig(c, '0,0,20', 0.8);
};
const overDiag = (c, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1; const u = clamp((c.t - t0 - 1.2) / 3);
  c.ui(`<div class="abs" style="left:520px;top:110px;transform:translate(-50%,0) scale(${k * 0.62});transform-origin:50% 0;background:rgba(10,14,28,.92);border:5px solid #ff6a4a;border-radius:26px;padding:18px">
   <svg width="900" height="380" viewBox="0 0 900 380"><rect width="900" height="380" fill="#1a2030"/><rect y="320" width="900" height="60" fill="#6a4a2a"/>
   <path d="M0,${110} L330,${110} L330,320 L0,320 Z" fill="#4a7a9a"/>
   <path d="M260,320 L400,${100} L480,${100} L620,320 Z" fill="#9a7a52"/>
   ${u > 0 ? `<path d="M330,${100 - 12 * u} L480,${100 - 12 * u} Q560,${180} 620,320 L${560 - 60 * u},320 Q${500},${200} ${470 - 60 * u},${100 + 70 * u} L${410},${100 + 80 * u} Z" fill="#4a7a9a" opacity=".9"/><path d="M${460 - 40 * u},${100 + 10} Q${520 - 30 * u},${170 + 60 * u} ${580 - 40 * u},${300}" stroke="#2a1a0a" stroke-width="${10 + 30 * u}" fill="none" opacity=".8"/>` : ''}
   <text x="450" y="50" text-anchor="middle" font-size="30" font-weight="900" fill="#ff6a4a">ÁGUA POR CIMA = PAREDE COMIDA DE CIMA PRA BAIXO</text>
   <text x="150" y="220" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">AÇUDE</text><text x="760" y="300" text-anchor="middle" font-size="32" font-weight="900" fill="#ffd21f">VILA ➜</text></svg></div>`); };
SHOTS.b24 = (c) => {
  const t = c.t; const tB = at(c, 'barragem de terra'), tP = at(c, 'passa por cima'), tM = at(c, 'em minutos'); c.sfx('water', 0, 0.5); flashAt(c, [tM]);
  hide(c, ['cicera', 'damiao']); CA(c, { ...STORM, acude: 0.93, block: 1, leak: 1 });
  c.track('cicera', [{ t: 0, p: [-3, 3.2, -42.6], ry: 0.6, a: t > tB ? 'talk' : 'point', e2: 'scared', hold: 'light' }]); c.track('damiao', [{ t: 0, p: [-1.5, 3.2, -42.4], ry: -1.8, a: 'idle', e2: 'worried' }]);
  c.cam([{ t: 0, p: [1.5, 5.2, -36.5], l: [-4.4, 4.0, -43], f: 42 }, { t: c.dur, p: [1.2, 5, -37.5], l: [-4.4, 4.0, -43], f: 42 }]);
  overDiag(c, tB + 0.2); if (t > tM) stampAt(c, tM, '⏱️ EM MINUTOS', { top: 860, size: 90 });
  vig(c, '0,0,20', 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tJ = at(c, 'O Seu Damião junta'), tC = at(c, 'eles correm'), tT = at(c, 'tudo tem que sair'), tL = at(c, 'Na lama'); c.sfx('water', 0, 0.5); c.sfx('hit', tT, 0.4); c.sfx('hit', tT + 0.6, 0.4); c.sfx('hit', tT + 1.2, 0.4); const fl = flashAt(c, [tL, tL + 1.6]);
  hide(c, ['damiao']); const bk = lerp(1, 0.55, prog(t, tT - 0.5, c.dur)); CA(c, { ...STORM, acude: 0.94, block: bk, leak: 1, bolt: fl ? [40, -70] : null, rainAt: [16, -44] });
  const dig = (i) => { const x = 15.2 + (i % 3) * 1.3, z = -43.6 + Math.floor(i / 3) * 1.1; return { p: [x, H(x, z), z], ry: PI + (i % 2 ? 0.3 : -0.3), a: 'crank', e: 'worried', s: 0.95 }; };
  if (t < tC - 0.1) { for (let i = 0; i < 6; i++) { const z = lerp(-20, -28, t / tC); c.mini(i, { p: [10 + (i % 3) * 1.2, 0, z + Math.floor(i / 3) * 1.2], ry: PI - 0.4, a: 'run', e: 'worried', s: 0.95 }); }
    c.track('damiao', [{ t: 0, p: [11, 0, lerp(-21.5, -29.5, t / tC)], ry: PI - 0.4, a: 'run', e2: 'angry', hold: 'hoe' }]); c.frame('damiao', { yaw: 0.6, d: 4.8, h: 1.5, f: 42 }); c.torch([12, 3, -18], [11, 0, -28], 50); }
  else { for (let i = 0; i < 6; i++) c.mini(i, dig(i)); c.track('damiao', [{ t: 0, p: G(16.5, -43.2), ry: PI, a: 'crank', e2: 'angry', hold: 'hoe' }]);
    c.cam([{ t: tC - 0.1, p: [16.5, 6.2, -35.5], l: [16.5, 2.5, -45.5], f: 44 }, { t: c.dur, p: [17.5, 5.6, -37], l: [16.5, 2.5, -45.5], f: 44 }]); c.torch([16.5, 6, -38], [16.5, 2.5, -46], 70);
    if (t > tT) cardAt(c, tT, '🪨 GALHO, PEDRA, ENTULHO: TUDO TEM QUE SAIR', { y: 80, b: '#ffd21f', size: 46 }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tA = at(c, 'acordam as famílias'), tI = at(c, 'igrejinha'); c.sfx('knock', tA, 0.6); c.sfx('footsteps', tA + 1, 0.5); flashAt(c, [0.8]);
  hide(c, ['helo', 'tonim']); CA(c, { ...STORM, acude: 0.95, lamp: 1 });
  const [CX, CZ] = CAA_CHAPEL; const k = prog(t, 0, c.dur);
  const path = (u) => { const x = lerp(-8, CX + 3.5, u), z = lerp(4, CZ, u); return [x, H(x, z), z]; };
  c.track('helo', [{ t: 0, p: path(0.15 + 0.6 * k), ry: -1.45, a: 'walk', e2: 'worried', hold: 'light' }]); c.track('tonim', [{ t: 0, p: path(0.1 + 0.6 * k).map((v, i) => i === 2 ? v + 1.2 : v), ry: -1.45, a: 'walk', e2: 'scared' }]);
  for (let i = 0; i < 10; i++) { const u = clamp(0.02 + 0.6 * k - (i + 1) * 0.04); const q = path(u); c.mini(i, { p: [q[0] + 1.5, q[1], q[2] + (i % 3 - 1) * 1.1], ry: -1.45, a: 'walk', e: 'worried', s: i % 4 === 0 ? 0.65 : 0.95 }); }
  c.cam([{ t: 0, p: [4, 5, 18], l: [-14, 2.5, 8], f: 44 }, { t: c.dur, p: [-4, 6.5, 22], l: [-22, 4, 12], f: 44 }]);
  c.torch([-10, 6, 12], [-18, 2, 10], 50);
  if (t > tI) c.tag([CX, H(CX, CZ) + 7.6, CZ], '⛪ IGREJINHA NO ALTO', 'green', tI, 1e9);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tU = at(c, 'um palmo'), tL = at(c, 'a última pedra'), tS = at(c, 'sangrar'); c.sfx('water', 0, 0.5); c.sfx('splash', tL + 0.4, 0.8); c.sfx('cheer', tS + 0.3, 0.6);
  const open = t > tL; hide(c, ['damiao']); CA(c, { ...STORM, rain: 0.8, acude: open ? lerp(0.965, 0.92, prog(t, tL, c.dur)) : 0.965, block: open ? 0 : 0.25, spill: open ? prog(t, tL, tL + 1.2) : 0, leak: 0.8 });
  if (t < tL - 0.1) { c.cam([{ t: 0, p: [-6, 3.9, -41.0], l: [-6, 3.0, -48], f: 42 }, { t: tL, p: [-6, 3.85, -41.6], l: [-6, 3.0, -48], f: 42 }]);
    if (t > tU) { stampAt(c, tU, '✋ A UM PALMO DO TOPO', { top: 140, size: 90 }); } }
  else { c.track('damiao', [{ t: 0, p: G(15.0, -41.0), ry: 0.6, a: t > tS ? 'cheer' : 'idle', e2: t > tS ? 'happy' : 'surprised', hold: 'hoe' }]);
    for (let i = 0; i < 5; i++) { const x = 13.2 + (i % 2) * 0.9, z = -39.5 + i * 1.0; c.mini(i, { p: [x, H(x, z), z], ry: 0.8, a: t > tS ? 'cheer' : 'idle', e: 'happy', s: 0.95 }); }
    c.cam([{ t: tL - 0.1, p: [22, 7, -30], l: [16.5, 1.5, -42], f: 44 }, { t: c.dur, p: [21, 6, -32], l: [16.5, 1.5, -42], f: 44 }]); c.torch([20, 7, -32], [16.5, 1.5, -42], 60);
    if (t > tS) title(c, '🌊 SANGROU!', tS, { bg: '#2a8f5a' }); }
  vig(c, '0,0,20', 0.7);
};
// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'A parede aguentou'), tF = at(c, 'é festa'), tN = at(c, 'Na manhã seguinte'); c.sfx('water', 0, 0.5); c.sfx('cheer', tF, 0.6);
  hide(c, ['cicera', 'damiao', 'helo', 'tonim']); CA(c, { tod: 'dawn', dry: 0.6, green: 0.2, acude: 0.9, spill: 1, flags: t > tF });
  c.track('cicera', [{ t: 0, p: G(13.6, 34.0), ry: PI / 2 + 0.3, a: 'idle', e2: 'happy' }]); c.track('damiao', [{ t: 0, p: G(13.4, 36.4), ry: PI / 2 + 0.3, a: t > tF ? 'cheer' : 'idle', e2: 'happy', hold: 'hoe' }]);
  c.track('helo', [{ t: 0, p: G(13.0, 31.8), ry: PI / 2 + 0.2, a: 'clap', e2: 'happy' }]); c.track('tonim', [{ t: 0, p: G(14.2, 35.2), ry: PI / 2 + 0.3, a: t > tF ? 'cheer' : 'point', e2: 'happy' }]);
  for (let i = 0; i < 14; i++) { const x = 8.5 + (i % 4) * 1.2, z = 29 + Math.floor(i / 4) * 2.4 + (i % 2) * 0.8; c.mini(i, { p: [x, H(x, z), z], ry: PI / 2 + 0.3, a: t > tF && i % 2 ? 'cheer' : 'idle', e: 'happy', s: 0.95 }); }
  if (t < tN - 0.1) c.cam([{ t: 0, p: [20, 12, -30], l: [-6, 2, -45], f: 44 }, { t: tN, p: [24, 10, -24], l: [-6, 2, -45], f: 44 }]);
  else c.cam([{ t: tN - 0.1, p: [22.5, 3.4, 25], l: [13, 1.2, 34], f: 42 }, { t: c.dur, p: [21.5, 3.2, 26], l: [13, 1.2, 34], f: 42 }]);
  if (t > tP && t < tN) title(c, '✅ A PAREDE AGUENTOU', tP, { bg: '#2a8f5a' }); if (t > tF) cardAt(c, tF, '🎉 AÇUDE SANGRANDO = FESTA', { y: 750, b: '#5ad88a' });
};
SHOTS.b29 = (c) => {
  const t = c.t; const tT = at(c, 'Três dias'), tU = at(c, 'O umbuzeiro'), tF = at(c, 'o Tonim plantou'); c.sfx('twinkle', 0.3, 0.6); c.sfx('pop', tF + 0.5, 0.5);
  hide(c, ['tonim']); const g = prog(t, 0, tU); CA(c, { dry: 1 - g, green: g, umbu: t > tU ? 1 : 0, acude: 0.85, flower: 0.5, goats: { x: 29, z: 20, r: 4, n: 1 } });
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [-40, 14, 50], l: [0, 1, 0], f: 44 }, { t: b, p: [-32, 12, 42], l: [0, 1, 0], f: 44 }])],
    [tU - 0.1, (a, b) => { const [ux, uz] = CAA_UMBU; c.cam([{ t: a, p: [ux + 8, 3.4, uz + 8], l: [ux, 2.8, uz], f: 44 }, { t: b, p: [ux + 7, 3.2, uz + 7], l: [ux, 2.8, uz], f: 44 }]); }],
    [tF - 0.1, (a, b) => { const f = front(2, 3.6, 1.6); c.track('tonim', [{ t: 0, p: f.p, ry: f.ry, a: 'kneel', e2: 'happy', hold: 'bean' }]); c.frame('tonim', { yaw: 0.4, d: 2.8, h: 0.7, f: 40, t0: a, t1: b, to: { d: 2.4 } }); }]]);
  if (t > tT) c.chip(960, 120, '🗓️ 3 DIAS DEPOIS', 'white', tT, 1e9); if (t > tF) cardAt(c, tF + 0.3, '🫘 O PRIMEIRO PÉ DE FEIJÃO', { y: 750, b: '#5ad88a' });
};
SHOTS.b30 = (c) => {
  const t = c.t; const tE = at(c, 'E a Cícera escreveu'), tO = at(c, 'o sertanejo'); c.sfx('page', 0.3, 0.5); c.sfx('crackle', 0, 0.5);
  hide(c, ['cicera', 'damiao', 'helo', 'tonim']); CA(c, { tod: 'dusk', green: 1, dry: 0, fire: 1, flags: true, lamp: 1, more: true, acude: 0.8 });
  c.track('cicera', [{ t: 0, p: G(-1.6, 4.6), ry: 2.6, a: 'write', e2: 'happy', hold: 'book' }]); c.track('damiao', [{ t: 0, p: G(2.2, 3.6), ry: -2.2, a: 'idle', e2: 'happy' }]);
  c.track('helo', [{ t: 0, p: G(1.6, 0.0), ry: -0.9, a: 'clap', e2: 'happy' }]); c.track('tonim', [{ t: 0, p: G(-1.8, -0.2), ry: 0.9, a: 'dance', e2: 'happy' }]);
  people(c, 14, { cx: 0, cz: 2, r0: 4.6, dr: 2.5, a: (i) => i % 3 ? 'dance' : 'clap', e: 'happy', seed: 4 });
  c.cam([{ t: 0, p: [-6, 3.0, 12.5], l: [0, 1.4, 2], f: 42 }, { t: c.dur, p: [-5, 2.8, 11], l: [0, 1.4, 2], f: 42 }]);
  if (t > tO) cardAt(c, tO, '“O SERTANEJO É, ANTES DE TUDO, UM FORTE.”<br><span style="font-size:32px;color:#ffd21f">— Euclides da Cunha, Os Sertões (1902)</span>', { y: 80, b: '#ffd21f', size: 48 });
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b31 = (c) => {
  const t = c.t; const tQ = at(c, 'Aguentaria'), tM = at(c, 'Escreve aqui'), tS = at(c, 'E se inscreve'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6);
  hide(c, ['cicera', 'helo', 'damiao', 'tonim']); c.env('outro');
  const w = t > tS + 1.5;
  [['cicera', -3.0, 0.25], ['helo', -1.0, 0.1], ['damiao', 1.0, -0.1], ['tonim', 3.0, -0.25]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy', hold: n === 'damiao' ? 'hoe' : null }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">AGUENTARIA A VIDA NO SERTÃO?</div>`);
    ['AGUENTO 🌵', 'NEM PENSAR 🥵'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#ffb04a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
