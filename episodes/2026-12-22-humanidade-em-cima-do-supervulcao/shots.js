// LONGO: "E se a humanidade tivesse que recomeçar em cima de um supervulcão?" — palito, 1920x1080.
// Cenário novo: 'geiser' (engine/envs33.js): Vila Vapor em volta de (0,22) (cabanas GEI_HOUSES), placa GEI_SIGN, horta quente GEI_GARDEN;
// passarelas GEI_WALK (tampo y=0,3) da vila até a bacia termal: Panela GEI_PANELA, Chaleira GEI_CHALEIRA (esguicho), Prisma GEI_PRISMA, gêiser Relógio GEI_RELOGIO.
// Também: taiga (Inverno Sem Fim).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { GEI_HOUSES, GEI_SIGN, GEI_GARDEN, GEI_KITCHEN2, GEI_WALK, GEI_PANELA, GEI_CHALEIRA, GEI_BLAST, GEI_PRISMA, GEI_RELOGIO } from '/engine/envs33.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  patricia: { style: 'palito', ...P0, shirt: 0x2a8ad6, trim: 0xffffff, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  severino: { style: 'palito', ...P0, shirt: 0x8a4a2a, trim: 0xf0ead8, shorts: 0x3a3a3a, hair: 'old', cap: 0x2a2a2a },
  monica: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2a3a5a, scale: 0.96 },
  gael: { style: 'palito', ...P0, shirt: 0xe0a020, trim: 0x2a2a2a, shorts: 0x2a4a8a, cap: 0x2a8a4a, scale: 0.64 },
};
const WY = 0.3; const Wk = (x, z) => [x, WY, z];
const PAN = GEI_PANELA, CHA = GEI_CHALEIRA, PRI = GEI_PRISMA, REL = GEI_RELOGIO;
// ponto na passarela W2 (de (0,−14) até (−10,−17,5))
const W2 = (u) => [-10 * u, WY, -14 - 3.5 * u];
const JUMP = W2(0.4), CRACK = [-3.4, -17.7], GL = [-3.55, -17.0];
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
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
const flash = (c, t0, col = '255,240,220') => { const k = 1 - prog(c.t, t0, t0 + 0.4); if (c.t > t0 && k > 0) tint(c, `rgba(${col},${0.8 * k})`); };
const GE = (c, p = {}) => c.env('geiser', p);
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const face = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);
const W = (p0, p1, t0, t1, a = 'walk', e2 = 'neutral', o = {}) => { const ry = face(p0, p1); return [{ t: t0, p: p0, ry, a, e2, ...o }, { t: t1, p: p1, ry, a, e2, ...o }]; };
// figurantes andando/correndo na passarela W1 (x≈0)
const crowdW1 = (c, z0, dir, a = 'walk', n = 14, e = 'happy', t = c.t, sp = 1.4) => { for (let i = 0; i < n; i++) { const z = z0 + i * 1.3 * -dir + dir * t * sp; c.mini(i, { p: [(i % 2 ? 0.4 : -0.4), WY, z], ry: dir > 0 ? 0 : PI, a, e, s: i % 4 === 0 ? 0.62 : 0.95 }); } };
const villagers = (c, n = 16, a = 'idle', e = 'happy') => { for (let i = 0; i < n; i++) { const ang = i / n * PI * 2, r = 5 + (i % 3) * 1.6; const x = Math.cos(ang) * r, z = 22 + Math.sin(ang) * r; c.mini(i, { p: [x, 0, z], ry: Math.atan2(-x, 22 - z) + PI * 0, a, e, s: i % 4 === 0 ? 0.62 : 0.95 }); } };
// Gael deitado de bruços (cabeça pra direção ry)
const prone = (c, n, x, z, ry, e2 = 'scared', o = {}) => c.track(n, [{ t: 0, p: [x, o.y ?? 0.18, z], ry, rx: PI / 2, a: 'lie', e2, ...o }]);

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tL = at(c, 'Lama e pedras'), tM = at(c, 'E um menino'); hide(c, ['gael']); c.sfx('boom', 0.15, 0.9); c.sfx('crash', 0.3, 0.5); c.sfx('water', 0.3, 0.5);
  cuts(c, [
    [0, (a, b) => { GE(c, { tod: 'dim', blast: t * 0.9, crater: false, hot: 1, steam: 1 }); prone(c, 'gael', 60, 60, 0); pan(c, [14, 3, -4], [15, 3.5, -2], [-5, 7, -21], [-5, 10, -21], 50, a, b); title(c, '💥 EXPLOSÃO DE VAPOR', 0.5, { bg: '#d62828' }); c.shake(0.6 * (1 - prog(t, 0, 2))); }],
    [tL - 0.1, (a, b) => { GE(c, { tod: 'dim', blast: 1.5 + (t - a) * 0.7, hot: 1 }); pan(c, [6, 1.4, -8], [5.5, 1.6, -9], [-5, 4, -21], [-5, 7, -21], 46, a, b); }],
    [tM - 0.1, (a, b) => { GE(c, { tod: 'dim', hot: 1, boil: 1, spout: 0.9, crack: { x: CRACK[0], z: CRACK[1], k: 1 } }); prone(c, 'gael', GL[0], GL[1], face([CRACK[0], 0, CRACK[1]], JUMP), 'scared', { gx: 0.5 }); pan(c, [CRACK[0] - 1.6, 1.1, CRACK[1] - 1.4], [CRACK[0] - 1.3, 0.9, CRACK[1] - 1.1], [CRACK[0] - 0.2, 0.2, CRACK[1] + 0.6], null, 46, a, b); stampAt(c, tM + 0.5, 'O CHÃO PODE DESABAR', { top: 110, size: 80, color: '#ff8a8a' }); c.sfx('heartbeat', tM, 0.5); }],
  ]);
  vig(c, '20,0,0', 0.7);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tA = at(c, 'E embaixo da água'), tV = at(c, 'um dos maiores'); hide(c, ['gael']); c.sfx('water', 0, 0.4);
  if (t < tA - 0.1) { GE(c, { tod: 'dim', hot: 1, boil: 1, spout: 0.9, crack: { x: CRACK[0], z: CRACK[1], k: 1 } }); prone(c, 'gael', GL[0], GL[1], face([CRACK[0], 0, CRACK[1]], JUMP), 'scared'); pan(c, [CRACK[0] + 1.8, 1.0, CRACK[1] - 1.2], [CRACK[0] + 1.5, 0.8, CRACK[1] - 1.0], [CRACK[0] - 0.2, 0.15, CRACK[1] + 0.5], null, 46); cardAt(c, 0.6, '♨️ ÁGUA FERVENDO A POUCOS CENTÍMETROS', { b: '#ff8a5a', y: 90, size: 46 }); }
  else { GE(c, { tod: 'dim', erupt: 0.7 }); prone(c, 'gael', 60, 60, 0); pan(c, [60, 70, 90], [80, 110, 130], [0, 0, -20], [0, 0, -30], 50, tA - 0.1, c.dur); if (t > tV) { tint(c, `rgba(255,60,0,${0.25 * prog(t, tV, tV + 1.5)})`); stampAt(c, tV + 0.2, '🌋 UM SUPERVULCÃO', { top: 120, size: 100, color: '#ffb08a' }); } }
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar seis anos'); hide(c, []); c.sfx('whoosh', tV, 0.7);
  if (t < tV - 0.4) { GE(c, { tod: 'dim', erupt: 0.5 }); pan(c, [40, 18, 50], [50, 30, 70], [0, 0, -20], [0, 0, -30]); }
  else { GE(c, { tod: 'day', erupt: 0, snowfall: 0.3 }); pan(c, [90, 50, 120], [70, 36, 100], [0, 0, -20], null, 46, tV - 0.4, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 6 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tI = at(c, 'Inverno Sem Fim'), tR = at(c, 'Rios congelados'); hide(c, ['patricia']); c.sfx('wind', 0, 0.6);
  if (t < tI - 0.1) { c.env('void', {}); c.camSet([0, 0, 10], [0, 0, 0], 50); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(circle at 50% 45%, #ffe9a0 0, #ffb040 ${lerp(120, 40, prog(t, 0.5, tI))}px, rgba(120,90,60,${0.3 + 0.6 * prog(t, 0.5, tI)}) ${lerp(170, 90, prog(t, 0.5, tI))}px, #0a0a14 ${lerp(260, 200, prog(t, 0.5, tI))}px)"></div>`);
    for (let i = 0; i < 40; i++) { const x = ((i * 137 + t * 60 * (0.5 + (i % 5) * 0.2)) % 2200) - 140, y = 200 + (i * 71) % 700; c.ui(`<div class="abs" style="left:${x}px;top:${y}px;width:${30 + (i % 4) * 30}px;height:${30 + (i % 4) * 30}px;border-radius:50%;background:rgba(160,140,120,.35);filter:blur(8px)"></div>`); }
    cardAt(c, 0.6, '🌫️ NUVEM DE POEIRA NO ESPAÇO', { b: '#c8a878', y: 820 }); bigAt(c, 2.2, '☀️ −50% DE LUZ', { y: 160, size: 110 }); }
  else { c.env('taiga', { tod: 'frost', snowfall: 0.9, wind: 0.6, ice: 1, green: 0, smoke: 0 }); c.track('patricia', [{ t: 0, p: [0, -2.45, 30], ry: PI, a: 'idle', e2: 'worried' }]);
    pan(c, [6, 0.2, 44], [4, 0.5, 40], [0, -1, 10], null, 46, tI - 0.1, c.dur); title(c, '❄️ O INVERNO SEM FIM', tI, { bg: '#2a5aa8' }); if (t > tR) cardAt(c, tR, '🧊 RIOS · 🌾 PLANTAÇÕES · 🌍 TUDO BRANCO', { b: '#9ad0ff', y: 860, size: 44 }); }
  fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tU = at(c, 'um lugar onde'); hide(c, ['patricia', 'severino', 'monica', 'gael']); c.sfx('wind', 0, 0.4); c.sfx('footsteps', 0.3, 0.4);
  GE(c, { tod: 'dim', snowfall: 0.5, snowAt: [0, 50], lamp: 0, erupt: 0.5 + 0.5 * prog(t, tU, tU + 2) });
  const z0 = 70, z1 = 58; [['patricia', -1.2], ['severino', 0.4], ['monica', 1.8], ['gael', -0.2]].forEach(([n, x], i) => c.track(n, W([x, 0, z0 + i * 1.6], [x, 0, z1 + i * 1.6], 0, c.dur, 'walk', 'tired')));
  for (let i = 0; i < 18; i++) c.mini(i, { p: [-3 + (i % 6) * 1.2, 0, 66 + Math.floor(i / 6) * 1.8 - t * 1.2], ry: PI, a: 'walk', e: 'tired', s: i % 4 === 0 ? 0.62 : 0.95 });
  pan(c, [3, 2.2, z0 + 9], [2.4, 2.0, z1 + 9], [0, 3, -20], null, 46); if (t > tU) title(c, '♨️ O CALOR VEM DE BAIXO DA TERRA', tU, { bg: '#d6702a', size: 66 });
};
SHOTS.b06 = (c) => {
  const t = c.t; const tC = at(c, 'uns setenta'), tU = at(c, 'A última'); hide(c, []); c.sfx('wind', 0, 0.3);
  GE(c, { tod: 'day', erupt: 0.8, lamp: 0 }); villagers(c, 0);
  if (t < tC - 0.1) { pan(c, [150, 110, 160], [120, 90, 130], [0, 0, -20], null, 46); title(c, '📍 YELLOWSTONE · EUA', 0.4, { bg: '#2a6ad6' }); }
  else { pan(c, [-160, 140, 60], [-130, 120, 40], [0, 0, -20], null, 50, tC - 0.1, c.dur); bigAt(c, tC + 0.2, '≈ 70 × 50 KM', { y: 200, size: 120 }); cardAt(c, 0.0, '🌋 CALDEIRA VULCÂNICA', { b: '#ff8a5a', y: 860 }); if (t > tU) bigAt(c, tU + 0.3, '⏳ ~631 MIL ANOS', { y: 380, size: 90, color: '#ffb08a', glow: 'rgba(255,120,60,.6)' }); }
};
SHOTS.b07 = (c) => {
  const t = c.t; const tM = at(c, 'mais de dez mil'), tQ = at(c, 'quase metade'); hide(c, []); c.sfx('water', 0, 0.5);
  if (t < tM - 0.1) { GE(c, { tod: 'day', erupt: 0.4 + 0.6 * prog(t, 0, 3) }); pan(c, [REL[0] + 22, 3, REL[1] + 18], [REL[0] + 18, 4, REL[1] + 16], [REL[0], 12, REL[1]], [REL[0], 18, REL[1]], 50); cardAt(c, 0.5, '🔥 → 💧 → ♨️', { b: '#ffb08a', y: 860, size: 60 }); }
  else { GE(c, { tod: 'day', erupt: 1 }); pan(c, [40, 16, 10], [36, 14, 4], [0, 2, -32], null, 48, tM - 0.1, c.dur); bigAt(c, tM + 0.2, '+10.000 FONTES TERMAIS', { y: 160, size: 100 }); if (t > tQ) cardAt(c, tQ, '⛲ +500 GÊISERES = QUASE METADE DO MUNDO', { b: '#7ad8ff', y: 860, size: 46 }); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tC = at(c, 'Essas cores'), tB = at(c, 'são bilhões'); hide(c, ['patricia']); c.sfx('twinkle', tC, 0.4);
  GE(c, { tod: 'day' }); const P = Wk(13, -27.0);
  if (t < tC - 0.1) { S(c, 'patricia', P, PI + 0.5, 'point', 'happy'); c.frame('patricia', { yaw: 0.5, d: 3.4, h: 1.4, f: 46, to: { d: 3.0 } }); title(c, '🔬 PATRÍCIA · MICROBIOLOGISTA', 0.4, { bg: '#2a8ad6', size: 64 }); }
  else { S(c, 'patricia', P, PI + 0.5, 'point', 'happy'); pan(c, [PRI[0] - 2, 22, PRI[1] + 14], [PRI[0] - 1, 20, PRI[1] + 12], [PRI[0], 0, PRI[1]], null, 46, tC - 0.1, c.dur);
    cardAt(c, tC + 0.2, '<span style="color:#4ab8ff">AZUL</span> · <span style="color:#8ad860">VERDE</span> · <span style="color:#ffd21f">AMARELO</span> · <span style="color:#ff8a2a">LARANJA</span>', { b: '#ffffff', y: 80, size: 52 }); if (t > tB) stampAt(c, tB, '🦠 BILHÕES DE MICRÓBIOS', { top: 820, size: 80 }); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tP = at(c, 'exame de PCR'); hide(c, ['patricia']); c.sfx('pop', tP, 0.5);
  GE(c, { tod: 'day' }); const P = Wk(12.2, -26.4); S(c, 'patricia', P, PI + 0.3, t < tP ? 'think' : 'shout', 'happy', { hold: 'bottle' });
  c.frame('patricia', { yaw: -0.4, d: 2.8, h: 1.4, f: 46, to: { d: 2.4 } }); cardAt(c, 0.4, '🔬 ANOS 1960: UM MICRÓBIO DAQUI', { b: '#7ad88a', y: 90 }); if (t > tP) bigAt(c, tP, '🧪 PCR', { y: 300, size: 150, color: '#7ad8ff', glow: 'rgba(120,200,255,.6)', x: 1350 });
};
SHOTS.b10 = (c) => {
  const t = c.t; const tO = at(c, 'Ele olhou'), tI = at(c, 'isso aqui'); hide(c, ['severino']); c.sfx('water', 0, 0.3);
  GE(c, { tod: 'dim' }); const P = Wk(-7.6, -17.2);
  if (t < tO - 0.1) { S(c, 'severino', P, PI - 0.2, 'idle', 'neutral'); c.frame('severino', { yaw: 0.3, d: 3.0, h: 1.45, f: 46, to: { d: 2.6 } }); title(c, '🔥 SEU SEVERINO · FOGUISTA', 0.4, { bg: '#8a4a2a', size: 66 }); cardAt(c, 1.2, '🏭 40 ANOS NUMA USINA EM PERNAMBUCO', { b: '#ffb08a', y: 860, size: 46 }); }
  else { S(c, 'severino', P, PI - 0.2, t < tI ? 'lookaround' : 'cheer', 'happy'); pan(c, [P[0] + 3.5, 1.4, P[2] + 3.0], [P[0] + 3.0, 1.5, P[2] + 2.6], [P[0] - 1, 2.2, P[2] - 6], null, 46, tO - 0.1, c.dur); if (t > tI) stampAt(c, tI, '“UMA CALDEIRA DO TAMANHO DO MUNDO”', { top: 110, size: 66, color: '#ffd21f' }); c.sfx('laugh', tI, 0.5); }
};
SHOTS.b11 = (c) => {
  const t = c.t; const tG = at(c, 'E o Gael'), tN = at(c, 'O nome dele'); hide(c, ['monica', 'gael']); c.sfx('page', 0.3, 0.3);
  const H0 = GEI_HOUSES[0]; const front = [H0[0] + Math.sin(H0[2]) * 4.2, 0, H0[1] + Math.cos(H0[2]) * 4.2];
  if (t < tG - 0.1) { GE(c, { tod: 'dim' }); S(c, 'monica', [2, 0, 18], 0.6, 'idle', 'happy', { hold: 'bandage' }); c.frame('monica', { yaw: 0.2, d: 3.0, h: 1.45, f: 46, to: { d: 2.6 } }); title(c, '🩺 DOUTORA MÔNICA', 0.4, { bg: '#d62828' }); return; }
  const rv = { x: front[0] + 0.9, y: 0, z: front[2] + 0.4, ry: -1.6, fly: t > tN - 0.3 && t < tN + 0.6 ? 1 : 0, item: t > tN + 0.6 };
  if (t > tN - 0.3) { const k = prog(t, tN - 0.3, tN + 0.6); rv.x = lerp(front[0] + 0.9, front[0] - 0.4, k); rv.y = Math.sin(k * PI) * 0.8; rv.z = lerp(front[2] + 0.4, front[2] + 0.5, k); }
  GE(c, { tod: 'dim', raven: rv }); S(c, 'gael', front, H0[2] + 0.5, t < tN ? 'point' : 'shrug', t < tN ? 'happy' : 'surprised', { hold: t < tN ? 'key' : undefined });
  pan(c, [front[0] + 3.4, 1.3, front[2] + 2.2], [front[0] + 3.0, 1.2, front[2] + 1.9], [front[0] + 0.2, 0.7, front[2]], null, 46, tG - 0.1, c.dur); cardAt(c, tG + 0.2, 'GAEL, 10 ANOS', { b: '#ffd21f', y: 90 }); if (t > tN) title(c, '🐦‍⬛ CARVÃO', tN, { bg: '#222', top: 860 }); c.sfx('swoosh', tN - 0.3, 0.5);
};
SHOTS.b12 = (c) => {
  const t = c.t; const tO = at(c, 'igual ao famoso'), tR = at(c, 'Era o relógio'); hide(c, ['patricia', 'gael']); c.sfx('water', tR - 1.5, 0.6);
  if (t < tO - 0.1) { GE(c, { tod: 'dim', lamp: 0.5 }); villagers(c, 16, 'idle'); pan(c, [26, 9, 46], [20, 8, 42], [0, 1, 20], null, 46); title(c, '🏘️ VILA VAPOR', 0.4, { bg: '#2a6ad6' }); return; }
  const er = prog(t, tR - 1.6, tR + 0.3); GE(c, { tod: 'dim', erupt: er }); S(c, 'patricia', Wk(-13.2, -31), PI, 'pointup', 'happy'); S(c, 'gael', Wk(-12.3, -30.6), PI + 0.3, 'cheer', 'happy');
  pan(c, [-4, 2.2, -24], [-5, 2.6, -25], [REL[0], 5 + er * 12, REL[1]], [REL[0], 8 + er * 14, REL[1]], 50, tO - 0.1, c.dur); cardAt(c, tO + 0.2, 'OLD FAITHFUL: A CADA 60–110 MIN', { b: '#7ad8ff', y: 860, size: 46 }); if (t > tR) title(c, '⏰ O RELÓGIO DA VILA', tR, { bg: '#d6702a' });
};

// ================= VANTAGENS =================
SHOTS.b13 = (c) => {
  const t = c.t; const tC = at(c, 'O chão perto'), tH = at(c, 'e a horta'); hide(c, ['severino', 'patricia']); c.sfx('water', 0, 0.3);
  if (t < tC - 0.1) { GE(c, { tod: 'dim', snowfall: 0.2, snowAt: [0, 14] }); S(c, 'severino', [2.2, 0, 11.5], 0.4, 'tinker', 'happy', { hold: 'wrench' }); pan(c, [6.5, 1.4, 15], [6, 1.5, 14], [1.4, 0.6, 9], null, 46); title(c, '♨️ CALOR DE GRAÇA', 0.4, { bg: '#d6702a' }); cardAt(c, 0.8, '🚿 ÁGUA QUENTE NAS CASAS', { b: '#ffb08a', y: 860 }); return; }
  GE(c, { tod: 'dim', garden: prog(t, tC, tH + 1) * 0.6 + 0.4 }); const P = [GEI_GARDEN[0] + 3.8, 0, GEI_GARDEN[1] + 3.6]; S(c, 'patricia', P, -2.4, t < tH ? 'crouch' : 'cheer', 'happy');
  pan(c, [GEI_GARDEN[0] + 9, 3.2, GEI_GARDEN[1] + 9], [GEI_GARDEN[0] + 8, 2.8, GEI_GARDEN[1] + 8], [GEI_GARDEN[0], 0.5, GEI_GARDEN[1]], null, 46, tC - 0.1, c.dur); if (t > tH) stampAt(c, tH, '🥬 HORTA NO MEIO DO INVERNO', { top: 110, size: 76, color: '#9aff9a' });
};
SHOTS.b14 = (c) => {
  const t = c.t; const tA = at(c, 'ainda no anzol'), tV = at(c, 'A vila fez'); hide(c, ['severino', 'gael']);
  const P = Wk(-8.0, -17.8);
  if (t < tA - 0.1) { c.env('void', {}); c.camSet([0, 0, 10], [0, 0, 0], 50); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:#e9dcc0"></div>`); title(c, '📜 SÉCULO 19', 0.3, { bg: '#8a6a3a' }); cardAt(c, 1.0, '🎣 PESCAVAM NO LAGO DE YELLOWSTONE…', { b: '#8a6a3a', y: 480, size: 56 }); return; }
  GE(c, { tod: 'dim', boil: 0.3 }); S(c, 'severino', P, PI + 0.3, 'hold', 'happy', { hold: 'rod' }); S(c, 'gael', Wk(-9.4, -18.2), PI - 0.2, 'idle', 'surprised');
  if (t < tV - 0.1) { pan(c, [PAN[0] + 3.2, 2.4, PAN[1] + 2.6], [PAN[0] + 2.8, 2.2, PAN[1] + 2.4], [PAN[0], 0.2, PAN[1]], null, 46, tA - 0.1, tV); stampAt(c, tA, '🐟 COZIDO NO ANZOL', { top: 110, size: 80 }); }
  else { pan(c, [P[0] + 2.8, 1.6, P[2] + 3.2], [P[0] + 2.4, 1.5, P[2] + 2.8], [P[0] - 0.5, 0.8, P[2] - 3], null, 46, tV - 0.1, c.dur); title(c, '🍲 A PANELA', tV + 0.6, { bg: '#2a8ad6' }); }
};
SHOTS.b15 = (c) => {
  const t = c.t; const tH = at(c, 'Hoje são'), tI = at(c, 'E no inverno'); hide(c, []); c.sfx('bellow', 1.0, 0.4); c.sfx('wind', 0, 0.3);
  if (t < tH - 0.1) { GE(c, { tod: 'dim', bison: { x: 32, z: -6, r: 4, n: 0.06, eat: 0.6 } }); pan(c, [40, 2.2, 4], [39, 2.0, 2], [32, 1.2, -6], null, 46); bigAt(c, 0.6, '1902: SÓ 23 BISÕES', { y: 160, size: 100, color: '#ff8a8a', glow: 'rgba(255,100,100,.6)' }); return; }
  GE(c, { tod: 'dim', bison: { x: 32, z: -14, r: t < tI - 0.1 ? 16 : 12, n: 1, eat: 0.7 }, snowfall: 0.2, snowAt: [32, -10] });
  if (t < tI - 0.1) { pan(c, [60, 14, 14], [56, 12, 10], [30, 1, -14], null, 46, tH - 0.1, tI); bigAt(c, tH + 0.2, 'HOJE: +5.000', { y: 160, size: 120, color: '#7ad88a', glow: 'rgba(120,220,140,.6)' }); }
  else { pan(c, [14, 2.6, 4], [15, 2.5, 3], [30, 1.2, -14], null, 46, tI - 0.1, c.dur); cardAt(c, tI + 0.3, '🌿 A NEVE DERRETE · AINDA TEM CAPIM', { b: '#7ad88a', y: 90 }); }
};

// ================= O PREÇO =================
SHOTS.b16 = (c) => {
  const t = c.t; const tS = at(c, 'só uma casquinha'), tD = at(c, 'Desde o século'); hide(c, []); c.sfx('dramatic', 0.2, 0.5);
  if (t < tS - 0.1) { GE(c, { tod: 'dim', hot: 0.4 }); pan(c, [-1, 1.3, -14.5], [-1.5, 1.1, -15.5], [-5, 0.1, -21], null, 46); title(c, '⚠️ MAS TEM UM PORÉM', 0.3, { bg: '#d62828' }); return; }
  GE(c, { tod: 'dim', crack: { x: -1.5, z: -25, k: prog(t, tS, tS + 2) }, hot: 0.6 }); pan(c, [-1.5, 2.2, -22.6], [-1.5, 1.6, -23.6], [-1.5, 0, -25], null, 46, tS - 0.1, c.dur);
  stampAt(c, tS + 0.2, '♨️ CASQUINHA FINA', { top: 110, size: 84, color: '#ff8a8a' }); if (t > tD) cardAt(c, tD, '☠️ ~20 MORTES DESDE O SÉCULO 19', { b: '#ff5a5a', y: 860, size: 50 });
};
SHOTS.b17 = (c) => {
  const t = c.t; const tR = at(c, 'E a regra'); hide(c, ['patricia', 'severino', 'monica', 'gael']); c.sfx('footsteps', 0.2, 0.5);
  GE(c, { tod: 'dim' }); const z0 = -2 + -1.2 * t;
  [['gael', 0], ['patricia', 1.4], ['severino', 2.8], ['monica', 4.2]].forEach(([n, d]) => S(c, n, Wk(0, z0 + d), PI, 'walk', 'happy'));
  if (t < tR - 0.1) pan(c, [7, 3, z0 - 6], [7, 3, z0 - 6], [0, 0.6, z0 + 2], null, 46);
  else { pan(c, [GEI_SIGN[0] + 0.4, 2.0, GEI_SIGN[2] + 5.5], [GEI_SIGN[0] + 0.3, 2.0, GEI_SIGN[2] + 4.6], [GEI_SIGN[0], 2.0, GEI_SIGN[2]], null, 46, tR - 0.1, c.dur); }
};
SHOTS.b18 = (c) => {
  const t = c.t; const tE = at(c, 'Em dois mil'), tJ = at(c, 'jogou pedras'), tN = at(c, 'Por sorte'); hide(c, []);
  if (t < tE - 0.1) { GE(c, { tod: 'dim', hot: 0.3 }); pan(c, [10, 8, -4], [8, 7, -6], [-5, 0, -22], null, 46); title(c, '💨 EXPLOSÕES DE VAPOR', 0.3, { bg: '#8a4a2a' }); return; }
  const bl = t > tJ - 0.6 ? (t - tJ + 0.6) * 1.2 : -1; GE(c, { tod: 'day', blast: bl >= 0 ? bl : undefined, steam: 0.6 }); if (bl >= 0 && bl < 0.2) c.sfx('boom', t, 0.8);
  pan(c, [30, 10, 20], [34, 14, 26], [-5, 10 + Math.max(0, bl) * 8, -21], null, 50, tE - 0.1, c.dur); c.shake(bl > 0 && bl < 1.5 ? 0.4 : 0);
  tint(c, 'rgba(255,220,160,.18)'); cardAt(c, tE + 0.2, '📅 23/07/2024 · BISCUIT BASIN', { b: '#ffd21f', y: 80 }); if (t > tJ) bigAt(c, tJ + 0.3, '≈ 180 M', { y: 300, size: 120, x: 1450 }); if (t > tN) stampAt(c, tN, 'NINGUÉM SE MACHUCOU', { top: 860, size: 66, color: '#9aff9a' });
};
SHOTS.b19 = (c) => {
  const t = c.t; const tM = at(c, 'Mas o Seu Severino'), tC = at(c, 'caldeira avisa'); hide(c, ['severino', 'patricia']);
  GE(c, { tod: 'dim' }); const P = Wk(-1.5, -14.8);
  S(c, 'severino', P, face(P, [-0.7, 0, -12.6]) - 0.4, t < tC ? 'talk' : 'point', 'neutral'); S(c, 'patricia', W2(0.38), face(W2(0.38), P), 'idle', t < tM ? 'worried' : 'neutral');
  if (t < tM - 0.1) { pan(c, [-2.6, 1.6, -11.2], [-2.6, 1.6, -11.8], [-2.6, 1.3, -15.0], null, 46); cardAt(c, 0.4, '🔬 AINDA NÃO DÁ PRA PREVER', { b: '#ffb08a', y: 90 }); }
  else { pan(c, [-0.6, 1.6, -12.4], [-0.8, 1.55, -12.8], [-1.5, 1.4, -14.8], null, 46, tM - 0.1, c.dur); if (t > tC) stampAt(c, tC, '“CALDEIRA AVISA.”', { top: 120, size: 90, color: '#ffd21f' }); }
};

// ================= A FONTE QUE ESGUICHA =================
SHOTS.b20 = (c) => {
  const t = c.t; const tA = at(c, 'A água esquentou'), tE = at(c, 'começou a esguichar'); hide(c, ['patricia']); c.sfx('water', 0, 0.4);
  const sp = t > tE ? 0.25 + 0.05 * Math.sin(t * 3) : 0; GE(c, { tod: 'dim', boil: prog(t, tA, tA + 2) * 0.5, spout: sp, snowfall: 0.2, snowAt: [-5, -20] }); if (t > tE) c.sfx('water', tE, 0.6);
  if (t < tA - 0.1) { pan(c, [-1.5, 2.6, -15], [-2, 2.4, -16], [PAN[0], 0.2, PAN[1]], null, 46); title(c, '❄️ 5º INVERNO', 0.3, { bg: '#2a5aa8' }); }
  else if (t < tE - 0.1) { S(c, 'patricia', Wk(-6.6, -16.4), PI, 'crouch', 'worried', { hold: 'bottle' }); c.frame('patricia', { yaw: 0.5, d: 2.8, h: 0.9, f: 46, t0: tA - 0.1, to: { d: 2.4 } }); cardAt(c, tA + 0.3, '🌡️ MAIS QUENTE', { b: '#ff8a5a', y: 90 }); }
  else { S(c, 'patricia', Wk(-6.6, -16.4), PI - 0.5, 'idle', 'surprised', { hold: 'bottle' }); pan(c, [CHA[0] + 4, 1.6, CHA[1] + 5], [CHA[0] + 3.5, 1.8, CHA[1] + 4.5], [CHA[0], 1.4, CHA[1]], null, 46, tE - 0.1, c.dur); stampAt(c, tE + 0.2, 'ESGUICHANDO SEM PARAR', { top: 110, size: 80, color: '#ff8a8a' }); }
};
SHOTS.b21 = (c) => {
  const t = c.t; const tS = at(c, 'O Seu Severino'), tE = at(c, 'Em mil novecentos'), tX = at(c, 'e explodiu'); hide(c, ['severino']);
  if (t < tS - 0.1) { const d = Math.min(3, Math.floor(t / (tS / 3))); const sp = [0.3, 0.5, 0.7, 0.7][d]; GE(c, { tod: ['dim', 'dusk', 'dim', 'dim'][d], spout: sp, boil: 0.5 }); pan(c, [CHA[0] + 6, 2, CHA[1] + 6], [CHA[0] + 6, 2.4, CHA[1] + 6], [CHA[0], 2 + sp * 4, CHA[1]], null, 46); bigAt(c, 0.2, ['DIA 1', 'DIA 4', 'DIA 9', 'DIA 9'][d], { y: 160, size: 110 }); c.sfx('water', 0, 0.5); return; }
  if (t < tE - 0.1) { GE(c, { tod: 'dim', spout: 0.75, boil: 0.6 }); S(c, 'severino', Wk(-3.0, -15.0), PI + 0.4, 'idle', 'worried'); c.frame('severino', { yaw: 0.4, d: 2.6, h: 1.45, f: 46, t0: tS - 0.1, to: { d: 2.2 } }); c.sfx('heartbeat', tS, 0.4); return; }
  c.env('void', {}); c.camSet([0, 0, 10], [0, 0, 0], 50); const k = prog(t, tE, tX); const bl = t > tX;
  c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(#c8b898,#e9dcc0)"></div><div class="abs" style="left:960px;bottom:${bl ? 120 : 260}px;width:${bl ? 900 : 70}px;height:${bl ? 760 : 60 + k * 540}px;transform:translateX(-50%);background:${bl ? 'radial-gradient(circle at 50% 70%, #8a7a68, #d8d0c4 55%, rgba(220,210,200,0) 70%)' : 'linear-gradient(rgba(255,255,255,.2),#fff)'};border-radius:${bl ? '50%' : '40px 40px 6px 6px'}"></div><div class="abs" style="left:0;right:0;bottom:0;height:260px;background:#9a8a6a"></div>`);
  title(c, '📅 1989 · GÊISER PORKCHOP', tE, { bg: '#8a6a3a' }); if (bl) { stampAt(c, tX, '💥 EXPLODIU', { top: 420, size: 120, color: '#ff8a8a' }); c.shake(0.5 * (1 - prog(t, tX, tX + 1))); } c.sfx('boom', tX, 0.8);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tC = at(c, 'começou a chiar'), tG = at(c, 'todo mundo longe'), tR = at(c, 'E a vila correu'); hide(c, ['severino', 'patricia', 'monica']); c.sfx('water', 0, 0.6); c.sfx('alarm', tG, 0.3);
  GE(c, { tod: 'dawn', spout: 0.95, boil: 1, hot: prog(t, tC - 0.5, tC + 1) });
  if (t < tG - 0.1) { pan(c, [-2, 1.4, -15.5], [-2.6, 1.2, -16.2], [PAN[0], 0.3, PAN[1] + 2], null, 46); if (t > tC) stampAt(c, tC + 0.2, '🫕 CHIANDO = PANELA DE PRESSÃO', { top: 110, size: 70, color: '#ffb08a' }); c.sfx('buzz', tC, 0.3); return; }
  if (t < tR - 0.1) { S(c, 'severino', W2(0.3), 0.6, 'shout', 'scared'); for (let i = 0; i < 6; i++) c.mini(i, { p: W2(0.5 + i * 0.08), ry: 1.2, a: 'idle', e: 'surprised' }); c.frame('severino', { yaw: 0.2, d: 3.0, h: 1.4, f: 46, t0: tG - 0.1, to: { d: 2.5 } }); stampAt(c, tG + 0.2, '“TODO MUNDO LONGE DA PANELA!”', { top: 110, size: 70, color: '#ffd21f' }); return; }
  S(c, 'monica', Wk(0, -6 + (t - tR) * 3), 0, 'run', 'scared'); S(c, 'patricia', Wk(0.3, -8 + (t - tR) * 3), 0, 'run', 'scared');
  for (let i = 0; i < 14; i++) c.mini(i, { p: Wk(i % 2 ? 0.45 : -0.45, -10 - i * 1.1 + (t - tR) * 3.2), ry: 0, a: 'run', e: 'scared', s: i % 4 === 0 ? 0.62 : 0.95 });
  pan(c, [5, 2.6, 3], [5, 2.6, 5], [0, 1, -12], [0, 1, -6], 46, tR - 0.1, c.dur);
};

// ================= FORA DA PASSARELA =================
const RV_SPOT = [-2.3, -19.3];
SHOTS.b23 = (c) => {
  const t = c.t; const tF = at(c, 'Mas faltava'), tC = at(c, 'O Carvão'), tP = at(c, 'pulou pra fora'); hide(c, ['gael', 'monica']); c.sfx('water', 0, 0.6);
  if (t < tC - 0.1) { GE(c, { tod: 'dawn', spout: 0.95, boil: 1, hot: 1 }); S(c, 'monica', [0.4, 0, 18], PI, 'lookaround', 'scared'); villagers(c, 14, 'idle', 'worried'); c.frame('monica', { yaw: 0.2, d: 3.0, h: 1.45, f: 46, to: { d: 2.6 } }); bigAt(c, tF + 0.3, 'FALTAVA UM', { y: 160, size: 110, color: '#ff8a8a', glow: 'rgba(255,100,100,.6)' }); return; }
  if (t < tP - 0.1) { const k = prog(t, tC, tC + 1.6); const rv = { x: lerp(JUMP[0] + 0.4, RV_SPOT[0], k), y: Math.sin(k * PI) * 1.4 + 0.3 * (1 - k), z: lerp(JUMP[2] + 0.3, RV_SPOT[1], k), ry: face(JUMP, [RV_SPOT[0], 0, RV_SPOT[1]]), fly: k < 1 ? 1 : 0, item: true };
    GE(c, { tod: 'dawn', spout: 0.95, boil: 1, hot: 1, raven: rv }); S(c, 'gael', JUMP, face(JUMP, [RV_SPOT[0], 0, RV_SPOT[1]]), k < 1 ? 'shout' : 'point', 'angry');
    pan(c, [JUMP[0] - 3.2, 1.4, JUMP[2] + 2.6], [JUMP[0] - 3.0, 1.3, JUMP[2] + 2.2], [-3.5, 0.5, -17.6], null, 46, tC - 0.1, tP); cardAt(c, tC + 0.6, '🐦‍⬛ ROUBOU O APITO!', { b: '#ffd21f', y: 90 }); return; }
  const k = prog(t, tP, tP + 1.6); const p = [lerp(JUMP[0], CRACK[0] + 0.1, k), k < 0.25 ? WY * (1 - k * 4) + Math.sin(k * 4 * PI) * 0.3 : 0, lerp(JUMP[2], CRACK[1] + 0.25, k)];
  GE(c, { tod: 'dawn', spout: 0.95, boil: 1, hot: 1, raven: { x: RV_SPOT[0], y: 0, z: RV_SPOT[1], ry: 0.5, item: true } }); c.track('gael', [{ t: 0, p, ry: face(JUMP, [CRACK[0], 0, CRACK[1]]), a: 'walk', e2: 'angry' }]);
  pan(c, [-0.2, 1.3, -15.2], [-0.4, 1.2, -15.6], [-3.6, 0.6, -17.0], null, 46, tP - 0.1, c.dur); stampAt(c, tP + 0.1, '⚠️ FORA DA PASSARELA', { top: 110, size: 80, color: '#ff8a8a' }); c.sfx('dramatic', tP, 0.5);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tE = at(c, 'o chão estalou'), tL = at(c, 'E lembrou'), tD = at(c, 'deita, pra'); hide(c, ['gael', 'severino']); c.sfx('ice', tE, 0.8); c.sfx('water', 0, 0.6);
  const ck = { x: CRACK[0], z: CRACK[1], k: prog(t, tE, tE + 0.8) }; GE(c, { tod: 'dawn', spout: 0.95, boil: 1, hot: 1, crack: t > tE ? ck : undefined, raven: { x: RV_SPOT[0], y: 0, z: RV_SPOT[1], ry: 0.5, item: true } });
  const ry = face([CRACK[0], 0, CRACK[1]], [RV_SPOT[0], 0, RV_SPOT[1]]);
  if (t < tD - 0.1) { S(c, 'gael', [CRACK[0] + 0.1, 0, CRACK[1] + 0.25], ry, t < tE ? 'walk' : 'idle', t < tE ? 'angry' : 'scared', { gy: -0.8 }); S(c, 'severino', W2(0.42), PI + 0.6, 'shout', 'scared');
    if (t < tL) pan(c, [CRACK[0] - 1.2, 0.5, CRACK[1] + 2.0], [CRACK[0] - 1.0, 0.45, CRACK[1] + 1.7], [CRACK[0], 0.3, CRACK[1]], null, 46); else c.frame('gael', { yaw: 0.2, d: 2.0, h: 0.85, f: 46, t0: tL, to: { d: 1.7 } });
    if (t > tE) stampAt(c, tE + 0.2, '“CREC”', { top: 800, size: 110, color: '#ff8a8a' }); return; }
  prone(c, 'gael', GL[0], GL[1], face([CRACK[0], 0, CRACK[1]], JUMP), 'scared', { gx: 0.4 }); S(c, 'severino', W2(0.42), PI + 0.6, 'idle', 'worried');
  pan(c, [CRACK[0] + 2.4, 2.8, CRACK[1] - 1.0], [CRACK[0] + 2.0, 2.5, CRACK[1] - 0.6], [CRACK[0], 0.1, CRACK[1] + 0.6], null, 46, tD - 0.1, c.dur); stampAt(c, tD, '🛌 DEITA, PRA ESPALHAR O PESO', { top: 110, size: 70, color: '#ffd21f' });
};
SHOTS.b25 = (c) => {
  const t = c.t; const tS = at(c, 'segura aqui'), tP = at(c, 'E puxou'); hide(c, ['gael', 'severino']); c.sfx('water', 0, 0.6);
  GE(c, { tod: 'dawn', spout: 1, boil: 1, hot: 1, crack: { x: CRACK[0], z: CRACK[1], k: 1 }, raven: { x: RV_SPOT[0], y: 0, z: RV_SPOT[1], ry: 0.5, item: true } });
  const sv = W2(0.36), ryS = face(sv, [CRACK[0], 0, CRACK[1]]); c.track('severino', [{ t: 0, p: [sv[0], WY + 0.16, sv[2]], ry: ryS, rx: PI / 2, a: 'lie', e2: 'worried', hold: 'broom', over: { rsx: -2.9, rel: 0.1, lsx: -2.9, lel: 0.1 } }]);
  const k = ease.io(prog(t, tP + 0.3, c.dur - 0.4)); const gp = [lerp(CRACK[0], sv[0] + Math.sin(ryS) * 1.4, k), 0.18 + k * 0.08, lerp(CRACK[1] + 0.2, sv[2] + Math.cos(ryS) * 1.4, k)];
  c.track('gael', [{ t: 0, p: gp, ry: face([CRACK[0], 0, CRACK[1]], sv), rx: PI / 2, a: 'lie', e2: t < tP ? 'scared' : 'worried', over: { rsx: -2.9, rel: 0.1, lsx: -2.9, lel: 0.1 } }]);
  if (t < tS - 0.1) pan(c, [sv[0] - 2.2, 1.4, sv[2] + 1.6], [sv[0] - 2.0, 1.2, sv[2] + 1.4], [sv[0] + 0.6, 0.3, sv[2] - 1.2], null, 46);
  else if (t < tP - 0.1) { pan(c, [sv[0] + 2.4, 1.0, sv[2] - 0.5], [sv[0] + 2.1, 0.9, sv[2] - 0.6], [sv[0] + 0.3, 0.3, sv[2] - 1.2], null, 46, tS - 0.1, tP); stampAt(c, tS, '“SEGURA AQUI.”', { top: 110, size: 90, color: '#9aff9a' }); }
  else pan(c, [-1.0, 4.6, -19.5], [-1.2, 4.2, -19.0], [-3.8, 0.2, -16.6], null, 46, tP - 0.1, c.dur);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tX = at(c, 'a Panela explodiu'), tA = at(c, 'Água fervendo'), tO = at(c, 'O pedaço'); hide(c, ['gael', 'severino']);
  if (t < tX - 0.1) { GE(c, { tod: 'dawn', spout: 1, boil: 1, hot: 1 }); c.track('severino', W(Wk(-2.6, -14.9), Wk(0, 2), 0, tX + 1, 'run', 'scared')); c.track('gael', W(Wk(-1.8, -14.6), Wk(0.6, 4), 0, tX + 1, 'run', 'scared'));
    pan(c, [4, 2.6, -2], [4, 2.6, -1], [-1, 0.8, -12], null, 46); c.sfx('footsteps', 0.1, 0.7); return; }
  const bl = (t - tX + 0.1) * 0.85; c.sfx('boom', tX, 1.0); c.sfx('crash', tX + 0.3, 0.6); c.sfx('water', tX, 0.6);
  if (t < tO - 0.1) { GE(c, { tod: 'dawn', blast: bl, hot: 1 }); c.track('severino', [{ t: 0, p: Wk(0.2, -2 + (t - tX) * 2.5), ry: 0, a: 'run', e2: 'scared' }]); c.track('gael', [{ t: 0, p: Wk(-0.3, -1 + (t - tX) * 2.5), ry: 0, a: 'run', e2: 'scared' }]);
    pan(c, [8, 3.5, 8], [9, 5, 11], [-4, 8 + bl * 4, -20], null, 52, tX - 0.1, tO); c.shake(0.7 * (1 - prog(t, tX, tX + 2.5))); flash(c, tX); if (t > tA) stampAt(c, tA, '💥 ÁGUA · LAMA · PEDRA', { top: 860, size: 76, color: '#ffb08a' }); return; }
  GE(c, { tod: 'dawn', blast: bl, crater: true, broken: true }); hide(c, []); pan(c, [-1, 8, -9], [-0.5, 7, -10], [-4.6, 0, -18], null, 46, tO - 0.1, c.dur); cardAt(c, tO + 0.3, '🕳️ ONDE O GAEL ESTAVA', { b: '#ff8a5a', y: 860 });
};
SHOTS.b27 = (c) => {
  const t = c.t; const tN = at(c, 'Ninguém se machucou'), tE = at(c, 'E em cima'); hide(c, ['monica', 'gael', 'severino', 'patricia']); c.sfx('wind', 0, 0.3);
  if (t < tE - 0.1) { GE(c, { tod: 'day', crater: true, broken: true, steam: 0.8 }); villagers(c, 18, t < tN ? 'idle' : 'cheer', t < tN ? 'worried' : 'happy'); S(c, 'monica', [0, 0, 15.5], 0, 'point', t < tN ? 'worried' : 'happy'); S(c, 'gael', [-1.4, 0, 18.4], PI + 0.3, t < tN ? 'idle' : 'cheer', 'happy'); S(c, 'severino', [1.2, 0, 18.6], PI - 0.3, t < tN ? 'idle' : 'cheer', 'happy'); S(c, 'patricia', [2.6, 0, 18.0], PI - 0.6, t < tN ? 'idle' : 'clap', 'happy');
    pan(c, [0.5, 3.2, 8.5], [0.5, 3.0, 9.5], [0, 1.0, 19], null, 46); cardAt(c, 0.3, '🩺 CONTANDO TODO MUNDO…', { b: '#ffffff', y: 90 }); if (t > tN) stampAt(c, tN, '✅ NINGUÉM SE MACHUCOU', { top: 860, size: 80, color: '#9aff9a' }); return; }
  const tr = [-15.5, 21.5]; GE(c, { tod: 'day', crater: true, broken: true, raven: { x: tr[0], y: 9.0, z: tr[1], ry: 0.4, item: true } });
  pan(c, [tr[0] + 2.5, 9.2, tr[1] + 3.5], [tr[0] + 2.2, 9.1, tr[1] + 3.0], [tr[0], 9.4, tr[1]], null, 46, tE - 0.1, c.dur); title(c, '🐦‍⬛ COM O APITO NO BICO', tE + 0.6, { bg: '#222' }); c.sfx('laugh', tE + 0.8, 0.4);
};

// ================= FINAL =================
SHOTS.b28 = (c) => {
  const t = c.t; const tP = at(c, 'e a Patrícia'), tG = at(c, 'E a placa'), tT = at(c, 'a terra avisa'); hide(c, ['patricia', 'severino', 'gael']);
  if (t < tP - 0.1) { GE(c, { tod: 'day', crater: true, broken: true, kitchen2: true, snow: 0.6 }); S(c, 'severino', [GEI_KITCHEN2[0] - 2.4, 0, GEI_KITCHEN2[1] + 2.4], -PI / 2 - 0.3, 'wave', 'happy'); pan(c, [GEI_KITCHEN2[0] - 9, 2.4, GEI_KITCHEN2[1] + 5], [GEI_KITCHEN2[0] - 8, 2.2, GEI_KITCHEN2[1] + 4], [GEI_KITCHEN2[0], 1.4, GEI_KITCHEN2[1]], null, 46); return; }
  if (t < tG - 0.1) { GE(c, { tod: 'day', crater: true, broken: true, snow: 0.6 }); S(c, 'patricia', Wk(12.2, -26.4), PI + 0.3, 'write', 'happy', { hold: 'paper' }); c.frame('patricia', { yaw: -0.4, d: 2.8, h: 1.4, f: 46, t0: tP - 0.1, to: { d: 2.4 } }); cardAt(c, tP + 0.3, '🌡️ TERMÔMETRO DA TERRA', { b: '#ff8a5a', y: 90 }); return; }
  GE(c, { tod: 'day', crater: true, broken: true, sign2: t > tT - 0.3, snow: 0.6 }); S(c, 'gael', [GEI_SIGN[0] - 2.6, 0, GEI_SIGN[2] + 0.8], 0.6, 'point', 'happy');
  pan(c, [GEI_SIGN[0] + 0.6, 2.0, GEI_SIGN[2] + 5.4], [GEI_SIGN[0] + 0.5, 2.0, GEI_SIGN[2] + 4.6], [GEI_SIGN[0], 1.9, GEI_SIGN[2]], null, 46, tG - 0.1, c.dur);
};
SHOTS.b29 = (c) => {
  const t = c.t; const tS = at(c, 'Sobreviveu porque'), tA = at(c, 'aprendeu a ouvir'); hide(c, ['patricia', 'gael', 'severino', 'monica']);
  GE(c, { tod: 'dusk', crater: true, broken: true, kitchen2: true, lamp: 1, erupt: prog(t, 0.5, 3), raven: { x: -0.2, y: 0, z: 13.6, ry: 2.6 } });
  S(c, 'patricia', [-1.8, 0, 12.4], PI + 0.1, 'idle', 'happy'); S(c, 'gael', [-0.6, 0, 12.8], PI, 'idle', 'happy'); S(c, 'severino', [0.6, 0, 12.6], PI - 0.1, 'idle', 'happy'); S(c, 'monica', [1.8, 0, 12.3], PI - 0.2, 'idle', 'happy');
  if (t < tS) pan(c, [3, 1.6, 19], [2.5, 1.7, 18], [-6, 4, -30], null, 46);
  else { pan(c, [-1.2, 1.5, 7.6], [-1.0, 1.45, 8.2], [0, 1.1, 12.6], null, 46, tS, c.dur); if (t > tA) title(c, '👂 OUVIR A TERRA', tA, { bg: '#d6702a', top: 80 }); }
};
SHOTS.b30 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['patricia', 'gael', 'severino', 'monica']);
  GE(c, { tod: 'day', kitchen2: true, crater: true, broken: true, sign2: true, erupt: 0.8, raven: { x: GEI_SIGN[0] + 1.2, y: 2.62, z: GEI_SIGN[2], ry: 0.2 } });
  S(c, 'patricia', [GEI_SIGN[0] - 2.4, 0, GEI_SIGN[2] + 2.4], 0.1, 'wave'); S(c, 'gael', [GEI_SIGN[0] - 1.0, 0, GEI_SIGN[2] + 2.8], 0, 'wave'); S(c, 'severino', [GEI_SIGN[0] + 0.8, 0, GEI_SIGN[2] + 2.7], -0.1, 'idle'); S(c, 'monica', [GEI_SIGN[0] + 2.2, 0, GEI_SIGN[2] + 2.4], -0.2, 'wave');
  c.cam([{ t: 0, p: [GEI_SIGN[0], 2.0, GEI_SIGN[2] + 11], l: [GEI_SIGN[0], 1.4, GEI_SIGN[2] + 1.5], f: 46 }, { t: c.dur, p: [GEI_SIGN[0], 1.9, GEI_SIGN[2] + 10], l: [GEI_SIGN[0], 1.4, GEI_SIGN[2] + 1.5], f: 46 }]);
  if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
