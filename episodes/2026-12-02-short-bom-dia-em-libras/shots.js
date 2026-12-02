// SHORT: "Ele nunca dava bom dia na padaria" — Roblox, 1080x1920.
// Padaria: balcão em z=-1.4 (tampo y≈1.13), x −5.5..2.5; pães na vitrine x −4.5..−0.9; porta em z=5; mesinhas em (3,2/4,6; 2,2).
// Atendente atrás do balcão (z≈−2.3, olha +z); cliente na frente (z≈−0.42, olha −z).
// Libras: pose de sinais feita com `over` (braços na frente do peito, mãos alternando).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  seu: { shirt: 0x7a8a6a, pants: 0x3b3b46, skin: 'tan', hair: 'short', hairColor: 0xdedede, sleeves: 'long', hat: 'fedora', hatColor: 0x5a4632, vest: 0x5a4632 },
  bia: { shirt: 0xffffff, pants: 0x2b2d42, skin: 'brown', hair: 'pony', hairColor: 0x1e1410, female: true, sleeves: 'short', vest: 0x2a8f5a, hat: 'cap', hatColor: 0x2a8f5a },
  caio: { shirt: 0xffffff, pants: 0x2b2d42, skin: 'light', hair: 'spiky', hairColor: 0x6a4a2a, sleeves: 'short', vest: 0x2a8f5a, hat: 'cap', hatColor: 0x2a8f5a },
  neto: { shirt: 0xff9f1c, pants: 0x3a86ff, skin: 'tan', hair: 'curly', hairColor: 0x2a1a0e, sleeves: 'short' },
};

const CZ = -1.4, TOP = 1.13;
const SEU = [0.5, 0, -0.42];       // cliente na frente do balcão, olha −z
const BIA = [0.5, 0, -2.3];        // atendente atrás do balcão, olha +z
const CAIO = [-1.4, 0, -2.3];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
// braços fazendo sinais (Libras) — k = velocidade
const sign = (t, k = 1, ph = 0) => ({ lsx: 1.25 + 0.3 * Math.sin(t * 5.2 * k + ph), rsx: 1.45 + 0.35 * Math.sin(t * 4.3 * k + 1 + ph), lel: 1.55 + 0.45 * Math.sin(t * 6.1 * k + ph), rel: 1.5 + 0.5 * Math.cos(t * 5.0 * k + ph), lsz: -0.3, rsz: -0.35 });
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
const bread = (c) => c.prop('bread', { p: [SEU[0] - 0.1, TOP + 0.08, CZ + 0.1], r: [0, 0.4, 0], s: 2.0 });
// plano aberto 3/4 do balcão (câmera do lado da loja, olhando o balcão)
const W = (c, o = {}) => c.frame([0.4, 0, -1.3], { yaw: 0.8, d: 5.4, h: 1.55, up: 0.45, f: 46, drop: 0.2, ...o });

SHOTS.s01 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'caio']); c.sfx('door', 0.1, 0.5); c.sfx('footsteps', 0.3, 0.4);
  const tP = c.at('apontava'); const tA = Math.min(tP - 0.4, c.dur * 0.55);
  c.track('seu', [{ t: 0, p: [0.4, 0, 3.8], ry: PI, a: 'walk', e2: 'neutral' }, { t: tA, p: SEU, ry: PI, a: 'idle', e2: 'neutral' }, { t: tP, p: SEU, ry: PI - 0.5, a: 'point', e2: 'neutral' }]);
  c.track('caio', [{ t: 0, p: [0.6, 0, -2.3], ry: 0, a: 'idle', e2: 'happy' }]);
  if (t < tA) c.frame([0.4, 0, 2.0], { yaw: 1.0, d: 4.8, h: 1.6, up: 0.3, f: 50, drop: 0.2 });
  else c.frame('seu', { yaw: -0.85, d: 3.4, h: 1.7, up: 0.25, f: 46, t0: tA, to: { d: 3.0 } });
  big(c, '⏰ 7:00', 'white', 0.1, c.dur, 300, 64);
  if (t > tP) c.tag([-0.9, TOP + 0.5, CZ], '🥖', 'gold', tP, c.dur);
};

