// SHORT: "Ele limpou o estádio por 30 anos e nunca pisou no gramado" — Roblox, 1080x1920.
import { clamp, lerp, prog, ease, PI, stamp, pop } from '/engine/kit.js';
export const SHOTS = {};
const TON = { shirt: 0x3d7fa8, pants: 0x2a3d55, skin: 'brown', hair: 'short', hairColor: 0xd6d6d6, sleeves: 'long', logo: '★', logoColor: '#f2c230' };
const PL = (i) => ({ shirt: 0xd62828, pants: 0xf2f2f2, shoes: 0x111111, sleeves: 'short', logo: String([10, 7, 9, 4, 1, 8, 11, 5, 3, 6][i]), logoColor: '#ffffff',
  skin: ['tan', 'dark', 'light', 'brown', 'tan', 'dark', 'light', 'brown', 'dark', 'tan'][i], hair: ['short', 'curly', 'spiky', 'bald', 'short', 'curly', 'pony', 'short', 'bald', 'spiky'][i],
  hairColor: [0x1a1008, 0x111111, 0xd8b04a, 0x111111, 0x3a2412, 0x111111, 0x6b4423, 0x1a1008, 0x111111, 0x2a1a0e][i] });
export const CAST = { tonico: TON, tonicoB: { ...TON, shoes: 0x9c6a43 } };
for (let i = 0; i < 10; i++) CAST['p' + i] = PL(i);

// Estádio: gramado em x ±35, z ±54. Arquibancada leste: degrau k com centro em x = 38 + 1,8k e topo em y = 0,9(k+1).
const RX = (k) => 38 + 1.8 * k, RY = (k) => 0.9 * (k + 1);
const big = (c, txt, cls, t0, t1, y = 300) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:58px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
// varrendo: braço direito vai e volta
const sweep = (t) => ({ rsx: 0.55 + 0.25 * Math.sin(t * 6), rsz: 0.15, rel: 0.25, lsx: 0.5 + 0.2 * Math.sin(t * 6), lsz: 0.1, lel: 0.3 });
const env = (c, o = {}) => c.env('stadium', o);

SHOTS.s01 = (c) => {
  const t = c.t; env(c); const tA = 1.3;
  c.track('tonico', [{ t: 0, p: [RX(3), RY(3), -1.5], ry: 0, a: 'hold', hold: 'broom', e2: 'happy', over: sweep(t) }, { t: c.dur, p: [RX(3), RY(3), -0.3], ry: 0, a: 'hold', hold: 'broom', e2: 'happy', over: sweep(t) }]);
  if (t < tA) c.cam([{ t: 0, p: [80, 46, 70], l: [0, 0, 0], f: 50 }, { t: tA, p: [70, 34, 52], l: [10, 0, 0], f: 50 }]);
  else c.frame('tonico', { yaw: 0.35, d: 4.3, h: 1.8, up: 0.3, f: 46, t0: tA, to: { d: 3.8 } });
  big(c, 'SEU TONICO', 'blue', 0.2, tA + 0.8);
  if (t > c.at('trinta')) { const k = pop(t, c.at('trinta'), 0.3); c.ui(stamp('30 ANOS', { top: 300, size: 110, s: k || 1 })); }
};

SHOTS.s02 = (c) => {
  const t = c.t; env(c); const tN = c.at('nunca');
  if (t < tN - 0.2) {
    c.track('tonico', [{ t: 0, p: [RX(2), RY(2), 6], ry: PI, a: 'hold', hold: 'broom', e2: 'neutral', over: sweep(t) }, { t: tN, p: [RX(2), RY(2), 4.6], ry: PI, a: 'hold', hold: 'broom', e2: 'neutral', over: sweep(t) }]);
    c.frame('tonico', { yaw: -0.6, d: 4.1, h: 1.8, up: 0.4, f: 46, to: { yaw: -0.3 }, t1: tN });
  } else {
    c.track('tonico', [{ t: 0, p: [RX(0), RY(0), 0], ry: -PI / 2, a: 'hold', hold: 'broom', e2: 'sad' }]);
    c.frame('tonico', { yaw: PI + 0.35, d: 4.3, h: 1.8, up: 1.9, f: 50, t0: tN, to: { d: 4.9, up: 2.3 } });
    if (t > tN + 0.2) c.tag([20, 1.2, 0], 'GRAMADO', 'green', tN + 0.2, c.dur);
  }
  c.sfx('wipe', 0.3, 0.3);
};

