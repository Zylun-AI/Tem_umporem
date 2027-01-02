// SHORT: "A vizinha de baixo batia no teto toda vez que ele tocava piano…" — Roblox, 1080x1920.
// Prédio em corte (casa de boneca) montado dentro do env `house` {night}, em x=GX=40, frente aberta em +z:
//   térreo (Dona Lourdes): piso y=0, teto y=3,05; poltrona (GX−1,8; −1,6), retrato do marido na parede do fundo, vassoura `broom`.
//   andar de cima (Lucas): piso y=F1=3,3; piano encostado no fundo (GX+0,9; z=−3,45, teclado pra +z), banco em z=−2,0 (Lucas olha −z),
//   porta na parede x=GX−3,5 (z=−0,6) com corredor atrás (x GX−6..GX−3,5), cadeira da Dona Lourdes em (GX+2,3; −2,2).
// Flashback: um 2º piano no térreo (`P0`), mesmo lugar, só visível com o: {old:true}.
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  lucas: { shirt: 0x2f6fb5, pants: 0x2b2d42, skin: 'tan', hair: 'spiky', hairColor: 0x2a1a0a, sleeves: 'long' },
  lourdes: { female: true, shirt: 0xb56a9a, pants: 0x5a4a6a, skin: 'light', hair: 'bun', hairColor: 0xe6e6e6, glasses: true, sleeves: 'long', scale: 0.92 },
  marido: { shirt: 0xe9dcc0, pants: 0x4a3a2a, skin: 'light', hair: 'short', hairColor: 0xd8d8d8, glasses: true, sleeves: 'long', vest: 0x6b4423 },
};
const GX = 40, F1 = 3.3, PZ = -3.45, PX = GX + 0.9;
const BZ = -1.6, LUC = [PX, F1 + 0.36, BZ], LOU_B = [PX, 0, -1.2], ARM = [GX - 1.8, 0.36, -1.6], CH2 = [GX + 3.0, F1 + 0.36, -1.75];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y0 = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const y = y0 === 300 ? 215 : y0; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:80px;top:90px;font-size:54px;font-weight:900;color:#5a3a1a;background:#f3ead8;padding:6px 22px;border-radius:10px">${label}</div>` : ''));
const notes = (c, p, t0, dir = -1, n = 6) => { const t = c.t; if (t < t0) return; const s = c.proj(p); let h = '';
  for (let i = 0; i < n; i++) { const k = ((t - t0) * 0.5 + i / n) % 1; h += `<div class="abs" style="left:${s.x - 30 + Math.sin(k * 7 + i) * 50 + (i % 3 - 1) * 70}px;top:${s.y + dir * k * 260}px;font-size:${54 + (i % 2) * 16}px;color:${['#ffd23f', '#ffffff', '#7dff6b'][i % 3]};text-shadow:0 4px 0 #000;opacity:${Math.sin(k * PI)}">${i % 2 ? '♫' : '♪'}</div>`; }
  c.ui(h); };
const knockTxt = (c, p, times) => { const t = c.t; let h = ''; const s = c.proj(p);
  times.forEach((tk, i) => { if (t < tk || t > tk + 0.9) return; const k = prog(t, tk, tk + 0.9); h += `<div class="abs" style="left:${s.x - 110 + i * 110}px;top:${s.y - 40 - k * 50}px;font-size:66px;font-weight:900;color:#fff;-webkit-text-stroke:4px #d62828;opacity:${1 - k * k};transform:rotate(${(i - 1) * 8}deg)">TOC</div>`; });
  c.ui(h); };
// tocar piano (sentado, braços pra frente, mãos mexendo)
const play = (t, on = true) => ({ lsx: 1.25 + (on ? 0.08 * Math.sin(t * 9) : 0), rsx: 1.25 + (on ? 0.08 * Math.sin(t * 9 + 2) : 0), lel: 0.55, rel: 0.55, lsz: -0.05, rsz: -0.05, hx: 0.1 });
// vassoura no teto: 3 batidas
const up = { lsx: 2.75, rsx: 0.35, lel: 0.15, rel: 0.5, lsz: 0.0, rsz: 0.15, hx: -0.35 };

