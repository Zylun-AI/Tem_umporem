// SHORT: "Ele pagava 100 reais num copo de limonada… todo sábado" — Roblox, 1080x1920.
// Rua = `street` {day} + casa nº 41 (cópia da fachada do short de 30/12): parede em x=15,42 (z=DZ), muro baixo em x=14,2 com portão.
// Barraca de limonada na calçada em (SX, SZ) = (12,8; 5): Theo atrás (x≈13,55, olha −x), cliente na frente (x≈12,0, olha +x).
// Loja de música na mesma calçada (fachada em x=15,42, z 16,5..21,5, vitrine desenhada em canvas).
// Interior da loja = grupo montado dentro do env `house`, em x=40 (balcão em z=−1, parede de violões em z=−3,3, sem parede em +z).
// Violão: `guitar(c, nome, on)` preso no tronco do personagem; `strum(t)` = braços tocando (over).
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  theo: { shirt: 0xf4a261, pants: 0x2e6fb5, skin: 'brown', hair: 'curly', hairColor: 0x140b05, sleeves: 'short', scale: 0.82 },
  sen: { shirt: 0xe9dcc0, pants: 0x5a4632, skin: 'light', hair: 'short', hairColor: 0xdedede, beard: 0xdedede, glasses: true, sleeves: 'long', vest: 0x7a5230, hat: 'fedora', hatColor: 0x3a2a1a, faces: { happy: 'friendly-smile' } },
  senj: { shirt: 0xe8e0c8, pants: 0x5a4a3a, skin: 'light', hair: 'short', hairColor: 0x6b4423, sleeves: 'short', scale: 0.82 },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:80px;top:90px;font-size:54px;font-weight:900;color:#5a3a1a;background:#f3ead8;padding:6px 22px;border-radius:10px">${label}</div>` : ''));
const notes = (c, p, t0) => { const t = c.t; if (t < t0) return; const s = c.proj(p); let h = '';
  for (let i = 0; i < 6; i++) { const k = ((t - t0) * 0.55 + i / 6) % 1; h += `<div class="abs" style="left:${s.x - 30 + Math.sin(k * 7 + i) * 60 + (i % 3 - 1) * 60}px;top:${s.y - 80 - k * 260}px;font-size:${54 + (i % 2) * 16}px;color:${['#ffd23f', '#ffffff', '#7dff6b'][i % 3]};text-shadow:0 4px 0 #000;opacity:${Math.sin(k * PI)}">${i % 2 ? '♫' : '♪'}</div>`; }
  c.ui(h); };

// ---------- violão ----------
function mkGuitar(T, col = 0xc8863a) {
  const g = new T.Group(); const lam = (c) => new T.MeshLambertMaterial({ color: c });
  const cyl = (r, x) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, 0.09, 24), lam(col)); m.rotation.x = PI / 2; m.position.set(x, 0, 0); g.add(m); return m; };
  cyl(0.2, 0); cyl(0.155, 0.22);
  const hole = new T.Mesh(new T.CircleGeometry(0.06, 18), new T.MeshBasicMaterial({ color: 0x1a0f06 })); hole.position.set(0.15, 0, 0.047); g.add(hole);
  const br = new T.Mesh(new T.BoxGeometry(0.03, 0.14, 0.02), lam(0x3a2414)); br.position.set(-0.08, 0, 0.055); g.add(br);
  const neck = new T.Mesh(new T.BoxGeometry(0.52, 0.06, 0.035), lam(0x5a3a1e)); neck.position.set(0.6, 0, 0.02); g.add(neck);
  const head = new T.Mesh(new T.BoxGeometry(0.16, 0.085, 0.035), lam(0x3a2414)); head.position.set(0.93, 0, 0.02); g.add(head);
  for (let i = 0; i < 3; i++) { const s = new T.Mesh(new T.BoxGeometry(0.95, 0.004, 0.004), new T.MeshBasicMaterial({ color: 0xeeeeee })); s.position.set(0.42, -0.018 + i * 0.018, 0.05); g.add(s); }
  return g;
}
const GUIT = {};
function guitar(c, name, on, o = {}) {
  const ch = c.CH[name]; if (!GUIT[name]) { const g = mkGuitar(c.THREE, o.col); g.scale.setScalar(1.0); ch.torso.add(g); GUIT[name] = g; }
  const g = GUIT[name]; g.visible = !!on; g.position.set(-0.1, 0.22, 0.34); g.rotation.set(0, 0, 0.5); return g;
}
const strum = (t, ok = true) => ({ lsx: 1.15, lel: 0.55, lsz: 0.35, rsx: 0.55, rel: ok ? 1.25 + Math.sin(t * 14) * 0.18 : 1.1 });

