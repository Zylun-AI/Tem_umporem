// SHORT: "O velhinho dançava sozinho na praça todo dia… até alguém perguntar pra quem" — Roblox, 1080x1920.
// Cenário: `park` (praça). As árvores com z<−12 são escondidas e no lugar entram (montados aqui):
//   rua em z −15..−21 (ao longo de x), calçada, e o HOSPITAL com fachada em z≈−24 (x −11..11, 4 andares de 3,2 m).
//   Janela da Dona Zizi = vão de verdade no 2º andar: x −4,2..−1,8, y 3,9..6,0; quartinho atrás (piso y=3,2, fundo z=−27,3).
// Seu Arlindo dança em A=(0,0,−9) olhando −z (pro hospital). Caixinha de som em (0,8; 0; −8,4).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  arlindo: { shirt: 0xf2efe6, pants: 0x3b3b46, skin: 'tan', hair: 'short', hairColor: 0xeeeeee, sleeves: 'long', vest: 0x7a2e3a, hat: 'fedora', hatColor: 0x4a4a52, beard: 0xdddddd },
  zizi: { female: true, shirt: 0xbfe3f2, pants: 0x9ccbe0, skin: 'tan', hair: 'bun', hairColor: 0xd9d9d9, sleeves: 'short' },
  bia: { female: true, shirt: 0xffd23f, pants: 0x3a5fcd, skin: 'brown', hair: 'curly', hairColor: 0x1e1410, sleeves: 'short' },
  kid1: { shirt: 0xe74c3c, pants: 0x2d2d38, skin: 'light', hair: 'spiky', hairColor: 0x3b2a1e, sleeves: 'short', hat: 'cap', hatColor: 0x1f4fa8 },
  kid2: { shirt: 0x2ecc71, pants: 0x34344a, skin: 'dark', hair: 'short', hairColor: 0x111111, sleeves: 'short' },
};
const A = [0, 0, -9];
const WX = -3, WY = 3.2, WZ = -24.9;          // onde a Zizi fica (piso do quarto)
const WIN = [WX, 4.95, -24.1];                // centro da janela (vão)
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- rua + hospital + caixinha de som ----------
let H = null;
function build(c) {
  if (H) return H; const T = c.THREE; const P = c.ENV.park.g; const g = new T.Group();
  for (const o of P.children) if (o.position.z < -12) o.visible = false;   // tira as árvores do fundo
  P.add(g);
  const box = (w, h, d, col, x, y, z, basic, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  // rua e calçadas
  box(120, 0.04, 6, 0x3b3b42, 0, 0.02, -18); for (let x = -58; x < 60; x += 4) box(2, 0.01, 0.18, 0xf2f2f2, x, 0.045, -18);
  box(120, 0.16, 2.2, 0xc9c5bb, 0, 0.08, -13.9); box(120, 0.16, 2.6, 0xc9c5bb, 0, 0.08, -22.3);
  for (let x = -6; x <= 6; x += 1.2) box(0.6, 0.012, 5.6, 0xf2f2f2, 8 + x, 0.05, -18);   // faixa de pedestre
  // HOSPITAL: fachada (laje com vão) + paredes laterais + corpo recuado
  const FZ = -24.15, wall = 0xeef3f1;
  const x0 = -4.2, x1 = -1.8, y0 = 3.9, y1 = 6.0;
  box(x0 + 11, 13, 0.3, wall, (-11 + x0) / 2, 6.5, FZ); box(11 - x1, 13, 0.3, wall, (x1 + 11) / 2, 6.5, FZ);
  box(x1 - x0, y0, 0.3, wall, (x0 + x1) / 2, y0 / 2, FZ); box(x1 - x0, 13 - y1, 0.3, wall, (x0 + x1) / 2, (13 + y1) / 2, FZ);
  for (const sx of [-11, 11]) box(0.3, 13, 10, wall, sx, 6.5, -29);
  box(22.3, 13, 6.7, 0xdfe6e4, 0, 6.5, -30.65); box(22.6, 0.4, 10.4, 0xcfd6d4, 0, 13.2, -29);
  for (let k = 1; k < 4; k++) box(22.4, 0.14, 0.4, 0xc9d3d1, 0, 3.2 * k, FZ + 0.2);
  // janelas de vidro (o vão da Zizi fica livre)
  for (let k = 0; k < 4; k++) for (const wx of [-9, -6, 0, 3, 6, 9, -3]) {
    if (k === 1 && wx === -3) continue; if (k === 3 && wx >= 0) continue; if (k === 0 && Math.abs(wx) < 2) continue;
    box(2.2, 1.9, 0.06, k === 0 ? 0xbfe6ff : 0x8fb8d6, wx, 3.2 * k + 1.85, FZ + 0.17, true); box(2.4, 0.12, 0.2, 0xffffff, wx, 3.2 * k + 0.85, FZ + 0.22);
  }
  // porta e marquise
  box(3.2, 2.8, 0.06, 0xbfe6ff, 0, 1.4, FZ + 0.17, true); box(0.1, 2.8, 0.1, 0x7a8a90, 0, 1.4, FZ + 0.2); box(5, 0.16, 2.4, 0xd9e2e0, 0, 3.0, FZ + 1.2);
  // placa HOSPITAL
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 192; const x = cv.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1024, 192);
  x.fillStyle = '#d62828'; x.fillRect(60, 40, 112, 112); x.fillStyle = '#fff'; x.fillRect(104, 56, 24, 80); x.fillRect(76, 84, 80, 24);
  x.fillStyle = '#1d4e89'; x.font = '900 120px Inter, sans-serif'; x.fillText('HOSPITAL', 230, 142);
  const sg = new T.Mesh(new T.PlaneGeometry(9, 1.7), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); sg.position.set(3.5, 11.3, FZ + 0.2); g.add(sg);
  // quartinho atrás da janela
  box(2.9, 0.1, 3.0, 0xd8cbb0, WX, 3.15, -25.75); box(2.9, 0.1, 3.0, 0xf5f2ea, WX, 6.4, -25.75);
  box(0.1, 3.3, 3.0, 0xf3e3c8, WX - 1.45, 4.8, -25.75); box(0.1, 3.3, 3.0, 0xf3e3c8, WX + 1.45, 4.8, -25.75); box(2.9, 3.3, 0.1, 0xf3e3c8, WX, 4.8, -27.2);
  box(0.7, 0.5, 0.04, 0x6b8f71, WX + 0.6, 5.3, -27.13); box(0.6, 0.4, 0.05, 0xf7d794, WX + 0.6, 5.3, -27.1, true);  // quadrinho
  box(0.3, 1.9, 0.12, 0xe8a0a8, x0 + 0.2, 4.95, -24.4); box(0.3, 1.9, 0.12, 0xe8a0a8, x1 - 0.2, 4.95, -24.4);        // cortinas
  box(2.6, 0.08, 0.35, 0xffffff, WX, 3.88, -24.05);                                                                   // peitoril
  const chair = new T.Group(); chair.position.set(WX, WY, WZ); g.add(chair); box(0.55, 0.06, 0.55, 0x8a5a32, 0, 0.47, 0, false, chair); box(0.55, 0.55, 0.06, 0x8a5a32, 0, 0.75, -0.26, false, chair);
  const L = new T.PointLight(0xffd9a0, 0, 6, 1.4); L.position.set(WX, 5.9, -25.6); g.add(L);
  // caixinha de som
  const spk = new T.Group(); spk.position.set(0.8, 0, -8.4); spk.rotation.y = -0.3; g.add(spk);
  box(0.5, 0.42, 0.3, 0x222831, 0, 0.21, 0, false, spk); box(0.12, 0.42, 0.04, 0xff4d6d, 0.25, 0.21, 0, true, spk);
  for (const yy of [0.12, 0.3]) { const m = new T.Mesh(new T.CircleGeometry(0.075, 16), new T.MeshBasicMaterial({ color: 0x4fd1ff })); m.position.set(0, yy, 0.155); spk.add(m); }
  H = { g, L, chair }; return H;
}
const park = (c, o = {}) => { c.env('park', { swing: 0.1 }); const h = build(c); h.L.intensity = o.win ?? 2.2; h.chair.visible = o.chair ?? true; c.glow([0.8, 0.8, -8.4], 0xffb070, 0); };
const notes = (c, p, t0 = 0) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const b = Math.sin(t * 5) * 8; c.ui(`<div class="abs" style="left:820px;top:${470 + b}px;font-size:84px;opacity:${k};transform:rotate(${b}deg)">🎶</div>`); };
const ZIZI_SIT = [WX, WY + 0.36, WZ];
const ARL = (o = {}) => ({ t: 0, p: A, ry: PI, a: 'dance', e2: 'happy', ...o });

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo']); const tS = c.at('caixinha'), tD = c.at('dançava sozinho');
  c.track('arlindo', [{ t: 0, p: [0.4, 0, -7.8], ry: PI - 0.3, a: 'crouch', e2: 'neutral' }, { t: tS + 0.6, p: [0.4, 0, -7.8], ry: PI - 0.3, a: 'crouch', e2: 'happy' }, { t: tS + 1.1, p: A, ry: PI, a: 'idle', e2: 'happy' }, { t: tD - 0.2, p: A, ry: PI, a: 'dance', e2: 'happy' }]);
  if (t < tD - 0.1) { c.frame('arlindo', { yaw: 0.5, d: 5.2, h: 1.3, up: 0.4, f: 48, to: { d: 4.6 } }); big(c, '🕔 TODO DIA · 17H', 'gold', 0.1, tD - 0.1, 300, 58); }
  else { c.frame('arlindo', { yaw: -0.35, d: 5.6, h: 1.5, up: 0.3, f: 48, t0: tD, to: { d: 4.8 } }); st(c, '💃 SOZINHO', tD, 300, 100, '#ffd23f'); notes(c, [0.8, 0.4, -8.4], tS + 0.8); c.sfx('pad', tD, 0.35); }
  if (t > tS + 0.6 && t < tD) notes(c, [0.8, 0.4, -8.4]);
  c.sfx('click', tS + 0.5, 0.5);
};