// ---------- piano ----------
function keysTex(T) { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64; const x = cv.getContext('2d'); x.fillStyle = '#f7f3ea'; x.fillRect(0, 0, 512, 64);
  x.strokeStyle = '#777'; x.lineWidth = 2; for (let i = 0; i <= 26; i++) { x.beginPath(); x.moveTo(i * 512 / 26, 0); x.lineTo(i * 512 / 26, 64); x.stroke(); }
  x.fillStyle = '#111'; for (let i = 0; i < 26; i++) { if ([2, 6].includes(i % 7)) continue; x.fillRect((i + 1) * 512 / 26 - 6, 0, 12, 38); }
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; return t; }
function mkPiano(T, col = 0x3a2216) { const g = new T.Group(); const L = (c) => new T.MeshLambertMaterial({ color: c });
  const box = (w, h, d, c, x, y, z, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof c === 'number' ? L(c) : c); m.position.set(x, y, z); gg.add(m); return m; };
  box(1.55, 1.3, 0.55, col, 0, 0.65, 0.28); box(1.62, 0.06, 0.62, 0x2a170e, 0, 1.33, 0.3);
  box(1.55, 0.1, 0.34, col, 0, 0.71, 0.72); for (const sx of [-0.72, 0.72]) { box(0.1, 0.32, 0.34, col, sx, 0.93, 0.72); box(0.08, 0.66, 0.08, col, sx, 0.33, 0.85); }
  const k = new T.Mesh(new T.PlaneGeometry(1.38, 0.24), new T.MeshLambertMaterial({ map: keysTex(T) })); k.rotation.x = -PI / 2; k.position.set(0, 0.765, 0.74); g.add(k);
  const stand = box(0.7, 0.34, 0.02, 0xfaf6ea, 0, 1.05, 0.57); stand.rotation.x = -0.15;
  const cover = new T.Group(); cover.position.set(0, 0.78, 0.6); g.add(cover); box(1.36, 0.03, 0.3, col, 0, 0, 0.15, cover); // fallboard: rotation.x = −PI/2 aberto (em pé), 0 fechado
  for (const sx of [-0.35, 0.35]) { const c = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.06, 10), L(0xd8b060)); c.position.set(sx, 1.4, 0.3); g.add(c); }
  g.userData.cover = cover; return g; }
function mkBench(T, parent, x, y, z) { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); const L = new T.MeshLambertMaterial({ color: 0x3a2216 });
  const t = new T.Mesh(new T.BoxGeometry(0.95, 0.08, 0.42), L); t.position.y = 0.46; g.add(t); for (const sx of [-0.4, 0.4]) for (const sz of [-0.16, 0.16]) { const l = new T.Mesh(new T.BoxGeometry(0.06, 0.44, 0.06), L); l.position.set(sx, 0.22, sz); g.add(l); } return g; }
function mkChair(T, parent, x, y, z, ry, col = 0x8a5a32) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); const L = new T.MeshLambertMaterial({ color: col });
  const b = (w, h, d, xx, yy, zz) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), L); m.position.set(xx, yy, zz); g.add(m); };
  b(0.6, 0.08, 0.6, 0, 0.46, 0); b(0.6, 0.75, 0.08, 0, 0.85, -0.28); for (const a of [-0.25, 0.25]) for (const c of [-0.25, 0.25]) b(0.06, 0.44, 0.06, a, 0.22, c); return g; }

