// SHORT: "O aluno chegava atrasado todo dia… até a professora descobrir o porquê" — Roblox, 1080x1920.
// Sala = `classroom` (carteiras em x −5.2/−1.8/1.6/5.0, z −1.6/1.0/3.6, cadeira em z+0.7; quadro z=−5.85; porta x=8, z≈2.2).
// Rua = `street` {tod:'dawn'} + casa do Caio desenhada aqui: parede em x=15.42 (z=DZ), muro baixo em x=14.2 com portão de grade.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  caio: { shirt: 0xffffff, pants: 0x1f3d7a, skin: 'brown', hair: 'short', hairColor: 0x1a1008, sleeves: 'short', logo: 'E', logoColor: '#1f3d7a' },
  irma: { shirt: 0xff8fb1, pants: 0x7a4ab5, skin: 'brown', hair: 'pony', hairColor: 0x1a1008, female: true, sleeves: 'short', faces: { happy: 'joyful-smile' } },
  lucia: { shirt: 0x2a9d8f, pants: 0x3a3a48, skin: 'tan', hair: 'long', hairColor: 0x4a2a14, female: true, sleeves: 'long', glasses: true },
};
const KID = 0.68, SIS = 0.46;
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- SALA ----------
const room = (c, txt = 'MATEMÁTICA', door = 0) => c.env('classroom', { door, board: (x, W, H) => { x.textAlign = 'center'; x.fillStyle = '#2a6ad6'; x.font = '900 120px Inter'; x.fillText(txt, W / 2, 330); } });
const TEACH = [2.6, 0, -4.0];
const kids = (c, skip = -1) => { const S = [[-5.2, 1.0], [-1.8, 1.0], [1.6, 1.0], [-5.2, 3.6], [-1.8, 3.6], [1.6, 3.6], [-5.2, -1.6], [-1.8, -1.6], [1.6, -1.6], [5.0, -1.6]]; S.forEach((sp, i) => { if (i !== skip) c.mini(i, { p: [sp[0], 0.36, sp[1] + 0.7], ry: PI, a: 'sit', e: i % 3 ? 'neutral' : 'happy', s: 0.85 }); }); };
const SEAT = [5.0, 0.36, 1.7];

// ---------- RUA: casa do Caio ----------
const DZ = 7, DX = 15.42, WX = 14.2;
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(0.12, 3.3, 5.0, 0xf3d9a6, DX + 0.02, 1.65, DZ);                    // parede da casinha (amarelinha)
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ);                     // batente
  box(0.12, 2.45, 1.25, 0x2f7a5a, DX - 0.06, 1.24, DZ);                  // porta verde
  box(0.06, 0.08, 0.08, 0xf2c94c, DX - 0.14, 1.2, DZ - 0.45);
  box(0.08, 0.9, 1.1, 0x9fd4ff, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75); // janela
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);                 // quintalzinho
  // muro baixo com vão do portão (z DZ−0.8 .. DZ+0.8)
  box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  // portão de grade (dobradiça em z = DZ−0.8, abre pra dentro do quintal = +x)
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  // número
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('52', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  // vaso
  box(0.4, 0.4, 0.4, 0xa0522d, DX - 0.4, 0.32, DZ - 1.7); const pl = new T.Mesh(new T.IcosahedronGeometry(0.32, 1), new T.MeshLambertMaterial({ color: 0x3f9d4a })); pl.position.set(DX - 0.4, 0.74, DZ - 1.7); g.add(pl);
  FAC = { g, gate }; return FAC;
}
const street = (c, gate = 0) => { c.env('street', { tod: 'dawn', cars: false }); const F = facade(c); F.gate.rotation.y = gate * 0.85; };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; room(c, 'MATEMÁTICA', 1); hideAll(c, ['caio', 'lucia']); kids(c, 2); const tV = c.at('vinte minutos'); const tT = c.at('Todo dia');
  c.sfx('door', 0.1, 0.5); c.sfx('footsteps', 0.3, 0.4);
  c.track('lucia', [{ t: 0, p: TEACH, ry: 0.4, a: 'idle', e2: 'neutral' }, { t: tV, p: TEACH, ry: 0.9, a: 'idle', e2: 'angry' }]);
  c.track('caio', [{ t: 0, p: [8.7, 0, 2.2], ry: -PI / 2, a: 'run', e2: 'worried', hold: 'bag', s: KID }, { t: 1.4, p: [6.6, 0, 2.2], ry: -PI / 2, a: 'idle', e2: 'worried', hold: 'bag', s: KID }]);
  if (t < tV - 0.1) c.frame([6.2, 0, 2.2], { yaw: -1.1, d: 4.6, h: 1.5, up: 0.3, f: 50, to: { d: 4.1 } });
  else c.cam([{ t: tV - 0.1, p: [4.1, 1.6, 3.3], l: [6.6, 1.2, 2.2], f: 46 }, { t: c.dur, p: [4.4, 1.6, 3.1], l: [6.6, 1.2, 2.2], f: 46 }]);
  big(c, '📅 TODO DIA', 'white', tT, tV - 0.1, 300, 58);
  if (t > tV) { st(c, '⏰ +20 MIN', tV, 300, 104); c.sfx('tick', tV, 0.3); }
};

