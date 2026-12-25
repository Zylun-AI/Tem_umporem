// LONGO: "E se a humanidade tivesse que recomeçar nos fiordes da Noruega?" — palito, 1920x1080.
// Cenário novo: 'fiorde' (engine/envs35.js): Vila Cascata na margem z>0 (chão FIO_H), fiorde em z<0, paredão do outro lado em z≈−90 com a PEDRA DO CORVO (FIO_ROCK).
// Morro da Igreja em FIO_HILL (−24, 34), trilha FIO_TRAIL; casas de baixo FIO_LOW (a onda leva), casas novas FIO_HIGH (final). Interior da casa da Marta em FIO_IN (300,0,0).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { FIO_H, FIO_HILL, FIO_LOW, FIO_HIGH, FIO_PIER, FIO_RACK, FIO_ROCK, FIO_IN, FIO_TRAIL } from '/engine/envs35.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  marta: { style: 'palito', ...P0, shirt: 0xe8682a, trim: 0x2a2a3a, shorts: 0x3a4a5a, hair: 'lia', scale: 0.96 },
  arnaldo: { style: 'palito', ...P0, shirt: 0x2a5a9a, trim: 0xffd21f, shorts: 0x3a3a4a, hair: 'old', cap: 0xe8e0d0 },
  fabiana: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, scale: 0.96 },
  lucca: { style: 'palito', ...P0, shirt: 0x2aa04a, trim: 0xffd21f, shorts: 0x3a3a4a, cap: 0xd62828, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;backdrop-filter:sepia(0.8) contrast(1.05);box-shadow:inset 0 0 220px 90px rgba(60,35,10,.5);pointer-events:none"></div>`);
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const flash = (c, t0, col = '255,240,220') => { const k = 1 - prog(c.t, t0, t0 + 0.4); if (c.t > t0 && k > 0) tint(c, `rgba(${col},${0.4 * k})`); };
const FI = (c, p = {}) => c.env('fiorde', p);
const G = (x, z) => [x, FIO_H(x, z), z];
const CG = (x, z, dy) => [x, FIO_H(x, z) + dy, z];
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p: p.length === 2 ? G(p[0], p[1]) : p, ry, a, e2, ...o }]);
const face = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);
const W = (p0, p1, t0, t1, a = 'walk', e2 = 'neutral', o = {}) => { const ry = Math.atan2(p1[0] - p0[0], p1[1] - p0[1]); return [{ t: t0, p: G(...p0), ry, a, e2, ...o }, { t: t1, p: G(...p1), ry, a, e2, ...o }]; };
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) c.mini(i, { p: [0, -60, 0] }); };
// figurantes numa área (x0..x1, z0..z1), olhando pra `look`
const crowdAt = (c, n, x0, x1, z0, z1, look, a = 'idle', e = 'happy', i0 = 0) => { for (let i = 0, j = 0; i < n && j < n * 4; j++) { const u = ((j * 0.7548777 + 0.31) % 1), v = ((j * 0.5698403 + 0.17) % 1); const x = lerp(x0, x1, u), z = lerp(z0, z1, v); if (Math.hypot(x - FIO_HILL[0], z - FIO_HILL[1]) < 6.5) continue; i++; c.mini(i0 + i - 1, { p: G(x, z), ry: Math.atan2(look[0] - x, look[1] - z), a: typeof a === 'function' ? a(i) : a, e, s: i % 5 === 0 ? 0.62 : 0.95 }); } };
// ponto ao longo da trilha (s 0..1)
const TR = (s) => { const n = FIO_TRAIL.length - 1, k = clamp(s, 0, 0.9999) * n, i = Math.floor(k), f = k - i; const a = FIO_TRAIL[i], b = FIO_TRAIL[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; };
const goatsTrail = (s0, n = 12, gap = 0.035, walk = 1) => { const L = []; for (let i = 0; i < n; i++) { const [x, z, ry] = TR(s0 - i * gap); L.push([x + ((i % 3) - 1) * 0.5, z, ry, walk]); } return L; };
const herd = (x, z, n = 10, r = 3, walk = 0, ry = 0) => { const L = []; for (let i = 0; i < n; i++) { const a = i * 2.4, rr = r * Math.sqrt((i + 0.5) / n); L.push([x + Math.cos(a) * rr, z + Math.sin(a) * rr, ry + (walk ? 0 : i * 1.3), walk]); } return L; };
const NIGHT = (o = {}) => Object.assign({ tod: 'storm', rain: 1, waves: 0.4, power: 0, lamp: 0, sensors: 'ok', crack: 0.6 }, o);
const R = FIO_ROCK;
// câmera de longe que mostra a vila e o paredão
const WIDE = (c, t0, t1, d = 0) => pan(c, [30, 14, 40 - d], [24, 13, 36 - d], [0, 30, -80], [2, 32, -80], 50, t0, t1);
// tablet da Marta (HTML)
const tablet = (c, k, alarm, o = {}) => { const pts = []; for (let i = 0; i <= 40; i++) { const x = i / 40; const y = alarm ? (x < 0.6 ? 0.12 + 0.02 * Math.sin(i) : 0.12 + (x - 0.6) ** 2 * 5) : 0.12 + 0.03 * Math.sin(i * 0.7); pts.push(`${30 + x * 560},${330 - Math.min(1, y * k) * 280}`); }
  const col = alarm ? '#ff3b30' : '#30d060'; c.ui(`<div class="abs" style="left:${o.x ?? 1240}px;top:${o.y ?? 150}px;width:640px;height:460px;border-radius:34px;background:#10141c;border:12px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6)"><div style="padding:18px 30px;color:#fff;font-weight:900;font-size:34px;display:flex"><span>PEDRA DO CORVO</span><span style="margin-left:auto;color:${col}">${alarm ? '⚠ ALERTA' : '● OK'}</span></div><svg width="620" height="350" style="position:absolute;left:0;top:80px"><line x1="30" y1="330" x2="590" y2="330" stroke="#445" stroke-width="3"/><polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="8" stroke-linejoin="round"/></svg></div>`); };

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tA = at(c, 'acabou de apagar'), tE = at(c, 'Um estalo'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT({ power: t < tA ? 1 : 0, lamp: 1, bolt: t > tA - 0.4 && t < tA - 0.2 ? 1 : 0 })); pan(c, [6, 5, 26], [5, 5, 23], [0, 4, 0], null, 48, t0, t1); flash(c, tA - 0.4, '220,230,255'); if (t > tA) c.sfx('blackout', tA, 0.5); fic(c); }],
    [at(c, 'E do outro'), (t0, t1) => { FI(c, NIGHT({ crack: 0.6 + 0.1 * prog(t, tE, tE + 1) })); pan(c, [10, 70, 10], [10, 76, -10], [R[0], R[1] + 10, R[2]], null, 40, t0, t1); if (t > tE) { c.shake(0.4 * (1 - prog(t, tE, tE + 1.2))); stampAt(c, tE, 'CRAAACK', { color: '#ff3b30', top: 780 }); c.sfx('crash', tE, 0.5); } vig(c, '0,0,0', 1.2); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('wind', 0.1, 0.4); c.sfx('boom', tA - 0.4, 0.5); };

SHOTS.b02 = (c) => { const t = c.t; const tD = at(c, 'dez minutos'), tN = at(c, 'No escuro'); hide(c, ['marta']); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT({ wave: { z: -60, h: 5 + prog(t, 0, 3) * 4 } })); pan(c, [60, 30, 30], [54, 28, 26], [0, 15, -40], null, 46, t0, t1); cardAt(c, t0 + 0.4, '🌊 ONDA GIGANTE', { b: '#5ac8ff', y: 80 }); fic(c); }],
    [tD, (t0, t1) => { FI(c, NIGHT()); S(c, 'marta', [2, 3], PI + 0.3, 'phone', 'scared', { hold: 'phone' }); c.frame('marta', { yaw: 0.35, d: 3.2, f: 44, t0, t1, to: { d: 2.7 } }); bigAt(c, t0 + 0.1, '⏱️ 10 MINUTOS', { x: 1420, y: 300, size: 110, color: '#ff3b30', glow: 'rgba(255,60,40,.6)' }); if (t > tN) stampAt(c, tN, 'NO ESCURO · NA CHUVA', { color: '#9ad8ff', size: 66 }); }]]);
  c.sfx('heartbeat', 0.2, 0.4); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 6 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,200,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
