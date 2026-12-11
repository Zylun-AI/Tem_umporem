// LONGO: "E se a humanidade tivesse que recomeçar na Chapada Diamantina?" — palito, 1920x1080.
// Cenário novo: 'chapada' (engine/envs23.js): vale com rio cor de chá ao longo de x (leito z 15..29), prainha z 4..15 com casas da beira (CHA_LOW, z=8),
// vila no terraço y≈0 (rua z≈−2), Alto z<−30 (y≈6), Morro do Vigia CHA_VIG (−62,·,−6) com sino e rojão, Pedra do Bino CHA_ROCK (4,·,21, topo y −0,7),
// cachoeira em x≈−161, gruta (Poço Encantado) em CHA_CAVE (400,·,0). Também: street (Grande Ventania).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { CHA_H, CHA_LVL, CHA_LOW, CHA_VIG, CHA_ROCK, CHA_CAVE, CHA_CHURCH } from '/engine/envs23.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  vitoria: { style: 'palito', ...P0, shirt: 0x2a9d4f, trim: 0xffd21f, shorts: 0x5a4a3a, hair: 'lia', scale: 0.96 },
  durval: { style: 'palito', ...P0, shirt: 0x9a6a3a, trim: 0xf0e0c0, shorts: 0x3a3a48, hair: 'old' },
  sonia: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0x2a9d8f, shorts: 0x2a3a5a, scale: 0.96 },
  bino: { style: 'palito', ...P0, shirt: 0xff8a2a, trim: 0x2a6ad6, shorts: 0x2a6ad6, scale: 0.62 },
  binov: { style: 'palito', ...P0, shirt: 0xff8a2a, trim: 0x2a6ad6, shorts: 0x2a6ad6, scale: 0.88 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = CHA_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const CE = (c, p) => c.env('chapada', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 200px 80px rgba(60,35,10,.5)"></div>` + (label ? `<div class="abs" style="left:60px;top:950px;font-size:60px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
// figurantes
const street = (c, n, o = {}) => { const R = seeded(o.seed || 3); for (let i = 0; i < n; i++) { const x0 = -34 + R() * 66, z = -3.2 + R() * 2.4; const walk = i % 3 === 0; const ph = c.t * 0.3 + i; const x = walk ? x0 + Math.sin(ph) * 2 : x0; if (o.avoid && Math.hypot(x - o.avoid[0], z - o.avoid[1]) < o.avoid[2]) continue;
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: walk ? (Math.cos(ph) > 0 ? PI / 2 : -PI / 2) : (R() - 0.5) * 3, a: walk ? 'walk' : (o.a || 'idle'), e: o.e || 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const crowdAt = (c, n, cx, cz, r, o = {}) => { const R = seeded(o.seed || 11); for (let i = 0; i < n; i++) { const a = R() * PI * 2, rr = Math.sqrt(R()) * r; const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: o.ry ?? (R() - 0.5) * 3, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? (i % 4 === 0 ? 0.62 : 0.95) }); } };
// crianças brincando na água rasa (z 11..13)
const kids = (c, n, o = {}) => { const R = seeded(o.seed || 21); for (let i = 0; i < n; i++) { const x = -14 + R() * 26, z = 11 + R() * 2.2; const a = o.a ? o.a(i) : (i % 3 === 0 ? 'cheer' : i % 3 === 1 ? 'dance' : 'wave');
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: (R() - 0.5) * 3, a, e: o.e || 'happy', s: 0.6 }); } };
// gente subindo pro Alto (rua → z −36)
const climbers = (c, n, o = {}) => { for (let i = 0; i < n; i++) { const u = ((i / n) + c.t * (o.v ?? 0.05)) % 1; const x = -20 + (i % 7) * 6 + Math.sin(i) * 2, z = lerp(6, -34, u);
  c.mini((o.i0 || 0) + i, { p: G(x, z), ry: PI, a: 'run', e: 'worried', s: i % 4 === 0 ? 0.62 : 0.95 }); } };
