// SHORT: "O neto deu um pote de terra de Natal pro avô" — Roblox, 1080x1920.
// Sala de jantar da ceia (cópia do cenário do short de 22/12) dentro do env `house` {night}, em x=GX(40): sala x GX±5,1, parede do fundo z=−3,3;
// porta na parede da direita (x=GX+5,1, z 0,6..1,9); mesa em (GX,0,0) (tampo y=0,95); cadeiras em SEAT; árvore (GX−3,9, −2,3); vaso da mangueira (GX+3,6, −2,4).
// Pote de vidro = S.jar ({jar:[x,y,z], lid 0..1, sprout 0..1}). Flashback = `farm` em sépia com mangueira grande e placa VENDIDO (build2).
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  vo: { shirt: 0x6a8a4a, pants: 0x4a3a2a, skin: 'tan', hair: 'short', hairColor: 0xe8e8e8, beard: 0xeeeeee, glasses: true, sleeves: 'long', faces: { happy: 'joyful-smile' } },
  caio: { shirt: 0xd62828, pants: 0x2b2d42, skin: 'tan', hair: 'spiky', hairColor: 0x1a1008, sleeves: 'long', scale: 0.86 },
  mae: { female: true, shirt: 0xe0a030, pants: 0x2b2d42, skin: 'tan', hair: 'long', hairColor: 0x3a2010, sleeves: 'short' },
  tio: { shirt: 0x3a86ff, pants: 0x3a3a48, skin: 'tan', hair: 'short', hairColor: 0x2a1408, beard: 0x2a1408, sleeves: 'short', faces: { happy: 'laughing-fun' } },
  voS: { shirt: 0x6a8a4a, pants: 0x4a3a2a, skin: 'tan', hair: 'short', hairColor: 0x9a9a9a, sleeves: 'long', hat: 'fedora', hatColor: 0xd8b060 },
};
const GX = 40, SY = 0.36, KY = 0.39;
const SEAT = { L: [GX - 2.25, 0, 0, PI / 2], B1: [GX - 1.1, 0, -1.0, 0], B2: [GX, 0, -1.0, 0], B3: [GX + 1.1, 0, -1.0, 0], R: [GX + 2.25, 0, 0, -PI / 2] };
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 190, fs = 64) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:0;right:0;top:150px;text-align:center;font-size:62px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const sit = (c, n, s, o = {}) => { const S = SEAT[s]; c.track(n, [{ t: 0, p: [S[0], o.y ?? SY, S[2]], ry: S[3] + (o.dr || 0), a: o.a || 'sit', e2: o.e2 || 'happy', ...(o.x || {}) }, ...(o.keys || []).map(k => ({ p: [S[0], o.y ?? SY, S[2]], ry: S[3] + (k.dr ?? o.dr ?? 0), a: k.a || o.a || 'sit', e2: k.e2 || o.e2 || 'happy', ...k }))]); };