SHOTS.b04 = (c) => { const t = c.t; const tF = at(c, 'Fumaça Sem Fim'), tC = at(c, 'Em metade'); hide(c, ['marta', 'arnaldo']); noMini(c);
  c.env('farm', { cycle: 0.5, dead: 1, plant: 1 }); S(c, 'marta', [-1.5, 0, 4.5], PI + 0.2, 'lookup', 'sad'); S(c, 'arnaldo', [0.6, 0, 4.8], PI - 0.2, 'idle', 'worried', { e2: 'worried' });
  if (t < tC) pan(c, [3, 2.2, 13], [2.2, 2.0, 11], [0, 1, 2], null, 46); else pan(c, [2, 1.2, 9], [2, 1.4, 8.5], [-2, 4, -10], null, 46, tC, c.dur);
  tint(c, 'rgba(150,90,50,.35)'); if (t > tF) title(c, '🔥 A FUMAÇA SEM FIM', tF, { bg: '#5a3a2a' }); if (t > tC) stampAt(c, tC, 'CÉU CINZA', { color: '#c8c8c8' }); c.sfx('wind', 0.2, 0.4); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tN = at(c, 'num fiorde'); hide(c, []); noMini(c); FI(c, { tod: 'day', more: false, smoke: 0, hideLow: true, boats: true });
  if (t < tN) { pan(c, [20, 6, -40], [14, 6, -30], [0, 2, 10], null, 48); bigAt(c, 0.4, '👥 200 BRASILEIROS', { y: 160, size: 110 }); }
  else { pan(c, [-60, 50, 60], [-40, 46, 50], [10, 20, -60], null, 50, tN, c.dur); cardAt(c, tN + 0.2, '📍 OESTE DA NORUEGA', { b: '#ffd21f', y: 80 }); }
  c.sfx('waves', 0.1, 0.4); fic(c); };