SHOTS.s02 = (c) => {
  const t = c.t; room(c); hideAll(c, ['caio', 'lucia']); kids(c, 9); const tA = c.at('mais um atraso'); const tD = c.at('pra diretoria');
  c.track('lucia', [{ t: 0, p: [6.7, 0, 0.4], ry: -0.92, a: t < tD ? 'talk' : 'point', e2: 'angry' }]);
  c.track('caio', [{ t: 0, p: SEAT, ry: PI - 0.6, a: 'sit', e2: t < tD ? 'worried' : 'sad', s: KID }]);
  if (t < tD - 0.1) {
    c.cam([{ t: 0, p: [3.6, 2.0, -0.35], l: [6.7, 1.6, 0.4], f: 46 }, { t: c.dur, p: [3.9, 2.0, -0.3], l: [6.7, 1.6, 0.4], f: 46 }]);
    big(c, 'PROFESSORA LÚCIA', 'blue', 0.1, tA, 300, 56);
    if (t > tA) c.bubble(c.CH.lucia, 'Mais um atraso…', tA, c.dur, [0, 2.3, 0]);
  } else {
    c.cam([{ t: tD - 0.1, p: [5.6, 1.95, -0.9], l: [5.0, 1.2, 1.7], f: 46 }, { t: c.dur, p: [5.5, 1.9, -0.7], l: [5.0, 1.2, 1.7], f: 46 }]);
    st(c, 'DIRETORIA! 😠', tD, 300, 96, '#ff4d4d'); c.sfx('boom', tD, 0.3);
  }
};

SHOTS.s03 = (c) => {
  const t = c.t; street(c); hideAll(c, ['lucia']); c.sfx('footsteps', 0.1, 0.35); const tR = c.at('pela rua');
  c.track('lucia', [{ t: 0, p: [11.4, 0.12, -6], ry: 0, a: 'walk', e2: 'neutral', hold: 'bag' }, { t: c.dur, p: [11.4, 0.12, 0.5], ry: 0, a: 'walk', e2: 'neutral', hold: 'bag' }]);
  if (t < tR - 0.15) c.frame('lucia', { yaw: 0.6, d: 4.6, h: 2.0, up: 0.4, f: 48, to: { d: 4.0 }, t1: tR });
  else c.frame('lucia', { yaw: -0.35, d: 3.2, h: 2.05, up: 0.15, f: 46, t0: tR - 0.15, to: { d: 2.5 } });
  big(c, '🌅 6 DA MANHÃ', 'gold', 0.15, c.dur, 300, 58);
  if (t > tR) big(c, '🏠 A RUA DO CAIO', 'white', tR, c.dur, 420, 52);
};

// Caio e a irmã saem do portão e andam pela calçada (rumo a −z)
const pair = (c, t0, z0, z1, o = {}) => {
  c.track('caio', [{ t: 0, p: [12.7, 0.12, z0], ry: PI, a: 'walk', e2: 'neutral', hold: 'bag', s: KID }, { t: c.dur, p: [12.7, 0.12, z1], ry: PI, a: 'walk', e2: 'neutral', hold: 'bag', s: KID, ...o.caio }]);
  c.track('irma', [{ t: 0, p: [12.0, 0.12, z0], ry: PI, a: 'walk', e2: 'happy', hold: 'bag', s: SIS }, { t: c.dur, p: [12.0, 0.12, z1], ry: PI, a: 'walk', e2: 'happy', hold: 'bag', s: SIS, ...o.irma }]);
};

