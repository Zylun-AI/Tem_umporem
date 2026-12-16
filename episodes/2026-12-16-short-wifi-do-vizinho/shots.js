// SHORT: "O vizinho mudava o nome do wi-fi todo dia… até ela responder" — Roblox, 1080x1920.
// Sala da Nina = `house` à noite (sofá z≈2,15 virado pra −z). Tabuleiro na mesa de centro.
// PRÉDIO (dentro do env house, GX=40): corredor z 0..2,6 com 4 portas na parede z=0 (x = GX−6, −4, −2 e GX = nº 54, do Seu Osmar, porta que abre);
// apartamento do Seu Osmar atrás da porta 54 (x GX±3, z −5,6..−0,1): mesa com tabuleiro em (GX,·,−2,9) e 2 cadeiras em x=GX±1,1. `wall:false` esconde a parede do corredor.
// Lista de redes = HTML (wifi()).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  nina: { female: true, shirt: 0xffb020, pants: 0x3a3f6b, skin: 'brown', hair: 'curly', hairColor: 0x1a0f08, sleeves: 'long' },
  osmar: { shirt: 0x8fa3b0, pants: 0x4a4a52, skin: 'light', hair: 'short', hairColor: 0xdedede, glasses: true, sleeves: 'long', vest: 0x5a3f2a, faces: { angry: 'err' } },
  viz1: { shirt: 0x2ecc71, pants: 0x34344a, skin: 'tan', hair: 'short', hairColor: 0x3a2412 },
  viz2: { female: true, shirt: 0xe0559a, pants: 0x34344a, skin: 'white', hair: 'long', hairColor: 0xb0622a },
};
const LS = 0.85, SOFA = [0.45, 0.56, 2.15], GX = 40;
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- lista de redes wi-fi ----------
// rows: [{n: nome, hl: cor do destaque, t: quando o nome apareceu, gone: 0..1}]
const ICON = (col) => `<svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round"><path d="M2.5 9.5a14 14 0 0 1 19 0M6 13.2a9 9 0 0 1 12 0M9.3 16.8a4.2 4.2 0 0 1 5.4 0"/><circle cx="12" cy="20" r="1" fill="${col}"/></svg>`;
const wifi = (c, rows, o = {}) => { const t = c.t, k = ease.oo(prog(t, o.t0 ?? 0, (o.t0 ?? 0) + 0.2)); if (k <= 0) return;
  let h = `<div class="abs" style="left:100px;right:100px;top:${o.top ?? 80}px;border-radius:44px;background:#10141c;border:8px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;opacity:${k};transform:scale(${0.9 + 0.1 * k})"><div style="display:flex;padding:20px 32px;background:#1b2230;color:#fff;font-weight:900;font-size:38px"><span>Redes Wi-Fi</span><span style="margin-left:auto;color:#8fb4ff">${o.day ?? ''}</span></div><div style="padding:16px 22px 22px;display:flex;flex-direction:column;gap:12px">`;
  for (const r of rows) { const a = r.t === undefined ? 1 : ease.oo(prog(t, r.t, r.t + 0.25)); const g = r.gone || 0; const col = r.hl || '#7a8496';
    h += `<div style="display:flex;align-items:center;gap:22px;height:${(r.hl ? 104 : 78) * (1 - g)}px;padding:0 24px;border-radius:22px;background:${r.hl ? '#232c40' : '#171c26'};border:${r.hl && g < 0.9 ? `5px solid ${col}` : '0'};opacity:${1 - g};overflow:hidden">${ICON(col)}<span style="font-weight:900;white-space:nowrap;font-size:${r.hl ? (r.fs ?? 50) : 34}px;color:${r.hl ? '#fff' : '#8a93a5'};opacity:${a};transform:translateY(${(1 - a) * 30}px)">${r.n}</span></div>`; }
  c.ui(h + '</div></div>'); };
const R1 = { n: 'FAMILIA_SOUZA_5G' }, R2 = { n: 'Apto 31' };

