// LONGO: "E se a humanidade tivesse que recomeçar abaixo do nível do mar?" — palito, 1920x1080.
// Cenário novo: 'polder' (engine/envs14.js): dique com crista em z=−34 (y=6,5), mar em z<−36, terp (vila) em (0,12) topo y=2,2,
// moinhos em x=−26 (pás pra +x), canal x=−30,5, valas, fervedouro em (6,−15), tulipas x 30..58 z 26..50, vacas x 10..30.
// Também: ice (gelo derretendo), street (cidade alagando, água desenhada aqui), mountain (gente indo pro alto), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  marina: { style: 'palito', ...P0, shirt: 0xff8a1a, trim: 0x2a2a3a, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  henk: { style: 'palito', ...P0, shirt: 0x3a5a8a, trim: 0xf2f2f2, shorts: 0x2a2a30, hair: 'old', cap: 0x1a2a4a },
  paula: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd23c2a, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  guto: { style: 'palito', ...P0, shirt: 0xe63946, trim: 0xffd21f, shorts: 0x1a3a6a, cap: 0xffd21f, scale: 0.66 },
  gutoA: { style: 'palito', ...P0, shirt: 0xe63946, trim: 0xffd21f, shorts: 0x1a3a6a, cap: 0xffd21f, scale: 1.0 },
};
let WATER = null;
const DZ = -34, DH = 6.5, BX = 6, BZ = -15;
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cards = (c, list, y = 90, b = '#7ab8ff') => list.forEach(([w, txt, x], i) => { const t0 = typeof w === 'number' ? w : c.at(w); if (c.t > t0) c.ui(card(txt, { x: x ?? (560 + i * 800), y, size: 46, b, s: pop(c.t, t0, 0.25) || 1 })); });
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (c, x, z) => c.ENV.polder.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, H(c, x, z) + dy, z];
const PD = (c, p) => { if (WATER) WATER.visible = false; c.env('polder', p); };
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,80,30,.30);mix-blend-mode:multiply;box-shadow:inset 0 0 260px 90px rgba(40,25,10,.7);pointer-events:none"></div>`);
const redv = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(200,20,20,${0.55 * k});pointer-events:none"></div>`);
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 12);
  const jump = o.jump ? Math.abs(Math.sin(c.t * 2.4 + i * 0.9)) * 0.5 : 0; c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z) + jump, z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 12) - z) + (o.dry ?? 0), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: 0.95 * (o.kids && i % 3 === 0 ? 0.65 : 1) }); } };
const line = (c, n, o = {}) => { for (let i = 0; i < n; i++) { const u = i / Math.max(1, n - 1); const x = lerp(o.x0, o.x1, u) + ((i % 2) ? 0.35 : -0.35), z = lerp(o.z0, o.z1, u); c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'carry'), e: o.e || 'neutral', s: 0.95 }); } };
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const STORM = { tod: 'storm', bags: 1, sea: 5.6, waves: 1, cows: false };

// água subindo na rua (b04) — plano criado uma vez
const water = (c, y, on) => { if (!WATER) { const T = c.THREE; WATER = new T.Mesh(new T.PlaneGeometry(400, 400), new T.MeshPhongMaterial({ color: 0x3a8ab8, emissive: 0x0a2a3a, specular: 0xc0d8e8, shininess: 90, transparent: true, opacity: 0.85 })); WATER.rotation.x = -PI / 2; c.scene.add(WATER); }
  WATER.visible = !!on; WATER.position.set(0, y, 0); };