SHOTS.b06 = (c) => { const t = c.t; const tM = at(c, 'o mar entrou'), tP = at(c, 'E ficou'); hide(c, []); noMini(c); FI(c, { tod: 'day', hideLow: true, boats: false, smoke: 0 });
  cuts(c, [[0, (t0, t1) => { pan(c, [-200, 90, 20], [-150, 85, 10], [100, 40, -60], null, 50, t0, t1); cardAt(c, t0 + 0.3, '🧊 VALE CAVADO POR UMA GELEIRA', { b: '#9ad8ff', y: 80 }); if (t > tM) cardAt(c, tM, '🌊 O MAR ENTROU', { b: '#5ac8ff', y: 220 }); }],
    [tP, (t0, t1) => { pan(c, [10, 3, -20], [10, 4, -30], [R[0], 70, -86], [R[0], 80, -86], 46, t0, t1); stampAt(c, t0 + 0.3, 'PEDRA → ÁGUA', { color: '#fff', size: 70 }); }]]); };

SHOTS.b07 = (c) => { const t = c.t; const tP = at(c, 'mais de mil'); hide(c, []); noMini(c); FI(c, { tod: 'day', hideLow: true, smoke: 0 });
  pan(c, [-300, 60, -40], [-120, 60, -40], [0, 30, -45], [150, 30, -45], 50);
  title(c, 'SOGNEFJORD', 0.3, { bg: '#2a5a9a' }); bigAt(c, 0.8, '~200 km', { y: 260, size: 120 }); if (t > tP) cardAt(c, tP, '⬇️ MAIS DE 1.300 m DE FUNDO', { b: '#5ac8ff', y: 420 }); };

SHOTS.b08 = (c) => { const t = c.t; const tG = at(c, 'O mar quase'); hide(c, []); noMini(c); FI(c, { tod: 'day', hideLow: true, smoke: 0 });
  pan(c, [-17, 3.2, 3], [-13, 3.2, 2], [10, 1, -40], null, 46);
  cardAt(c, 0.6, '🌡️ CORRENTE QUENTE DO OCEANO', { b: '#ff9a3a', y: 80 }); if (t > tG) stampAt(c, tG, 'O MAR NÃO CONGELA', { color: '#5ac8ff', size: 72 }); };

SHOTS.b09 = (c) => { const t = c.t; const tM = at(c, 'medir'); hide(c, ['marta']); noMini(c); FI(c, { tod: 'day', hideLow: true, smoke: 0 });
  S(c, 'marta', [-3, 3], 0.4, t > tM ? 'point' : 'talk', 'happy', { hold: 'wrench' });
  c.frame('marta', { yaw: 0.3, d: 3.0, f: 44, to: { d: 2.5 } }); cardAt(c, 0.4, 'MARTA · GEÓLOGA', { b: '#ffd21f', y: 80, size: 46 }); if (t > tM) stampAt(c, tM, '📏 RACHADURAS', { color: '#ffd21f', size: 70 }); };

SHOTS.b10 = (c) => { const t = c.t; const tL = at(c, 'Ele lia'); hide(c, ['arnaldo']); noMini(c); FI(c, { tod: 'day', hideLow: true, smoke: 0 });
  S(c, 'arnaldo', [FIO_PIER[0], 0.88, -5.5], PI - 0.3, t > tL ? 'point' : 'idle', 'smirk');
  c.frame('arnaldo', { yaw: 0.4, d: 3.4, f: 44, to: { d: 2.9 } }); cardAt(c, 0.4, 'SEU ARNALDO · PESCADOR DE LAGUNA (SC)', { b: '#5ac8ff', y: 80, size: 44 }); if (t > tL) stampAt(c, tL, '🌊 LÊ O MAR', { color: '#ffd21f', size: 70 }); c.sfx('waves', 0.1, 0.3); };

SHOTS.b11 = (c) => { const t = c.t; const tL = at(c, 'E o Lucca'), tB = at(c, 'Principalmente'); hide(c, ['fabiana', 'lucca']); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, { tod: 'day', hideLow: false, smoke: 0.3 }); S(c, 'fabiana', [0, 12], 0.1, 'wave', 'happy'); c.frame('fabiana', { yaw: 0.2, d: 3.0, f: 44, t0, t1, to: { d: 2.6 } }); cardAt(c, t0 + 0.3, 'DRA. FABIANA · MÉDICA', { b: '#ff6a6a', y: 80, size: 46 }); }],
    [tL, (t0, t1) => { FI(c, { tod: 'day', smoke: 0.3, goats: [[-12.8, 23.2, 1.2, 0], ...herd(-19.5, 18, 9, 2.6)] }); S(c, 'lucca', [-15.5, 21.5], 0.6, t > tB ? 'point' : 'cheer', 'happy'); c.frame('lucca', { yaw: 0.5, d: 3.2, h: 0.8, f: 44, t0, t1, to: { d: 2.8 } }); cardAt(c, t0 + 0.2, 'LUCCA · 10 ANOS', { b: '#5ac8ff', y: 80, size: 46 }); if (t > tB) cardAt(c, tB, '🐐 BRIGADEIRO', { b: '#d6702a', x: 1500, y: 260, size: 46 }); }]]);
  c.sfx('pop', tL, 0.3); };

