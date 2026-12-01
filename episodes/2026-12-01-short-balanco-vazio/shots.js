// SHORT: "Ele empurrava um balanço vazio todo dia" — Roblox, 1080x1920.
// Cenário: `park`. Balanço com eixo em (10,5; 2,75; −2,5), assento a 2,1 m abaixo, balança em z (rotation.x = sin(2,4t)·swing).
// Quem empurra fica em z≈−0,9 olhando −z; quem senta olha −z (costas para quem empurra). Câmera do lado −z (de frente).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  antonio: { shirt: 0x8a6d4b, pants: 0x3b3b46, skin: 'light', hair: 'short', hairColor: 0xeeeeee, sleeves: 'long', vest: 0x5a4632, glasses: true, beard: 0xdddddd },
  jovem: { shirt: 0x3a6ea5, pants: 0x2d2d38, skin: 'light', hair: 'short', hairColor: 0x3b2a1e, sleeves: 'short' },
  filhaP: { shirt: 0xff7aa8, pants: 0x6a3d9a, skin: 'light', hair: 'pony', hairColor: 0x5a3a22, female: true, sleeves: 'short' },
  filha: { shirt: 0xe85d75, pants: 0x34344a, skin: 'light', hair: 'long', hairColor: 0x5a3a22, female: true, sleeves: 'long' },
  menina: { shirt: 0xffd23f, pants: 0x3a86ff, skin: 'brown', hair: 'curly', hairColor: 0x1e1410, female: true, sleeves: 'short' },
};

const SX = 10.5, SY = 2.75, SZ = -2.5, L = 2.1;
const amp = (c, a) => a;                                   // amplitude usada no env e no assento
const ang = (t, a) => Math.sin(t * 2.4) * a;
const seat = (t, a) => { const th = ang(t, a); return [SX, SY - L * Math.cos(th) + 0.03, SZ - L * Math.sin(th)]; };
const park = (c, swing = 0.35) => c.env('park', { swing });
const PUSH = [SX, 0, SZ + 1.55];
// quem empurra: braços pra frente quando o assento vem até ele
const pusher = (c, nome, a, e2 = 'happy', extra = {}) => { const th = ang(c.t, a); const near = th < -a * 0.35; c.track(nome, [Object.assign({ t: 0, p: PUSH, ry: PI, a: near ? 'carryidle' : 'idle', e2 }, extra)]); };
const sitter = (c, nome, a, s = 0.82, extra = {}) => { const p = seat(c.t, a); c.track(nome, [Object.assign({ t: 0, p: [p[0], p[1] - 0.17 * s / 0.82, p[2] + 0.05], ry: PI, a: 'sit', s }, extra)]); };
const baby = (c, a) => { const p = seat(c.t, a); c.prop('baby', { p: [p[0], p[1] + 0.62, p[2] - 0.3], r: [0, PI, 0], s: 2.2 }); };
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };

const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 1330, size = 100) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1080px;height:1920px;background:radial-gradient(ellipse at center, rgba(255,200,120,.10) 40%, rgba(90,50,10,.45) 100%);pointer-events:none"></div>`);

SHOTS.s01 = (c) => {
  const t = c.t; const A = 0.38; park(c, A); hideAll(c, ['antonio']); c.sfx('wind', 0, 0.2); const tV = c.at('vazio');
  pusher(c, 'antonio', A, 'happy');

  if (t < tV - 0.3) c.frame([SX, 1.2, SZ - 0.2], { yaw: PI + 0.35, d: 7.5, h: 1.2, up: 0.35, f: 44, to: { d: 6.6 } });
  else c.frame([SX, 1.1, SZ - 0.3], { yaw: PI - 0.25, d: 4.6, h: 1.0, up: 0.3, f: 44, t0: tV - 0.3, to: { d: 4.1 } });
  big(c, '🌅 TODO FIM DE TARDE', 'white', 0.1, tV - 0.3, 300);
  if (t > tV - 0.1) st(c, 'VAZIO', tV - 0.1, 300, 120);
};

SHOTS.s02 = (c) => {
  const t = c.t; const A = 0.38; park(c, A); hideAll(c, ['antonio']); const tA = c.at('Achavam');
  pusher(c, 'antonio', A, 'happy');
  // duas moças no banco/caminho cochichando
  c.mini(0, { p: [-1.0, 0, -2.3], ry: PI / 2 + 0.35, a: 'talk', e: 'smirk', s: 0.82 });
  c.mini(1, { p: [-1.0, 0, -3.5], ry: PI / 2 - 0.25, a: 'lookaround', e: 'surprised', s: 0.82 });
  c.mini(2, { p: [0.4, 0, -0.9], ry: PI / 2 + 0.6, a: 'point', e: 'smirk', s: 0.82 });
  if (t < tA - 0.2) { c.frame([-0.6, 0, -2.6], { yaw: PI / 2 + 0.45, d: 5.0, h: 1.55, up: 0.2, f: 44, to: { d: 4.5 } }); big(c, '🤫 PSSIU…', 'white', 0.2, tA - 0.2, 300); }
  else { c.frame([SX, 1.2, SZ - 0.2], { yaw: PI + 0.55, d: 5.2, h: 1.0, up: 0.3, f: 44, t0: tA - 0.2, to: { d: 4.6 } }); big(c, '“PERDEU O JUÍZO”', 'white', tA, c.dur, 1330); }
};

