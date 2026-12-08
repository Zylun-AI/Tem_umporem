// SHORT: "Um jogador misterioso jogava com ele todo dia… até a internet cair" — Roblox, 1080x1920.
// Sala = `house` (sofá em z≈2,2 virado pra TV em z=−5,5; porta em x=7,9). O jogo na TV é um canvas desenhado aqui (tela em (0,1.4,−5.47)).
// Quarto do avô = grupo montado aqui dentro do env house, em x=40 (poltrona em (39.6,·,−1.6) virada pra +z; sem parede em +z, câmera entra por ali).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  theo: { shirt: 0x3a86ff, pants: 0x2b2d42, skin: 'tan', hair: 'spiky', hairColor: 0x2a1a0e, sleeves: 'short', logo: '★', logoColor: '#ffd23f' },
  vo: { shirt: 0x8a5a3a, pants: 0x4a4a52, skin: 'light', hair: 'short', hairColor: 0xe6e6e6, glasses: true, beard: 0xe6e6e6, sleeves: 'long', vest: 0x5e3d26 },
};
const KID = 0.68;
const SOFA_T = [0.45, 0.56, 2.15], SOFA_V = [-0.75, 0.56, 2.15];
const GX = 40, CHAIR = [GX - 0.4, 0.36, -1.55];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- o jogo (canvas) ----------
function drawGame(x, W, H, t, m) {
  // m: {coruja:0..1, boss:0..1, off:0..1, shield, coins}
  if (m.off > 0.5) {
    x.fillStyle = '#1b1e26'; x.fillRect(0, 0, W, H); x.strokeStyle = '#e63946'; x.lineWidth = 14; x.lineCap = 'round';
    for (let i = 1; i <= 3; i++) { x.beginPath(); x.arc(W / 2, H * 0.55, i * 34, -PI * 0.78, -PI * 0.22); x.stroke(); }
    x.fillStyle = '#e63946'; x.beginPath(); x.arc(W / 2, H * 0.55, 9, 0, 7); x.fill();
    x.beginPath(); x.moveTo(W / 2 - 80, H * 0.2); x.lineTo(W / 2 + 80, H * 0.62); x.stroke();
    x.fillStyle = '#fff'; x.font = '900 46px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('SEM CONEXÃO', W / 2, H * 0.86); return;
  }
  const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, m.boss > 0.5 ? '#3a1d4a' : '#5ab0ff'); sky.addColorStop(1, m.boss > 0.5 ? '#7a2f4a' : '#bfe6ff'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
  // chão de blocos
  for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#4caf50' : '#43a047'; x.fillRect(i * W / 16, H * 0.74, W / 16 + 1, H * 0.06); x.fillStyle = i % 2 ? '#8d6e63' : '#795548'; x.fillRect(i * W / 16, H * 0.8, W / 16 + 1, H * 0.2); }
  if (m.boss < 0.5) for (const [cx, cy, s] of [[90, 60, 1], [380, 45, 0.8]]) { x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(cx - 40 * s, cy, 80 * s, 22 * s); x.fillRect(cx - 22 * s, cy - 14 * s, 44 * s, 20 * s); }
  const av = (cx, by, shirt, head, name, nameCol, bob, owl) => {
    const yb = by + Math.sin(t * 7 + cx) * 3 * bob;
    x.fillStyle = '#2b2d42'; x.fillRect(cx - 14, yb - 34, 12, 34); x.fillRect(cx + 2, yb - 34, 12, 34);
    x.fillStyle = shirt; x.fillRect(cx - 18, yb - 74, 36, 40); x.fillStyle = head; x.fillRect(cx - 28, yb - 72, 10, 34); x.fillRect(cx + 18, yb - 72, 10, 34);
    x.fillStyle = head; x.fillRect(cx - 15, yb - 104, 30, 30); x.fillStyle = '#111'; x.fillRect(cx - 8, yb - 94, 4, 6); x.fillRect(cx + 4, yb - 94, 4, 6);
    if (owl) { x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.arc(cx - 6, yb - 91, 7, 0, 7); x.arc(cx + 6 + 7, yb - 91, 0, 0, 0); x.stroke(); x.beginPath(); x.arc(cx + 6, yb - 91, 7, 0, 7); x.stroke(); x.fillStyle = '#8a5a3a'; x.beginPath(); x.moveTo(cx - 15, yb - 104); x.lineTo(cx - 9, yb - 116); x.lineTo(cx - 3, yb - 104); x.fill(); x.beginPath(); x.moveTo(cx + 3, yb - 104); x.lineTo(cx + 9, yb - 116); x.lineTo(cx + 15, yb - 104); x.fill(); }
    x.font = '900 24px Inter, sans-serif'; x.textAlign = 'center'; x.lineWidth = 6; x.strokeStyle = '#000'; x.strokeText(name, cx, yb - 124); x.fillStyle = nameCol; x.fillText(name, cx, yb - 124);
  };
  const gy = H * 0.74;
  av(W * 0.3, gy, '#3a86ff', '#ffd23f', 'THEO', '#ffffff', 1, false);
  if (m.coruja > 0.01) { x.globalAlpha = m.coruja; av(W * 0.48, gy, '#8a5a3a', '#ffd23f', 'CORUJA', '#ffd23f', 1, true); x.globalAlpha = 1; }
  if (m.shield > 0) { x.strokeStyle = 'rgba(120,220,255,' + (0.5 + 0.4 * Math.sin(t * 10)) + ')'; x.lineWidth = 6; x.beginPath(); x.arc(W * 0.3, gy - 60, 70, 0, 7); x.stroke(); }
  if (m.coins > 0) { for (let i = 0; i < 6; i++) { const k = clamp(m.coins * 1.2 - i * 0.12); if (k <= 0) continue; const px = lerp(W * 0.48, W * 0.3, k), py = gy - 140 - Math.sin(k * PI) * 50; x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(px + i * 4, py, 9, 0, 7); x.fill(); x.strokeStyle = '#b8860b'; x.lineWidth = 2; x.stroke(); } }
  if (m.boss > 0.5) {
    const bx = W * 0.78, by = gy; x.fillStyle = '#b5172e'; x.fillRect(bx - 50, by - 150, 100, 150); x.fillStyle = '#7a0f1f'; x.fillRect(bx - 60, by - 190, 120, 50);
    x.fillStyle = '#ffeb3b'; x.fillRect(bx - 38, by - 176, 22, 14); x.fillRect(bx + 16, by - 176, 22, 14); x.fillStyle = '#fff'; for (let i = 0; i < 5; i++) x.fillRect(bx - 40 + i * 18, by - 150, 10, 12);
    x.fillStyle = '#000'; x.fillRect(W * 0.2, 16, W * 0.6, 26); x.fillStyle = '#e63946'; x.fillRect(W * 0.2 + 3, 19, (W * 0.6 - 6) * 0.18, 20); x.fillStyle = '#fff'; x.font = '900 18px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('CHEFÃO', W / 2, 36);
  }
}
let TV = null;
function tv(c, m) {
  const T = c.THREE;
  if (!TV) { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 288; const tex = new T.CanvasTexture(cv); const pl = new T.Mesh(new T.PlaneGeometry(2.25, 1.25), new T.MeshBasicMaterial({ map: tex })); pl.position.set(0, 1.4, -5.47); c.ENV.house.g.add(pl); TV = { cv, tex, pl }; }
  drawGame(TV.cv.getContext('2d'), 512, 288, c.t, { coruja: 0, boss: 0, off: 0, shield: 0, coins: 0, ...m }); TV.tex.needsUpdate = true;
}