SHOTS.s02 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'kid1', 'kid2']); const tO = c.at('Olha o vovô');
  c.track('arlindo', [ARL()]);
  c.track('kid1', [{ t: 0, p: [3.2, 0, -7.4], ry: -PI / 2 - 0.3, a: 'phone', hold: 'phone', e2: 'smirk' }, { t: tO, p: [3.2, 0, -7.4], ry: -PI / 2 - 0.3, a: 'point', e2: 'happy' }]);
  c.track('kid2', [{ t: 0, p: [3.4, 0, -8.6], ry: -PI / 2 + 0.1, a: 'phone', hold: 'phone', e2: 'happy' }, { t: tO + 0.2, p: [3.4, 0, -8.6], ry: -PI / 2 + 0.1, a: 'cheer', e2: 'happy' }]);
  if (t < tO - 0.1) { c.frame([3.3, 0, -8.0], { yaw: -PI / 2 + 0.75, d: 4.6, h: 1.4, up: 0.3, f: 48 }); big(c, '📱 A MOLECADA', 'white', 0.1, tO - 0.1, 300, 58); }
  else { c.cam([{ t: tO - 0.1, p: [-3.5, 2.2, -1.5], l: [1.3, 1.2, -7.9], f: 50 }, { t: c.dur, p: [-3.2, 2.1, -2.2], l: [1.3, 1.2, -7.9], f: 50 }]); st(c, '😂 VOVÔ DANÇARINO', tO + 0.1, 300, 78, '#ff6b6b'); c.sfx('laugh', tO + 0.2, 0.45); }
  notes(c, [0.8, 0.4, -8.4]);
};

