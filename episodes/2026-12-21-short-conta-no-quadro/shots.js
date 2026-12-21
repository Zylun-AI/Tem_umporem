// SHORT: "Toda manhã tinha uma conta errada no quadro" — Roblox, 1080x1920. `classroom` (quadro branco em z=−5.85, x −4.4..3.8, y 0.75..3.65;
// mesa da professora (5.4,−4.3); porta x=8, z≈2.2) com {night}; flashback na `farm` em sépia.
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  helena: { female: true, shirt: 0x7a4cc4, pants: 0x2b2d42, skin: 'light', hair: 'pony', hairColor: 0x4a2a14, sleeves: 'long', glasses: true },
  rai: { shirt: 0x2e7fc4, pants: 0x2a3a55, skin: 'brown', hair: 'short', hairColor: 0xc9c9c9, beard: 0xd0d0d0, sleeves: 'long', },
  raiK: { shirt: 0xd9c49a, pants: 0x6b4a2f, skin: 'brown', hair: 'short', hairColor: 0x1a1008, scale: 0.55 },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 200, fs = 64) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:0;right:0;top:150px;text-align:center;font-size:62px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
// quadro: linhas {s, x, y, col, fs, k (0..1 = quanto já foi escrito)}; canvas 1536x576
const BLUE = '#1d3fa8', RED = '#d61f1f', GREEN = '#1f9a3a', PURP = '#6a2cc4';
const room = (c, L = [], o = {}) => c.env('classroom', { night: !!o.night, door: o.door || 0, board: (x, W, H) => {
  x.textBaseline = 'middle'; for (const l of L) { const k = l.k === undefined ? 1 : clamp(l.k); if (k <= 0) continue; const s = l.s.slice(0, Math.ceil(l.s.length * k)); x.textAlign = l.al || 'center'; x.fillStyle = l.col || BLUE; x.font = `italic 900 ${l.fs || 130}px Inter`; x.fillText(s, l.x ?? W / 2, l.y ?? 290);
    if (l.strike) { x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.moveTo(l.strike[0], l.strike[1]); x.lineTo(l.strike[2], l.strike[3]); x.stroke(); }
    if (l.circle) { x.strokeStyle = l.col; x.lineWidth = 10; x.beginPath(); x.ellipse(l.circle[0], l.circle[1], l.circle[2], l.circle[3], -0.1, 0, PI * 2); x.stroke(); } } } });
const WRONG = { s: '7 × 8 = 54', x: 768, y: 170, fs: 110 };
const FIX = (k = 1) => [{ s: '7 × 8 = 56', x: 768, y: 360, fs: 110, col: RED, k, circle: k >= 1 ? [990, 360, 100, 78] : null }, { s: '', x: 0, y: 0, k: 1, strike: [900, 205, 1060, 135] }];
const RIGHT = { s: '6 × 9 = 54', x: 700, y: 200, fs: 120 };
const boardCam = (c, cx = -0.3, d = 6.2, f = 56) => c.cam([{ t: 0, p: [cx, 1.7, -5.7 + d], l: [cx, 1.25, -5.7], f }, { t: c.dur, p: [cx, 1.7, -5.7 + d - 0.5], l: [cx, 1.25, -5.7], f }]);
const AT_BOARD = [-0.9, 0, -4.75];

SHOTS.s01 = (c) => { const t = c.t, a = c.at('uma conta'); hideAll(c, ['helena']); room(c, [WRONG], { door: 1 }); c.sfx('door', 0.05, 0.5); c.sfx('footsteps', 0.2, 0.4);
  if (t < a - 0.05) { c.track('helena', [{ t: 0, p: [7.6, 0, 2.2], ry: -PI / 2, a: 'walk', e2: 'happy', hold: 'book' }, { t: a, p: [5.0, 0, 1.6], ry: -PI / 2 - 0.5, a: 'idle', e2: 'happy', hold: 'book' }]);
    c.frame('helena', { yaw: 0.35, d: 3.2, h: 1.6, f: 48, to: { d: 2.8 } }); big(c, '☀️ 7:00 DA MANHÃ', 'gold', 0.1, c.dur); }
  else { boardCam(c); big(c, '❌ CONTA ERRADA', 'red', a, c.dur, 200); c.sfx('error', a + 0.1, 0.4); } };

