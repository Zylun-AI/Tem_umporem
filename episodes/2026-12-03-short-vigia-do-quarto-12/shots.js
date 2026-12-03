// SHORT: "Ele conversava toda noite com um paciente em coma" — Roblox, 1080x1920.
// Quarto do `hospital` (à noite, power 1): chão x 20..32, z −5..5; cama do meio em x=26, z=−2.6 (cabeceira em z=−3.6, colchão y≈0.74).
// Desenhado aqui: cadeira ao lado da cama (x≈27.35), monitor cardíaco, porta "QUARTO 12" na parede z=5 (vão x 23.5..24.9), cobertor.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  jair: { shirt: 0x2b3a55, pants: 0x1c2230, skin: 'brown', hair: 'short', hairColor: 0x2a2a2a, beard: 0x9a9a9a, sleeves: 'long', hat: 'police', hatColor: 0x1c2230, belt: true },
  pac: { shirt: 0xbfdcef, pants: 0xbfdcef, skin: 'light', hair: 'short', hairColor: 0x5a3a1e, sleeves: 'short', faces: { tired: 'f15637848', happy: 'joyful-smile' } },
  enf: { shirt: 0x6fc3d6, pants: 0x6fc3d6, skin: 'tan', hair: 'bun', hairColor: 0x2a1a10, hat: 'nurse', female: true, sleeves: 'short' },
};

const BED = [26, 0, -2.6];
const CHAIR = [27.35, 0, -2.35];
const JAIR_SIT = [27.3, 0.36, -2.35];      // sentado olhando −x (pra cama)
const PAC_LIE = [26, 0.93, -1.62];          // deitado de costas, cabeça pra cabeceira (−z)
const DOOR = [24.2, 0, 4.1];                // logo depois da porta, dentro do quarto
const ROOM = (c) => c.env('hospital', { power: 1 });