let B = null;
function build(c) {
  if (B) return B; const T = c.THREE; const root = c.ENV.house.g; const g = new T.Group(); root.add(g);
  const mat = (col, basic) => basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, basic)); m.position.set(x, y, z); gg.add(m); return m; };
  const canvasMesh = (w, h, draw, pw = 512) => { const cv = document.createElement('canvas'); cv.width = pw; cv.height = Math.round(pw * h / w); draw(cv.getContext('2d'), cv.width, cv.height); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx })); };
  const X0 = GX - 3.5, X1 = GX + 4.0, ZB = -3.5, ZF = 2.4, W = X1 - X0, D = ZF - ZB, ZC = (ZB + ZF) / 2;
  // estrutura do prédio (fachada em corte)
  box(W + 0.6, 0.3, D, 0x8a8a92, GX, -0.15, ZC); box(W + 0.6, 0.3, D, 0xd8d0c0, GX, 3.18, ZC); box(W + 0.6, 0.35, D, 0x8a8a92, GX, F1 + 3.2, ZC);
  box(0.3, 3.3, D, 0xbfb4a0, X0 - 0.15, 1.65, ZC); box(0.3, 6.9, D, 0xbfb4a0, X1 + 0.15, 3.3, ZC);
  box(W + 0.6, 0.12, 0.12, 0xffffff, GX, 3.05, ZF - 0.05); box(W + 0.6, 0.12, 0.12, 0xffffff, GX, 6.45, ZF - 0.05);
  // ---- térreo (Dona Lourdes)
  box(W, 0.04, D, 0x8a5a3a, GX, 0.02, ZC); box(W, 3.05, 0.12, 0xe6cfa0, GX, 1.52, ZB); box(0.12, 3.05, D, 0xdcc290, X0 + 0.06, 1.52, ZC); box(0.12, 3.05, D, 0xdcc290, X1 - 0.06, 1.52, ZC);
  box(W, 0.9, 0.06, 0x9a6a4a, GX, 0.45, ZB + 0.08); box(W, 0.02, D, 0xf3ecdc, GX, 3.02, ZC);
  box(3.4, 0.02, 2.4, 0x7a3a4a, GX - 0.6, 0.05, -1.5);
  // poltrona
  const ac = new T.Group(); ac.position.set(ARM[0], 0, ARM[2]); ac.rotation.y = 0.35; g.add(ac);
  box(0.95, 0.42, 0.85, 0x8a3a5a, 0, 0.3, 0, ac); box(0.95, 0.85, 0.22, 0x7a2f4f, 0, 0.75, -0.38, ac); for (const sx of [-0.48, 0.48]) box(0.18, 0.62, 0.85, 0x7a2f4f, sx, 0.4, 0, ac);
  // mesinha + abajur + xícara
  box(0.5, 0.05, 0.5, 0x6b4423, GX - 3.0, 0.62, -1.2); box(0.06, 0.6, 0.06, 0x6b4423, GX - 3.0, 0.31, -1.2);
  const lp = new T.Mesh(new T.CylinderGeometry(0.14, 0.24, 0.3, 16), mat(0xfff0b8, true)); lp.position.set(GX - 3.0, 1.05, -1.3); g.add(lp); box(0.03, 0.3, 0.03, 0x333333, GX - 3.0, 0.78, -1.3);
  // retrato do marido ao piano
  const pic = canvasMesh(1.0, 0.8, (x, w, h) => { x.fillStyle = '#c9a25a'; x.fillRect(0, 0, w, h); x.fillStyle = '#f3e6c8'; x.fillRect(22, 22, w - 44, h - 44);
    x.fillStyle = '#3a2216'; x.fillRect(70, 190, 200, 160); x.fillStyle = '#fff'; x.fillRect(70, 250, 200, 14);
    x.fillStyle = '#f2c94c'; x.fillRect(300, 120, 70, 70); x.fillStyle = '#6b4423'; x.fillRect(285, 195, 100, 120); x.fillStyle = '#d8d8d8'; x.fillRect(300, 110, 70, 18);
    x.fillStyle = '#f2c94c'; x.fillRect(400, 135, 60, 60); x.fillStyle = '#b56a9a'; x.fillRect(388, 200, 84, 120); x.fillStyle = '#e6e6e6'; x.beginPath(); x.arc(430, 128, 20, 0, 7); x.fill();
    x.fillStyle = '#d62828'; x.font = '900 60px Inter, sans-serif'; x.fillText('♥', 228, 110); });
  pic.position.set(GX - 1.6, 2.0, ZB + 0.08); g.add(pic);
  // vassoura (cabo pra cima)
  const broom = new T.Group(); g.add(broom);
  const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 1.0, 8), mat(0xc8a060)); st.position.y = 0.5; broom.add(st);
  const br = new T.Mesh(new T.BoxGeometry(0.34, 0.3, 0.1), mat(0xd9b84a)); br.position.y = -0.1; broom.add(br); box(0.36, 0.06, 0.12, 0xd62828, 0, 0.07, 0, broom);
  // piano antigo do térreo (flashback)
  const P0 = mkPiano(T); P0.scale.setScalar(1.35); P0.position.set(PX, 0, PZ); g.add(P0); P0.userData.cover.rotation.x = -PI / 2; const Bn0 = mkBench(T, g, PX, 0, BZ);
  const L0 = new T.PointLight(0xffd9a0, 7, 9, 1.3); L0.position.set(GX - 1.0, 2.6, 0.5); g.add(L0);
  // ---- andar de cima (Lucas)
  box(W, 0.04, D, 0xb08a5a, GX, F1 + 0.02, ZC); box(W, 3.1, 0.12, 0xcfe0ee, GX, F1 + 1.55, ZB); box(0.12, 3.1, D, 0xbcd2e4, X1 - 0.06, F1 + 1.55, ZC);
  box(W, 0.02, D, 0xf7f3ec, GX, F1 + 3.0, ZC);
  // parede esquerda com porta (z −1,1..−0,1)
  const DZ0 = -1.7, DZ1 = 0.0, DH = 2.65;
  box(0.12, 3.1, DZ0 - ZB, 0xbcd2e4, X0 + 0.06, F1 + 1.55, (ZB + DZ0) / 2); box(0.12, 3.1, ZF - DZ1, 0xbcd2e4, X0 + 0.06, F1 + 1.55, (DZ1 + ZF) / 2); box(0.12, 3.1 - DH, DZ1 - DZ0, 0xbcd2e4, X0 + 0.06, F1 + DH + (3.1 - DH) / 2, (DZ0 + DZ1) / 2);
  for (const z of [DZ0, DZ1]) box(0.16, DH, 0.08, 0xffffff, X0 + 0.08, F1 + DH / 2, z); box(0.16, 0.08, DZ1 - DZ0 + 0.1, 0xffffff, X0 + 0.08, F1 + DH, (DZ0 + DZ1) / 2);
  const door = new T.Group(); door.position.set(X0 + 0.08, F1, DZ0 + 0.04); g.add(door); box(0.06, DH - 0.04, DZ1 - DZ0 - 0.08, 0x7a4a26, 0, (DH - 0.04) / 2, (DZ1 - DZ0 - 0.08) / 2, door);
  const kn = new T.Mesh(new T.SphereGeometry(0.045, 10, 8), mat(0xf2c94c)); kn.position.set(0.06, 1.1, DZ1 - DZ0 - 0.25); door.add(kn);
  // corredor atrás da porta
  box(2.6, 0.04, 3.2, 0x9a8a78, X0 - 1.3, F1 + 0.02, -0.6); box(0.12, 3.1, 3.2, 0xe9d8b8, X0 - 2.6, F1 + 1.55, -0.6); box(2.6, 3.1, 0.12, 0xe9d8b8, X0 - 1.3, F1 + 1.55, -2.2); box(2.6, 3.1, 0.12, 0xe9d8b8, X0 - 1.3, F1 + 1.55, 1.0); box(2.6, 0.1, 3.2, 0xf3ecdc, X0 - 1.3, F1 + 3.05, -0.6);
  const LH = new T.PointLight(0xfff0d0, 5, 6, 1.3); LH.position.set(X0 - 1.3, F1 + 2.6, -0.6); g.add(LH);
  // piano do Lucas + banco + cadeira da Dona Lourdes
  const P1 = mkPiano(T); P1.scale.setScalar(1.35); P1.position.set(PX, F1, PZ); g.add(P1); mkBench(T, g, PX, F1, BZ);
  const chair = mkChair(T, g, CH2[0], F1, CH2[2], -PI / 2 + 0.3, 0x8a3a5a);
  // janela com a cidade
  const win = canvasMesh(1.6, 1.3, (x, w, h) => { x.fillStyle = '#0e1838'; x.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { const bx = i * 75 - 10, bh = 120 + (i * 53) % 180; x.fillStyle = '#1d2a52'; x.fillRect(bx, h - bh, 66, bh); x.fillStyle = '#ffd27a'; for (let a = 0; a < 3; a++) for (let b = 0; b < 6; b++) if ((a * 7 + b * 3 + i) % 4 === 0) x.fillRect(bx + 8 + a * 20, h - bh + 14 + b * 28, 10, 14); }
    x.fillStyle = '#fff8d8'; x.beginPath(); x.arc(410, 70, 34, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 16; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke(); }, 512);
  win.position.set(GX - 1.6, F1 + 1.75, ZB + 0.08); g.add(win);
  // estante com plantinha
  box(0.5, 1.8, 0.9, 0x6b4423, X1 - 0.35, F1 + 0.9, -1.0); for (let i = 0; i < 3; i++) box(0.36, 0.32, 0.7, [0xf2c94c, 0x2e86c1, 0xe76f51][i], X1 - 0.38, F1 + 0.3 + i * 0.56, -1.0);
  const pot = new T.Mesh(new T.CylinderGeometry(0.12, 0.09, 0.2, 12), mat(0xb5763a)); pot.position.set(X1 - 0.35, F1 + 1.9, -1.0); g.add(pot); const pl = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), mat(0x3f9b3a)); pl.position.set(X1 - 0.35, F1 + 2.12, -1.0); g.add(pl);
  const L1 = new T.PointLight(0xffe6c0, 8, 9, 1.3); L1.position.set(GX + 0.5, F1 + 2.6, 0.2); g.add(L1);
  // luz quente em cima do piano (luminária)
  const lamp = new T.Mesh(new T.CylinderGeometry(0.08, 0.16, 0.2, 14), mat(0xfff0b8, true)); lamp.position.set(PX - 0.75, F1 + 1.93, PZ + 0.4); g.add(lamp);
  // parede da frente (some nos planos em corte: o.cut)
  const front = new T.Group(); g.add(front);
  const fw = (y0, h, col) => { const m = new T.Mesh(new T.PlaneGeometry(W, h), mat(col)); m.position.set(GX, y0 + h / 2, ZF - 0.02); m.rotation.y = PI; front.add(m); }; // só aparece vista de dentro
  fw(0, 3.05, 0xe6cfa0); fw(F1, 3.1, 0xcfe0ee);
  const win2 = win.clone(); win2.position.set(GX + 1.2, F1 + 1.75, ZF - 0.05); win2.rotation.y = PI; front.add(win2);
  const win3 = win.clone(); win3.position.set(GX - 0.5, 1.75, ZF - 0.05); win3.rotation.y = PI; front.add(win3);
  B = { front, g, P0, Bn0, P1, broom, door, chair, L0, L1 }; return B;
}
// o: {old (piano no térreo), closed (tampa do piano de cima), door 0..1, chair, broom: [x,y,z] | false, bump 0..1}
const set = (c, o = {}) => { c.env('house', { night: true, tv: false }); const S = build(c);
  S.P0.visible = S.Bn0.visible = !!o.old; S.front.visible = !o.cut; S.P1.userData.cover.rotation.x = o.closed ? 0 : -PI / 2; S.door.rotation.y = -(o.door || 0) * 1.5; S.chair.visible = !!o.chair;
  S.broom.visible = !!o.broom; if (o.broom) { S.broom.position.set(o.broom[0], o.broom[1] + 0.13 * (o.bump || 0), o.broom[2]); S.broom.rotation.set(0.05, 0, 0); }
  return S; };