const VG = G(CHA_VIG[0] + 1.5, CHA_VIG[1] + 3.2);   // onde a Vitória fica no morro
const ROCK = [CHA_ROCK[0], -0.68, CHA_ROCK[1]];
const ROPEB = [4, 11.8];                            // Seu Durval na água com a corda

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tC = at(c, 'as crianças'), tG = at(c, 'uma gota'); c.sfx('water', 0, 0.3);
  hide(c, ['bino']); CE(c, { tod: 'day', smoke: 1 });
  c.track('bino', [{ t: 0, p: ROCK, ry: -0.3, a: 'wave', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { pan(c, [70, 34, -60], [56, 30, -52], [-6, -2, 14], [-10, -2, 14], 46, a, b); c.chip(960, 120, '💎 CHAPADA DIAMANTINA · BAHIA', 'gold', 0.4, 1e9); }],
    [tC - 0.2, (a, b) => { kids(c, 10); street(c, 10, { i0: 20 }); pan(c, [14, 2.6, 4], [12, 2.4, 3], [2, -1.6, 16], [0, -1.6, 17], 44, a, b); }],
    [tG - 0.2, (a, b) => { kids(c, 10); pan(c, [10, 1.2, 16.5], [9.4, 1.1, 16.8], ROCK.map((v, i) => i === 1 ? v + 0.7 : v), null, 42, a, b); stampAt(c, tG + 0.3, '☀️ 0 mm DE CHUVA', { top: 120, size: 84, color: '#ffd21f' }); }],
  ]);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tM = at(c, 'mudou de cor'), tP = at(c, 'poucos minutos'); c.sfx('wind', 0, 0.35);
  hide(c, ['vitoria']); const mud = prog(t, tM - 0.5, tM + 1.2);
  CE(c, { tod: 'day', far: 1, muddy: mud, leaves: 0.7, fall: 0.9 });
  c.track('vitoria', [{ t: 0, p: VG, ry: -PI / 2 - 0.3, a: 'lookaround', e2: 'neutral' }, { t: tM - 0.2, p: VG, ry: -PI / 2 - 0.3, a: 'point', e2: 'scared' }]);
  cuts(c, [
    [0, (a, b) => { c.frame('vitoria', { yaw: 0.5, d: 3.2, h: 1.45, f: 44, t0: a, t1: b, to: { d: 2.7 } }); title(c, '🔭 MORRO DO VIGIA', 0.5, { bg: '#2a6ad6' }); }],
    [tM - 0.3, (a, b) => { pan(c, [VG[0] + 1, VG[1] + 4.5, VG[2] + 7], [VG[0] + 0.5, VG[1] + 4.3, VG[2] + 7.5], [-110, -2, 22], [-100, -2, 22], 40, a, b); stampAt(c, tM, '⚠️ O RIO MUDOU DE COR', { top: 120, size: 84, color: '#ff6a4a' }); }],
    [tP - 0.2, (a, b) => { c.frame('vitoria', { yaw: 0.2, d: 3.0, h: 1.5, up: 0.15, f: 42 }); cardAt(c, tP, '⏱️ POUCOS MINUTOS', { b: '#ff5a5a', y: 110 }); c.sfx('heartbeat', tP, 0.5); }],
  ]);
  vig(c, '40,10,0', 0.5);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tV = at(c, 'voltar seis anos'); c.sfx('whoosh', tV, 0.7);
  hide(c, []); CE(c, { tod: 'day', far: 1, muddy: 0.6, leaves: 0.6 });
  if (t < tV - 0.5) pan(c, [-30, 9, 22], [-24, 8, 22], [-100, -2, 22], [-100, -2, 22], 44);
  else { pan(c, [-24, 8, 22], [-40, 60, -40], [-60, 0, 22], [0, 0, 0], 46, tV - 0.5, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 6 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tN = at(c, 'Nessa história'), tC = at(c, 'as cidades da costa'); c.sfx('wind', 0, 0.7);
  hide(c, ['vitoria']); c.env('street', { tod: 'gray', cars: false }); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:repeating-linear-gradient(105deg,transparent 0 22px,rgba(220,230,255,.22) 22px 24px);background-position:${(t * 900) % 1000}px ${(t * 2400) % 1000}px"></div>`);
  c.track('vitoria', [{ t: 0, p: [11, 0.12, 2], ry: 0.4, a: 'panic', e2: 'scared', hold: 'umbrella' }]);
  for (let i = 0; i < 8; i++) c.mini(i, { p: [10 + (i % 4) * 1.4, 0.12, -2 - i * 1.6], ry: PI, a: 'run', e: 'scared', s: i % 3 ? 0.95 : 0.62 });
  if (t < tN) { pan(c, [4, 8, 16], [2, 7, 12], [8, 3, -4], [9, 3, -6]); title(c, '🌀 A GRANDE VENTANIA', 0.4, { bg: '#4a5a6a' }); }
  else if (t < tC) { c.frame('vitoria', { yaw: 0.3, d: 3.0, h: 1.5, f: 44, t0: tN, to: { d: 2.5 } }); cardAt(c, tN + 0.5, '🌀 FURACÕES O ANO INTEIRO', { b: '#9ab0c8', y: 110 }); c.shake(0.01); }
  else { pan(c, [0, 14, 30], [0, 18, 36], [6, 4, -20]); stampAt(c, tC + 0.2, '🏚️ COSTA INABITÁVEL', { top: 150, size: 90, color: '#ff6a4a' }); c.shake(0.015); }
  tint(c, 'rgba(40,60,90,.18)'); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tG = at(c, 'E um grupo'), tC = at(c, 'Chapada Diamantina'); c.sfx('wind', 0, 0.3); c.sfx('riser', tC, 0.3);
  hide(c, []);
  if (t < tG - 0.1) { c.env('street', { tod: 'gray', cars: false }); for (let i = 0; i < 14; i++) { const z = 10 - ((t * 1.3 + i * 3) % 40); c.mini(i, { p: [-4 + (i % 5) * 2, 0, z], ry: PI, a: 'walk', e: 'tired', s: i % 4 ? 0.95 : 0.62 }); }
    pan(c, [0, 4, 16], [0, 4, 12], [0, 1.5, -10]); cardAt(c, 0.3, '🧭 RUMO AO INTERIOR ⬆️', { b: '#ffd21f', y: 110 }); }
  else { CE(c, { tod: 'day' }); pan(c, [140, 80, -150], [100, 64, -120], [-10, 0, 14], [-30, 0, 14], 46, tG - 0.1, c.dur); if (t > tC) title(c, '⛰️ CHAPADA DIAMANTINA', tC, { bg: '#c0602a' }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tV = at(c, 'trezentas pessoas'), tN = at(c, 'O nome vem'), tM = at(c, 'não murcha'); c.sfx('water', 0, 0.3);
  hide(c, ['vitoria', 'durval']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', smoke: 1 }); pan(c, [60, 40, -80], [44, 34, -70], [-10, 0, 14], [-20, 0, 14], 46, a, b); cardAt(c, 0.3, '🏞️ UM VALE ENTRE PAREDÕES', { b: '#f0a060', y: 110 }); }],
    [tV - 0.3, (a, b) => { CE(c, { tod: 'day', smoke: 1 }); street(c, 14);
      c.track('vitoria', [{ t: 0, p: G(-14, -2.4), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }, { t: c.dur, p: G(-5, -2.4), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'bag' }]);
      c.track('durval', [{ t: 0, p: G(-16, -1.2), ry: PI / 2, a: 'walk', e2: 'happy' }, { t: c.dur, p: G(-7, -1.2), ry: PI / 2, a: 'walk', e2: 'happy' }]);
      pan(c, [2, 2.6, 2.6], [3, 2.5, 2.4], [-10, 1.3, -2], [-4, 1.3, -2], 46, a, b); title(c, '🌼 VILA SEMPRE-VIVA', tV + 0.4, { bg: '#2a9d4f' }); }],
    [tN - 0.1, (a, b) => { CE(c, { tod: 'day' }); pan(c, [-14, H(-14, -50) + 1.2, -47], [-13.6, H(-14, -50) + 1.1, -47.6], [-16, H(-16, -52) + 0.2, -52], null, 40, a, b); if (t > tM) cardAt(c, tM, '🌼 A FLOR QUE NÃO MURCHA', { b: '#ffffff', y: 110 }); }],
  ]);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tD = at(c, 'O Seu Durval'), tS = at(c, 'A doutora Sônia'), tB = at(c, 'E o Bino');
  hide(c, ['vitoria', 'durval', 'sonia', 'bino']); CE(c, { tod: 'day', smoke: 1 });
  c.track('vitoria', [{ t: 0, p: G(-10, -32), ry: 0.3, a: 'idle', e2: 'happy', hold: 'light' }]);
  c.track('durval', [{ t: 0, p: G(-2, 9.4), ry: 0.2, a: 'crouch', e2: 'smirk' }]);
  c.track('sonia', [{ t: 0, p: G(-6.6, -4.6), ry: 0.2, a: 'idle', e2: 'happy', hold: 'bandage' }]);
  c.track('bino', [{ t: 0, p: G(10.6, 11.8), ry: 0.2, a: 'wave', e2: 'happy' }]);
  cuts(c, [
    [0, (a, b) => { c.frame('vitoria', { yaw: 0.2, d: 2.8, h: 1.45, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, 0.4, '🥾 VITÓRIA · 30<br><span style="font-size:34px">condutora de trilhas</span>', { b: '#2a9d4f', x: 1560, y: 380, size: 44 }); }],
    [tD - 0.1, (a, b) => { c.frame('durval', { yaw: 0.3, d: 3.4, h: 0.9, up: 0.2, f: 44, t0: a, t1: b, to: { d: 3.0 } }); cardAt(c, tD, '💎 SEU DURVAL · 70<br><span style="font-size:34px">ex-garimpeiro</span>', { b: '#c0902a', x: 1560, y: 380, size: 44 }); }],
    [tS - 0.1, (a, b) => { c.frame('sonia', { yaw: 0.2, d: 2.8, h: 1.45, f: 44, t0: a, t1: b, to: { d: 2.4 } }); cardAt(c, tS, '🩺 DRA. SÔNIA<br><span style="font-size:34px">médica</span>', { b: '#2a9d8f', x: 1560, y: 380, size: 44 }); }],
    [tB - 0.1, (a, b) => { c.frame('bino', { yaw: 0.2, d: 2.2, h: 0.95, f: 44, t0: a, t1: b, to: { d: 1.9 } }); cardAt(c, tB, '🌊 BINO · 10', { b: '#ff8a2a', x: 1560, y: 380, size: 44 }); }],
  ]);
};
SHOTS.b08 = (c) => {
  const t = c.t; const tL = at(c, 'O lugar preferido'), tP = at(c, 'Pedra do Bino'); c.sfx('splash', 0.4, 0.4);
  hide(c, ['bino']); CE(c, { tod: 'day', smoke: 1 }); kids(c, 6);
  if (t < tL - 0.1) { const z = lerp(12, 18, prog(t, 0, tL)); c.track('bino', [{ t: 0, p: [-4, -2.9, z], ry: 0.2, a: 'surf', e2: 'happy' }]); pan(c, [-1, 1.2, 9.5], [-1.4, 1.1, 11], [-4, -2.2, 16], [-4, -2.2, 18], 44); c.sfx('water', 0, 0.4); }
  else { c.track('bino', [{ t: 0, p: ROCK, ry: -0.6, a: 'cheer', e2: 'happy' }]); pan(c, [10.5, 2.2, 15], [9.5, 2.0, 15.6], [4, -0.2, 21], null, 44, tL - 0.1, c.dur); if (t > tP) title(c, '🪨 PEDRA DO BINO', tP, { bg: '#ff8a2a' }); }
};

// ================= VANTAGENS =================
SHOTS.b09 = (c) => {
  const t = c.t; const tC = at(c, 'cento e cinquenta'), tP = at(c, 'Paraguaçu'); c.sfx('water', 0, 0.3);
  hide(c, []); CE(c, { tod: 'day' });
  cuts(c, [
    [0, (a, b) => { pan(c, [-40, 4, 18], [-20, 4, 20], [20, -2, 22], [40, -2, 22], 44, a, b); title(c, '💧 ÁGUA', 0.4, { bg: '#2a6ad6' }); }],
    [tC - 0.3, (a, b) => { pan(c, [200, 150, -240], [160, 130, -200], [0, 0, 10], null, 46, a, b); bigAt(c, tC, '152 mil hectares', { size: 110, y: 220 }); cardAt(c, tC + 1.2, '🏞️ PARQUE NACIONAL (1985)', { b: '#7ad88a', y: 360, size: 44 }); }],
    [tP - 0.3, (a, b) => { pan(c, [30, 6, 12], [36, 6, 12], [80, -2, 22], [90, -2, 22], 44, a, b); title(c, '🌊 NASCE O PARAGUAÇU', tP, { bg: '#2a6ad6' }); cardAt(c, tP + 1.0, '🚰 água de Salvador', { b: '#7ab8ff', y: 210, size: 46 }); }],
  ]);
};
SHOTS.b10 = (c) => {
  const t = c.t; const tL = at(c, 'é limpinha'), tF = at(c, 'A mais famosa'), tN = at(c, 'vira névoa'); c.sfx('water', 0, 0.5);
  hide(c, ['bino']); CE(c, { tod: 'day', fall: 0.6 });
  cuts(c, [
    [0, (a, b) => { c.track('bino', [{ t: 0, p: G(1, 12.6), ry: 0.2, a: 'lookdown', e2: 'happy', hold: 'cup' }]); pan(c, [1.2, 0.0, 15.6], [1.4, 0.0, 15.2], [1, -1.5, 12.6], null, 42, a, b); cardAt(c, 0.3, '🍵 COR DE CHÁ', { b: '#c0602a', y: 110 }); if (t > tL) stampAt(c, tL, '✅ LIMPINHA', { top: 260, size: 80, color: '#7ad88a' }); }],
    [tF - 0.1, (a, b) => { c.track('bino', [{ t: 0, p: [0, -50, 0] }]); pan(c, [-108, 6, 22], [-118, 9, 22], [-161, 22, 22], [-161, 26, 22], 46, a, b); title(c, '🌫️ CACHOEIRA DA FUMAÇA', tF + 0.2, { bg: '#2a6ad6' }); bigAt(c, tF + 1.6, '340 m', { y: 260, size: 140 }); if (t > tN) cardAt(c, tN, 'a água vira névoa no ar', { b: '#ffffff', y: 420, size: 44 }); }],
  ]);
};
SHOTS.b11 = (c) => {
  const t = c.t; const tT = at(c, 'Na vila'), tP = at(c, 'própria pedra'); c.sfx('wind', 0, 0.25);
  hide(c, ['sonia', 'durval']); CE(c, { tod: 'day', garden: 1, smoke: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [90, 50, -70], [70, 44, -84], [0, 0, 0], null, 46, a, b); c.chip(560, 150, '🌵 CAATINGA', 'gold', 0.6, 1e9); c.chip(960, 150, '🌾 CERRADO', 'green', 1.4, 1e9); c.chip(1360, 150, '🌳 MATA ATLÂNTICA', 'blue', 2.2, 1e9); }],
    [tT - 0.1, (a, b) => { c.track('sonia', [{ t: 0, p: G(-23, -27.2), ry: 0.2, a: 'crouch', e2: 'happy' }]); c.track('durval', [{ t: 0, p: G(-19, -30.4), ry: -0.4, a: 'carry', e2: 'happy', hold: 'bag' }]);
      pan(c, [-14, H(-14, -18) + 3.2, -18], [-15, H(-15, -19) + 3.0, -19], [-22, H(-22, -28) + 0.6, -28], null, 46, a, b); title(c, '🥬 HORTA EM TERRAÇOS', tT + 0.3, { bg: '#2a9d4f' }); if (t > tP) cardAt(c, tP, '🪨 CASAS DE PEDRA', { b: '#f0a060', y: 210, size: 44 }); }],
  ]);
};
SHOTS.b12 = (c) => {
  const t = c.t; const tA = at(c, 'mil oitocentos'), tL = at(c, 'Lençóis foi'); c.sfx('page', tA, 0.5);
  hide(c, ['durval', 'bino']);
  if (t < tA - 0.1) { CE(c, { tod: 'dusk', smoke: 1, lamp: 1 }); c.track('durval', [{ t: 0, p: G(-3, 6.2), ry: PI - 0.3, a: 'talk', e2: 'happy' }]); c.track('bino', [{ t: 0, p: G(-3.8, 4.6), ry: 0.4, a: 'sit', e2: 'happy' }]);
    pan(c, [-0.2, 1.4, 3.0], [-0.5, 1.3, 3.4], [-3.2, 0.9, 5.6]); }
  else { CE(c, { tod: 'day', tents: 1 }); hide(c, []); crowdAt(c, 24, 0, 10, 8, { a: (i) => i % 2 ? 'crouch' : 'lookdown', e: 'neutral' }); pan(c, [26, 10, 26], [20, 9, 24], [0, -1, 10], [-4, -1, 10], 46, tA - 0.1, c.dur);
    sepia(c, '1845'); bigAt(c, tA + 0.3, '💎 DIAMANTES!', { y: 200, size: 120, color: '#bfe6ff', glow: 'rgba(160,220,255,.7)' }); if (t > tL) cardAt(c, tL, '🌍 maior produtora do mundo', { b: '#bfe6ff', y: 330, size: 44 }); }
};
SHOTS.b13 = (c) => {
  const t = c.t; const tV = at(c, 'Vistas de cima'), tR = at(c, 'o Seu Durval ri');
  hide(c, ['durval', 'bino']);
  if (t < tR - 0.1) { CE(c, { tod: 'day', tents: 1 }); crowdAt(c, 20, 0, 4, 12, { a: 'idle' }); if (t < tV) pan(c, [6, 3, 18], [4, 3, 16], [0, 1, 0]); else { pan(c, [0, 70, 30], [0, 76, 24], [0, 0, -2], null, 44, tV, tR); cardAt(c, tV + 0.3, '🛏️ PARECIAM LENÇÓIS', { b: '#ffffff', y: 110 }); } sepia(c, '1845'); }
  else { CE(c, { tod: 'dusk', smoke: 1, lamp: 1 }); c.track('durval', [{ t: 0, p: G(-3, 6.2), ry: PI - 0.3, a: 'shrug', e2: 'happy' }]); c.track('bino', [{ t: 0, p: G(-3.8, 4.6), ry: 0.4, a: 'sit', e2: 'happy' }]);
    c.frame('durval', { yaw: 0.2, d: 2.6, h: 1.45, f: 44, t0: tR, to: { d: 2.2 } }); stampAt(c, tR + 0.8, '💎 NÃO SE COME 😂', { top: 640, size: 84 }); c.sfx('laugh', tR + 0.5, 0.4); }
};