// ---------- RUA: casa nº 41, barraca e loja ----------
const DZ = 7, DX = 15.42, WX = 14.2, SX = 12.8, SZ = 5.0;
const THEO = [13.85, 0.12, SZ], CLI = [11.75, 0.12, SZ];
let FAC = null;
function signTex(T, txt, price) { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 180; const x = cv.getContext('2d');
  x.fillStyle = '#fff6c2'; x.fillRect(0, 0, 512, 180); x.strokeStyle = '#f2b705'; x.lineWidth = 14; x.strokeRect(7, 7, 498, 166);
  x.fillStyle = '#e0a800'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(56 + i * 200, 30, 0, 0, 6.3); x.fill(); }
  x.fillStyle = '#2a9d2a'; x.font = '900 78px Inter, sans-serif'; x.textAlign = 'center'; x.fillText(txt, 256, price ? 92 : 115);
  if (price) { x.fillStyle = '#d62828'; x.font = '900 62px Inter, sans-serif'; x.fillText(price, 256, 158); }
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; return t; }
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  // casa nº 41
  box(0.12, 3.3, 5.0, 0xb9d3c4, DX + 0.02, 1.65, DZ);
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ); box(0.12, 2.45, 1.25, 0x8a4b2a, DX - 0.06, 1.24, DZ); box(0.06, 0.08, 0.08, 0xf2c94c, DX - 0.14, 1.2, DZ - 0.45);
  box(0.08, 0.9, 1.1, 0x9fc3e0, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75);
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);
  box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('41', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  // barraca de limonada
  const st = new T.Group(); g.add(st); st.position.set(SX, 0.12, SZ); st.scale.setScalar(1.4);
  box(0.7, 0.06, 1.5, 0xf4f1e8, 0, 0.72, 0, st); for (const [a, b] of [[-0.3, -0.68], [0.3, -0.68], [-0.3, 0.68], [0.3, 0.68]]) box(0.05, 0.7, 0.05, 0x8a5a2b, a, 0.36, b, st);
  const sign = new T.Mesh(new T.PlaneGeometry(1.45, 0.51), new T.MeshBasicMaterial({ map: signTex(T, 'LIMONADA', 'R$ 1') })); sign.position.set(-0.36, 0.44, 0); sign.rotation.y = -PI / 2; st.add(sign);
  const jug = new T.Mesh(new T.CylinderGeometry(0.11, 0.12, 0.3, 16), new T.MeshLambertMaterial({ color: 0xffe45c, transparent: true, opacity: 0.85 })); jug.position.set(0.05, 0.9, -0.45); st.add(jug);
  const lem = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), new T.MeshLambertMaterial({ color: 0xf5d90a })); for (const [a, b] of [[-0.15, -0.15], [-0.08, -0.05], [-0.18, 0.02]]) { const l = lem.clone(); l.position.set(a, 0.8, b); st.add(l); }
  for (let i = 0; i < 4; i++) { const cup = new T.Mesh(new T.CylinderGeometry(0.04, 0.03, 0.1, 10), new T.MeshLambertMaterial({ color: 0xffffff })); cup.position.set(-0.12 + (i % 2) * 0.09, 0.8, 0.12 + ((i / 2) | 0) * 0.09); st.add(cup); }
  const can = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.2, 16), new T.MeshLambertMaterial({ color: 0xb8c0c8 })); can.position.set(0.12, 0.85, 0.45); st.add(can);
  const cash = new T.Group(); st.add(cash); cash.position.set(0.12, 0.95, 0.45); const bills = [];
  for (let i = 0; i < 9; i++) { const b = new T.Mesh(new T.BoxGeometry(0.13, 0.07, 0.005), new T.MeshLambertMaterial({ color: i % 3 ? 0x7fbfa0 : 0x5aa0d0 })); b.position.set(((i * 37) % 7 - 3) * 0.018, i * 0.012, ((i * 53) % 5 - 2) * 0.02); b.rotation.set(((i * 17) % 5 - 2) * 0.2, (i * 0.7), 0.2); cash.add(b); bills.push(b); }
  // banquinhos (s10)
  const stools = new T.Group(); g.add(stools);
  for (const z of [6.35, 7.55]) { box(0.4, 0.05, 0.4, 0x8a5a2b, 13.25, 0.12 + 0.48, z, stools); for (const [a, b] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) box(0.04, 0.46, 0.04, 0x6b4423, 13.25 + a, 0.12 + 0.23, z + b, stools); }
  // loja de música
  const LZ = 19;
  box(0.12, 3.8, 5.0, 0x2a4d69, DX + 0.02, 1.9, LZ);
  const wcv = document.createElement('canvas'); wcv.width = 512; wcv.height = 320; const w = wcv.getContext('2d'); w.fillStyle = '#2b2118'; w.fillRect(0, 0, 512, 320); w.fillStyle = '#4a3a28'; w.fillRect(0, 250, 512, 70);
  const gcol = ['#c8863a', '#d62828', '#f2c94c', '#8a4b2a', '#2a9d8f'];
  for (let i = 0; i < 5; i++) { const gx = 60 + i * 98, gy = 190; w.save(); w.translate(gx, gy); w.rotate(-0.08 + (i % 2) * 0.16); w.fillStyle = gcol[i]; w.beginPath(); w.ellipse(0, 20, 30, 34, 0, 0, 6.3); w.fill(); w.beginPath(); w.ellipse(0, -22, 23, 26, 0, 0, 6.3); w.fill(); w.fillStyle = '#111'; w.beginPath(); w.arc(0, -6, 9, 0, 6.3); w.fill(); w.fillStyle = '#5a3a1e'; w.fillRect(-5, -135, 10, 100); w.fillStyle = '#2a1a0a'; w.fillRect(-8, -160, 16, 28); w.restore(); }
  w.fillStyle = 'rgba(255,255,255,.18)'; w.beginPath(); w.moveTo(300, 0); w.lineTo(380, 0); w.lineTo(230, 320); w.lineTo(150, 320); w.fill();
  const wt = new T.CanvasTexture(wcv); wt.colorSpace = T.SRGBColorSpace;
  const win = new T.Mesh(new T.PlaneGeometry(2.8, 1.75), new T.MeshBasicMaterial({ map: wt })); win.position.set(DX - 0.05, 1.55, LZ - 0.7); win.rotation.y = -PI / 2; g.add(win);
  box(0.1, 0.1, 2.9, 0xffffff, DX - 0.04, 0.64, LZ - 0.7); box(0.1, 0.1, 2.9, 0xffffff, DX - 0.04, 2.46, LZ - 0.7);
  box(0.12, 2.4, 1.1, 0xffffff, DX - 0.03, 1.2, LZ + 1.6); box(0.1, 2.25, 0.95, 0x6b4423, DX - 0.07, 1.14, LZ + 1.6);
  const scv = document.createElement('canvas'); scv.width = 512; scv.height = 110; const s = scv.getContext('2d'); s.fillStyle = '#f2c94c'; s.fillRect(0, 0, 512, 110); s.fillStyle = '#1b1b1b'; s.font = '900 64px Inter, sans-serif'; s.textAlign = 'center'; s.fillText('♪ LOJA DE MÚSICA ♪', 256, 78);
  const stx = new T.CanvasTexture(scv); stx.colorSpace = T.SRGBColorSpace; const lsign = new T.Mesh(new T.PlaneGeometry(4.0, 0.86), new T.MeshBasicMaterial({ map: stx })); lsign.position.set(DX - 0.08, 3.05, LZ); lsign.rotation.y = -PI / 2; g.add(lsign);
  FAC = { g, gate, st, sign, cash, bills, stools, jug }; return FAC;
}
const street = (c, o = {}) => { c.env('street', { tod: o.tod || 'day', cars: false }); const F = facade(c); F.gate.rotation.y = 0; F.stools.visible = !!o.stools;
  const cash = o.cash ?? 0.3; F.bills.forEach((b, i) => { b.visible = i < Math.round(cash * 9); });
  if (F.signTxt !== (o.price ?? 'R$ 1')) { F.signTxt = o.price ?? 'R$ 1'; F.sign.material.map = signTex(c.THREE, 'LIMONADA', F.signTxt || null); F.sign.material.needsUpdate = true; }
  return F; };