let ST = null;
function build(c) { if (ST) return ST; const T = c.THREE, g = new T.Group(); c.ENV.house.g.add(g);
  const mat = (col, b) => (col && col.isMaterial) ? col : b ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, b, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, b)); m.position.set(x, y, z); gg.add(m); return m; };
  const cyl = (a, b, h, col, x, y, z, gg = g, n = 18) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, n), mat(col)); m.position.set(x, y, z); gg.add(m); return m; };
  const canv = (w, h, f) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  // piso
  { const tx = canv(256, 256, x => { x.fillStyle = '#a8703e'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#7e4f28'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); const xx = (i * 97) % 256; x.beginPath(); x.moveTo(xx, i * 32); x.lineTo(xx, i * 32 + 32); x.stroke(); } }); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(4, 5);
    const f = new T.Mesh(new T.PlaneGeometry(10.4, 13), new T.MeshLambertMaterial({ map: tx })); f.rotation.x = -PI / 2; f.position.set(GX, 0.01, 3.2); g.add(f); }
  const W = 0xf0dcc0; box(10.4, 3.6, 0.2, W, GX, 1.8, -3.3); box(0.2, 3.6, 13, W, GX - 5.1, 1.8, 3.2); box(10.4, 0.1, 13, 0xfff6e8, GX, 3.65, 3.2); box(10.2, 0.16, 0.06, 0xffffff, GX, 0.08, -3.17);
  // parede da direita com vão de porta (z 0,6..1,9, altura 2,6)
  box(0.2, 3.6, 3.9, W, GX + 5.1, 1.8, -1.35); box(0.2, 3.6, 7.8, W, GX + 5.1, 1.8, 5.8); box(0.2, 1.0, 1.3, W, GX + 5.1, 3.1, 1.25);
  for (const z of [0.56, 1.94]) box(0.26, 2.66, 0.08, 0xffffff, GX + 5.1, 1.33, z); box(0.26, 0.08, 1.46, 0xffffff, GX + 5.1, 2.64, 1.25);
  const door = new T.Group(); door.position.set(GX + 5.1, 0, 0.6); g.add(door); box(0.08, 2.58, 1.3, 0x7a4a26, 0, 1.29, 0.65, 0, door); { const k = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat(0xf2c94c)); k.position.set(-0.08, 1.2, 1.15); door.add(k); }
  { const wr = new T.Mesh(new T.TorusGeometry(0.28, 0.08, 8, 20), mat(0x1f7a3a)); wr.position.set(-0.07, 1.85, 0.65); wr.rotation.y = PI / 2; door.add(wr); const bw = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), mat(0xd62828)); bw.position.set(-0.12, 1.6, 0.65); door.add(bw); }
  // lá fora: calçada + fundo da rua à noite
  { const s = new T.Mesh(new T.PlaneGeometry(9, 16), mat(0x4a4e58)); s.rotation.x = -PI / 2; s.position.set(GX + 9.6, 0.005, 1.5); g.add(s);
    const tx = canv(1024, 512, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#08102a'); q.addColorStop(1, '#1c2a55'); x.fillStyle = q; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) x.fillRect((i * 151) % w, (i * 83) % 230, 3, 3);
      for (let i = 0; i < 7; i++) { const bw = 130, bh = 150 + (i * 37) % 90, bx = i * 150 - 20; x.fillStyle = ['#2a2f48', '#33304a', '#262c44'][i % 3]; x.fillRect(bx, h - bh, bw, bh); x.fillStyle = '#ffcf6a'; for (let a = 0; a < 2; a++) if ((i + a) % 3) x.fillRect(bx + 22 + a * 55, h - bh + 40, 32, 36); x.fillStyle = ['#ff3b30', '#ffd23f', '#3ddc6a', '#4ab8ff'][i % 4]; for (let k = 0; k < 9; k++) x.fillRect(bx + k * 15, h - bh - 4, 6, 6); } });
    const b = new T.Mesh(new T.PlaneGeometry(26, 12), new T.MeshBasicMaterial({ map: tx })); b.position.set(GX + 14, 5.0, 1.5); b.rotation.y = -PI / 2; g.add(b);
    cyl(0.06, 0.08, 3.6, 0x333333, GX + 8.5, 1.8, -1.8); const lp = new T.Mesh(new T.SphereGeometry(0.22, 12, 10), mat(0xffe9a8, 1)); lp.position.set(GX + 8.5, 3.7, -1.8); g.add(lp);
    const L = new T.PointLight(0xffd9a0, 10, 12, 1.2); L.position.set(GX + 8.0, 3.3, -0.5); g.add(L); const L3 = new T.PointLight(0xffe0b0, 8, 6, 1.2); L3.position.set(GX + 6.0, 2.8, 2.6); g.add(L3); }
  // janela do fundo com noite e estrela
  { const tx = canv(512, 320, (x, w, h) => { x.fillStyle = '#0d1838'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 40; i++) x.fillRect((i * 137) % w, (i * 71) % h, 3, 3); x.fillStyle = '#ffe680'; x.font = '900 90px Inter'; x.textAlign = 'center'; x.fillText('★', 380, 110); });
    const m = new T.Mesh(new T.PlaneGeometry(2.4, 1.5), new T.MeshBasicMaterial({ map: tx })); m.position.set(GX + 1.6, 2.0, -3.19); g.add(m); box(2.6, 0.1, 0.12, 0xffffff, GX + 1.6, 2.78, -3.15); box(2.6, 0.1, 0.12, 0xffffff, GX + 1.6, 1.22, -3.15); box(0.08, 1.5, 0.12, 0xffffff, GX + 1.6, 2.0, -3.15); }
  // faixa FELIZ NATAL + varal de luzinhas
  { const tx = canv(1024, 160, (x, w, h) => { x.fillStyle = '#b3261e'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 104px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('★ FELIZ NATAL ★', w / 2, h / 2 + 6); });
    const m = new T.Mesh(new T.PlaneGeometry(3.2, 0.5), new T.MeshBasicMaterial({ map: tx })); m.position.set(GX - 1.6, 2.75, -3.18); g.add(m); }
  const bulbs = []; for (let i = 0; i < 26; i++) { const m = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), mat([0xff3b30, 0xffd23f, 0x3ddc6a, 0x4ab8ff][i % 4], 1)); m.position.set(GX - 4.9 + i * 0.39, 3.42 - 0.13 * Math.abs(Math.sin(i * PI / 6)), -3.12); g.add(m); bulbs.push(m); }
  // árvore de Natal + presentes
  const tr = new T.Group(); tr.position.set(GX - 3.9, 0, -2.3); g.add(tr); cyl(0.12, 0.14, 0.4, 0x6b4423, 0, 0.2, 0, tr); for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.ConeGeometry(0.95 - i * 0.2, 0.95, 14), mat([0x1f8a44, 0x27994e][i % 2])); m.position.y = 0.8 + i * 0.5; tr.add(m); }
  { const s = new T.Mesh(new T.OctahedronGeometry(0.16), mat(0xffd23f, 1)); s.position.y = 2.75; tr.add(s); }
  const orbs = []; for (let i = 0; i < 26; i++) { const k = i / 26, a = i * 2.4, r = 0.88 * (1 - k) + 0.1; const m = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat([0xff3b30, 0xffd23f, 0x4ab8ff, 0xff6ab0][i % 4], 1)); m.position.set(Math.cos(a) * r, 0.5 + k * 2.0, Math.sin(a) * r); tr.add(m); orbs.push(m); }
  [[0.6, 0.5, 0xe0263a], [-0.5, 0.6, 0x2aa0e0], [0.1, 0.8, 0xffd23f]].forEach(([x, z, cc], i) => { const s = 0.36 + i * 0.05; box(s, s * 0.8, s, cc, GX - 3.9 + x, s * 0.4, -2.3 + z); box(s * 1.02, s * 0.82, 0.07, 0xffffff, GX - 3.9 + x, s * 0.4, -2.3 + z); });
  // mesa da ceia
  box(3.4, 0.07, 1.3, 0x7a4a26, GX, 0.92, 0); box(3.5, 0.02, 1.4, 0xf6f0e6, GX, 0.965, 0); box(3.5, 0.03, 0.36, 0xb3261e, GX, 0.975, 0);
  for (const a of [-1.55, 1.55]) for (const b of [-0.55, 0.55]) box(0.08, 0.9, 0.08, 0x6b4423, GX + a, 0.45, b);
  // cadeiras
  for (const [k, S] of Object.entries(SEAT)) { const q = new T.Group(); q.position.set(S[0], 0, S[2]); q.rotation.y = S[3]; g.add(q); box(0.62, 0.07, 0.6, 0x6b4423, 0, 0.5, 0, 0, q); box(0.62, 0.75, 0.07, 0x6b4423, 0, 0.9, -0.29, 0, q); for (const sx of [-0.26, 0.26]) for (const sz of [-0.26, 0.26]) box(0.05, 0.5, 0.05, 0x5a3a1c, sx, 0.25, sz, 0, q); }
  // pratos, copos (em frente de cada cadeira)
  const plates = {}; for (const [k, S] of Object.entries(SEAT)) { const q = new T.Group(); const dx = Math.sin(S[3]) * 0.62, dz = Math.cos(S[3]) * 0.62; q.position.set(S[0] + dx, 0.99, S[2] + dz); g.add(q); cyl(0.2, 0.17, 0.025, 0xffffff, 0, 0, 0, q, 22); cyl(0.13, 0.13, 0.03, 0xf2f2f2, 0, 0.005, 0, q, 22);
    const gl = cyl(0.045, 0.035, 0.14, 0xcfe8ff, 0.22, 0.07, 0.12, q, 10); gl.material.transparent = true; gl.material.opacity = 0.7; box(0.02, 0.005, 0.2, 0xcccccc, -0.25, 0.005, 0, 0, q); plates[k] = q; }
  const food = {}; for (const k of Object.keys(SEAT)) { const q = new T.Group(); plates[k].add(q); const m = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), mat(0xd9a05a)); m.position.set(-0.05, 0.04, 0); m.scale.y = 0.6; q.add(m); const r = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), mat(0xfff8e8)); r.position.set(0.06, 0.035, 0.03); r.scale.y = 0.5; q.add(r); food[k] = q; }
  // chester, farofa, salada, velas
  { const ch = new T.Group(); ch.position.set(GX, 1.0, 0); g.add(ch); cyl(0.32, 0.26, 0.04, 0xe0e0e0, 0, 0, 0, ch, 22); const b = new T.Mesh(new T.SphereGeometry(0.2, 14, 10), mat(0xb8682a)); b.scale.set(1.3, 0.75, 1); b.position.y = 0.13; ch.add(b); for (const s of [-1, 1]) { const l = cyl(0.04, 0.06, 0.18, 0xa85a20, 0.27, 0.15, s * 0.09, ch, 8); l.rotation.z = -1.1; const t = new T.Mesh(new T.SphereGeometry(0.035, 8, 6), mat(0xffffff)); t.position.set(0.36, 0.2, s * 0.09); ch.add(t); }
    for (const [x, cc] of [[-0.75, 0xe8c070], [0.75, 0x5aa64a]]) { cyl(0.16, 0.11, 0.1, 0xffffff, GX + x, 1.03, 0.05); cyl(0.14, 0.14, 0.03, cc, GX + x, 1.08, 0.05); }
    for (const x of [-0.42, 0.42]) { cyl(0.025, 0.025, 0.22, 0xfff2dc, GX + x, 1.1, -0.18); const f = new T.Mesh(new T.SphereGeometry(0.03, 8, 6), mat(0xffb030, 1)); f.position.set(GX + x, 1.24, -0.18); f.scale.y = 1.6; g.add(f); } }
  const L1 = new T.PointLight(0xffe2b0, 16, 18, 1.0); L1.position.set(GX, 3.0, 1.2); g.add(L1); const L2 = new T.PointLight(0xffd090, 6, 10, 1.2); L2.position.set(GX - 3.6, 2.2, -1.0); g.add(L2);
  // lustre
  cyl(0.02, 0.02, 0.6, 0x333333, GX, 3.35, 0); cyl(0.12, 0.4, 0.3, 0xfff2c0, GX, 2.95, 0).material = mat(0xfff2c0, 1);
  // POTE DE VIDRO com terra (tampa e muda de mangueira)
  const jar = new T.Group(); g.add(jar); { const gl = cyl(0.12, 0.12, 0.27, 0xdff2ff, 0, 0.135, 0, jar, 22); gl.material = new T.MeshLambertMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.38, depthWrite: false });
    cyl(0.112, 0.112, 0.19, 0x5a3a1e, 0, 0.096, 0, jar, 22); cyl(0.113, 0.113, 0.012, 0x7a5232, 0, 0.19, 0, jar, 22);
    const rib = cyl(0.124, 0.124, 0.04, 0xd62828, 0, 0.24, 0, jar, 22); }
  const lid = new T.Group(); jar.add(lid); lid.position.y = 0.275; cyl(0.13, 0.13, 0.04, 0xc9a24a, 0, 0, 0, lid, 22); { const bw = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), mat(0xd62828)); bw.position.set(0, 0.04, 0); bw.scale.set(1.6, 0.6, 0.8); lid.add(bw); }
  const sprout = new T.Group(); jar.add(sprout); sprout.position.y = 0.19; cyl(0.008, 0.01, 0.16, 0x4a7a2a, 0, 0.08, 0, sprout, 6); for (const [a, h] of [[0.5, 0.12], [2.6, 0.15], [4.4, 0.1]]) { const l = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), mat(0x3fa34a)); l.scale.set(1.0, 0.25, 0.45); l.position.set(Math.cos(a) * 0.04, h, Math.sin(a) * 0.04); l.rotation.y = -a; sprout.add(l); }
  // papel de presente rasgado na mesa
  const wrap = new T.Group(); g.add(wrap); for (let i = 0; i < 3; i++) { const m = box(0.22, 0.01, 0.16, [0xd62828, 0x1f8a44, 0xd62828][i], 0, 0.002 + i * 0.006, 0, 0, wrap); m.rotation.y = i * 0.9; m.position.x = i * 0.08; }
  // VASO com a mangueirinha (final), ao lado da janela
  const vase = new T.Group(); vase.position.set(GX + 3.6, 0, -2.4); g.add(vase); cyl(0.36, 0.27, 0.6, 0xb5552a, 0, 0.3, 0, vase, 20); cyl(0.33, 0.33, 0.03, 0x5a3a1e, 0, 0.59, 0, vase, 20); cyl(0.04, 0.06, 1.0, 0x6b4423, 0, 1.05, 0, vase, 8);
  for (const [x, y, z, r] of [[0, 1.75, 0, 0.42], [0.28, 1.55, 0.1, 0.3], [-0.26, 1.6, -0.05, 0.32], [0.05, 1.5, -0.25, 0.28]]) { const m = new T.Mesh(new T.SphereGeometry(r, 14, 10), mat(0x2f8a3e)); m.position.set(x, y, z); vase.add(m); }
  ST = { g, door, bulbs, orbs, plates, food, jar, lid, sprout, wrap, vase }; return ST; }