SHOTS.s02 = (c) => { const t = c.t, a = c.at('Ela corrigiu'), b = c.at('e deixou');
  if (t < a - 0.05) { hideAll(c, ['helena']); room(c, [WRONG]); c.track('helena', [{ t: 0, p: [2.4, 0, -2.6], ry: PI - 0.5, a: 'think', e2: 'worried' }]);
    c.frame('helena', { yaw: 0.25, d: 2.9, h: 1.6, f: 46, to: { d: 2.6 } }); big(c, '🌙 NINGUÉM ESTUDA À NOITE', 'blue', 0.15, c.dur, 200, 56); return; }
  if (t < b - 0.05) { hideAll(c, ['helena']); room(c, [WRONG, ...FIX(prog(t, a + 0.2, b - 0.2))]); c.track('helena', [{ t: 0, p: [2.0, 0, -4.8], ry: PI, a: 'write', e2: 'neutral', hold: 'marker' }]);
    c.frame('helena', { yaw: -2.3, d: 3.0, h: 1.75, f: 46 }); c.sfx('chalk', a + 0.15, 0.5); return; }
  hideAll(c, ['helena']); room(c, [WRONG, ...FIX(1)]); boardCam(c); c.track('helena', [{ t: 0, p: [4.8, 0, -3.0], ry: -PI / 2 - 0.4, a: 'idle', e2: 'smirk', hold: 'marker' }]); c.sfx('pop', b, 0.4); };

SHOTS.s03 = (c) => { const t = c.t, a = c.at('E dessa vez'); hideAll(c, ['helena']); const L = [RIGHT];
  if (t < a - 0.05) { room(c, L, { door: 1 }); boardCam(c); big(c, 'DIA SEGUINTE', 'blue', 0.1, c.dur, 200); return; }
  room(c, [...L, { s: '✓', x: 1100, y: 200, fs: 200, col: GREEN }]); c.track('helena', [{ t: 0, p: [2.6, 0, -3.1], ry: PI - 0.6, a: 'idle', e2: 'surprised', hold: 'book' }, { t: a + 0.9, p: [2.6, 0, -3.1], ry: PI - 0.6, a: 'idle', e2: 'happy', hold: 'book' }]);
  c.frame('helena', { yaw: 0.2, d: 2.8, h: 1.6, f: 46, to: { d: 2.5 } }); big(c, '✅ CERTA!', 'green', a, c.dur, 200, 70); c.sfx('ding', a, 0.5); };

// escondida atrás da mesa da professora, olhando o quadro
const HIDE = [5.6, 0, -5.15];
SHOTS.s04 = (c) => { const t = c.t, a = c.at('pra ver'); hideAll(c, ['helena', 'rai']); room(c, [], { night: true }); c.sfx('crickets', 0, 0.4);
  c.track('helena', [{ t: 0, p: HIDE, ry: -PI / 2 + 0.35, a: 'kneel', e2: 'worried' }]);
  c.track('rai', [{ t: 0, p: [-8.5, 0, 2.2], ry: PI / 2 }]);
  if (t < a) { c.cam([{ t: 0, p: [5.2, 0.95, -2.0], l: [5.5, 1.0, -5.0], f: 44 }, { t: a, p: [5.25, 0.95, -2.4], l: [5.5, 1.0, -5.0], f: 44 }]); big(c, '🌙 22:00', 'blue', 0.1, c.dur); }
  else { c.track('helena', [{ t: 0, p: HIDE, ry: -PI / 2 + 0.35, a: 'kneel', e2: 'scared' }]); c.cam([{ t: 0, p: [4.0, 1.3, -1.6], l: [5.5, 0.95, -5.0], f: 40 }, { t: c.dur, p: [4.2, 1.25, -2.0], l: [5.5, 0.95, -5.0], f: 40 }]); c.sfx('door', a + 0.2, 0.5); c.sfx('footsteps', a + 0.4, 0.4); } };

