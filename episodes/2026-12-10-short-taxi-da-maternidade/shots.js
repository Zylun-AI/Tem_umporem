// SHORT: "O taxista nunca cobrava corrida pra maternidade… até ela perguntar por quê" — Roblox, 1080x1920.
// Rua = `street` (calçada x 9..15, prédios a partir de x=15,5). Desenhado aqui:
//  - táxi (taxi(c, cor)) sem vidro nas laterais pra ver quem está dentro; frente pra +z local; motorista em local (+0.6, ·, 0.35), banco de trás local (+0.6, ·, −1.35).
//  - fachada da MATERNIDADE na parede x=15,42 (porta em z≈2).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  valter: { shirt: 0x2f5d9e, pants: 0x2b2b33, skin: 'tan', hair: 'short', hairColor: 0xd6d6d6, beard: 0xd0d0d0, sleeves: 'short', glasses: true },
  julia: { female: true, shirt: 0xf4a3c0, pants: 0x3a4a7a, skin: 'brown', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short' },
  enf: { shirt: 0x6fc3d6, pants: 0x6fc3d6, skin: 'light', hair: 'bun', hairColor: 0x4a2a14, hat: 'nurse', female: true, sleeves: 'short' },
  pai: { shirt: 0x7fbf6a, pants: 0x3a3a48, skin: 'light', hair: 'short', hairColor: 0x3a2412, sleeves: 'short' },
  mae74: { female: true, shirt: 0xe9c46a, pants: 0x8a5a3a, skin: 'tan', hair: 'long', hairColor: 0x2a1a10, sleeves: 'short' },
  tax74: { shirt: 0xffffff, pants: 0x3a3a48, skin: 'tan', hair: 'short', hairColor: 0x1a1008, beard: 0x1a1008, sleeves: 'short', hat: 'cap', hatColor: 0x2e7d4f },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  `<div class="abs" style="left:0;right:0;top:120px;text-align:center;font-size:64px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>`);

// ---------- barriga da Júlia ----------
const belly = (c) => { const ch = c.CH.julia; if (ch.userData_belly) return; const T = c.THREE; const m = new T.Mesh(new T.SphereGeometry(0.3, 20, 14), new T.MeshLambertMaterial({ color: CAST.julia.shirt })); m.scale.set(1.15, 0.95, 0.75); m.position.set(0, 0.3, 0.24); ch.torso.add(m); ch.userData_belly = m; };