// batidas: bump 0..1 nos instantes dados
const bumps = (t, times) => { let b = 0; for (const tk of times) b = Math.max(b, 1 - Math.abs(t - tk) / 0.12); return Math.max(0, b); };
const knocks = (t0) => [t0, t0 + 0.38, t0 + 0.76];
const BROOM = [PX + 0.66, 1.98, -1.05];
const lucasPlay = (c, e = 'happy', on = true) => c.track('lucas', [{ t: 0, p: LUC, ry: PI, a: 'sit', e2: e, over: play(c.t, on) }]);
const lourdesUp = (c, e = 'angry', extra = {}) => c.track('lourdes', [{ t: 0, p: LOU_B, ry: 0, a: 'idle', e2: e, over: { ...up, ...extra } }]);
// corte do prédio (os dois andares): Lucas em cima, Dona Lourdes embaixo
const S2cut = (c) => { B.front.visible = false; };
const secCam = (c, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: [GX + 0.7, 2.8, 11.6], l: [GX + 0.7, 2.0, -1.2], f: 50 }, { t: t1, p: [GX + 0.7, 2.75, 10.9], l: [GX + 0.7, 2.0, -1.2], f: 50 }]);
// câmera do lado do piano (vê o rosto do Lucas)
const pianoCam = (c, t0 = 0, o = {}) => c.frame('lucas', { yaw: o.yaw ?? 1.05, d: o.d ?? 3.3, h: 1.55, up: 0.15, f: 46, t0, to: { d: (o.d ?? 3.3) - 0.3 } });