SHOTS.s05 = (c) => { const t = c.t, a = c.at('Sessenta'); hideAll(c, ['rai', 'helena']); const k = prog(t, 0.3, c.dur * 0.8); room(c, [{ s: '9 × 7 = 63', x: 500, y: 200, fs: 110, k }], { night: true });
  c.track('rai', [{ t: 0, p: AT_BOARD, ry: PI, a: 'write', e2: 'neutral', hold: 'marker' }]); c.prop('broom', { p: [-3.0, 0.9, -5.55], r: [0.15, 0, 0.1] });
  c.track('helena', [{ t: 0, p: HIDE, ry: -PI / 2 + 0.35, a: 'kneel', e2: 'surprised' }]); c.sfx('chalk', 0.3, 0.5);
  if (t < a - 0.05) c.frame('rai', { yaw: -2.2, d: 3.0, h: 1.75, f: 46 });
  else { c.track('rai', [{ t: 0, p: AT_BOARD, ry: 0.5, a: 'idle', e2: 'surprised', hold: 'marker' }]); c.frame('rai', { yaw: 0.2, d: 3.3, h: 1.55, f: 46, to: { d: 3.0 } }); }
  big(c, 'SEU RAIMUNDO, O FAXINEIRO', 'gold', 0.4, a, 200, 52); big(c, '60 ANOS', 'gold', a, c.dur, 200, 80); };

SHOTS.s06 = (c) => { const t = c.t, a = c.at('Nunca'); hideAll(c, ['raiK']); c.env('farm', { plant: 1, cycle: 0.25 });
  c.track('raiK', [{ t: 0, p: [-4, 0.55, -1], ry: 0.4, a: 'idle', e2: 'sad', hold: 'hoe' }]);
  c.frame('raiK', { yaw: 0.25, d: 3.0, h: 0.95, f: 46, drop: 0.1, to: { d: 2.1 } }); sepia(c, 'AOS 9 ANOS');
  if (t > a) big(c, 'NUNCA TERMINOU A ESCOLA', 'red', a, c.dur, 320, 50); };

SHOTS.s07 = (c) => { const t = c.t, a = c.at('Ela só'), b = c.at('próxima aula'); hideAll(c, ['rai', 'helena']);
  const L = [{ s: '9 × 7 = 63', x: 500, y: 200, fs: 110 }, { s: 'PRÓXIMA AULA:', x: 1180, y: 330, fs: 80, col: PURP, k: prog(t, b, b + 0.8) }, { s: 'AMANHÃ :)', x: 1180, y: 440, fs: 80, col: PURP, k: prog(t, b + 0.8, c.dur - 0.3) }]; room(c, L, { night: true });
  if (t < a - 0.05) { c.track('rai', [{ t: 0, p: [-0.9, 0, -4.2], ry: 0.6, a: 'idle', e2: 'sad', hold: 'marker' }]); c.track('helena', [{ t: 0, p: [1.4, 0, -2.4], ry: -PI / 2 - 0.6, a: 'idle', e2: 'neutral' }]);
    c.frame('rai', { yaw: 0.35, d: 2.4, h: 1.65, f: 46, to: { d: 2.1 } }); big(c, '😳 VERGONHA', 'red', 0.2, c.dur); return; }
  c.track('rai', [{ t: 0, p: [-0.9, 0, -3.3], ry: 0.4, a: 'idle', e2: t < b ? 'surprised' : 'happy' }]); c.track('helena', [{ t: 0, p: [0.5, 0, -4.75], ry: PI - 0.5, a: 'write', e2: 'happy', hold: 'marker' }]);
  c.cam([{ t: 0, p: [0.6, 2.4, 2.4], l: [0.6, 1.2, -5.0], f: 56 }, { t: c.dur, p: [0.6, 2.4, 2.0], l: [0.6, 1.2, -5.0], f: 56 }]); c.sfx('chalk', b, 0.5); };

SHOTS.s08 = (c) => { const t = c.t, a = c.at('e ele deixava'); hideAll(c, ['rai', 'helena']);
  if (t < a - 0.05) { room(c, [{ s: 'LIÇÃO 37: FRAÇÕES', x: 768, y: 140, fs: 80, col: PURP }, { s: '½ + ½ = ?', x: 768, y: 320, fs: 110, col: PURP }]); c.track('helena', [{ t: 0, p: [3.2, 0, -4.5], ry: -PI / 2 - 0.6, a: 'point', e2: 'happy', hold: 'marker' }]);
    c.frame('helena', { yaw: 0.6, d: 3.6, h: 1.8, f: 46, to: { d: 3.3 } }); big(c, '☀️ DE DIA', 'gold', 0.1, c.dur); return; }
  room(c, [{ s: 'LIÇÃO 37: FRAÇÕES', x: 768, y: 140, fs: 80, col: PURP }, { s: '½ + ½ = ?', x: 650, y: 320, fs: 110, col: PURP }, { s: '1', x: 1000, y: 320, fs: 110, col: BLUE, k: prog(t, a + 0.2, a + 1.0) }], { night: true });
  c.track('rai', [{ t: 0, p: [2.6, 0, -4.4], ry: -0.5, a: 'idle', e2: 'happy', hold: 'marker' }]); c.frame('rai', { yaw: -0.2, d: 3.6, h: 1.8, f: 46, to: { d: 3.0 } }); big(c, '🌙 DE NOITE', 'blue', a, c.dur); big(c, '1 ANO', 'white', 0.1, c.dur, 1280, 52); };