// ---------- táxi ----------
const CARS = {};
function taxi(c, key, col, stripe) {
  if (CARS[key]) return CARS[key]; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, cl, x, y, z, o = {}) => { const mat = o.basic ? new T.MeshBasicMaterial({ color: cl }) : new T.MeshLambertMaterial({ color: cl }); if (o.op) { mat.transparent = true; mat.opacity = o.op; mat.depthWrite = false; } const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); g.add(m); return m; };
  box(2.5, 0.75, 5.6, col, 0, 0.78, 0);                       // corpo
  box(2.52, 0.14, 5.62, stripe, 0, 0.86, 0);                  // faixa
  box(2.3, 0.08, 1.4, col, 0, 1.18, 2.1);                     // capô
  for (const sx of [-1, 1]) for (const z of [1.15, -0.55, -2.15]) box(0.12, 1.55, 0.12, col, sx * 1.18, 1.93, z); // colunas
  box(2.5, 0.12, 3.45, col, 0, 2.74, -0.5);                   // teto
  box(2.3, 1.45, 0.04, 0x9fd4ff, 0, 1.95, 1.2, { op: 0.28, r: [-0.25, 0, 0] });  // para-brisa
  box(2.3, 1.45, 0.04, 0x9fd4ff, 0, 1.95, -2.2, { op: 0.28, r: [0.2, 0, 0] });   // vidro traseiro
  // placa TÁXI no teto
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const x = cv.getContext('2d'); x.fillStyle = '#fff7d6'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#d62828'; x.font = '900 68px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('TÁXI', 128, 74);
  const tx = new T.CanvasTexture(cv); const sign = new T.Mesh(new T.BoxGeometry(0.9, 0.34, 0.34), [0, 1, 2, 3, 4, 5].map(i => new T.MeshBasicMaterial(i === 4 || i === 5 ? { map: tx } : { color: 0xfff7d6 }))); sign.position.set(0, 2.98, -0.4); sign.rotation.y = PI / 2; g.add(sign);
  const sign2 = sign.clone(); sign2.rotation.y = 0; g.add(sign2); sign.visible = false;
  // bancos + volante
  for (const sx of [-1, 1]) { box(0.9, 0.2, 0.8, 0x2b2b2b, sx * 0.6, 1.08, 0.35); box(0.9, 0.9, 0.16, 0x2b2b2b, sx * 0.6, 1.55, -0.1); }
  box(2.1, 0.2, 0.8, 0x2b2b2b, 0, 1.08, -1.35); box(2.1, 0.9, 0.16, 0x2b2b2b, 0, 1.55, -1.8);
  box(2.2, 0.35, 0.4, 0x222222, 0, 1.38, 1.0);               // painel
  const wh = new T.Mesh(new T.TorusGeometry(0.2, 0.035, 8, 20), new T.MeshLambertMaterial({ color: 0x111111 })); wh.position.set(0.6, 1.62, 0.95); wh.rotation.x = -0.9; g.add(wh);
  // faróis e lanternas
  for (const sx of [-1, 1]) { box(0.5, 0.18, 0.06, 0xfff4c2, sx * 0.8, 0.95, 2.81, { basic: true }); box(0.5, 0.14, 0.06, 0xff2020, sx * 0.8, 0.98, -2.81, { basic: true }); }
  box(2.56, 0.18, 0.2, 0x333333, 0, 0.45, 2.82); box(2.56, 0.18, 0.2, 0x333333, 0, 0.45, -2.82);
  const wheels = []; for (const [sx, z] of [[-1, 1.75], [1, 1.75], [-1, -1.75], [1, -1.75]]) { const w = new T.Group(); w.position.set(sx * 1.2, 0.45, z); const t1 = new T.Mesh(new T.CylinderGeometry(0.45, 0.45, 0.32, 18), new T.MeshLambertMaterial({ color: 0x141414 })); t1.rotation.z = PI / 2; w.add(t1); const t2 = new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 0.34, 14), new T.MeshLambertMaterial({ color: 0xc7ccd1 })); t2.rotation.z = PI / 2; w.add(t2); const sp = new T.Mesh(new T.BoxGeometry(0.36, 0.06, 0.5), new T.MeshLambertMaterial({ color: 0x777777 })); w.add(sp); g.add(w); wheels.push(w); }
  g.userData.wheels = wheels; CARS[key] = g; return g;
}
const SEAT_Y = 0.98;
const place = (c, key, P, ry = 0, dist = 0) => { for (const k in CARS) CARS[k].visible = false; if (BABY) BABY.visible = false; const g = CARS[key]; g.visible = true; g.position.set(P[0], 0, P[2]); g.rotation.y = ry; for (const w of g.userData.wheels) w.rotation.x = dist / 0.45; return g; };
// posição no mundo de um ponto local do carro (frente +z)
const loc = (P, ry, lx, ly, lz) => [P[0] + lx * Math.cos(ry) + lz * Math.sin(ry), ly, P[2] - lx * Math.sin(ry) + lz * Math.cos(ry)];