// ---------- tabuleiro 3D ----------
function board(T, parent, s = 0.6) { const g = new T.Group(); parent.add(g); const L = (c) => new T.MeshLambertMaterial({ color: c }); const A = L(0xf0dcb8), B = L(0x7a4a2a), W = L(0xfaf6ea), K = L(0x2a2a33);
  const q = s / 8; const fr = new T.Mesh(new T.BoxGeometry(s * 1.1, 0.03, s * 1.1), L(0x4a2c18)); fr.position.y = 0.015; g.add(fr);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const m = new T.Mesh(new T.BoxGeometry(q, 0.01, q), (i + j) % 2 ? A : B); m.position.set((i - 3.5) * q, 0.034, (j - 3.5) * q); g.add(m); }
  const piece = (i, j, w, h) => { const m = w ? W : K; const p = new T.Group(); const b = new T.Mesh(new T.CylinderGeometry(q * 0.18, q * 0.38, q * h, 10), m); b.position.y = q * h / 2; p.add(b); const t = new T.Mesh(new T.SphereGeometry(q * 0.28, 10, 8), m); t.position.y = q * (h + 0.1); p.add(t); p.position.set((i - 3.5) * q, 0.04, (j - 3.5) * q); g.add(p); return p; };
  // colunas = eixo x (brancas em −x, pretas em +x)
  [[0, 0, 1.1], [0, 4, 1.9], [0, 3, 1.7], [0, 7, 1.1], [1, 0, .8], [1, 1, .8], [1, 5, .8], [1, 6, .8], [2, 2, 1.3], [3, 4, .8]].forEach(([i, j, h]) => piece(i, j, 1, h));
  [[7, 0, 1.1], [7, 4, 1.9], [7, 7, 1.1], [6, 1, .8], [6, 2, .8], [6, 6, .8], [6, 7, .8], [5, 5, 1.3], [4, 4, .8]].forEach(([i, j, h]) => piece(i, j, 0, h));
  g.userData.mv = piece(4, 1, 1, 1.7); return g; }