SHOTS.s02 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'caio']); const tN = c.at('Nunca');
  c.track('caio', [{ t: 0, p: [0.6, 0, -2.3], ry: 0.2, a: t < tN ? 'idle' : 'shrug', e2: t < tN ? 'angry' : 'deadpan' }]);
  c.track('seu', [{ t: 0, p: SEU, ry: PI, a: 'idle', e2: 'neutral', hold: 'bread' }, { t: tN - 0.1, p: SEU, ry: PI, a: 'idle', e2: 'neutral', hold: 'bread' }, { t: c.dur, p: [0.6, 0, 3.0], ry: 0, a: 'walk', e2: 'neutral', hold: 'bread' }]);
  if (t < tN - 0.15) c.frame('caio', { yaw: 0.5, d: 3.2, h: 1.75, up: 0.2, f: 46, to: { d: 2.9 }, t1: tN });
  else c.frame('caio', { yaw: 0.2, d: 3.6, h: 1.75, up: 0.25, f: 46, t0: tN - 0.15, to: { d: 3.3 } });
  big(c, 'MAL-EDUCADO? 😤', 'red', 0.2, tN - 0.15, 300);
  if (t > tN) c.bubble(c.CH.caio, 'Nem um<br>“bom dia”…', tN, c.dur, [0, 2.0, 0]);
};

SHOTS.s03 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia', 'neto']); const tV = c.at('viu ele'); const tM = c.at('usando as mãos');
  c.track('bia', [{ t: 0, p: BIA, ry: 0.55, a: 'idle', e2: t < tV ? 'happy' : 'surprised' }]);
  // senhor e o neto na mesinha
  c.track('seu', [{ t: 0, p: [3.3, 0, 1.55], ry: 0.1, a: 'idle', e2: 'happy', over: sign(t, 1) }]);
  c.track('neto', [{ t: 0, p: [3.4, 0, 2.6], ry: PI + 0.1, a: 'idle', e2: 'happy', s: 0.55, over: sign(t, 1.2, 2) }]);
  if (t < tV - 0.1) c.frame('bia', { yaw: -0.25, d: 3.0, h: 1.75, up: 0.2, f: 46, to: { d: 2.7 }, t1: tV });
  else c.frame([3.35, 0, 2.05], { yaw: -PI / 2 + 0.2, d: 4.6, h: 1.4, up: 0.3, f: 46, t0: tV - 0.1, to: { d: 4.2 } });
  big(c, 'A ATENDENTE NOVA', 'white', 0.2, tV - 0.1, 300);
  if (t > tM) big(c, '🤟 COM AS MÃOS', 'gold', tM, c.dur, 300);
};

SHOTS.s04 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia', 'caio']); const tS = c.at('surdo'); const tN = c.at('ninguém');
  if (t < tN - 0.15) {
    c.track('seu', [{ t: 0, p: SEU, ry: PI, a: 'idle', e2: 'neutral' }]);
    c.track('bia', [{ t: 0, p: BIA, ry: 0, a: 'idle', e2: 'worried' }]);
    c.frame('seu', { yaw: 0.6, d: 2.8, h: 1.8, up: 0.15, f: 46, to: { d: 2.5 }, t1: tN });
    if (t > tS) st(c, 'SURDO', tS - 0.05, 300, 120);
  } else {
    c.track('seu', [{ t: 0, p: SEU, ry: PI, a: 'idle', e2: 'sad' }]);
    c.track('bia', [{ t: 0, p: BIA, ry: 0.2, a: 'shrug', e2: 'worried' }]);
    c.track('caio', [{ t: 0, p: CAIO, ry: 0.3, a: 'shrug', e2: 'worried' }]);
    W(c, { t0: tN - 0.15, to: { d: 4.9 } });
    big(c, 'NINGUÉM SABIA FALAR 🤷', 'white', tN, c.dur, 300, 54);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; c.env('house', { night: true, tv: false }); hideAll(c, ['bia']); c.sfx('tick', 0, 0.3);
  const tT = c.at('três meses'); const tN = c.at('toda noite');
  c.track('bia', [{ t: 0, p: [0, 0.56, 2.15], ry: PI, a: 'sit', e2: 'happy', over: sign(t, 0.9) }]);
  c.prop('laptop', { p: [0, 0.48, 0.75], r: [0, 0, 0], s: 2.2 });
  c.prop('book', { p: [0.55, 0.5, 0.55], r: [0, 0.5, 0], s: 1.6 });
  c.glow([0, 1.0, 1.2], 0x9fd6ff, 6);
  c.frame([0, 0.56, 2.15], { yaw: PI - 0.35, d: 4.2, h: 1.35, up: 0.35, f: 46, to: { d: 3.8 } });
  const d = Math.max(1, Math.round(lerp(1, 90, ease.io(prog(t, tT - 0.2, c.dur - 0.4)))));
  st(c, `DIA ${d}`, 0.1, 1560, 110);
  if (t > tN) big(c, '🌙 DEPOIS DO SERVIÇO', 'blue', tN, c.dur, 300, 54);
};