SHOTS.s03 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo']); const tM = c.at('olhando pro mesmo lado');
  c.track('arlindo', [ARL({ e2: 'happy' })]);
  if (t < tM - 0.1) { c.frame('arlindo', { yaw: 0.25, d: 3.6, h: 1.45, up: 0.15, f: 46, to: { d: 3.2 } }); big(c, '🎵 SEMPRE A MESMA MÚSICA', 'white', 0.2, tM - 0.1, 300, 50); notes(c, [0.8, 0.4, -8.4]); }
  else { c.cam([{ t: tM - 0.1, p: [1.4, 1.9, -5.2], l: [-1.5, 3.6, -24], f: 50 }, { t: c.dur, p: [1.2, 1.85, -6.0], l: [-2, 4.2, -24], f: 46 }]); big(c, '👀 SEMPRE PRO MESMO LADO', 'gold', tM + 0.1, c.dur, 300, 50); }
};

SHOTS.s04 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'bia']); const tP = c.at('o senhor dança');
  const B0 = [-3.4, 0, -6.6], B1 = [-1.2, 0, -8.2];
  c.track('bia', [{ t: 0, p: B0, ry: 2.2, a: 'walk', e2: 'worried' }, { t: 1.3, p: B1, ry: 2.0, a: 'idle', e2: 'worried' }, { t: tP, p: B1, ry: 2.0, a: 'talk', e2: 'neutral' }]);
  c.track('arlindo', [ARL(), { t: Math.max(1.4, tP - 0.8), p: A, ry: PI, a: 'idle', e2: 'happy' }, { t: tP + 0.4, p: A, ry: -PI / 2 - 0.4, a: 'idle', e2: 'surprised' }]);
  if (t < tP - 0.1) { c.frame('bia', { yaw: -0.3, d: 4.4, h: 1.45, up: 0.25, f: 48, to: { d: 3.8 } }); big(c, '👧 A BIA', 'white', 0.2, tP - 0.1, 300, 58); }
  else { c.frame([-0.6, 0, -8.6], { yaw: 0.15, d: 4.6, h: 1.45, up: 0.25, f: 48, t0: tP, to: { d: 4.1 } }); big(c, '“O SENHOR DANÇA PRA QUEM?”', 'gold', tP + 0.1, c.dur, 300, 46); }
};