// ---------- fachada da maternidade ----------
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  const X = 15.42, Z = 2;
  box(0.12, 7, 14, 0xeef3f1, X, 3.5, Z);                         // parede
  box(0.14, 3.0, 2.8, 0xbfe6ff, X - 0.02, 1.5, Z, true);         // porta de vidro (acesa)
  box(0.16, 3.1, 0.12, 0x7a8a90, X - 0.04, 1.55, Z); box(0.16, 0.12, 2.9, 0x7a8a90, X - 0.04, 3.05, Z);
  box(2.2, 0.14, 4.2, 0xd9e2e0, X - 1.1, 3.7, Z);                // marquise
  for (const dz of [-6, -3.6, 4.6, 7]) { box(0.1, 1.4, 1.6, 0x9fd4ff, X - 0.03, 2.0, dz, true); box(0.1, 1.4, 1.6, 0x9fd4ff, X - 0.03, 5.0, dz, true); }
  for (const dz of [0.4, 3.6]) box(0.1, 1.4, 1.2, 0x9fd4ff, X - 0.03, 5.0, dz, true);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 192; const x = cv.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1024, 192);
  x.fillStyle = '#e0457b'; x.fillRect(30, 40, 112, 112); x.fillStyle = '#fff'; x.fillRect(74, 56, 24, 80); x.fillRect(46, 84, 80, 24);
  x.fillStyle = '#c2185b'; x.font = '900 104px Inter, sans-serif'; x.fillText('MATERNIDADE', 170, 136);
  const sg = new T.Mesh(new T.PlaneGeometry(4.6, 0.86), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); sg.position.set(X - 2.22, 4.25, Z); sg.rotation.y = -PI / 2; g.add(sg);
  box(0.06, 0.9, 4.7, 0xffffff, X - 2.25, 4.25, Z);
  const L = new T.PointLight(0xffffff, 2.2, 12, 1.4); L.position.set(X - 2.5, 3.2, Z); g.add(L);
  FAC = g; return g;
}
const street = (c, tod = 'night', fac = true) => { c.env('street', { tod, cars: false }); facade(c).visible = fac; taxi(c, 'novo', 0xf6c21a, 0x1f4fa8); taxi(c, 'velho', 0x2e7d4f, 0xf2e6c0); };
const CURB = 7.4;           // x do táxi parado no meio-fio
const DRV = 0.6;            // motorista: lado +x local

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; street(c, 'night'); hideAll(c, ['valter']); const P = [CURB, 0, 0]; place(c, 'novo', P, 0); c.sfx('traffic', 0, 0.25);
  const tR = c.at('regra estranha');
  c.track('valter', [{ t: 0, p: [9.6, 0.12, 0.6], ry: 0.4, a: 'idle', e2: 'happy' }, { t: 1.2, p: [9.6, 0.12, 0.6], ry: 0.4, a: 'wave', e2: 'happy' }, { t: tR - 0.2, p: [9.6, 0.12, 0.6], ry: 0.4, a: 'think', e2: 'smirk' }]);
  c.frame('valter', { yaw: -0.2, d: 5.4, h: 1.6, up: 0.4, f: 48, to: { d: 4.4 } });
  big(c, '🚕 SEU VALTER', 'gold', 0.1, 1.8, 300, 60);
  big(c, '30 ANOS DE TÁXI', 'white', 1.8, tR - 0.1, 300, 58);
  if (t > tR) { st(c, 'UMA REGRA… ❓', tR, 300, 96); c.sfx('pop', tR, 0.5); }
};

SHOTS.s02 = (c) => {
  const t = c.t; street(c, 'day'); hideAll(c, ['valter', 'pai']); const P = [CURB, 0, 0]; place(c, 'novo', P, 0); const tN = c.at('nunca cobrava');
  const D = loc(P, 0, DRV, SEAT_Y, 0.35);
  c.track('valter', [{ t: 0, p: D, ry: 0.9, a: 'sit', e2: 'happy' }]);
  c.track('pai', [{ t: 0, p: [10.2, 0.12, -1.0], ry: -1.0, a: 'hold', hold: 'money', e2: 'happy' }, { t: tN + 0.6, p: [10.2, 0.12, -1.0], ry: -1.0, a: 'cheer', e2: 'surprised' }]);
  c.frame('valter', { yaw: -0.15, d: 5.0, h: 1.2, up: 0.3, f: 46 });
  big(c, '🏥 MATERNIDADE', 'blue', 0.1, tN - 0.1, 300, 60);
  if (t > tN) { st(c, 'R$ 0,00', tN, 300, 130, '#2ecc71'); c.sfx('ding', tN, 0.6); }
};