SHOTS.b12 = (c) => { const t = c.t; const tA = at(c, 'que o Lucca'); hide(c, ['lucca']); noMini(c); FI(c, { tod: 'gray', smoke: 0.2, goats: herd(-12, 20, 10, 3.5, 0.6, 0.9).map(g => [g[0] + (c.t * 0.5), g[1] + c.t * 0.3, 0.9, 0.6]) });
  S(c, 'lucca', [-15, 18], 0.9, 'walk', 'happy'); c.track('lucca', W([-16, 17], [-12, 19.5], 0, c.dur, 'walk', 'happy'));
  pan(c, [-6, FIO_H(-6, 26) + 2.5, 26], [-5, FIO_H(-5, 25) + 2.5, 25], [-14, FIO_H(-14, 18) + 0.8, 18], [-12, FIO_H(-12, 19) + 0.8, 19], 44); tint(c, 'rgba(220,226,232,.35)');
  cardAt(c, 0.4, '🔔 UM SININHO EM CADA CABRA', { b: '#ffd21f', y: 80, size: 46 }); if (t > tA) stampAt(c, tA, 'DING · DING · DING', { color: '#ffd21f', size: 66 }); c.sfx('ding', 0.6, 0.3); c.sfx('ding', 1.4, 0.25); c.sfx('ding', tA, 0.3); };

// ===================== A VILA =====================
SHOTS.b13 = (c) => { const t = c.t; const tA = at(c, 'Água limpa'), tE = at(c, 'E a força'); hide(c, []); noMini(c); FI(c, { tod: 'day', smoke: 0.4 });
  crowdAt(c, 18, -12, 14, 4, 14, [0, -10], (i) => i % 3 ? 'idle' : 'walk', 'happy');
  if (t < tE) { pan(c, [-30, 18, -30], [-24, 16, -26], [14, 14, 40], null, 48); title(c, 'VILA CASCATA', 0.4, { bg: '#2a8a5a' }); if (t > tA) cardAt(c, tA, '💧 ÁGUA LIMPA', { b: '#5ac8ff', y: 240 }); }
  else { pan(c, [20, 12, 44], [22, 12, 42], [34, 22, 70], null, 46, tE, c.dur); cardAt(c, tE + 0.2, '⚡ ENERGIA DA ÁGUA', { b: '#ffd21f', y: 80 }); }
  c.sfx('water', 0.1, 0.4); };

SHOTS.b14 = (c) => { const t = c.t; const tS = at(c, 'A terra'), tC = at(c, 'É um cobertor'); hide(c, []); noMini(c); FI(c, { tod: 'day', smoke: 0.5 }); const h = FIO_LOW[1];
  pan(c, [h[0] + 5, FIO_H(h[0], h[1]) + 4.5, h[1] + 7], [h[0] + 4, FIO_H(h[0], h[1]) + 4.2, h[1] + 6], [h[0], FIO_H(h[0], h[1]) + 2.6, h[1]], null, 44);
  cardAt(c, 0.4, '🌱 TELHADO DE GRAMA', { b: '#7ad88a', y: 80 }); if (t > tS) cardAt(c, tS, '🔥 SEGURA O CALOR', { b: '#ff9a3a', y: 230, size: 44 }); if (t > tC) stampAt(c, tC, '🛌 COBERTOR NO TELHADO', { color: '#fff', size: 66 }); };

SHOTS.b15 = (c) => { const t = c.t; const tJ = at(c, 'do jeitinho'); hide(c, ['arnaldo', 'lucca']); noMini(c); FI(c, { tod: 'day', smoke: 0.3 }); const K = FIO_RACK;
  S(c, 'arnaldo', [K[0] + 0.6, K[1] + 1.4], 0.4, t > tJ ? 'point' : 'talk', 'happy'); S(c, 'lucca', [K[0] + 2.6, K[1] + 1.8], -0.3, 'idle', 'happy');
  pan(c, [K[0] + 4, FIO_H(K[0], K[1]) + 2.4, K[1] + 8], [K[0] + 3.4, FIO_H(K[0], K[1]) + 2.3, K[1] + 7.2], [K[0], FIO_H(K[0], K[1]) + 2, K[1]], null, 44);
  cardAt(c, 0.4, '🐟 BACALHAU SECANDO NO VENTO', { b: '#ffd21f', y: 80 }); if (t > tJ) stampAt(c, tJ, 'HÁ MIL ANOS', { color: '#fff', size: 70 }); c.sfx('wind', 0.1, 0.3); };

SHOTS.b16 = (c) => { const t = c.t; const tB = at(c, 'o segundo maior'), tP = at(c, 'Só perde'); hide(c, []); noMini(c); FI(c, { tod: 'day', smoke: 0.3 }); const K = FIO_RACK;
  pan(c, [K[0] - 3, FIO_H(K[0], K[1]) + 2.2, K[1] + 4], [K[0] - 2.4, FIO_H(K[0], K[1]) + 2.2, K[1] + 3.6], [K[0] + 1, FIO_H(K[0], K[1]) + 2.3, K[1]], null, 40);
  cardAt(c, 0.4, '🇳🇴 ➜ 🇧🇷', { b: '#ffd21f', y: 80, size: 70 }); if (t > tB) bigAt(c, tB, '2º MAIOR COMPRADOR', { y: 330, size: 100 }); if (t > tP) cardAt(c, tP, 'SÓ PERDE PRA 🇵🇹 PORTUGAL', { b: '#7ad88a', y: 470 }); c.sfx('tada', tB, 0.4); };