// figurantes passando na calçada (andam em z)
const walkers = (c, n, o = {}) => { const t = c.t; for (let i = 0; i < n; i++) { const dir = i % 2 ? 1 : -1; const x = 10.2 + (i % 3) * 0.7; const z = SZ + dir * (-9 + ((t * 1.3 + i * 4.3) % 18)); c.mini(i, { p: [x, 0.12, z], ry: dir > 0 ? 0 : PI, a: 'walk', e: o.e || 'neutral' }); } };

// ---------- LOJA (interior, x=40 no env house) ----------
const GX = 40, SEN_IN = [GX, 0, -1.85], THEO_IN = [GX + 1.35, 0, 0.1];
let ROOM = null;
function room(c) {
  if (ROOM) return ROOM; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  box(8, 0.04, 8, 0x9a7048, GX, 0.0, 0);
  box(8, 3.6, 0.2, 0xe8c99a, GX, 1.8, -3.3); box(0.2, 3.6, 8, 0xe8c99a, GX - 4, 1.8, 0); box(0.2, 3.6, 8, 0xe8c99a, GX + 4, 1.8, 0); box(8, 0.2, 8, 0xf5f0e6, GX, 3.6, 0);
  box(8, 0.9, 0.06, 0x7a5230, GX, 0.45, -3.18);
  // balcão
  box(3.0, 1.2, 0.7, 0x6b4423, GX, 0.6, -1.05); box(3.1, 0.06, 0.8, 0xdcc9a8, GX, 1.23, -1.05);
  const reg = box(0.35, 0.22, 0.3, 0x333333, GX - 1.0, 1.37, -1.1);
  // violões na parede
  const cols = [0xc8863a, 0xd62828, 0xf2c94c, 0x8a4b2a, 0x2a9d8f, 0x2b2d42];
  for (let i = 0; i < 6; i++) { const gg = mkGuitar(T, cols[i]); gg.scale.setScalar(1.1); gg.position.set(GX - 2.9 + i * 1.15, 1.75, -3.12); gg.rotation.z = PI / 2; g.add(gg); }
  // prateleira com caixas
  box(0.5, 2.2, 1.6, 0x7a5230, GX + 3.6, 1.1, -1.2); for (let i = 0; i < 4; i++) box(0.4, 0.3, 1.4, [0xf2c94c, 0x2e86c1, 0xe76f51, 0x27ae60][i], GX + 3.55, 0.35 + i * 0.52, -1.2);
  const scv = document.createElement('canvas'); scv.width = 512; scv.height = 110; const s = scv.getContext('2d'); s.fillStyle = '#2a4d69'; s.fillRect(0, 0, 512, 110); s.fillStyle = '#f2c94c'; s.font = '900 64px Inter, sans-serif'; s.textAlign = 'center'; s.fillText('♪ DESDE 1986 ♪', 256, 78);
  const stx = new T.CanvasTexture(scv); stx.colorSpace = T.SRGBColorSpace; const sg = new T.Mesh(new T.PlaneGeometry(2.6, 0.56), new T.MeshBasicMaterial({ map: stx })); sg.position.set(GX, 3.15, -3.18); g.add(sg);
  const L = new T.PointLight(0xffd9a0, 1.6, 9, 1.5); L.position.set(GX, 2.8, 1.0); c.ENV.house.g.add(L);
  // violão que passa de mão (s08)
  const hand = mkGuitar(T, 0xc8863a); hand.scale.setScalar(0.85); g.add(hand);
  ROOM = { g, hand }; return ROOM;
}
const shop = (c) => { c.env('house', {}); const R = room(c); R.hand.visible = false; return R; };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t, tR = c.at('por um real'); street(c, { cash: 0.15 }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: THEO, ry: -PI / 2, a: 'wave', e2: 'happy' }]);
  walkers(c, 3);
  if (t < tR - 0.15) { c.frame('theo', { yaw: 0.35, d: 5.0, h: 1.3, f: 46, to: { d: 4.6 } }); big(c, '👦 THEO, 9 ANOS', 'gold', 0.1, c.dur); }
  else { c.cam([{ t: tR - 0.15, p: [8.4, 2.3, 1.6], l: [13.0, 1.15, 5.0], f: 46 }, { t: c.dur, p: [8.8, 2.2, 2.0], l: [13.0, 1.15, 5.0], f: 46 }]); big(c, '🍋 R$ 1 O COPO', 'green', tR, c.dur); }
};