const JT = [GX - 1.55, 0.99, 0.3];   // pote em cima da mesa, na frente do vô
const set = (c, o = {}) => { c.env('house', { night: true }); const S = build(c); S.door.rotation.y = -(o.door || 0) * 1.45;
  const blink = (m, i) => m.visible = Math.sin(c.t * 4 + i * 1.7) > -0.5; S.bulbs.forEach(blink); S.orbs.forEach(blink);
  for (const k of Object.keys(S.food)) S.food[k].visible = o.food !== false;
  const j = o.jar === undefined ? JT : o.jar; S.jar.visible = !!j; if (j) S.jar.position.set(...j); S.jar.rotation.y = o.jr || 0;
  S.lid.position.set(o.lid ? -0.16 * o.lid : 0, 0.275 + (o.lid || 0) * 0.12, 0); S.lid.rotation.z = (o.lid || 0) * 0.9; S.lid.visible = (o.lid || 0) < 0.99;
  const sp = o.sprout || 0; S.sprout.scale.setScalar(Math.max(0.001, sp)); S.sprout.visible = sp > 0.01;
  S.wrap.visible = o.wrap !== false; S.wrap.position.set(GX - 1.25, 0.985, 0.42); S.vase.visible = !!o.vase; return S; };
const fwd = (p, ry, d, y) => [p[0] + Math.sin(ry) * d, y, p[2] + Math.cos(ry) * d];
const family = (c, o = {}) => { sit(c, 'vo', 'L', { e2: o.vo || 'happy', a: o.voA, dr: o.voDr || 0, keys: o.voK }); sit(c, 'caio', 'B1', { y: KY, e2: o.caio || 'happy', dr: o.cDr ?? -0.85, a: o.ca || o.a });
  sit(c, 'mae', 'B2', { e2: o.mae || 'happy', dr: o.dr || 0, a: o.a, keys: o.keysAll }); sit(c, 'tio', 'B3', { e2: o.tio || 'happy', dr: o.dr || 0, a: o.ta || o.a, keys: o.keysAll }); };