// =====================================================================
SHOTS.s01 = (c) => { const t = c.t, tS = c.at('de segunda mão'); set(c); hideAll(c, ['lucas']);
  if (t < tS - 0.1) { c.track('lucas', [{ t: 0, p: [GX - 1.2, F1, -0.9], ry: 0.5, a: 'idle', e2: 'happy' }, { t: 0.5, p: [GX - 1.2, F1, -0.9], ry: 0.7, a: 'point', e2: 'happy' }]);
    c.frame('lucas', { yaw: -0.75, d: 4.6, h: 1.5, f: 48, to: { d: 4.2 } }); big(c, '🎹 O LUCAS', 'gold', 0.1, c.dur, 300, 62); }
  else { lucasPlay(c, 'happy'); pianoCam(c, tS - 0.1); big(c, '🏷️ USADO', 'blue', tS, c.dur, 300, 64); notes(c, [PX, F1 + 2.0, -2.9], tS); c.sfx('twinkle', tS, 0.4); } };

SHOTS.s02 = (c) => { const t = c.t, tB = c.at('a vizinha de baixo'), tT = c.at('batia no teto'); const K = knocks(tT + 0.1);
  set(c, { broom: t > tB - 0.1 ? BROOM : false, bump: bumps(t, K) }); hideAll(c, ['lucas', 'lourdes']);
  c.track('lucas', [{ t: 0, p: LUC, ry: PI, a: 'sit', e2: 'happy', over: play(t) }, { t: K[0] + 0.1, p: LUC, ry: PI, a: 'sit', e2: 'surprised', over: { ...play(t, false), hx: 0.55 } }]);
  c.track('lourdes', [{ t: 0, p: LOU_B, ry: 0, a: 'idle', e2: 'deadpan' }, { t: tB, p: LOU_B, ry: 0, a: 'idle', e2: 'angry', over: up }]);
  if (t < tB - 0.1) { pianoCam(c, 0); notes(c, [PX, F1 + 2.0, -2.9], 0); big(c, '🌙 TODA NOITE', 'blue', 0.1, c.dur, 300, 60); }
  else { S2cut(c); secCam(c, tB - 0.1); notes(c, [PX, F1 + 2.0, -2.9], tB, -1, 4); knockTxt(c, [PX, 3.0, -1.0], K); K.forEach(k => c.sfx('knock', k, 0.7)); big(c, '🧹 A VIZINHA DE BAIXO', 'red', tB, c.dur, 240, 54); } };