// ---------- quarto do avô ----------
let ROOM = null;
function room(c) {
  if (ROOM) return ROOM; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  box(7, 0.04, 7, 0x9a6a42, GX, 0.0, 0);                       // assoalho
  box(7, 3.4, 0.2, 0xd8e4d0, GX, 1.7, -3.3);                    // parede do fundo (verde clarinho)
  box(0.2, 3.4, 7, 0xd8e4d0, GX - 3.5, 1.7, 0); box(0.2, 3.4, 7, 0xd8e4d0, GX + 3.5, 1.7, 0);
  box(7, 0.2, 7, 0xf5f2ea, GX, 3.4, 0);
  box(1.6, 1.2, 0.06, 0x9fd6ff, GX + 1.8, 2.0, -3.18, true); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 2.6, -3.15); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 1.4, -3.15); box(0.1, 1.2, 0.12, 0xffffff, GX + 1.8, 2.0, -3.15);
  // poltrona (assento 0,5 m) virada pra +z
  const P = CHAIR; box(1.1, 0.45, 0.95, 0x6b8f71, P[0], 0.27, P[2]); box(1.1, 1.0, 0.25, 0x5a7a60, P[0], 0.75, P[2] - 0.5); box(0.2, 0.65, 0.95, 0x5a7a60, P[0] - 0.62, 0.4, P[2]); box(0.2, 0.65, 0.95, 0x5a7a60, P[0] + 0.62, 0.4, P[2]);
  // cama, criado-mudo, abajur
  box(1.6, 0.45, 2.3, 0xf2efe6, GX + 2.4, 0.3, -2.0); box(1.6, 0.25, 0.5, 0x3e6fb0, GX + 2.4, 0.6, -1.0); box(1.6, 0.8, 0.12, 0x6b4423, GX + 2.4, 0.5, -3.15);
  box(0.5, 0.6, 0.5, 0x6b4423, GX - 1.9, 0.3, -2.6); const sh = new T.Mesh(new T.CylinderGeometry(0.16, 0.24, 0.3, 16), new T.MeshBasicMaterial({ color: 0xfff2c0 })); sh.position.set(GX - 1.9, 0.95, -2.6); g.add(sh); box(0.04, 0.3, 0.04, 0x333333, GX - 1.9, 0.72, -2.6);
  // porta-retrato e quadro de coruja na parede
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#f2c94c'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#8a5a3a'; x.beginPath(); x.ellipse(128, 150, 70, 85, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(98, 120, 28, 0, 7); x.arc(158, 120, 28, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(98, 120, 12, 0, 7); x.arc(158, 120, 12, 0, 7); x.fill(); x.fillStyle = '#ff9f1c'; x.beginPath(); x.moveTo(118, 145); x.lineTo(138, 145); x.lineTo(128, 165); x.fill();
  const pic = new T.Mesh(new T.PlaneGeometry(0.9, 0.9), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); pic.position.set(GX - 1.4, 2.1, -3.18); g.add(pic); box(1.0, 1.0, 0.04, 0x6b4423, GX - 1.4, 2.1, -3.2);
  // notebook no colo
  const lap = new T.Group(); g.add(lap); const base = new T.Mesh(new T.BoxGeometry(0.5, 0.03, 0.34), new T.MeshLambertMaterial({ color: 0x3a3f4a })); lap.add(base);
  const lid = new T.Mesh(new T.BoxGeometry(0.5, 0.34, 0.02), new T.MeshLambertMaterial({ color: 0x3a3f4a })); lid.position.set(0, 0.16, 0.18); lid.rotation.x = 0.35; lap.add(lid);
  const glow = new T.Mesh(new T.PlaneGeometry(0.46, 0.3), new T.MeshBasicMaterial({ color: 0x7fd3ff })); glow.position.set(0, 0.16, 0.168); glow.rotation.set(0.35, PI, 0); lap.add(glow);
  lap.position.set(P[0], 1.2, P[2] + 0.85); lap.rotation.x = -0.15; lap.scale.setScalar(1.6);
  ROOM = { g, lap }; return ROOM;
}
const house = (c, o = {}) => { c.env('house', o); tv(c, o.game || {}); room(c); };
// tela do notebook em close (UI)
const laptopUI = (c, t0, hi) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3));
  c.ui(`<div class="abs" style="left:110px;right:110px;top:110px;height:440px;border-radius:26px;background:#2f343d;padding:22px;box-shadow:0 18px 50px rgba(0,0,0,.55);opacity:${k};transform:scale(${0.85 + 0.15 * k})">
   <div style="width:100%;height:100%;border-radius:10px;background:linear-gradient(#3a1d4a,#7a2f4a);position:relative;overflow:hidden">
    <div class="abs" style="left:0;right:0;top:26px;text-align:center;font-size:42px;font-weight:900;color:#fff">⚠️ CONEXÃO PERDIDA</div>
    <div class="abs" style="left:40px;right:40px;top:110px;padding:14px 26px;border-radius:14px;background:rgba(0,0,0,.45);font-size:40px;color:#ddd;font-weight:700">JOGADOR:</div>
    <div class="abs" style="left:0;right:0;top:190px;text-align:center;font-size:${96 + 16 * hi}px;font-weight:900;color:#ffd23f;text-shadow:0 6px 0 #000">🦉 CORUJA</div>
    <div class="abs" style="left:0;right:0;top:330px;text-align:center;font-size:32px;color:#bbb;font-weight:700">AMIGOS: THEO ★</div>
   </div></div>`); };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; house(c, { game: {} }); hideAll(c, ['theo']); const tS = c.at('sozinho');
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'neutral', hold: 'phone', s: KID }, { t: tS, p: SOFA_T, ry: PI, a: 'sit', e2: 'sad', hold: 'phone', s: KID }]);
  if (t < tS - 0.15) c.frame('theo', { yaw: 0.35, d: 2.7, h: 1.45, up: 0.1, f: 48, to: { d: 2.4 } });
  else c.cam([{ t: tS - 0.15, p: [1.6, 1.55, 4.3], l: [0.2, 1.0, 0.5], f: 46 }, { t: c.dur, p: [1.5, 1.5, 4.0], l: [0.2, 1.0, 0.5], f: 46 }]);
  big(c, '🕓 16:00', 'gold', 0.15, c.dur, 300, 64);
  if (t > tS) big(c, '🎮 SOZINHO', 'white', tS, c.dur, 420, 54);
};

