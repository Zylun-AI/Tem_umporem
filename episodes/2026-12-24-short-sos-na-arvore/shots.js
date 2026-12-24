// SHORT: "A árvore de Natal da vizinha piscava um SOS toda noite" — Roblox, 1080x1920.
// Tudo desenhado aqui dentro do env `house` {night}:
//  - sala do Lucas em x=GL(80): parede do fundo z=−3,3 com JANELA ABERTA (x GL−1,2..GL+1,2, y 0,9..2,6); lá fora, a z≈−9, o prédio da frente (canvas)
//    e a janela da Dona Olga (canvas redesenhado a cada quadro, árvore pisca em SOS).
//  - apartamento da Dona Olga em x=GO(40): janela aberta (x GO+0,4..GO+2,8), árvore (GO,−2,35), poltrona (GO−2,−0,9), porta na parede da direita
//    (x=GO+5,1, z 0,6..1,9) para o corredor do 5º andar (porta "501"). Do outro lado da rua, a janela do Lucas (lanterna piscando no final).
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  lucas: { shirt: 0x2f9e5a, pants: 0x2b2d42, skin: 'light', hair: 'spiky', hairColor: 0x5a3a1a, sleeves: 'long', scale: 0.72 },
  vo: { shirt: 0x8a5a3a, vest: 0x5a3a22, pants: 0x3a3a48, skin: 'light', hair: 'short', hairColor: 0xe8e8e8, beard: 0xeeeeee, glasses: true, sleeves: 'long', faces: { happy: 'joyful-smile' } },
  olga: { female: true, shirt: 0x7a4aa0, pants: 0x3a3a52, skin: 'light', hair: 'bun', hairColor: 0xe0e0e4, sleeves: 'long', glasses: true },
};
const GL = 80, GO = 40, SY = 0.36;
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 190, fs = 64) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
// SOS em Morse: · · ·  — — —  · · ·  (unidade 0,17 s)
const PAT = [[1, 1], [1, 1], [1, 3], [3, 1], [3, 1], [3, 3], [1, 1], [1, 1], [1, 8]];
const sosOn = (t) => { let u = (Math.max(0, t) / 0.17) % 35; for (const [a, b] of PAT) { if (u < a) return true; u -= a; if (u < b) return false; u -= b; } return false; };
const flashOn = (t) => (Math.max(0, t) % 0.9) < 0.42;