SHOTS.s03 = (c) => {
  const t = c.t; street(c, 'night', false); hideAll(c, ['julia']); belly(c); const tE = c.at('entrou'), tC = c.at('contrações');
  const stop = 0.9 + 0.0 * t; const zc = t < 1.6 ? lerp(-26, -6, ease.oo(t / 1.6)) : -6; const P = [CURB, 0, zc]; place(c, 'novo', P, 0, zc);
  c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 0, a: 'drive', e2: 'neutral' }]);
  c.track('julia', [{ t: 0, p: [10.2, 0.12, -1.2], ry: PI + 0.5, a: 'wave', e2: 'worried' }, { t: tE, p: [10.2, 0.12, -1.2], ry: PI + 0.5, a: 'hurt', e2: 'scared' }]);
  if (t < tC - 0.1) c.frame('julia', { yaw: -0.95, d: 5.6, h: 1.5, up: 0.4, f: 48, to: { d: 4.8 } });
  else { c.frame('julia', { yaw: -0.6, d: 4.2, h: 1.4, up: 0.3, f: 46 }); st(c, '🚨 CONTRAÇÕES!', tC, 300, 92, '#ff4d4d'); }
  c.sfx('engine', 0, 0.4); c.sfx('heartbeat', tC, 0.5);
};

SHOTS.s04 = (c) => {
  const t = c.t; street(c, 'night', false); hideAll(c, ['valter', 'julia']); belly(c); const tG = c.at('chegaram');
  if (t < tG - 0.1) {
    const zc = -260 + t * 16; const P = [4.2, 0, zc]; place(c, 'novo', P, 0, zc);
    c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 0, a: 'drive', e2: 'angry' }]);
    c.track('julia', [{ t: 0, p: loc(P, 0, -DRV, SEAT_Y, -1.35), ry: 0, a: 'sit', e2: 'scared' }]);
    const sh = Math.sin(t * 40) * 0.03; c.camSet([5.3, 2.6 + sh, zc + 6.5], [4.2, 2.0, zc - 0.5], 48);
    c.ui(`<div class="abs" style="left:0;right:0;top:0;bottom:0;background:repeating-linear-gradient(90deg,transparent 0 46px,rgba(255,255,255,${0.05 + 0.04 * Math.sin(t * 30)}) 46px 50px);mix-blend-mode:screen"></div>`);
    big(c, '💨 CORRE, SEU VALTER!', 'red', 0.3, tG - 0.1, 300, 56); c.sfx('engine', 0, 0.7); c.sfx('whoosh', 0.4, 0.5);
  } else {
    street(c, 'night', true); const P = [CURB, 0, 0]; place(c, 'novo', P, 0);
    c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 0, a: 'drive', e2: 'happy' }]);
    c.track('julia', [{ t: 0, p: loc(P, 0, -DRV, SEAT_Y, -1.35), ry: 0, a: 'sit', e2: 'happy' }]);
    c.cam([{ t: tG - 0.1, p: [2.6, 3.4, -7.5], l: [10.5, 2.4, 1.2], f: 56 }, { t: c.dur, p: [3.0, 3.3, -6.8], l: [10.5, 2.4, 1.2], f: 56 }]);
    st(c, 'CHEGAMOS! ✅', tG, 300, 100, '#2ecc71'); c.sfx('tada', tG, 0.5);
  }
};