// ===================== O PREÇO =====================
SHOTS.b17 = (c) => { const t = c.t; const tN = at(c, 'Não são'), tA = at(c, 'Água entra'); hide(c, []); noMini(c); FI(c, { tod: 'gray', crack: t > tA ? 0.15 + prog(t, tA, c.dur) * 0.6 : 0.05, smoke: 0.2 });
  if (t < tA) { pan(c, [0, 4, 6], [0, 4, 2], [R[0], 80, -86], [R[0], 90, -86], 46); title(c, 'MAS TEM UM PORÉM', 0.3); if (t > tN) stampAt(c, tN, 'NÃO SÃO', { color: '#ff3b30' }); }
  else { pan(c, [R[0] + 20, R[1] + 30, R[2] + 50], [R[0] + 16, R[1] + 26, R[2] + 42], [R[0], R[1] + 14, R[2]], null, 40, tA, c.dur); cardAt(c, tA + 0.2, '💧 ➜ 🧊 ➜ 💥', { b: '#9ad8ff', y: 80, size: 70 }); cardAt(c, tA + 1.4, 'O GELO ABRE A PEDRA', { b: '#9ad8ff', y: 230, size: 46 }); }
  c.sfx('dramatic', 0.2, 0.4); };

SHOTS.b18 = (c) => { const t = c.t; const tD = at(c, 'direto dentro'); hide(c, []); noMini(c);
  const fa = ease.io(prog(t, tD - 1.2, tD + 0.6)); FI(c, { tod: 'gray', hideLow: true, boats: false, smoke: 0, crack: 1, fall: fa, splash: prog(t, tD + 0.3, tD + 2.5) });
  pan(c, [80, 28, 60], [76, 27, 55], [R[0], 55, -84], null, 50); sepia(c); title(c, '1934 · TAFJORD', 0.3, { bg: '#5a4a3a' }); cardAt(c, 1.6, '⬇️ DE ~700 m DE ALTURA', { b: '#ffd21f', y: 230 });
  if (t > tD) c.shake(0.5 * (1 - prog(t, tD, tD + 2))); c.sfx('crash', tD - 0.4, 0.6); c.sfx('splash', tD + 0.2, 0.6); };

SHOTS.b19 = (c) => { const t = c.t; const tC = at(c, 'Cerca de quarenta'); hide(c, []); noMini(c);
  const wz = lerp(-70, 14, prog(t, 0, tC)); FI(c, { tod: 'gray', fall: 1, crack: 0, wave: t < tC ? { z: wz, h: lerp(22, 9, prog(t, 0, tC)) } : null, flood: t > tC ? 2.5 : prog(t, tC - 1.2, tC) * 2.5, wreck: t > tC ? 1 : 0, debris: t > tC, smoke: 0 });
  if (t < tC) pan(c, [70, 30, 50], [60, 26, 44], [0, 6, -20], [0, 6, 0], 48); else pan(c, [0, 10, 40], [0, 10, 36], [0, 1, 6], null, 46, tC, c.dur);
  sepia(c); bigAt(c, 0.4, '🌊 ONDA DE ~60 m', { y: 160, size: 100, color: '#9ad8ff', glow: 'rgba(120,200,255,.6)' }); if (t > tC) stampAt(c, tC, '~40 VIDAS', { color: '#ff3b30', size: 76 }); c.sfx('waves', 0.1, 0.5); };

// ===================== A REGRA =====================
SHOTS.b20 = (c) => { const t = c.t; const tC = at(c, 'até uns nove'), tL = at(c, 'e lasers'); hide(c, []); noMini(c); FI(c, { tod: 'day', crack: 0.4, sensors: 'ok', smoke: 0.2 });
  pan(c, [R[0] + 24, R[1] + 26, R[2] + 40], [R[0] + 20, R[1] + 24, R[2] + 34], [R[0], R[1] + 14, R[2]], null, 42);
  cardAt(c, 0.4, '📍 ÅKERNES (VIDA REAL)', { b: '#ffd21f', y: 80, size: 46 }); if (t > tC) bigAt(c, tC, '+9 cm POR ANO', { y: 300, size: 100 }); if (t > tL) cardAt(c, tL, '🔦 LASERS DIA E NOITE', { b: '#ff6a6a', y: 440, size: 46 });
  if (t > tL) { const k = 0.5 + 0.5 * Math.sin(t * 6); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;pointer-events:none"><svg width="1920" height="1080"><line x1="1920" y1="1080" x2="980" y2="560" stroke="rgba(255,40,40,${0.5 + 0.4 * k})" stroke-width="5"/></svg></div>`); } };

SHOTS.b21 = (c) => { const t = c.t; const tS = at(c, 'Ela pôs'), tR = at(c, 'tocou a sirene'), tD = at(c, 'Em dez'); hide(c, ['marta']); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, { tod: 'day', crack: 0.45, sensors: t > tS ? 'ok' : false, smoke: 0.2 }); S(c, 'marta', [R[0] - 6, R[1] + 17, R[2] + 2], 0.3, t > tS ? 'crouch' : 'point', 'worried', { hold: 'wrench', suit: false }); c.frame('marta', { yaw: 0.6, d: 5.6, h: 1.4, f: 44, t0, t1, to: { d: 5.0 } }); cardAt(c, t0 + 0.4, '🪨 A PEDRA DO CORVO', { b: '#ffd21f', y: 80 }); fic(c); }],
    [tR, (t0, t1) => { FI(c, { tod: 'day', crack: 0.45, sensors: 'ok', smoke: 0.2 }); hide(c, []); crowdAt(c, 40, -32, -16, 28, 40, [0, -40], 'idle', 'happy'); pan(c, [-6, 22, 52], [-8, 22, 50], [-24, 14, 33], null, 44, t0, t1); cardAt(c, t0 + 0.1, '🚨 SIRENE = MORRO DA IGREJA', { b: '#ff3b30', y: 80, size: 46 }); if (t > tD) bigAt(c, tD, '⏱️ 10 MIN', { y: 260, size: 110, color: '#ff3b30', glow: 'rgba(255,60,40,.6)' }); }]]);
  c.sfx('siren', tR, 0.3); };

