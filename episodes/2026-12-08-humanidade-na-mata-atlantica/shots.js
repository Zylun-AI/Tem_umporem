// LONGO: "E se a humanidade tivesse que recomeçar na Mata Atlântica?" — palito, 1920x1080.
// Cenário novo: 'mata' (engine/envs20.js): vale com a vila (rua em z≈−3; casas de trás z=−11, da frente z=5), encosta atrás (z<−18) com o bananal
// (x −14..14, p.cut), córrego em x≈22, capela no morrote de pedra (−38, ·, 4) com porta virada pra +x (x≈−33,4). Também: farm (estiagem), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { MAT_H, MAT_HOUSES, MAT_CHAPEL } from '/engine/envs20.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  julia: { style: 'palito', ...P0, shirt: 0x2a9d8f, trim: 0xffd21f, shorts: 0x3a3a5a, hair: 'lia', scale: 0.96 },
  lourenco: { style: 'palito', ...P0, shirt: 0x6a8a3a, trim: 0xf2e2b0, shorts: 0x4a3a2a, hair: 'old', cap: 0xd8c8a0 },
  bia: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2a3a5a, scale: 0.96 },
  lipe: { style: 'palito', ...P0, shirt: 0xff8a1a, trim: 0x2a6ad6, shorts: 0x2a4a6a, scale: 0.62 },
  lipev: { style: 'palito', ...P0, shirt: 0xff8a1a, trim: 0x2a6ad6, shorts: 0x2a4a6a, scale: 1.0 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = MAT_H;
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const MT = (c, p) => c.env('mata', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const flashAt = (c, list) => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash('#dfe8ff', (1 - k / 0.35) * 0.7); c.sfx('boom', q, 0.45); return true; } } return false; };
const line = (c, n, x0, z0, x1, z1, o = {}) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0; const x = lerp(x0, x1, u) + Math.sin(i * 3.7) * (o.j ?? 0), z = lerp(z0, z1, u) + Math.cos(i * 2.3) * (o.j ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z) + (o.dy || 0), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const STORM = { tod: 'storm', rain: 1, lamp: 1, cut: 1 };
// mico no ombro de alguém (pos aproximada do ombro direito)
const shoulder = (c, name, h = 1.0) => { const P = c.pos(name); const ry = c.CH[name].root.rotation.y; return { x: P.x - Math.cos(ry) * 0.28, y: P.y + h, z: P.z + Math.sin(ry) * 0.28, n: 1, r: 0, s: 0.75 }; };
// gente andando na rua (z≈−3)
const street = (c, n, o = {}) => { const R = seeded(o.seed || 3); for (let i = 0; i < n; i++) { const x0 = -30 + R() * 60, z = -5 + R() * 4.5; const walk = i % 3 === 0; const ph = c.t * 0.3 + i; const x = walk ? x0 + Math.sin(ph) * 2 : x0;
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z), z], ry: walk ? (Math.cos(ph) > 0 ? PI / 2 : -PI / 2) : (R() - 0.5) * 3, a: walk ? 'walk' : (o.a || 'idle'), e: o.e || 'happy', s: i % 5 === 0 ? 0.62 : 0.95 }); } };
const CHD = [-32.3, 4]; // porta da capela (lado de fora)
const crowdChapel = (c, n, o = {}) => { const R = seeded(9); for (let i = 0; i < n; i++) { const x = -31.0 + R() * 5, z = 4.6 + R() * 4.6; c.mini((o.i0 || 0) + i, { p: G(x, z), ry: -PI / 2 + (R() - 0.5) * 1.2, a: o.a ? o.a(i) : 'idle', e: o.e || 'worried', s: i % 4 === 0 ? 0.62 : 0.95 }); } };
const LDOOR = [-1.1, -8.4];
// córrego (MAT_CREEK): personagem na margem leste olhando a água; câmera do lado do vale
const CRX = (z) => 25 + Math.sin(z * 0.12) * 1.2;
const CREEKP = (e2, a = 'lookdown') => [{ t: 0, p: G(25.5, -14.8), ry: -PI / 2 + 0.35, a, e2, hold: 'light' }];
const creekCam = (c, a = 0, b = c.dur) => pan(c, [21.0, H(21, -17) + 2.3, -17.4], [21.3, H(21, -17) + 2.2, -17.0], [25.2, H(25, -15) + 0.7, -14.9], null, 46, a, b); // porta da casa do Seu Lourenço (casa de trás, x=0)

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tC = at(c, 'Cento e cinquenta'), tN = at(c, 'E faz três dias'); c.sfx('wind', 0, 0.4); c.sfx('water', 0, 0.35); c.sfx('riser', 0.2, 0.35); flashAt(c, [1.4, tN + 1.6]);
  hide(c, []); MT(c, { ...STORM, cut: 1 });
  cuts(c, [
    [0, (a, b) => { pan(c, [70, 48, 78], [52, 36, 58], [0, 4, -14], [0, 3, -12], 46, a, b); c.chip(960, 120, '🌳 UM VALE NA MATA ATLÂNTICA', 'green', 0.5, 1e9); }],
    [tC - 0.1, (a, b) => { street(c, 0); pan(c, [16, 3.2, 1.0], [12.5, 3.0, 0.2], [0, 2.2, -9], [-2, 2.2, -9], 46, a, b); title(c, '🏘️ 150 PESSOAS', tC, { bg: '#2a6ad6' }); }],
    [tN - 0.1, (a, b) => { pan(c, [6, 7, 2], [5, 9, -3], [0, 10, -32], [0, 13, -36], 46, a, b); stampAt(c, at(c, 'não para'), '🌧️ 3 DIAS DE CHUVA', { top: 760, color: '#7ab8ff' }); }],
  ]);
  vig(c, '0,0,20', 0.8);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tC = at(c, 'cor de barro'), tR = at(c, 'E no chão'); c.sfx('water', 0, 0.5); c.sfx('crackle', tR + 0.4, 0.5);
  hide(c, ['julia']); MT(c, { ...STORM, muddy: ease.io(prog(t, tC - 0.8, tC + 0.4)), crack: t > tR ? 1 : 0 });
  if (t < tR - 0.1) { c.track('julia', CREEKP(t < tC ? 'worried' : 'scared')); c.torch([25.2, H(25, -14.8) + 1.4, -14.6], [CRX(-15.5), H(CRX(-15.5), -15.5), -15.5], 160);
    creekCam(c); c.chip(300, 110, '🕑 2:00', 'white', 0.2, 1e9);
    if (t > tC) stampAt(c, tC, '🟤 CÓRREGO BARRENTO', { top: 160, size: 70, color: '#e0a060' }); }
  else { c.track('julia', [{ t: 0, p: G(-3, -21.5), ry: PI, a: 'lookdown', e2: 'scared', hold: 'light' }]); c.torch([-3, H(-3, -21.5) + 1.4, -21.5], [-2, H(-2, -27), -27], 200);
    pan(c, [-1.0, H(0, -16) + 6.5, -15.5], [-1.5, H(0, -16) + 6.0, -16.5], [-1, H(0, -27), -27]); title(c, '⚠️ UMA RACHADURA', tR + 0.3, { top: 820 }); }
  vig(c, '0,0,20', 0.9);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tM = at(c, 'Mas pra entender'), tV = at(c, 'voltar cinco anos'); c.sfx('whoosh', tV, 0.7);
  hide(c, ['julia']); MT(c, { ...STORM, muddy: 1, crack: 1 });
  c.track('julia', [{ t: 0, p: G(-3, -21.5), ry: 0.3, a: 'think', e2: 'worried', hold: 'light' }]); c.torch([-1.5, H(-1, -19) + 2, -19], [-3, H(-3, -21.5) + 1.5, -21.5], 120);
  if (t < tM) { c.frame('julia', { yaw: 0.2, d: 2.8, h: 1.5, up: 0.05, f: 44, to: { d: 2.3 } }); if (t > at(c, 'o morro pode')) c.chip(960, 140, '⛰️ O MORRO PODE DESCER', 'red', at(c, 'o morro pode'), 1e9); vig(c, '0,0,20', 0.9); }
  else { pan(c, [-2, H(0, -10) + 8, -6], [0, 40, 20], [-3, H(-3, -21.5) + 1, -21.5], [0, 8, -20], 46, tM, c.dur); const k = prog(t, tV - 0.3, c.dur); tint(c, `rgba(255,240,200,${0.5 * k})`); stampAt(c, tV, '⏪ 5 ANOS ANTES', { top: 420, size: 110 }); }
  c.state.fade = prog(t, c.dur - 0.3, c.dur) * 0.6;
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tR = at(c, 'Os rios baixam'), tS = at(c, 'some'); c.sfx('wind', 0, 0.4);
  hide(c, []); c.env('farm', { dead: 1, cycle: 0.5 }); pan(c, [12, 6, 16], [8, 5, 12], [0, 1, 0], [0, 1.2, 0]); tint(c, `rgba(200,120,40,${0.25 + 0.15 * prog(t, 0, c.dur)})`);
  title(c, '☀️ A GRANDE ESTIAGEM', 0.4, { bg: '#c06a1a' }); c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
  if (t > tR) ['🏞️ RIOS BAIXAM', '💧 REPRESAS SECAM'].forEach((s, i) => cardAt(c, tR + i * 1.0, s, { x: 560 + i * 800, y: 300, size: 44, b: '#ff8a3a' }));
  stampAt(c, tS, '🌧️ ❌ CHUVA SUMIU', { top: 690, color: '#ff4d4d' });
};
SHOTS.b05 = (c) => {
  const t = c.t; const tB = at(c, 'O vento úmido'), tC = at(c, 'vira'); c.sfx('wind', 0, 0.4); c.sfx('water', tC, 0.4);
  hide(c, []); MT(c, { mist: 1, rain: t > tC ? 0.5 : 0, tod: 'day' });
  pan(c, [0, 62, 98], [0, 54, 84], [0, 12, -40], [0, 12, -44]);
  if (t < tB) title(c, '🌧️ AINDA CHOVE AQUI', 0.3, { bg: '#2a6ad6' });
  else { const k = clamp((t - tB) / 3.2); const d = (u) => clamp(k * 3 - u);
    c.ui(`<div class="abs" style="left:110px;top:120px;width:760px;height:380px;border-radius:26px;background:rgba(10,14,28,.88);border:5px solid #7ab8ff"><svg viewBox="0 0 760 380" width="760" height="380">
      <rect x="0" y="300" width="300" height="80" fill="#2f6aa0"/><text x="70" y="350" font-size="34" font-weight="900" fill="#fff">MAR</text>
      <path d="M300 380 L520 140 L740 380 Z" fill="#2f6a2a"/><text x="470" y="320" font-size="30" font-weight="900" fill="#fff">SERRA</text>
      <path d="M60 280 C 220 270, 360 260, ${lerp(380, 470, d(0))} ${lerp(250, 130, d(0))}" stroke="#7ad8ff" stroke-width="12" fill="none" stroke-linecap="round" opacity="${d(0) > 0 ? 1 : 0}"/>
      <g opacity="${d(1)}"><ellipse cx="500" cy="80" rx="110" ry="42" fill="#dfe8f0"/><text x="440" y="92" font-size="30" font-weight="900" fill="#333">ESFRIA</text></g>
      <g opacity="${d(2)}">${[0, 1, 2, 3, 4].map(i => `<line x1="${430 + i * 30}" y1="${130 + (t * 120 + i * 37) % 40}" x2="${422 + i * 30}" y2="${150 + (t * 120 + i * 37) % 40}" stroke="#7ab8ff" stroke-width="6"/>`).join('')}</g>
      <text x="40" y="60" font-size="34" font-weight="900" fill="#ffd21f">VENTO ÚMIDO DO MAR</text></svg></div>`); }
  if (t > tC) stampAt(c, tC, '🌧️ CHUVA NA MATA ATLÂNTICA', { top: 800, size: 64, color: '#7ab8ff' });
};
SHOTS.b06 = (c) => {
  const t = c.t; const tM = at(c, 'mais de um milhão'), tD = at(c, 'doze por cento'), tV = at(c, 'Vila Jequitibá'); c.sfx('pop', tM, 0.5); c.sfx('pop', tD, 0.5); c.sfx('tada', tV, 0.5);
  hide(c, []); MT(c, { tod: 'day', mist: 0.4 });
  if (t < tV - 0.6) { pan(c, [-60, 50, 70], [-40, 42, 60], [0, 8, -20], [0, 6, -24]); bigAt(c, tM, '1,1 MILHÃO DE KM²', { size: 100, y: 230, color: '#7aff9a', glow: 'rgba(120,255,150,.5)' });
    if (t > tD) { bigAt(c, tD, 'SÓ ~12% BEM PRESERVADA', { size: 84, y: 420, color: '#ffd21f' }); } }
  else { const k = prog(t, tV - 0.6, c.dur); line(c, 30, -30 + 12 * k, -3.5, -4 + 12 * k, -2.5, { ry: PI / 2, a: 'walk', j: 0.4, e: 'happy' }); line(c, 18, -30 + 10 * k, -1.5, -10 + 10 * k, -1.2, { i0: 30, ry: PI / 2, a: 'walk', j: 0.4, e: 'happy', s: 0.8 });
    pan(c, [12, 6, 6], [9, 5.5, 4], [-8, 1.5, -3], [-5, 1.5, -3], 46, tV - 0.6, c.dur); title(c, '🌳 VILA JEQUITIBÁ', tV, { bg: '#2f8a3a' }); }
};
SHOTS.b07 = (c) => {
  const t = c.t; const tL = at(c, 'O Seu Lourenço'), tB = at(c, 'A doutora Beatriz'), tP = at(c, 'E o Lipe'), tM = at(c, 'mico-leão'); c.sfx('footsteps', 0.2, 0.3);
  hide(c, ['julia', 'lourenco', 'bia', 'lipe']); MT(c, { tod: 'day' });
  c.track('julia', [{ t: 0, p: G(-4, -3), ry: 0.2, a: 'wave', e2: 'happy', hold: 'book' }]);
  c.track('lourenco', [{ t: 0, p: G(-1.5, -3.3), ry: 0, a: 'idle', e2: 'happy', hold: 'bag' }]);
  c.track('bia', [{ t: 0, p: G(1, -3.2), ry: -0.1, a: 'idle', e2: 'happy', hold: 'bag' }]);
  c.track('lipe', [{ t: 0, p: G(3, -3), ry: -0.3, a: t > tM ? 'point' : 'idle', e2: 'happy' }]);
  const mk = (n) => ({ yaw: 0, d: 3.0, h: 1.4, up: 0.05, f: 42 });
  cuts(c, [
    [0, () => { c.frame('julia', { ...mk(), to: { d: 2.6 } }); c.chip(1450, 430, 'JÚLIA, 32 — GEÓLOGA', 'blue', 0.3, 1e9); c.chip(1450, 510, '⛰️ ESTUDA ENCOSTAS', 'white', 1.6, 1e9); }],
    [tL - 0.1, () => { c.frame('lourenco', { ...mk(), yaw: 0.3, to: { d: 2.6 } }); c.chip(1450, 430, 'SEU LOURENÇO — MATEIRO', 'green', tL, 1e9); c.chip(1450, 510, '🌳 CONHECE CADA ÁRVORE', 'white', tL + 1.2, 1e9); }],
    [tB - 0.1, () => { c.frame('bia', { ...mk(), yaw: -0.2, to: { d: 2.6 } }); c.chip(1450, 430, 'DRA. BEATRIZ — MÉDICA', 'red', tB, 1e9); }],
    [tP - 0.1, () => { c.frame('lipe', { yaw: -0.2, d: 2.3, h: 1.0, up: 0.05, f: 42, to: { d: 2.0 } }); c.chip(1450, 430, 'LIPE, 9 ANOS', 'gold', tP, 1e9); }],
  ]);
  if (t > tM) { const s = shoulder(c, 'lipe', 0.95); c.env('mata', { tod: 'day', micos: s }); c.chip(1450, 510, '🐒 + UM MICO-LEÃO-DOURADO', 'gold', tM, 1e9); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tD = at(c, 'duzentos'), tQ = at(c, 'quatro mil'), tF = at(c, 'Faísca'); c.sfx('pop', tD, 0.5); c.sfx('tada', tQ, 0.5);
  hide(c, ['lipe']); c.track('lipe', [{ t: 0, p: G(6, -13.5), ry: PI + 0.3, a: 'lookup', e2: 'happy' }]);
  if (t < tD - 0.2) { MT(c, { tod: 'day', micos: shoulder(c, 'lipe', 0.95) }); c.frame('lipe', { yaw: 0.6, d: 2.0, h: 1.0, up: 0.05, f: 42, to: { d: 1.7 } }); title(c, '🐒 FAÍSCA', tF, { bg: '#e07a1a' }); }
  else { MT(c, { tod: 'day', micos: { x: 6, y: 0.2, z: -16.5, n: t > tQ ? 14 : 2, r: t > tQ ? 3.5 : 0.6, s: 0.9 } });
    pan(c, [6.5, 2.4, -9.0], [6.3, 2.2, -10.0], [6, 0.8, -16], [6, 0.8, -16]);
    bigAt(c, tD, 'ANOS 1970: ~200', { size: 96, y: 160, color: '#ff6b6b', glow: 'rgba(255,90,90,.5)' }); if (t > tQ) bigAt(c, tQ, '2023: ~4.800', { size: 110, y: 330, color: '#7aff9a', glow: 'rgba(120,255,150,.5)' }); }
};

// ================= VANTAGENS =================
SHOTS.b09 = (c) => {
  const t = c.t; const tB = at(c, 'No sul da Bahia'); c.sfx('crickets', 0, 0.3);
  hide(c, ['lourenco', 'lipe']); MT(c, { tod: 'day', micos: { x: -32.8, y: H(-32.8, -15.4) + 0.62, z: -15.4, n: 1, r: 0, s: 0.75 } });
  c.track('lourenco', [{ t: 0, p: G(-34, -15.5), ry: PI - 0.2, a: 'pointup', e2: 'happy' }]); c.track('lipe', [{ t: 0, p: G(-32.5, -15.2), ry: PI + 0.3, a: 'lookup', e2: 'surprised' }]);
  if (t < tB - 0.1) { if (t < 2.4) c.frame([-33.3, H(-33.3, -15.4), -15.4], { yaw: 0.35, d: 4.4, h: 1.3, up: 0.1, f: 44, to: { d: 3.9 } }); else pan(c, [-30.5, 2.6, -10.0], [-31, 3.2, -11.0], [-34, 5.5, -24], [-34, 7, -26], 46, 2.4, tB); cardAt(c, 0.6, '🌿 ~21 MIL ESPÉCIES<br><span style="font-size:36px;color:#9fe0a8">de plantas e fungos catalogadas</span>', { y: 120 }); }
  else { pan(c, [-38, 12, -6], [-36, 16, -8], [-30, 6, -34], [-30, 8, -38], 46, tB - 0.1, c.dur); bigAt(c, at(c, 'quatrocentas'), '~450 ESPÉCIES DE ÁRVORE', { size: 92, y: 200, color: '#7aff9a', glow: 'rgba(120,255,150,.5)' }); cardAt(c, at(c, 'num único'), '📏 EM 1 HECTARE (UNA, BA)', { y: 380, size: 46 }); }
};
SHOTS.b10 = (c) => {
  const t = c.t; const tD = at(c, 'a mata é a despensa'); c.sfx('rustle', 0.2, 0.5);
  hide(c, ['lourenco', 'lipe']); c.track('lourenco', [{ t: 0, p: G(-16, -13.2), ry: 0.35, a: t < tD ? 'carryidle' : 'talk', e2: 'happy', hold: 'bag' }]); c.track('lipe', [{ t: 0, p: G(-14.4, -12.8), ry: -0.4, a: 'idle', e2: 'happy' }]);
  MT(c, { tod: 'day', micos: shoulder(c, 'lipe', 0.95) });
  c.frame([-15.2, H(-15.2, -13), -13], { yaw: 0, d: 4.4, h: 1.2, up: 0.1, f: 44, to: { d: 3.9 } });
  ['🟣 JUÇARA', '🍌 BANANA', '🥔 MANDIOCA', '🐟 PEIXE'].forEach((s, i) => { const t0 = 0.6 + i * 0.9; cardAt(c, t0, s, { x: 330 + i * 420, y: 90, size: 42 }); });
  if (t > tD) stampAt(c, tD, 'A MATA É A DESPENSA', { top: 760, color: '#7aff9a' });
};
SHOTS.b11 = (c) => {
  const t = c.t; const tN = at(c, 'E as nascentes'); c.sfx('water', 0, 0.5);
  hide(c, ['bia', 'julia']); MT(c, { tod: 'day' });
  c.track('bia', [{ t: 0, p: G(25.4, -15.6), ry: -PI / 2 + 0.3, a: 'crouch', e2: 'happy', hold: 'bottle' }]); c.track('julia', [{ t: 0, p: G(26.2, -14.0), ry: -PI / 2 + 0.6, a: 'idle', e2: 'happy', hold: 'cup' }]);
  if (t < tN - 0.1) { creekCam(c); cardAt(c, 0.5, '💧 ~70% DOS BRASILEIROS<br><span style="font-size:36px;color:#9fd8ff">vivem na Mata Atlântica</span>', { y: 110, b: '#7ab8ff' }); }
  else { pan(c, [10, 22, 4], [12, 24, 0], [25, H(25, -34) + 1, -34], [25, H(25, -40) + 1, -40], 46, tN - 0.1, c.dur); title(c, '🌳💧 NASCENTE DEBAIXO DAS ÁRVORES', at(c, 'debaixo'), { bg: '#2a6ad6', size: 60 }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tE = at(c, 'esponja'), tC = at(c, 'Por isso');
  hide(c, []); MT(c, { tod: 'day', rain: t > tE ? 0.4 : 0, mist: 0.3 });
  pan(c, [30, 14, 4], [24, 16, -2], [0, 14, -40], [0, 16, -44]);
  cardAt(c, 0.4, '🌳 RAÍZES = UMA REDE QUE SEGURA A TERRA', { y: 110, size: 46 });
  if (t > tE) cardAt(c, tE, '🧽 FLORESTA = ESPONJA: GUARDA A CHUVA E SOLTA DEVAGAR', { y: 250, size: 42, b: '#7ab8ff' });
  if (t > tC) stampAt(c, tC, '💧 O CÓRREGO NUNCA SECA', { top: 780, size: 70, color: '#7ab8ff' });
};
SHOTS.b13 = (c) => {
  const t = c.t; const tQ = at(c, 'as quaresmeiras'), tF = at(c, 'E o Faísca'), tB = at(c, 'banana'); c.sfx('cheer', 0.2, 0.4); c.sfx('crackle', 0, 0.4); c.sfx('laugh', tB, 0.5);
  hide(c, ['lipe', 'lourenco']); MT(c, { tod: 'dusk', lamp: 1, flower: 1, micos: t > tF ? { x: lerp(1.4, 3.6, prog(t, tF, tF + 1.5)), y: 0.2, z: -1.0, n: 1, r: 0, s: 0.8 } : null });
  const F = c.PROPS.fire; F.visible = true; F.position.set(-4, H(-4, -3), -3); F.scale.setScalar(0.9); F.userData.flames.forEach((m, i) => m.scale.y = 1 + 0.25 * Math.sin(t * 11 + i)); c.glow([-4, 1.2, -2.6], 0xff8a2a, 20);
  for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + t * 0.4; const x = -4 + Math.cos(a) * 4.2, z = -3 + Math.sin(a) * 3.0; c.mini(i, { p: G(x, z), ry: a + PI, a: 'dance', e: 'happy', s: i % 4 ? 0.95 : 0.62 }); }
  c.track('lipe', [{ t: 0, p: G(1.6, -1.8), ry: 0.6, a: t > tB ? 'point' : 'clap', e2: t > tB ? 'surprised' : 'happy' }]); c.track('lourenco', [{ t: 0, p: G(2.6, -2.2), ry: -0.5, a: t > tB ? 'shrug' : 'clap', e2: 'happy' }]);
  c.ui(`<svg class="abs" style="left:0;top:0" width="1920" height="140">${[0, 1].map(r => Array.from({ length: 26 }, (_, i) => `<path d="M${i * 76 + r * 38} ${8 + r * 46} l38 0 l-19 36 z" fill="${['#e63946', '#ffd21f', '#2a9d8f', '#3a86ff', '#ff8a1a'][(i + r) % 5]}"/>`).join('')).join('')}<path d="M0 8 L1920 8 M0 54 L1920 54" stroke="#fff" stroke-width="2"/></svg>`);
  if (t < tQ) { pan(c, [8, 5.5, -1], [6.5, 5, -1.5], [-4, 1.2, -3]); title(c, '🎉 FESTA JUNINA', 0.3, { top: 150, bg: '#e07a1a' }); }
  else if (t < tF - 0.1) { pan(c, [8, 6, 10], [6, 9, 8], [0, 12, -40], [0, 14, -44], 46, tQ, tF); cardAt(c, tQ, '💜 QUARESMEIRAS FLORINDO', { y: 160, size: 46, b: '#c08aff' }); }
  else { pan(c, [4.5, 2.2, 3.2], [4.0, 2.0, 2.6], [2.4, 0.8, -1.4], [2.6, 0.8, -1.4], 46, tF - 0.1, c.dur); if (t > tB) stampAt(c, tB, '🍌 LADRÃO DE BANANA!', { top: 180, size: 76 }); }
};

// ================= PREÇO =================
SHOTS.b14 = (c) => {
  const t = c.t; const tR = at(c, 'roupa que não seca'), tM = at(c, 'mosquito'), tF = at(c, 'Entre dois mil'), tV = at(c, 'vacina'); c.sfx('buzz', tM, 0.5);
  hide(c, ['bia', 'lipe']); MT(c, { tod: 'day', mist: 0.8 });
  if (t < tF - 0.1) { pan(c, [8, 3, 2.0], [6.5, 2.8, 1.2], [0, 2, -8]); tint(c, 'rgba(120,140,120,.18)');
    ['👕 ROUPA QUE NÃO SECA', '🟢 MOFO NA PAREDE', '🦟 MOSQUITO'].forEach((s, i) => cardAt(c, [tR, at(c, 'mofo'), tM][i], s, { x: 380 + i * 580, y: 100, size: 42, b: i === 2 ? '#ff4d4d' : '#9ab090' })); title(c, 'A MATA COBRA', 0.2, { top: 840, size: 64 }); }
  else if (t < tV - 0.4) { MT(c, { tod: 'day', micos: { x: 6, y: 0.2, z: -16.4, n: 3, r: 1.2, s: 0.9 } }); pan(c, [6.5, 2.2, -10.5], [6.3, 2.0, -11.2], [6, 0.6, -16]); cardAt(c, tF + 0.2, '🐒 FEBRE AMARELA (2016–2018)<br><span style="font-size:40px;color:#ffb0b0">matou ~1/3 dos micos-leões</span>', { y: 110, b: '#ff4d4d' }); }
  else { line(c, 14, 2, -3, 20, -3, { ry: -PI / 2, a: 'idle', e: 'neutral', j: 0.1 }); c.track('bia', [{ t: 0, p: G(0.6, -3), ry: PI / 2, a: 'hold', e2: 'happy', hold: 'needle' }]); c.track('lipe', [{ t: 0, p: G(1.9, -2.8), ry: -PI / 2 - 0.3, a: 'idle', e2: 'scared' }]);
    c.frame('bia', { yaw: 0.9, d: 4.2, h: 1.4, up: 0.1, f: 44, t0: tV - 0.4, to: { d: 3.7 } }); title(c, '💉 VACINA PRA VILA INTEIRA', tV, { bg: '#2f8a3a', size: 64 }); }
};
SHOTS.b15 = (c) => {
  const t = c.t; const tA = at(c, 'falta lugar'), tD = at(c, 'derrubar'), tB = at(c, 'bananal'); c.sfx('crash', tD + 0.6, 0.4); c.sfx('crash', tD + 1.6, 0.4);
  hide(c, []); const cut = ease.io(prog(t, tD, tB + 0.8)); MT(c, { tod: 'day', cut, more: t > tA ? 1 : 0 });
  if (t < tD - 0.1) { street(c, 30); pan(c, [-36, 18, 22], [-30, 16, 18], [0, 1, -3], [0, 1, -3]); if (t > tA) cardAt(c, tA, '🏘️ VILA CRESCE • FALTA LUGAR PRA PLANTAR', { y: 110, size: 44 }); }
  else { pan(c, [2, 12, 12], [0, 13, 8], [0, 10, -36], [0, 11, -38], 46, tD - 0.1, c.dur); if (t > at(c, 'no terceiro')) c.chip(960, 110, '📅 3º ANO', 'white', at(c, 'no terceiro'), 1e9); if (t > tB) stampAt(c, tB, '🍌 BANANAL NO MORRO', { top: 760 }); }
};
SHOTS.b16 = (c) => {
  const t = c.t; const tB = at(c, 'Mas o bananal'), tN = at(c, 'E por dois anos');
  hide(c, ['julia', 'lourenco']); MT(c, { tod: 'day', cut: 1 });
  c.track('julia', [{ t: 0, p: G(-4, -23), ry: 0.9, a: 'point', e2: 'worried' }]); c.track('lourenco', [{ t: 0, p: G(-2.4, -22.2), ry: -2.2, a: t > tB ? 'shrug' : 'idle', e2: 'neutral', hold: 'bag' }]);
  if (t < tN - 0.1) { c.frame([-3.2, H(-3.2, -22.6), -22.6], { yaw: 0.3, d: 4.6, h: 1.6, up: 0.2, f: 44, to: { d: 4.0 } }); cardAt(c, 0.4, '🌳➖ = ⛰️ SEM RAIZ', { y: 110, size: 56, b: '#ff4d4d' }); }
  else { pan(c, [20, 22, 18], [16, 20, 14], [0, 8, -30], [0, 8, -30], 46, tN - 0.1, c.dur); stampAt(c, at(c, 'nada acontece'), '2 ANOS: NADA ACONTECE ☀️', { top: 740, size: 74, color: '#7aff9a' }); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); c.sfx('click', tI + 0.9, 0.8); c.sfx('ding', tI + 0.95, 0.6);
  hide(c, ['julia', 'lourenco', 'bia', 'lipe']); MT(c, { tod: 'day', cut: 1, micos: { x: 3.0, y: 0.2, z: -2.4, n: 1, r: 0, s: 0.8 } });
  c.track('julia', [{ t: 0, p: G(-2.2, -3), ry: 0.15, a: 'wave', e2: 'happy' }]); c.track('lourenco', [{ t: 0, p: G(-0.5, -3.2), ry: 0, a: 'clap', e2: 'happy' }]);
  c.track('bia', [{ t: 0, p: G(1.1, -3.1), ry: -0.1, a: 'wave', e2: 'happy' }]); c.track('lipe', [{ t: 0, p: G(2.4, -2.8), ry: -0.2, a: 'dance', e2: 'happy' }]);
  pan(c, [0.2, 1.6, 2.6], [0.2, 1.6, 2.0], [0.2, 1.1, -3]); subBtn(c, tI);
};

// ================= O PORÉM =================
SHOTS.b18 = (c) => {
  const t = c.t; const tN = at(c, 'Na serra'), tQ = at(c, 'Quando chove'), tF = at(c, 'Foi assim'); c.sfx('dramatic', 0.1, 0.6);
  hide(c, []); MT(c, { tod: 'dusk', cut: 1, rain: t > tQ ? 0.6 : 0, mist: 0.5 });
  if (t < tF - 0.1) { pan(c, [24, 12, 2], [20, 14, -4], [0, 10, -36], [0, 12, -40]); title(c, 'SÓ QUE TEM UM PORÉM', 0.2, { size: 80 });
    if (t > tN) { const w = clamp((t - tQ) / 2.5);
      c.ui(`<div class="abs" style="left:520px;top:540px;width:880px;height:330px;border-radius:26px;background:rgba(10,14,28,.9);border:5px solid #ffd21f"><svg viewBox="0 0 880 330" width="880" height="330">
        <path d="M40 300 L840 60 L840 330 L40 330 Z" fill="#7a7a72"/><text x="600" y="270" font-size="34" font-weight="900" fill="#fff">ROCHA LISA</text>
        <g transform="translate(${-w * 90},${w * 27})"><path d="M40 300 L840 60 L840 20 L40 262 Z" fill="${w > 0 ? '#7a5a34' : '#8a6a3a'}"/><text x="200" y="${232}" font-size="30" font-weight="900" fill="#fff" transform="rotate(-16 200 232)">TERRA FINA ${w > 0.3 ? '(ENCHARCADA)' : ''}</text></g>
        ${w > 0 ? [0, 1, 2, 3, 4, 5].map(i => `<line x1="${200 + i * 110}" y1="${(t * 200 + i * 40) % 60}" x2="${190 + i * 110}" y2="${20 + (t * 200 + i * 40) % 60}" stroke="#7ab8ff" stroke-width="6"/>`).join('') : ''}</svg></div>`); } }
  else { pan(c, [-10, 30, 40], [-6, 28, 34], [0, 8, -20]); tint(c, 'rgba(0,0,0,.35)'); cardAt(c, tF, 'REGIÃO SERRANA DO RIO • 2011', { y: 330, size: 56, b: '#ffffff' }); bigAt(c, at(c, 'mais de novecentas'), '+900 MORTES', { y: 520, size: 120, color: '#ff6b6b', glow: 'rgba(255,90,90,.5)' }); }
};
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'porta que emperra'), tA = at(c, 'árvore e poste'), tB = at(c, 'água barrenta'), tS = at(c, 'E combina'), tC = at(c, 'o sino'); c.sfx('ding', tC + 0.2, 0.6); c.sfx('ding', tC + 0.9, 0.6);
  hide(c, ['julia']); MT(c, { tod: 'day', cut: 1, crack: 1, lean: t > tA - 0.2 ? 1 : 0, muddy: t > tB - 0.2 && t < tS ? 1 : 0, bell: t > tC ? 1 : 0 });
  const sign = (i, txt) => cardAt(c, [0.8, tP, tA, tB][i], txt, { x: 300 + i * 440, y: 70, size: 34, b: '#ffd21f' });
  ['🧱 TRINCA', '🚪 PORTA EMPERRA', '🌳 POSTE ENTORTA', '🟤 ÁGUA BARRENTA'].forEach((s, i) => { if (t < tS) sign(i, s); });
  c.track('julia', [{ t: 0, p: G(-12.4, -6.8), ry: PI - 0.4, a: 'point', e2: 'neutral', hold: 'book' }]);
  cuts(c, [
    [0, (a, b) => pan(c, [-7.6, 2.0, -4.8], [-8.0, 1.9, -5.4], [-10.6, 1.5, -9], [-10.6, 1.5, -9], 44, a, b)],
    [tP - 0.1, (a, b) => pan(c, [-11.6, 1.7, -5.6], [-11.4, 1.6, -6.0], [-11.1, 1.0, -9], [-11.1, 1.0, -9], 44, a, b)],
    [tA - 0.1, (a, b) => pan(c, [-3, H(-3, -18) + 5.5, -17.5], [-3.5, H(-3, -18) + 5.6, -18.2], [-8, H(-8, -26) + 3, -26], [-8, H(-8, -26) + 3, -26], 44, a, b)],
    [tB - 0.1, (a, b) => { c.track('julia', CREEKP('worried')); creekCam(c, a, b); }],
    [tS - 0.1, (a, b) => { pan(c, [-25, 7, 11], [-26, 7.5, 10], [-34.4, 8.5, 4], null, 44, a, b); title(c, '🔔 SE O MORRO DER SINAL: SINO!', tC, { bg: '#c08a1a', size: 64 }); }],
  ]);
};