SHOTS.s02 = (c) => {
  const t = c.t; const tC = c.at('Coruja'); house(c, { game: { coruja: ease.oo(prog(t, tC - 0.3, tC + 0.3)) } }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'neutral', hold: 'phone', s: KID }, { t: tC + 0.2, p: SOFA_T, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: KID }, { t: tC + 1.4, p: SOFA_T, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: KID }]);
  if (t < tC - 0.35) c.cam([{ t: 0, p: [2.4, 2.2, 3.4], l: [-0.3, 1.3, -5.0], f: 44 }, { t: tC, p: [2.2, 2.1, 2.6], l: [-0.3, 1.3, -5.0], f: 44 }]);
  else c.cam([{ t: tC - 0.35, p: [0.15, 1.42, -2.0], l: [0, 1.4, -5.5], f: 42 }, { t: c.dur, p: [0.12, 1.42, -2.4], l: [0, 1.4, -5.5], f: 42 }]);
  if (t > tC) { st(c, '🦉 CORUJA', tC, 300, 110, '#ffd23f'); c.sfx('ding', tC, 0.4); }
  else big(c, '📅 TODO DIA', 'white', 0.15, tC, 300, 58);
};

SHOTS.s03 = (c) => {
  const t = c.t; const tP = c.at('protegia'); const tD = c.at('dividia');
  house(c, { game: { coruja: 1, shield: t > tP && t < tD ? 1 : 0, coins: prog(t, tD, tD + 1.2) } }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'neutral', hold: 'phone', s: KID }, { t: tP, p: SOFA_T, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: KID }]);
  if (t < tP - 0.15) { c.frame('theo', { yaw: -0.3, d: 2.5, h: 1.45, up: 0.1, f: 46, to: { d: 2.2 } }); big(c, '💬 0 MENSAGENS', 'white', 0.15, tP, 300, 56); }
  else if (t < tD - 0.15) { c.cam([{ t: tP - 0.15, p: [-0.2, 1.42, -2.2], l: [0, 1.4, -5.5], f: 42 }, { t: tD, p: [-0.15, 1.42, -2.5], l: [0, 1.4, -5.5], f: 42 }]); big(c, '🛡️ PROTEGIA', 'blue', tP, tD, 300, 60); }
  else { c.cam([{ t: tD - 0.15, p: [0.25, 1.42, -2.3], l: [0, 1.4, -5.5], f: 42 }, { t: c.dur, p: [0.2, 1.42, -2.6], l: [0, 1.4, -5.5], f: 42 }]); big(c, '🪙 DIVIDIA TUDO', 'gold', tD, c.dur, 300, 60); c.sfx('pop', tD + 0.2, 0.4); }
};