const wide = (c, d = 0) => c.cam([{ t: 0, p: [GX, 2.6, 9.6 - d], l: [GX, 1.0, -0.4], f: 54 }, { t: c.dur, p: [GX, 2.5, 9.0 - d], l: [GX, 1.0, -0.4], f: 54 }]);
// close do pote na mesa
const jarCam = (c, t0, t1, z0 = 0.3, z1 = 0.1) => c.cam([{ t: t0, p: [GX - 0.35 + z0, 1.5, 1.45 + z0], l: [GX - 1.8, 1.2, 0.15], f: 40 }, { t: t1, p: [GX - 0.35 + z1, 1.48, 1.45 + z1], l: [GX - 1.8, 1.2, 0.15], f: 40 }]);

// ---------- sítio (farm) ----------
let ST2 = null;
function build2(c) { if (ST2) return ST2; const T = c.THREE, g = new T.Group(); c.ENV.farm.g.add(g); const mat = (col) => new T.MeshLambertMaterial({ color: col });
  const tr = new T.Group(); tr.position.set(7, 0, 3); g.add(tr); { const m = new T.Mesh(new T.CylinderGeometry(0.35, 0.55, 3.2, 12), mat(0x6b4a2f)); m.position.y = 1.6; tr.add(m); for (const [x, y, z, r] of [[0, 4.6, 0, 2.6], [1.8, 3.9, 0.6, 1.8], [-1.9, 4.0, -0.3, 1.9], [0.4, 4.0, 1.9, 1.7], [-0.3, 4.2, -1.9, 1.8]]) { const s = new T.Mesh(new T.SphereGeometry(r, 16, 12), mat(0x2a7a34)); s.position.set(x, y, z); tr.add(s); }
    for (let i = 0; i < 14; i++) { const a = i * 2.3, r = 2.2 + (i % 3) * 0.3; const mg = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), mat(i % 2 ? 0xf0a030 : 0xe0c040)); mg.scale.y = 1.3; mg.position.set(Math.cos(a) * r, 3.0 + (i % 4) * 0.35, Math.sin(a) * r); tr.add(mg); } }
  // terra cavada + buraquinho
  { const m = new T.Mesh(new T.CircleGeometry(0.5, 16), mat(0x5a3a1e)); m.rotation.x = -PI / 2; m.position.set(7, 0.03, 4.4); g.add(m); }
  // placa VENDIDO na cerca
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#d62828'; x.fillRect(12, 12, 488, 232); x.fillStyle = '#fff'; x.font = '900 120px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VENDIDO', 256, 134);
  const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; const pl = new T.Mesh(new T.PlaneGeometry(1.6, 0.8), new T.MeshBasicMaterial({ map: tx })); pl.position.set(-3, 1.8, 14.1); g.add(pl); const pb = new T.Mesh(new T.PlaneGeometry(1.6, 0.8), new T.MeshBasicMaterial({ map: tx })); pb.position.set(-3, 1.8, 13.9); pb.rotation.y = PI; g.add(pb);
  { const p = new T.Mesh(new T.BoxGeometry(0.1, 1.6, 0.1), mat(0x6b4a2f)); p.position.set(-3, 0.8, 14.0); g.add(p); }
  ST2 = { g, sign: [pl, pb], tr }; return ST2; }