let ADD = null;
function extras(c) {
  if (ADD) return ADD; const T = c.THREE; const g = new T.Group(); c.ENV.hospital.g.add(g);
  const box = (w, h, d, col, x, y, z, basic, parent = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); parent.add(m); return m; };
  const canvas = (w, h, fn) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h); const tx = new T.CanvasTexture(cv); return tx; };
  // cadeira (encosto do lado +x, porque o Jair olha −x)
  const ch = new T.Group(); ch.position.set(CHAIR[0], 0, CHAIR[2]); g.add(ch);
  box(0.55, 0.08, 0.55, 0x3a5f8a, 0, 0.48, 0, false, ch); box(0.08, 0.6, 0.55, 0x3a5f8a, 0.26, 0.8, 0, false, ch);
  for (const [x, z] of [[-0.23, -0.23], [0.23, -0.23], [-0.23, 0.23], [0.23, 0.23]]) box(0.05, 0.46, 0.05, 0x777777, x, 0.23, z, false, ch);
  // criado-mudo do outro lado da cama
  box(0.6, 0.7, 0.5, 0xd8d2c4, 24.9, 0.35, -3.2); box(0.18, 0.22, 0.18, 0xffffff, 24.85, 0.81, -3.2);
  // monitor cardíaco
  box(0.06, 1.4, 0.06, 0x888888, 27.0, 0.7, -3.55); box(0.12, 0.05, 0.4, 0x777777, 27.0, 0.03, -3.55);
  box(0.75, 0.5, 0.12, 0x2a2e33, 27.0, 1.6, -3.55);
  const ecg = canvas(256, 160, (x, w, h) => { x.fillStyle = '#031a0e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3dff7a'; x.lineWidth = 5; x.beginPath(); let px = 0; x.moveTo(0, 95); for (const s of [[40, 95], [52, 95], [60, 40], [70, 130], [78, 95], [140, 95], [152, 95], [160, 40], [170, 130], [178, 95], [256, 95]]) x.lineTo(s[0], s[1]); x.stroke(); x.fillStyle = '#3dff7a'; x.font = '900 34px Inter, sans-serif'; x.fillText('72', 196, 40); });
  const scr = new T.Mesh(new T.PlaneGeometry(0.66, 0.42), new T.MeshBasicMaterial({ map: ecg })); scr.position.set(27.0, 1.6, -3.485); g.add(scr);
  const glow = new T.PointLight(0x3dff7a, 0.35, 1.6); glow.position.set(27.0, 1.6, -3.3); g.add(glow);
  const lamp = new T.PointLight(0xffe2b8, 1.6, 14); lamp.position.set(26, 2.9, 0.5); g.add(lamp); box(0.8, 0.05, 0.4, 0xfff1d6, 26, 3.08, 0.5, true);
  // cobertor (sobre as pernas do paciente) e travesseiro
  const blanket = box(1.5, 0.14, 1.75, 0x9cc7e6, 26, 0.8, -2.05); const pillow = box(0.7, 0.16, 0.42, 0xffffff, 26, 0.8, -3.35);
  // porta na parede z=5 (face interna em z≈4.9): vão x 23.5..24.9
  // abre um vão de verdade na parede z=5 do quarto (esconde a parede inteira e refaz em 3 pedaços)
  c.ENV.hospital.g.traverse((m) => { if (m.isMesh && m.parent && m.parent.position.x === 26 && Math.abs(m.position.z - 5) < 0.01 && Math.abs(m.position.y - 1.6) < 0.01) m.visible = false; });
  box(3.45, 3.2, 0.2, 0xe9efec, 21.725, 1.6, 5); box(7.05, 3.2, 0.2, 0xe9efec, 28.475, 1.6, 5); box(1.5, 0.75, 0.2, 0xe9efec, 24.2, 2.825, 5);
  // pedacinho de corredor atrás do vão (a porta abre pra fora, pro corredor)
  box(1.5, 0.02, 2.0, 0x9bb0a6, 24.2, 0.01, 6.0); box(0.1, 2.6, 2.0, 0xe9efec, 23.4, 1.3, 6.0); box(0.1, 2.6, 2.0, 0xe9efec, 25.0, 1.3, 6.0); box(1.6, 0.1, 2.0, 0xe9efec, 24.2, 2.6, 6.0);
  box(1.5, 2.6, 0.04, 0xd7e6ec, 24.2, 1.3, 7.0, true); const cl = new T.PointLight(0xe8f4ff, 1.2, 4); cl.position.set(24.2, 2.3, 6.0); g.add(cl);
  box(0.12, 2.45, 0.16, 0xffffff, 23.45, 1.225, 4.85); box(0.12, 2.45, 0.16, 0xffffff, 24.95, 1.225, 4.85); box(1.6, 0.12, 0.16, 0xffffff, 24.2, 2.45, 4.85);
  const hinge = new T.Group(); hinge.position.set(23.52, 0, 5.0); g.add(hinge);
  box(1.36, 2.3, 0.06, 0x8a6a4a, 0.68, 1.15, 0, false, hinge); box(0.06, 0.06, 0.12, 0xd4af37, 1.2, 1.1, -0.05, false, hinge);
  const sg = canvas(512, 160, (x, w, h) => { x.fillStyle = '#e8f6f1'; x.fillRect(0, 0, w, h); x.strokeStyle = '#16665b'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#16665b'; x.font = '900 84px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('QUARTO 12', w / 2, 112); });
  const sign = new T.Mesh(new T.PlaneGeometry(1.3, 0.4), new T.MeshBasicMaterial({ map: sg })); sign.position.set(24.2, 2.8, 4.86); sign.rotation.y = PI; g.add(sign);
  ADD = { g, hinge, blanket, pillow, sign }; return ADD;
}
// door: 0 fechada .. 1 aberta (abre pra dentro do quarto); bed: 'full' (paciente) | 'empty'
function set(c, { door = 1, bed = 'full', sign = true } = {}) {
  const A = extras(c); A.hinge.rotation.y = -1.35 * clamp(door); A.sign.visible = sign;
  A.blanket.visible = bed === 'full'; A.blanket.scale.y = bed === 'full' ? 3.2 : 1; A.blanket.position.set(26, bed === 'full' ? 1.0 : 0.78, bed === 'full' ? -2.15 : -1.75); A.blanket.rotation.y = bed === 'full' ? 0 : 0.25;
}
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const lie = (c) => c.track('pac', [{ t: 0, p: PAC_LIE, ry: 0, rx: -PI / 2, a: 'lie', e2: 'tired' }]);
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
const beep = (c) => { for (let k = 0; k < c.dur; k += 1.0) c.sfx('tick', k + 0.05, 0.18); };

SHOTS.s01 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac']); lie(c); beep(c); const tQ = c.at('quarto doze'); const tP = c.at('puxava');
  set(c, { door: t < tQ ? prog(t, 0.1, 0.9) : 1 });
  if (t < tP - 0.2) {
    c.track('jair', [{ t: 0, p: [24.2, 0, 4.6], ry: PI, a: 'idle', e2: 'neutral', hold: 'light' }, { t: 0.9, p: [24.2, 0, 4.6], ry: PI, a: 'walk', e2: 'neutral', hold: 'light' }, { t: tP, p: [24.6, 0, 2.2], ry: PI - 0.3, a: 'walk', e2: 'happy', hold: 'light' }]);
    c.frame([24.3, 0, 3.4], { yaw: PI + 0.35, d: 4.6, h: 1.55, up: 0.35, f: 50, drop: 0.2, to: { d: 4.2 } });
    big(c, '🌙 3:00 DA MANHÃ', 'blue', 0.1, c.dur, 300, 62);
  } else {
    c.sfx('rustle', tP, 0.5);
    c.track('jair', [{ t: 0, p: [CHAIR[0] + 0.1, 0, CHAIR[2] + 0.9], ry: -PI / 2, a: 'idle', e2: 'happy' }, { t: tP + 0.5, p: [CHAIR[0] - 0.05, 0, CHAIR[2] + 0.2], ry: -PI / 2, a: 'idle', e2: 'happy' }, { t: tP + 0.9, p: JAIR_SIT, ry: -PI / 2, a: 'sit', e2: 'happy' }]);
    c.frame([27.0, 0.3, -2.2], { yaw: -PI / 2 + 0.9, d: 4.4, h: 1.55, up: 0.35, f: 48, t0: tP - 0.2, to: { d: 4.0 } });
  }
};