SHOTS.s04 = (c) => {
  const t = c.t; const tI = c.at('a internet'); const tC = c.at('chefão');
  house(c, { game: { coruja: 1, boss: 1, off: t > tI + 0.3 ? 1 : 0 } }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'angry', hold: 'phone', s: KID }, { t: tI + 0.3, p: SOFA_T, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: KID }]);
  if (t < tI + 0.2) { c.cam([{ t: 0, p: [0.1, 1.42, -2.0], l: [0, 1.4, -5.5], f: 42 }, { t: tI, p: [0.05, 1.42, -3.0], l: [0, 1.4, -5.5], f: 42 }]); if (t > tC) big(c, '👹 O CHEFÃO', 'red', tC, c.dur, 300, 62); }
  else { c.frame('theo', { yaw: 0, d: 2.4, h: 1.45, up: 0.1, f: 46, to: { d: 2.1 } }); st(c, '📶 SEM INTERNET!', tI + 0.3, 300, 84, '#ff4d4d'); c.sfx('boom', tI + 0.3, 0.3); c.shake(0.04 * (1 - prog(t, tI + 0.3, tI + 0.8))); }
};

SHOTS.s05 = (c) => {
  const t = c.t; const tG = c.at('ah, não'); house(c, { game: { off: 1 } }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'sad', hold: 'phone', s: KID }, { t: tG - 0.1, p: SOFA_T, ry: PI, a: 'sit', e2: 'sad', hold: 'phone', s: KID }, { t: tG + 0.3, p: SOFA_T, ry: PI / 2 + 0.25, a: 'sit', e2: 'surprised', hold: 'phone', s: KID }]);
  if (t < tG - 0.15) { c.frame('theo', { yaw: 0.6, d: 2.5, h: 1.45, up: 0.1, f: 46, to: { d: 2.2 } }); big(c, '🚪 QUARTO DO VÔ', 'white', 0.3, tG, 300, 58); }
  else {
    c.cam([{ t: tG - 0.15, p: [-0.9, 1.35, 1.0], l: [7.8, 1.4, 3.0], f: 44 }, { t: c.dur, p: [-0.3, 1.35, 1.15], l: [7.8, 1.4, 3.0], f: 44 }]);
    c.shake(0.05 * (1 - prog(t, tG, tG + 0.7))); c.sfx('boom', tG, 0.25);
    big(c, '😫 AH, NÃO!!<br>BEM NA HORA DO CHEFÃO!', 'red', tG, c.dur, 330, 54);
  }
};