SHOTS.s03 = (c) => {
  const t = c.t; env(c);
  c.track('tonico', [{ t: 0, p: [RX(0), RY(0), 0], ry: -PI / 2, a: 'hold', hold: 'broom', e2: 'neutral' }, { t: 0.6, p: [RX(0), RY(0), 0], ry: -PI / 2 + 0.5, a: 'talk', hold: 'broom', e2: 'happy' }]);
  c.frame('tonico', { yaw: 0.2, d: 3.5, h: 1.8, up: 0.2, f: 44, to: { d: 3.2 } });
  big(c, '"GRAMADO É DE JOGADOR"', 'green', 0.5, c.dur);
};

SHOTS.s04 = (c) => {
  const t = c.t; env(c, { night: true }); const tV = c.at('varrer');
  if (t < tV - 0.2) {
    for (let i = 0; i < 6; i++) { const x0 = -6 + i * 2.6, z0 = -2 - (i % 3) * 2; c.track('p' + i, [{ t: 0, p: [x0, 0, z0], ry: PI, a: 'walk', e2: 'happy' }, { t: tV, p: [x0, 0, z0 - tV * 1.4], ry: PI, a: 'walk', e2: 'happy' }]); }
    c.cam([{ t: 0, p: [52, 26, 46], l: [0, 0, -6], f: 50 }, { t: tV, p: [46, 20, 36], l: [0, 0, -8], f: 50 }]);
    big(c, 'FIM DE JOGO', 'white', 0.3, tV);
    c.sfx('whoosh', 0.1, 0.3);
  } else {
    c.track('tonico', [{ t: 0, p: [RX(3), RY(3), -0.4], ry: 0, a: 'hold', hold: 'broom', e2: 'sad', over: sweep(t) }, { t: c.dur, p: [RX(3), RY(3), 0.2], ry: 0, a: 'hold', hold: 'broom', e2: 'sad', over: sweep(t) }]);
    c.frame('tonico', { yaw: 0.4, d: 4.0, h: 1.8, up: 0.3, f: 46, t0: tV - 0.2, to: { d: 3.6 } });
    big(c, 'ÚLTIMO DIA', 'gold', tV, c.dur);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; const tA = c.at('apagaram'); const pw = t < tA ? 1 : (Math.sin(t * 60) > 0 && t < tA + 0.25 ? 0.6 : 0);
  env(c, { night: true, power: pw }); if (t > tA) c.glow([RX(3) - 1.5, RY(3) + 2.2, 1.0], 0x8fa0ff, 2.5);
  c.sfx('blackout', tA, 0.7);
  c.track('tonico', [{ t: 0, p: [RX(3), RY(3), 0.2], ry: 0, a: 'hold', hold: 'broom', e2: 'neutral', over: sweep(t) }, { t: tA - 0.3, p: [RX(3), RY(3), 0.2], ry: 0, a: 'hold', hold: 'broom', e2: 'neutral', over: sweep(t) },
    { t: tA, p: [RX(3), RY(3), 0.2], ry: -0.6, a: 'lookup', hold: 'broom', e2: 'surprised' }]);
  c.frame('tonico', { yaw: 0.3, d: 3.7, h: 1.8, up: 0.2, f: 46, to: { d: 3.3 } });
};

SHOTS.s06 = (c) => {
  const t = c.t; const tT = c.at('torcida');
  env(c, { night: true, power: 0, phones: 0.02 + 0.3 * ease.i(prog(t, tT - 0.2, c.dur)) });
  c.track('tonico', [{ t: 0, p: [RX(3), RY(3), 0], ry: -PI / 2, a: 'idle', hold: 'broom', e2: 'surprised' }]);
  c.glow([RX(3) + 1, RY(3) + 2.5, 0], 0x8fa0ff, 2.5);
  c.cam([{ t: 0, p: [RX(3) + 3.0, RY(3) + 2.8, 0.3], l: [-40, -6, 0], f: 52 }, { t: c.dur, p: [RX(3) + 3.5, RY(3) + 3.1, 0.4], l: [-40, -5, 0], f: 52 }]);
  c.sfx('heartbeat', 0.1, 0.4);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tL = c.at('lanternas'); const tG = c.at('Seu Tonico');
  env(c, { night: true, power: 0, phones: 0.35 + 0.65 * ease.o(prog(t, tL - 0.3, tL + 1.0)) });
  c.glow([RX(3) - 2, RY(3) + 2, 0], 0xc0c8ff, 3);
  c.sfx('cheer', tG - 0.2, 0.8);
  if (t < tG - 0.25) {
    c.track('tonico', [{ t: 0, p: [RX(3), RY(3), 0], ry: -PI / 2, a: 'idle', hold: 'broom', e2: 'surprised' }]);
    c.frame('tonico', { yaw: 0.25, d: 3.6, h: 1.8, up: 0.2, f: 46, to: { d: 3.2 }, t1: tG });
  } else {
    c.track('tonico', [{ t: 0, p: [RX(3), RY(3), 0], ry: -PI / 2, a: 'idle', e2: 'cry' }]);
    c.cam([{ t: tG - 0.25, p: [RX(3) + 2.6, RY(3) + 2.2, 1.4], l: [-20, 6, -2], f: 54 }, { t: c.dur, p: [RX(3) + 3.2, RY(3) + 2.6, 1.8], l: [-20, 7, -2], f: 54 }]);
    c.ui(stamp('SEU TONICO!', { top: 330, size: 104, s: pop(t, tG, 0.3) || 1, rot: -3 }));
  }
};

const LINE = (i) => { const k = Math.floor(i / 2), sd = i % 2 ? 1 : -1; return [30 - k * 4.2, 0, sd * 1.4]; };
const players = (c, a = 'clap') => { for (let i = 0; i < 10; i++) { const p = LINE(i); c.track('p' + i, [{ t: 0, p, ry: p[2] > 0 ? PI : 0, a, e2: 'happy' }]); } };

SHOTS.s08 = (c) => {
  const t = c.t; const tE = c.at('esperando');
  env(c, { night: true, power: ease.io(prog(t, 0, 0.5)), phones: 1 });
  players(c);
  c.track('tonico', [{ t: 0, p: [36.6, 0, 0], ry: -PI / 2, a: 'idle', e2: 'surprised' }]);
  c.sfx('cheer', 0, 0.5);
  if (t < tE - 0.2) c.cam([{ t: 0, p: [4, 7, 0], l: [32, 0.8, 0], f: 46 }, { t: tE, p: [12, 4.5, 0], l: [32, 1.0, 0], f: 46 }]);
  else c.frame('tonico', { yaw: 0.25, d: 3.9, h: 1.8, up: 0.2, f: 46, t0: tE - 0.2, to: { d: 3.5 } });
};

SHOTS.s09 = (c) => {
  const t = c.t; const tP = c.at('pisou'); const tC = c.at('chorou');
  env(c, { night: true, phones: 1 }); players(c);
  c.sfx('cheer', tP, 0.7);
  const x = t < tP ? 35.7 : lerp(35.7, 33.6, ease.io(prog(t, tP, tP + 1.0)));
  c.track('tonicoB', [{ t: 0, p: [x, 0, 0], ry: -PI / 2, a: t < tP ? 'idle' : t < tP + 1.0 ? 'walk' : 'idle', e2: t < tC ? 'surprised' : 'cry' }]);
  if (t < tP + 0.9) c.frame('tonicoB', { yaw: 0.9, d: 3.6, h: 0.6, up: 0.1, f: 46 });
  else if (t < tC + 0.9) c.frame('tonicoB', { yaw: 0.25, d: 3.5, h: 1.8, up: 0.2, f: 44, t0: tP, to: { d: 3.2 } });
  else c.cam([{ t: tC + 0.9, p: [31.0, 2.6, 5.5], l: [33.6, 1.5, 0], f: 50 }, { t: c.dur, p: [26, 8, 11], l: [33.6, 1.0, 0], f: 50 }]);
  if (t > tP + 0.3) { const k = ease.oo(prog(t, tP + 0.3, tP + 0.6)); if (t < tC + 0.9) c.ui(`<div class="chip green" style="left:540px;top:300px;font-size:54px;padding:14px 30px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%)">PRIMEIRA VEZ</div>`); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