// ================= PREÇO =================
SHOTS.b14 = (c) => {
  const t = c.t; const tS = at(c, 'Na seca'), tI = at(c, 'vira incêndio');
  hide(c, ['sonia']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', garden: 1 }); c.track('sonia', [{ t: 0, p: G(-23, -27.2), ry: 0.2, a: 'wipe', e2: 'tired', hold: 'wrench' }]); c.frame('sonia', { yaw: 0.4, d: 3.6, h: 1.9, up: 0.1, f: 44 }); title(c, '🪨 PEDRA E AREIA', 0.4, { bg: '#c0602a' }); }],
    [tS - 0.1, (a, b) => { CE(c, { tod: 'day', dry: 1 }); pan(c, [-40, 12, -30], [-30, 10, -34], [-60, 2, -60], null, 46, a, b); cardAt(c, tS + 0.2, '🌾 CAPIM DOURADO', { b: '#ffd21f', y: 110 }); if (t > tI) { stampAt(c, tI, '🔥 INCÊNDIO', { top: 250, size: 96, color: '#ff6a2a' }); tint(c, `rgba(255,90,20,${0.25 * prog(t, tI, tI + 1)})`); } }],
  ]);
};
SHOTS.b15 = (c) => {
  const t = c.t; const tG = at(c, 'E as grutas'), tP = at(c, 'No Poço Encantado'), tA = at(c, 'acende a água'); c.sfx('wind', 0, 0.3);
  hide(c, ['vitoria']); const C = [CHA_CAVE[0], CHA_CAVE[2]], CY = CHA_CAVE[1];
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day' }); c.track('vitoria', [{ t: 0, p: G(-70, -30), ry: PI / 2, a: 'walk', e2: 'happy', hold: 'bag' }, { t: c.dur, p: G(-58, -30), ry: PI / 2, a: 'walk', e2: 'happy', hold: 'bag' }]); c.frame('vitoria', { yaw: 0.9, d: 4.2, h: 1.4, f: 46 }); cardAt(c, 0.3, '🥾 SÓ DÁ PRA CHEGAR A PÉ', { b: '#2a9d4f', y: 110 }); }],
    [tG - 0.1, (a, b) => { const beam = prog(t, tA - 0.3, tA + 1); CE(c, { tod: 'day', beam }); pan(c, [C[0] + 9, CY + 3.4, C[1] + 8], [C[0] + 7, CY + 3.0, C[1] + 7], [C[0], CY - 1.6, C[1] - 3], null, 46, a, b);
      if (t > tP) title(c, '💙 POÇO ENCANTADO', tP, { bg: '#2a6ad6' }); if (t > tA) cardAt(c, tA, '☀️ abril a setembro', { b: '#7ab8ff', y: 210, size: 46 }); c.sfx('twinkle', tA, 0.5); }],
  ]);
};
SHOTS.b16 = (c) => {
  const t = c.t; const tP = at(c, 'na prainha'), tD = at(c, 'O Seu Durval balança');
  hide(c, ['durval']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', smoke: 1, more: 1 }); street(c, 16); pan(c, [40, 22, 40], [30, 20, 36], [0, 0, -4], null, 46, a, b); cardAt(c, 0.4, '🏘️ A VILA CRESCE', { b: '#7ad88a', y: 110 }); }],
    [tP - 0.2, (a, b) => { CE(c, { tod: 'day', smoke: 1, more: 1 }); crowdAt(c, 8, 4, 11, 9, { a: 'carry', e: 'happy' }); pan(c, [6, 4.5, 24], [2, 4.2, 24], [4, -0.5, 8], [0, -0.5, 8], 44, a, b); title(c, '🏖️ NA PRAINHA', tP, { bg: '#ff8a2a' }); }],
    [tD - 0.1, (a, b) => { CE(c, { tod: 'day', smoke: 1, more: 1 }); c.track('durval', [{ t: 0, p: G(8, 2.6), ry: PI - 0.2, a: 'think', e2: 'worried' }]); c.frame('durval', { yaw: 0.3, d: 2.8, h: 1.45, f: 44, t0: a, to: { d: 2.3 } }); stampAt(c, tD + 0.6, '😟 NINGUÉM ESCUTA', { top: 640, size: 80 }); }],
  ]);
};
SHOTS.b17 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); hide(c, ['bino', 'durval']); CE(c, { tod: 'dusk', smoke: 1, lamp: 1 });
  c.track('bino', [{ t: 0, p: G(-1.6, 5.6), ry: -0.2, a: 'wave', e2: 'happy' }]); c.track('durval', [{ t: 0, p: G(-3.2, 5.2), ry: 0.2, a: 'wave', e2: 'happy' }]);
  pan(c, [-1.4, 1.9, 11.0], [-1.6, 1.8, 10.2], [-2.4, 0.9, 5.4]); subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b18 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tC = at(c, 'Quando cai'), tN = at(c, 'cabeça d'); c.sfx('dramatic', tP, 0.5);
  hide(c, []);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day' }); pan(c, [10, 5, 12], [8, 5, 12], [0, -2, 22], null, 44, a, b); title(c, '⚠️ TEM UM PORÉM', tP, { bg: '#d62828' }); }],
    [tC - 0.1, (a, b) => { CE(c, { tod: 'storm', rain: 1, rainAt: [-120, 22, 10], fall: 1, muddy: 0.6 }); pan(c, [-120, 10, 18], [-126, 12, 18], [-161, 26, 22], null, 46, a, b); c.sfx('boom', tC + 0.4, 0.4); cardAt(c, tC + 0.4, '⛈️ CHUVA LÁ NO ALTO', { b: '#9ab0c8', y: 110 }); }],
    [tN - 0.4, (a, b) => { const w = lerp(-150, 30, prog(t, tN - 0.4, c.dur)); CE(c, { tod: 'day', wave: w, surge: 0.8, muddy: 0.9, debris: 1, leaves: 1, far: 1 }); pan(c, [-20, 9, -4], [-10, 9, -2], [w - 10, -1, 22], [w, -1, 22], 44, a, b); title(c, "🌊 CABEÇA D'ÁGUA", tN, { bg: '#8a5a2a' }); c.sfx('water', tN, 0.7); c.sfx('crash', tN + 0.6, 0.4); }],
  ]);
};
SHOTS.b19 = (c) => {
  const t = c.t; const tV = at(c, 'principalmente no verão'), tS = at(c, 'num dia de sol'), tL = at(c, 'a chuva caiu longe');
  hide(c, []);
  cuts(c, [
    [0, (a, b) => { const k = prog(t, 0.4, tV); CE(c, { tod: 'day', level: lerp(-2.4, 0.2, k), muddy: k }); pan(c, [-12, 2.6, 12.5], [-12, 2.8, 12.0], [8, -1, 18], null, 44, a, b); bigAt(c, 0.6, '⬆️ RÁPIDA E REPENTINA', { size: 84, y: 160, color: '#ff8a5a', glow: 'rgba(255,120,60,.6)' }); }],
    [tV - 0.1, (a, b) => { CE(c, { tod: 'day' }); kids(c, 10); pan(c, [10, 3, 4], [8, 3, 4], [0, -2, 14], null, 44, a, b); cardAt(c, tV, '☀️ PRINCIPALMENTE NO VERÃO', { b: '#ffd21f', y: 110 }); }],
    [tS - 0.1, (a, b) => { CE(c, { tod: 'day', far: 1 }); pan(c, [20, 6, 8], [20, 7, 8], [-200, 40, 20], null, 46, a, b); stampAt(c, tS, '☀️ SOL AQUI…', { top: 140, size: 84, color: '#ffd21f' }); if (t > tL) stampAt(c, tL, '⛈️ …CHUVA LÁ', { top: 300, size: 84, color: '#9ab0c8' }); }],
  ]);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tF = at(c, 'folhas boiando'), tC = at(c, 'a cachoeira ficando'), tR = at(c, 'o rio mudando'), tS = at(c, 'Sai da água');
  hide(c, ['durval', 'bino']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day' }); c.track('durval', [{ t: 0, p: G(8, 10.6), ry: 0.4, a: 'point', e2: 'neutral' }]); c.track('bino', [{ t: 0, p: G(9.2, 11.8), ry: -2.2, a: 'idle', e2: 'neutral' }]); c.frame('durval', { yaw: 0.4, d: 3.4, h: 1.4, up: 0.15, f: 44, t0: a, t1: b, to: { d: 3.0 } }); cardAt(c, 0.4, '🛟 OS SINAIS<br><span style="font-size:32px">(Defesa Civil)</span>', { b: '#ffd21f', x: 1560, y: 380, size: 46 }); }],
    [tF - 0.1, (a, b) => { CE(c, { tod: 'day', leaves: 1 }); pan(c, [-4, 1.0, 13], [0, 1.0, 13], [-2, -2.4, 18], [2, -2.4, 18], 44, a, b); title(c, '🍃 1. FOLHAS BOIANDO', tF, { bg: '#2a9d4f' }); }],
    [tC - 0.1, (a, b) => { CE(c, { tod: 'day', fall: lerp(0.4, 1.2, prog(t, tC, tC + 1.5)) }); pan(c, [-112, 8, 22], [-114, 8, 22], [-161, 22, 22], null, 46, a, b); title(c, '🌫️ 2. CACHOEIRA MAIS FORTE', tC, { bg: '#2a6ad6' }); }],
    [tR - 0.1, (a, b) => { CE(c, { tod: 'day', muddy: prog(t, tR, tR + 1.2) }); pan(c, [6, 2.0, 12], [4, 2.0, 12], [0, -2.4, 22], null, 44, a, b); title(c, '🟤 3. RIO MUDANDO DE COR', tR, { bg: '#8a5a2a' }); if (t > tS) stampAt(c, tS, '⬆️ SAI E SOBE!', { top: 300, size: 96, color: '#ffd21f' }); }],
  ]);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tM = at(c, 'Então a vila'), tL = at(c, 'Lá do alto'), tR = at(c, 'um rojão');
  hide(c, ['vitoria', 'durval']); CE(c, { tod: 'day' });
  cuts(c, [
    [0, (a, b) => { kids(c, 10); pan(c, [6, 1.5, 10.5], [7, 1.5, 10.5], [-4, -1.8, 14], null, 44, a, b); stampAt(c, 0.6, '🙈 DENTRO DO RIO NÃO DÁ PRA VER', { top: 120, size: 64 }); }],
    [tM - 0.1, (a, b) => { c.track('durval', [{ t: 0, p: G(CHA_VIG[0] - 0.4, CHA_VIG[1] + 1.4), ry: PI / 2, a: 'carry', e2: 'happy', hold: 'wrench' }]); c.track('vitoria', [{ t: 0, p: G(CHA_VIG[0] + 1.6, CHA_VIG[1] + 2.4), ry: -PI / 2 + 0.4, a: 'point', e2: 'happy' }]);
      pan(c, [CHA_VIG[0] + 14, H(CHA_VIG[0], CHA_VIG[1]) + 5, CHA_VIG[1] + 14], [CHA_VIG[0] + 11, H(CHA_VIG[0], CHA_VIG[1]) + 4.6, CHA_VIG[1] + 12], [CHA_VIG[0], H(CHA_VIG[0], CHA_VIG[1]) + 2, CHA_VIG[1]], null, 46, a, b); title(c, '🔭 MORRO DO VIGIA', tM + 0.3, { bg: '#2a6ad6' }); }],
    [tL - 0.1, (a, b) => { pan(c, [VG[0] + 3.2, VG[1] + 3.4, VG[2] + 0.8], [VG[0] + 2.8, VG[1] + 3.4, VG[2] + 1.2], [-140, -2, 22], [-130, -2, 22], 42, a, b); if (t > tR) { c.chip(700, 160, '🔔 SINO', 'gold', tR - 0.8, 1e9); c.chip(1220, 160, '🎆 ROJÃO', 'red', tR, 1e9); } }],
  ]);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tS = at(c, 'Se o sino'), tA = at(c, 'sobe pro Alto');
  hide(c, ['bino']); const fl = prog(t, tS + 0.4, tS + 2.6);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', bell: 0 }); c.track('bino', [{ t: 0, p: G(CHA_VIG[0] + 1.0, CHA_VIG[1] + 3.0), ry: -PI / 2, a: 'lookaround', e2: 'neutral' }]); c.frame('bino', { yaw: 0.6, d: 2.4, h: 0.95, f: 44, to: { d: 2.0 } }); cardAt(c, 0.4, '☀️ VERÃO = SEMPRE ALGUÉM DE VIGIA', { b: '#ffd21f', y: 110 }); }],
    [tS - 0.1, (a, b) => { CE(c, { tod: 'day', bell: 1, flare: fl }); pan(c, [-38, 12, 16], [-36, 13, 16], [CHA_VIG[0], 26, CHA_VIG[1]], [CHA_VIG[0], 44, CHA_VIG[1]], 50, a, b); c.sfx('ding', tS, 0.6); c.sfx('ding', tS + 0.6, 0.6); c.sfx('boom', tS + 2.6, 0.5); title(c, '🔔🎆 = SAI DO RIO', tS + 0.4, { bg: '#d62828' }); }],
    [tA - 0.2, (a, b) => { CE(c, { tod: 'day' }); climbers(c, 26); pan(c, [26, 10, 10], [24, 12, 8], [-2, 2, -20], null, 46, a, b); title(c, '⬆️ SOBE PRO ALTO', tA, { bg: '#2a9d4f' }); }],
  ]);
};