SHOTS.s02 = (c) => {
  const t = c.t, tV = c.at('um violão'); street(c, { cash: 0.15 }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: THEO, ry: -PI / 2 + 0.6, a: 'lookdown', e2: 'neutral' }, { t: tV, p: THEO, ry: -PI / 2 + 0.2, a: 'think', e2: 'happy' }]);
  c.frame('theo', { yaw: 0.2, d: 4.6, h: 1.3, f: 46, to: { d: 4.2 } });
  if (t > tV - 0.05) { const k = ease.oo(prog(t, tV - 0.05, tV + 0.3));
    c.ui(`<div class="abs" style="left:540px;top:330px;transform:translate(-50%,-50%) scale(${0.6 + 0.4 * k});opacity:${k};width:360px;height:300px;border-radius:50%;background:#fff;border:8px solid #222;display:flex;align-items:center;justify-content:center;font-size:170px">🎸</div>
      <div class="abs" style="left:620px;top:520px;width:50px;height:50px;border-radius:50%;background:#fff;border:6px solid #222;opacity:${k}"></div>`); }
  big(c, '💰 META: R$ 900', 'gold', 0.1, c.dur, 560, 50);
};

SHOTS.s03 = (c) => {
  const t = c.t, tC = c.at('comprava um copo'), tP = c.at('e pagava'); street(c, { cash: 0.2 }); hideAll(c, ['theo', 'sen']);
  c.track('theo', [{ t: 0, p: THEO, ry: -PI / 2, a: 'idle', e2: 'happy' }, { t: tP + 0.3, p: THEO, ry: -PI / 2, a: 'idle', e2: 'surprised', hold: 'money' }]);
  c.track('sen', [{ t: 0, p: [11.2, 0.12, 8.0], ry: PI - 0.3, a: 'walk', e2: 'neutral', s: 0.6 }, { t: Math.min(tC, 1.6), p: CLI, ry: PI / 2, a: 'idle', e2: 'happy' }, { t: tC + 0.3, p: CLI, ry: PI / 2, a: 'idle', e2: 'happy', hold: 'cup' }, { t: tP, p: CLI, ry: PI / 2, a: 'point', e2: 'happy', hold: 'money' }, { t: tP + 0.3, p: CLI, ry: PI / 2, a: 'idle', e2: 'happy', hold: 'cup' }]);
  if (t < tP - 0.1) { c.cam([{ t: 0, p: [8.2, 2.6, -0.8], l: [12.3, 1.3, 6.0], f: 46 }, { t: tP, p: [8.5, 2.5, -0.2], l: [12.6, 1.3, 5.4], f: 46 }]); big(c, '📅 TODO SÁBADO', 'blue', 0.1, c.dur); }
  else { c.frame('sen', { yaw: 0.55, d: 5.2, h: 1.55, f: 46, t0: tP, to: { d: 4.8 } }); big(c, '💵 R$ 100', 'green', tP, c.dur, 300, 76); c.sfx('ding', tP, 0.4); }
};