let ST = null;
function build(c) { if (ST) return ST; const T = c.THREE, g = new T.Group(); c.ENV.house.g.add(g);
  const mat = (col, b) => b ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, b, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, b)); m.position.set(x, y, z); gg.add(m); return m; };
  const cyl = (a, b, h, col, x, y, z, gg = g, n = 18) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, n), mat(col)); m.position.set(x, y, z); gg.add(m); return m; };
  const canv = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); f && f(x, w, h); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.userData = { x, w, h }; return t; };
  const plane = (tx, w, h, x, y, z, ry = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
  const floorTx = (a, b) => { const tx = canv(256, 256, x => { x.fillStyle = a; x.fillRect(0, 0, 256, 256); x.strokeStyle = b; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); const xx = (i * 97) % 256; x.beginPath(); x.moveTo(xx, i * 32); x.lineTo(xx, i * 32 + 32); x.stroke(); } }); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(4, 5); return tx; };
  // prédio da frente (fundo)
  const facade = (seed) => canv(1024, 640, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, 120); q.addColorStop(0, '#060b20'); q.addColorStop(1, '#141c3c'); x.fillStyle = q; x.fillRect(0, 0, w, 120);
    x.fillStyle = '#fff'; for (let i = 0; i < 40; i++) x.fillRect((i * 151 + seed) % w, (i * 37) % 100, 3, 3);
    x.fillStyle = '#3a3552'; x.fillRect(0, 110, w, h); x.fillStyle = '#332e48'; for (let k = 0; k < 6; k++) x.fillRect(0, 110 + k * 92, w, 6);
    for (let r = 0; r < 6; r++) for (let k = 0; k < 9; k++) { const wx = 30 + k * 112, wy = 150 + r * 92; const lit = ((r * 7 + k * 3 + seed) % 5) > 1; x.fillStyle = lit ? '#ffcf72' : '#1a1e30'; x.fillRect(wx, wy, 62, 50); x.fillStyle = '#2a2640'; x.fillRect(wx + 29, wy, 4, 50);
      if (lit && (r + k + seed) % 4 === 0) { for (let j = 0; j < 7; j++) { x.fillStyle = ['#ff3b30', '#ffd23f', '#3ddc6a', '#4ab8ff'][j % 4]; x.fillRect(wx + j * 9, wy - 6, 5, 5); } } } });
  // janela do outro lado (dinâmica)
  const dynTx = () => canv(256, 256);
  const drawOlgaWin = (tx, on, t) => { const { x, w, h } = tx.userData; x.fillStyle = '#3a3552'; x.fillRect(0, 0, w, h); x.fillStyle = '#d99a48'; x.fillRect(28, 28, 200, 200);
    const q = x.createRadialGradient(128, 140, 10, 128, 140, 150); q.addColorStop(0, 'rgba(255,220,150,0.9)'); q.addColorStop(1, 'rgba(120,70,30,0.4)'); x.fillStyle = q; x.fillRect(28, 28, 200, 200);
    x.fillStyle = '#a8282a'; x.fillRect(28, 28, 34, 200); x.fillRect(194, 28, 34, 200);
    x.fillStyle = '#1f6a3a'; x.beginPath(); x.moveTo(128, 46); x.lineTo(186, 222); x.lineTo(70, 222); x.closePath(); x.fill(); x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(128, 48, 9, 0, 7); x.fill();
    const B = [[118, 90], [140, 112], [104, 132], [150, 150], [96, 176], [126, 168], [160, 196], [86, 206], [122, 204]];
    B.forEach(([bx, by], i) => { const col = ['#ff3b30', '#ffd23f', '#4ab8ff', '#ff6ab0'][i % 4]; if (on) { x.shadowColor = col; x.shadowBlur = 26; x.fillStyle = '#fff'; x.beginPath(); x.arc(bx, by, 8, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(bx, by, 7, 0, 7); x.fill(); x.shadowBlur = 0; } else { x.fillStyle = '#3a2a20'; x.beginPath(); x.arc(bx, by, 5, 0, 7); x.fill(); } });
    if (on) { x.fillStyle = 'rgba(255,240,200,0.18)'; x.fillRect(28, 28, 200, 200); }
    x.fillStyle = '#e8e0d0'; x.fillRect(22, 22, 212, 8); x.fillRect(22, 226, 212, 10); x.fillRect(22, 22, 8, 212); x.fillRect(226, 22, 8, 212); tx.needsUpdate = true; };
  const drawLucasWin = (tx, on) => { const { x, w, h } = tx.userData; x.fillStyle = '#3a3552'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0b060'; x.fillRect(28, 40, 200, 180);
    x.fillStyle = '#2a7a4a'; x.fillRect(28, 40, 30, 180); x.fillRect(198, 40, 30, 180);
    x.fillStyle = '#2a2030'; x.beginPath(); x.arc(118, 150, 20, 0, 7); x.fill(); x.fillRect(98, 168, 40, 52);
    if (on) { x.shadowColor = '#fff'; x.shadowBlur = 40; x.fillStyle = '#fffbe0'; x.beginPath(); x.arc(150, 160, 15, 0, 7); x.fill(); x.shadowBlur = 0; const q = x.createRadialGradient(150, 160, 5, 150, 160, 70); q.addColorStop(0, 'rgba(255,255,220,0.8)'); q.addColorStop(1, 'rgba(255,255,220,0)'); x.fillStyle = q; x.fillRect(80, 90, 140, 140); }
    x.fillStyle = '#e8e0d0'; x.fillRect(22, 34, 212, 8); x.fillRect(22, 218, 212, 10); x.fillRect(22, 34, 8, 192); x.fillRect(226, 34, 8, 192); tx.needsUpdate = true; };

  // ---------- parede com janela aberta (fundo z=−3,3) ----------
  const room = (gx, wx, W, fa, fb) => { const f = new T.Mesh(new T.PlaneGeometry(10.4, 13), new T.MeshLambertMaterial({ map: floorTx(fa, fb) })); f.rotation.x = -PI / 2; f.position.set(gx, 0.01, 3.2); g.add(f);
    const L = -5.2, R = 5.2, a = wx - 1.2, b = wx + 1.2; box(a - L, 3.6, 0.2, W, gx + (L + a) / 2, 1.8, -3.3); box(R - b, 3.6, 0.2, W, gx + (R + b) / 2, 1.8, -3.3); box(2.4, 0.9, 0.2, W, gx + wx, 0.45, -3.3); box(2.4, 1.0, 0.2, W, gx + wx, 3.1, -3.3);
    box(2.6, 0.1, 0.36, 0xffffff, gx + wx, 0.9, -3.25); box(2.6, 0.1, 0.24, 0xffffff, gx + wx, 2.6, -3.3); for (const s of [-1, 1]) box(0.1, 1.8, 0.24, 0xffffff, gx + wx + s * 1.25, 1.75, -3.3);
    box(0.2, 3.6, 13, W, gx - 5.1, 1.8, 3.2); box(10.4, 0.1, 13, 0xfff6e8, gx, 3.65, 3.2); box(10.2, 0.16, 0.06, 0xffffff, gx, 0.08, -3.17); };
  // ===== sala do Lucas =====
  room(GL, 0, 0xcfe0e8, '#9a6a40', '#704a28');
  box(0.2, 3.6, 13, 0xcfe0e8, GL + 5.1, 1.8, 3.2);
  for (const s of [-1, 1]) box(0.5, 2.2, 0.1, 0x2a7a4a, GL + s * 1.55, 1.7, -3.12);
  { const sf = new T.Group(); sf.position.set(GL - 3.6, 0, 0.8); sf.rotation.y = PI / 2; g.add(sf); box(2.4, 0.45, 0.9, 0x3a5a9a, 0, 0.3, 0, 0, sf); box(2.4, 0.6, 0.25, 0x34508a, 0, 0.75, -0.35, 0, sf); for (const s of [-1, 1]) box(0.25, 0.6, 0.9, 0x34508a, s * 1.1, 0.45, 0, 0, sf); }
  { const tr = new T.Group(); tr.position.set(GL + 3.8, 0, -2.4); g.add(tr); cyl(0.1, 0.12, 0.3, 0x6b4423, 0, 0.15, 0, tr); for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.ConeGeometry(0.7 - i * 0.18, 0.75, 12), mat(0x1f8a44)); m.position.y = 0.6 + i * 0.42; tr.add(m); } const s = new T.Mesh(new T.OctahedronGeometry(0.12), mat(0xffd23f, 1)); s.position.y = 1.9; tr.add(s);
    for (let i = 0; i < 14; i++) { const k = i / 14, a = i * 2.4, r = 0.65 * (1 - k) + 0.08; const m = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), mat([0xff3b30, 0xffd23f, 0x4ab8ff][i % 3], 1)); m.position.set(Math.cos(a) * r, 0.4 + k * 1.4, Math.sin(a) * r); tr.add(m); } }
  box(1.4, 0.06, 0.7, 0x7a4a26, GL + 3.4, 0.75, 1.8); for (const a of [-0.6, 0.6]) for (const b of [-0.28, 0.28]) box(0.06, 0.75, 0.06, 0x5a3a1c, GL + 3.4 + a, 0.37, 1.8 + b);
  { const L1 = new T.PointLight(0xffe2b0, 12, 16, 1.0); L1.position.set(GL, 3.0, 1.5); g.add(L1); const L2 = new T.PointLight(0xbfd0ff, 4, 6, 1.2); L2.position.set(GL, 1.8, -3.0); g.add(L2); const L3 = new T.PointLight(0xffd8a0, 5, 7, 1.2); L3.position.set(GL + 0.3, 1.8, -5.2); g.add(L3); }
  plane(facade(11), 18, 11, GL, 3.5, -9.05);
  const olgaWin = dynTx(); plane(olgaWin, 1.5, 1.5, GL + 0.3, 2.25, -8.95);
  // ===== apartamento da Dona Olga =====
  const WO = 0xf0dcc0; room(GO, 1.6, WO, '#a8703e', '#7e4f28');
  box(0.2, 3.6, 3.9, WO, GO + 5.1, 1.8, -1.35); box(0.2, 3.6, 7.8, WO, GO + 5.1, 1.8, 5.8); box(0.2, 1.0, 1.3, WO, GO + 5.1, 3.1, 1.25);
  for (const z of [0.56, 1.94]) box(0.26, 2.66, 0.08, 0xffffff, GO + 5.1, 1.33, z); box(0.26, 0.08, 1.46, 0xffffff, GO + 5.1, 2.64, 1.25);
  const door = new T.Group(); door.position.set(GO + 5.1, 0, 0.6); g.add(door); box(0.08, 2.58, 1.3, 0x7a4a26, 0, 1.29, 0.65, 0, door); { const k = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat(0xf2c94c)); k.position.set(0.08, 1.2, 1.15); door.add(k); }
  { const tx = canv(256, 128, (x, w, h) => { x.fillStyle = '#d8b04a'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a2a10'; x.font = '900 92px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('501', w / 2, h / 2 + 4); }); const m = new T.Mesh(new T.PlaneGeometry(0.34, 0.17), new T.MeshBasicMaterial({ map: tx })); m.position.set(0.05, 1.75, 0.65); m.rotation.y = PI / 2; door.add(m); }
  for (const s of [-1, 1]) box(0.5, 2.2, 0.1, 0xa8282a, GO + 1.6 + s * 1.55, 1.7, -3.12);
  // corredor do 5º andar
  { const f = new T.Mesh(new T.PlaneGeometry(4, 14), mat(0x8a8478)); f.rotation.x = -PI / 2; f.position.set(GO + 7.2, 0.005, 1.5); g.add(f);
    box(0.2, 3.2, 14, 0xd8cfb8, GO + 9.0, 1.6, 1.5); box(4, 0.1, 14, 0xeee6d4, GO + 7.2, 3.2, 1.5); box(0.06, 1.0, 1.4, 0x6a4a2a, GO + 8.88, 1.3, -2.5);
    const lp = new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 0.06, 16), mat(0xfff2c0, 1)); lp.position.set(GO + 7.2, 3.13, 1.4); g.add(lp); const L = new T.PointLight(0xfff0d0, 9, 8, 1.2); L.position.set(GO + 7.2, 2.8, 1.4); g.add(L); }
  // árvore da Olga (pisca)
  const tr = new T.Group(); tr.position.set(GO + 0.05, 0, -2.35); g.add(tr); cyl(0.12, 0.14, 0.4, 0x6b4423, 0, 0.2, 0, tr); for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.ConeGeometry(0.85 - i * 0.18, 0.9, 14), mat([0x1f8a44, 0x27994e][i % 2])); m.position.y = 0.8 + i * 0.47; tr.add(m); }
  { const s = new T.Mesh(new T.OctahedronGeometry(0.15), mat(0xffd23f, 1)); s.position.y = 2.62; tr.add(s); }
  const orbs = []; for (let i = 0; i < 24; i++) { const k = i / 24, a = i * 2.4, r = 0.8 * (1 - k) + 0.1; const col = [0xff3b30, 0xffd23f, 0x4ab8ff, 0xff6ab0][i % 4]; const m = new T.Mesh(new T.SphereGeometry(0.065, 10, 8), mat(col, 1)); m.userData.col = col; m.position.set(Math.cos(a) * r, 0.5 + k * 1.95, Math.sin(a) * r); tr.add(m); orbs.push(m); }
  const treeL = new T.PointLight(0xffc080, 0, 5, 1.2); treeL.position.set(GO + 0.6, 1.5, -1.6); g.add(treeL);
  // poltrona + mesinha com bule
  { const q = new T.Group(); q.position.set(GO - 2.0, 0, -0.9); g.add(q); box(0.95, 0.5, 0.9, 0x8a3a4a, 0, 0.25, 0, 0, q); box(0.95, 0.8, 0.22, 0x7a3040, 0, 0.85, -0.38, 0, q); for (const s of [-1, 1]) box(0.18, 0.3, 0.9, 0x7a3040, s * 0.48, 0.62, 0, 0, q); }
  cyl(0.35, 0.35, 0.05, 0x7a4a26, GO - 0.9, 0.6, -0.6); cyl(0.05, 0.05, 0.6, 0x5a3a1c, GO - 0.9, 0.3, -0.6); { const p = new T.Mesh(new T.SphereGeometry(0.12, 12, 10), mat(0xf4f4f4)); p.position.set(GO - 0.95, 0.72, -0.6); p.scale.y = 0.8; g.add(p); cyl(0.05, 0.04, 0.08, 0xffffff, GO - 0.78, 0.66, -0.5); }
  // retrato do marido na parede
  { const tx = canv(200, 250, (x, w, h) => { x.fillStyle = '#c8a060'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8dcc0'; x.fillRect(16, 16, w - 32, h - 32); x.fillStyle = '#d0a070'; x.fillRect(70, 70, 60, 60); x.fillStyle = '#4a4a5a'; x.fillRect(55, 140, 90, 80); x.fillStyle = '#222'; x.fillRect(84, 92, 8, 8); x.fillRect(108, 92, 8, 8); x.fillRect(86, 112, 28, 4); x.fillStyle = '#bbb'; x.fillRect(70, 62, 60, 12); }); const m = new T.Mesh(new T.PlaneGeometry(0.55, 0.7), new T.MeshBasicMaterial({ map: tx })); m.position.set(GO - 4.98, 1.8, -0.9); m.rotation.y = PI / 2; g.add(m); }
  { const L1 = new T.PointLight(0xffe2b0, 12, 16, 1.0); L1.position.set(GO, 3.0, 1.2); g.add(L1); const L3 = new T.PointLight(0xffd8a0, 5, 7, 1.2); L3.position.set(GO + 1.5, 1.8, -5.2); g.add(L3); }
  plane(facade(5), 18, 11, GO + 1.6, 3.5, -9.05);
  const lucasWin = dynTx(); plane(lucasWin, 1.5, 1.5, GO + 1.8, 2.15, -8.95);
  ST = { g, door, orbs, treeL, olgaWin, lucasWin, drawOlgaWin, drawLucasWin }; return ST; }

// o: door 0..1, tree 'sos'|'on'|'off', flash (lanterna do Lucas)
const set = (c, o = {}) => { c.env('house', { night: true }); const S = build(c); S.door.rotation.y = -(o.door || 0) * 1.45;
  const t = c.t, md = o.tree || 'sos', on = md === 'sos' ? sosOn(t) : md === 'on';
  S.orbs.forEach((m, i) => { const lit = md === 'party' ? Math.sin(t * 4 + i * 1.7) > -0.3 : on; m.material.color.setHex(lit ? m.userData.col : 0x2a2220); m.scale.setScalar(lit ? 1.25 : 0.8); });
  S.treeL.intensity = (md === 'party' || on) ? 6 : 0;
  S.drawOlgaWin(S.olgaWin, md === 'party' ? Math.sin(t * 5) > 0 : on, t); S.drawLucasWin(S.lucasWin, !!o.flash && flashOn(t)); return S; };
const morse = (c, parts, y = 330) => { const s = parts.filter(([t0]) => c.t >= t0).map(([, s]) => s).join('&nbsp;&nbsp;&nbsp;'); if (!s) return; c.ui(`<div class="chip gold" style="left:540px;top:${y}px;font-size:78px;padding:10px 34px;border-radius:18px;transform:translate(-50%,-50%);white-space:nowrap;letter-spacing:6px">${s}</div>`); };
const pov = (c) => c.cam([{ t: 0, p: [GL + 0.3, 2.1, -3.6], l: [GL + 0.3, 2.25, -8.95], f: 24 }, { t: c.dur, p: [GL + 0.3, 2.15, -4.6], l: [GL + 0.3, 2.25, -8.95], f: 24 }]);
const atWin = (c, o = {}) => { c.track('lucas', [{ t: 0, p: [GL + 0.1, 0, -2.55], ry: PI, a: o.la || 'idle', e2: o.le || 'neutral', hold: o.lh }, ...(o.lk || [])]); };

SHOTS.s01 = (c) => { const t = c.t, a = c.at('piscava'); hideAll(c, ['lucas']); set(c, { tree: t < a ? 'sos' : 'sos' });
  if (t < a - 0.05) { atWin(c, { le: 'neutral' }); c.cam([{ t: 0, p: [GL + 1.3, 2.0, 2.6], l: [GL + 0.2, 1.75, -6], f: 46 }, { t: a, p: [GL + 1.2, 2.0, 2.1], l: [GL + 0.2, 1.75, -6], f: 46 }]); big(c, '🕗 8 DA NOITE', 'blue', 0.1, c.dur); c.sfx('tick', 0.3, 0.3); return; }
  pov(c); big(c, '🎄 PISCAVA ESTRANHO…', 'gold', a, c.dur); c.sfx('twinkle', a, 0.4); };

SHOTS.s02 = (c) => { const t = c.t, a = c.at('curtas'), b = c.at('longas'), d = c.at('Três curtas'), e = c.at('Sempre'); hideAll(c, ['lucas']); set(c, {});
  if (t < e - 0.05) { pov(c); morse(c, [[a, '•••'], [b, '———'], [d, '•••']], 260); [a, b, d].forEach(x => c.sfx('click', x, 0.4)); return; }
  atWin(c, { le: 'worried', la: 'think' }); c.frame('lucas', { yaw: 0.1, d: 2.6, h: 1.45, f: 44, t0: e, to: { d: 2.3 } }); morse(c, [[0, '•••'], [0, '———'], [0, '•••']], 190); big(c, 'SEMPRE IGUAL', 'red', e, c.dur, 330, 60); };

SHOTS.s03 = (c) => { const t = c.t, a = c.at('Ele ficou'), b = c.at('isso é'); hideAll(c, ['lucas', 'vo']); set(c, {});
  c.track('lucas', [{ t: 0, p: [GL - 0.35, 0, -2.5], ry: PI - 0.3, a: 'point', e2: 'worried' }]);
  if (t < a - 0.05) { c.track('vo', [{ t: 0, p: [GL + 0.6, 0, -2.6], ry: PI + 0.2, a: 'idle', e2: 'neutral' }]); c.frame([GL + 0.15, 0, -2.55], { yaw: PI, d: 4.4, h: 1.95, f: 44, t1: a, to: { d: 3.9 } }); big(c, '👴 O VÔ, EX-TELEGRAFISTA', 'blue', 0.2, c.dur, 190, 50); return; }
  c.track('vo', [{ t: 0, p: [GL + 0.6, 0, -2.6], ry: PI + 0.2, a: 'idle', e2: 'surprised' }, { t: b, p: [GL + 0.6, 0, -2.6], ry: PI + 0.2, a: 'panic', e2: 'scared' }]);
  c.frame('vo', { yaw: 0, d: 2.7, f: 44, t0: a, to: { d: 2.4 } });
  if (t > b) { big(c, '🆘 SOS!', 'red', b, c.dur, 190, 92); c.flash('#ff2020', 0.25 * (1 - prog(t, b, b + 0.4))); } c.sfx('dramatic', b, 0.6); };

SHOTS.s04 = (c) => { const t = c.t, a = c.at('subiram'), b = c.at('quinto'); hideAll(c, ['lucas', 'vo']);
  if (t < a - 0.05) { c.env('street', { tod: 'night' }); c.track('vo', [{ t: 0, p: [-4.5, 0, 3.6], ry: PI / 2, a: 'run', e2: 'scared' }, { t: a, p: [3.0, 0, 3.6], ry: PI / 2, a: 'run', e2: 'scared' }]); c.track('lucas', [{ t: 0, p: [-5.5, 0, 4.6], ry: PI / 2, a: 'run', e2: 'worried' }, { t: a, p: [2.0, 0, 4.6], ry: PI / 2, a: 'run', e2: 'worried' }]);
    c.frame('vo', { yaw: -0.5, d: 6.0, h: 1.9, f: 46 }); c.sfx('footsteps', 0.1, 0.5); return; }
  set(c, {}); const kn = b + 0.15; c.track('vo', [{ t: 0, p: [GO + 6.0, 0, 5.5], ry: PI, a: 'run', e2: 'scared' }, { t: kn - 0.3, p: [GO + 5.8, 0, 1.2], ry: PI, a: 'run', e2: 'scared' }, { t: kn, p: [GO + 5.8, 0, 1.2], ry: -PI / 2 + 0.5, a: 'point', e2: 'worried' }]); c.track('lucas', [{ t: 0, p: [GO + 6.8, 0, 6.6], ry: PI, a: 'run', e2: 'worried' }, { t: kn - 0.2, p: [GO + 6.7, 0, 2.0], ry: PI, a: 'run', e2: 'worried' }, { t: kn, p: [GO + 6.7, 0, 2.0], ry: PI - 0.3, a: 'idle', e2: 'worried' }]);
  c.cam([{ t: a, p: [GO + 7.4, 2.0, -2.2], l: [GO + 6.2, 1.5, 2.5], f: 46 }, { t: c.dur, p: [GO + 7.3, 2.0, -1.9], l: [GO + 6.2, 1.5, 2.0], f: 46 }]); big(c, '🏢 5º ANDAR', 'gold', b, c.dur); c.sfx('knock', kn + 0.2, 0.7); };

SHOTS.s05 = (c) => { const t = c.t, a = c.at('oitenta'), b = c.at('tomando'); hideAll(c, ['lucas', 'vo', 'olga']); set(c, { door: ease.io(prog(t, 0.1, 0.8)) });
  c.track('vo', [{ t: 0, p: [GO + 6.2, 0, 0.35], ry: -PI / 2 + 0.3, a: 'idle', e2: 'scared' }, { t: b, p: [GO + 6.2, 0, 0.35], ry: -PI / 2 + 0.3, a: 'idle', e2: 'surprised' }]); c.track('lucas', [{ t: 0, p: [GO + 6.2, 0, 2.25], ry: -PI / 2 - 0.3, a: 'idle', e2: 'worried' }, { t: b, p: [GO + 6.2, 0, 2.25], ry: -PI / 2 - 0.3, a: 'idle', e2: 'surprised' }]);
  c.track('olga', [{ t: 0, p: [GO + 4.3, 0, 1.25], ry: PI / 2, a: 'idle', e2: 'surprised', hold: 'cup' }, { t: b, p: [GO + 4.3, 0, 1.25], ry: PI / 2, a: 'idle', e2: 'happy', hold: 'cup' }]);
  c.sfx('door', 0.15, 0.5);
  if (t < b - 0.05) { c.cam([{ t: 0, p: [GO + 8.2, 2.3, 1.3], l: [GO + 4.4, 1.6, 1.25], f: 40 }, { t: b, p: [GO + 8.0, 2.25, 1.3], l: [GO + 4.4, 1.6, 1.25], f: 40 }]); big(c, 'DONA OLGA, 88', 'white', a, c.dur); return; }
  c.frame('olga', { yaw: 0, d: 2.8, f: 44, t0: b, to: { d: 2.5 } }); big(c, '☕ TRANQUILA', 'green', b, c.dur); c.sfx('pop', b, 0.4); };

SHOTS.s06 = (c) => { const t = c.t, a = c.at('Ela morava'); hideAll(c, ['lucas', 'vo', 'olga']); set(c, {});
  c.track('olga', [{ t: 0, p: [GO - 2.0, SY, -0.85], ry: 0.25, a: 'shrug', e2: 'smirk', hold: 'cup' }, { t: a, p: [GO - 2.0, SY, -0.85], ry: 0.25, a: 'sit', e2: 'sad', hold: 'cup' }]);
  c.track('vo', [{ t: 0, p: [GO - 0.4, 0, 1.0], ry: -2.4, a: 'idle', e2: 'surprised' }]); c.track('lucas', [{ t: 0, p: [GO + 0.1, 0, 0.0], ry: -2.0, a: 'idle', e2: 'surprised' }]);
  if (t < a - 0.05) { c.frame('olga', { yaw: -0.3, d: 3.9, h: 1.5, f: 46, t1: a, to: { d: 3.3 } }); big(c, '😅 SÓ SABIA O SOS', 'gold', 0.4, c.dur, 190, 58); c.sfx('laugh', 0.5, 0.35); return; }
  c.frame('olga', { yaw: 0.35, d: 2.5, h: 1.45, f: 44, t0: a, to: { d: 2.1 } }); big(c, 'SOZINHA', 'blue', a, c.dur); };

SHOTS.s07 = (c) => { const t = c.t, a = c.at('só pra'); hideAll(c, ['olga']); set(c, {});
  c.track('olga', [{ t: 0, p: [GO + 1.3, 0, -2.3], ry: PI + 0.25, a: 'idle', e2: 'neutral' }, { t: a, p: [GO + 1.3, 0, -2.3], ry: PI, a: 'lookaround', e2: 'sad' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GO + 3.6, 2.1, 1.2], l: [GO + 0.8, 1.6, -2.4], f: 50 }, { t: a, p: [GO + 3.4, 2.1, 0.8], l: [GO + 0.8, 1.6, -2.4], f: 50 }]); big(c, '🎄 TODA NOITE', 'gold', 0.1, c.dur); c.sfx('click', 0.3, 0.4); return; }
  c.frame('olga', { yaw: 0.15, d: 3.1, h: 1.75, f: 44, t0: a, to: { d: 2.8 } }); big(c, '👀 ALGUÉM TÁ OLHANDO?', 'white', a, c.dur, 190, 54); };