SHOTS.s06 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia']); const tR = c.at('respondeu'); const tB = c.at('bom dia');
  c.track('seu', [{ t: 0, p: SEU, ry: PI - 0.5, a: 'point', e2: 'neutral' }, { t: tR - 0.2, p: SEU, ry: PI, a: 'idle', e2: t < tB + 0.3 ? 'neutral' : 'surprised' }]);
  c.track('bia', [{ t: 0, p: BIA, ry: 0, a: 'idle', e2: 'happy', over: t > tR ? sign(t, 1.1) : undefined }]);
  bread(c);
  if (t < tR - 0.15) c.frame('seu', { yaw: -0.85, d: 3.4, h: 1.7, up: 0.25, f: 46, to: { d: 3.1 }, t1: tR });
  else c.frame('bia', { yaw: -0.3, d: 3.0, h: 1.75, up: 0.2, f: 46, t0: tR - 0.15, to: { d: 2.7 } });
  big(c, '☀️ NUMA MANHÃ', 'white', 0.1, tR - 0.15, 300);
  if (t > tB) { c.bubble(c.CH.bia, '🤟 Bom dia!<br>O de sempre?', tB, c.dur, [0, 2.1, 0]); c.sfx('twinkle', tB, 0.4); }
};

SHOTS.s07 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia']); const tO = c.at('Os olhos'); c.sfx('heartbeat', 0.1, 0.45);
  c.track('seu', [{ t: 0, p: SEU, ry: PI, a: 'idle', e2: t < tO ? 'surprised' : 'cry' }]);
  c.track('bia', [{ t: 0, p: BIA, ry: 0, a: 'idle', e2: 'happy' }]);
  bread(c);
  c.frame('seu', { yaw: 0.35, d: 2.6, h: 1.8, up: 0.12, f: 46, to: { d: 2.0 } });
};

SHOTS.s08 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia']); const tF = c.at('faz vinte');
  c.track('seu', [{ t: 0, p: SEU, ry: PI, a: 'idle', e2: 'cry', over: sign(t, 0.55) }]);
  c.track('bia', [{ t: 0, p: BIA, ry: 0, a: 'idle', e2: t < tF + 1.2 ? 'surprised' : 'cry' }]);
  bread(c);
  if (t < tF + 1.4) c.frame('seu', { yaw: 0.5, d: 2.9, h: 1.8, up: 0.15, f: 46, to: { d: 2.6 }, t1: tF + 1.4 });
  else c.frame('bia', { yaw: -0.3, d: 2.7, h: 1.75, up: 0.18, f: 46, t0: tF + 1.4, to: { d: 2.4 } });
  c.bubble(c.CH.seu, 'Faz 20 anos que<br>ninguém aqui me<br>dá bom dia.', tF, tF + 1.4, [0, 2.15, 0]);
  if (t > tF + 1.4) c.sfx('aww', tF + 1.5, 0.3);
};

SHOTS.s09 = (c) => {
  const t = c.t; c.env('bakery'); hideAll(c, ['seu', 'bia', 'caio']); const tA = c.at('aqui a gente');
  c.track('seu', [{ t: 0, p: SEU, ry: PI - 0.4, a: 'idle', e2: 'happy', over: sign(t, 1) }]);
  c.track('bia', [{ t: 0, p: [0.9, 0, -2.3], ry: 0.25, a: 'idle', e2: 'happy', over: sign(t, 1, 1) }]);
  c.track('caio', [{ t: 0, p: [-0.4, 0, -2.3], ry: 0.35, a: t < tA ? 'idle' : 'wave', e2: 'happy' }]);
  bread(c);
  // placa no balcão
  c.frame([0.5, 0, -1.2], { yaw: 1.3, d: 5.6, h: 1.55, up: 0.45, f: 46, drop: 0.2, to: { d: 5.1 } });
  big(c, 'NO DIA SEGUINTE', 'white', 0.1, tA - 0.1, 300);
  if (t > tA - 0.1) big(c, '🤟 AQUI A GENTE<br>FALA LIBRAS', 'green', tA - 0.1, c.dur, 330, 62);
  if (t > tA) c.sfx('aww', tA + 0.3, 0.3);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