SHOTS.s03 = (c) => { const t = c.t, tS = c.at('Sempre'); const K = knocks(0.15), K2 = knocks(tS + 0.15);
  set(c, { broom: BROOM, bump: bumps(t, t < tS - 0.1 ? K : K2) }); hideAll(c, ['lucas', 'lourdes']);
  if (t < tS - 0.1) { lourdesUp(c, 'angry'); c.frame('lourdes', { yaw: 0.35, d: 4.4, h: 1.7, up: 0.2, f: 50, to: { d: 4.0 } }); knockTxt(c, [PX, 3.0, -1.0], K); K.forEach(k => c.sfx('knock', k, 0.8)); }
  else { c.track('lucas', [{ t: 0, p: LUC, ry: PI, a: 'sit', e2: 'worried', over: { ...play(t, false), hx: 0.6 } }]); lourdesUp(c); pianoCam(c, tS - 0.1); K2.forEach(k => c.sfx('knock', k, 0.45)); big(c, '3️⃣ SEMPRE TRÊS', 'red', tS, c.dur, 300, 64); } };

SHOTS.s04 = (c) => { const t = c.t, tP = c.at('ele parou'), tU = c.at('Uma semana'); set(c, { closed: t > tP + 0.2 }); hideAll(c, ['lucas']);
  if (t < tU - 0.1) { c.track('lucas', [{ t: 0, p: LUC, ry: PI, a: 'sit', e2: 'sad', over: { ...play(t, false), hx: 0.5 } }, { t: tP, p: LUC, ry: PI, a: 'sit', e2: 'sad', over: { lsx: 0.9, rsx: 0.9, lel: 0.5, rel: 0.5, hx: 0.5 } }]);
    pianoCam(c, 0, { yaw: 1.3 }); big(c, '😳 QUE VERGONHA', 'gold', 0.1, tP + 0.3, 300, 60); if (t > tP + 0.2) c.sfx('thud', tP + 0.2, 0.5); }
  else { c.track('lucas', [{ t: 0, p: [GX - 0.6, F1, 0.3], ry: 0.4, a: 'lookdown', e2: 'sad' }]);
    c.frame('lucas', { yaw: -0.6, d: 4.4, h: 1.5, f: 48, t0: tU, to: { d: 4.0 } });
    const d = Math.min(7, 1 + Math.floor(prog(t, tU, c.dur - 0.3) * 7)); big(c, `📅 ${d} DIA${d > 1 ? 'S' : ''} SEM TOCAR`, 'red', tU, c.dur, 300, 56); } };

// cena da porta: Dona Lourdes no corredor (x=GX−4,7), Lucas dentro da sala, de lado da porta
const LOU_D = [GX - 4.7, F1, -0.85], LUC_D = [GX - 1.3, F1, 0.7];
const lucasToDoor = Math.atan2(LOU_D[0] - LUC_D[0], LOU_D[2] - LUC_D[2]);
const camLou = (c, t0, d = 0) => c.cam([{ t: t0, p: [GX - 1.5 + d, F1 + 2.15, -0.75], l: [LOU_D[0], F1 + 1.55, LOU_D[2]], f: 44 }, { t: c.dur, p: [GX - 1.8 + d, F1 + 2.1, -0.78], l: [LOU_D[0], F1 + 1.55, LOU_D[2]], f: 44 }]);
const camLuc = (c, t0) => c.cam([{ t: t0, p: [GX - 3.35, F1 + 2.2, -1.1], l: [LUC_D[0], F1 + 1.6, LUC_D[2]], f: 48 }, { t: c.dur, p: [GX - 3.3, F1 + 2.15, -1.0], l: [LUC_D[0], F1 + 1.6, LUC_D[2]], f: 46 }]);