// ================= CLÍMAX =================
SHOTS.b23 = (c) => {
  const t = c.t; const tL = at(c, 'Lá longe'), tN = at(c, 'ninguém liga'), tB = at(c, 'O Bino está'); c.sfx('water', 0, 0.3);
  hide(c, ['bino']); CE(c, { tod: 'day', far: 1, smoke: 1 }); c.track('bino', [{ t: 0, p: ROCK, ry: -0.3, a: 'cheer', e2: 'happy' }]);
  for (let i = 0; i < 3; i++) c.mini(30 + i, { p: [ROCK[0] - 0.8 + i * 0.8, ROCK[1], ROCK[2] + (i - 1) * 0.6], ry: 0.3 + i, a: i === 1 ? 'dance' : 'wave', e: 'happy', s: 0.6 });
  cuts(c, [
    [0, (a, b) => { title(c, '☀️ O DIA DE SOL', 0.3, { bg: '#ff8a2a' }); pan(c, [30, 8, 0], [28, 9, -2], [-200, 40, 22], null, 46, a, b); if (t > tL) cardAt(c, tL + 0.3, '⛈️ nuvem preta atrás da serra', { b: '#9ab0c8', y: 220, size: 44 }); }],
    [tN - 0.1, (a, b) => { kids(c, 10); street(c, 8, { i0: 12 }); pan(c, [16, 2.6, 4], [14, 2.6, 4], [0, -1, 12], null, 44, a, b); }],
    [tB - 0.1, (a, b) => { pan(c, [10.6, 1.4, 16.4], [10.0, 1.3, 16.8], [4, -0.1, 21], null, 42, a, b); }],
  ]);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tF = at(c, 'vê folhas'), tC = at(c, 'A cachoeira engrossa'), tB = at(c, 'fica cor de barro'), tR = at(c, 'Ela solta');
  hide(c, ['vitoria']); const mud = prog(t, tB - 0.3, tB + 1.0);
  CE(c, { tod: 'day', far: 1, leaves: prog(t, tF - 0.5, tF + 1) , muddy: mud, fall: lerp(0.5, 1.3, prog(t, tC, tC + 1.2)), flare: prog(t, tR + 0.3, tR + 2.8), bell: t > tR ? 1 : 0 });
  c.track('vitoria', [{ t: 0, p: VG, ry: -PI / 2 - 0.3, a: 'lookaround', e2: 'neutral' }, { t: tF, p: VG, ry: -PI / 2 - 0.3, a: 'point', e2: 'worried' }, { t: tR - 0.3, p: VG, ry: -PI / 2 + 0.6, a: 'pointup', e2: 'scared' }]);
  cuts(c, [
    [0, (a, b) => { c.frame('vitoria', { yaw: 0.6, d: 3.0, h: 1.45, f: 44, t0: a, t1: b, to: { d: 2.5 } }); }],
    [tF - 0.1, (a, b) => { pan(c, [-84, 1.2, 14], [-80, 1.2, 14], [-90, -2.4, 22], [-86, -2.4, 22], 44, a, b); title(c, '🍃 FOLHAS', tF + 0.2, { bg: '#2a9d4f', size: 64 }); }],
    [tC - 0.1, (a, b) => { pan(c, [-112, 8, 22], [-115, 8.4, 22], [-161, 22, 22], null, 46, a, b); title(c, '🌫️ ENGROSSOU', tC + 0.2, { bg: '#2a6ad6', size: 64 }); }],
    [tB - 0.1, (a, b) => { pan(c, [-70, 3.6, 12], [-66, 3.4, 12], [-80, -2.2, 22], [-76, -2.2, 22], 44, a, b); title(c, '🟤 COR DE BARRO', tB + 0.2, { bg: '#8a5a2a', size: 64 }); }],
    [tR - 0.3, (a, b) => { pan(c, [VG[0] + 9, VG[1] + 3, VG[2] + 10], [VG[0] + 10, VG[1] + 6, VG[2] + 12], [VG[0], VG[1] + 4, VG[2]], [VG[0], VG[1] + 22, VG[2]], 46, a, b); c.sfx('whoosh', tR + 0.3, 0.6); c.sfx('boom', tR + 1.7, 0.7); if (t > tR + 1.7 && t < tR + 2.1) c.flash('#ffd0a0', 0.5); stampAt(c, tR + 1.7, '🎆 POW!', { top: 120, size: 110, color: '#ff6a2a' }); }],
  ]);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tS = at(c, 'O sino não para'), tC = at(c, 'As crianças correm'), tM = at(c, 'Mas o Bino'), tA = at(c, 'a água já está');
  hide(c, ['bino', 'durval']); const lvl = lerp(-2.4, -1.6, prog(t, tM, c.dur));
  const P = { tod: 'day', far: 1, muddy: 0.8, leaves: 0.8, bell: 1, level: lvl };
  cuts(c, [
    [0, (a, b) => { CE(c, Object.assign({}, P, { flare: 0.9 })); pan(c, [10, 6, 0], [8, 6, 0], [-62, 30, -6], [-62, 20, -6], 46, a, b); c.sfx('echo', 0.1, 0.5); title(c, '🔔 DLEM! DLEM! DLEM!', tS, { bg: '#d62828', size: 64 }); }],
    [tC - 0.1, (a, b) => { CE(c, P); for (let i = 0; i < 12; i++) { const k = prog(t, tC, tC + 3); c.mini(i, { p: G(-12 + i * 2.2, lerp(12.5, 4, k) - (i % 3) * 0.4), ry: PI, a: 'run', e: 'scared', s: 0.6 }); } climbers(c, 16, { i0: 14 });
      c.track('durval', [{ t: 0, p: G(1, 6), ry: 0.4, a: 'shout', e2: 'angry' }]); pan(c, [14, 3.2, 14.5], [12, 3.0, 14], [0, -0.5, 6], null, 44, a, b); title(c, '⬆️ PRO ALTO!', tC + 0.2, { bg: '#2a9d4f', size: 64 }); c.sfx('footsteps', tC, 0.5); }],
    [tM - 0.1, (a, b) => { CE(c, P); c.track('bino', [{ t: 0, p: ROCK, ry: -2.6, a: 'panic', e2: 'scared' }]); pan(c, [10.5, 1.4, 16.0], [10.0, 1.3, 16.5], [4, -0.2, 21], null, 42, a, b); if (t > tA) stampAt(c, tA, '⚠️ A ÁGUA SOBE', { top: 120, size: 84, color: '#ff6a4a' }); c.sfx('water', tM, 0.6); }],
  ]);
  vig(c, '60,20,0', 0.4);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tJ = at(c, 'Joga a corda'), tS = at(c, 'o Bino segura'), tV = at(c, 'E vem');
  hide(c, ['bino', 'durval', 'vitoria']); const lvl = lerp(-1.6, -1.2, prog(t, 0, c.dur));
  const D = [ROPEB[0], H(ROPEB[0], ROPEB[1]), ROPEB[1]]; const u = prog(t, tV, c.dur - 0.4);
  const bz = lerp(ROCK[2], ROPEB[1] + 1.2, ease.io(u)); const bx = lerp(ROCK[0], ROPEB[0] + 0.3, u);
  const bp = u > 0 ? [bx, lvl - 0.55, bz] : ROCK;
  const throwN = t > tS - 0.2;
  c.track('durval', [{ t: 0, p: D, ry: 0, a: 'shout', e2: 'angry' }, { t: tJ - 0.3, p: D, ry: 0, a: 'pointup', e2: 'angry' }, { t: tS, p: D, ry: 0, a: 'carry', e2: 'angry' }]);
  c.track('bino', [{ t: 0, p: bp, ry: PI, a: u > 0 ? 'carry' : 'panic', e2: 'scared' }]);
  c.track('vitoria', [{ t: 0, p: G(1.4, 7.6), ry: 0.3, a: 'carry', e2: 'worried' }]);
  CE(c, { tod: 'day', far: 1, muddy: 0.85, leaves: 1, level: lvl, debris: 0, rope: throwN ? { a: [D[0] + 0.3, D[1] + 1.2, D[2] + 0.2], b: [bp[0], bp[1] + 0.6, bp[2]] } : null });
  cuts(c, [
    [0, (a, b) => { pan(c, [8.5, 1.0, 9.6], [8.2, 1.0, 9.8], [4, -1.6, 14], null, 44, a, b); cardAt(c, 0.4, '🪢 SEU DURVAL ENTRA NO RIO', { b: '#c0902a', y: 110 }); }],
    [tJ - 0.1, (a, b) => { pan(c, [12, 2.4, 18], [11.6, 2.4, 18.4], [4, -1.0, 17], null, 46, a, b); if (t > tJ && t < tS - 0.2) stampAt(c, tJ + 0.2, '❌ ERROU', { top: 140, size: 80 }); if (t > tS) title(c, '✊ SEGUROU!', tS, { bg: '#2a9d4f' }); }],
    [tV - 0.1, (a, b) => { pan(c, [-3, 1.2, 15], [-2.6, 1.2, 14.4], [bx, lvl, bz], null, 44, a, b); c.sfx('splash', tV, 0.6); }],
  ]);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tB = at(c, 'E aí vem o barulho'), tP = at(c, 'Uma parede'), tC = at(c, 'cobre a Pedra'), tE = at(c, 'entra nas casas');
  hide(c, ['bino', 'durval']);
  const w = t < tP ? -200 : lerp(-90, 60, prog(t, tP, tE + 0.8)); const lvl = -1.2;
  const P = { tod: 'day', far: 1, muddy: 1, leaves: 1, level: lvl, wave: w, surge: 0.62, debris: 1, bell: 1 };
  CE(c, P); c.track('bino', [{ t: 0, p: G(2.4, 1.0), ry: 0.4, a: 'hug', e2: 'cry' }]); c.track('durval', [{ t: 0, p: G(3.0, 1.3), ry: -2.4, a: 'hug', e2: 'tired' }]);
  cuts(c, [
    [0, (a, b) => { c.frame([2.7, H(2.7, 1.2), 1.2], { yaw: 0.3, d: 3.4, h: 1.2, f: 44 }); stampAt(c, 0.5, '😮‍💨 A TEMPO', { top: 120, size: 80, color: '#7ad88a' }); }],
    [tB - 0.2, (a, b) => { pan(c, [-40, 12, -2], [-30, 12, -2], [w - 10, -1, 22], [w + 10, -1, 22], 44, a, b); c.sfx('boom', tB, 0.6); c.sfx('crash', tP, 0.7); c.shake(0.02); if (t > tP) title(c, '🌊 PAREDE DE ÁGUA', tP, { bg: '#8a5a2a' }); }],
    [tC - 0.2, (a, b) => { pan(c, [14, 4.5, 8], [13, 4.6, 7.5], [4, -0.5, 21], [4, -0.5, 18], 44, a, b); c.sfx('water', tC, 0.8); c.shake(0.015); }],
    [tE - 0.2, (a, b) => { pan(c, [26, 4, -2], [24, 4, -3], [12, -0.5, 9], null, 44, a, b); c.shake(0.012); }],
  ]);
  vig(c, '60,30,0', 0.5);
};
SHOTS.b28 = (c) => {
  const t = c.t; const tL = at(c, 'As casas da beira'), tN = at(c, 'ninguém se machuca'), tP = at(c, 'Porque alguém');
  hide(c, ['sonia', 'vitoria', 'bino', 'durval']); const P = { tod: 'dusk', muddy: 0.6, level: -2.0, soak: 1, leaves: 0.3, smoke: 1 };
  cuts(c, [
    [0, (a, b) => { CE(c, P); pan(c, [-40, 20, 40], [-30, 18, 36], [6, -2, 14], null, 46, a, b); cardAt(c, 0.4, '⏱️ 1 HORA DEPOIS', { b: '#ffffff', y: 110 }); }],
    [tL - 0.1, (a, b) => { CE(c, P); crowdAt(c, 8, 6, 5, 5, { a: 'wipe', e: 'tired' }); pan(c, [-4, 2.6, 14], [-2, 2.6, 14], [4, 0, 8], null, 44, a, b); }],
    [tN - 0.1, (a, b) => { CE(c, P); c.track('sonia', [{ t: 0, p: G(-4, -3.4), ry: 0.2, a: 'cheer', e2: 'happy' }]); c.track('bino', [{ t: 0, p: G(-2.6, -3.0), ry: -0.2, a: 'hug', e2: 'happy' }]); c.track('durval', [{ t: 0, p: G(-1.8, -3.4), ry: -0.4, a: 'idle', e2: 'happy' }]); c.track('vitoria', [{ t: 0, p: G(-0.6, -3.2), ry: -0.3, a: 'clap', e2: 'happy' }]);
      crowdAt(c, 18, -3, -6, 6, { e: 'happy', a: (i) => i % 2 ? 'clap' : 'idle', i0: 20 }); pan(c, [-2.4, 2.4, 3.8], [-2.4, 2.3, 3.0], [-2.4, 1.0, -3.2], null, 46, a, b); title(c, '💚 NINGUÉM SE MACHUCOU', tN, { bg: '#2a9d4f' }); }],
  ]);
};

