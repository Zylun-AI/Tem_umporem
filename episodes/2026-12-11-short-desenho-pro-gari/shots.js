// SHORT: "O menino chamou o gari de herói… e ele foi embora sem dizer nada" — Roblox, 1080x1920.
// Rua = `street` (calçada x 9..15). Desenhado aqui:
//  - casa do Bento: parede em x=15.42 (z=DZ), muro baixo em x=14.2 com portão de grade, balões (festa).
//  - caminhão de lixo (truck) com frente pra +z local; cabine aberta no lado +x; motorista em local (+0.6, SEAT_Y, 2.85);
//    estribo traseiro em local z≈−4.75; desenho colado no painel em local (−0.45, ·, 3.62).
//  - desenho do Bento (canvas) usado na tela e no painel.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  bento: { shirt: 0xffd23f, pants: 0x2f5d9e, skin: 'light', hair: 'curly', hairColor: 0x5a3416, sleeves: 'short', faces: { happy: 'joyful-smile' } },
  nei: { shirt: 0xff7a1a, pants: 0xff7a1a, skin: 'dark', hair: 'short', hairColor: 0xbdbdbd, sleeves: 'long', hat: 'cap', hatColor: 0xff7a1a, vest: 0xe6ff3a },
  gari2: { shirt: 0xff7a1a, pants: 0xff7a1a, skin: 'tan', hair: 'short', hairColor: 0x1a1008, sleeves: 'long', hat: 'cap', hatColor: 0xff7a1a, vest: 0xe6ff3a },
  gari3: { female: true, shirt: 0xff7a1a, pants: 0xff7a1a, skin: 'brown', hair: 'bun', hairColor: 0x1a1008, sleeves: 'long', vest: 0xe6ff3a },
  mae: { female: true, shirt: 0x2a9d8f, pants: 0x3a3a48, skin: 'light', hair: 'long', hairColor: 0x5a3416, sleeves: 'short' },
};
const KID = 0.68;
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- desenho do Bento ----------
function drawKid(x, W, H) {
  x.fillStyle = '#fffdf4'; x.fillRect(0, 0, W, H); x.strokeStyle = '#9fc3e6'; x.lineWidth = 2; for (let y = 40; y < H; y += 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  x.lineCap = 'round'; x.lineJoin = 'round';
  const wob = (pts, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
  // sol
  x.fillStyle = '#ffc928'; x.beginPath(); x.arc(W * 0.86, H * 0.16, W * 0.07, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { const a = i * PI / 4; wob([[W * 0.86 + Math.cos(a) * W * 0.09, H * 0.16 + Math.sin(a) * W * 0.09], [W * 0.86 + Math.cos(a) * W * 0.12, H * 0.16 + Math.sin(a) * W * 0.12]], '#ffb000', 6); }
  // caminhão
  x.fillStyle = '#ff8a2a'; x.fillRect(W * 0.08, H * 0.5, W * 0.36, H * 0.22); x.fillStyle = '#ffffff'; x.strokeStyle = '#333'; x.lineWidth = 5; x.strokeRect(W * 0.08, H * 0.5, W * 0.36, H * 0.22);
  x.fillStyle = '#4fb3ff'; x.fillRect(W * 0.44, H * 0.56, W * 0.12, H * 0.16); x.strokeRect(W * 0.44, H * 0.56, W * 0.12, H * 0.16);
  for (const wx of [0.16, 0.36, 0.5]) { x.fillStyle = '#222'; x.beginPath(); x.arc(W * wx, H * 0.75, W * 0.04, 0, 7); x.fill(); }
  // bonequinho de laranja com boné
  const cx = W * 0.72, cy = H * 0.52; x.fillStyle = '#7a4a2a'; x.beginPath(); x.arc(cx, cy, W * 0.045, 0, 7); x.fill();
  x.fillStyle = '#ff7a1a'; x.fillRect(cx - W * 0.05, cy - W * 0.075, W * 0.1, W * 0.03);
  wob([[cx, cy + W * 0.045], [cx, cy + H * 0.2]], '#ff7a1a', 12); wob([[cx - W * 0.08, cy + H * 0.02], [cx, cy + H * 0.08], [cx + W * 0.08, cy + H * 0.02]], '#ff7a1a', 10);
  wob([[cx, cy + H * 0.2], [cx - W * 0.05, cy + H * 0.32]], '#ff7a1a', 10); wob([[cx, cy + H * 0.2], [cx + W * 0.05, cy + H * 0.32]], '#ff7a1a', 10);
  // coração
  x.fillStyle = '#e63946'; const hx = W * 0.88, hy = H * 0.5; x.beginPath(); x.moveTo(hx, hy + 22); x.bezierCurveTo(hx - 40, hy - 6, hx - 18, hy - 34, hx, hy - 14); x.bezierCurveTo(hx + 18, hy - 34, hx + 40, hy - 6, hx, hy + 22); x.fill();
  // texto
  x.fillStyle = '#e63946'; x.font = `900 ${Math.round(W * 0.12)}px "Comic Sans MS", Inter, sans-serif`; x.textAlign = 'center'; x.save(); x.translate(W * 0.42, H * 0.3); x.rotate(-0.06); x.fillText('MEU HERÓI', 0, 0); x.restore();
  x.fillStyle = '#2f5d9e'; x.font = `800 ${Math.round(W * 0.055)}px "Comic Sans MS", Inter, sans-serif`; x.fillText('SEU NEI  — do Bento', W * 0.5, H * 0.94);
}
let KIDCV = null;
const kidCanvas = () => { if (KIDCV) return KIDCV; const cv = document.createElement('canvas'); cv.width = 640; cv.height = 480; drawKid(cv.getContext('2d'), 640, 480); KIDCV = cv; return cv; };
let KIDURL = null;
const paperUI = (c, t0, t1, o = {}) => {
  const t = c.t; if (t < t0 || t > t1) return; if (!KIDURL) KIDURL = kidCanvas().toDataURL(); const k = ease.oo(prog(t, t0, t0 + 0.3)); const top = o.top ?? 150;
  c.ui(`<div class="abs" style="left:540px;top:${top}px;width:640px;height:480px;transform:translate(-50%,0) rotate(${-3 + 3 * (1 - k)}deg) scale(${0.7 + 0.3 * k});opacity:${k};box-shadow:0 20px 50px rgba(0,0,0,.5);border-radius:6px;overflow:hidden"><img src="${KIDURL}" style="width:640px;height:480px"></div>`);
};

// ---------- casa do Bento ----------
const DZ = 7, DX = 15.42, WX = 14.2;
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(0.12, 3.3, 5.0, 0xbfe0d0, DX + 0.02, 1.65, DZ);                    // parede (verde-água)
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ);
  box(0.12, 2.45, 1.25, 0xb5523b, DX - 0.06, 1.24, DZ);                  // porta
  box(0.08, 0.9, 1.1, 0x9fd4ff, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75);
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);
  box(0.22, 1.1, 1.7, 0xf1ead8, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xf1ead8, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xf1ead8, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xf1ead8, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('31', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  // lixeira na calçada
  box(0.7, 0.9, 0.7, 0x2e7d4f, 13.5, 0.57, DZ - 3.2); box(0.78, 0.08, 0.78, 0x256a42, 13.5, 1.05, DZ - 3.2);
  // balões (festa)
  const bal = new T.Group(); g.add(bal);
  [[WX, DZ - 2.2, 0xe63946], [WX, DZ - 1.9, 0xffc928], [WX, DZ + 2.0, 0x4fb3ff], [WX, DZ + 2.3, 0x2ecc71]].forEach(([bx, bz, col], i) => {
    const b = new T.Mesh(new T.SphereGeometry(0.3, 16, 12), new T.MeshLambertMaterial({ color: col })); b.scale.y = 1.2; b.position.set(bx - 0.05, 2.1 + (i % 2) * 0.35, bz); bal.add(b);
    box(0.015, 0.9 + (i % 2) * 0.35, 0.015, 0xdddddd, bx - 0.05, 1.65 + (i % 2) * 0.17, bz, bal);
  });
  const fcv = document.createElement('canvas'); fcv.width = 512; fcv.height = 96; const fx = fcv.getContext('2d'); fx.fillStyle = '#fff'; fx.fillRect(0, 0, 512, 96); fx.font = '900 62px Inter'; fx.textAlign = 'center'; const cols = ['#e63946', '#ff8a2a', '#2f6fb5', '#2e9d5a']; 'PARABÉNS!'.split('').forEach((ch, i) => { fx.fillStyle = cols[i % 4]; fx.fillText(ch, 52 + i * 51, 72); });
  const ban = new T.Mesh(new T.PlaneGeometry(3.2, 0.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(fcv) })); ban.position.set(DX - 0.1, 3.0, DZ); ban.rotation.y = -PI / 2; bal.add(ban);
  FAC = { g, gate, bal }; return FAC;
}

// ---------- caminhão de lixo ----------
const SEAT_Y = 0.98;
function mkTruck(T) {
  const g = new T.Group();
  const box = (w, h, d, cl, x, y, z, o = {}) => { const mat = o.basic ? new T.MeshBasicMaterial({ color: cl }) : new T.MeshLambertMaterial({ color: cl }); if (o.op) { mat.transparent = true; mat.opacity = o.op; mat.depthWrite = false; } const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); g.add(m); return m; };
  box(2.4, 0.4, 8.6, 0x2a2a2a, 0, 0.75, -0.6);                         // chassi
  // cabine (z 2.0..4.0) — lado +x aberto
  box(2.6, 0.25, 2.0, 0xf4f4f4, 0, 1.0, 3.0);                          // piso
  box(0.1, 2.1, 2.0, 0xf4f4f4, -1.25, 2.1, 3.0);                       // lateral esquerda (-x)
  box(2.6, 0.12, 2.1, 0xf4f4f4, 0, 3.2, 3.0);                          // teto
  box(2.6, 0.75, 0.12, 0xf4f4f4, 0, 1.45, 4.02);                       // frente baixa
  box(2.6, 0.3, 0.6, 0xff7a1a, 0, 1.08, 4.3);                          // para-choque laranja
  box(2.4, 1.2, 0.04, 0x9fd4ff, 0, 2.45, 3.95, { op: 0.25, r: [0.12, 0, 0] }); // para-brisa
  box(0.12, 2.1, 0.12, 0xf4f4f4, 1.25, 2.1, 3.98); box(0.12, 2.1, 0.12, 0xf4f4f4, 1.25, 2.1, 2.02); // colunas do lado aberto
  box(0.14, 0.14, 2.0, 0xff7a1a, -1.32, 1.5, 3.0); box(0.14, 0.14, 0.14, 0xff7a1a, 1.32, 1.5, 3.98);
  box(2.4, 0.35, 0.4, 0x2a2a2a, 0, 1.38, 3.75);                        // painel
  for (const sx of [-1, 1]) { box(0.9, 0.2, 0.8, 0x3a3a3a, sx * 0.6, 1.08, 2.85); box(0.9, 0.9, 0.16, 0x3a3a3a, sx * 0.6, 1.55, 2.32); }
  const wh = new T.Mesh(new T.TorusGeometry(0.22, 0.035, 8, 20), new T.MeshLambertMaterial({ color: 0x111111 })); wh.position.set(0.6, 1.66, 3.5); wh.rotation.x = -0.9; g.add(wh);
  // desenho no painel (lado do passageiro)
  const dr = new T.Mesh(new T.PlaneGeometry(0.62, 0.465), new T.MeshBasicMaterial({ map: new T.CanvasTexture(kidCanvas()) })); dr.position.set(-0.45, 1.92, 3.86); dr.rotation.set(-0.12, PI, 0); g.add(dr); g.userData.drawing = dr;
  for (const sx of [-1, 1]) { box(0.45, 0.22, 0.06, 0xfff4c2, sx * 0.85, 1.5, 4.08, { basic: true }); }
  // giroflex
  box(0.6, 0.16, 0.25, 0xffa500, 0, 3.34, 3.6, { basic: true });
  // caçamba compactadora (z -4.2..1.9)
  box(2.6, 2.5, 6.1, 0xffffff, 0, 2.2, -1.15);
  box(2.62, 0.35, 6.12, 0xff7a1a, 0, 1.25, -1.15); box(2.62, 0.18, 6.12, 0x2e9d5a, 0, 3.3, -1.15);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1024, 256); x.fillStyle = '#2e9d5a'; x.font = '900 104px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('LIMPEZA', 512, 120); x.fillStyle = '#ff7a1a'; x.fillText('URBANA', 512, 228);
  const tx = new T.CanvasTexture(cv); for (const sx of [-1, 1]) { const sg = new T.Mesh(new T.PlaneGeometry(4.4, 1.1), new T.MeshBasicMaterial({ map: tx })); sg.position.set(sx * 1.315, 2.3, -1.15); sg.rotation.y = sx * PI / 2; g.add(sg); }
  // traseira (boca) + estribo + alças
  box(2.6, 2.4, 0.6, 0x6b6f75, 0, 2.1, -4.5); box(2.0, 1.0, 0.08, 0x2a2a2a, 0, 1.75, -4.81);
  box(2.4, 0.08, 0.45, 0x8a8f96, 0, 0.62, -4.95);
  for (const sx of [-1, 1]) box(0.06, 1.3, 0.06, 0xd0d0d0, sx * 1.05, 2.2, -4.85);
  for (const sx of [-1, 1]) box(0.4, 0.14, 0.06, 0xff2020, sx * 1.0, 1.05, -4.82, { basic: true });
  const wheels = []; for (const [sx, z] of [[-1, 3.1], [1, 3.1], [-1, -2.4], [1, -2.4], [-1, -3.6], [1, -3.6]]) { const w = new T.Group(); w.position.set(sx * 1.15, 0.55, z); const t1 = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.4, 18), new T.MeshLambertMaterial({ color: 0x141414 })); t1.rotation.z = PI / 2; w.add(t1); const t2 = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.42, 14), new T.MeshLambertMaterial({ color: 0xc7ccd1 })); t2.rotation.z = PI / 2; w.add(t2); const sp = new T.Mesh(new T.BoxGeometry(0.44, 0.06, 0.6), new T.MeshLambertMaterial({ color: 0x777777 })); w.add(sp); g.add(w); wheels.push(w); }
  g.userData.wheels = wheels; return g;
}
let TRUCK = null, TOY = null;
const truck = (c, P, ry = 0, dist = 0, vis = true) => {
  if (!TRUCK) { TRUCK = mkTruck(c.THREE); c.ENV.street.g.add(TRUCK); }
  TRUCK.visible = vis; TRUCK.position.set(P[0], 0, P[2]); TRUCK.rotation.y = ry; for (const w of TRUCK.userData.wheels) w.rotation.x = dist / 0.55; return TRUCK;
};
const toy = (c, p, ry = 0, vis = true) => { if (!TOY) { TOY = mkTruck(c.THREE); TOY.scale.setScalar(0.11); c.ENV.street.g.add(TOY); } TOY.visible = vis; if (vis) { TOY.position.set(...p); TOY.rotation.y = ry; } return TOY; };
const loc = (P, ry, lx, ly, lz) => [P[0] + lx * Math.cos(ry) + lz * Math.sin(ry), ly, P[2] - lx * Math.sin(ry) + lz * Math.cos(ry)];
const TX = 7.5;                 // x do caminhão no meio-fio
const DRV = 0.6;
const street = (c, tod = 'dawn', party = false) => { c.env('street', { tod, cars: false }); const F = facade(c); F.gate.rotation.y = 0.85; F.bal.visible = party; truck(c, [TX, 0, -200], 0, 0, false); toy(c, [0, -50, 0], 0, false); };
const GATE = [14.0, 0.12, DZ];
const NRY = PI / 2 - 0.7;  // Bento dentro do quintal, no portão (olha pra rua = −x)

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; street(c, 'dawn'); hideAll(c, ['bento', 'nei']); const tC = c.at('caminhão do lixo');
  const zc = lerp(-60, DZ - 1, ease.io(clamp((t - 0.2) / (c.dur - 0.2)))); truck(c, [TX, 0, zc], 0, zc);
  c.track('nei', [{ t: 0, p: loc([TX, 0, zc], 0, DRV, SEAT_Y, 2.85), ry: 0, a: 'drive', e2: 'neutral' }]);
  c.track('bento', [{ t: 0, p: GATE, ry: -PI / 2, a: 'idle', e2: 'happy', s: KID }, { t: tC, p: GATE, ry: -PI / 2 - 0.5, a: 'lookaround', e2: 'happy', s: KID }]);
  if (t < tC - 0.1) c.frame('bento', { yaw: 0.25, d: 4.6, h: 1.3, up: 0.25, f: 48, to: { d: 4.0 } });
  else c.cam([{ t: tC - 0.1, p: [14.9, 1.9, DZ + 2.2], l: [9.0, 1.3, DZ - 7], f: 50 }, { t: c.dur, p: [14.9, 1.9, DZ + 2.1], l: [9.0, 1.3, DZ - 5], f: 50 }]);
  big(c, '📅 TODA QUINTA · 7H', 'gold', 0.1, tC - 0.1, 300, 56);
  if (t > tC) { big(c, '🚛 O CAMINHÃO DO LIXO', 'white', tC, c.dur, 300, 54); c.sfx('engine', tC, 0.5); }
  c.sfx('traffic', 0, 0.2);
};