const sitio = (c, o = {}) => { c.env('farm', { plant: 0, cycle: 0.25 }); const S = build2(c); S.sign.forEach(m => m.visible = o.sign !== false); return S; };

SHOTS.s01 = (c) => { const t = c.t, a = c.at('um pote'); hideAll(c, ['vo', 'caio', 'mae', 'tio']);
  if (t < a - 0.05) { set(c, { jar: [GX - 1.25, 0.99, 0.35], wrap: false }); family(c, { cDr: -0.85, vo: 'happy' }); wide(c); big(c, '🎄 NATAL', 'red', 0.1, c.dur); c.sfx('twinkle', 0.1, 0.4); return; }
  set(c, {}); family(c, { cDr: -0.85, vo: 'surprised' }); jarCam(c, a, c.dur); big(c, '🫙 UM POTE DE TERRA', 'gold', a, c.dur); c.sfx('pop', a, 0.5); };

SHOTS.s02 = (c) => { const t = c.t, a = c.at('terra?'); hideAll(c, ['vo', 'caio', 'mae', 'tio']); set(c, {});
  if (t < a - 0.05) { family(c, { a: 'clap', voA: 'sit', ca: 'sit', caio: 'neutral', cDr: -0.85, dr: -0.5 }); c.cam([{ t: 0, p: [GX + 0.3, 1.9, 3.8], l: [GX + 0.2, 1.3, -1.0], f: 50 }, { t: c.dur, p: [GX + 0.3, 1.85, 3.5], l: [GX + 0.2, 1.3, -1.0], f: 50 }]); big(c, '😂 HAHAHA', 'white', 0.1, c.dur); c.sfx('laugh', 0.1, 0.5); return; }
  family(c, { a: 'shrug', voA: 'sit', ca: 'sit', caio: 'sad', cDr: -0.85, dr: -0.4, tio: 'smirk' }); c.cam([{ t: a, p: [GX - 0.5, 1.6, 1.7], l: [GX - 1.1, 1.3, -1.0], f: 44 }, { t: c.dur, p: [GX - 0.55, 1.58, 1.5], l: [GX - 1.1, 1.3, -1.0], f: 44 }]); big(c, '“TERRA? SÉRIO, CAIO?”', 'blue', a, c.dur, 190, 54); };