SHOTS.s05 = (c) => { const t = c.t, tC = c.at('a campainha'), tE = c.at('Era ela'); const op = ease.io(prog(t, tE - 0.7, tE - 0.1));
  set(c, { closed: true, door: op }); hideAll(c, ['lucas', 'lourdes']); c.sfx('ding', tC + 0.3, 0.6);
  c.track('lourdes', [{ t: 0, p: LOU_D, ry: PI / 2, a: 'idle', e2: 'neutral' }]);
  if (t < tE - 0.1) { c.track('lucas', [{ t: 0, p: LUC_D, ry: 0.3, a: 'lookdown', e2: 'sad' }, { t: tC + 0.3, p: LUC_D, ry: 0.3, a: 'idle', e2: 'surprised' }, { t: tC + 0.7, p: LUC_D, ry: lucasToDoor, a: 'idle', e2: 'surprised' }]);
    c.frame([LUC_D[0], F1, LUC_D[2]], { yaw: -0.35, d: 4.2, h: 1.55, f: 48, to: { d: 3.8 } }); big(c, '🔔 DING-DONG', 'gold', tC + 0.3, c.dur, 300, 62); }
  else { c.track('lucas', [{ t: 0, p: LUC_D, ry: lucasToDoor, a: 'idle', e2: 'scared' }]); camLou(c, tE - 0.1); big(c, '😱 A VIZINHA DE BAIXO', 'red', tE, c.dur, 300, 54); c.sfx('dramatic', tE, 0.35); } };

SHOTS.s06 = (c) => { const t = c.t, tT = c.at('Três batidas'), tM = c.at('toca mais uma'); set(c, { closed: true, door: 1 }); hideAll(c, ['lucas', 'lourdes']);
  c.track('lourdes', [{ t: 0, p: LOU_D, ry: PI / 2 + 0.25, a: 'talk', e2: 'sad' }, { t: tT, p: LOU_D, ry: PI / 2 + 0.25, a: 'talk', e2: 'neutral' }, { t: tM, p: LOU_D, ry: PI / 2 + 0.25, a: 'idle', e2: 'happy', over: { rsx: 1.5, rel: 0.9 + 0.5 * Math.abs(Math.sin(t * 8)), rsz: 0.2 } }]);
  c.track('lucas', [{ t: 0, p: LUC_D, ry: lucasToDoor, a: 'idle', e2: 'surprised' }, { t: tM + 0.3, p: LUC_D, ry: lucasToDoor, a: 'idle', e2: 'happy' }]);
  if (t < tT - 0.1) { camLou(c, 0); big(c, '“POR QUE VOCÊ PAROU?”', 'white', 0.1, c.dur, 300, 50); }
  else if (t < tM - 0.1) { camLuc(c, tT - 0.1); big(c, '🧹 TOC TOC TOC =', 'gold', tT, c.dur, 300, 56); }
  else { camLou(c, tM - 0.1, 0.4); big(c, '🎹 “TOCA MAIS UMA!”', 'green', tM, c.dur, 300, 58); c.sfx('aww', tM + 0.2, 0.25); } };

SHOTS.s07 = (c) => { const t = c.t, tV = c.at('Eu vendi');
  if (t < tV - 0.1) { set(c, { old: true }); hideAll(c, ['marido', 'lourdes']);
    c.track('marido', [{ t: 0, p: [PX, 0.36, BZ], ry: PI, a: 'sit', e2: 'happy', over: play(t) }]);
    c.track('lourdes', [{ t: 0, p: [PX + 1.9, 0, -1.9], ry: -PI / 2 - 0.5, a: 'idle', e2: 'happy', over: { lsx: 0.9, lel: 0.3 } }]);
    c.frame('marido', { yaw: 1.05, d: 3.6, h: 1.55, up: 0.15, f: 48, to: { d: 3.3 } });
    notes(c, [PX, 2.0, -2.9], 0, -1, 5); sepia(c, 'ANOS ATRÁS'); }
  else { set(c, {}); hideAll(c, ['lourdes']);
    c.track('lourdes', [{ t: 0, p: [GX + 0.2, 0, -1.9], ry: 0.5, a: 'lookdown', e2: 'sad' }, { t: tV + 0.8, p: [GX + 0.2, 0, -1.9], ry: 0.5, a: 'lookdown', e2: 'cry' }]);
    c.frame('lourdes', { yaw: -0.35, d: 4.4, h: 1.9, f: 48, t0: tV, to: { d: 4.0 } });
    big(c, '💔 VENDIDO', 'red', tV, c.dur, 300, 64); c.sfx('pad', tV, 0.35); } };