// ===================== A NOITE =====================
SHOTS.b22 = (c) => { const t = c.t; const tR = at(c, 'Um raio'), tA = at(c, 'A vila apagou'); hide(c, []); noMini(c);
  FI(c, NIGHT({ power: t < tA ? 1 : 0, lamp: 1, bolt: t > tR + 0.3 && t < tR + 0.55 ? 1 : 0 }));
  if (t < tA) pan(c, [8, 4, 28], [7, 4, 26], [0, 3, 0], null, 48); else WIDE(c, tA, c.dur);
  title(c, 'O SEXTO OUTONO', 0.3, { bg: '#2a3a5a' }); flash(c, tR + 0.3, '220,230,255'); if (t > tA) stampAt(c, tA, 'SEM LUZ · SEM SIRENE', { color: '#ff3b30', size: 70 }); c.sfx('boom', tR + 0.3, 0.6); c.sfx('blackout', tA, 0.5); c.sfx('wind', 0.1, 0.4); };

SHOTS.b23 = (c) => { const t = c.t; const tD = at(c, 'começaram a disparar'), tC = at(c, 'A rachadura'); hide(c, ['marta']); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT()); S(c, 'marta', [FIO_IN[0] - 1.8, 0, 0.2], 0.9, 'phone', t > tD ? 'scared' : 'worried', { hold: 'phone' }); pan(c, [FIO_IN[0] + 0.3, 1.6, 2.3], [FIO_IN[0] + 0.1, 1.6, 2.1], [FIO_IN[0] - 1.8, 1.25, 0.2], null, 46, t0, t1); tablet(c, prog(t, 0, 2), t > tD); vig(c, '0,0,20', 1); }],
    [tC, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm', crack: 0.7 + prog(t, t0, t1) * 0.25 })); pan(c, [R[0] + 24, R[1] + 26, R[2] + 40], [R[0] + 18, R[1] + 22, R[2] + 32], [R[0], R[1] + 14, R[2]], null, 40, t0, t1); stampAt(c, t0 + 0.2, 'CENTÍMETROS POR MINUTO', { color: '#ff3b30', size: 66 }); c.shake(0.15); }]]);
  c.sfx('alarm', tD, 0.4); };