SHOTS.s03 = (c) => { const t = c.t, a = c.at('abriu'), b = c.at('e ficou'); hideAll(c, ['vo', 'caio', 'mae', 'tio']);
  if (t < b - 0.05) { set(c, { lid: ease.io(prog(t, a, a + 0.8)) }); family(c, { vo: 'neutral', cDr: -0.85 }); jarCam(c, 0, b, 0.4, 0.2); c.sfx('pop', a + 0.4, 0.4); return; }
  set(c, { lid: 1 }); family(c, { vo: 'deadpan', cDr: -0.85, mae: 'worried', tio: 'surprised', dr: -0.4 }); c.cam([{ t: b, p: [GX - 0.2, 1.75, 0.95], l: [GX - 2.25, 1.5, 0.0], f: 44 }, { t: c.dur, p: [GX - 0.4, 1.75, 0.85], l: [GX - 2.25, 1.5, 0.0], f: 44 }]); big(c, '…', 'white', b, c.dur, 190, 90); c.sfx('crickets', b, 0.3); };

SHOTS.s04 = (c) => { const t = c.t, a = c.at('E os olhos'); hideAll(c, ['vo', 'caio', 'mae', 'tio']);
  const p = [GX - 2.25, 0, 0.6], ry = PI / 2 - 0.2; set(c, { lid: 1, jar: fwd(p, ry, 0.38, 1.32) });
  sit(c, 'mae', 'B2', { e2: 'worried', dr: -0.5 }); sit(c, 'tio', 'B3', { e2: 'surprised', dr: -0.5 }); sit(c, 'caio', 'B1', { y: KY, e2: 'worried', dr: -0.7 });
  c.track('vo', [{ t: 0, p, ry, a: 'carryidle', e2: 'neutral', over: { hx: 0.25 } }, { t: a, p, ry, a: 'carryidle', e2: 'cry', over: { hx: 0.15 } }]);
  c.cam([{ t: 0, p: [GX - 0.4, 1.85, 1.8], l: [GX - 2.0, 1.65, 0.65], f: 46 }, { t: c.dur, p: [GX - 0.6, 1.85, 1.6], l: [GX - 2.0, 1.65, 0.65], f: 46 }]); c.sfx('aww', a, 0.4); };