SHOTS.s05 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'bia', 'zizi']); const tH = c.at('Pro hospital');
  c.track('arlindo', [{ t: 0, p: A, ry: -PI / 2 - 0.4, a: 'idle', e2: 'neutral' }, { t: 0.6, p: A, ry: PI + 0.15, a: 'point', e2: 'neutral' }]);
  c.track('bia', [{ t: 0, p: [-1.2, 0, -8.2], ry: 2.0, a: 'idle', e2: 'neutral' }, { t: 0.7, p: [-1.2, 0, -8.2], ry: PI - 0.1, a: 'lookup', e2: 'surprised' }]);
  c.track('zizi', [{ t: 0, p: [WX, WY, -26.6], ry: 0, a: 'idle', e2: 'neutral' }]);   // ainda não está na janela
  if (t < tH - 0.1) { c.cam([{ t: 0, p: [1.0, 1.4, -4.2], l: [-0.6, 1.7, -9], f: 50 }, { t: tH, p: [1.6, 2.0, -4.0], l: [-1, 4.0, -22], f: 50 }]); }
  else { c.cam([{ t: tH - 0.1, p: [1.5, 3.0, -9.5], l: [2.2, 7.2, -24], f: 60 }, { t: c.dur, p: [1.5, 3.2, -11.0], l: [2.2, 7.4, -24], f: 60 }]); st(c, '🏥 PRO HOSPITAL', tH, 640, 88, '#7ff0ff'); c.sfx('pad', tH, 0.3); }
};

SHOTS.s06 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'zizi']); const tC = c.at('Às cinco');
  c.track('arlindo', [{ t: 0, p: A, ry: PI + 0.2, a: 'idle', e2: 'sad' }, { t: tC, p: A, ry: PI + 0.2, a: 'idle', e2: 'happy' }]);
  c.track('zizi', [{ t: 0, p: ZIZI_SIT, ry: 0, a: 'sit', e2: 'happy' }, { t: tC + 0.8, p: ZIZI_SIT, ry: 0, a: 'wave', e2: 'happy' }]);
  if (t < tC - 0.1) { c.frame('arlindo', { yaw: 0.3, d: 3.8, h: 1.45, up: 0.15, f: 46, to: { d: 3.4 } }); big(c, '💔 INTERNADA', 'white', 0.3, tC - 0.1, 300, 58); }
  else { c.cam([{ t: tC - 0.1, p: [WX + 0.4, 4.4, -15.5], l: [WX, 4.7, -24.6], f: 34 }, { t: c.dur, p: [WX + 0.3, 4.5, -17.0], l: [WX, 4.7, -24.6], f: 30 }]); big(c, '🪟 DONA ZIZI · 17H', 'gold', tC + 0.2, c.dur, 300, 54); }
};

SHOTS.s07 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'zizi']); const tE = c.at('então eu danço');
  c.track('arlindo', [{ t: 0, p: A, ry: PI + 0.1, a: 'idle', e2: 'sad' }, { t: tE, p: A, ry: PI + 0.1, a: 'dance', e2: 'happy' }]);
  c.track('zizi', [{ t: 0, p: ZIZI_SIT, ry: 0, a: 'sit', e2: 'happy' }]);
  if (t < tE - 0.1) { c.frame('arlindo', { yaw: -0.2, d: 3.6, h: 1.45, up: 0.15, f: 46, to: { d: 3.2 } }); }
  else { c.cam([{ t: tE - 0.1, p: [1.6, 1.7, -4.2], l: [-1.2, 3.0, -20], f: 52 }, { t: c.dur, p: [1.9, 1.75, -4.8], l: [-1.4, 3.3, -20], f: 50 }]); st(c, '💃 POR NÓS DOIS 🕺', tE, 300, 82, '#7dff9a'); notes(c, [0.8, 0.4, -8.4], tE); c.sfx('aww', tE + 0.3, 0.35); }
};