SHOTS.s02 = (c) => {
  const t = c.t; street(c, 'dawn'); hideAll(c, ['bento', 'nei']); const tB = c.at('sempre buzinava');
  const zc = DZ - 1 + t * 1.2; const P = [TX, 0, zc]; truck(c, P, 0, zc);
  c.track('nei', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 0.5, a: 'drive', e2: 'neutral' }, { t: tB - 0.2, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 0.6, a: 'drive', e2: 'happy' }]);
  c.track('bento', [{ t: 0, p: GATE, ry: -PI / 2, a: 'wave', e2: 'happy', s: KID }]);
  if (t < tB - 0.1) c.frame('bento', { yaw: -0.3, d: 4.4, h: 1.3, up: 0.25, f: 48 });
  else { c.frame('nei', { yaw: 0.5, d: 3.8, h: 1.3, up: 0.2, f: 46 }); st(c, 'BII-BIIII! 📯', tB, 300, 96, '#ffc928'); c.sfx('horn', tB, 0.7); }
  big(c, '👋', 'white', 0.3, tB - 0.1, 300, 80);
};

const STOP = (c, party = false, tod = 'dawn') => { street(c, tod, party); const P = [TX, 0, DZ + 1]; truck(c, P, 0); return P; };
SHOTS.s03 = (c) => {
  const t = c.t; const P = STOP(c); hideAll(c, ['bento', 'nei']); const tD = c.at('Meu herói');
  c.track('nei', [{ t: 0, p: [12.9, 0.12, DZ - 0.6], ry: NRY, a: 'idle', e2: 'neutral' }, { t: 1.0, p: [12.9, 0.12, DZ - 0.6], ry: NRY, a: 'lookdown', e2: 'surprised' }]);
  c.track('bento', [{ t: 0, p: [14.0, 0.12, DZ + 0.1], ry: -NRY, a: 'hold', hold: 'paper', e2: 'happy', s: KID }]);
  if (t < tD - 0.1) { c.frame([13.45, 0.12, DZ - 0.25], { yaw: 0, d: 5.4, h: 1.6, up: 0.2, f: 48, to: { d: 4.8 } }); big(c, '📝 UM DESENHO', 'white', 0.2, tD - 0.1, 300, 56); }
  else { paperUI(c, tD, c.dur, { top: 130 }); c.sfx('page', tD, 0.6); }
};