SHOTS.s05 = (c) => { const t = c.t, a = c.at('vendido'); hideAll(c, ['voS']); sitio(c);
  c.track('voS', [{ t: 0, p: [5, 0, 10.5], ry: -PI / 2 + 0.3, a: 'walk', e2: 'sad', hold: 'suitcase' }, { t: c.dur, p: [-1.2, 0, 12.2], ry: -PI / 2 + 0.3, a: 'walk', e2: 'cry', hold: 'suitcase' }]);
  if (t < a - 0.05) { c.frame('voS', { yaw: 0.25, d: 5.5, h: 1.6, f: 46, to: { d: 5.0 } }); big(c, '5 ANOS ATRÁS', 'gold', 0.1, c.dur, 330, 64); }
  else { c.frame('voS', { yaw: -0.6, d: 4.6, h: 1.6, f: 46, t0: a, to: { d: 4.2 } }); big(c, '🏡 SÍTIO VENDIDO', 'red', a, c.dur, 330, 60); }
  sepia(c, ''); c.sfx('wind', 0.1, 0.3); };

SHOTS.s06 = (c) => { const t = c.t, a = c.at('o que eu'); hideAll(c, ['vo']); set(c, { jar: false, lid: 0 });
  const p = [GX + 1.6, 0, -1.6]; c.track('vo', [{ t: 0, p, ry: PI, a: 'idle', e2: 'sad' }, { t: a - 0.05, p, ry: PI, a: 'idle', e2: 'sad' }, { t: a, p, ry: -0.65, a: 'talk', e2: 'sad' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GX + 0.4, 2.0, 2.6], l: [GX + 1.6, 1.7, -3.2], f: 46 }, { t: a, p: [GX + 0.5, 2.0, 2.3], l: [GX + 1.6, 1.7, -3.2], f: 46 }]); big(c, '🏙️ NA CIDADE', 'blue', 0.1, c.dur); return; }
  c.cam([{ t: a, p: [GX - 0.2, 1.85, 1.0], l: [GX + 1.6, 1.6, -1.6], f: 44 }, { t: c.dur, p: [GX - 0.05, 1.85, 0.8], l: [GX + 1.6, 1.6, -1.6], f: 44 }]); big(c, '“SAUDADE DO CHEIRO DA TERRA”', 'white', a, c.dur, 190, 46); };

SHOTS.s07 = (c) => { const t = c.t, a = c.at('só pra'); hideAll(c, ['caio']); const S = sitio(c, { sign: true });
  if (t < a - 0.05) { c.track('caio', [{ t: 0, p: [2.5, 0, 9], ry: PI * 0.8, a: 'walk', e2: 'happy', hold: 'bag' }, { t: a, p: [5.6, 0, 5.4], ry: PI * 0.8, a: 'walk', e2: 'happy', hold: 'bag' }]);
    c.frame('caio', { yaw: 0.4, d: 5.2, h: 1.5, f: 46, to: { d: 4.6 } }); big(c, '🚌 6 HORAS DE ÔNIBUS', 'blue', 0.1, c.dur, 300, 58); c.sfx('whoosh', 0.1, 0.3); return; }
  c.track('caio', [{ t: 0, p: [7.3, 0, 5.0], ry: PI + 0.25, a: 'crouch', e2: 'happy' }]); c.frame('caio', { yaw: 0.6, d: 3.8, h: 1.3, f: 44, t0: a, to: { d: 3.4 } }); big(c, '🫙 SÓ PRA BUSCAR UM POUCO', 'green', a, c.dur, 300, 50); };