const SPOTS = [[-2.4, -7.6], [2.4, -7.6], [-2.0, -10.6], [2.0, -10.6], [-3.6, -9.4], [3.6, -9.4], [-1.0, -12], [1.0, -12], [-4.6, -11.4], [4.6, -11.4], [0, -6.4]];
const turma = (c, from = 0, walkIn = false) => {
  const t = c.t; SPOTS.forEach(([x, z], i) => { if (i < 3) return; const k = walkIn ? clamp((t - 0.2 - i * 0.08) / 1.4) : 1; const sx = x + (1 - k) * (x < 0 ? -8 : 8); c.mini(i, { p: [sx, 0, z + (1 - k) * 4], ry: k < 1 ? (x < 0 ? PI / 2 : -PI / 2) : PI, a: k < 1 ? 'walk' : 'dance', e: 'happy' }); });
};
SHOTS.s08 = (c) => {
  const t = c.t; park(c); hideAll(c, ['arlindo', 'bia', 'kid1', 'kid2']); const tT = c.at('turma toda');
  c.track('arlindo', [{ t: 0, p: A, ry: PI, a: 'dance', e2: 'happy' }, { t: tT + 0.2, p: A, ry: 0.6, a: 'idle', e2: 'surprised' }, { t: tT + 1.2, p: A, ry: PI, a: 'dance', e2: 'happy' }]);
  const W = (p0, p1, ry) => [{ t: 0, p: p0, ry, a: 'walk', e2: 'happy' }, { t: Math.max(1.0, tT - 0.2), p: p1, ry, a: 'idle', e2: 'happy' }, { t: tT + 0.6, p: p1, ry: PI, a: 'dance', e2: 'happy' }];
  c.track('bia', W([-1.2, 0, -3.5], [SPOTS[0][0], 0, SPOTS[0][1]], PI));
  c.track('kid1', W([1.6, 0, -3.2], [SPOTS[1][0], 0, SPOTS[1][1]], PI));
  c.track('kid2', W([0.3, 0, -2.6], [SPOTS[10][0], 0, SPOTS[10][1]], PI));
  if (t > tT - 0.4) turma(c, 0, true);
  if (t < tT - 0.1) { c.frame([0, 0, -7.5], { yaw: 0.15, d: 9.0, h: 1.4, up: 3.6, f: 50, to: { d: 8.4 } }); big(c, '🕔 NO DIA SEGUINTE', 'gold', 0.1, tT - 0.1, 300, 58); }
  else { c.frame([0, 0, -9.2], { yaw: 0.35, d: 10.0, h: 1.4, up: 2.2, f: 50, t0: tT, to: { d: 8.6, yaw: 0.2 } }); st(c, '🎉 A TURMA TODA', tT, 300, 90, '#ffd23f'); c.sfx('cheer', tT + 0.2, 0.4); }
  notes(c, [0.8, 0.4, -8.4]);
};

SHOTS.s09 = (c) => {
  const t = c.t; park(c, { chair: true }); hideAll(c, ['arlindo', 'bia', 'kid1', 'kid2', 'zizi']); const tZ = c.at('Dona Zizi'), tD = c.at('dançou também');
  const ZS = [WX, WY, WZ + 0.35];
  c.track('zizi', [{ t: 0, p: ZIZI_SIT, ry: 0, a: 'clap', e2: 'happy' }, { t: tD - 0.6, p: ZIZI_SIT, ry: 0, a: 'clap', e2: 'surprised' }, { t: tD - 0.2, p: ZS, ry: 0, a: 'dance', e2: 'happy' }]);
  c.track('arlindo', [{ t: 0, p: A, ry: PI, a: 'dance', e2: 'happy' }]);
  c.track('bia', [{ t: 0, p: [SPOTS[0][0], 0, SPOTS[0][1]], ry: PI, a: 'dance', e2: 'happy' }]);
  c.track('kid1', [{ t: 0, p: [SPOTS[1][0], 0, SPOTS[1][1]], ry: PI, a: 'dance', e2: 'happy' }]);
  c.track('kid2', [{ t: 0, p: [SPOTS[10][0], 0, SPOTS[10][1]], ry: PI, a: 'dance', e2: 'happy' }]);
  turma(c);
  if (t < tZ) { c.cam([{ t: 0, p: [0.5, 9.5, -3.5], l: [-1, 2.5, -20], f: 50 }, { t: tZ, p: [0, 7.5, -6], l: [-1.5, 3.8, -22], f: 50 }]); big(c, '🪟 LÁ DA JANELA…', 'white', 0.2, tZ, 300, 58); notes(c, [0.8, 0.4, -8.4]); }
  else { c.cam([{ t: tZ, p: [WX + 0.5, 4.6, -16.5], l: [WX, 4.9, -24.6], f: 32 }, { t: c.dur, p: [WX + 0.4, 4.7, -18.5], l: [WX, 4.9, -24.6], f: 30 }]); if (t > tD) { st(c, '💃 DANÇOU TAMBÉM', tD, 300, 86, '#ffd23f'); c.sfx('cheer', tD + 0.1, 0.35); } }
};