SHOTS.s03 = (c) => {
  const t = c.t; const A = 0.38; park(c, A); hideAll(c, ['antonio', 'menina']); const tP = c.at('perguntou'); const tN = c.at('o nada');
  pusher(c, 'antonio', A, t < tP + 0.5 ? 'happy' : 'neutral');
  c.track('menina', [{ t: 0, p: [SX + 2.6, 0, SZ + 3.0], ry: -PI / 2 - 0.3, a: 'walk', e2: 'neutral', s: 0.5 }, { t: tP - 0.3, p: [SX + 1.25, 0, SZ + 1.95], ry: -PI / 2 - 0.2, a: 'talk', e2: 'surprised', s: 0.5 }, { t: tN, p: [SX + 1.25, 0, SZ + 1.95], ry: -PI / 2 - 0.2, a: 'shrug', e2: 'surprised', s: 0.5 }]);
  if (t < tP - 0.2) c.frame([SX + 0.7, 0, SZ + 1.8], { yaw: PI - 0.7, d: 5.0, h: 1.4, up: 0.35, f: 44, to: { d: 4.4 }, t1: tP });
  else c.frame('menina', { yaw: 0.35, d: 2.6, h: 1.05, up: 0.05, f: 44, t0: tP - 0.2, to: { d: 2.3 } });
  c.bubble(c.CH.menina, 'Por que o senhor<br>empurra o nada?', tP, c.dur, [0, 1.45, 0]);
};

