// LONGO: "E se a humanidade tivesse que recomeçar nas estepes da Mongólia?" — palito, 1920x1080.
// Cenário novo: 'steppe' (engine/envs15.js): gers em volta da origem (porta pra +z), curral em (24,−18), serra subindo em −z (z<−40),
// pedra em (−9,−52), interior de ger em x=300 (fogão no centro, camas em x=300±3,5). Também: street (cidade vazia), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  yasmin: { style: 'palito', ...P0, shirt: 0x2a9a6a, trim: 0xf2f2f2, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  osvaldo: { style: 'palito', ...P0, shirt: 0x9a3a1a, trim: 0xe8d8b0, shorts: 0x2a2a30, hair: 'old', cap: 0x3a2a1a },
  rita: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd23c2a, shorts: 0x2a3a5a, scale: 0.96 },
  miguel: { style: 'palito', ...P0, shirt: 0xff8a1a, trim: 0x1a3a6a, shorts: 0x1a3a6a, cap: 0xd62828, scale: 0.66 },
  altan: { style: 'palito', ...P0, shirt: 0x2a4ab0, trim: 0xffd21f, shorts: 0x2a2a6a, hair: 'lia', scale: 0.9 },
};
const IX = 300;                                    // interior do ger
const CORRAL = [24, -18], ROCK = [-9, -52];
const TRAIL = [[22, -22], [14, -34], [6, -46], [0, -58], [-4, -70], [-6, -84]];
const WINTER = { tod: 'gray', snow: 1, crust: 1, smoke: 1 };
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (c, x, z) => c.ENV.steppe.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, H(c, x, z) + dy, z];
const SP = (c, p) => { c.env('steppe', p); const hs = c.ENV.steppe.g.userData.horses; hs.forEach((h, i) => h.scale.setScalar(p.foal && i === p.foal ? 0.6 : 1)); };
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const cold = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(150,200,255,${0.45 * k});pointer-events:none"></div>`);
const redv = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(200,20,20,${0.5 * k});pointer-events:none"></div>`);
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, (o.flat ? 0 : H(c, x, z)), z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 0) - z), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: 0.95 }); } };
// interior: pessoas em volta do fogão (5 lugares)
const SEATS = { yasmin: [-1.9, 1.2, 2.1], osvaldo: [1.9, 1.3, -2.2], rita: [-2.2, -1.1, 1.1], miguel: [1.2, 2.0, -2.6], altan: [0.4, -2.3, 0.05] };
const inside = (c, o = {}) => { for (const [n, [x, z, ry]] of Object.entries(SEATS)) { if (o.only && !o.only.includes(n)) { c.track(n, [{ t: 0, p: [0, -50, 0] }]); continue; } const a = (o.a && o.a[n]) || 'floor'; c.track(n, [{ t: 0, p: [IX + x, a === 'floor' ? 0.02 : 0, z], ry, a, e2: (o.e && o.e[n]) || o.e2 || 'worried', hold: o.hold && o.hold[n] }]); } };
const herdAlong = (u) => { const N = TRAIL.length; const f = clamp(u) * (N - 1), a = Math.floor(f), b = Math.min(N - 1, a + 1), w = f - a; return [lerp(TRAIL[a][0], TRAIL[b][0], w), lerp(TRAIL[a][1], TRAIL[b][1], w), Math.atan2(TRAIL[b][0] - TRAIL[a][0], TRAIL[b][1] - TRAIL[a][1])]; };
// mapa: Mongólia x Amazonas (silhuetas ilustrativas)
const sizeMap = (c, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:960px;top:120px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #7ab8ff;border-radius:26px;padding:18px 30px">
  <svg width="1100" height="420" viewBox="0 0 1100 420">
   <path d="M60,170 Q110,90 230,100 Q330,60 420,110 Q500,120 480,190 Q470,260 380,270 Q300,320 200,290 Q90,290 70,230 Z" fill="#d8a040" stroke="#fff" stroke-width="5"/>
   <text x="270" y="200" text-anchor="middle" font-size="40" font-weight="900" fill="#1a1a1a">MONGÓLIA</text>
   <text x="270" y="370" text-anchor="middle" font-size="40" font-weight="900" fill="#fff">1,56 milhão de km²</text>
   <path d="M640,150 Q700,80 820,100 Q920,80 1000,140 Q1050,200 990,250 Q950,320 840,300 Q740,320 680,270 Q610,220 640,150 Z" fill="#3aa05a" stroke="#fff" stroke-width="5"/>
   <text x="830" y="210" text-anchor="middle" font-size="40" font-weight="900" fill="#fff">AMAZONAS</text>
   <text x="830" y="370" text-anchor="middle" font-size="40" font-weight="900" fill="#fff">1,56 milhão de km²</text>
   <text x="550" y="215" text-anchor="middle" font-size="70" font-weight="900" fill="#ffd21f">≈</text>
  </svg></div>`); };
// corte do dzud de ferro: capim / neve / gelo
const layers = (c, stage, t0) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1;
  c.ui(`<div class="abs" style="left:1480px;top:120px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #7ab8ff;border-radius:26px;padding:14px">
  <svg width="560" height="380" viewBox="0 0 560 380"><rect width="560" height="380" fill="#9ab8d8"/>
   <rect y="300" width="560" height="80" fill="#6a4a2a"/>${Array.from({ length: 28 }, (_, i) => `<path d="M${10 + i * 20},300 l6,-40 l6,40" fill="#6a9a3a"/>`).join('')}
   <rect y="200" width="560" height="${stage >= 1 ? 100 : 0}" fill="#f4f7fb" opacity=".95"/>
   ${stage >= 2 ? '<rect y="184" width="560" height="22" fill="#9fd0ff" stroke="#e8f6ff" stroke-width="4"/>' : ''}
   <text x="20" y="350" font-size="30" font-weight="900" fill="#fff">CAPIM</text>
   ${stage >= 1 ? '<text x="20" y="250" font-size="30" font-weight="900" fill="#2a3a5a">NEVE</text>' : ''}
   ${stage >= 2 ? '<text x="20" y="160" font-size="34" font-weight="900" fill="#c0392b">CASCA DE GELO</text>' : ''}
  </svg></div>`); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tM = at(c, 'Mongólia'), tA = at(c, 'Aqui dentro'), tR = at(c, 'o rebanho parou'); c.sfx('wind', 0, 0.6); c.sfx('dramatic', tR, 0.5);
  if (t < tA - 0.2) { hide(c, []); SP(c, { tod: 'night', snow: 1, crust: 1, snowfall: 0.7, wind: 0.8, snowAt: [0, 10], smoke: 1, herd: { x: 24, z: -18, r: 5, n: 0.6, down: 0.1 } });
    c.cam([{ t: 0, p: [30, 14, 40], l: [2, 1.5, -6], f: 44 }, { t: tA, p: [22, 9, 30], l: [2, 1.5, -6], f: 44 }]);
    big(c, '−40 °C', 0.4, { y: 220, size: 150, color: '#9fd0ff', glow: 'rgba(120,190,255,.7)' }); if (t > tM) c.chip(1560, 380, '🇲🇳 MONGÓLIA', 'gold', tM, 1e9); cold(c, 0.8);
  } else { SP(c, { tod: 'night', snow: 1, fire: 1, lamp: 1 }); inside(c, { e2: 'worried' });
    if (t < tR - 0.2) c.cam([{ t: tA - 0.2, p: [IX - 0.6, 1.8, 3.6], l: [IX, 0.6, -0.5], f: 50 }, { t: tR, p: [IX - 0.4, 1.7, 3.3], l: [IX, 0.6, -0.5], f: 50 }]);
    else { c.frame('yasmin', { yaw: 0.25, d: 2.6, h: 0.9, f: 44, t0: tR - 0.2, to: { d: 2.3 } }); cardAt(c, tR, '🐑 O REBANHO PAROU DE COMER', { y: 70, b: '#ff6b4a' }); } }
};
SHOTS.b02 = (c) => {
  const t = c.t; const tC = at(c, 'casca de gelo'), tE = at(c, 'Embaixo'), tD = at(c, 'dzud'); c.sfx('wind', 0, 0.5); c.sfx('ice', tC, 0.6); c.sfx('dramatic', tD, 0.6);
  hide(c, ['yasmin']); SP(c, { ...WINTER, tod: 'gray', herd: { x: 20, z: -6, r: 6, n: 0.7, scrape: 1, down: 0.08 } });
  c.track('yasmin', [{ t: 0, p: G(c, 25, 1.5), ry: PI, a: 'kneel', e2: 'worried' }]);
  if (t < tE - 0.2) c.cam([{ t: 0, p: [14.5, 2.4, 6], l: [20, 0.4, -6], f: 42 }, { t: tE, p: [15, 2.0, 4.5], l: [20, 0.4, -6], f: 42 }]);
  else c.cam([{ t: tE - 0.2, p: [15.5, 1.3, 3.2], l: [20, 0.2, -4], f: 40 }, { t: c.dur, p: [16, 1.2, 2.6], l: [20, 0.2, -4], f: 40 }]);
  if (t > tC) c.tag([18, 0.6, -4], '🧊 CASCA DE GELO', 'blue', tC, 1e9);
  if (t > tE && t < tD) layers(c, 2, tE);
  stampAt(c, tD, 'DZUD', { top: 140, size: 130 }); cold(c, 0.6);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tS = at(c, 'Se o rebanho'), tV = at(c, 'voltar um ano'); c.sfx('whoosh', tV - 0.3, 0.7);
  hide(c, ['altan', 'yasmin', 'osvaldo']);
  if (t < tV - 0.4) { SP(c, { ...WINTER, herd: { x: 24, z: -16, r: 5.5, n: 0.7, down: 0.25 } });
    c.track('altan', [{ t: 0, p: G(c, 14, -9), ry: 2.3, a: 'idle', e2: 'sad' }]); c.track('yasmin', [{ t: 0, p: G(c, 13, -7.6), ry: 2.4, a: 'lookdown', e2: 'worried' }]); c.track('osvaldo', [{ t: 0, p: G(c, 15.4, -7.4), ry: 2.2, a: 'idle', e2: 'worried' }]);
    c.cam([{ t: 0, p: [13.5, 3.2, 1.5], l: [18, 1, -14], f: 44 }, { t: tV, p: [13.5, 3, -0.5], l: [18, 1, -14], f: 44 }]);
    ['🥛 LEITE', '🍖 CARNE', '🧶 LÃ'].forEach((s, i) => { const t0 = tS + 0.8 + i * 0.5; if (t > t0) c.ui(card(s + ' <span style="color:#ff6b4a">✖</span>', { x: 560 + i * 400, y: 80, size: 44, b: '#ff6b4a', s: pop(t, t0, 0.25) || 1 })); }); cold(c, 0.5);
  } else { SP(c, { tod: 'day', green: 1, snow: 0, herd: { x: 20, z: -2, r: 8, n: 0.8, eat: 1 } }); c.state.fade = 0.35;
    c.cam([{ t: tV - 0.4, p: [40, 18, 40], l: [0, 1, -4], f: 42 }]); title(c, '⏪ 1 ANO ANTES', tV - 0.4, { bg: '#2a4a8a' }); }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tF = at(c, 'febre das multidões'), tS = at(c, 'Ela só'), tI = at(c, 'Isso é ficção'); c.sfx('traffic', 0, 0.3); c.sfx('dramatic', tF, 0.4);
  hide(c, []); c.env('street', { tod: 'gray' }); const R = seeded(4);
  for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 14, z = 14 - R() * 30; c.mini(i, { p: [x, 0.12, z], ry: R() < 0.5 ? 0 : PI, a: 'walk', e: i % 4 ? 'neutral' : 'worried', s: 0.95 }); }
  c.cam([{ t: 0, p: [0, 9, 26], l: [0, 1, 0], f: 44 }, { t: c.dur, p: [0, 7, 20], l: [0, 1, 0], f: 44 }]);
  if (t > tF) title(c, '🤒 FEBRE DAS MULTIDÕES', tF, { bg: '#b02a2a', size: 74 });
  ['🚇 METRÔ', '🏫 ESCOLA', '🏟️ ESTÁDIO', '🏢 PRÉDIO'].forEach((s, i) => { const t0 = tS + 1.6 + i * 0.55; if (t > t0) c.ui(card(s, { x: 360 + i * 400, y: 250, size: 42, b: '#ff6b4a', s: pop(t, t0, 0.25) || 1 })); });
  if (t > tI) c.chip(1700, 980, '⚠️ FICÇÃO', 'white', tI, 1e9); redv(c, 0.4);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tE = at(c, 'espalhadas'), tQ = at(c, 'E quem'); c.sfx('wind', 0, 0.4); c.sfx('twinkle', tE, 0.5);
  hide(c, []);
  if (t < tE - 0.3) { c.env('street', { tod: 'gray' }); c.cam([{ t: 0, p: [6, 3, 22], l: [0, 3, -20], f: 44 }, { t: tE, p: [4, 3.4, 16], l: [0, 3, -20], f: 44 }]); cardAt(c, 0.3, '🏙️ CIDADES VAZIAS', { y: 70 }); }
  else { SP(c, { tod: 'day', green: 1, herd: { x: 30, z: 10, r: 9, n: 0.7, eat: 1 } }); c.cam([{ t: tE - 0.3, p: [70, 40, 80], l: [0, 0, 0], f: 42 }, { t: c.dur, p: [60, 34, 70], l: [0, 0, 0], f: 42 }]);
    cardAt(c, tE, '🏕️ ESPALHADAS', { y: 70, b: '#5ad88a' }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tT = at(c, 'tamanho do Amazonas'), tM = at(c, 'três milhões'), tN = at(c, 'nômades'); c.sfx('pop', tT, 0.5); c.sfx('pop', tM, 0.5);
  hide(c, ['osvaldo']); const u = t / c.dur;
  SP(c, { tod: 'day', green: 1, herd: { x: lerp(-30, -10, u), z: 20, r: 7, n: 0.6, walk: 1, ry: PI / 2 }, horses: [[lerp(-20, 0, u), 24, PI / 2, 1]] });
  c.track('osvaldo', [{ t: 0, p: [-20, H(c, -20, 24) + 0.78, 24], ry: PI / 2, a: 'ride', e2: 'happy' }, { t: c.dur, p: [0, H(c, 0, 24) + 0.78, 24], ry: PI / 2, a: 'ride', e2: 'happy' }]);
  c.cam([{ t: 0, p: [-6, 12, 60], l: [-10, 2, 10], f: 44 }, { t: c.dur, p: [2, 11, 56], l: [-4, 2, 12], f: 44 }]);
  if (t > tT && t < tN - 0.3) sizeMap(c, tT);
  if (t > tM && t < tN - 0.3) c.chip(960, 980, '👥 SÓ 3,5 MILHÕES DE HABITANTES', 'gold', tM, 1e9);
  if (t > tN - 0.3) cardAt(c, tN - 0.3, '🐎 NÔMADES: MUDAM VÁRIAS VEZES POR ANO', { y: 70, size: 44 });
};
SHOTS.b07 = (c) => {
  const t = c.t; const tY = at(c, 'a Yasmin'), tO = at(c, 'o Seu Osvaldo'), tR = at(c, 'a doutora Rita'), tM = at(c, 'e o Miguel'); [tY, tO, tR, tM].forEach(x => c.sfx('pop', x, 0.5));
  hide(c, ['yasmin', 'osvaldo', 'rita', 'miguel']); SP(c, { tod: 'day', green: 1, herd: { x: 26, z: -10, r: 6, n: 0.5, eat: 1 } });
  const pos = { yasmin: [-3, 14], osvaldo: [-1, 14.4], rita: [1, 14.4], miguel: [3, 14] };
  const who = t < tO ? 'yasmin' : t < tR ? 'osvaldo' : t < tM ? 'rita' : 'miguel';
  for (const n of Object.keys(pos)) { const [x, z] = pos[n]; c.track(n, [{ t: 0, p: G(c, x, z), ry: -x * 0.08, a: n === who && t > tY ? 'wave' : 'idle', e2: n === 'miguel' ? 'worried' : 'happy' }]); }
  if (t < tY) c.cam([{ t: 0, p: [0, 3.6, 23], l: [0, 1.6, 14], f: 42 }]);
  else c.frame(who, { d: who === 'miguel' ? 3.6 : 4.6, h: who === 'miguel' ? 1.0 : 1.5, yaw: 0, f: 44 });
  const lbl = { yasmin: '🩺🐑 YASMIN · VETERINÁRIA', osvaldo: '🐎 SEU OSVALDO · GAÚCHO', rita: '🩺 DRA. RITA · MÉDICA', miguel: '🧒 MIGUEL · 10 ANOS' }[who];
  if (t > tY) c.ui(card(lbl, { y: 80, size: 48 }));
};
SHOTS.b08 = (c) => {
  const t = c.t; const tV = at(c, 'a Vó Altan'), tP = at(c, 'A primeira'), tA = at(c, 'aqui, a casa'); c.sfx('pop', tV, 0.5); c.sfx('ding', tA, 0.5);
  hide(c, ['altan', 'yasmin', 'miguel']); SP(c, { tod: 'day', green: 1 });
  c.track('altan', [{ t: 0, p: G(c, 0, -5.6), ry: 0, a: t < tA ? 'wave' : 'talk', e2: 'happy' }]);
  c.track('yasmin', [{ t: 0, p: G(c, -2.2, -2.6), ry: PI - 0.5, a: 'idle', e2: 'happy' }]); c.track('miguel', [{ t: 0, p: G(c, -0.9, -2.2), ry: PI - 0.2, a: 'idle', e2: 'surprised' }]);
  if (t < tP - 0.2) c.cam([{ t: 0, p: [0, 3, 6], l: [0, 1.4, -6], f: 44 }, { t: tP, p: [0, 2.6, 3.6], l: [0, 1.4, -6], f: 44 }]);
  else c.frame('altan', { yaw: 0.35, d: 3.6, h: 1.35, f: 44, t0: tP - 0.2, to: { d: 3.2 } });
  if (t > tV) c.ui(card('👵 VÓ ALTAN · PASTORA', { y: 80, size: 48, b: '#ffd21f' }));
  if (t > tA) c.bubble(c.CH.altan, 'Aqui, a casa vai<br>com a gente! 🏕️', tA, 1e9, [0, 2.2, 0]);
};

// ================= O GER =================
SHOTS.b09 = (c) => {
  const t = c.t; const tG = at(c, 'ger'), tT = at(c, 'treliça'), tV = at(c, 'varas'), tF = at(c, 'feltro'), tH = at(c, 'poucas horas'); c.sfx('clang', tT, 0.3); c.sfx('clang', tV, 0.3); c.sfx('rustle', tF, 0.5);
  const bk = t < tT ? 0 : t < tV ? lerp(0.05, 0.35, prog(t, tT, tV)) : t < tF ? lerp(0.36, 0.7, prog(t, tV, tF)) : lerp(0.72, 1, prog(t, tF, tF + 1.6));
  hide(c, ['osvaldo', 'yasmin', 'altan']); SP(c, { tod: 'day', green: 1, build: bk });
  c.track('altan', [{ t: 0, p: G(c, -3.2, 7.5), ry: 2.0, a: 'point', e2: 'happy' }]); c.track('osvaldo', [{ t: 0, p: G(c, 3.3, 7.8), ry: -2.0, a: 'carry', e2: 'neutral' }]); c.track('yasmin', [{ t: 0, p: G(c, 0.4, 9.8), ry: PI, a: 'carryidle', e2: 'happy' }]);
  c.cam([{ t: 0, p: [7, 5, 17], l: [0, 1.4, 6], f: 44 }, { t: c.dur, p: [5, 4.4, 15], l: [0, 1.4, 6], f: 44 }]);
  if (t > tG) title(c, '🏕️ GER', tG, { bg: '#e07a1a' });
  if (t > tT) c.tag([2.7, 1.0, 7.5], 'TRELIÇA', 'gold', tT, 1e9); if (t > tV) c.tag([0, 3.4, 6], 'VARAS', 'gold', tV, 1e9); if (t > tF) c.tag([-2.8, 1.2, 6.8], 'FELTRO DE LÃ', 'white', tF, 1e9);
  if (t > tH) c.chip(960, 980, '⏱️ PRONTA EM POUCAS HORAS', 'green', tH, 1e9);
};
SHOTS.b10 = (c) => {
  const t = c.t; const tS = at(c, 'pro sul'), tL = at(c, 'E a luz'), tR = at(c, 'relógio de sol'); c.sfx('twinkle', tR, 0.5);
  if (t < tL - 0.2) { hide(c, []); SP(c, { tod: 'day', green: 1 }); c.cam([{ t: 0, p: [-6, 3, 14], l: [0, 1.2, -9], f: 44 }, { t: tL, p: [-4, 2.6, 11], l: [0, 1.2, -9], f: 44 }]);
    if (t > tS) c.tag([0, 2.4, -6.1], '🧭 PORTA → SUL', 'gold', tS, 1e9); }
  else { hide(c, ['miguel']); SP(c, { tod: 'day', fire: 0, sunclock: prog(t, tL, c.dur) });
    c.track('miguel', [{ t: 0, p: [IX - 1.0, 0.02, 1.8], ry: PI - 0.3, a: 'floor', e2: 'surprised' }]);
    c.cam([{ t: tL - 0.2, p: [IX + 1.2, 2.0, 3.4], l: [IX - 0.6, 0.2, -2.0], f: 54 }, { t: c.dur, p: [IX + 0.8, 2.0, 3.4], l: [IX, 0.2, -2.0], f: 54 }]);
    if (t > tR) title(c, '☀️ RELÓGIO DE SOL', tR, { bg: '#e0a01a', size: 70 }); }
};
SHOTS.b11 = (c) => {
  const t = c.t; const tE = at(c, 'esterco seco'), tN = at(c, 'achou nojento'), tP = at(c, 'Por uma semana'); c.sfx('crackle', 0, 0.4); c.sfx('laugh', tP + 0.3, 0.3);
  hide(c, ['miguel', 'altan']); SP(c, { tod: 'day', fire: 1, lamp: 0.4 });
  c.track('altan', [{ t: 0, p: [IX - 0.9, 0, 1.1], ry: 2.6, a: t < tE ? 'idle' : 'carryidle', e2: 'happy' }]);
  c.track('miguel', [{ t: 0, p: [IX + 1.0, 0, 1.5], ry: -2.4, a: t < tN ? 'idle' : t < tP ? 'shrug' : 'clap', e2: t < tN ? 'neutral' : t < tP ? 'angry' : 'happy' }]);
  if (t < tN - 0.2) c.cam([{ t: 0, p: [IX + 0.4, 1.7, 3.6], l: [IX, 0.6, 0], f: 48 }, { t: tN, p: [IX + 0.3, 1.6, 3.3], l: [IX, 0.6, 0], f: 48 }]);
  else c.frame('miguel', { yaw: 0.2, d: 2.6, h: 1.0, up: -0.2, f: 44, t0: tN - 0.2, to: { d: 2.3 } });
  if (t > tE && t < tN - 0.2) c.chip(960, 160, '🔥 ESTERCO SECO = COMBUSTÍVEL', 'gold', tE, 1e9);
  if (t > tN && t < tP) stampAt(c, tN, 'ECA! 🤢', { top: 140, size: 100 });
  if (t > tP) c.chip(960, 880, '📅 7 DIAS DEPOIS: NORMAL 😅', 'green', tP, 1e9);
};

// ================= VANTAGENS =================
SHOTS.b12 = (c) => {
  const t = c.t; const tA = at(c, 'a comida anda'), tD = at(c, 'dezenas de milhões'), tM = at(c, 'muito mais bicho'), tC = at(c, 'E cada animal'); c.sfx('pop', tD, 0.5);
  hide(c, []); const u = t / c.dur; SP(c, { tod: 'day', green: 1, herd: { x: lerp(-6, 4, u), z: 24, r: 11, n: 1, walk: 1, ry: PI / 2 }, horses: [[-18, 30, PI / 2, 0], [-16, 18, 1.2, 0]] });
  c.cam([{ t: 0, p: [10, 6, 46], l: [-2, 0.5, 22], f: 44 }, { t: c.dur, p: [16, 5, 42], l: [2, 0.5, 22], f: 44 }]);
  if (t > tA && t < tD) cardAt(c, tA, '🐑 A COMIDA ANDA SOZINHA', { y: 70 });
  if (t > tD && t < tC) big(c, 'DEZENAS DE MILHÕES 🐑🐐🐎', tD, { y: 200, size: 90 });
  if (t > tM && t < tC) c.chip(960, 330, 'MUITO MAIS BICHO DO QUE GENTE', 'green', tM, 1e9);
  ['🥛 LEITE', '🍖 CARNE', '🧶 LÃ', '👞 COURO', '🔥 COMBUSTÍVEL'].forEach((s, i) => { const t0 = tC + 0.6 + i * 0.4; if (t > t0) c.ui(card(s, { x: 260 + i * 350, y: 80, size: 38, b: '#5ad88a', s: pop(t, t0, 0.25) || 1 })); });
};
SHOTS.b13 = (c) => {
  const t = c.t; const tC = at(c, 'cinco animais'), tO = at(c, 'A ovelha'), tE = at(c, 'E a égua'), tA = at(c, 'airag'); c.sfx('ding', tA, 0.5);
  hide(c, ['altan', 'yasmin']); SP(c, { tod: 'day', green: 1, herd: { x: 6, z: 18, r: 5, n: 0.45, eat: 1 }, horses: [[-4, 14, 0.4, 0, 0, false], [-6.5, 16, 0.9, 0, 0, false]] });
  if (t < tE - 0.2) { hide(c, []); c.cam([{ t: 0, p: [4, 4, 34], l: [1, 0.8, 16], f: 44 }, { t: tE, p: [3, 3.4, 30], l: [1, 0.8, 16], f: 44 }]);
    ['🐎', '🐫', '🐄', '🐑', '🐐'].forEach((s, i) => { const t0 = tC + 0.3 + i * 0.35; if (t > t0) c.ui(card(`<span style="font-size:80px">${s}</span>`, { x: 400 + i * 280, y: 90, b: '#ffd21f', s: pop(t, t0, 0.25) || 1 })); });
    if (t > tO) c.chip(960, 980, '🐑 LÃ E CARNE · 🐐 A LÃ MAIS FINA', 'gold', tO, 1e9);
  } else { c.track('altan', [{ t: 0, p: G(c, -3.2, 17), ry: 2.0, a: 'hold', e2: 'happy', hold: 'cup' }]); c.track('yasmin', [{ t: 0, p: G(c, -4.6, 15.6), ry: 0.6, a: 'idle', e2: 'surprised' }]);
    c.frame('altan', { yaw: 0.7, d: 3.6, h: 1.3, f: 44, t0: tE - 0.2, to: { d: 3.2 } });
    if (t > tA) cardAt(c, tA, '🥛 AIRAG = LEITE DE ÉGUA FERMENTADO', { y: 70, size: 44 }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tB = at(c, 'baixinhos'), tL = at(c, 'ao ar livre'), tR = at(c, 'Aguentam'); c.sfx('wind', tL, 0.4);
  hide(c, ['osvaldo']);
  if (t < tL - 0.3) { SP(c, { tod: 'day', green: 1, horses: [[2, 10, -0.6, 0, 0, false], [4.5, 12, -1.2, 0, 0, false], [0, 13, 0.3, 0, 0, false]] });
    c.track('osvaldo', [{ t: 0, p: G(c, -0.8, 9), ry: 1.6, a: t < tB ? 'idle' : 'point', e2: 'surprised' }]);
    c.cam([{ t: 0, p: [5.5, 2.4, 3], l: [0.8, 1.2, 10.5], f: 44 }, { t: tL, p: [5, 2.2, 4], l: [0.8, 1.2, 10.5], f: 44 }]);
    if (t > tB) cardAt(c, tB, '🐎 BAIXINHOS E PELUDOS', { y: 70 });
  } else { SP(c, { ...WINTER, tod: 'gray', snowfall: 0.6, wind: 0.6, snowAt: [0, 10], horses: [[2, 10, -0.6, 0, 1, false], [5, 12, -1.2, 0, 0, false], [-1, 13, 0.3, 0, 1, false], [7, 9, 0.8, 0, 0, false]] });
    c.cam([{ t: tL - 0.3, p: [10, 3, 22], l: [2, 1, 10], f: 44 }, { t: c.dur, p: [8, 2.8, 20], l: [2, 1, 10], f: 44 }]);
    cardAt(c, tL, '❄️ INVERNO INTEIRO AO AR LIVRE', { y: 70, b: '#9fd0ff' }); if (t > tR) c.chip(960, 980, '😮 MAIS RESISTENTES QUE MUITO CAVALO DO SUL', 'gold', tR, 1e9); cold(c, 0.4); }
};
SHOTS.b15 = (c) => {
  const t = c.t; const tC = at(c, 'criança pequena'), tG = at(c, 'galopava'); c.sfx('laugh', tG + 0.2, 0.3);
  if (t < tG - 0.3) { hide(c, ['miguel', 'osvaldo']); SP(c, { tod: 'day', green: 1, horses: [[1.6, 11, -PI / 2, 0]] });
    c.track('miguel', [{ t: 0, p: G(c, -1.4, 11), ry: PI / 2, a: 'idle', e2: t < tC ? 'scared' : 'worried' }]); c.track('osvaldo', [{ t: 0, p: G(c, 0, 9.4), ry: 0.2, a: 'talk', e2: 'happy' }]);
    c.frame([0, 0, 11], { yaw: 0.15, d: 5.2, h: 1.1, f: 44, to: { d: 4.6 } });
    if (t > tC) c.chip(960, 160, '🧒🐎 LÁ, CRIANÇA PEQUENA JÁ ANDA A CAVALO', 'gold', tC, 1e9);
  } else { hide(c, ['miguel']); const u = prog(t, tG - 0.3, c.dur); const x = lerp(-14, 10, u), z = 22;
    SP(c, { tod: 'dusk', green: 1, horses: [[x, z, PI / 2, 1]] }); c.track('miguel', [{ t: 0, p: [x, H(c, x, z) + 0.78, z], ry: PI / 2, a: 'ride', e2: 'happy' }]);
    c.cam([{ t: tG - 0.3, p: [x, 2.4, z + 7], l: [x, 1.4, z], f: 44 }, { t: c.dur, p: [x, 2.4, z + 7], l: [x, 1.4, z], f: 44 }]);
    cardAt(c, tG, '🏇 NO FIM DO VERÃO: GALOPANDO', { y: 70, b: '#5ad88a' }); }
};

// ================= O PREÇO =================
SHOTS.b16 = (c) => {
  const t = c.t; const tU = at(c, 'Ulan Bator'), tM = at(c, 'mais fria do mundo'), tN = at(c, 'No inverno'); c.sfx('wind', 0, 0.6);
  hide(c, []); SP(c, { tod: 'night', snow: 1, snowfall: 0.8, wind: 0.7, snowAt: [0, 8], smoke: 1, herd: { x: 24, z: -18, r: 5, n: 0.6 } });
  c.cam([{ t: 0, p: [-24, 10, 30], l: [0, 1.5, -4], f: 44 }, { t: c.dur, p: [-18, 8, 24], l: [0, 1.5, -4], f: 44 }]);
  if (t > tU) cardAt(c, tU, '🏙️ ULAN BATOR: CAPITAL MAIS FRIA DO MUNDO', { y: 70, size: 44, b: '#9fd0ff' });
  if (t > tN) big(c, '≈ −40 °C', tN, { y: 300, size: 150, color: '#9fd0ff', glow: 'rgba(120,190,255,.7)' }); cold(c, 0.9);
};
SHOTS.b17 = (c) => {
  const t = c.t; const tN = at(c, 'não tem mercado'), tT = at(c, 'Tudo o que'), tA = at(c, 'A Vó Altan ensinou'); c.sfx('rustle', tT, 0.4);
  hide(c, ['osvaldo', 'yasmin', 'altan', 'miguel']); SP(c, { tod: 'dusk', dry: 0.5, hay: Math.min(3, Math.floor(prog(t, tT, tA) * 3.5)) });
  c.track('osvaldo', [{ t: 0, p: G(c, 18, -12), ry: PI, a: 'carry', e2: 'neutral' }]); c.track('yasmin', [{ t: 0, p: G(c, 21, -12.6), ry: PI, a: 'carry', e2: 'happy' }]);
  c.track('altan', [{ t: 0, p: G(c, 12, -6), ry: 2.4, a: t > tA ? 'talk' : 'idle', e2: 'happy', hold: t > tA ? 'paper' : undefined }]); c.track('miguel', [{ t: 0, p: G(c, 11, -4.6), ry: 2.6, a: 'idle', e2: 'neutral' }]);
  c.cam([{ t: 0, p: [16, 4.5, 2], l: [21, 1, -16], f: 44 }, { t: c.dur, p: [17, 4, 0], l: [21, 1, -16], f: 44 }]);
  if (t > tN && t < tT) cardAt(c, tN, '🛒 SEM MERCADO', { y: 70, b: '#ff6b4a' });
  ['🥩 CARNE SECA', '🧀 QUEIJO DURO', '🌾 FENO'].forEach((s, i) => { const t0 = tT + 1.2 + i * 0.6; if (t > t0) c.ui(card(s, { x: 480 + i * 480, y: 80, size: 42, b: '#ffd21f', s: pop(t, t0, 0.25) || 1 })); });
};
SHOTS.b18 = (c) => {
  const t = c.t; const tD = at(c, 'dias de cavalo'), tA = at(c, 'Ela aprendeu'); c.sfx('crackle', 0, 0.3);
  hide(c, ['rita', 'altan', 'osvaldo']); SP(c, { tod: 'night', fire: 1, lamp: 1 });
  c.track('osvaldo', [{ t: 0, p: [IX + 3.5, 0.3, 0.4], ry: -PI / 2, a: 'sit', e2: 'tired' }]);
  c.track('rita', [{ t: 0, p: [IX + 2.2, 0, 0.6], ry: PI / 2, a: 'kneel', e2: 'worried', hold: 'bandage' }]);
  c.track('altan', [{ t: 0, p: [IX + 1.6, 0, -1.2], ry: 0.9, a: t > tA ? 'point' : 'idle', e2: 'happy', hold: 'cup' }]);
  c.cam([{ t: 0, p: [IX - 0.4, 1.6, 2.8], l: [IX + 2.6, 0.8, 0], f: 48 }, { t: c.dur, p: [IX - 0.2, 1.6, 2.5], l: [IX + 2.6, 0.8, 0], f: 48 }]);
  if (t > tD) cardAt(c, tD, '🏥 HOSPITAL MAIS PERTO: DIAS DE CAVALO', { y: 70, size: 44, b: '#ff6b4a' });
};

// ================= O DZUD =================
SHOTS.b19 = (c) => {
  const t = c.t; const tS = at(c, 'ficou séria'), tV = at(c, 'verão seco'); c.sfx('wind', 0, 0.4);
  hide(c, ['altan']); SP(c, { tod: 'day', dry: 1, herd: { x: 22, z: 4, r: 7, n: 0.6, eat: 1 } });
  c.track('altan', [{ t: 0, p: G(c, 6, 10), ry: 0.6, a: t > tS ? 'think' : 'lookaround', e2: t > tS ? 'worried' : 'neutral' }]);
  if (t < tS - 0.2) c.cam([{ t: 0, p: [-4, 6, 30], l: [14, 0.5, 2], f: 44 }, { t: tS, p: [-2, 5, 26], l: [14, 0.5, 2], f: 44 }]);
  else c.frame('altan', { yaw: 0.2, d: 2.8, h: 1.35, f: 42, t0: tS - 0.2, to: { d: 2.4 } });
  cardAt(c, 0.3, '☀️ VERÃO SECO', { y: 70, b: '#e0a01a' });
  if (t > tV) c.bubble(c.CH.altan, 'Verão seco…<br>inverno de dzud.', tV, 1e9, [0, 2.2, 0]);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tD = at(c, 'Dzud é'), t10 = at(c, 'dois mil e dez'), tO = at(c, 'oito milhões'), t24 = at(c, 'Em dois mil e vinte'); c.sfx('dramatic', tO, 0.5); c.sfx('pop', t24 + 1, 0.4);
  hide(c, []); SP(c, { ...WINTER, tod: 'gray', snowfall: 0.3, herd: { x: 0, z: 18, r: 8, n: 0.8, down: 0.35 } });
  c.cam([{ t: 0, p: [14, 6, 40], l: [0, 0.5, 18], f: 44 }, { t: c.dur, p: [10, 5, 36], l: [0, 0.5, 18], f: 44 }]);
  if (t > tD && t < t10) cardAt(c, tD, '❄️ DZUD = O INVERNO QUE MATA O REBANHO DE FOME', { y: 70, size: 42, b: '#9fd0ff' });
  if (t > t10) c.ui(card(`2010${t > tO ? ' · <span style="color:#ff6b4a">+8 MILHÕES</span> de animais mortos' : ''}`, { y: 70, size: 54, b: '#ff6b4a' }));
  if (t > t24) c.ui(card(`2024 · <span style="color:#ff6b4a">≈ 7 MILHÕES</span> a menos`, { y: 200, size: 54, b: '#ff6b4a', s: pop(t, t24, 0.25) || 1 }));
  cold(c, 0.5);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tC = at(c, 'chuva fria'), tG = at(c, 'congelou'), tF = at(c, 'dzud de ferro'); c.sfx('wind', 0, 0.4); c.sfx('ice', tG, 0.6);
  hide(c, []); const cr = ease.io(prog(t, tG, tF + 1));
  SP(c, { tod: 'gray', snow: 1, crust: cr, snowfall: t < tG ? 0.6 : 0.1, wind: 0.3, snowAt: [16, -4], herd: { x: 22, z: -6, r: 6, n: 0.6, scrape: cr > 0.5 ? 1 : 0, eat: 0.6 } });
  c.cam([{ t: 0, p: [11, 5, 8], l: [22, 0.4, -8], f: 44 }, { t: c.dur, p: [12, 4.4, 6], l: [22, 0.4, -8], f: 44 }]);
  if (t > tC && t < tF) cardAt(c, tC, '🌧️ CHUVA → 🧊 GELO', { x: 600, y: 70, b: '#9fd0ff' });
  layers(c, t < tG ? 1 : 2, tC);
  if (t > tF) title(c, '⛓️ DZUD DE FERRO', tF, { bg: '#4a5a7a', size: 70, top: 60 }); cold(c, 0.6);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tF = at(c, 'O feno guardado'), tT = at(c, 'Em três dias'), tY = at(c, 'E a Yasmin'); c.sfx('wind', 0, 0.4); c.sfx('heartbeat', tY, 0.4);
  hide(c, ['yasmin']); const dn = t < tT ? 0.08 : lerp(0.1, 0.4, prog(t, tT, tY)); SP(c, { ...WINTER, hay: t < tF ? 1 : 0, herd: { x: 22, z: -17, r: 5, n: 0.7, scrape: 1, down: dn } });
  c.track('yasmin', [{ t: 0, p: G(c, 16.0, -11.8), ry: t < tY ? 2.3 : -0.71, a: t < tY ? 'lookdown' : 'kneel', e2: t < tY ? 'worried' : 'cry' }]);
  if (t < tY - 0.2) c.cam([{ t: 0, p: [14, 3.0, -6], l: [22, 0.5, -17], f: 44 }, { t: tY, p: [15, 2.6, -8], l: [22, 0.5, -17], f: 44 }]);
  else c.cam([{ t: tY - 0.2, p: [13.2, 1.7, -8.6], l: [16, 0.9, -11.8], f: 42 }, { t: c.dur, p: [13.6, 1.6, -9.1], l: [16, 0.9, -11.8], f: 42 }]);
  if (t > tF && t < tT) cardAt(c, tF, '🌾 FENO: ACABOU', { y: 70, b: '#ff6b4a' });
  if (t > tT && t < tY) cardAt(c, tT, '📅 3 DIAS', { y: 70, b: '#ff6b4a' }); cold(c, 0.5);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tA = at(c, 'apontou pra serra'), tL = at(c, 'lá em cima'), tM = at(c, 'Mas pra chegar'); c.sfx('wind', tM, 0.7);
  hide(c, ['altan', 'yasmin', 'osvaldo']);
  if (t < tM - 0.2) { SP(c, { ...WINTER, tod: 'dusk' }); c.track('altan', [{ t: 0, p: G(c, 6, -16), ry: PI - 0.1, a: t > tA ? 'pointup' : 'idle', e2: 'happy' }]);
    c.track('yasmin', [{ t: 0, p: G(c, 7.4, -14.6), ry: PI - 0.2, a: 'lookup', e2: 'surprised' }]); c.track('osvaldo', [{ t: 0, p: G(c, 4.4, -14.4), ry: PI + 0.2, a: 'lookup', e2: 'worried' }]);
    c.cam([{ t: 0, p: [10.5, 3.2, -7], l: [1, 3.5, -50], f: 46 }, { t: tM, p: [10, 3.3, -8], l: [1, 4, -50], f: 46 }]);
    if (t > tL) { c.tag([-4, H(c, -4, -80) + 4, -80], '🌬️ O VENTO VARRE A NEVE', 'gold', tL, 1e9); c.bubble(c.CH.altan, 'Lá em cima!', tL, tM, [0, 2.2, 0]); }
  } else { SP(c, { ...WINTER, tod: 'storm', snowfall: 1, wind: 1, snowAt: [10, -20], herd: { x: 16, z: -26, r: 4, n: 0.5, walk: 1, ry: PI + 0.5 } }); c.cam([{ t: tM - 0.2, p: [10, 8, -20], l: [-2, 8, -70], f: 44 }, { t: c.dur, p: [8, 8, -24], l: [-2, 8, -70], f: 44 }]);
    cardAt(c, tM, '🌨️ NEVASCA · À NOITE', { y: 70, b: '#ff6b4a' }); cold(c, 0.9); }
};

// ================= TRAVESSIA =================
const STORM = { ...WINTER, tod: 'storm', snowfall: 1, wind: 1, smoke: 0 };
SHOTS.b24 = (c) => {
  const t = c.t; const tC = at(c, 'Porque o cavalo'), tK = at(c, 'cava a neve'); c.sfx('wind', 0, 0.8); c.sfx('crash', tK + 0.3, 0.25);
  hide(c, ['osvaldo']); const u = lerp(0.12, 0.3, t / c.dur); const [hx, hz, hr] = herdAlong(u + 0.06); const [sx, sz] = herdAlong(u - 0.06);
  SP(c, { ...STORM, snowAt: [hx, hz], dig: u + 0.06, digPath: TRAIL, horses: [[hx, hz, hr, 1, t > tK ? 1 : 0, false], [hx + 1.6, hz + 1.2, hr, 1, t > tK ? 1 : 0, false], [hx - 1.5, hz + 1.4, hr, 1, 0, false]], herd: { x: sx, z: sz, r: 3.5, n: 0.5, walk: 1, ry: hr } });
  c.track('osvaldo', [{ t: 0, p: G(c, hx - 0.4, hz + 2.4), ry: hr, a: 'walk', e2: 'worried', hold: 'light' }]);
  c.torch([hx - 0.4, H(c, hx, hz) + 1.6, hz + 2.4], [hx, H(c, hx, hz), hz - 3], 40);
  if (t < tK - 0.2) c.cam([{ t: 0, p: [hx + 6, H(c, hx, hz) + 3.5, hz + 6], l: [hx, H(c, hx, hz) + 0.8, hz], f: 46 }]);
  else c.cam([{ t: 0, p: [hx + 3.2, H(c, hx, hz) + 1.4, hz - 2.6], l: [hx, H(c, hx, hz) + 0.4, hz], f: 44 }]);
  if (t > tK) cardAt(c, tK, '🐎 O CAVALO CAVA A NEVE COM O CASCO', { y: 70, size: 44, b: '#ffd21f' }); cold(c, 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tO = at(c, 'as ovelhas vinham'), tM = at(c, 'Mas no meio'), tS = at(c, 'sumiu de vista'); c.sfx('wind', 0, 0.9); c.sfx('dramatic', tS, 0.6);
  hide(c, ['miguel']); const u = lerp(0.3, 0.5, t / c.dur); const [hx, hz, hr] = herdAlong(u + 0.06); const [sx, sz] = herdAlong(u - 0.05);
  SP(c, { ...STORM, snowAt: [sx, sz], dig: u + 0.06, digPath: TRAIL, horses: [[hx, hz, hr, 1, 1, false], [hx + 1.6, hz + 1.2, hr, 1, 0, false]], herd: { x: sx, z: sz, r: 3.5, n: 0.55, walk: 1, ry: hr } });
  const [mx, mz] = herdAlong(u - 0.14);
  c.track('miguel', [{ t: 0, p: G(c, mx + 1.4, mz), ry: hr, a: 'walk', e2: 'scared', hold: 'light' }]);
  if (t < tM - 0.2) c.cam([{ t: 0, p: [sx + 7, H(c, sx, sz) + 5, sz + 8], l: [sx, H(c, sx, sz) + 0.5, sz - 2], f: 44 }]);
  else { const fd = clamp((t - tM) / 1.8); c.cam([{ t: 0, p: [mx + 4, H(c, mx, mz) + 2.2, mz + 4], l: [mx + 1.4, H(c, mx, mz) + 0.8, mz], f: 46 }]); if (t > tS) { c.track('miguel', [{ t: 0, p: [0, -50, 0] }]); stampAt(c, tS, 'CADÊ O MIGUEL?', { top: 120, size: 90 }); redv(c, 0.6); } c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(220,228,238,${0.55 * fd});pointer-events:none"></div>`); }
  if (t > tO && t < tM) cardAt(c, tO, '🐑 ATRÁS, PELA TRILHA ABERTA', { y: 70, b: '#5ad88a' }); cold(c, 0.8);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tV = at(c, 'voltou sozinho'), tL = at(c, 'e levou'), tE = at(c, 'encolhido'), tW = at(c, 'vivo'); c.sfx('wind', 0, 0.8); c.sfx('aww', tW, 0.4);
  hide(c, ['osvaldo', 'miguel']); const [rx, rz] = ROCK;
  if (t < tE - 0.2) { const u = prog(t, 0, tE); const x = lerp(rx + 12, rx + 3, u), z = lerp(rz + 8, rz + 2.6, u);
    SP(c, { ...STORM, snowAt: [x, z], horses: [[x, z, Math.atan2(rx - x, rz - z), 1, 0, true]] });
    c.track('osvaldo', [{ t: 0, p: G(c, x + 1.2, z + 1.8), ry: Math.atan2(rx - x, rz - z), a: t > tL ? 'walk' : 'idle', e2: 'scared', hold: 'light' }]);
    c.track('miguel', [{ t: 0, p: G(c, rx - 0.6, rz - 1.4), ry: 0.3, a: 'crouch', e2: 'cry' }]);
    c.cam([{ t: 0, p: [x + 6, H(c, x, z) + 3, z + 6], l: [x, H(c, x, z) + 1, z], f: 46 }]);
    if (t > tV && t < tL) cardAt(c, tV, '🐎 O CAVALO VOLTOU SOZINHO', { y: 70, b: '#ffd21f' });
  } else { SP(c, { ...STORM, snowAt: [rx, rz], horses: [[rx + 2.4, rz + 1.6, -2.2, 0, 0, true]] });
    c.track('miguel', [{ t: 0, p: G(c, rx - 0.6, rz - 1.4), ry: 0.3, a: t > tW ? 'hug' : 'crouch', e2: t > tW ? 'cry' : 'scared' }]);
    c.track('osvaldo', [{ t: 0, p: G(c, rx - 0.5, rz - 0.6), ry: PI + 0.3, a: t > tW ? 'hug' : 'kneel', e2: 'cry', hold: 'light' }]);
    c.torch([rx + 1.5, H(c, rx, rz) + 2.5, rz + 2], [rx - 0.6, H(c, rx, rz), rz - 1.2], 40);
    c.cam([{ t: tE - 0.2, p: [rx - 3.6, H(c, rx, rz) + 1.8, rz - 4.4], l: [rx - 0.6, H(c, rx, rz) + 0.6, rz - 1.0], f: 44 }, { t: c.dur, p: [rx - 3.2, H(c, rx, rz) + 1.7, rz - 4.0], l: [rx - 0.6, H(c, rx, rz) + 0.6, rz - 1.0], f: 44 }]);
    if (t > tW) stampAt(c, tW, 'VIVO 💚', { top: 120, size: 100 }); }
  cold(c, 0.8);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tC = at(c, 'e o capim'), tP = at(c, 'Perderam'), tS = at(c, 'Salvaram'); c.sfx('pad', 0, 0.4); c.sfx('tada', tS, 0.5);
  hide(c, ['yasmin', 'osvaldo', 'altan', 'miguel', 'rita']); const [ex, ez] = TRAIL[TRAIL.length - 1];
  SP(c, { ...WINTER, tod: 'dawn', bare: ease.io(prog(t, 0, tC + 1)), herd: { x: ex + 4, z: ez + 4, r: 7, n: 0.75, eat: 1 }, horses: [[ex - 4, ez + 6, 0.8, 0, 1, false], [ex - 6, ez + 8, 1.2, 0, 0, false]] });
  [['yasmin', -1.2, 0], ['osvaldo', 0, 0.4], ['miguel', 1.0, 0.6], ['altan', -2.4, 0.4], ['rita', 2.2, -0.2]].forEach(([n, dx, dz]) => c.track(n, [{ t: 0, p: G(c, ex - 2 + dx, ez + 12 + dz), ry: PI - 0.3, a: 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [ex - 4, H(c, ex - 4, ez + 22) + 4, ez + 22], l: [ex + 2, H(c, ex, ez) + 1, ez + 2], f: 44 }, { t: c.dur, p: [ex - 6, H(c, ex - 6, ez + 20) + 4, ez + 20], l: [ex + 2, H(c, ex, ez) + 1, ez + 2], f: 44 }]);
  if (t > tC) c.tag([ex + 4, H(c, ex + 4, ez + 4) + 1.8, ez + 4], '🌱 CAPIM!', 'green', tC, 1e9);
  if (t > tP) c.ui(card('🐑 −11', { x: 640, y: 80, size: 60, b: '#ff6b4a', s: pop(t, tP, 0.25) || 1 }));
  if (t > tS) c.ui(card('🐑 +200 SALVAS', { x: 1280, y: 80, size: 60, b: '#5ad88a', s: pop(t, tS, 0.25) || 1 }));
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'nasceram os cordeiros'), tG = at(c, 'E o Miguel ganhou'), tN = at(c, 'O nome do potro'), tD = at(c, 'Pra ninguém') - 1.0; c.sfx('twinkle', tN, 0.5); c.sfx('laugh', tD + 0.6, 0.3);
  hide(c, ['miguel', 'osvaldo']); SP(c, { tod: 'day', green: 1, herd: { x: 14, z: 2, r: 6, n: 0.7, eat: 1 }, horses: [[-1, 10, 0.4, 0, 0, false], [1.2, 11.2, -0.6, 0, 0, false]], foal: 1 });
  c.track('miguel', [{ t: 0, p: G(c, 2.4, 12.6), ry: -2.4, a: t > tG ? 'hug' : 'idle', e2: 'happy' }]); c.track('osvaldo', [{ t: 0, p: G(c, -2.6, 13.2), ry: 2.4, a: t > tD ? 'clap' : 'idle', e2: 'happy' }]);
  if (t < tG - 0.2) c.cam([{ t: 0, p: [4, 3, 16], l: [12, 0.5, 2], f: 44 }, { t: tG, p: [5, 2.6, 14], l: [12, 0.5, 2], f: 44 }]);
  else c.frame([1.6, 0, 11.8], { yaw: 0.2, d: 5, h: 1.1, f: 44, t0: tG - 0.2, to: { d: 4.4 } });
  if (t < tG - 0.2) cardAt(c, 0.3, '🌸 PRIMAVERA · 🐑 CORDEIROS', { y: 70, b: '#5ad88a' });
  if (t > tN) c.ui(card(t > tD ? '🐴 NOME: <span style="color:#ffd21f">DZUD</span>' : '🐴 O NOME DO POTRO?', { y: 70, size: 52, b: '#ffd21f', s: pop(t, tN, 0.25) || 1 }));
};
SHOTS.b29 = (c) => {
  const t = c.t; const tE = at(c, 'espalhada pela estepe'), tM = at(c, 'milhares de anos'); c.sfx('whoosh', 0.2, 0.4);
  hide(c, []); SP(c, { tod: 'dusk', green: 1, more: true, smoke: 1, herd: { x: 30, z: 20, r: 10, n: 0.9, eat: 1 }, horses: [[-20, 22, 0.5, 0], [-22, 24, 1.0, 0], [-18, 26, 2.0, 0]] });
  people(c, 12, { cx: 0, cz: 2, r0: 4, dr: 3, a: (i) => i % 3 ? 'idle' : 'walk', seed: 7 });
  c.cam([{ t: 0, p: [50, 26, 70], l: [0, 1, 0], f: 42 }, { t: c.dur, p: [40, 20, 60], l: [0, 1, 0], f: 42 }]);
  if (t > tE) c.ui(`<div class="abs" style="left:0;right:0;top:110px;text-align:center;font-weight:900;font-size:72px;color:#fff;text-shadow:0 6px 0 #000;opacity:${clamp((t - tE) / 0.4)}">ESPALHADA PELA ESTEPE, SEGUINDO O CAPIM</div>`);
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Aguentaria'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  hide(c, ['yasmin', 'rita', 'osvaldo', 'miguel', 'altan']); c.env('outro');
  const w = t > tB;
  [['yasmin', -4.0, 0.3], ['rita', -2.0, 0.15], ['altan', 0, 0], ['osvaldo', 2.0, -0.15], ['miguel', 4.0, -0.3]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">AGUENTARIA −40 °C NUMA TENDA?</div>`);
    ['AGUENTO 🏕️', 'NEM PENSAR 🥶'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#7ab8ff'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