SHOTS.b24 = (c) => { const t = c.t; const tB = at(c, 'e tocou o sino'), tN = at(c, 'Só que no escuro'); hide(c, ['arnaldo']); noMini(c); const [hx, hz] = FIO_HILL;
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm' })); c.track('arnaldo', W(TR(0.55), TR(0.95), t0, t1, 'run', 'scared')); pan(c, CG(-9, 22, 4.5), CG(-10, 24, 4.5), CG(-19, 26, 1.2), CG(-22, 29, 1.5), 46, t0, t1); }],
    [tB, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm', bell: 1 })); hide(c, []); pan(c, [hx + 6, FIO_H(hx, hz) + 10, hz + 12], [hx + 5, FIO_H(hx, hz) + 10.5, hz + 10], [hx, FIO_H(hx, hz) + 10, hz], null, 40, t0, t1); stampAt(c, t0 + 0.1, 'DÉM! DÉM! DÉM!', { color: '#ffd21f', size: 76, top: 760 }); c.sfx('ding', t0 + 0.1, 0.7); c.sfx('ding', t0 + 0.7, 0.7); c.sfx('ding', t0 + 1.3, 0.7); }],
    [tN, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm', bell: 1 })); hide(c, []); crowdAt(c, 30, -10, 12, 6, 16, [-20, 30], (i) => i % 3 ? 'lookaround' : 'panic', 'scared'); pan(c, [2, 4, 26], [1, 4, 24], [-4, 1.5, 10], null, 46, t0, t1); vig(c, '0,0,0', 1.4); cardAt(c, t0 + 0.3, '❓ CADÊ A TRILHA?', { b: '#ff6a6a', y: 80 }); }]]); };

SHOTS.b25 = (c) => { const t = c.t; const tS = at(c, 'A Brigadeiro'), tV = at(c, 'E a vila inteira'); hide(c, ['lucca']); noMini(c);
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm', bell: 1, goats: herd(-15.5, 15.5, 10, 2.2, 0) })); S(c, 'lucca', [-12.5, 13.5], -0.57, 'point', 'worried'); pan(c, [-15.5, FIO_H(-15.5, 18.5) + 1.4, 18.5], [-15.2, FIO_H(-15.2, 18) + 1.4, 18], [-13, FIO_H(-13, 14) + 0.7, 14], null, 46, t0, t1); cardAt(c, t0 + 0.3, '🐐 SOLTA AS CABRAS!', { b: '#d6702a', y: 80 }); }],
    [tS, (t0, t1) => { const s = 0.05 + prog(t, t0, t1) * 0.35; FI(c, NIGHT({ sensors: 'alarm', bell: 1, goats: goatsTrail(s, 12, 0.03, 1.2) })); const [x, z] = TR(s); pan(c, CG(-3, 19, 7), CG(-4, 20, 7), [x, FIO_H(x, z) + 0.6, z], null, 44, t0, t1); cardAt(c, t0 + 0.2, '🔔 A BRIGADEIRO NA FRENTE', { b: '#ffd21f', y: 80, size: 46 }); c.sfx('ding', t0 + 0.2, 0.5); c.sfx('ding', t0 + 0.9, 0.45); }],
    [tV, (t0, t1) => { const s = 0.55 + prog(t, t0, t1) * 0.3; FI(c, NIGHT({ sensors: 'alarm', bell: 1, goats: goatsTrail(Math.min(0.99, s + 0.12), 10, 0.012, 1.2) })); for (let i = 0; i < 60; i++) { const [x, z, ry] = TR(s - i * 0.007); c.mini(i, { p: G(x + ((i % 3) - 1) * 0.7, z), ry, a: 'walk', e: i % 4 ? 'worried' : 'scared', s: i % 5 === 0 ? 0.62 : 0.95 }); }
      pan(c, [-2, 20, 30], [-3, 20, 29], [-18, 10, 22], null, 46, t0, t1); stampAt(c, t0 + 0.3, 'DING · DING · DING', { color: '#ffd21f', size: 66 }); c.sfx('ding', t0 + 0.3, 0.4); c.sfx('ding', t0 + 1.0, 0.4); c.sfx('ding', t0 + 1.8, 0.4); }]]); };

SHOTS.b26 = (c) => { const t = c.t; const tP = at(c, 'E a Pedra'), tD = at(c, 'desabou'); hide(c, []); noMini(c); const [hx, hz] = FIO_HILL;
  cuts(c, [[0, (t0, t1) => { FI(c, NIGHT({ sensors: 'alarm', bell: 0.4, goats: herd(hx + 3, hz - 4, 10, 2.5) })); crowdAt(c, 50, hx - 6, hx + 6, hz - 10, hz - 2, [0, -60], (i) => i === 0 ? 'walk' : 'idle', 'worried'); pan(c, [hx + 4, FIO_H(hx + 4, hz - 18) + 5, hz - 18], [hx + 3.5, FIO_H(hx + 3.5, hz - 17) + 5, hz - 17], [hx, FIO_H(hx, hz - 6) + 1, hz - 6], null, 46, t0, t1); bigAt(c, t0 + 0.3, '⏱️ 8 MINUTOS', { y: 140, size: 100, color: '#7ad88a', glow: 'rgba(120,220,140,.6)' }); }],
    [tP, (t0, t1) => { const fa = ease.io(prog(t, tD - 0.6, tD + 1.4)); FI(c, NIGHT({ crack: 1, sensors: 'alarm', fall: fa, splash: prog(t, tD + 0.8, tD + 3.2), bolt: t > tD - 0.3 && t < tD ? 1 : 0 })); pan(c, [48, 22, 5], [46, 22, 2], [R[0], 58, -88], null, 50, t0, t1); if (t > tD) { c.shake(0.6 * (1 - prog(t, tD, tD + 2.5))); stampAt(c, tD, 'DESABOU', { color: '#ff3b30', size: 90 }); } c.sfx('crash', tD - 0.3, 0.7); c.sfx('splash', tD + 0.8, 0.7); }]]); };

SHOTS.b27 = (c) => { const t = c.t; const tM = at(c, 'Mas não levou'), tD = at(c, 'Duzentos de'); hide(c, ['lucca', 'marta', 'arnaldo', 'fabiana']); noMini(c); const [hx, hz] = FIO_HILL;
  cuts(c, [[0, (t0, t1) => { const k = prog(t, t0, t1 - 0.3); hide(c, []); FI(c, NIGHT({ fall: 1, crack: 0, wave: k < 0.75 ? { z: lerp(-60, 16, k / 0.75), h: lerp(20, 8, k) } : null, flood: k > 0.6 ? lerp(0, 3, (k - 0.6) / 0.4) : 0, wreck: k > 0.72 ? Math.min(1, (k - 0.72) * 5) : 0, debris: k > 0.75 })); pan(c, [42, 30, 62], [38, 29, 58], [-2, 3, -6], null, 50, t0, t1); c.sfx('waves', t0 + 0.2, 0.7); c.shake(0.2); }],
    [tM, (t0, t1) => { FI(c, NIGHT({ fall: 1, crack: 0, flood: 3, wreck: 1, debris: true, rain: 0.6, goats: herd(hx + 4, hz - 3, 10, 2.5) })); crowdAt(c, 50, hx - 7, hx + 8, hz - 8, hz - 2, [0, -60], 'idle', 'cry', 4);
      S(c, 'lucca', G(hx + 1.5, hz - 9), PI * 0.95, 'idle', 'cry'); S(c, 'marta', G(hx + 0.2, hz - 9.4), PI * 0.9, 'idle', 'cry'); S(c, 'arnaldo', G(hx + 3.0, hz - 9.5), PI * 1.05, 'idle', 'sad'); S(c, 'fabiana', G(hx - 1.4, hz - 9.1), PI * 0.9, 'idle', 'cry');
      pan(c, [hx + 1.5, FIO_H(hx, hz - 15) + 2.6, hz - 15], [hx + 1.4, FIO_H(hx, hz - 14) + 2.5, hz - 14], [hx + 1, FIO_H(hx, hz - 5) + 1.2, hz - 5], null, 46, t0, t1); if (t > tD) bigAt(c, tD, '200 DE 200', { y: 150, size: 130, color: '#7ad88a', glow: 'rgba(120,220,140,.7)' }); c.sfx('aww', tD, 0.4); }]]); };

// ===================== FINAL =====================
SHOTS.b28 = (c) => { const t = c.t; const tS = at(c, 'ficou pendurado'); hide(c, []); noMini(c); const [hx, hz] = FIO_HILL;
  FI(c, { tod: 'day', more: true, hideLow: true, boats: true, fall: 1, crack: 0, goatBell: t > tS, smoke: 0.5, goats: herd(-14, 28, 8, 3) });
  crowdAt(c, 20, -38, -12, 22, 44, [-24, 34], (i) => i % 4 ? 'idle' : 'carry', 'happy');
  if (t < tS) { pan(c, [10, 28, 70], [6, 26, 66], [-24, 12, 32], null, 46); title(c, 'A VILA NOVA, LÁ NO ALTO', 0.3, { bg: '#2a8a5a', size: 66 }); }
  else pan(c, [hx + 4, FIO_H(hx, hz) + 11.5, hz + 8], [hx + 3.5, FIO_H(hx, hz) + 11.3, hz + 7], [hx, FIO_H(hx, hz) + 10.4, hz], null, 36, tS, c.dur);
  if (t > tS) cardAt(c, tS + 0.3, '🔔 O SININHO DA BRIGADEIRO', { b: '#ffd21f', y: 80 }); };

SHOTS.b29 = (c) => { const t = c.t; const tC = at(c, 'ciência'); hide(c, []); noMini(c); FI(c, { tod: 'day', more: true, hideLow: true, fall: 1, crack: 0, smoke: 0.4 });
  pan(c, [-120, 70, -50], [-80, 66, -50], [0, 20, 0], [10, 20, 0], 50); cardAt(c, 0.4, '🇳🇴 VIDA REAL', { b: '#ffd21f', y: 80 });
  if (t > tC) { cardAt(c, tC, '🔬 CIÊNCIA', { b: '#5ac8ff', x: 480, y: 420 }); cardAt(c, tC + 0.6, '🚨 SIRENE', { b: '#ff3b30', x: 960, y: 420 }); cardAt(c, tC + 1.2, '🗺️ UM PLANO', { b: '#7ad88a', x: 1440, y: 420 }); } };

SHOTS.b30 = (c) => { const t = c.t; const tO = at(c, 'O segredo'); hide(c, []); noMini(c); const [hx, hz] = FIO_HILL;
  FI(c, { tod: 'night', aurora: true, stars: true, more: true, hideLow: true, fall: 1, crack: 0, lamp: 1, goatBell: true });
  pan(c, CG(hx + 8, hz + 6, 2), CG(hx + 7, hz + 5, 2.4), [hx - 10, 360, -500], [hx - 4, 420, -500], 56);
  if (t > tO) stampAt(c, tO, '👂 ALGUÉM ESCUTANDO', { color: '#7ad88a', size: 70 }); c.sfx('wind', 0.1, 0.3); };

SHOTS.b31 = (c) => { const t = c.t; const tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); hide(c, ['marta', 'arnaldo', 'fabiana', 'lucca']); noMini(c);
  FI(c, { tod: 'day', more: true, hideLow: true, fall: 1, crack: 0, smoke: 0.4, goats: [[-24.6, 26.4, PI - 0.4, 0]] });
  S(c, 'marta', G(-27.4, 27.6), PI + 0.15, 'wave'); S(c, 'lucca', G(-25.6, 27.2), PI, 'wave'); S(c, 'arnaldo', G(-23.8, 27.4), PI - 0.1, 'idle'); S(c, 'fabiana', G(-22, 27.8), PI - 0.2, 'wave');
  pan(c, CG(-24.7, 22.4, 2.0), CG(-24.7, 23.0, 1.9), [-24.7, FIO_H(-24.7, 27.5) + 1.2, 27.5], null, 46);
  if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 }); else cardAt(c, 0.3, '🏔️ VOCÊ MORARIA NUM FIORDE?', { b: '#5ac8ff', y: 90, size: 46 }); };