let ST = null;
function build(c) { if (ST) return ST; const T = c.THREE; const root = c.ENV.house.g; const b0 = board(T, root, 0.62); b0.position.set(0, 0.47, 0.62);
  const L0 = new T.PointLight(0xffe6c0, 9, 12, 1.2); L0.position.set(0.8, 2.6, -0.8); root.add(L0);
  const g = new T.Group(); root.add(g); const mat = (col, basic) => basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col });
  const box = (w, h, d, col, x, y, z, basic, gg = g) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(col, basic)); m.position.set(x, y, z); gg.add(m); return m; };
  const text = (txt, w, h, bg, fg, fs) => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = Math.round(512 * h / w); const x = cv.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 512, cv.height); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 ${fs}px Inter, sans-serif`; txt.split('\n').forEach((l, i, a) => x.fillText(l, 256, cv.height / 2 + (i - (a.length - 1) / 2) * fs * 1.1)); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tx })); };
  const x0 = GX - 9, x1 = GX + 3.2, DW = 1.5, DH = 2.45, H = 3.4;
  // corredor
  box(x1 - x0, 0.04, 4.6, 0xb9a88c, (x0 + x1) / 2, 0, 2.2); box(x1 - x0, 0.02, 1.1, 0xa83a3a, (x0 + x1) / 2, 0.03, 1.2);
  const wall = new T.Group(); g.add(wall); const WC = 0xf0dfc0; const doors = [GX - 6.6, GX - 4.4, GX - 2.2, GX];
  let px = x0; for (const d of doors) { const a = px, b = d - DW / 2; box(b - a, H, 0.14, WC, (a + b) / 2, H / 2, 0, false, wall); box(b - a, 0.9, 0.16, 0x7fa08a, (a + b) / 2, 0.45, 0, false, wall); box(DW, H - DH, 0.14, WC, d, (H + DH) / 2, 0, false, wall); for (const sx of [-1, 1]) box(0.1, DH, 0.2, 0xffffff, d + sx * DW / 2, DH / 2, 0, false, wall); box(DW + 0.2, 0.1, 0.2, 0xffffff, d, DH, 0, false, wall); px = d + DW / 2; }
  box(x1 - px, H, 0.14, WC, (px + x1) / 2, H / 2, 0, false, wall); box(x1 - px, 0.9, 0.16, 0x7fa08a, (px + x1) / 2, 0.45, 0, false, wall);
  box(0.14, H, 4.6, 0xe8d4b0, x0, H / 2, 2.2, false, wall); box(0.14, H, 4.6, 0xe8d4b0, x1, H / 2, 2.2, false, wall);
  // folhas das portas (dobradiça à esquerda), número
  const leaf = doors.map((d, i) => { const p = new T.Group(); p.position.set(d - DW / 2 + 0.05, 0, 0); const osm = i === 3; box(DW - 0.1, DH - 0.05, 0.08, osm ? 0x5a3524 : [0x2f7f8f, 0x8f5a9a, 0xb5763a][i], (DW - 0.1) / 2, (DH - 0.05) / 2, 0, false, p); const kn = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), mat(0xe8c050)); kn.position.set(DW - 0.28, 1.1, 0.08); p.add(kn);
    const num = text(String(51 + i), 0.34, 0.2, '#f5e6b8', '#3a2412', 250); num.position.set((DW - 0.1) / 2, 2.1, 0.05); p.add(num); if (osm) { const s = text('NÃO\nPERTURBE', 0.95, 0.5, '#d62828', '#ffffff', 92); s.position.set((DW - 0.1) / 2, 1.62, 0.05); p.add(s); } else { box(DW - 0.4, 0.04, 0.4, [0xe0b050, 0x70a070, 0xc05050][i], d, 0.05, 0.45); }
    g.add(p); return p; });
  // miolo dos aptos 51–53 (parede clara logo atrás)
  for (let i = 0; i < 2; i++) { box(2.1, H, 0.1, [0xffe3b0, 0xd0e8ff, 0xd8f0c8][i], doors[i], H / 2, -1.9); box(2.1, 0.04, 1.9, 0xb08a5a, doors[i], 0, -0.95); for (const sx of [-1, 1]) box(0.08, H, 1.8, 0xeadcc0, doors[i] + sx * 1.05, H / 2, -1.0); }
  // apartamento do Seu Osmar
  const zc = -2.9; box(6, 0.04, 5.6, 0x9a6f45, GX, 0, -2.85); box(6, 5.4, 0.14, 0xe6cfa0, GX, 2.7, -5.65); box(0.14, 5.4, 5.5, 0xe6cfa0, GX - 3, 2.7, -2.85); box(0.14, 5.4, 5.5, 0xe6cfa0, GX + 3, 2.7, -2.85); box(3.6, 0.03, 2.4, 0x3a6a5a, GX, 0.025, zc);
  box(1.3, 0.07, 1.0, 0x6b4423, GX, 0.78, zc); for (const sx of [-.55, .55]) for (const sz of [-.4, .4]) box(0.08, 0.76, 0.08, 0x5a3520, GX + sx, 0.38, zc + sz);
  const b1 = board(T, g, 0.72); b1.position.set(GX, 0.815, zc);
  for (const sx of [-1, 1]) { const x = GX + sx * 1.15; box(0.6, 0.08, 0.7, 0x8a5a32, x, 0.46, zc); box(0.08, 0.85, 0.7, 0x8a5a32, x + sx * 0.3, 0.9, zc); for (const a of [-.24, .24]) for (const b of [-.28, .28]) box(0.07, 0.44, 0.07, 0x6b4423, x + a, 0.22, zc + b); }
  box(1.7, 2.3, 0.4, 0x6b4423, GX - 1.9, 1.15, -5.35); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) box(0.15, 0.38, 0.3, [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60, 0x8e5aa8][(i * 2 + j) % 5], GX - 2.5 + j * 0.24, 0.35 + i * 0.54, -5.25);
  box(1.5, 1.2, 0.05, 0x16234a, GX + 1.5, 2.0, -5.56, true); box(1.65, 0.1, 0.1, 0xffffff, GX + 1.5, 2.62, -5.54); box(1.65, 0.1, 0.1, 0xffffff, GX + 1.5, 1.38, -5.54); box(0.08, 1.2, 0.1, 0xffffff, GX + 1.5, 2.0, -5.54);
  // quadro "campeão 1978" + troféu
  const q = text('🏆 CAMPEÃO\nDE XADREZ\n1978', 0.95, 0.7, '#fff7e0', '#5a3520', 78); q.position.set(GX + 0.05, 2.15, -5.56); g.add(q);
  // abajur de pé
  box(0.05, 1.6, 0.05, 0x333333, GX + 2.5, 0.8, -4.9); const lp = new T.Mesh(new T.CylinderGeometry(0.2, 0.32, 0.38, 16), mat(0xfff0b8, true)); lp.position.set(GX + 2.5, 1.75, -4.9); g.add(lp);
  const A = new T.PointLight(0xffdca0, 9, 12, 1.2); A.position.set(GX, 3.0, -2.4); g.add(A); const Bq = new T.PointLight(0xfff0d8, 10, 14, 1.2); Bq.position.set(GX - 1, 3.1, 3.4); g.add(Bq); const C2 = new T.PointLight(0xfff0d8, 8, 12, 1.2); C2.position.set(GX - 6, 3.1, 3.4); g.add(C2);
  ST = { g, b0, b1, leaf, wall, doors, T }; return ST; }
// o: {open:[a51,a52,a53,a54] 0..1, wall, board}
const set = (c, o = {}) => { c.env('house', { night: true, tv: false }); const S = build(c); S.b0.visible = !!o.board; const op = o.open || [0, 0, 0, 0]; S.leaf.forEach((p, i) => { p.rotation.y = 1.75 * (op[i] || 0); p.visible = o.wall !== false; }); S.wall.visible = o.wall !== false; return S; };
const phoneNina = (c, e = 'neutral') => [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: e, hold: 'phone', s: LS }];
const ninaCam = (c, yaw = 0.3, t0 = 0, d = 3.3) => c.frame('nina', { yaw, d, h: 1.8, up: 0.05, drop: 0.5, f: 48, t0, to: { d: d - 0.3 } });

SHOTS.s01 = (c) => { const t = c.t; set(c); hideAll(c, ['nina']); const tM = c.at('mudava');
  c.track('nina', [...phoneNina(c), { t: tM, p: SOFA, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: LS }]); ninaCam(c, 0.3);
  const names = ['VIZINHO_01', 'oi, vizinhos', 'alguém acordado?', 'alô alô']; const i = t < tM - 0.1 ? 0 : Math.min(3, 1 + Math.floor((t - tM + 0.1) / 0.45)); const ti = i ? tM - 0.1 + (i - 1) * 0.45 : 0;
  wifi(c, [R1, { n: names[i], hl: '#ffd23f', t: ti }, R2], { day: ['SEX', 'SÁB', 'DOM', 'DOM'][i] }); if (i) c.sfx('click', ti, 0.5); };
SHOTS.s02 = (c) => { const t = c.t; set(c); hideAll(c, ['nina']); const a = c.at('alguém joga'), b = c.at('Na terça'), d = c.at('é sério'); const II = t > b - 0.05;
  c.track('nina', phoneNina(c, II ? 'happy' : 'neutral')); ninaCam(c, II ? -0.35 : 0.3, II ? b : 0, II ? 2.9 : 3.3);
  wifi(c, [R1, II ? { n: t < d - 0.1 ? 'alguém joga xadrez?' : 'é sério, alguém? ♟', hl: '#7fd8ff', t: t < d - 0.1 ? 0 : d - 0.1 } : { n: t < a - 0.1 ? '...' : 'alguém joga xadrez?', hl: '#7fd8ff', t: t < a - 0.1 ? 0 : a - 0.1 }, R2], { day: II ? 'TERÇA' : 'SEGUNDA' }); c.sfx('pop', a - 0.1, 0.5); c.sfx('pop', d - 0.1, 0.5); };
SHOTS.s03 = (c) => { const t = c.t; set(c); hideAll(c, ['nina']); const a = c.at('e mudou'), b = c.at('eu jogo');
  if (t < a - 0.1) { c.track('nina', phoneNina(c, 'happy')); c.frame('nina', { yaw: 0.5, d: 2.7, h: 1.75, up: 0.1, f: 46, to: { d: 2.5 } }); big(c, '😂 A NINA', 'gold', 0.1, a - 0.1, 300, 64); }
  else { c.track('nina', phoneNina(c, t > b ? 'happy' : 'smirk')); ninaCam(c, -0.2, a); const full = 'eu jogo! ♟'; const n = t < b ? Math.floor(3 * prog(t, a, b)) : 99;
    wifi(c, [{ n: 'é sério, alguém? ♟', hl: '#7fd8ff' }, { n: (t < b ? 'eu ' : full).slice(0, n) + (Math.floor(t * 4) % 2 ? '|' : ''), hl: '#3ddc6a' }, R2], { day: 'RENOMEAR', t0: a - 0.1 }); c.sfx('click', a + 0.2, 0.4); c.sfx('ding', b, 0.5); } };
SHOTS.s04 = (c) => { const t = c.t; const S = set(c, { board: true }); hideAll(c, ['nina']); const a = c.at('pelo nome'), b = c.at('Um lance');
  const L = [['Peão E4', 0], ['Peão E5', 1], ['Cavalo F3', 0], ['Cavalo C6', 1], ['Bispo C4', 0], ['Bispo C5', 1]];
  if (t < a - 0.1) { S.b0.userData.mv.position.y = 0.04 + 0.1 * Math.sin(PI * prog(t, 0.2, 0.9)); c.track('nina', [{ t: 0, p: [0.0, 0.0, 1.35], ry: PI, a: 'kneel', e2: 'happy', s: LS }]); c.cam([{ t: 0, p: [1.4, 2.0, -1.6], l: [0, 0.75, 1.0], f: 48 }, { t: a, p: [1.1, 1.8, -1.2], l: [0, 0.75, 1.0], f: 48 }]); big(c, '♟ COMEÇOU!', 'gold', 0.1, a - 0.1, 110, 66); }
  else { const i = Math.min(5, Math.floor((t - a + 0.1) / Math.max(0.35, (c.dur - a) / 6))); const step = Math.max(0.35, (c.dur - a) / 6); const ti = (k) => a - 0.1 + k * step; const iv = i - (i % 2), im = i % 2 ? i : i - 1;
    c.track('nina', phoneNina(c, i % 2 ? 'happy' : 'neutral')); ninaCam(c, 0.25, a, 3.1);
    wifi(c, [{ n: L[iv][0], hl: '#7fd8ff', t: ti(iv) }, im >= 0 ? { n: L[im][0], hl: '#3ddc6a', t: ti(im) } : { n: 'eu jogo! ♟', hl: '#3ddc6a' }, R2], { day: 'DIA ' + (i + 1), t0: a - 0.1 }); for (let k = 0; k < 6; k++) c.sfx('click', ti(k), 0.5); if (t > b) big(c, '1 LANCE POR DIA', 'gold', b, c.dur, 1330, 52); } };
SHOTS.s05 = (c) => { const t = c.t; set(c); hideAll(c, ['nina']); const a = c.at('a rede dele'), b = c.at('sumiu'); 
  c.track('nina', phoneNina(c, t > b ? 'worried' : t > a ? 'surprised' : 'happy')); if (t < a - 0.1) ninaCam(c, 0.3); else ninaCam(c, -0.15, a, 2.9);
  const g = ease.io(prog(t, b - 0.15, b + 0.3)); wifi(c, [{ n: 'xeque! 😏', hl: '#7fd8ff', gone: g }, { n: 'calma, tô pensando', hl: '#3ddc6a', fs: 46 }, R2], { day: 'DIA 61' }); c.sfx('error', b, 0.5); if (t > b + 0.2) big(c, '❌ REDE NÃO ENCONTRADA', 'red', b + 0.2, c.dur, 1330, 50); };
SHOTS.s06 = (c) => { const t = c.t; const D = [GX - 6.6, GX - 4.4]; const n = c.at('Ninguém'); const II = t > n - 0.1; const tk = II ? t - n + 0.1 : t;
  const o1 = ease.oo(prog(t, 0.9, 1.3)), o2 = ease.oo(prog(t, n - 0.1, n + 0.2)); set(c, { open: [o1, o2, 0, 0] }); hideAll(c, ['nina', 'viz1', 'viz2']);
  c.sfx('knock', 0.3, 0.6); c.sfx('door', 0.95, 0.4); c.sfx('knock', n - 0.5, 0.5);
  if (!II) { c.track('nina', [{ t: 0, p: [D[0] - 0.1, 0, 1.15], ry: PI, a: 'idle', e2: 'worried', over: { rsx: 1.7 + 0.25 * Math.sin(t * 22) * (t < 0.9 ? 1 : 0), rel: 0.5 } }, { t: 1.2, p: [D[0] - 0.1, 0, 1.15], ry: PI, a: 'talk', e2: 'worried' }]);
    c.track('viz1', [{ t: 0, p: [D[0] + 0.15, 0, -1.4], ry: 0, a: 'walk', e2: 'neutral' }, { t: 1.2, p: [D[0] + 0.15, 0, -1.4], ry: 0, a: 'walk', e2: 'neutral' }, { t: 1.6, p: [D[0] + 0.15, 0, -0.75], ry: 0, a: 'shrug', e2: 'neutral' }]); c.cam([{ t: 0, p: [D[0] + 1.5, 2.0, 4.0], l: [D[0], 1.15, 0.2], f: 46 }, { t: n, p: [D[0] + 1.3, 1.95, 3.6], l: [D[0], 1.15, 0.2], f: 46 }]); big(c, '🚪 APTO 51… NÃO', 'white', 1.2, n - 0.1, 300, 56); }
  else { c.track('nina', [{ t: 0, p: [D[1] - 0.1, 0, 1.15], ry: PI, a: 'talk', e2: 'worried' }]); c.track('viz2', [{ t: 0, p: [D[1] + 0.1, 0, -0.75], ry: 0, a: 'shrug', e2: 'surprised' }]);
    c.cam([{ t: n - 0.1, p: [D[1] + 1.5, 2.0, 3.9], l: [D[1], 1.15, 0.2], f: 46 }, { t: c.dur, p: [D[1] + 1.2, 1.95, 3.4], l: [D[1], 1.15, 0.2], f: 46 }]); big(c, '🚪 APTO 52… TAMBÉM NÃO', 'white', n, c.dur, 300, 50); } };
SHOTS.s07 = (c) => { const t = c.t; set(c); hideAll(c, ['nina', 'osmar']); const a = c.at('o vizinho mais');
  if (t < a - 0.05) { c.track('nina', [{ t: 0, p: [GX - 1.9, 0, 1.4], ry: PI / 2, a: 'walk', e2: 'worried' }, { t: 1.0, p: [GX - 0.15, 0, 1.4], ry: PI / 2, a: 'idle', e2: 'worried' }, { t: 1.2, p: [GX - 0.15, 0, 1.4], ry: PI * 0.8, a: 'idle', e2: 'scared' }]); c.cam([{ t: 0, p: [GX + 1.0, 1.9, 4.7], l: [GX - 0.5, 1.2, 0.2], f: 50 }, { t: a, p: [GX + 0.9, 1.9, 4.3], l: [GX - 0.25, 1.25, 0.2], f: 50 }]); }
  else { // lembrança: ele reclamando no corredor
    c.track('nina', [{ t: 0, p: [60, -20, 60] }]); c.track('osmar', [{ t: 0, p: [GX - 1.1, 0, 0.9], ry: 0.15, a: 'point', e2: 'angry', over: { rsx: 1.3 + 0.2 * Math.sin(t * 9), rel: 0.4 } }]); c.frame('osmar', { yaw: -0.1, d: 3.0, h: 1.6, up: 0.1, f: 46, t0: a, to: { d: 2.6 } }); big(c, '😠 “OLHA O BARULHO!”', 'red', a, c.dur, 200, 60); c.sfx('dramatic', a, 0.4); c.state.vig = 1; } };
SHOTS.s08 = (c) => { const t = c.t; const o = ease.io(prog(t, 0.05, 0.6)); set(c, { open: [0, 0, 0, o] }); hideAll(c, ['nina', 'osmar']); const m = c.at('Na mesa'), d = c.at('e duas'); c.sfx('door', 0.1, 0.6);
  if (t < m - 0.1) { c.track('nina', [{ t: 0, p: [GX - 0.45, 0, 1.35], ry: PI - 0.15, a: 'idle', e2: 'worried' }]); c.track('osmar', [{ t: 0, p: [GX + 0.2, 0, -2.0], ry: -0.1, a: 'idle', e2: 'deadpan' }, { t: 0.45, p: [GX + 0.2, 0, -2.0], ry: -0.1, a: 'walk', e2: 'deadpan' }, { t: 1.0, p: [GX + 0.2, 0, -0.75], ry: -0.1, a: 'idle', e2: 'deadpan' }]); c.cam([{ t: 0, p: [GX + 1.0, 1.95, 3.7], l: [GX, 1.2, 0], f: 46 }, { t: m, p: [GX + 0.9, 1.9, 3.3], l: [GX, 1.2, 0], f: 46 }]); }
  else { hideAll(c, []); const W = t < d - 0.05; c.cam(W ? [{ t: m - 0.1, p: [GX + 0.35, 1.9, -1.3], l: [GX, 1.0, -2.95], f: 48 }, { t: d, p: [GX + 0.2, 1.75, -1.5], l: [GX, 0.95, -2.95], f: 46 }] : [{ t: d - 0.05, p: [GX + 0.1, 2.5, 2.9], l: [GX, 1.0, -3.0], f: 54 }, { t: c.dur, p: [GX, 2.4, 2.3], l: [GX, 1.0, -3.0], f: 54 }]); c.ENV.house.g; if (!W) { ST.leaf[3].visible = false; ST.wall.visible = false; } big(c, '♟ ERA ELE!', 'blue', m, c.dur, 180, 66); c.sfx('twinkle', m, 0.5); } };
SHOTS.s09 = (c) => { const t = c.t; const q = c.at('Queria ver'); hideAll(c, ['nina', 'osmar']);
  set(c, { open: [0, 0, 0, 1] });
  c.track('osmar', [{ t: 0, p: [GX + 0.2, 0, -0.7], ry: -0.12, a: 'think', e2: 'angry' }, { t: q - 0.1, p: [GX + 0.2, 0, -0.7], ry: -0.12, a: 'lookdown', e2: 'sad' }]); c.track('nina', [{ t: 0, p: [GX - 0.5, 0, 1.3], ry: PI - 0.3, a: 'idle', e2: 'surprised' }, { t: q + 0.6, p: [GX - 0.5, 0, 1.3], ry: PI - 0.3, a: 'idle', e2: 'happy' }]);
  if (t < q - 0.1) { c.frame('osmar', { yaw: 0.35, d: 2.9, h: 1.65, up: 0.12, f: 44, to: { d: 2.7 } }); big(c, '📴 DE PROPÓSITO', 'gold', c.at('desliguei'), q - 0.1, 300, 60); }
  else if (t < q + 1.1) { c.track('nina', [{ t: 0, p: [60, -20, 60] }]); c.frame('osmar', { yaw: -0.05, d: 2.3, h: 1.6, up: 0.0, f: 44, t0: q, to: { d: 2.1 } }); c.sfx('pad', q, 0.35); }
  else { c.cam([{ t: 0, p: [GX - 0.1, 1.75, -0.35], l: [GX - 0.5, 1.3, 1.3], f: 60 }]); c.track('osmar', [{ t: 0, p: [60, -20, 60] }]); big(c, '🥹', 'white', q + 1.1, c.dur, 150, 90); } };
SHOTS.s10 = (c) => { const t = c.t; const S = set(c, { wall: false }); hideAll(c, ['nina', 'osmar']); const a = c.at('É a sua'); const Z = -2.9;
  const mv = ease.io(prog(t, a + 0.8, a + 1.5)); S.b1.userData.mv.position.x = lerp(0.5, 1.5, mv) * 0.09; S.b1.userData.mv.position.y = 0.04 + 0.1 * Math.sin(PI * mv);
  c.track('osmar', [{ t: 0, p: [GX + 1.12, 0.36, Z], ry: -PI / 2 + 0.25, a: 'sit', e2: 'deadpan' }, { t: a + 0.2, p: [GX + 1.12, 0.36, Z], ry: -PI / 2 + 0.35, a: 'sit', e2: 'happy' }]);
  c.track('nina', [{ t: 0, p: [GX - 1.12, 0.36, Z], ry: PI / 2 - 0.35, a: 'sit', e2: 'happy' }, { t: a + 0.75, p: [GX - 1.12, 0.36, Z], ry: PI / 2 - 0.35, a: 'sit', e2: 'happy', over: { rsx: 1.25, rel: 0.3 } }, { t: a + 1.6, p: [GX - 1.12, 0.36, Z], ry: PI / 2 - 0.35, a: 'cheer', e2: 'happy', over: { hipY: 0.5, lhx: 1.5, rhx: 1.5, lkn: 1.5, rkn: 1.5 } }]);
  if (t < a - 0.05) c.cam([{ t: 0, p: [GX - 0.35, 1.75, -0.75], l: [GX + 1.0, 1.25, Z], f: 50 }]);
  else c.cam([{ t: a - 0.05, p: [GX + 0.1, 2.4, 2.8], l: [GX, 1.0, Z], f: 56 }, { t: c.dur, p: [GX, 2.2, 2.0], l: [GX, 1.05, Z], f: 56 }]); big(c, '♟ É A SUA VEZ', 'green', a, c.dur, 180, 70); c.sfx('click', a + 1.45, 0.6); c.sfx('tada', a + 1.5, 0.4); };