SHOTS.s06 = (c) => {
  const t = c.t; house(c, { game: { off: 1 } }); hideAll(c, ['theo', 'vo']); const tA = c.at('O avô'); const tN = c.at('notebook');
  c.track('vo', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'worried', s: 1 }, { t: tN, p: CHAIR, ry: 0, a: 'sit', e2: 'surprised', s: 1 }]);
  c.track('theo', [{ t: 0, p: [GX + 0.9, 0, 2.6], ry: PI + 0.25, a: 'walk', e2: 'neutral', s: KID }, { t: 1.0, p: [GX + 0.7, 0, 1.6], ry: PI + 0.3, a: 'idle', e2: 'surprised', s: KID }]);
  if (t < tA - 0.15) c.cam([{ t: 0, p: [GX - 1.9, 2.0, 3.6], l: [GX + 0.1, 1.2, -1.0], f: 48 }, { t: tA, p: [GX - 1.7, 1.95, 3.1], l: [GX + 0.1, 1.2, -1.0], f: 48 }]);
  else c.frame('vo', { yaw: 0.25, d: 2.9, h: 1.95, up: 0.05, f: 46, drop: 0.6, t0: tA - 0.15, to: { d: 2.6 } });
  if (t > tA) big(c, '👓 O VÔ', 'gold', tA, c.dur, 300, 60);
  if (t > tN) big(c, '💻 NOTEBOOK NO COLO', 'white', tN, c.dur, 420, 52);
};