SHOTS.s02 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac']); lie(c); set(c); beep(c); const tC = c.at('coma'); const tN = c.at('Ninguém');
  c.track('jair', [{ t: 0, p: JAIR_SIT, ry: -PI / 2, a: 'sit', e2: 'neutral' }]);
  if (t < tN - 0.15) {
    c.frame([26, 1.0, -3.0], { yaw: -0.8, d: 2.3, h: 0.25, up: 1.5, f: 46, to: { d: 2.0 } });
    if (t > tC) st(c, 'COMA', tC - 0.05, 300, 120);
    if (t > tC + 0.5) big(c, '4 MESES', 'white', tC + 0.5, c.dur, 520, 54);
  } else {
    c.frame([25.5, 0, -2.0], { yaw: -0.5, d: 6.0, h: 1.7, up: 0.6, f: 48, drop: 0.2, t0: tN - 0.15, to: { d: 5.5 } });
    big(c, '0 VISITAS', 'red', tN, c.dur, 300, 64);
  }
};

SHOTS.s03 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac']); lie(c); set(c); const tP = c.at('placar'); const tC = c.at('a chuva'); const tPi = c.at('as piadas');
  c.track('jair', [{ t: 0, p: JAIR_SIT, ry: -PI / 2, a: 'talk', e2: t < tPi ? 'happy' : 'smirk' }]);
  c.frame([26.85, 0.6, -2.6], { yaw: -PI / 2 + 0.45, d: 3.4, h: 1.45, up: 0.8, f: 46, to: { d: 3.0 } });
  const b = t < tC ? '⚽ 2 x 1!' : t < tPi ? '🌧️ Choveu<br>pra caramba…' : '😂 E o porteiro<br>falou que…';
  if (t > tP - 0.1) c.bubble(c.CH.jair, b, tP - 0.1, c.dur, [0, 1.75, 0]);
  if (t > tPi) c.sfx('laugh', tPi + 0.4, 0.25);
};