SHOTS.s04 = (c) => {
  const t = c.t; street(c); hideAll(c, ['caio', 'irma', 'lucia']); const tD = c.at('duas mochilas'); const tM = c.at('menininha');
  pair(c, 0, 6.2, 3.0);
  c.track('lucia', [{ t: 0, p: [9.9, 0.12, -3.6], ry: 0.25, a: 'idle', e2: t < tM ? 'neutral' : 'surprised', hold: 'bag' }]);
  const zc = lerp(6.2, 3.0, t / c.dur);
  if (t < tM - 0.15) { c.camSet([10.5, 1.6, zc - 3.9], [12.35, 1.15, zc], 46); if (t > tD) big(c, '🎒🎒 DUAS MOCHILAS', 'gold', tD, c.dur, 300, 56); }
  else { c.camSet([10.6, 1.1, zc - 2.9], [12.0, 0.8, zc], 46); big(c, '👧 E UMA MENININHA', 'white', tM, c.dur, 300, 56); }
};

SHOTS.s05 = (c) => {
  const t = c.t; street(c); hideAll(c, ['caio', 'irma']); const tA = c.at('A mãe');
  pair(c, 0, 2.6, 0.2);
  const zc = lerp(2.6, 0.2, t / c.dur);
  if (t < tA - 0.15) { c.camSet([10.9, 1.05, zc - 2.3], [12.0, 0.8, zc], 44); big(c, 'A IRMÃ, 5 ANOS', 'white', 0.15, c.dur, 300, 58); }
  else { c.camSet([11.5, 1.55, zc - 2.7], [12.65, 1.2, zc], 46); st(c, '👩 MÃE: TRABALHO ÀS 5H', tA, 300, 62); }
};

// mapinha do bairro
const map = (c, t0) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const d = clamp(prog(t, t0 + 0.2, t0 + 1.6));
  c.ui(`<div class="abs" style="left:80px;right:80px;top:150px;height:330px;border-radius:26px;background:#f7f1e3;border:6px solid #2b2d42;box-shadow:0 18px 40px rgba(0,0,0,.45);opacity:${k};transform:scale(${0.85 + 0.15 * k})">
    <svg viewBox="0 0 920 330" width="100%" height="100%"><path d="M120 250 C 300 250, 380 80, 520 110 S 760 260, 820 90" fill="none" stroke="#d62828" stroke-width="14" stroke-dasharray="26 18" stroke-linecap="round" pathLength="1" style="stroke-dasharray:${d} 1"/></svg>
    <div class="abs" style="left:40px;top:205px;font-size:84px">🏠</div><div class="abs" style="left:440px;top:150px;font-size:80px">🏫</div><div class="abs" style="left:770px;top:10px;font-size:84px">🧸</div>
    <div class="abs" style="left:385px;top:250px;font-size:30px;font-weight:900;color:#2b2d42">ESCOLA DO CAIO</div><div class="abs" style="left:640px;top:110px;font-size:30px;font-weight:900;color:#2b2d42">ESCOLINHA</div></div>`); };

SHOTS.s06 = (c) => {
  const t = c.t; street(c); hideAll(c, ['caio', 'irma']); const tO = c.at('do outro lado');
  pair(c, 0, -2, -9);
  const zc = lerp(-2, -9, t / c.dur); c.camSet([10.6, 3.0, zc + 6.5 + 0.4 * t], [12.3, 0.9, zc - 1.5], 48);
  map(c, Math.min(0.3, tO));
  if (t > tO) big(c, 'DO OUTRO LADO DO BAIRRO', 'gold', tO, c.dur, 560, 50);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tA = c.at('abriu o portão'); const tP = c.at('a professora'); street(c, ease.io(prog(t, tA - 0.2, tA + 0.5))); hideAll(c, ['caio', 'irma', 'lucia']);
  c.sfx('click', tA, 0.5);
  c.track('caio', [{ t: 0, p: [14.85, 0.12, DZ - 0.35], ry: -PI / 2, a: 'idle', e2: 'neutral', hold: 'bag', s: KID }, { t: tP, p: [14.85, 0.12, DZ - 0.35], ry: -PI / 2, a: 'idle', e2: 'surprised', hold: 'bag', s: KID }]);
  c.track('irma', [{ t: 0, p: [14.7, 0.12, DZ + 0.3], ry: -PI / 2, a: 'idle', e2: 'happy', hold: 'bag', s: SIS }]);
  c.track('lucia', [{ t: 0, p: [12.6, 0.12, DZ], ry: PI / 2, a: 'idle', e2: 'happy', hold: 'bag' }, { t: tP + 0.3, p: [12.6, 0.12, DZ], ry: PI / 2, a: 'wave', e2: 'happy', hold: 'bag' }]);
  if (t < tP - 0.15) { c.cam([{ t: 0, p: [11.9, 1.7, DZ + 1.7], l: [14.7, 1.0, DZ], f: 46 }, { t: c.dur, p: [12.1, 1.65, DZ + 1.5], l: [14.7, 1.0, DZ], f: 46 }]); big(c, '🌅 NO OUTRO DIA', 'gold', 0.15, tP, 300, 58); }
  else { c.frame('lucia', { yaw: 0.3, d: 3.2, h: 2.05, up: 0.2, f: 46, t0: tP - 0.15, to: { d: 2.9 } }); st(c, 'A PROFESSORA?! 😳', tP, 230, 84); }
};