SHOTS.s08 = (c) => { const t = c.t, tE = c.at('eu ouvia'); set(c); hideAll(c, ['lucas', 'lourdes']); lucasPlay(c, 'happy');
  c.track('lourdes', [{ t: 0, p: ARM, ry: 0.35, a: 'sit', e2: 'sad' }, { t: tE, p: ARM, ry: 0.35, a: 'sit', e2: 'happy', over: { hx: -0.25 } }]);
  if (t < tE - 0.1) { S2cut(c); secCam(c, 0, tE); notes(c, [PX, 2.9, -1.6], 0, 1, 5); big(c, '🎶 PELO TETO', 'blue', 0.1, c.dur, 240, 58); }
  else { c.frame('lourdes', { yaw: 0.1, d: 3.8, h: 1.45, f: 46, t0: tE, to: { d: 3.4 } }); notes(c, [ARM[0], 2.9, ARM[2]], tE - 0.3, 1, 5); big(c, '🥹 ELE TOCAVA ASSIM', 'gold', tE, c.dur, 300, 54); } };

SHOTS.s09 = (c) => { const t = c.t, tS = c.at('e senta'); set(c, { chair: true, door: 1 }); hideAll(c, ['lucas', 'lourdes']); lucasPlay(c, 'happy');
  if (t < tS - 0.1) { c.track('lourdes', [{ t: 0, p: [GX - 3.3, F1, -0.6], ry: PI / 2, a: 'walk', e2: 'happy', s: 0.55 }, { t: tS, p: [GX - 0.9, F1, -0.3], ry: PI / 2 - 0.2, a: 'walk', e2: 'happy' }]);
    c.frame('lourdes', { yaw: -0.5, d: 4.8, h: 1.5, f: 48 }); big(c, '🌙 TODA NOITE', 'blue', 0.1, c.dur, 300, 60); }
  else { c.track('lourdes', [{ t: 0, p: CH2, ry: -PI / 2 + 0.3, a: 'sit', e2: 'happy' }]);
    c.cam([{ t: tS - 0.1, p: [GX + 2.6, F1 + 2.3, 2.15], l: [GX + 1.9, F1 + 1.3, -1.9], f: 50 }, { t: c.dur, p: [GX + 2.5, F1 + 2.25, 1.8], l: [GX + 1.9, F1 + 1.3, -1.9], f: 50 }]); big(c, '🪑 LUGAR CATIVO', 'green', tS, c.dur, 300, 60); }
  notes(c, [PX, F1 + 2.0, -2.9], 0, -1, 5); };

SHOTS.s10 = (c) => { const t = c.t, tT = c.at('Toc, toc'); const K = knocks(tT + 0.05); set(c, { chair: true }); hideAll(c, ['lucas', 'lourdes']);
  const kn = bumps(t, K); const endP = t > tT - 0.6;
  c.track('lucas', [{ t: 0, p: LUC, ry: PI, a: 'sit', e2: 'happy', over: play(t, !endP) }, { t: tT - 0.6, p: LUC, ry: PI - 0.6, a: 'sit', e2: 'happy', over: { ...play(t, false), hy: 0.5 } }, { t: K[2] + 0.4, p: LUC, ry: PI - 0.3, a: 'sit', e2: 'happy', over: play(t) }]);
  c.track('lourdes', [{ t: 0, p: CH2, ry: -PI / 2 + 0.3, a: 'sit', e2: 'happy' }, { t: tT - 0.3, p: CH2, ry: -PI / 2 + 0.1, a: 'sit', e2: 'happy', over: { rsx: 1.45 + 0.3 * kn, rel: 0.4, rsz: -0.1, lean: 0.15 } }, { t: K[2] + 0.4, p: CH2, ry: -PI / 2 + 0.3, a: 'sit', e2: 'happy' }]);
  if (t < tT - 0.1) { c.cam([{ t: 0, p: [GX + 2.6, F1 + 2.3, 2.15], l: [GX + 1.9, F1 + 1.3, -1.9], f: 50 }, { t: tT, p: [GX + 2.5, F1 + 2.25, 1.8], l: [GX + 1.9, F1 + 1.3, -1.9], f: 50 }]); notes(c, [PX, F1 + 2.0, -2.9], 0, -1, 5); big(c, '🎵 FIM DA MÚSICA…', 'blue', 0.6, tT - 0.1, 300, 58); }
  else { c.cam([{ t: tT - 0.1, p: [GX + 1.0, F1 + 2.3, 1.7], l: [GX + 2.3, F1 + 1.35, -1.8], f: 48 }, { t: c.dur, p: [GX + 1.2, F1 + 2.25, 1.4], l: [GX + 2.3, F1 + 1.35, -1.8], f: 48 }]); knockTxt(c, [GX + 1.9, F1 + 2.1, -1.9], K); K.forEach(k => c.sfx('knock', k, 0.6)); big(c, '🎹 MAIS UMA!', 'green', K[2] + 0.3, c.dur, 300, 66); if (t > K[2] + 0.4) notes(c, [PX, F1 + 2.0, -2.9], K[2] + 0.4, -1, 5); c.sfx('aww', K[2] + 0.4, 0.25); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur); };