const ARR = (c) => { street(c, 'night', true); belly(c); const P = [CURB, 0, 0]; place(c, 'novo', P, 0); return P; };
SHOTS.s05 = (c) => {
  const t = c.t; const P = ARR(c); hideAll(c, ['valter', 'julia', 'enf']); const tN = c.at('Nada');
  c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 1.0, a: 'sit', e2: 'happy' }]);
  c.track('julia', [{ t: 0, p: [9.9, 0.12, -0.9], ry: -0.6, a: 'hurt', e2: 'worried' }]);
  c.track('enf', [{ t: 0, p: [13.3, 0.12, 2.6], ry: -PI / 2 - 0.4, a: 'wave', e2: 'happy' }]);
  if (t < tN - 0.1) { c.frame('julia', { yaw: 0.7, d: 3.9, h: 1.45, up: 0.3, f: 46 }); c.bubble(c.CH.julia, 'Quanto deu, moço?', 0.1, tN - 0.1, [0, 2.6, 0]); }
  else { c.frame('valter', { yaw: -0.15, d: 5.0, h: 1.2, up: 0.3, f: 46 }); st(c, 'NADA. 🙂', tN, 300, 104); c.sfx('pop', tN, 0.5); }
};

SHOTS.s06 = (c) => {
  const t = c.t; const P = ARR(c); hideAll(c, ['valter', 'julia', 'enf']); const tP = c.at('Por um taxista'), tA = c.at('cinquenta');
  c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 1.0, a: 'sit', e2: 'happy' }]);
  c.track('julia', [{ t: 0, p: [9.9, 0.12, -0.9], ry: -0.6, a: 'idle', e2: 'surprised' }]);
  c.track('enf', [{ t: 0, p: [13.3, 0.12, 2.6], ry: -PI / 2 - 0.4, a: 'idle', e2: 'neutral' }]);
  if (t < tP - 0.1) { c.frame('julia', { yaw: 0.7, d: 3.9, h: 1.45, up: 0.3, f: 46 }); c.bubble(c.CH.julia, 'Paga? Por quem?', 0.05, tP - 0.1, [0, 2.6, 0]); }
  else { c.frame('valter', { yaw: -0.15, d: 5.0, h: 1.2, up: 0.3, f: 46 }); if (t > tA) { st(c, '52 ANOS ATRÁS', tA, 300, 90); c.sfx('riser', tA, 0.4); } }
};

let BABY = null;
const baby = (c) => { if (BABY) return BABY; const T = c.THREE; const g = new T.Group(); const bl = new T.Mesh(new T.CapsuleGeometry(0.17, 0.32, 6, 12), new T.MeshLambertMaterial({ color: 0xbfe3ff })); bl.rotation.z = PI / 2 - 0.3; g.add(bl);
  const hd = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), new T.MeshLambertMaterial({ color: 0xe0b080 })); hd.position.set(0.3, 0.1, 0.04); g.add(hd); c.ENV.street.g.add(g); BABY = g; return g; };
SHOTS.s07 = (c) => {
  const t = c.t; street(c, 'day', false); hideAll(c, ['mae74', 'tax74']); const P = [CURB, 0, -40]; place(c, 'velho', P, 0); c.sfx('page', 0, 0.6);
  const tB = c.at('banco de trás'), tN = c.at('não cobrou');
  c.track('mae74', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, -1.35), ry: 0.9, a: 'sit', e2: 'tired' }, { t: tB + 0.4, p: loc(P, 0, DRV, SEAT_Y, -1.35), ry: 0.9, a: 'sit', e2: 'happy' }]);
  c.track('tax74', [{ t: 0, p: [9.7, 0.12, -42.5], ry: -1.0, a: 'clap', e2: 'happy' }, { t: tN - 0.1, p: [9.7, 0.12, -42.5], ry: 0.6, a: 'wave', e2: 'happy' }]);
  if (t < tN - 0.1) c.cam([{ t: 0, p: [11.6, 2.8, -38.4], l: [8.2, 1.9, -41.5], f: 46 }, { t: tN, p: [11.2, 2.7, -38.8], l: [8.2, 1.9, -41.5], f: 46 }]);
  else c.frame('tax74', { yaw: 0, d: 5.0, h: 1.95, up: 0.2, f: 46 });
  const bb = baby(c); bb.visible = true; const BP = loc(P, 0, DRV, SEAT_Y, -1.35); bb.position.set(BP[0] + 0.78 * 0.42, SEAT_Y + 1.1, BP[2] + 0.62 * 0.42); bb.rotation.y = 0.9;
  sepia(c, '1974');
  if (t > tN) { st(c, 'R$ 0,00', tN, 330, 120, '#2ecc71'); c.sfx('ding', tN, 0.5); }
};