SHOTS.s04 = (c) => {
  const t = c.t; hideAll(c, ['bento', 'nei']); const tG = c.at('Guardou'), tR = c.at('embora rápido');
  if (t < tR - 0.1) {
    const P = STOP(c);
    c.track('nei', [{ t: 0, p: [12.9, 0.12, DZ - 0.6], ry: NRY, a: 'lookdown', hold: 'paper', e2: 'deadpan' }, { t: tG, p: [12.9, 0.12, DZ - 0.6], ry: NRY - 0.25, a: 'idle', e2: 'sad' }]);
    c.track('bento', [{ t: 0, p: [14.0, 0.12, DZ + 0.1], ry: -NRY, a: 'idle', e2: 'happy', s: KID }]);
    c.cam([{ t: 0, p: [13.75, 1.95, DZ + 3.7], l: [12.9, 1.4, DZ - 0.6], f: 46 }, { t: tR, p: [13.65, 1.95, DZ + 3.3], l: [12.9, 1.4, DZ - 0.6], f: 46 }]);
    if (t < tG) big(c, '…', 'white', 0.1, tG, 300, 90); else big(c, '👖 NO BOLSO', 'white', tG, tR, 300, 56);
  } else {
    street(c, 'dawn'); const zc = DZ + 1 + (t - tR) * 9; const P = [TX, 0, zc]; truck(c, P, 0, zc);
    c.track('nei', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 0, a: 'drive', e2: 'sad' }]);
    c.track('bento', [{ t: 0, p: GATE, ry: -PI / 2 + 0.6, a: 'idle', e2: 'surprised', s: KID }]);
    c.frame('bento', { yaw: -0.5, d: 4.4, h: 1.3, up: 0.25, f: 48 }); st(c, 'FOI EMBORA 💨', tR, 300, 92, '#ff4d4d'); c.sfx('engine', tR, 0.6); c.sfx('whoosh', tR + 0.2, 0.4);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; street(c, 'dawn'); hideAll(c, ['bento', 'mae']); const tN = c.at('não tinha gostado');
  c.track('bento', [{ t: 0, p: GATE, ry: -PI / 2 + 0.4, a: 'idle', e2: 'sad', s: KID }, { t: tN, p: GATE, ry: -PI / 2 + 0.4, a: 'lookdown', e2: 'cry', s: KID }]);
  c.track('mae', [{ t: 0, p: [14.9, 0.12, DZ + 0.95], ry: -PI / 2 - 0.5, a: 'idle', e2: 'sad' }]);
  c.frame([14.5, 0.12, DZ + 0.45], { yaw: -PI / 2 + 0.25, d: 5.0, h: 1.6, up: 0.2, f: 48, to: { d: 4.4 } });
  if (t > tN) { st(c, 'NÃO GOSTOU? 😔', tN, 300, 88); c.sfx('pad', tN, 0.3); }
};