SHOTS.s04 = (c) => {
  const t = c.t, tT = c.at('sem esperar'); street(c, { cash: 0.3 }); hideAll(c, ['theo', 'sen']);
  c.track('theo', [{ t: 0, p: THEO, ry: -PI / 2 + 0.4, a: 'idle', e2: 'surprised', hold: 'money' }, { t: tT, p: THEO, ry: -PI / 2 + 0.5, a: 'shout', e2: 'surprised', hold: 'money' }]);
  c.track('sen', [{ t: 0, p: [11.9, 0.12, 4.6], ry: PI, a: 'walk', e2: 'happy', hold: 'cup', s: 0.55 }, { t: c.dur, p: [11.5, 0.12, 0.6], ry: PI, a: 'walk', e2: 'happy', hold: 'cup' }]);
  c.frame('theo', { yaw: 0.5, d: 5.0, h: 1.3, f: 46, to: { d: 5.4 } });
  c.bubble(c.CH.theo, 'Moço, o troco!', tT, c.dur, [0, 1.7, 0]);
  big(c, '🤷 SEM TROCO', 'red', tT, c.dur);
};

SHOTS.s05 = (c) => {
  const t = c.t, tF = c.at('finalmente'); street(c, { cash: prog(t, 0.3, tF) * 0.7 + 0.3 }); hideAll(c, ['theo']);
  c.track('theo', [{ t: 0, p: THEO, ry: -PI / 2 + 0.5, a: 'lookdown', e2: 'neutral' }, { t: tF, p: THEO, ry: -PI / 2, a: 'cheer', e2: 'happy' }]);
  if (t < tF - 0.1) { c.cam([{ t: 0, p: [11.2, 3.0, 8.4], l: [13.1, 1.1, 5.3], f: 46 }, { t: tF, p: [11.4, 2.8, 8.0], l: [13.1, 1.1, 5.3], f: 44 }]); big(c, '📅 3 MESES DEPOIS', 'gold', 0.1, c.dur); }
  else { c.frame('theo', { yaw: 0.2, d: 4.8, h: 1.3, f: 46, t0: tF, to: { d: 4.4 } }); big(c, '✅ R$ 900', 'green', tF, c.dur, 300, 76); c.sfx('tada', tF, 0.4); }
};