SHOTS.s08 = (c) => { const t = c.t, a = c.at('ninguém'); hideAll(c, ['olga']); set(c, {});
  c.track('olga', [{ t: 0, p: [GO - 2.0, SY, -0.85], ry: 0.15, a: 'sit', e2: 'sad', hold: 'cup' }, { t: a + 0.4, p: [GO - 2.0, SY, -0.85], ry: 0.15, a: 'sit', e2: 'cry', hold: 'cup' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GO + 1.2, 2.7, 4.2], l: [GO - 1.4, 1.0, -0.9], f: 46 }, { t: a, p: [GO + 1.0, 2.6, 3.7], l: [GO - 1.4, 1.0, -0.9], f: 46 }]); big(c, '📅 3 ANOS', 'red', 0.1, c.dur, 190, 72); return; }
  c.frame('olga', { yaw: 0.2, d: 2.5, h: 1.45, f: 44, t0: a, to: { d: 2.1 } }); big(c, 'NINGUÉM OLHOU', 'white', a, c.dur); c.sfx('aww', a + 0.2, 0.3); };

SHOTS.s09 = (c) => { const t = c.t, a = c.at('a senhora'); hideAll(c, ['lucas', 'vo', 'olga']); set(c, {});
  c.track('olga', [{ t: 0, p: [GO - 0.9, 0, 0.6], ry: PI / 2, a: 'idle', e2: 'cry' }, { t: a + 0.6, p: [GO - 0.9, 0, 0.6], ry: PI / 2, a: 'idle', e2: 'happy' }, { t: a + 1.4, p: [GO - 0.9, 0, 0.6], ry: PI / 2, a: 'clap', e2: 'happy' }]);
  c.track('vo', [{ t: 0, p: [GO + 0.45, 0, 0.6], ry: -PI / 2, a: 'idle', e2: 'happy' }, { t: 0.5, p: [GO + 0.45, 0, 0.6], ry: -PI / 2, a: 'point', e2: 'happy' }]);
  c.track('lucas', [{ t: 0, p: [GO - 0.2, 0, -0.5], ry: 0, a: 'idle', e2: 'happy' }, { t: a + 0.8, p: [GO - 0.2, 0, -0.5], ry: 0, a: 'cheer', e2: 'happy' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GO - 3.3, 2.2, 2.8], l: [GO + 0.45, 1.6, 0.4], f: 46 }, { t: a, p: [GO - 3.1, 2.2, 2.6], l: [GO + 0.45, 1.6, 0.4], f: 46 }]); big(c, '🤝', 'white', 0.4, c.dur, 190, 80); return; }
  c.frame('olga', { yaw: -0.9, d: 2.8, f: 44, t0: a, to: { d: 2.4 } }); big(c, '🎄 VEM CEAR COM A GENTE', 'green', a, c.dur, 190, 52); c.sfx('aww', a + 0.3, 0.5); c.sfx('twinkle', a + 1.2, 0.4); };