SHOTS.s04 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac', 'enf']); lie(c); set(c); const tS = c.at('Seu Jair');
  c.track('jair', [{ t: 0, p: JAIR_SIT, ry: -PI / 2 + 0.5, a: 'sit', e2: 'neutral' }]);
  c.track('enf', [{ t: 0, p: [26.4, 0, 0.2], ry: PI + 0.45, a: t < tS ? 'idle' : 'shrug', e2: 'smirk', hold: 'paper' }]);
  c.frame('enf', { yaw: 0.35, d: 3.1, h: 1.75, up: 0.2, f: 46, to: { d: 2.8 } });
  c.sfx('laugh', 0.2, 0.25);
  if (t > tS) c.bubble(c.CH.enf, 'Seu Jair, ele não<br>escuta nada! 😅', tS, c.dur, [0, 2.1, 0]);
};

SHOTS.s05 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac', 'enf']); lie(c); set(c); const tE = c.at('escuta sim'); const tN = c.at('Ninguém merece');
  c.track('jair', [{ t: 0, p: JAIR_SIT, ry: -PI / 2 + 0.5, a: t < tN ? 'idle' : 'talk', e2: t < tN ? 'smirk' : 'happy' }]);
  c.track('enf', [{ t: 0, p: [26.4, 0, 0.2], ry: PI + 0.45, a: 'idle', e2: t < tN ? 'surprised' : 'happy', hold: 'paper' }]);
  if (t < tN - 0.15) c.frame('jair', { yaw: 0.45, d: 3.1, h: 1.8, up: 0.1, f: 46, to: { d: 2.8 }, t1: tN });
  else c.frame([26.9, 0.3, -2.0], { yaw: -PI / 2 + 0.75, d: 3.6, h: 1.85, up: 0.3, f: 46, t0: tN - 0.15, to: { d: 3.3 } });
  if (t > tE - 0.1 && t < tN - 0.15) c.bubble(c.CH.jair, 'Escuta sim. 😌', tE - 0.1, tN - 0.15, [0, 2.2, 0]);
  if (t > tN) big(c, 'SEM SABER DO<br>CAMPEONATO? 🏆', 'gold', tN, c.dur, 320, 58);
};

SHOTS.s06 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair']); const tA = c.at('abriu a porta'); const tC = c.at('a cama'); const tV = c.at('vazia');
  set(c, { door: prog(t, tA - 0.2, tA + 0.6), bed: 'empty' }); c.sfx('door', tA - 0.1, 0.5);
  if (t < tC - 0.1) {
    c.track('jair', [{ t: 0, p: [24.45, 0, 6.4], ry: PI, a: 'idle', e2: 'happy', hold: 'light' }, { t: tA + 0.4, p: [24.45, 0, 6.3], ry: PI, a: 'walk', e2: 'happy', hold: 'light' }, { t: tC, p: [24.25, 0, 4.0], ry: PI, a: 'walk', e2: 'happy', hold: 'light' }]);
    c.frame([24.2, 0, 4.4], { yaw: PI, d: 4.2, h: 1.6, up: 0.35, f: 50, drop: 0.2 });
    big(c, 'NUMA NOITE…', 'white', 0.1, c.dur, 300, 60);
  } else {
    c.track('jair', [{ t: 0, p: [24.25, 0, 3.9], ry: PI + 0.25, a: 'idle', e2: 'surprised', hold: 'light' }]);
    c.frame([26, 0.75, -2.5], { yaw: 0.35, d: 3.6, h: 1.3, up: 0.8, f: 46, t0: tC - 0.1, to: { d: 3.1 } });
    if (t > tV) { st(c, 'VAZIA', tV - 0.05, 300, 130); c.sfx('dramatic', tV, 0.5); }
  }
};