SHOTS.s06 = (c) => {
  const t = c.t, tB = c.at('atrás do balcão'), tS = c.at('estava o senhor');
  if (t < tB - 0.1) { street(c, { cash: 0 }); hideAll(c, ['theo']);
    c.track('theo', [{ t: 0, p: [13.6, 0.12, 6.6], ry: 0, a: 'run', e2: 'happy', s: 1.1 }, { t: tB, p: [13.6, 0.12, 6.6 + tB * 3.2], ry: 0, a: 'run', e2: 'happy' }]);
    c.cam([{ t: 0, p: [9.6, 2.0, 15.5], l: [13.4, 1.1, 8.5], f: 46 }, { t: tB, p: [10.0, 2.1, 23.5], l: [14.0, 1.4, 16.0], f: 46 }]);
    big(c, '🏃 LOJA DE MÚSICA', 'blue', 0.2, c.dur);
  } else { shop(c); hideAll(c, ['theo', 'sen']);
    c.track('sen', [{ t: 0, p: SEN_IN, ry: 0.3, a: 'lookdown', e2: 'neutral' }, { t: tS, p: SEN_IN, ry: 0, a: 'wave', e2: 'happy' }]);
    c.track('theo', [{ t: 0, p: THEO_IN, ry: PI + 0.5, a: 'idle', e2: 'surprised' }]);
    c.frame('sen', { yaw: -0.45, d: 5.4, h: 1.55, f: 46, t0: tB, to: { d: 5.0 } });
    big(c, '🎩 O SENHOR DO CHAPÉU', 'gold', tS, c.dur, 300, 52); c.sfx('dramatic', tS, 0.4);
  }
};

SHOTS.s07 = (c) => {
  const t = c.t, tN = c.at('Ninguém parou');
  if (t < tN - 0.15) { shop(c); hideAll(c, ['sen', 'theo']);
    c.track('sen', [{ t: 0, p: SEN_IN, ry: 0, a: 'talk', e2: 'sad' }]); c.track('theo', [{ t: 0, p: THEO_IN, ry: PI + 0.5, a: 'idle', e2: 'neutral' }]);
    c.frame('sen', { yaw: -0.3, d: 4.8, h: 1.55, f: 46, to: { d: 4.4 } });
    big(c, '“Na sua idade…”', 'white', 0.1, c.dur, 300, 52);
  } else { street(c, { cash: 0, price: '' }); hideAll(c, ['senj']);
    c.track('senj', [{ t: 0, p: THEO, ry: -PI / 2, a: 'idle', e2: 'sad' }]);
    walkers(c, 4);
    c.cam([{ t: tN - 0.15, p: [9.4, 2.1, 1.6], l: [13.4, 1.15, 5.0], f: 46 }, { t: c.dur, p: [9.8, 2.0, 2.0], l: [13.4, 1.15, 5.0], f: 46 }]);
    sepia(c, '1984'); big(c, '😞 NINGUÉM PAROU', 'red', tN, c.dur, 420);
  }
};