SHOTS.s09 = (c) => { const t = c.t, a = c.at('e passou'); hideAll(c, ['rai', 'helena']); room(c, [{ s: 'PARABÉNS,', x: 768, y: 170, fs: 100, col: PURP }, { s: 'SEU RAIMUNDO!', x: 768, y: 330, fs: 100, col: PURP }], { door: 1 });
  if (t < a - 0.05) { c.track('rai', [{ t: 0, p: [0.2, 0, -1.0], ry: 0.2, a: 'idle', e2: 'worried', hold: 'paper' }]); c.track('helena', [{ t: 0, p: [1.6, 0, -1.6], ry: -0.6, a: 'idle', e2: 'worried' }]); c.frame('rai', { yaw: 0.2, d: 2.7, h: 1.65, f: 46, to: { d: 2.4 } }); big(c, '📄 RESULTADO', 'white', 0.1, c.dur); c.sfx('heartbeat', 0.2, 0.4); return; }
  c.track('rai', [{ t: 0, p: [0.2, 0, -1.0], ry: 0.2, a: 'cheer', e2: 'happy', hold: 'paper' }]); c.track('helena', [{ t: 0, p: [1.6, 0, -1.6], ry: -0.6, a: 'clap', e2: 'happy' }]);
  c.cam([{ t: 0, p: [1.0, 1.7, 4.4], l: [0.8, 1.35, -1.2], f: 46 }, { t: c.dur, p: [1.0, 1.7, 4.0], l: [0.8, 1.45, -1.2], f: 46 }]); big(c, '✅ APROVADO!', 'green', a, c.dur, 200, 78); c.sfx('tada', a, 0.6); };

SHOTS.s10 = (c) => { const t = c.t, a = c.at('obrigado'), b = c.at('Sem nenhum'); hideAll(c, ['rai', 'helena']); room(c, [{ s: 'OBRIGADO,', x: 768, y: 170, fs: 110 }, { s: 'PROFESSORA.', x: 768, y: 330, fs: 110 }], { door: 1 });
  if (t < a - 0.05) { c.track('helena', [{ t: 0, p: [6.6, 0, 2.2], ry: -PI / 2, a: 'walk', e2: 'happy', hold: 'book' }, { t: a, p: [4.6, 0, 1.4], ry: -PI / 2 - 0.5, a: 'idle', e2: 'surprised', hold: 'book' }]); c.frame('helena', { yaw: 0.35, d: 3.0, h: 1.6, f: 48 }); c.sfx('door', 0.05, 0.5); return; }
  if (t < b - 0.05) { boardCam(c); c.sfx('twinkle', a, 0.5); return; }
  const m = b + (c.dur - b) * 0.45; c.track('helena', [{ t: 0, p: [3.3, 0, -3.2], ry: 0.65, a: 'idle', e2: 'cry', hold: 'book' }, { t: m, p: [3.3, 0, -3.2], ry: 0.65, a: 'idle', e2: 'happy', hold: 'book' }]); c.track('rai', [{ t: 0, p: [7.2, 0, 2.2], ry: -PI / 2 - 0.6, a: 'wave', e2: 'happy' }]);
  if (t < m) c.frame('helena', { yaw: 0.2, d: 2.6, h: 1.6, f: 46, to: { d: 2.3 } }); else c.frame('rai', { yaw: 0.1, d: 2.8, h: 1.65, f: 46, to: { d: 2.5 } });
  big(c, 'SEM NENHUM ERRO ❤️', 'gold', b, c.dur, 200, 60); c.sfx('aww', b + 0.2, 0.5); };