SHOTS.s10 = (c) => { const t = c.t, a = c.at('duas janelas'); hideAll(c, ['lucas', 'olga']);
  if (t < a - 0.05) { set(c, {}); c.track('lucas', [{ t: 0, p: [GL + 0.1, 0, -2.55], ry: PI, a: 'point', e2: 'happy', hold: 'light' }]); if (flashOn(t)) c.glow([GL + 0.1, 1.0, -3.2], 0xfff6d0, 14); c.sfx('click', 0.2, 0.3);
    c.cam([{ t: 0, p: [GL + 1.3, 2.0, 2.6], l: [GL + 0.2, 1.75, -6], f: 46 }, { t: a, p: [GL + 1.2, 2.0, 2.1], l: [GL + 0.2, 1.75, -6], f: 46 }]); big(c, '🕗 8 DA NOITE', 'blue', 0.1, c.dur); return; }
  set(c, { tree: 'party', flash: true }); c.track('olga', [{ t: 0, p: [GO + 1.4, 0, -2.4], ry: PI, a: 'wave', e2: 'happy' }]);
  const m = a + (c.dur - a) * 0.5; if (t < m) c.frame('olga', { yaw: 0.1, d: 3.1, f: 44 }); else c.cam([{ t: m, p: [GO + 3.4, 2.0, 1.4], l: [GO + 1.6, 1.9, -6], f: 44 }, { t: c.dur, p: [GO + 3.2, 2.0, 0.9], l: [GO + 1.6, 1.9, -6], f: 44 }]);
  big(c, '💡 DUAS JANELAS 🎄', 'gold', a, c.dur, 190, 64); c.sfx('twinkle', a, 0.5); c.sfx('tada', a + 1.0, 0.3); };