SHOTS.s08 = (c) => {
  const t = c.t, tD = c.at('Você não podia'); const R = shop(c); hideAll(c, ['sen', 'theo']);
  const k = ease.io(prog(t, tD - 0.2, tD + 0.7));
  c.track('sen', [{ t: 0, p: SEN_IN, ry: 0, a: 'talk', e2: 'sad' }, { t: tD - 0.2, p: SEN_IN, ry: 0, a: 'idle', e2: 'happy', over: { lsx: 1.3, rsx: 1.3, lel: 0.2, rel: 0.2 } }]);
  c.track('theo', [{ t: 0, p: THEO_IN, ry: PI + 0.6, a: 'idle', e2: 'surprised' }, { t: tD + 0.5, p: THEO_IN, ry: PI + 0.6, a: 'idle', e2: 'happy', over: { lsx: 1.2, rsx: 1.2, lel: 0.3, rel: 0.3 } }]);
  if (t > tD - 0.2) { R.hand.visible = true; R.hand.position.set(lerp(GX - 0.2, GX + 0.95, k), 1.5 - 0.05 * k, lerp(-1.45, -0.4, k)); R.hand.rotation.set(-0.2, 0, 0.35); }
  c.cam([{ t: 0, p: [GX - 2.6, 2.3, 4.2], l: [GX + 0.7, 1.35, -0.8], f: 50 }, { t: c.dur, p: [GX - 2.3, 2.2, 3.8], l: [GX + 0.7, 1.35, -0.8], f: 46 }]);
  big(c, '“Eu desisti.”', 'white', 0.1, tD, 300, 52); big(c, '🎸 VOCÊ NÃO PODIA DESISTIR', 'gold', tD, c.dur, 300, 46);
};

SHOTS.s09 = (c) => {
  const t = c.t, tN = c.at('e nunca'); shop(c); hideAll(c, ['sen']);
  c.track('sen', [{ t: 0, p: [GX + 0.4, 0, 0.5], ry: 0.2, a: 'idle', e2: t < tN ? 'happy' : 'smirk', over: strum(t, false) }]);
  guitar(c, 'sen', true);
  c.frame('sen', { yaw: 0.2, d: 4.8, h: 1.45, f: 46, to: { d: 4.4 } });
  big(c, '🎸 40 ANOS VENDENDO', 'blue', 0.1, tN, 300, 52); big(c, '❌ NUNCA TOCOU', 'red', tN, c.dur, 300, 60);
  if (t > tN + 0.3) c.sfx('error', tN + 0.4, 0.25);
};

SHOTS.s10 = (c) => {
  const t = c.t, tP = c.at('E ele paga'); street(c, { tod: 'dusk', stools: true, cash: 0.2 }); hideAll(c, ['theo', 'sen']);
  c.track('theo', [{ t: 0, p: [13.25, 0.12 + 0.36, 6.35], ry: -PI / 2, a: 'sit', e2: 'happy', over: strum(t) }]);
  c.track('sen', [{ t: 0, p: [13.25, 0.12 + 0.36, 7.55], ry: -PI / 2, a: 'sit', e2: 'happy', over: strum(t + 0.3) }]);
  guitar(c, 'theo', true); guitar(c, 'sen', true);
  if (t < tP - 0.1) { c.cam([{ t: 0, p: [8.6, 2.0, 4.4], l: [13.2, 1.2, 7.0], f: 46 }, { t: tP, p: [9.0, 1.95, 4.8], l: [13.2, 1.2, 7.0], f: 46 }]); big(c, '📅 TODO SÁBADO', 'blue', 0.1, c.dur); }
  else { c.cam([{ t: tP - 0.1, p: [8.8, 2.0, 2.6], l: [13.0, 1.15, 5.9], f: 46 }, { t: c.dur, p: [9.2, 1.95, 3.1], l: [13.0, 1.15, 6.1], f: 46 }]); big(c, '🍋 R$ 100 O COPO', 'green', tP, c.dur, 300, 62); c.sfx('aww', tP, 0.3); }
  notes(c, [13.0, 1.6, 7.0], 0.2);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