// ================= FINAL =================
SHOTS.b29 = (c) => {
  const t = c.t; const tA = at(c, 'A areia virou'), tV = at(c, 'E no Morro do Vigia'), tB = at(c, 'é o Bino');
  hide(c, ['binov']);
  cuts(c, [
    [0, (a, b) => { CE(c, { tod: 'day', low: 0, moved: 1, garden: 1, smoke: 1 }); pan(c, [30, 22, -10], [26, 20, -14], [0, 4, -40], null, 46, a, b); cardAt(c, 0.4, '🏠 AS CASAS SOBEM PRO ALTO', { b: '#7ad88a', y: 110 }); }],
    [tA - 0.1, (a, b) => { CE(c, { tod: 'day', low: 0, moved: 1 }); kids(c, 12); pan(c, [12, 3, 2], [10, 3, 2], [0, -1.5, 12], null, 44, a, b); title(c, '🏖️ LUGAR DE BRINCAR', tA, { bg: '#ff8a2a' }); }],
    [tV - 0.1, (a, b) => { CE(c, { tod: 'dusk', low: 0, moved: 1 }); c.track('binov', [{ t: 0, p: VG, ry: -PI / 2 - 0.3, a: 'idle', e2: 'happy', hold: 'light' }]); c.frame('binov', { yaw: 0.6, d: 3.0, h: 1.3, f: 44, t0: a, to: { d: 2.5 } }); if (t > tB) cardAt(c, tB, '🔭 BINO · 16<br><span style="font-size:34px">o vigia</span>', { b: '#ff8a2a', x: 1560, y: 380, size: 44 }); }],
  ]);
};
SHOTS.b30 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou quando'), tS = at(c, 'sempre avisa');
  hide(c, ['vitoria', 'binov', 'durval']); CE(c, { tod: 'dusk', smoke: 1, lamp: 1, low: 0, moved: 1, garden: 1 });
  c.track('vitoria', [{ t: 0, p: G(-2, 4.6), ry: 0.1, a: 'idle', e2: 'happy' }]); c.track('binov', [{ t: 0, p: G(-3.2, 4.8), ry: 0.3, a: 'idle', e2: 'happy' }]); c.track('durval', [{ t: 0, p: G(-0.7, 4.5), ry: -0.1, a: 'idle', e2: 'happy' }]);
  if (t < tR) pan(c, [-60, 30, -60], [-46, 26, -52], [0, -2, 14]);
  else { pan(c, [-2, 2.2, -0.6], [-2, 2.4, -1.4], [-2, -1, 30], null, 46, tR, c.dur); if (t > tS) title(c, '🌊 O RIO SEMPRE AVISA', tS, { bg: '#2a6ad6', top: 80 }); }
};
SHOTS.b31 = (c) => {
  const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde');
  hide(c, ['vitoria', 'binov', 'durval', 'sonia']); CE(c, { tod: 'dusk', smoke: 1, lamp: 1, low: 0, moved: 1, more: 1 });
  const S = (n, x, z, ry, a) => c.track(n, [{ t: 0, p: G(x, z), ry, a, e2: 'happy' }]);
  S('vitoria', -6.6, -2.6, 0.1, 'wave'); S('binov', -7.8, -2.2, 0.3, 'wave'); S('durval', -5.4, -2.4, -0.1, 'idle'); S('sonia', -4.3, -2.8, -0.3, 'wave');
  pan(c, [-6.2, 2.4, 6.8], [-6.2, 2.2, 5.8], [-6.4, 1.2, -2.4]); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 });
  c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