// diagrama do dique (corte) — stage: 0 dique, 1 água passando por baixo, 2 com anel
const diagram = (c, stage, t0, o = {}) => { const t = c.t; if (t < t0) return; const k = pop(t, t0, 0.3) || 1; const fl = (t * 60) % 40;
  const ring = stage >= 2; const sand = stage === 1;
  c.ui(`<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 120}px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #7ab8ff;border-radius:26px;padding:14px">
  <svg width="1000" height="440" viewBox="0 0 1000 440">
    <rect x="0" y="0" width="1000" height="440" fill="#bcd8f0"/>
    <rect x="0" y="150" width="330" height="290" fill="#2f6a92"/>
    <text x="40" y="200" font-size="34" font-weight="900" fill="#fff">MAR</text>
    <polygon points="260,440 330,120 470,120 600,440" fill="#6aa040"/>
    <polygon points="300,440 340,300 460,300 560,440" fill="#d8c08a"/>
    <text x="345" y="105" font-size="30" font-weight="900" fill="#1a2a3a">DIQUE</text>
    <rect x="560" y="330" width="440" height="110" fill="#d8c08a"/><rect x="560" y="320" width="440" height="14" fill="#6aa040"/>
    <text x="760" y="300" font-size="30" font-weight="900" fill="#1a2a3a">PÔLDER (−5 m)</text>
    ${stage >= 1 ? `<path d="M 300 420 Q 450 470 760 330" stroke="${sand ? '#8a5a2a' : '#3a8ad0'}" stroke-width="16" fill="none" stroke-dasharray="26 14" stroke-dashoffset="${-fl}"/>
    <circle cx="760" cy="322" r="${sand ? 26 : 16}" fill="${sand ? '#8a5a2a' : '#3a8ad0'}"/>` : ''}
    ${sand ? `<text x="640" y="250" font-size="34" font-weight="900" fill="#c0392b">LEVA A AREIA!</text>` : ''}
    ${ring ? `<rect x="700" y="268" width="26" height="54" fill="#c8b080" stroke="#6a5a3a" stroke-width="3"/><rect x="794" y="268" width="26" height="54" fill="#c8b080" stroke="#6a5a3a" stroke-width="3"/>
    <rect x="726" y="284" width="68" height="38" fill="#3a8ad0" opacity=".85"/>
    <path d="M 760 230 L 760 278" stroke="#fff" stroke-width="8"/><polygon points="745,272 775,272 760,292" fill="#fff"/>
    <text x="560" y="215" font-size="28" font-weight="900" fill="#1a7a3a">ANEL DE SACOS = ÁGUA LIMPA</text>` : ''}
  </svg></div>`); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tH = at(c, 'Holanda'), tD = at(c, 'duzentas'), tC = at(c, 'cinco metros'); c.sfx('wind', 0, 0.4); c.sfx('pop', tD, 0.5); c.sfx('dramatic', tC, 0.5);
  hide(c, []); PD(c, { tod: 'day', cows: true, tulips: 1 });
  people(c, 14, { cx: 0, cz: 12, r0: 1.5, dr: 3.2, a: (i) => i % 3 ? 'idle' : 'walk', seed: 3 });
  if (t < tC - 0.3) c.cam([{ t: 0, p: [70, 40, -110], l: [0, 2, -10], f: 40 }, { t: tC, p: [52, 26, -70], l: [0, 2, 0], f: 42 }]);
  else { c.cam([{ t: tC - 0.3, p: [34, 9, -6], l: [-4, 3, -40], f: 44 }, { t: c.dur, p: [30, 8.5, -9], l: [-4, 3, -40], f: 44 }]);
    c.tag([-10, 5.2, -60], '🌊 NÍVEL DO MAR', 'blue', tC, 1e9); c.tag([6, 0.8, -12], '🏡 −5 METROS', 'red', tC + 0.3, 1e9); }
  title(c, '🌷 VILA MOINHO', 0.6, { bg: '#e07a1a' }); if (t > tH) c.chip(1560, 300, '🇳🇱 HOLANDA', 'gold', tH, 1e9);
  if (t < tC - 0.3) big(c, '200 PESSOAS', tD, { y: 880, size: 110 });
};
SHOTS.b02 = (c) => {
  const t = c.t; const tA = at(c, 'E aqui atrás'), tB = at(c, 'borbulhar'); c.sfx('wind', 0, 0.7); c.sfx('waves', 0, 0.7); c.sfx('dramatic', tB, 0.6);
  hide(c, ['guto', 'henk']);
  if (t < tA - 0.2) { PD(c, STORM);
    line(c, 10, { x0: -10, x1: 10, z0: DZ + 0.6, z1: DZ + 0.6, ry: PI, a: (i) => i % 2 ? 'carry' : 'carryidle' });
    c.track('henk', [{ t: 0, p: G(c, 1.5, DZ + 1.2), ry: PI, a: 'lookdown', e2: 'worried', hold: 'light' }]); c.track('guto', [{ t: 0, p: [0, -50, 0] }]);
    c.cam([{ t: 0, p: [10, 9.5, -16], l: [0, 6.5, -42], f: 46 }, { t: tA, p: [7, 9, -19], l: [0, 6.5, -42], f: 46 }]);
    cardAt(c, 0.4, '🌪️ A MAIOR TEMPESTADE EM 70 ANOS', { y: 70, b: '#ff6b4a' });
  } else { const bo = clamp(0.3 + (t - tA) / 2.5); PD(c, { ...STORM, boil: bo });
    c.track('guto', [{ t: 0, p: G(c, BX + 2.4, BZ + 2.8), ry: -2.5, a: t < tB ? 'lookdown' : 'point', e2: t < tB ? 'worried' : 'scared', hold: 'light' }]);
    c.track('henk', [{ t: 0, p: [0, -50, 0] }]);
    c.torch([BX + 2, 2.5, BZ + 3], [BX, 0, BZ], 60);
    c.cam([{ t: tA - 0.2, p: [BX + 6.5, 2.8, BZ + 6.5], l: [BX, 0.4, BZ], f: 46 }, { t: c.dur, p: [BX + 5, 2.3, BZ + 5], l: [BX, 0.4, BZ], f: 44 }]);
    if (t > tB) c.tag([BX, 1.4, BZ], '⚠️ BORBULHANDO', 'red', tB, 1e9); }
};
SHOTS.b03 = (c) => {
  const t = c.t; const tL = at(c, 'vira lago'), tV = at(c, 'voltar três anos'); c.sfx('boom', tL, 0.4); c.sfx('whoosh', tV - 0.3, 0.7);
  hide(c, []); const fl = t < tV - 0.4 ? ease.io(prog(t, tL - 0.5, tL + 2.2)) * 0.85 : 0;
  PD(c, { ...STORM, flood: fl, bags: 1 });
  c.cam([{ t: 0, p: [46, 34, 52], l: [0, 1, 0], f: 42 }, { t: tV, p: [40, 28, 44], l: [0, 1, 2], f: 42 }]);
  if (t < tV - 0.4) { redv(c, fl); if (t > tL) cardAt(c, tL, 'SE O DIQUE CAIR… 💧', { y: 80, b: '#ff6b4a' }); }
  else { c.state.fade = 0.35; title(c, '⏪ 3 ANOS ANTES', tV - 0.4, { bg: '#2a4a8a' }); }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tM = at(c, 'o mar sobe'), tC = at(c, 'As cidades'); c.sfx('crash', 0.8, 0.3); c.sfx('waves', tC, 0.6);
  hide(c, []);
  if (t < tM - 0.2) { water(c, 0, false); c.env('ice', { tod: 'day', peng: 0 }); c.cam([{ t: 0, p: [40, 18, 60], l: [0, 2, 0], f: 44 }, { t: tM, p: [30, 12, 44], l: [0, 2, 0], f: 44 }]);
    c.chip(960, 140, '🧊 GROENLÂNDIA DERRETENDO', 'blue', 0.3, 1e9); }
  else if (t < tC - 0.2) { water(c, 0, false); PD(c, { tod: 'gray', sea: lerp(4, 6.0, ease.io(prog(t, tM, tC))), waves: 0.4 });
    c.cam([{ t: tM - 0.2, p: [30, 7, -60], l: [0, 5, -40], f: 44 }, { t: tC, p: [26, 7, -56], l: [0, 5, -40], f: 44 }]);
    big(c, '+2 METROS', tM + 0.3, { y: 220, color: '#ff6b4a', glow: 'rgba(255,90,60,.6)' }); cardAt(c, tM + 0.3, 'FICÇÃO', { x: 1700, y: 60, size: 34, b: '#888' }); }
  else { c.env('street', { tod: 'gray' }); water(c, lerp(0.1, 1.1, ease.io(prog(t, tC, c.dur))), true);
    c.cam([{ t: tC - 0.2, p: [16, 6, 30], l: [0, 3, -10], f: 46 }, { t: c.dur, p: [14, 5.5, 26], l: [0, 3, -10], f: 46 }]);
    cardAt(c, tC + 0.2, '🌊 COSTAS DO MUNDO ALAGANDO', { y: 70, b: '#ff6b4a' }); }
};
SHOTS.b05 = (c) => {
  const t = c.t; const tC = at(c, 'fazer o contrário'), tH = at(c, 'Os holandeses'); c.sfx('footsteps', 0.2, 0.4); c.sfx('twinkle', tH, 0.5); water(c, 0, false);
  hide(c, []);
  if (t < tC - 0.2) { c.env('mountain', { tod: 'day' }); line(c, 12, { x0: -4, x1: 6, z0: 34, z1: 46, ry: PI, a: 'walk' }); for (let i = 0; i < 12; i++) { const u = i / 11; const x = lerp(-4, 6, u) + ((i % 2) ? 0.35 : -0.35), z = lerp(34, 46, u); const y = c.ENV.mountain.g.userData.H ? c.ENV.mountain.g.userData.H(x, z) : 0; c.mini(i, { p: [x, y, z], ry: PI, a: 'walk', e: 'worried', s: 0.95 }); }
    c.frame([1, 0, 40], { yaw: 0.9, d: 18, h: 6, f: 44 }); cardAt(c, 0.3, '⛰️ MUITA GENTE FOGE PRO ALTO', { y: 70 }); }
  else { PD(c, { tod: 'day', cows: true, tulips: 1 }); people(c, 8, { cx: 0, cz: DZ + 1, r0: 0.5, dr: 4, a: 'walk', ry: PI / 2, seed: 9 });
    c.cam([{ t: tC - 0.2, p: [30, 14, -8], l: [0, 6, -34], f: 44 }, { t: c.dur, p: [26, 12, -12], l: [0, 6, -34], f: 44 }]);
    cardAt(c, tC, '🔄 FAZER O CONTRÁRIO', { y: 70, b: '#5ad88a' }); if (t > tH) c.chip(1500, 300, '🇳🇱 OS HOLANDESES', 'gold', tH, 1e9); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tQ = at(c, 'um quarto'), tS = at(c, 'sete metros'), tR = at(c, 'mais ricos'); c.sfx('pop', tQ, 0.5); c.sfx('pop', tS, 0.5); c.sfx('ding', tR, 0.4);
  hide(c, []); PD(c, { tod: 'day', cows: true });
  c.cam([{ t: 0, p: [-12, 9, 2], l: [8, 3, -40], f: 44 }, { t: c.dur, p: [-10, 8.5, -1], l: [8, 3, -40], f: 44 }]);
  c.tag([10, 5.2, -60], '🌊 NÍVEL DO MAR', 'blue', 0.2, 1e9);
  if (t > tQ && t < tS - 0.2) big(c, '¼ DO PAÍS ABAIXO DO MAR', tQ, { y: 200, size: 96 });
  if (t > tS - 0.2) big(c, '−6,7 m', tS - 0.2, { y: 200, size: 140, color: '#7ab8ff', glow: 'rgba(120,180,255,.6)' });
  if (t > tS) cardAt(c, tS, '📍 ZUIDPLASPOLDER, PERTO DE ROTERDÃ', { y: 320, size: 40 });
  if (t > tR) c.chip(960, 980, '💰 UM DOS PAÍSES MAIS RICOS DO MUNDO', 'green', tR, 1e9);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tM = at(c, 'a Marina'), tH = at(c, 'O Seu Henk'), tP = at(c, 'A doutora Paula'), tG = at(c, 'E o Guto'), tF = at(c, 'fazer farinha'); [tM, tH, tP, tG].forEach(x => c.sfx('pop', x, 0.5));
  hide(c, ['marina', 'henk', 'paula', 'guto']); PD(c, { tod: 'day' });
  const pos = { marina: [-3, 13], henk: [-1, 13.4], paula: [1, 13.4], guto: [3, 13] };
  const who = t < tH ? 'marina' : t < tP ? 'henk' : t < tG ? 'paula' : 'guto';
  for (const n of ['marina', 'henk', 'paula', 'guto']) { const [x, z] = pos[n]; c.track(n, [{ t: 0, p: G(c, x, z), ry: -x * 0.08, a: n === who ? (n === 'guto' && t > tF ? 'shrug' : 'wave') : 'idle', e2: 'happy' }]); }
  if (t < tM) c.cam([{ t: 0, p: [0, 4.5, 21], l: [0, 3.2, 13], f: 42 }]);
  else c.frame(who, { d: who === 'guto' ? 3.6 : 4.6, h: who === 'guto' ? 1.0 : 1.5, yaw: 0, f: 44 });
  const lbl = { marina: '👷‍♀️ MARINA · ENGENHEIRA DE DIQUES', henk: '🌬️ SEU HENK · CUIDA DO MOINHO', paula: '🩺 DRA. PAULA · MÉDICA', guto: '🧒 GUTO · 9 ANOS' }[who];
  if (t > tM) c.ui(card(lbl, { y: 80, size: 48 }));
  if (t > tF) c.chip(1450, 330, 'MOINHO = FARINHA? 🍞', 'gold', tF, 1e9);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tP = at(c, 'pôlder'), tT = at(c, 'Tiraram a água'), tV = at(c, 'virou pasto'); c.sfx('pop', tP, 0.5); c.sfx('water', tT, 0.5);
  hide(c, ['henk', 'guto']); const fl = t < tT ? 0.6 : 0.6 * (1 - ease.io(prog(t, tT, tV + 0.4)));
  PD(c, { tod: 'day', flood: fl, cows: t > tV });
  c.track('henk', [{ t: 0, p: G(c, -6, DZ + 0.5), ry: PI * 0.0 + 0.3, a: 'talk', e2: 'happy' }]); c.track('guto', [{ t: 0, p: G(c, -4.6, DZ + 0.8), ry: -0.5, a: 'lookdown', e2: 'surprised' }]);
  if (t < tT - 0.2) c.frame('henk', { d: 4.6, h: 1.6, yaw: 0.5, f: 44 });
  else c.cam([{ t: tT - 0.2, p: [-10, 30, -40], l: [10, 0, 10], f: 44 }, { t: c.dur, p: [-8, 26, -38], l: [10, 0, 10], f: 44 }]);
  if (t > tP) cardAt(c, tP, 'PÔLDER = TERRA TIRADA DA ÁGUA', { y: 70 });
  if (t > tV) c.chip(1400, 900, '🐄 VIROU PASTO', 'green', tV, 1e9);
};
SHOTS.b09 = (c) => {
  const t = c.t; const tR = at(c, 'regra número um'), tT = at(c, 'Todo dia'), tI = at(c, 'Idade Média'); c.sfx('pop', tR, 0.5); c.sfx('footsteps', tT, 0.5); c.sfx('page', tI, 0.4);
  hide(c, ['marina', 'guto', 'henk']); PD(c, { tod: 'day', cows: true });
  const x0 = -6 + t * 0.9;
  c.track('marina', [{ t: 0, p: G(c, x0, DZ + 0.4), ry: PI / 2, a: t < tT ? 'talk' : 'walk', e2: 'happy' }]);
  c.track('guto', [{ t: 0, p: G(c, x0 - 1.4, DZ - 0.6), ry: PI / 2 + (t > tT + 2 ? 0.8 : 0), a: t > tT + 2 ? 'lookdown' : 'walk', e2: 'neutral', hold: 'light' }]);
  c.track('henk', [{ t: 0, p: G(c, x0 - 2.9, DZ + 0.5), ry: PI / 2, a: 'walk', e2: 'neutral' }]);
  if (t < tT) c.frame('marina', { d: 5, h: 1.6, yaw: 0.35, f: 44 });
  else c.frame('guto', { d: 6.5, h: 1.6, yaw: 1.0, f: 44 });
  if (t > tR && t < tI - 0.2) cardAt(c, tR, '📏 REGRA Nº 1: O DIQUE É DE TODO MUNDO', { y: 70, b: '#ffd21f' });
  if (t > tT && t < tI - 0.2) c.chip(1500, 900, '🔍 RACHADURA? TOCA? VAZAMENTO?', 'white', tT + 0.5, 1e9);
  if (t > tI - 0.2) cardAt(c, tI - 0.2, '📜 CONSELHOS DA ÁGUA · DESDE O SÉCULO 13', { y: 70, b: '#c89a5a' });
};

// ================= VANTAGENS =================
SHOTS.b10 = (c) => {
  const t = c.t; const tB = at(c, 'bombeiam água'), tG = at(c, 'Giram com o vento'), tK = at(c, 'Kinderdijk'); c.sfx('wind', 0, 0.5); c.sfx('ding', tB, 0.5); c.sfx('pop', tK, 0.5);
  hide(c, ['guto', 'henk']); PD(c, { tod: 'day', wind: 1.0 });
  c.track('guto', [{ t: 0, p: G(c, -19, 3), ry: -PI / 2 - 0.3, a: t < tB ? 'lookup' : 'cheer', e2: t < tB ? 'surprised' : 'happy' }]);
  c.track('henk', [{ t: 0, p: G(c, -18, 5), ry: -PI / 2 - 0.6, a: t < tB ? 'pointup' : 'talk', e2: 'happy' }]);
  if (t < tG - 0.2) c.cam([{ t: 0, p: [-12, 3, 9], l: [-24, 7, 1], f: 46 }, { t: tG, p: [-12, 2.6, 7.5], l: [-24, 8, 1], f: 46 }]);
  else if (t < tK - 0.2) { c.cam([{ t: tG - 0.2, p: [-14, 14, -8], l: [-30, 1, 8], f: 44 }]);
    c.tag([-22, 0.5, 4], '⬅️ ÁGUA DO PÔLDER', 'blue', tG, 1e9); c.tag([-30.5, 1.5, 12], '⬆️ CANAL MAIS ALTO', 'blue', tG + 0.8, 1e9); }
  else { c.cam([{ t: tK - 0.2, p: [-6, 8, 70], l: [-26, 8, 14], f: 40 }, { t: c.dur, p: [-8, 8, 62], l: [-26, 8, 14], f: 40 }]); big(c, 'KINDERDIJK: 19 MOINHOS', tK, { y: 200, size: 100 }); cardAt(c, tK + 1.5, 'DESDE 1740 · PATRIMÔNIO DA UNESCO', { y: 320, size: 40 }); }
  if (t > tB && t < tG - 0.2) cardAt(c, tB, '🌬️ MOINHO = BOMBA D’ÁGUA', { y: 70, b: '#5ad88a' });
};
SHOTS.b11 = (c) => {
  const t = c.t; const tB = at(c, 'batata'), tQ = at(c, 'queijo'), tF = at(c, 'Flevolândia'); c.sfx('pop', tB, 0.4); c.sfx('pop', tQ, 0.5); c.sfx('ding', tF, 0.4);
  hide(c, ['paula', 'guto']); PD(c, { tod: 'day', cows: true });
  c.track('paula', [{ t: 0, p: G(c, 18, 2), ry: 0.6, a: 'idle', e2: 'happy', hold: 'bag' }]);
  c.track('guto', [{ t: 0, p: G(c, 19.5, 3.5), ry: 2.2, a: t < tQ ? 'point' : 'cheer', e2: 'happy' }]);
  if (t < tF - 0.2) c.cam([{ t: 0, p: [24, 3.2, 10], l: [18.5, 1.2, 2.5], f: 44 }, { t: tF, p: [23.5, 3, 9.2], l: [18.5, 1.2, 2.5], f: 44 }]);
  else c.cam([{ t: tF - 0.2, p: [70, 40, 80], l: [20, 0, 10], f: 40 }, { t: c.dur, p: [64, 34, 72], l: [20, 0, 10], f: 40 }]);
  if (t > tB && t < tF - 0.2) cards(c, [['batata', '🥔 BATATA', 560], ['couve', '🥬 COUVE', 960], ['queijo', '🧀 QUEIJO', 1360]], 70, '#5ad88a');
  if (t > tF - 0.2) { big(c, 'FLEVOLÂNDIA', tF, { y: 200, size: 110 }); cardAt(c, tF + 1, 'UMA PROVÍNCIA TIRADA DO MAR NO SÉCULO 20', { y: 330, size: 40 }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tT = at(c, 'o terp'), tD = at(c, 'dois mil anos'), tS = at(c, 'lugar seguro'); c.sfx('pop', tT, 0.5); c.sfx('page', tD, 0.4);
  hide(c, []); const ss = t > tD - 0.2 && t < tS - 0.2;
  PD(c, { tod: ss ? 'gray' : 'day', flood: ss ? 0.6 : 0, sea: ss ? 5 : 4 });
  people(c, 12, { cx: 0, cz: 12, r0: 1.5, dr: 3, a: 'idle', seed: 4 });
  const a = 0.4 + t * 0.05; c.cam([{ t: 0, p: [Math.sin(a) * 40, 16, 12 + Math.cos(a) * 40], l: [0, 2, 12], f: 42 }]);
  if (ss) sepia(c);
  if (t > tT) c.tag([0, 9, 12], '⛰️ TERP', 'gold', tT, 1e9);
  if (ss) big(c, '+2.000 ANOS', tD, { y: 200, size: 110 });
  if (t > tS) cardAt(c, tS, '🛟 O LUGAR SEGURO DA VILA', { y: 70, b: '#5ad88a' });
};
SHOTS.b13 = (c) => {
  const t = c.t; const tI = at(c, 'no inverno'); c.sfx('water', 0.2, 0.4); c.sfx('swoosh', tI + 0.6, 0.5);
  hide(c, ['marina', 'guto']);
  if (t < tI - 0.2) { const z = lerp(4, 16, t / tI); PD(c, { tod: 'day', boat: { x: -30.5, z, ry: 0 } });
    c.track('marina', [{ t: 0, p: [-30.5, 0.35, z - 0.6], ry: 0, a: 'sit', e2: 'happy' }]); c.track('guto', [{ t: 0, p: [-30.5, 0.3, z + 0.7], ry: PI, a: 'sit', e2: 'happy' }]);
    c.cam([{ t: 0, p: [-37, 3.2, 14], l: [-30.5, 1, 6], f: 44 }, { t: tI, p: [-37, 3.2, 22], l: [-30.5, 1, 14], f: 44 }]); cardAt(c, 0.2, '☀️ VERÃO: DE BARCO', { y: 70, b: '#ffd21f' }); }
  else { const z = 6 + (t - tI) * 4.5; PD(c, { tod: 'day', ice: true, snow: true });
    c.track('guto', [{ t: 0, p: [-30.5, 0.05, z], ry: 0 + 0.3 * Math.sin(t * 3), a: 'surf', e2: 'happy' }]); c.track('marina', [{ t: 0, p: [-30.0, 0.05, z - 2.5], ry: 0.3 * Math.sin(t * 3 + 1), a: 'surf', e2: 'happy' }]);
    c.cam([{ t: tI - 0.2, p: [-37, 3, z + 7], l: [-30.5, 1, z], f: 44 }]); cardAt(c, tI, '❄️ INVERNO: DE PATINS', { y: 70 }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tT = at(c, 'tulipas'), tM = at(c, 'os moinhos'), tP = at(c, 'patins'), tC = at(c, 'umas mil'); c.sfx('twinkle', tT, 0.5); c.sfx('hit', tC, 0.5); c.sfx('laugh', tC + 0.4, 0.4);
  hide(c, ['guto', 'marina']);
  if (t < tM - 0.2) { PD(c, { tod: 'day', tulips: 1 }); c.track('guto', [{ t: 0, p: [0, -50, 0] }]); c.track('marina', [{ t: 0, p: [0, -50, 0] }]);
    c.cam([{ t: 0, p: [60, 6, 56], l: [40, 0, 36], f: 44 }, { t: tM, p: [56, 5, 52], l: [40, 0, 36], f: 44 }]); title(c, '📅 PRIMEIRO ANO', 0.2, { bg: '#2a8a5a' }); }
  else if (t < tP - 0.2) { PD(c, { tod: 'dusk', tulips: 1, wind: 0.8 }); c.track('guto', [{ t: 0, p: [0, -50, 0] }]); c.track('marina', [{ t: 0, p: [0, -50, 0] }]);
    c.cam([{ t: tM - 0.2, p: [-4, 3, 30], l: [-26, 8, 10], f: 42 }, { t: tP, p: [-6, 3, 28], l: [-26, 8, 10], f: 42 }]); }
  else { PD(c, { tod: 'day', ice: true, snow: true }); const fall = t > tC - 0.3; const z = 10 + (t - tP) * 1.5;
    c.track('guto', [{ t: 0, p: [-30.5, 0.05, z], ry: 0.2, a: fall ? 'fall' : 'surf', e2: fall ? 'surprised' : 'happy' }]); c.track('marina', [{ t: 0, p: [-29.6, 0.05, z - 1.5], ry: -0.3, a: fall ? 'clap' : 'surf', e2: 'happy' }]);
    c.frame('guto', { d: 4.5, h: 1.2, yaw: 0.7, f: 44 }); const n = t < tC ? Math.max(1, Math.round((t - tP) * 40)) : 1000; c.chip(1500, 160, `QUEDAS: ${n}`, 'white', tP, 1e9); }
};

// ================= PREÇO =================
SHOTS.b15 = (c) => {
  const t = c.t; const tN = at(c, 'nunca para'), tV = at(c, 'o vento some'), tL = at(c, 'vira lago'); c.sfx('wind', 0, 0.3); c.sfx('dramatic', tN, 0.5);
  hide(c, ['henk']); const fl = t > tV ? 0.12 * ease.io(prog(t, tV, tL + 0.5)) : 0;
  PD(c, { tod: 'gray', rain: t < tV ? 1 : 0.3, wind: t > tV ? 0 : 0.5, flood: fl, cows: true, rainAt: [-20, 4] });
  c.track('henk', [{ t: 0, p: G(c, -19, 6), ry: -PI / 2 - 0.5, a: t > tV ? 'lookup' : 'idle', e2: 'worried' }]);
  if (t < tV - 0.2) c.cam([{ t: 0, p: [40, 22, 50], l: [0, 0, 0], f: 44 }, { t: tV, p: [36, 20, 46], l: [0, 0, 0], f: 44 }]);
  else c.cam([{ t: tV - 0.2, p: [-12, 3.2, 12], l: [-24, 7, 2], f: 46 }]);
  if (t > tN && t < tV - 0.2) cardAt(c, tN, '💧 A ÁGUA NUNCA PARA DE CHEGAR', { y: 70, b: '#ff6b4a' });
  if (t > tV) c.chip(1450, 200, '🌬️ SEM VENTO = MOINHO PARADO', 'red', tV, 1e9);
};
SHOTS.b16 = (c) => {
  const t = c.t; const tA = at(c, 'afunda'), tQ = at(c, 'Quanto mais'), tD = at(c, 'a dívida'); c.sfx('dramatic', tA, 0.4); c.sfx('pop', tD, 0.5);
  hide(c, ['henk', 'guto']); PD(c, { tod: 'dusk', cows: true });
  c.track('henk', [{ t: 0, p: G(c, 16.2, 4), ry: -PI / 2, a: t > tD ? 'talk' : 'lookdown', e2: 'worried' }]); c.track('guto', [{ t: 0, p: G(c, 16.6, 5.4), ry: -PI / 2 - 0.4, a: 'idle', e2: 'neutral' }]);
  c.cam([{ t: 0, p: [22, 2.4, 9], l: [16, 1.2, 3], f: 44 }, { t: c.dur, p: [21, 2.2, 8], l: [16, 1.2, 3], f: 44 }]);
  if (t > tQ - 0.2) { const steps = ['💨 BOMBEIA', '🏜️ A TERRA SECA', '⬇️ O CHÃO AFUNDA', '🔁 BOMBEIA MAIS']; const n = Math.min(4, 1 + Math.floor((t - tQ) / 1.0));
    c.ui(`<div class="abs" style="left:0;right:0;top:70px;display:flex;justify-content:center;gap:18px">${steps.slice(0, n).map(s => `<div style="background:rgba(10,14,28,.88);border:4px solid #ff9a5a;border-radius:20px;padding:14px 26px;color:#fff;font-weight:900;font-size:40px;white-space:nowrap">${s}</div>`).join('')}</div>`); }
  if (t > tD) big(c, '“A DÍVIDA COM O MAR”', tD, { y: 880, size: 90 });
};
SHOTS.b17 = (c) => {
  const t = c.t; const tY = at(c, 'mil novecentos'), tT = at(c, 'uma tempestade'), tM = at(c, 'mil e oitocentas'), tB = at(c, 'Depois disso'); c.sfx('page', 0.3, 0.4); c.sfx('waves', tT, 0.7); c.sfx('dramatic', tM, 0.5);
  hide(c, ['henk', 'guto']);
  if (t < tY - 0.2) { PD(c, { tod: 'night', stars: true }); c.track('henk', [{ t: 0, p: G(c, -1, 12), ry: 0.4, a: 'talk', e2: 'sad' }]); c.track('guto', [{ t: 0, p: G(c, 0.6, 13.2), ry: -2.4, a: 'idle', e2: 'worried' }]);
    c.frame('henk', { d: 4, h: 1.6, yaw: 0.6, f: 44 }); }
  else if (t < tB - 0.2) { hide(c, []); const fl = ease.io(prog(t, tT, tM)); PD(c, { tod: 'storm', sea: 6.3, waves: 1, flood: 0.55 + 0.4 * fl, bags: 0 });
    c.cam([{ t: tY - 0.2, p: [40, 18, 36], l: [0, 1, 4], f: 42 }, { t: tB, p: [34, 14, 30], l: [0, 1, 4], f: 42 }]); sepia(c);
    big(c, '1953', tY, { y: 200, size: 150, color: '#ffffff', glow: 'rgba(255,255,255,.5)' }); if (t > tM) big(c, '1.836 VIDAS', tM, { y: 880, size: 110, color: '#ff6b4a', glow: 'rgba(255,90,60,.6)' }); }
  else { PD(c, { tod: 'day', sea: 4.6, waves: 0.4 }); c.track('henk', [{ t: 0, p: [0, -50, 0] }]); c.track('guto', [{ t: 0, p: [0, -50, 0] }]);
    c.cam([{ t: tB - 0.2, p: [40, 26, -80], l: [0, 6, -34], f: 44 }, { t: c.dur, p: [30, 22, -72], l: [0, 6, -34], f: 44 }]); cardAt(c, tB, '🏗️ OBRAS DO DELTA: BARREIRAS GIGANTES CONTRA O MAR', { y: 70, b: '#5ad88a' }); }
};
SHOTS.b18 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); c.sfx('pop', 0.3, 0.5); c.sfx('click', tI + 1.1, 0.8); c.sfx('ding', tI + 1.15, 0.6);
  hide(c, ['guto', 'henk']); PD(c, { tod: 'day' });
  const jy = Math.max(0, Math.sin(t * 2.2)) * 0.35; c.track('guto', [{ t: 0, p: G(c, -0.6, 13), ry: -0.15, a: t < tI ? 'wave' : 'cheer', e2: 'happy', y: jy }]);
  c.track('henk', [{ t: 0, p: G(c, 1.0, 12.6), ry: -0.3, a: 'wave', e2: 'happy' }]);
  c.cam([{ t: 0, p: [0.2, 3.8, 18.5], l: [0.2, 3.3, 12.5], f: 44 }, { t: c.dur, p: [0.2, 3.8, 17.8], l: [0.2, 3.3, 12.5], f: 44 }]);
  subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tV = at(c, 'vento forte'), tM = at(c, 'maré mais alta'); c.sfx('dramatic', tP, 0.7); c.sfx('wind', tV, 0.8); c.sfx('waves', tV, 0.7);
  hide(c, ['henk', 'marina']); const k = ease.io(prog(t, tV - 0.5, c.dur)); PD(c, { tod: t < tV ? 'gray' : 'storm', sea: lerp(4.2, 5.6, k), waves: lerp(0.3, 1, k), rain: k, spray: t > tV, bags: 0 });
  c.track('henk', [{ t: 0, p: G(c, 1, DZ + 0.6), ry: PI, a: 'lookaround', e2: 'worried' }]); c.track('marina', [{ t: 0, p: G(c, -0.6, DZ + 0.2), ry: PI + 0.3, a: 'idle', e2: 'worried' }]);
  c.cam([{ t: 0, p: [3.5, 8.6, -27], l: [0, 7, -40], f: 46 }, { t: c.dur, p: [3, 8.4, -28.5], l: [0, 7, -40], f: 46 }]);
  title(c, '⚠️ TEM UM PORÉM', tP, { bg: '#d62828' }); if (t > tM) cardAt(c, tM, '🌕 A MARÉ MAIS ALTA DO ANO', { y: 220, b: '#ff6b4a' });
};
SHOTS.b20 = (c) => {
  const t = c.t; const tO = at(c, 'As ondas'), tA = at(c, 'aguenta'), tG = at(c, 'o Guto grita'); c.sfx('waves', 0, 0.8); c.sfx('ding', tA, 0.5); c.sfx('alarm', tG + 0.4, 0.3);
  hide(c, ['marina', 'henk', 'guto']); PD(c, { ...STORM, bags: clamp(0.3 + t / 4) });
  line(c, 14, { x0: -14, x1: 14, z0: DZ - 1.0, z1: DZ - 1.0, ry: PI, a: (i) => i % 2 ? 'carry' : 'carryidle', e: 'worried' });
  c.track('marina', [{ t: 0, p: G(c, 1.2, DZ - 0.4), ry: PI, a: 'carry', e2: 'worried', hold: 'bag' }]); c.track('henk', [{ t: 0, p: G(c, -1.5, DZ - 0.3), ry: PI, a: 'carryidle', e2: 'angry' }]);
  if (t < tO - 0.2) c.cam([{ t: 0, p: [10, 10, -20], l: [0, 6.5, -40], f: 46 }]);
  else if (t < tG - 0.2) { c.cam([{ t: tO - 0.2, p: [18, 7.6, -40], l: [0, 6.2, -36], f: 44 }, { t: tG, p: [16, 7.4, -40], l: [0, 6.2, -36], f: 44 }]); if (t > tA) c.chip(960, 200, '✅ O DIQUE AGUENTA', 'green', tA, 1e9); }
  else { c.track('guto', [{ t: 0, p: G(c, BX + 2, BZ + 2.5), ry: PI + 0.6, a: 'shout', e2: 'scared', hold: 'light' }]); PD(c, { ...STORM, boil: 0.5 }); c.torch([BX + 2, 2.5, BZ + 3], [BX, 0, BZ], 60);
    c.frame('guto', { d: 3.2, h: 1.0, yaw: -0.4, f: 46 }); c.bubble(c.CH.guto, 'AQUI!!', tG, 1e9, [0, 1.9, 0]); }
};
SHOTS.b21 = (c) => {
  const t = c.t; const tB = at(c, 'borbulhando'), tO = at(c, 'olho d'); c.sfx('water', 0, 0.6); c.sfx('dramatic', tB, 0.5);
  hide(c, ['guto', 'marina']); PD(c, { ...STORM, boil: clamp(0.6 + t / 8) }); c.torch([BX + 1.5, 2.2, BZ + 2.5], [BX, 0, BZ], 60);
  c.track('guto', [{ t: 0, p: G(c, BX + 2, BZ + 2.5), ry: PI + 0.6, a: 'lookdown', e2: 'scared', hold: 'light' }]);
  c.track('marina', [{ t: 0, p: G(c, BX - 1.4, BZ + 3.2), ry: PI - 0.4, a: t > tO ? 'lookdown' : 'run', e2: 'scared', hold: 'light' }]);
  c.cam([{ t: 0, p: [BX + 2.5, 1.6, BZ - 3.2], l: [BX, 0.4, BZ], f: 46 }, { t: c.dur, p: [BX + 2, 1.4, BZ - 2.6], l: [BX, 0.4, BZ], f: 44 }]);
  if (t > tO) c.tag([BX, 1.3, BZ], '🟤 ÁGUA BARRENTA + AREIA', 'red', tO, 1e9);
};

// ================= CLÍMAX =================
SHOTS.b22 = (c) => {
  const t = c.t; const tD = at(c, 'com o dedo'), tS = at(c, 'segura ele'), tL = at(c, 'livro americano'), tP = at(c, 'muito pior'); c.sfx('page', 0.3, 0.4); c.sfx('hit', tS, 0.4);
  hide(c, ['guto', 'henk']); PD(c, { ...STORM, boil: 0.85 }); c.torch([BX + 1.5, 2.2, BZ + 2.5], [BX, 0, BZ], 60);
  c.track('guto', [{ t: 0, p: G(c, BX + 1.5, BZ + 1.6), ry: PI + 0.7, a: t < tS ? 'crouch' : 'idle', e2: t < tS ? 'neutral' : 'surprised' }]);
  c.track('henk', [{ t: 0, p: G(c, BX + 3.2, BZ + 3.4), ry: PI + 0.7, a: 'run', e2: 'worried' }, { t: tS, p: G(c, BX + 2.3, BZ + 2.4), ry: PI + 0.9, a: t > tL ? 'talk' : 'hug', e2: 'angry', hold: 'light' }]);
  if (t < tS - 0.2) { c.frame('guto', { d: 3, h: 0.8, yaw: 0.5, f: 46 }); if (t > 0.3) cardAt(c, 0.3, '📕 O MENINO DO DEDO NO DIQUE', { y: 70, b: '#ffd21f' }); }
  else { c.frame('henk', { d: 4.2, h: 1.4, yaw: -0.6, f: 44 }); if (t > tL) c.bubble(c.CH.henk, 'Isso é história de<br>livro americano!', tL, tP - 0.1, [0, 2.3, 0]);
    if (t > tL) c.chip(1500, 900, '📕 HANS BRINKER · EUA, 1865', 'white', tL + 0.4, 1e9); if (t > tP) c.chip(960, 200, '⚠️ ESSE É PIOR', 'red', tP, 1e9); }
};
SHOTS.b23 = (c) => {
  const t = c.t; const tF = at(c, 'fervedouro'), tA = at(c, 'A água do mar'), tO = at(c, 'fica oco'), tD = at(c, 'desaba'); c.sfx('pop', tF, 0.5); c.sfx('crash', tD, 0.4);
  hide(c, ['marina', 'guto']); PD(c, { ...STORM, boil: 1 }); c.torch([BX + 1.5, 2.2, BZ + 2.5], [BX, 0, BZ], 60);
  c.track('marina', [{ t: 0, p: G(c, BX - 1.4, BZ + 2.4), ry: PI - 0.5, a: 'talk', e2: 'worried', hold: 'light' }]); c.track('guto', [{ t: 0, p: G(c, BX + 1.6, BZ + 2.6), ry: PI + 0.7, a: 'idle', e2: 'scared' }]);
  if (t < tA - 0.2) { c.frame('marina', { d: 4, h: 1.5, yaw: 0.4, f: 44 }); big(c, 'FERVEDOURO', tF, { y: 200, size: 120, color: '#ff8a3a', glow: 'rgba(255,120,40,.6)' }); }
  else { c.cam([{ t: tA - 0.2, p: [BX + 9, 4, BZ + 9], l: [BX, 1, BZ], f: 44 }]); diagram(c, 1, tA - 0.2, { y: 110 }); if (t > tO) redv(c, 0.6 + 0.4 * Math.sin(t * 6)); if (t > tD) stampAt(c, tD, 'O DIQUE DESABA', { top: 900, size: 76 }); }
};
SHOTS.b24 = (c) => {
  const t = c.t; const tN = at(c, 'não dá pra tapar'), tT = at(c, 'O truque'), tR = at(c, 'anel de sacos'); c.sfx('pop', tR, 0.5); c.sfx('hit', tR + 0.6, 0.4);
  hide(c, ['henk', 'marina', 'guto']); const rg = t > tR ? 0.08 + 0.25 * ease.io(prog(t, tR, c.dur)) : 0; PD(c, { ...STORM, boil: 1, ring: rg }); c.torch([BX + 1.5, 2.2, BZ + 2.5], [BX, 0, BZ], 60);
  c.track('henk', [{ t: 0, p: G(c, BX + 2.6, BZ + 2.0), ry: PI + 0.9, a: t < tR ? 'talk' : 'carry', e2: 'neutral', hold: t < tR ? 'light' : 'bag' }]);
  c.track('marina', [{ t: 0, p: G(c, BX - 1.5, BZ + 2.6), ry: PI - 0.5, a: 'carryidle', e2: 'worried', hold: 'bag' }]); c.track('guto', [{ t: 0, p: G(c, BX + 1.2, BZ + 3.4), ry: PI + 0.3, a: 'lookdown', e2: 'worried', hold: 'light' }]);
  if (t < tT - 0.2) { c.frame('henk', { d: 4, h: 1.5, yaw: -0.3, f: 44 }); if (t > tN) cardAt(c, tN, '❌ TAPAR: A ÁGUA ACHA OUTRO CAMINHO', { y: 70, b: '#ff6b4a' }); }
  else { c.cam([{ t: tT - 0.2, p: [BX + 4.5, 5.5, BZ + 5.5], l: [BX, 0.3, BZ], f: 44 }, { t: c.dur, p: [BX + 4, 5, BZ + 5], l: [BX, 0.3, BZ], f: 44 }]); if (t > tR) cardAt(c, tR, '⭕ ANEL DE SACOS DE AREIA', { y: 70, b: '#5ad88a' }); }
};
SHOTS.b25 = (c) => {
  const t = c.t; const tE = at(c, 'A força quase'), tL = at(c, 'limpa, sem areia'), tP = at(c, 'para de perder'); c.sfx('water', 0, 0.4); c.sfx('ding', tL, 0.6);
  hide(c, ['henk', 'guto']); const cl = ease.io(prog(t, tL - 1.2, tL + 0.6)); PD(c, { ...STORM, boil: 1, ring: 0.7 + 0.3 * prog(t, 0, c.dur), clean: cl }); c.torch([BX + 1.5, 2.2, BZ + 2.5], [BX, 0, BZ], 60);
  c.track('henk', [{ t: 0, p: G(c, BX + 2.8, BZ + 1.8), ry: PI + 1.0, a: 'carryidle', e2: 'neutral', hold: 'bag' }]); c.track('guto', [{ t: 0, p: G(c, BX + 1.3, BZ + 3.4), ry: PI + 0.3, a: t > tL ? 'cheer' : 'lookdown', e2: t > tL ? 'happy' : 'worried', hold: 'light' }]);
  if (t < tE - 0.2) { c.cam([{ t: 0, p: [BX + 8, 4, BZ + 8], l: [BX, 1, BZ], f: 44 }]); diagram(c, 2, 0.1, { y: 110 }); }
  else { c.cam([{ t: tE - 0.2, p: [BX - 3.8, 3.4, BZ + 3.6], l: [BX, 0.4, BZ], f: 44 }, { t: c.dur, p: [BX - 3.4, 3.0, BZ + 3.2], l: [BX, 0.4, BZ], f: 44 }]);
    if (t > tL) c.tag([BX, 1.6, BZ], '💧 LIMPA, SEM AREIA', 'green', tL, 1e9); if (t > tP) c.chip(960, 200, '✅ O DIQUE PAROU DE PERDER CHÃO', 'green', tP, 1e9); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tM = at(c, 'gira os moinhos'), tD = at(c, 'o dia nasce'), tP = at(c, 'de pé'); c.sfx('wind', 0, 0.6); c.sfx('footsteps', 0, 0.5); c.sfx('tada', tP, 0.5);
  hide(c, ['henk', 'guto', 'marina']);
  if (t < tM - 0.2) { PD(c, { ...STORM, boil: 1, ring: 1, clean: 1 }); c.torch([BX, 3, BZ + 6], [BX, 0, BZ], 60);
    line(c, 16, { x0: 2, x1: BX + 0.5, z0: 5, z1: BZ + 3, ry: PI + 0.2, a: (i) => (Math.floor(c.t * 1.6 + i) % 2) ? 'carry' : 'carryidle', e: 'worried' });
    c.track('henk', [{ t: 0, p: G(c, BX + 2.3, BZ + 1.2), ry: -2.6, a: 'carryidle', hold: 'bag', e2: 'neutral' }]); c.track('guto', [{ t: 0, p: [0, -50, 0] }]); c.track('marina', [{ t: 0, p: [0, -50, 0] }]);
    c.cam([{ t: 0, p: [18, 7, -2], l: [3, 0.5, -6], f: 44 }, { t: tM, p: [16, 6.5, -4], l: [3, 0.5, -6], f: 44 }]); cardAt(c, 0.3, '🤝 CORRENTE HUMANA', { y: 70, b: '#ffd21f' }); }
  else if (t < tD - 0.2) { PD(c, { ...STORM, wind: 2.4 }); c.cam([{ t: tM - 0.2, p: [-12, 2.6, 12], l: [-26, 9, 0], f: 46 }]); c.track('henk', [{ t: 0, p: [0, -50, 0] }]); c.track('guto', [{ t: 0, p: [0, -50, 0] }]); c.track('marina', [{ t: 0, p: [0, -50, 0] }]);
    cardAt(c, tM, '🌬️ A TEMPESTADE GIRA OS MOINHOS', { y: 70 }); }
  else { PD(c, { tod: 'dawn', bags: 1, ring: 1, clean: 1, boil: 0.6, sea: 4.8, waves: 0.4, wind: 1.0 });
    c.track('henk', [{ t: 0, p: G(c, BX + 2.5, BZ + 1.8), ry: PI + 0.9, a: 'tired', e2: 'happy' }]); c.track('marina', [{ t: 0, p: G(c, BX - 1.6, BZ + 2.4), ry: PI - 0.5, a: 'idle', e2: 'happy' }]);
    c.track('guto', [{ t: 0, p: G(c, BX + 0.6, BZ + 3.2), ry: PI, a: t > tP ? 'cheer' : 'idle', e2: 'happy' }]);
    people(c, 10, { cx: BX, cz: BZ + 1, r0: 3.4, dr: 1.6, a: (i) => t > tP && i % 2 ? 'cheer' : 'tired', e: 'happy', seed: 7 });
    c.cam([{ t: tD - 0.2, p: [BX + 6, 6, BZ + 12], l: [BX - 2, 3, BZ - 10], f: 44 }, { t: c.dur, p: [BX + 5, 5.4, BZ + 10], l: [BX - 2, 3, BZ - 10], f: 44 }]);
    if (t > tP) big(c, 'DE PÉ ✅', tP, { y: 200, size: 130, color: '#5ad88a', glow: 'rgba(90,216,138,.6)' }); }
};

// ================= FINAL =================
SHOTS.b27 = (c) => {
  const t = c.t; const tR = at(c, 'regra nova'); c.sfx('wind', 0, 0.3); c.sfx('pop', tR, 0.5);
  hide(c, ['guto', 'henk']); PD(c, { tod: 'dusk', sea: 4.4, waves: 0.4, cows: true });
  c.track('guto', [{ t: 0, p: G(c, 0, DZ + 0.5), ry: PI, a: 'idle', e2: 'happy', hold: 'light' }]); c.track('henk', [{ t: 0, p: G(c, 1.4, DZ + 0.9), ry: PI - 0.3, a: 'idle', e2: 'happy' }]);
  if (t < tR - 0.2) c.cam([{ t: 0, p: [-3.5, 8.2, -28], l: [0.6, 7.0, -36], f: 44 }, { t: tR, p: [-3.2, 8.0, -28.6], l: [0.6, 7.0, -36], f: 44 }]);
  else c.cam([{ t: tR - 0.2, p: [-2, 7.2, -42], l: [0.5, 7.3, -34], f: 42 }]);
  if (t < tR) c.chip(960, 150, '🔦 O VIGIA MAIS NOVO DO DIQUE', 'gold', 0.4, 1e9);
  if (t > tR) cardAt(c, tR, '🌊 NA NOITE DA MARÉ ALTA, NINGUÉM VIGIA SOZINHO', { y: 70, b: '#ffd21f' });
};
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'O mar para'), tF = at(c, 'Vila Moinho fica'), tA = at(c, 'mais alto'); c.sfx('whoosh', 0.2, 0.4); c.sfx('ding', tA, 0.5);
  hide(c, ['gutoA']); PD(c, { tod: 'day', more: t > tF - 0.2, tulips: 1, cows: true });
  c.track('gutoA', [{ t: 0, p: G(c, 3, DZ + 0.4), ry: 0.4, a: 'idle', e2: 'happy', hold: 'light' }]);
  if (t < tF - 0.2) { c.frame('gutoA', { d: 4.6, h: 1.6, yaw: 0.3, f: 44 }); const y = Math.round(lerp(1, 20, ease.io(prog(t, 0, tF)))); title(c, `⏩ +${y} ANOS`, 0.2, { bg: '#2a4a8a' }); }
  else c.cam([{ t: tF - 0.2, p: [60, 30, 90], l: [-6, 2, 14], f: 40 }, { t: c.dur, p: [52, 26, 80], l: [-6, 2, 14], f: 40 }]);
  if (t > tA) cardAt(c, tA, '⬆️ DIQUE MAIS ALTO E MAIS LARGO', { y: 70, b: '#5ad88a' });
};
SHOTS.b29 = (c) => {
  const t = c.t; const tE = at(c, 'é um combinado'); c.sfx('whoosh', 0.2, 0.4);
  hide(c, []); PD(c, { tod: 'dusk', more: true, tulips: 1, bags: 0, wind: 0.6 });
  line(c, 20, { x0: -14, x1: 14, z0: DZ + 0.4, z1: DZ + 0.4, ry: PI, a: 'idle', e: 'happy' });
  c.cam([{ t: 0, p: [14, 10, -18], l: [0, 7, -34], f: 44 }, { t: c.dur, p: [12, 9.5, -20], l: [0, 7, -34], f: 44 }]);
  if (t > tE) c.ui(`<div class="abs" style="left:0;right:0;top:110px;text-align:center;font-weight:900;font-size:72px;color:#fff;text-shadow:0 6px 0 #000;opacity:${clamp((t - tE) / 0.4)}">UM DIQUE É UM COMBINADO DE TODO MUNDO</div>`);
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Teria coragem'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  water(c, 0, false); hide(c, ['marina', 'paula', 'henk', 'guto']); c.env('outro');
  const w = t > tB;
  [['marina', -3.0, 0.3], ['paula', -1.0, 0.1], ['henk', 1.0, -0.1], ['guto', 3.0, -0.3]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 12.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 11.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">MORARIA 5 METROS ABAIXO DO MAR?</div>`);
    ['MORARIA 🌷', 'NEM PENSAR 🌊'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#ff6b4a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