SHOTS.s08 = (c) => { const t = c.t, a = c.at('uma muda'), b = c.at('que o vô'); hideAll(c, ['vo', 'caio', 'mae', 'tio']);
  if (t < b - 0.05) { set(c, { lid: 1, sprout: ease.oo(prog(t, a - 0.1, a + 0.7)) }); family(c, { vo: 'surprised', cDr: -0.85 }); jarCam(c, 0, b, 0.2, 0.0); if (t > a) big(c, '🌱 UMA MUDA DE MANGUEIRA', 'green', a, b + 0.3, 1500, 50); c.sfx('twinkle', a, 0.5); return; }
  const m = (b + c.dur) / 2; const VP = [GX - 2.0, 0, 1.3]; set(c, { lid: 1, sprout: 1, jar: [GX - 1.3, 0.99, 0.45] });
  if (t < m) { c.track('vo', [{ t: 0, p: VP, ry: 0.5, a: 'hold', e2: 'cry' }]); c.track('caio', [{ t: 0, p: [GX - 0.6, 0, 1.4], ry: -0.4, a: 'idle', e2: 'happy' }]); sit(c, 'mae', 'B2', { e2: 'cry', dr: 0.3 }); sit(c, 'tio', 'B3', { e2: 'surprised', dr: 0.3 });
    c.cam([{ t: b, p: [GX - 1.3, 2.1, 6.6], l: [GX - 1.4, 1.6, 1.3], f: 42 }, { t: m, p: [GX - 1.3, 2.1, 6.2], l: [GX - 1.4, 1.6, 1.3], f: 42 }]); big(c, '🥭 PLANTADA QUANDO O CAIO NASCEU', 'gold', b, c.dur, 330, 42); }
  else { sitio(c, { sign: false }); hideAll(c, ['voS']); c.track('voS', [{ t: 0, p: [6.2, 0, 5.4], ry: PI + 0.5, a: 'crouch', e2: 'happy' }]); c.cam([{ t: m, p: [-1.5, 2.2, 13.2], l: [6.5, 2.8, 3], f: 50 }, { t: c.dur, p: [-1.0, 2.2, 12.6], l: [6.5, 2.8, 3], f: 50 }]); sepia(c, ''); big(c, '🥭 PLANTADA QUANDO O CAIO NASCEU', 'gold', b, c.dur, 330, 42); } };

SHOTS.s09 = (c) => { const t = c.t, a = c.at('E ninguém'); hideAll(c, ['vo', 'caio', 'mae']); const S = set(c, { vase: true, jar: [GX + 2.8, 0, -0.3], lid: 1, food: false }); S.vase.position.set(GX + 3.6, 0, -0.8); S.vase.scale.setScalar(0.72);
  c.track('vo', [{ t: 0, p: [GX + 2.9, 0, -1.9], ry: 0.35, a: 'idle', e2: 'happy', hold: 'can' }]); c.track('caio', [{ t: 0, p: [GX + 4.3, 0, -1.8], ry: -0.35, a: 'idle', e2: 'happy' }]);
  if (t < a - 0.05) { c.cam([{ t: 0, p: [GX + 3.5, 2.0, 3.6], l: [GX + 3.5, 1.4, -1.4], f: 50 }, { t: a, p: [GX + 3.5, 2.0, 3.3], l: [GX + 3.5, 1.4, -1.4], f: 50 }]); big(c, '🌳 UM ANO DEPOIS', 'green', 0.1, c.dur); c.sfx('twinkle', 0.2, 0.4); return; }
  c.track('mae', [{ t: 0, p: [GX + 1.7, 0, -2.0], ry: 0.5, a: 'clap', e2: 'happy' }]); c.track('vo', [{ t: 0, p: [GX + 2.9, 0, -1.9], ry: 0.35, a: 'cheer', e2: 'happy' }]);
  c.cam([{ t: a, p: [GX + 3.0, 2.1, 4.0], l: [GX + 3.0, 1.4, -1.4], f: 52 }, { t: c.dur, p: [GX + 3.0, 2.05, 3.6], l: [GX + 3.0, 1.4, -1.4], f: 52 }]); big(c, '❤️ NINGUÉM MAIS RI', 'red', a, c.dur); c.sfx('aww', a, 0.4); };