SHOTS.s06 = (c) => {
  const t = c.t; street(c, 'day', true); hideAll(c, ['bento', 'mae', 'nei']); const tS = c.at('sábado'), tC = c.at('caminhão parou');
  const zc = lerp(-40, DZ + 1, ease.oo(clamp((t - tC + 1.4) / 1.6))); const P = [TX, 0, zc]; truck(c, P, 0, zc);
  c.track('nei', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 0, a: 'drive', e2: 'happy' }]);
  c.track('bento', [{ t: 0, p: GATE, ry: -PI / 2, a: 'idle', e2: 'neutral', s: KID }, { t: tC + 0.2, p: GATE, ry: -PI / 2 - 0.4, a: 'lookaround', e2: 'surprised', s: KID }]);
  c.track('mae', [{ t: 0, p: [15.0, 0.12, DZ + 1.0], ry: -PI / 2 - 0.5, a: 'idle', e2: 'happy' }]);
  if (t < tC - 0.1) { c.frame('bento', { yaw: 0.2, d: 4.6, h: 1.3, up: 0.3, f: 48 }); big(c, '🎂 SÁBADO · ANIVERSÁRIO', 'gold', tS - 0.1, tC - 0.1, 300, 52); }
  else { c.cam([{ t: tC - 0.1, p: [12.6, 1.8, DZ + 8.5], l: [9.0, 1.8, DZ - 1], f: 50 }, { t: c.dur, p: [12.8, 1.8, DZ + 8.0], l: [9.0, 1.8, DZ - 0.5], f: 50 }]); if (t > tC + 0.3) { st(c, 'BII-BIIII! 📯', tC + 0.3, 300, 92, '#ffc928'); } c.sfx('horn', tC + 0.3, 0.7); }
  c.sfx('engine', Math.max(0, tC - 1.4), 0.5);
};