SHOTS.s07 = (c) => {
  const t = c.t; house(c, { game: { off: 1 } }); hideAll(c, ['theo', 'vo']); const tC = c.at('Coruja');
  c.track('vo', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'smirk', s: 1 }]);
  c.track('theo', [{ t: 0, p: [GX + 0.7, 0, 1.6], ry: PI + 0.3, a: 'idle', e2: 'surprised', s: KID }]);
  c.frame('vo', { yaw: -0.2, d: 3.4, h: 1.95, up: 0.05, f: 46, drop: 0.5, to: { d: 3.1 } });
  laptopUI(c, 0.1, ease.oo(prog(t, tC, tC + 0.3))); if (t > tC) c.sfx('ding', tC, 0.5);
};

SHOTS.s08 = (c) => {
  const t = c.t; house(c, { game: { off: 1 } }); hideAll(c, ['theo', 'vo']); const tE = c.at('então aprendi');
  c.track('vo', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'happy', s: 1 }]);
  c.track('theo', [{ t: 0, p: [GX + 0.7, 0, 1.6], ry: PI + 0.3, a: 'idle', e2: 'surprised', s: KID }, { t: tE + 0.3, p: [GX + 0.7, 0, 1.6], ry: PI + 0.3, a: 'idle', e2: 'cry', s: KID }, { t: tE + 1.0, p: [GX + 0.25, 0, 0.6], ry: PI + 0.5, a: 'hug', e2: 'happy', s: KID }]);
  if (t < tE - 0.15) { c.frame('vo', { yaw: 0.15, d: 2.9, h: 1.95, up: 0.05, f: 46, drop: 0.6, to: { d: 2.6 } }); big(c, '💬 “Eu não sabia conversar com você…”', 'white', 0.3, c.dur, 300, 40); }
  else { c.cam([{ t: tE - 0.15, p: [GX + 2.6, 2.0, 3.3], l: [GX + 0.1, 1.5, -0.6], f: 46 }, { t: c.dur, p: [GX + 2.4, 2.0, 3.0], l: [GX + 0.1, 1.5, -0.6], f: 46 }]); c.bubble(c.CH.vo, '…então aprendi<br>a jogar. 🦉', tE - 0.1, c.dur, [0, 2.75, 0]); }
};

SHOTS.s09 = (c) => {
  const t = c.t; const tS = c.at('No mesmo sofá'); house(c, { game: { coruja: 1, coins: (t * 0.5) % 1 } }); hideAll(c, ['theo', 'vo']);
  c.track('theo', [{ t: 0, p: SOFA_T, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: KID }, { t: tS + 0.3, p: SOFA_T, ry: PI - 0.5, a: 'sit', e2: 'happy', hold: 'phone', s: KID }]);
  c.track('vo', [{ t: 0, p: SOFA_V, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: 1 }, { t: tS + 0.3, p: SOFA_V, ry: PI + 0.5, a: 'sit', e2: 'happy', hold: 'phone', s: 1 }]);
  if (t < tS - 0.15) c.cam([{ t: 0, p: [0.3, 3.1, 5.4], l: [0, 1.3, -4.5], f: 46 }, { t: tS, p: [0.2, 3.0, 5.0], l: [0, 1.3, -4.5], f: 46 }]);
  else c.frame([-0.3, 0.56, 2.15], { yaw: PI, d: 6.6, h: 1.55, up: 0.1, f: 46, t0: tS - 0.15, to: { d: 6.2 } });
  big(c, '🕓 16:00', 'gold', 0.2, tS, 300, 64);
  if (t > tS) { st(c, '🛋️ NO MESMO SOFÁ', tS, 260, 78, '#4ade80'); c.sfx('twinkle', tS, 0.4); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