SHOTS.s08 = (c) => {
  const t = c.t; street(c, 1); hideAll(c, ['caio', 'irma', 'lucia']); const tF = c.at('no meu caminho'); const tL = c.at('Deixa que eu levo');
  c.track('lucia', [{ t: 0, p: [12.6, 0.12, DZ], ry: PI / 2 - 0.2, a: 'talk', e2: 'happy', hold: 'bag' }, { t: tL, p: [12.6, 0.12, DZ], ry: PI / 2 + 0.35, a: 'talk', e2: 'happy', hold: 'bag', over: { rsx: -1.2 } }]);
  c.track('caio', [{ t: 0, p: [13.6, 0.12, DZ + 0.55], ry: -2.07, a: 'idle', e2: 'surprised', hold: 'bag', s: KID }, { t: tL + 0.3, p: [13.6, 0.12, DZ + 0.55], ry: -2.07, a: 'idle', e2: 'cry', hold: 'bag', s: KID }]);
  c.track('irma', [{ t: 0, p: [13.7, 0.12, DZ - 0.45], ry: -1.18, a: 'idle', e2: 'happy', hold: 'bag', s: SIS }, { t: tL + 0.2, p: [13.7, 0.12, DZ - 0.45], ry: -1.18, a: 'idle', e2: 'happy', hold: 'bag', s: SIS }, { t: tL + 0.9, p: [13.55, 0.12, DZ - 0.45], ry: -1.18, a: 'wave', e2: 'happy', hold: 'bag', s: SIS }]);
  if (t < tL - 0.15) { c.cam([{ t: 0, p: [13.9, 1.8, DZ + 3.7], l: [13.0, 1.3, DZ], f: 46 }, { t: c.dur, p: [13.8, 1.8, DZ + 3.3], l: [13.0, 1.3, DZ], f: 46 }]); c.bubble(c.CH.lucia, 'Ela fica no<br>meu caminho. 😊', 0.3, c.dur, [0, 2.3, 0]); }
  else { c.cam([{ t: tL - 0.15, p: [13.95, 2.2, DZ - 3.2], l: [12.9, 1.35, DZ + 0.1], f: 46 }, { t: c.dur, p: [13.9, 2.15, DZ - 2.9], l: [12.9, 1.35, DZ + 0.1], f: 46 }]); c.bubble(c.CH.lucia, 'Deixa que eu levo. 💚', tL - 0.1, c.dur, [0, 2.3, 0]); }
};

SHOTS.s09 = (c) => {
  const t = c.t; room(c, 'BOM DIA, CAIO! ☀'); hideAll(c, ['caio', 'lucia']); kids(c, 9); const tS = c.at('chegou antes');
  c.track('caio', [{ t: 0, p: SEAT, ry: PI, a: 'sit', e2: 'happy', s: KID }, { t: tS + 0.3, p: SEAT, ry: PI, a: 'cheer', e2: 'happy', s: KID, y: 0.36 }]);
  c.track('lucia', [{ t: 0, p: TEACH, ry: 0.5, a: 'idle', e2: 'happy' }, { t: tS + 0.3, p: TEACH, ry: 0.5, a: 'clap', e2: 'happy' }]);
  if (t < tS - 0.15) c.cam([{ t: 0, p: [6.8, 2.5, -4.8], l: [4.0, 0.9, 1.8], f: 50 }, { t: tS, p: [6.6, 2.4, -4.3], l: [4.1, 0.9, 1.8], f: 50 }]);
  else c.cam([{ t: tS - 0.15, p: [5.9, 2.2, -1.1], l: [5.0, 1.55, 1.7], f: 46 }, { t: c.dur, p: [5.8, 2.15, -0.9], l: [5.0, 1.55, 1.7], f: 46 }]);
  big(c, '⏰ 6:58', 'white', 0.2, tS, 300, 64);
  if (t > tS) { st(c, '🔔 ANTES DO SINAL!', tS, 240, 82, '#4ade80'); c.sfx('ding', tS + 0.2, 0.4); c.sfx('twinkle', tS, 0.4); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