SHOTS.s07 = (c) => {
  const t = c.t; const P = STOP(c, true, 'day'); hideAll(c, ['bento', 'mae', 'nei', 'gari2', 'gari3']); const tP = c.at('parabéns'), tT = c.at('caminhãozinho');
  const NP = [12.9, 0.12, DZ - 0.6], BP = [14.0, 0.12, DZ + 0.1], BRY = -NRY;
  c.track('nei', [{ t: 0, p: NP, ry: NRY, a: 'carryidle', e2: 'happy' }, { t: tT + 0.2, p: NP, ry: NRY, a: 'clap', e2: 'happy' }]);
  c.track('gari2', [{ t: 0, p: [12.0, 0.12, DZ - 2.4], ry: 0.7, a: 'clap', e2: 'happy' }]);
  c.track('gari3', [{ t: 0, p: [13.5, 0.12, DZ - 2.5], ry: -0.1, a: 'clap', e2: 'happy' }]);
  c.track('bento', [{ t: 0, p: BP, ry: BRY, a: 'idle', e2: 'surprised', s: KID }, { t: tT + 0.2, p: BP, ry: BRY + 0.5, a: 'carryidle', e2: 'happy', s: KID }]);
  c.track('mae', [{ t: 0, p: [14.85, 0.12, DZ + 1.0], ry: -PI / 2 - 0.5, a: 'clap', e2: 'happy' }]);
  if (t < tT + 0.2) toy(c, [NP[0] + Math.sin(NRY) * 0.6, 1.35, NP[2] + Math.cos(NRY) * 0.6], NRY + PI / 2);
  else toy(c, [BP[0] + Math.sin(BRY + 0.5) * 0.45, 0.95, BP[2] + Math.cos(BRY + 0.5) * 0.45], BRY + 0.5 + PI / 2);
  if (t < tT - 0.1) { c.frame([13.45, 0.12, DZ - 0.6], { yaw: 0, d: 5.8, h: 1.6, up: 0.3, f: 50, to: { d: 5.2 } }); big(c, '🎉 PARABÉNS, BENTO! 🎉', 'gold', tP - 0.1, tT - 0.1, 300, 52); c.sfx('cheer', tP, 0.5); }
  else { c.cam([{ t: tT - 0.1, p: [13.2, 1.55, DZ + 3.3], l: [13.9, 1.05, DZ + 0.1], f: 46 }, { t: c.dur, p: [13.25, 1.5, DZ + 3.0], l: [13.9, 1.05, DZ + 0.1], f: 46 }]); big(c, '🎁 UM CAMINHÃOZINHO', 'white', tT, c.dur, 300, 54); c.sfx('tada', tT, 0.5); }
};