SHOTS.s07 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair']); set(c, { bed: 'empty' }); c.sfx('heartbeat', 0.1, 0.5); const tV = c.at('uma voz'); const tP = c.at('da porta');
  c.track('jair', [{ t: 0, p: [25.4, 0, -0.6], ry: PI - 0.3, a: 'idle', e2: 'scared', hold: 'light' }, { t: tV, p: [25.4, 0, -0.6], ry: PI - 0.3, a: 'idle', e2: 'scared', hold: 'light' }, { t: tV + 0.5, p: [25.4, 0, -0.6], ry: -0.2, a: 'turn', e2: 'surprised', hold: 'light' }]);
  if (t < tV - 0.1) c.frame('jair', { yaw: 0.1, d: 2.7, h: 1.8, up: 0.15, f: 46, to: { d: 2.2 }, t1: tV });
  else c.frame([25.4, 0, -0.6], { yaw: 0.15, d: 2.9, h: 1.8, up: 0.2, f: 46, t0: tV - 0.1, to: { d: 2.6 } });
  if (t > tP) big(c, '🗣️ “Seu Jair…”', 'white', tP, c.dur, 320, 60);
};

SHOTS.s08 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac', 'enf']); set(c, { bed: 'empty', sign: false }); const tR = c.at('roubado');
  c.track('pac', [{ t: 0, p: [24.1, 0, 4.0], ry: PI + 0.15, a: 'idle', e2: 'happy' }]);
  c.track('enf', [{ t: 0, p: [25.1, 0, 4.25], ry: PI - 0.3, a: 'clap', e2: 'happy' }]);
  c.track('jair', [{ t: 0, p: [25.4, 0, -0.6], ry: -0.2, a: 'idle', e2: 'surprised', hold: 'light' }]);
  if (t < c.dur - 1.3) {
    c.frame('pac', { yaw: 0.2, d: 2.9, h: 1.75, up: 0.2, f: 46, to: { d: 2.6 }, t1: c.dur - 1.3 });
    c.bubble(c.CH.pac, 'E aí, Seu Jair? 😄', 0.1, tR - 0.2, [0, 2.1, 0]);
    if (t > tR - 0.2) c.bubble(c.CH.pac, 'O pênalti foi<br>roubado ou não? ⚽', tR - 0.2, c.dur, [0, 2.1, 0]);
  } else {
    c.track('jair', [{ t: 0, p: [25.4, 0, -0.6], ry: -0.2, a: 'idle', e2: 'cry', hold: 'light' }]);
    c.frame('jair', { yaw: 0.0, d: 2.5, h: 1.8, up: 0.15, f: 46, t0: c.dur - 1.3, to: { d: 2.2 } }); c.sfx('aww', c.dur - 1.2, 0.3);
  }
};

SHOTS.s09 = (c) => {
  const t = c.t; ROOM(c); hideAll(c, ['jair', 'pac', 'enf']); set(c, { bed: 'empty', sign: false }); const tE = c.at('E pediu'); const tJ = c.at('o Jair chegar');
  c.track('jair', [{ t: 0, p: [24.15, 0, 3.75], ry: PI + 0.15, a: 'hug', e2: 'cry' }]);
  c.track('pac', [{ t: 0, p: [24.35, 0, 2.95], ry: 0.15, a: 'hug', e2: 'happy' }]);
  c.track('enf', [{ t: 0, p: [25.35, 0, 3.5], ry: -PI / 2 - 0.4, a: 'idle', e2: 'cry' }]);
  c.frame([24.25, 0, 3.35], { yaw: PI + 0.95, d: 3.2, h: 1.6, up: 0.35, f: 46, to: { d: 2.9 } });
  big(c, '☀️ ACORDOU À TARDE', 'white', 0.1, tE - 0.1, 300, 58);
  if (t > tE - 0.1) big(c, 'ESPEROU O JAIR 💚', 'green', tE - 0.1, c.dur, 300, 62);
  if (t > tJ) c.sfx('aww', tJ + 0.2, 0.3);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