// ================= CLÍMAX =================
SHOTS.b20 = (c) => {
  const t = c.t; const tP = at(c, 'para de correr'), tL = at(c, 'O Seu Lourenço'); c.sfx('water', 0, 0.5); flashAt(c, [0.8, tL + 1.0]);
  hide(c, ['lourenco']); MT(c, { ...STORM, muddy: 1, dryCreek: t > tP + 0.2 });
  c.track('lourenco', CREEKP(t < tP ? 'worried' : 'scared', t < tP ? 'lookdown' : 'think')); c.torch([25.2, H(25, -14.8) + 1.4, -14.6], [CRX(-15.5), H(CRX(-15.5), -15.5), -15.5], 160);
  if (t < tL - 0.1) { title(c, 'AGORA, ACONTECEU', 0.2, { size: 70 }); creekCam(c); if (t > tP) stampAt(c, tP + 0.2, '❌ O CÓRREGO PAROU', { top: 760, color: '#ff4d4d' }); }
  else { pan(c, [12, 24, -4], [13, 27, -8], [25, H(25, -44) + 1, -44], [25, H(25, -50) + 1, -50], 46, tL - 0.1, c.dur); cardAt(c, at(c, 'lá em cima'), '⛰️ LÁ EM CIMA, A TERRA REPRESOU A ÁGUA', { y: 120, size: 46, b: '#ff4d4d' }); }
  vig(c, '0,0,20', 0.9);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tT = at(c, 'A trinca'), tP = at(c, 'O poste'), tE = at(c, 'estalos'); c.sfx('footsteps', 0, 0.4); c.sfx('crackle', tE, 0.7); c.sfx('crash', tE + 0.8, 0.35); flashAt(c, [tP + 0.3]);
  hide(c, ['julia']); MT(c, { ...STORM, muddy: 1, dryCreek: true, crack: 1, lean: ease.io(prog(t, tP - 0.3, tP + 0.8)) });
  c.track('julia', [{ t: 0, p: G(-3, -19.5), ry: PI, a: 'walk', e2: 'worried', hold: 'light' }, { t: tT, p: G(-3, -22.5), ry: PI, a: 'lookdown', e2: 'scared', hold: 'light' }, { t: tP, p: G(-3.4, -22.8), ry: PI + 0.6, a: 'lookdown', e2: 'scared', hold: 'light' }]);
  const J = c.pos('julia'); c.torch([J.x, J.y + 1.4, J.z], t < tP ? [-2, H(-2, -27), -27] : [-8, H(-8, -26) + 3, -26], 220);
  if (t < tP - 0.1) { pan(c, [0.5, H(0, -16) + 4.5, -15.5], [0.2, H(0, -18) + 5, -18.0], [-3, H(-3, -26) + 0.5, -26]); if (t > tT) cardAt(c, tT, '🧱 A TRINCA CRESCEU', { y: 110, size: 46, b: '#ff4d4d' }); }
  else { pan(c, [-1.0, H(-1, -19) + 4.6, -18.5], [-1.4, H(-1, -19) + 4.6, -19.2], [-6, H(-6, -24) + 1.5, -24.5], null, 46, tP - 0.1, c.dur); cardAt(c, tP, '⚡ O POSTE ENTORTOU', { y: 110, size: 46, b: '#ff4d4d' }); if (t > tE) { c.shake(0.05); stampAt(c, tE, '💥 ESTALOS NO MORRO', { top: 760, color: '#ff4d4d' }); } }
  vig(c, '0,0,20', 1);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tD = at(c, 'Duas da manhã'), tT = at(c, 'Todo mundo'); for (let k = 0; k < 7; k++) c.sfx('ding', 1.0 + k * 0.8, 0.7);
  hide(c, ['julia']); MT(c, { ...STORM, crack: 1, lean: 1, bell: t > 0.9 ? 1 : 0 });
  if (t < tD - 0.1) { c.track('julia', [{ t: 0, p: G(-24, -3), ry: -PI / 2, a: 'run', e2: 'scared', hold: 'light' }, { t: tD, p: G(-31.5, 2.5), ry: -PI / 2 - 0.4, a: 'run', e2: 'scared', hold: 'light' }]); c.frame('julia', { yaw: -0.9, d: 4.5, h: 1.3, up: 0.3, f: 46 }); }
  else { c.track('julia', [{ t: 0, p: G(-32.4, 3.0), ry: -PI / 2, a: 'pointup', e2: 'scared' }]); pan(c, [-24, 7.5, 11], [-25, 8, 10], [-34.4, 8.2, 4], null, 44, tD - 0.1, c.dur); title(c, '🔔 TODO MUNDO PRA CAPELA!', tT, { size: 68 }); c.chip(1700, 950, '🕑 2:00', 'white', tD, 1e9); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tL = at(c, 'O Lipe'), tC = at(c, 'Cento e quarenta'), tF = at(c, 'falta'), tS = at(c, 'O Seu Lourenço voltou'); c.sfx('footsteps', 0, 0.5); c.sfx('heartbeat', tF, 0.6);
  hide(c, ['bia', 'lipe', 'lourenco']); MT(c, { ...STORM, crack: 1, lean: 1, bell: 0.4 });
  if (t < tS - 0.1) {
    const n = Math.round(lerp(40, 60, prog(t, 0, tF))); crowdChapel(c, n, { a: (i) => i % 7 === 0 ? 'walk' : 'idle' });
    c.track('bia', [{ t: 0, p: G(-31.6, 3.4), ry: PI / 2 + 0.6, a: 'write', e2: t < tF ? 'worried' : 'scared', hold: 'paper' }]);
    c.track('lipe', [{ t: 0, p: G(-24, 1.5), ry: -PI / 2, a: 'walk', e2: 'worried' }, { t: tC, p: G(-28.5, 2.6), ry: -PI / 2, a: 'walk', e2: 'worried' }]);
    c.mini(110, { p: (() => { const L = c.pos('lipe'); return [L.x - 0.7, L.y, L.z + 0.4]; })(), ry: -PI / 2, a: 'walk', e: 'tired', s: 0.9 });
    if (t < tL - 0.1) c.frame('bia', { yaw: 0, d: 3.2, h: 1.5, up: 0.05, f: 44, to: { d: 2.8 } }); else pan(c, [-20, 4.5, 8], [-21, 4.5, 7.5], [-29, 2.0, 3], null, 46, tL - 0.1, tS);
    if (t > tC) { const k = Math.min(149, Math.round(lerp(120, 149, prog(t, tC, tF - 0.2)))); bigAt(c, tC, `${k} / 150`, { y: 200, size: 130, color: t > tF ? '#ff6b6b' : '#ffd21f' }); }
    if (t > tF) stampAt(c, tF, 'FALTA UM!', { top: 760, color: '#ff4d4d' });
  } else { c.track('lourenco', [{ t: 0, p: G(LDOOR[0], LDOOR[1]), ry: PI, a: 'walk', e2: 'worried', hold: 'light' }, { t: c.dur, p: G(LDOOR[0], LDOOR[1] - 0.6), ry: PI, a: 'walk', e2: 'worried', hold: 'light' }]);
    pan(c, [2.5, 2.6, -3], [2.0, 2.5, -3.6], [-1.1, 1.4, -9]); cardAt(c, tS, '🐒 VOLTOU PRA BUSCAR O FAÍSCA', { y: 110, size: 50, b: '#e07a1a' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tD = at(c, 'desce'), tL = at(c, 'Lama'); c.sfx('crash', tD, 0.9); c.sfx('boom', tD + 0.3, 0.8); c.sfx('crash', tL, 0.6); flashAt(c, [tD + 0.15, tL + 0.3]);
  const sl = ease.io(prog(t, tD - 0.3, c.dur)) * 1.05; hide(c, ['lourenco']); MT(c, { ...STORM, crack: 1, lean: 1, slide: sl * 0.7 });
  c.track('lourenco', [{ t: 0, p: G(-1.1, -8.4), ry: 0.2, a: 'walk', e2: 'worried' }, { t: 1.0, p: G(-1.6, -4.5), ry: -PI / 2 + 0.3, a: 'run', e2: 'scared' }, { t: c.dur, p: G(-12, -2.2), ry: -PI / 2, a: 'run', e2: 'scared' }]);
  const L = c.pos('lourenco'); const r = c.CH.lourenco.root.rotation.y; MT(c, { ...STORM, crack: 1, lean: 1, slide: sl * 0.7, micos: { x: L.x - Math.cos(r) * 0.3, y: L.y + 1.5, z: L.z + Math.sin(r) * 0.3, n: 1, r: 0, s: 0.75 } });
  if (t < tD - 0.1) { c.frame('lourenco', { yaw: -0.5, d: 3.4, h: 1.5, up: 0.1, f: 44 }); title(c, '🐒 O FAÍSCA NO OMBRO', 0.3, { bg: '#e07a1a', size: 60 }); }
  else { pan(c, [-22, 10, 8], [-23, 11, 9], [-2, 8, -28], [-2, 6, -22], 46, tD - 0.1, c.dur); c.shake(0.08); stampAt(c, tD, '⛰️ O MORRO DESCEU', { top: 160, size: 96, color: '#ff4d4d' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b25 = (c) => {
  const t = c.t; const tQ = at(c, 'Quando o barulho'), tN = at(c, 'Ninguém'); c.sfx('crash', 0, 0.5); c.sfx('cheer', tN, 0.6);
  hide(c, ['bia', 'lourenco', 'lipe', 'julia']); MT(c, { ...STORM, rain: t < tQ ? 1 : 0.5, crack: 1, lean: 1, slide: lerp(0.74, 1, ease.oo(prog(t, 0, 2.0))) });
  if (t < tQ - 0.1) { pan(c, [24, 18, 10], [20, 16, 8], [0, 2, -10], [0, 2, -10]); if (t > 0.6) cardAt(c, 0.6, '🏚️ 3 CASAS ENGOLIDAS', { y: 110, size: 48, b: '#ff4d4d' }); if (t > at(c, 'para no meio')) stampAt(c, at(c, 'para no meio'), 'A LAMA PAROU NA RUA', { top: 760, size: 70 }); }
  else { crowdChapel(c, 60, { a: (i) => i % 3 ? 'hug' : (t > tN ? 'cheer' : 'idle'), e: t > tN ? 'happy' : 'worried' });
    c.track('bia', [{ t: 0, p: G(-29.0, 2.9), ry: PI - 0.2, a: t > tN ? 'cheer' : 'write', e2: t > tN ? 'happy' : 'worried', hold: t > tN ? null : 'paper' }]);
    c.track('lourenco', [{ t: 0, p: G(-31.6, 2.6), ry: PI + 0.2, a: 'tired', e2: 'happy' }]); c.track('lipe', [{ t: 0, p: G(-30.6, 1.9), ry: PI, a: 'hug', e2: 'happy' }]); c.track('julia', [{ t: 0, p: G(-30.2, 3.2), ry: PI - 0.1, a: 'idle', e2: 'happy' }]);
    const L = c.pos('lourenco'); MT(c, { ...STORM, rain: 0.5, crack: 1, lean: 1, slide: 1, micos: { x: L.x + 0.3, y: L.y + 1.5, z: L.z, n: 1, r: 0, s: 0.75 } });
    pan(c, [-29.5, H(-30, -3) + 3.6, -4.5], [-29.8, H(-30, -3) + 3.4, -3.6], [-30.4, H(-30.4, 4) + 1.1, 4.0], null, 44, tQ - 0.1, c.dur);
    bigAt(c, tQ + 0.6, '150 / 150', { y: 200, size: 130, color: '#7aff9a', glow: 'rgba(120,255,150,.5)' }); if (t > tN) stampAt(c, tN, 'NINGUÉM FICOU PRA TRÁS 💚', { top: 760, size: 72, color: '#7aff9a' }); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b26 = (c) => {
  const t = c.t; const tJ = at(c, 'A Júlia explica'), tP = at(c, 'plantar ela'); c.sfx('rustle', 0.3, 0.5);
  hide(c, ['julia', 'lipe']); MT(c, { tod: 'day', cut: 1, slide: 1, regrow: lerp(0.1, 0.2, prog(t, 0, c.dur)) });
  const R = seeded(4); for (let i = 0; i < 34; i++) { const x = -13 + R() * 26, z = -21 - R() * 26; if (Math.hypot(x + 1.5, z + 21) < 4.5) continue; c.mini(i, { p: G(x, z, Math.abs(x) < 11 ? 1.65 : 0), ry: R() * 6, a: i % 3 ? 'crouch' : 'carry', e: 'happy', s: i % 5 ? 0.95 : 0.62 }); }
  c.track('julia', [{ t: 0, p: G(-2, -22, 1.65), ry: 0.4, a: t > tJ ? 'talk' : 'crouch', e2: 'happy' }]); c.track('lipe', [{ t: 0, p: G(-0.8, -21.6, 1.65), ry: -0.6, a: 'crouch', e2: 'happy' }]);
  if (t < tJ - 0.1) { pan(c, [14, H(0, -16) + 10, -10], [10, H(0, -16) + 12, -12], [0, H(0, -30), -32], [0, H(0, -32), -34]); cardAt(c, 0.6, '🌱 JUÇARA • INGÁ • JEQUITIBÁ', { y: 110, size: 50 }); }
  else { c.frame('julia', { yaw: 0.2, d: 3.0, h: 1.4, up: 0.1, f: 44, to: { d: 2.6 } }); if (t > tP) stampAt(c, tP, '🌳 PLANTAR A MATA DE VOLTA', { top: 160, size: 76, color: '#7aff9a' }); }
};

// ================= FINAL =================
SHOTS.b27 = (c) => {
  const t = c.t; const tC = at(c, 'O córrego volta'), tF = at(c, 'A chuva forte'), tP = at(c, 'fica parado'); c.sfx('twinkle', 0.3, 0.4);
  hide(c, []); const st = t > tF; MT(c, { tod: st ? 'storm' : 'day', rain: st ? 1 : 0, cut: 1, regrow: ease.io(prog(t, 0, tC)), lamp: st ? 1 : 0, more: 1 });
  if (t < tF - 0.1) { pan(c, [26, 20, 14], [20, 22, 8], [0, 8, -30], [0, 10, -34]); c.chip(960, 110, '⏩ ANOS DEPOIS', 'white', 0.2, 1e9); if (t > tC) cardAt(c, tC, '💧 CÓRREGO TRANSPARENTE', { y: 200, size: 46, b: '#7ab8ff' }); }
  else { pan(c, [8, 6, 4], [6, 8, 0], [0, 10, -34], [0, 12, -38], 46, tF - 0.1, c.dur); flashAt(c, [tF + 0.6]); if (t > tP) stampAt(c, tP, '⛰️ O MORRO FICA PARADO', { top: 740, color: '#7aff9a' }); }
};
SHOTS.b28 = (c) => {
  const t = c.t; const tR = at(c, 'o rádio'), tM = at(c, 'Mas quase ninguém'), tL = at(c, 'E o Lipe'); c.sfx('radio', tR, 0.5); c.sfx('cheer', tM, 0.3);
  hide(c, ['lipev', 'julia']); MT(c, { tod: 'day', cut: 1, regrow: 1, more: 1, flower: 1, micos: t > tL ? { x: -5, y: 0.2, z: -16.6, n: 14, r: 2.8, s: 0.9 } : null });
  if (t < tL - 0.1) { line(c, 10, 6, -5.2, 16, -5.6, { ry: PI / 2, a: 'walk', j: 0.3, e: 'happy' }); c.track('julia', [{ t: 0, p: G(-1, -3), ry: 0.2, a: 'phone', e2: 'happy', hold: 'phone' }]); c.frame('julia', { yaw: 0.3, d: 3.4, h: 1.4, up: 0.1, f: 44, to: { d: 3.0 } });
    cardAt(c, tR, '📻 A CHUVA VOLTOU PROS CONTINENTES', { y: 110, size: 48, b: '#7ab8ff' }); if (t > tM) stampAt(c, tM, 'QUASE NINGUÉM VAI EMBORA', { top: 760, size: 72 }); }
  else { c.track('lipev', [{ t: 0, p: G(-4.6, -14.0), ry: 0.3, a: 'crouch', e2: 'happy' }]); pan(c, [-3.2, 2.6, -8.2], [-3.6, 2.5, -9.0], [-5, 0.9, -15.0]); title(c, '🐒 O LIPE E OS MICOS', tL + 0.3, { bg: '#e07a1a', size: 64 }); }
};
SHOTS.b29 = (c) => {
  const t = c.t; const tR = at(c, 'Recomeçou quando'), tE = at(c, 'É o que segura'); c.sfx('pad', 0, 0.4);
  hide(c, ['julia', 'lourenco', 'bia', 'lipev']); MT(c, { tod: 'dusk', cut: 1, regrow: 1, more: 1, lamp: 1, mist: 0.4 });
  [['julia', -31.6, 1.8], ['lourenco', -31.0, 3.0], ['bia', -31.4, 5.2], ['lipev', -30.6, 6.3]].forEach(([n, x, z]) => c.track(n, [{ t: 0, p: G(x, z), ry: PI / 2 + 0.3, a: 'idle', e2: 'happy' }]));
  if (t < tR) pan(c, [-46, 14, 16], [-44, 13, 14], [-10, 2, -6], [-8, 2, -8]);
  else { pan(c, [0, 30, 36], [0, 34, 40], [0, 6, -24], [0, 8, -26], 46, tR, c.dur); if (t > tE) title(c, 'A FLORESTA SEGURA A VILA DE PÉ', tE, { bg: '#2f8a3a', size: 68 }); }
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.5;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Moraria numa'), tM = at(c, 'me conta onde'), tS = at(c, 'Se inscreve'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6);
  hide(c, ['julia', 'bia', 'lourenco', 'lipe']); c.env('outro');
  const w = t > tS + 1.5;
  [['julia', -3.0, 0.25], ['bia', -1.0, 0.1], ['lourenco', 1.0, -0.1], ['lipe', 3.0, -0.25]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tS - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">VOCÊ MORARIA NUMA VILA NO MEIO DA MATA?</div>`);
    ['SIM 🌳', 'NEM PENSAR 🦟'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#7aff9a', '#ffd21f'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tS - 0.1) subBtn(c, tS);
};