SHOTS.s08 = (c) => {
  const t = c.t; const P = STOP(c, true, 'day'); hideAll(c, ['nei']); const tV = c.at('Vinte anos'), tH = c.at('chamado de herói');
  c.track('nei', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 0, a: 'sit', e2: 'happy' }, { t: tV, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 1.0, a: 'sit', e2: 'happy' }, { t: tH, p: loc(P, 0, DRV, SEAT_Y, 2.85), ry: 1.0, a: 'sit', e2: 'cry' }]);
  if (t < tV - 0.1) {
    const A = loc(P, 0, -0.3, 2.1, 2.2), B = loc(P, 0, -0.45, 1.85, 3.86);
    c.cam([{ t: 0, p: A, l: B, f: 46 }, { t: tV, p: loc(P, 0, -0.38, 2.0, 2.95), l: B, f: 46 }]);
    big(c, '📌 NO PAINEL', 'white', 0.3, tV - 0.1, 300, 56);
  } else {
    c.frame('nei', { yaw: 0.1, d: 4.6, h: 1.65, up: 0.1, f: 46, to: { d: 4.1 } });
    st(c, '20 ANOS…<br>MEU PRIMEIRO “HERÓI” 🧡', tV, 190, 64);
    if (t > tH) c.sfx('aww', tH, 0.6);
  }
};