SHOTS.s08 = (c) => {
  const t = c.t; const P = ARR(c); hideAll(c, ['valter', 'julia']); const tE = c.at('era eu'), tT = c.at('passando o troco');
  c.track('valter', [{ t: 0, p: loc(P, 0, DRV, SEAT_Y, 0.35), ry: 1.0, a: 'sit', e2: t < tT ? 'happy' : 'smirk' }]);
  c.track('julia', [{ t: 0, p: [9.9, 0.12, -0.9], ry: -0.6, a: 'idle', e2: 'cry' }]);
  if (t < tT - 0.1) { c.frame('valter', { yaw: -0.15, d: 5.0, h: 1.2, up: 0.3, f: 46 , to: { d: 3.8 }, t1: tT }); if (t > 0.1) st(c, 'AQUELE BEBÊ<br>ERA EU', 0.1, 250, 84); c.sfx('aww', 0.3, 0.5); }
  else { c.frame('julia', { yaw: 0.7, d: 3.9, h: 1.45, up: 0.3, f: 46 }); big(c, '💛 TROCO PRA FRENTE', 'gold', tT, c.dur, 300, 58); }
};

const chat = (c, rows, o = {}) => {
  const t = c.t; const t0 = o.t0 ?? 0; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); const bz = o.buzz ? Math.sin(t * 60) * 10 * clamp(1 - (t - t0) / 0.6) : 0;
  let h = `<div class="abs" style="left:150px;right:150px;top:80px;height:400px;border-radius:44px;background:#0f1218;border:8px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;opacity:${k};transform:translateX(${bz}px) scale(${0.88 + 0.12 * k})">
   <div style="display:flex;align-items:center;gap:16px;padding:18px 26px;background:#1b2230;color:#fff;font-weight:900;font-size:34px"><div style="width:54px;height:54px;border-radius:50%;background:#f4a3c0;display:flex;align-items:center;justify-content:center;font-size:32px">📞</div>Júlia (da corrida)<span style="margin-left:auto;font-size:24px;color:#6fe08f">em chamada</span></div>
   <div style="padding:16px 22px;display:flex;flex-direction:column;gap:14px">`;
  for (const r of rows) { if (t < r.t) continue; const a = ease.oo(prog(t, r.t, r.t + 0.2)); h += `<div style="align-self:flex-start;max-width:86%;padding:12px 20px;border-radius:22px;font-weight:800;font-size:${r.fs ?? 34}px;line-height:1.2;background:#f4f4f4;color:#111;opacity:${a};transform:translateY(${(1 - a) * 20}px)">${r.txt}</div>`; }
  c.ui(h + '</div></div>');
};
SHOTS.s09 = (c) => {
  const t = c.t; street(c, 'day', false); hideAll(c, ['valter']); const P = [CURB, 0, 0]; place(c, 'novo', P, 0); const tV = c.at('Valter');
  c.track('valter', [{ t: 0, p: [9.6, 0.12, 0.8], ry: 0.5, a: 'phone', hold: 'phone', e2: 'happy' }, { t: tV, p: [9.6, 0.12, 0.8], ry: 0.5, a: 'phone', hold: 'phone', e2: 'cry' }]);
  c.frame('valter', { yaw: -0.15, d: 5.4, h: 1.95, up: 0.1, f: 46, to: { d: 4.8 } });
  c.sfx('phone', 0.05, 0.5);
  chat(c, [{ t: 0.5, txt: 'Seu Valter! Nasceu! 👶 3,2 kg' }, { t: Math.max(0.9, tV - 1.6), txt: 'O nome dele é…' }, { t: tV, txt: '💛 <b>VALTER</b> 💛', fs: 52 }], { t0: 0.05, buzz: 1 });
  if (t > tV) c.sfx('aww', tV, 0.6);
};