SHOTS.s04 = (c) => {
  const t = c.t; const tF = c.at('ensinei'); 
  if (t < tF - 0.15) {
    park(c, 0.2); hideAll(c, ['antonio', 'menina']);
    c.track('antonio', [{ t: 0, p: PUSH, ry: PI / 2 + 0.6, a: 'talk', e2: 'happy' }]);
    c.track('menina', [{ t: 0, p: [SX + 1.25, 0, SZ + 1.95], ry: -PI / 2 - 0.2, a: 'idle', e2: 'neutral', s: 0.5 }]);
    c.frame('antonio', { yaw: 0.15, d: 2.4, h: 1.85, up: 0.15, f: 44, to: { d: 2.1 }, t1: tF });
  } else {
    const A = 0.55; park(c, A); hideAll(c, ['jovem', 'filhaP']);
    pusher(c, 'jovem', A, 'happy'); sitter(c, 'filhaP', A, 0.5, { e2: 'happy' });
    c.frame([SX, 1.0, SZ - 0.3], { yaw: PI - 0.25, d: 4.4, h: 0.9, up: 0.3, f: 44, t0: tF - 0.15, to: { d: 3.9 } });
    sepia(c); big(c, '⏪ 30 ANOS ATRÁS', 'white', tF - 0.15, c.dur, 300); c.sfx('laugh', tF + 0.3, 0.3);
    big(c, '“ENSINEI MINHA FILHA A VOAR”', 'gold', tF, c.dur, 1330, 50);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; park(c, 0.0); hideAll(c, ['jovem', 'filha']); const tO = c.at('outro lado');
  c.track('jovem', [{ t: 0, p: [0.7, 0, 3.2], ry: PI - 0.2, a: t < tO ? 'idle' : 'wave', e2: 'sad' }]);
  c.track('filha', [{ t: 0, p: [0.2, 0, 2.0], ry: PI, a: 'walk', e2: 'sad', hold: 'suitcase' }, { t: c.dur, p: [0.0, 0, -2.6], ry: PI, a: 'walk', e2: 'sad', hold: 'suitcase' }]);
  c.cam([{ t: 0, p: [2.6, 2.3, -7.5], l: [0.2, 1.3, 0.8], f: 44 }, { t: c.dur, p: [2.2, 2.1, -6.6], l: [0.2, 1.3, 0.4], f: 44 }]);
  sepia(c); big(c, '✈️ OUTRO LADO DO MUNDO', 'white', tO, c.dur, 300);
};

SHOTS.s06 = (c) => {
  const t = c.t; park(c, 0.04); hideAll(c, ['jovem', 'filha']); const tP = c.at('pai, cuida');
  c.track('filha', [{ t: 0, p: [-0.6, 0, 2.0], ry: PI / 2 + 0.25, a: 'talk', e2: 'cry' }]); c.prop('suitcase', { p: [-0.75, 0.3, 1.45], r: [0, 0.3, 0], s: 1.6 });
  c.track('jovem', [{ t: 0, p: [0.6, 0, 2.2], ry: -PI / 2 - 0.25, a: t < tP + 1.2 ? 'idle' : 'hug', e2: 'sad' }]);
  if (t < tP - 0.15) c.frame([0, 0, 2.1], { yaw: PI, d: 4.2, h: 1.6, up: 0.3, f: 44, to: { d: 3.8 }, t1: tP });
  else c.frame('filha', { yaw: 0.6, d: 2.9, h: 1.75, up: 0.15, f: 44, t0: tP - 0.15, to: { d: 2.6 } });
  sepia(c);
  c.bubble(c.CH.filha, 'Pai, cuida do<br>meu balanço.', tP, c.dur, [0, 2.05, 0]);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tE = c.at('Por quinze'); const tA = c.at('Até que'); const tN = c.at('não estava');
  if (t < tA - 0.2) {
    const A = 0.38; park(c, A); hideAll(c, ['antonio']); pusher(c, 'antonio', A, t < tE ? 'happy' : 'tired');
    const k = prog(t, 0, tA - 0.2);
    c.frame([SX, 1.1, SZ - 0.2], { yaw: PI + lerp(-0.5, 0.5, k), d: 5.0, h: 1.0, up: 0.3, f: 44 });
    const yrs = Math.max(1, Math.round(lerp(1, 15, ease.io(prog(t, tE - 0.2, tA - 0.4)))));
    st(c, `${yrs} ${yrs > 1 ? 'ANOS' : 'ANO'}`, 0.15, 300, 110);
  } else {
    park(c, 0.0); hideAll(c, ['antonio']);
    c.track('antonio', [{ t: 0, p: [SX - 3.5, 0, SZ + 5.0], ry: PI - 0.6, a: 'walk', e2: 'happy' }, { t: tN, p: [SX - 1.6, 0, SZ + 2.6], ry: PI - 0.6, a: 'idle', e2: 'surprised' }]);
    c.frame('antonio', { yaw: -0.2, d: 2.6, h: 1.85, up: 0.15, f: 44, t0: tA - 0.2, to: { d: 2.3 } });
    if (t > tN) { c.sfx('heartbeat', tN, 0.4); big(c, 'NÃO ESTAVA VAZIO', 'white', tN, c.dur, 1330); }
  }
};

SHOTS.s08 = (c) => {
  const t = c.t; const A = 0.0; park(c, A); hideAll(c, ['antonio', 'filha']); const tM = c.at('mulher'); const tB = c.at('bebê');
  sitter(c, 'filha', A, 0.82, { e2: 'happy', a: 'sit' }); baby(c, A);
  c.track('antonio', [{ t: 0, p: [SX - 1.6, 0, SZ + 2.6], ry: PI - 0.6, a: 'idle', e2: 'surprised' }]);
  if (t < tB - 0.2) c.cam([{ t: 0, p: [SX + 1.8, 2.1, SZ + 4.4], l: [SX, 1.2, SZ], f: 44 }, { t: tB, p: [SX + 1.4, 1.9, SZ + 3.4], l: [SX, 1.2, SZ], f: 42 }]);
  else c.frame('filha', { yaw: 0.3, d: 3.6, h: 1.95, up: 0.3, f: 44, t0: tB - 0.2, to: { d: 3.3 } });
  if (t > tB) big(c, '👶 UM BEBÊ NO COLO', 'white', tB, c.dur, 300);
};

SHOTS.s09 = (c) => {
  const t = c.t; const tE = c.at('empurra'); const A = 0.3 * ease.io(prog(t, tE + 0.6, tE + 1.6)); park(c, A); hideAll(c, ['antonio', 'filha']);
  sitter(c, 'filha', A, 0.82, { e2: 'happy', a: 'sit' }); baby(c, A);
  if (t < tE + 0.5) {
    c.track('antonio', [{ t: 0, p: [SX - 1.6, 0, SZ + 2.6], ry: PI - 0.6, a: 'idle', e2: 'cry' }]);
    c.frame('filha', { yaw: 0.15, d: 3.6, h: 1.95, up: 0.3, f: 44, to: { d: 3.3 }, t1: tE + 0.5 });
    c.bubble(c.CH.filha, 'Pai… agora<br>empurra nós duas?', 0.15, tE + 0.5, [0, 1.95, 0]);
  } else {
    pusher(c, 'antonio', A, 'cry', { p: [SX + 0.55, 0, SZ + 1.5] });
    c.frame([SX, 1.1, SZ - 0.2], { yaw: PI - 0.6, d: 5.0, h: 1.0, up: 0.3, f: 44, t0: tE + 0.5, to: { d: 4.5 } });
    c.sfx('aww', tE + 0.7, 0.35);
  }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
