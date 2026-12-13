// SHORT: "O motorista parava o ônibus num ponto vazio todo dia…" — Roblox, 1080x1920.
// Rua = `street` (calçada x 9..15, y=0.12). Desenhado aqui:
//  - ponto de ônibus: abrigo com banco em x≈13, z −1.5..1.5; placa em (9.9, ·, −2.2). Paçoca (prop 'dog') sentado em (10.3, ·, 0.2).
//  - ônibus (bus) com frente pra −z, centro em (BX, 0, BZ); porta dupla no lado +x (local z −5.3..−4.3);
//    motorista em local (−0.75, ·, −4.4); bancos a x=±0.85, fileiras local z = −3.6 + k (k=0..8); piso y=0.95.
//    Com BZ=4.8, a porta fica em z=0 (de frente pro Paçoca).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  moacir: { shirt: 0x8fc1e8, pants: 0x27324a, skin: 'brown', hair: 'short', hairColor: 0x9a9a9a, beard: 0x9a9a9a, sleeves: 'short', hat: 'cap', hatColor: 0x27324a, logo: '207' },
  marli: { female: true, shirt: 0xb48ad8, pants: 0x4a3f6b, skin: 'light', hair: 'bun', hairColor: 0xdedede, sleeves: 'long', glasses: true },
  ze: { shirt: 0xf2f2f2, pants: 0x2b2d42, skin: 'light', hair: 'short', hairColor: 0x3a2412, sleeves: 'long', tie: 0xc0392b },
  ana: { female: true, shirt: 0xf2994a, pants: 0x2f5d9e, skin: 'dark', hair: 'curly', hairColor: 0x1a1008, sleeves: 'short' },
  rui: { shirt: 0x2e9d5a, pants: 0x3a3a48, skin: 'tan', hair: 'spiky', hairColor: 0x1a1008, sleeves: 'short', hat: 'cap', hatColor: 0xd62828 },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

const S = 1.35;                                  // escala do ônibus (Roblox é grande)
const BX = 7.0, BZ = 4.8 * S, FLOOR = 0.95;
const FLW = FLOOR * S;                           // piso no mundo
const SIT = (FLOOR + 0.48) * S - 0.17;           // y do Roblox sentado no banco do ônibus
const W = (lx, ly, lz) => [BX + lx * S, ly, BZ + lz * S];   // local (x,z) -> mundo; y já em mundo
const seat = (side, k) => W(side * 0.85, SIT, -3.6 + k + 0.08);
const DRV = W(-0.75, SIT, -4.4);
const HEAD = (p, dy = 1.15) => [p[0], p[1] + dy, p[2]];
const CAM_DRV = (c, t0 = 0) => c.cam([{ t: t0, p: W(0.75, SIT + 1.3, -5.8), l: HEAD(DRV, 1.05), f: 50 }, { t: c.dur, p: W(0.7, SIT + 1.28, -5.65), l: HEAD(DRV, 1.05), f: 48 }]);
const CAM_DOOR = (c, t0 = 0) => c.cam([{ t: t0, p: [8.55, 0.95, 0.35], l: [10.3, 0.7, 0.2], f: 48 }, { t: c.dur, p: [8.7, 0.92, 0.3], l: [10.3, 0.7, 0.2], f: 46 }]);
const CAM_OUT = (c, t0 = 0) => c.cam([{ t: t0, p: [12.8, 1.7, -3.2], l: [9.2, 1.5, 0.6], f: 50 }, { t: c.dur, p: [12.5, 1.65, -2.9], l: [9.2, 1.5, 0.6], f: 48 }]);
const DOG = [10.3, 0.12, 0.2];
const MS = 1.25;                                 // escala do Paçoca

// ---------- ônibus ----------
let BUS = null;
function mkBus(T) {
  const g = new T.Group();
  const box = (w, h, d, cl, x, y, z, o = {}) => { const mat = o.basic ? new T.MeshBasicMaterial({ color: cl }) : new T.MeshLambertMaterial({ color: cl }); if (o.op) { mat.transparent = true; mat.opacity = o.op; mat.depthWrite = false; } const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); (o.g || g).add(m); return m; };
  const WHITE = 0xf4f4f4, BLUE = 0x1f5fae, YEL = 0xffc928;
  box(2.6, 0.22, 12, 0x6b6f75, 0, FLOOR - 0.11, 0);                     // piso
  box(2.5, 0.5, 11.6, 0x2a2a2a, 0, 0.55, 0);                            // chassi
  // laterais baixas (y 0.4..1.5); lado +x com vão da porta (z −5.3..−4.3)
  box(0.1, 1.1, 12, WHITE, -1.3, 0.95, 0);
  box(0.1, 1.1, 10.7, WHITE, 1.3, 0.95, 0.65); box(0.1, 1.1, 0.7, WHITE, 1.3, 0.95, -5.65);
  for (const [sx, L, z0] of [[-1, 12.02, 0], [1, 10.7, 0.65], [1, 0.7, -5.65]]) { box(0.12, 0.22, L, BLUE, sx * 1.31, 1.25, z0); box(0.12, 0.1, L, YEL, sx * 1.31, 1.08, z0); }
  // faixa das janelas: colunas + vidro + faixa de cima
  for (const sx of [-1, 1]) {
    for (let z = -6; z <= 6.01; z += 1.5) { if (sx > 0 && z > -5.4 && z < -4.2) continue; box(0.12, 1.15, 0.14, WHITE, sx * 1.3, 2.07, z); }
    box(0.04, 1.1, sx > 0 ? 10.6 : 12, 0xbfe3ff, sx * 1.28, 2.07, sx > 0 ? 0.7 : 0, { op: 0.12 });
    box(0.1, 0.55, 12, WHITE, sx * 1.3, 2.93, 0);
  }
  box(2.7, 0.12, 12.1, 0xe6e6e6, 0, 3.25, 0);                           // teto
  box(1.4, 0.3, 2.0, 0xd0d0d0, 0, 3.45, 1.5);                           // ar-condicionado
  // traseira
  box(2.6, 2.4, 0.1, WHITE, 0, 2.05, 6); box(2.0, 0.8, 0.05, 0x223344, 0, 2.3, 6.03);
  for (const sx of [-1, 1]) box(0.3, 0.2, 0.06, 0xff2020, sx * 1.0, 1.0, 6.05, { basic: true });
  // frente
  box(2.6, 1.1, 0.1, WHITE, 0, 0.95, -6); box(2.62, 0.22, 0.12, BLUE, 0, 1.25, -6.02);
  box(2.5, 1.2, 0.04, 0xbfe3ff, 0, 2.1, -6.02, { op: 0.2 });           // para-brisa
  for (const sx of [-1, 1]) { box(0.12, 1.25, 0.12, WHITE, sx * 1.27, 2.1, -6.0); box(0.4, 0.18, 0.06, 0xfff4c2, sx * 0.9, 0.85, -6.07, { basic: true }); }
  box(2.6, 0.55, 0.12, 0x111111, 0, 2.93, -6.0);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const x = cv.getContext('2d'); x.fillStyle = '#111'; x.fillRect(0, 0, 512, 96); x.fillStyle = '#ffb020'; x.font = '900 64px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('207  CENTRO', 256, 72);
  const sg = new T.Mesh(new T.PlaneGeometry(2.3, 0.42), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); sg.position.set(0, 2.93, -6.07); sg.rotation.y = PI; g.add(sg);
  // porta (2 folhas que deslizam por fora)
  const doorL = box(0.06, 2.0, 0.5, 0xdfe7ee, 1.36, 1.95, -5.05); const doorR = box(0.06, 2.0, 0.5, 0xdfe7ee, 1.36, 1.95, -4.55);
  for (const d of [doorL, doorR]) { const gl = box(0.02, 1.3, 0.36, 0x9fd4ff, 0.04, 0.15, 0, { op: 0.35, g: d }); }
  box(0.6, 0.25, 1.0, 0x55595e, 1.0, 0.6, -4.8);                         // degrau
  // motorista: banco, volante, painel
  box(0.6, 0.12, 0.55, 0x2a2a2a, -0.75, FLOOR + 0.42, -4.4); box(0.6, 0.75, 0.12, 0x2a2a2a, -0.75, FLOOR + 0.85, -4.1);
  box(1.3, 0.5, 0.5, 0x333333, -0.6, FLOOR + 0.7, -5.65);
  const wh = new T.Mesh(new T.TorusGeometry(0.25, 0.04, 8, 22), new T.MeshLambertMaterial({ color: 0x111111 })); wh.position.set(-0.75, FLOOR + 0.95, -5.15); wh.rotation.x = -1.0; g.add(wh);
  // bancos
  const SEATC = [0x2a4f8a, 0x2a4f8a];
  for (const sx of [-1, 1]) for (let k = 0; k < 9; k++) { const z = -3.6 + k; box(0.75, 0.12, 0.5, SEATC[0], sx * 0.85, FLOOR + 0.42, z); box(0.75, 0.7, 0.1, SEATC[1], sx * 0.85, FLOOR + 0.8, z + 0.28); box(0.06, 0.42, 0.06, 0x888888, sx * 0.85, FLOOR + 0.21, z); }
  for (const sx of [-1, 1]) box(0.05, 0.05, 9.5, 0xcfcfcf, sx * 0.45, 2.85, 1.0);
  // rodas
  g.userData.wheels = [];
  for (const [wx, wz] of [[-1.2, -3.8], [1.2, -3.8], [-1.2, 3.8], [1.2, 3.8]]) { const w = new T.Group(); w.position.set(wx, 0.5, wz); const t = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.35, 20), new T.MeshLambertMaterial({ color: 0x151515 })); t.rotation.z = PI / 2; w.add(t); const h = new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 0.37, 12), new T.MeshLambertMaterial({ color: 0xc7ccd1 })); h.rotation.z = PI / 2; w.add(h); box(0.38, 0.06, 0.4, 0x999999, 0, 0, 0, { g: w }); g.add(w); g.userData.wheels.push(w); }
  const L = new T.PointLight(0xfff2d8, 1.4, 9, 1.4); L.position.set(0, 2.9, 0); g.add(L);
  g.userData.doors = [doorL, doorR];
  return g;
}
const bus = (c, z = BZ, door = 0, dist = 0) => {
  if (!BUS) { BUS = mkBus(c.THREE); c.ENV.street.g.add(BUS); }
  BUS.scale.setScalar(S); BUS.position.set(BX, 0, z); const [dl, dr] = BUS.userData.doors; dl.position.z = -5.05 - 0.5 * door; dr.position.z = -4.55 + 0.5 * door;
  for (const w of BUS.userData.wheels) w.rotation.x = -dist / (0.5 * S); return BUS;
};

// ---------- ponto de ônibus ----------
let STOP = null;
function mkStop(c) {
  if (STOP) return STOP; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, cl, x, y, z, o = {}) => { const mat = o.basic ? new T.MeshBasicMaterial({ color: cl }) : new T.MeshLambertMaterial({ color: cl }); if (o.op) { mat.transparent = true; mat.opacity = o.op; mat.depthWrite = false; } const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); g.add(m); return m; };
  box(0.12, 2.6, 3.4, 0x9fd4ff, 13.9, 1.42, 0, { op: 0.3 }); box(0.16, 0.16, 3.4, 0x555a60, 13.9, 2.7, 0);
  for (const z of [-1.65, 1.65]) box(0.12, 2.8, 0.12, 0x555a60, 13.9, 1.5, z);
  box(1.8, 0.1, 3.8, 0x2f6fb5, 13.2, 2.85, 0);
  box(0.5, 0.08, 2.6, 0x8a5a2b, 13.4, 0.62, 0); box(0.08, 0.5, 2.6, 0x8a5a2b, 13.65, 0.9, 0); for (const z of [-1.1, 1.1]) box(0.08, 0.5, 0.08, 0x444444, 13.4, 0.37, z);
  // placa
  box(0.08, 2.6, 0.08, 0x555a60, 9.9, 1.4, -2.2);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#1f5fae'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff'; x.font = '900 150px Inter'; x.textAlign = 'center'; x.fillText('🚌', 128, 170); x.font = '900 44px Inter'; x.fillText('PONTO', 128, 240);
  const tx = new T.CanvasTexture(cv); for (const s of [1, -1]) { const p = new T.Mesh(new T.PlaneGeometry(0.7, 0.7), new T.MeshBasicMaterial({ map: tx })); p.position.set(9.9, 2.5, -2.2 + s * 0.05); p.rotation.y = s > 0 ? 0 : PI; g.add(p); }
  // potinho de água do Paçoca
  const bowl = new T.Mesh(new T.CylinderGeometry(0.16, 0.12, 0.1, 16), new T.MeshLambertMaterial({ color: 0xd62828 })); bowl.position.set(11.4, 0.17, 1.0); g.add(bowl);
  STOP = g; return g;
}

// Paçoca: prop 'dog' (olha +z com ry=0). pitch<0 = cabeça erguida (sentado).
const dog = (c, p, ry, pitch = -0.3, hop = 0, s = MS) => { const d = c.prop('dog', { p: [p[0], p[1] + 0.28 * s + hop, p[2]], s }); d.rotation.order = 'YXZ'; d.rotation.set(pitch, ry, 0); return d; };
const wag = (t) => 0.06 * Math.sin(t * 14);

const street = (c, tod = 'dawn') => { c.env('street', { tod, cars: false }); mkStop(c); };
const tint = (c, col = 'rgba(255,190,110,.22)') => c.ui(`<div class="abs" style="left:0;top:0;width:1080px;height:1920px;background:${col};pointer-events:none"></div>`);
const passengers = (c, list) => { list.forEach(([i, side, k, a], j) => c.mini(i, { p: seat(side, k), ry: PI, a: a || 'sit', e: 'neutral' })); };
const BG = [[0, 1, 2], [1, -1, 3], [2, 1, 4], [3, -1, 5], [4, 1, 6], [5, -1, 7], [6, 1, 8], [7, 1, 5]];

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; street(c); hideAll(c, ['moacir']); const tN = c.at('ninguém subia');
  const tStop = Math.min(3.0, tN - 0.3); const u = ease.oo(clamp(t / tStop)); const z = lerp(50, BZ, u); bus(c, z, clamp((t - tStop) / 0.6), (50 - z));
  c.track('moacir', [{ t: 0, p: [DRV[0], SIT, z - 4.4 * S], ry: PI, a: 'sit', e2: 'neutral' }]);
  dog(c, [60, -5, 60], 0);
  if (t < tN - 0.1) { c.camSet([12.8, 1.4, -8.5], [BX, 2.2, z - 4], 46); big(c, '🕖 TODO DIA · 7H', 'gold', 0.2, tN - 0.1, 300, 58); c.sfx('engine', 0.0, 0.4); }
  else { c.camSet([13.2, 1.5, 4.2], [9.6, 0.9, -0.8], 50); st(c, '🚏 PONTO VAZIO?', tN, 300, 92, '#ffe066'); c.sfx('door', tStop, 0.4); }
};

SHOTS.s02 = (c) => {
  const t = c.t; street(c); bus(c, BZ, 1); hideAll(c, ['moacir', 'ze', 'ana']); dog(c, DOG, -PI / 2, -0.3);
  const tM = c.at('motorista');
  const ZE = W(0.05, FLW, -1.2);
  c.track('moacir', [{ t: 0, p: DRV, ry: PI, a: 'sit', e2: 'neutral' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: PI, a: 'idle', e2: 'angry' }, { t: tM, p: ZE, ry: PI, a: 'shout', e2: 'angry' }]);
  c.track('ana', [{ t: 0, p: seat(1, 1), ry: PI, a: 'sit', e2: 'deadpan' }, { t: tM + 0.3, p: seat(1, 1), ry: PI - 0.3, a: 'sit', e2: 'angry' }]);
  passengers(c, BG.slice(2));
  c.cam([{ t: 0, p: W(0.35, FLW + 2.2, -5.75), l: W(0.05, FLW + 1.75, -1.2), f: 52 }, { t: c.dur, p: W(0.3, FLW + 2.15, -5.5), l: W(0.05, FLW + 1.75, -1.2), f: 50 }]);
  if (t > tM) st(c, '😤 “NÃO TEM NINGUÉM!”', tM + 0.1, 300, 76, '#ff6b6b');
  else big(c, '🗣️ TODO DIA A MESMA BRIGA', 'white', 0.2, tM - 0.1, 300, 50);
};

SHOTS.s03 = (c) => {
  const t = c.t; street(c); bus(c, BZ, 1); hideAll(c, ['moacir']); const tC = c.at('cachorro caramelo');
  c.track('moacir', [{ t: 0, p: DRV, ry: PI, a: 'sit', e2: 'neutral' }]);
  dog(c, DOG, -PI / 2 + 0.25 * Math.sin(t * 1.3), -0.3 + wag(t) * (t > tC ? 1 : 0));
  if (t < tC - 0.1) c.cam([{ t: 0, p: [12.4, 1.1, -2.6], l: [10.3, 0.7, 0.2], f: 50 }, { t: tC, p: [12.1, 1.05, -2.3], l: [10.3, 0.7, 0.2], f: 48 }]);
  else { c.cam([{ t: 0, p: [8.6, 0.85, 1.9], l: [10.3, 0.65, 0.15], f: 46 }, { t: c.dur, p: [8.8, 0.8, 1.7], l: [10.3, 0.65, 0.15], f: 44 }]); st(c, '🐕 CARAMELO', tC + 0.1, 300, 100, '#ffb347'); }
};

SHOTS.s04 = (c) => {
  const t = c.t; street(c); hideAll(c, ['moacir']); const tO = c.at('olhava'), tH = c.at('hoje ainda');
  bus(c, BZ, clamp(t / 0.6)); dog(c, DOG, -PI / 2 + (t > tO ? 0.1 : 0), t > tO ? -0.15 : -0.3, t > tO && t < tO + 0.4 ? 0.1 * Math.sin((t - tO) * 8) : 0);
  c.track('moacir', [{ t: 0, p: DRV, ry: PI, a: 'sit', e2: 'neutral' }, { t: tO - 0.3, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy' }, { t: tH, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'sad', hold: 'bread', over: { rsx: -1.2, rel: 0.4 } }]);
  passengers(c, BG);
  if (t < tO - 0.1) { CAM_OUT(c); c.sfx('door', 0.0, 0.5); }
  else if (t < tH - 0.1) CAM_DOOR(c, tO - 0.1);
  else { CAM_DRV(c, tH - 0.1); big(c, '🦴 “HOJE AINDA NÃO…”', 'white', tH + 0.1, c.dur, 300, 54); }
};

SHOTS.s05 = (c) => {
  const t = c.t; const tA = c.at('Até que'), tH = c.at('hospital');
  if (t < tA - 0.1) {
    street(c, 'day'); bus(c, -200); hideAll(c, ['marli']); tint(c);
    c.track('marli', [{ t: 0, p: [11.1, 0.12, 0.4], ry: -PI / 2 - 0.3, a: 'crouch', e2: 'happy', over: { rsx: -1.0, rel: 0.3 } }]);
    dog(c, [10.1, 0.12, 0.2], PI / 2 - 0.3, -0.35, Math.abs(Math.sin(t * 6)) * 0.06);
    c.cam([{ t: 0, p: [7.6, 1.7, 3.8], l: [10.6, 1.0, 0.3], f: 46 }, { t: tA, p: [7.9, 1.65, 3.5], l: [10.6, 1.0, 0.3], f: 44 }]);
    big(c, '🎞️ ANTES', 'white', 0.1, tA - 0.1, 300, 56); big(c, '👵 DONA MARLI', 'gold', 0.6, tA - 0.1, 420, 54);
  } else {
    c.env('hospital', { day: true }); hideAll(c, ['marli']);
    c.track('marli', [{ t: 0, p: [26, 0.93, -1.62], ry: 0, rx: -PI / 2, a: 'lie', e2: 'tired' }, { t: tH + 0.3, p: [26, 0.93, -1.62], ry: 0, rx: -PI / 2, a: 'lie', e2: 'sad' }]);
    c.cam([{ t: tA - 0.1, p: [25.0, 3.3, -0.7], l: [26, 1.0, -2.9], f: 46 }, { t: c.dur, p: [25.2, 3.2, -0.9], l: [26, 1.0, -2.9], f: 44 }]);
    if (t > tH) st(c, '🏥 HOSPITAL', tH, 300, 96, '#ff6b6b'); else big(c, '📅 3 MESES ATRÁS', 'white', tA, tH, 300, 56);
  }
};

SHOTS.s06 = (c) => {
  const t = c.t; const tE = c.at('E o motorista');
  if (t < tE - 0.1) {
    street(c, t < tE * 0.5 ? 'gray' : 'dusk'); bus(c, -200); hideAll(c, []);
    dog(c, DOG, -PI / 2, -0.25);
    c.cam([{ t: 0, p: [12.8, 1.0, 3.6], l: [10.3, 0.6, 0.1], f: 48 }, { t: tE, p: [12.5, 0.95, 3.1], l: [10.3, 0.6, 0.1], f: 46 }]);
    const n = Math.floor(lerp(12, 90, clamp(t / (tE - 0.3)))); big(c, `🗓️ DIA ${n}`, 'white', 0.1, tE - 0.1, 300, 64);
  } else {
    street(c, 'dawn'); bus(c, BZ, 1); hideAll(c, ['moacir']); passengers(c, BG);
    dog(c, DOG, -PI / 2 + 0.2, -0.2);
    c.track('moacir', [{ t: 0, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy', over: { rsx: -2.4, rel: 0.2 } }]);
    CAM_DRV(c, tE - 0.1);
    big(c, '🚌 TODO SANTO DIA', 'gold', tE + 0.2, c.dur, 300, 56);
  }
};

SHOTS.s07 = (c) => {
  const t = c.t; street(c); hideAll(c, ['moacir', 'marli']); const tS = c.at('hoje sim');
  bus(c, BZ, clamp(t / 0.6)); passengers(c, BG);
  c.track('marli', [{ t: 0, p: seat(1, 0), ry: PI, a: 'sit', e2: 'happy' }]);
  c.track('moacir', [{ t: 0, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'neutral' }, { t: tS, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy', over: { rsx: -2.6, rel: 0.1 } }]);
  dog(c, DOG, -PI / 2, t > tS ? -0.1 : -0.25, t > tS ? Math.abs(Math.sin(t * 9)) * 0.1 : 0);
  if (t < tS - 0.1) { CAM_OUT(c); c.sfx('door', 0.0, 0.5); big(c, '📅 SEGUNDA-FEIRA', 'white', 0.2, tS - 0.1, 300, 56); }
  else { CAM_DRV(c, tS - 0.1); st(c, '😁 “HOJE SIM!”', tS, 300, 100, '#7dff9a'); c.sfx('ding', tS, 0.5); }
};

const CAM_MARLI = (c, t0 = 0, t1) => { const M = seat(1, 0); c.cam([{ t: t0, p: W(0.1, SIT + 1.35, -5.7), l: HEAD(M, 0.95), f: 50 }, { t: t1 ?? c.dur, p: W(0.15, SIT + 1.3, -5.45), l: HEAD(M, 0.95), f: 48 }]); };
SHOTS.s08 = (c) => {
  const t = c.t; street(c); bus(c, BZ, 1); hideAll(c, ['moacir', 'marli']); passengers(c, BG); const tM = c.at('Dona Marli');
  c.track('moacir', [{ t: 0, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy' }]);
  c.track('marli', [{ t: 0, p: seat(1, 0), ry: PI + 0.3, a: 'sit', e2: 'happy' }, { t: tM, p: seat(1, 0), ry: PI + 0.4, a: 'sit', e2: 'cry', over: { lsx: -1.6, rsx: -1.6, lel: 0.3, rel: 0.3 } }]);
  dog(c, DOG, -PI / 2 + 0.3, -0.1, Math.abs(Math.sin(t * 9)) * 0.08);
  if (t < tM - 0.1) { CAM_DOOR(c); big(c, '🏠 VOLTANDO PRA CASA', 'white', 0.2, tM - 0.1, 300, 52); }
  else { CAM_MARLI(c, tM - 0.1); st(c, '👵 DONA MARLI', tM, 300, 96, '#ffe066'); }
};

SHOTS.s09 = (c) => {
  const t = c.t; street(c); bus(c, BZ, 1); hideAll(c, ['moacir', 'marli', 'ze', 'ana', 'rui']); const tA = c.at('aplaudiu');
  const M = seat(1, 0);
  c.track('marli', [{ t: 0, p: M, ry: PI + 0.4, a: 'sit', e2: 'cry', over: { lsx: -1.6, rsx: -1.6, lel: 0.3, rel: 0.3 } }, { t: 1.1, p: M, ry: PI + 0.3, a: 'sit', e2: 'happy', over: { lsx: -1.3, rsx: -1.3, lel: 1.4, rel: 1.4, lsz: 0.4, rsz: -0.4 } }]);
  // pulo: do ponto, pela porta, até o colo
  const u = ease.io(clamp(t / 1.1)); const P0 = DOG, P1 = [M[0] - 0.05, M[1] + 0.35, M[2] - 0.6];
  const dp = [lerp(P0[0], P1[0], u), lerp(P0[1], P1[1], u) + Math.sin(u * PI) * 1.0, lerp(P0[2], P1[2], u)];
  dog(c, dp, u < 1 ? -PI / 2 - 0.5 : PI - 0.3, u < 1 ? -0.4 : -0.5 + wag(t), 0, MS);
  c.track('moacir', [{ t: 0, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy' }, { t: tA, p: DRV, ry: PI / 2 + 0.5, a: 'sit', e2: 'happy', over: { rsx: -2.6, rel: 0.1 } }]);
  const CL = (tt) => ({ lsx: -1.4, rsx: -1.4, lsz: 0.5 - 0.35 * Math.abs(Math.sin(tt * 12)), rsz: -0.5 + 0.35 * Math.abs(Math.sin(tt * 12)), lel: 0.8, rel: 0.8 });
  c.track('ze', [{ t: 0, p: seat(1, 2), ry: PI, a: 'sit', e2: 'surprised' }, { t: tA, p: seat(1, 2), ry: PI, a: 'sit', e2: 'happy', over: CL(t) }]);
  c.track('ana', [{ t: 0, p: seat(-1, 1), ry: PI, a: 'sit', e2: 'surprised' }, { t: tA, p: seat(-1, 1), ry: PI, a: 'sit', e2: 'happy', over: CL(t + 0.1) }]);
  c.track('rui', [{ t: 0, p: seat(-1, 3), ry: PI, a: 'sit', e2: 'surprised' }, { t: tA + 0.2, p: seat(-1, 3), ry: PI, a: 'sit', e2: 'happy', over: { lsx: -2.9, rsx: -2.9 } }]);
  passengers(c, BG.slice(3));
  if (t < tA - 0.1) CAM_MARLI(c, 0, tA);
  else { c.cam([{ t: 0, p: W(0.1, FLW + 2.75, -5.8), l: W(0.2, FLW + 0.9, -0.8), f: 62 }, { t: c.dur, p: W(0.1, FLW + 2.7, -5.6), l: W(0.2, FLW + 0.9, -0.8), f: 60 }]); st(c, '👏 ❤️ 👏', tA, 300, 120, '#ff8fab'); c.sfx('cheer', tA, 0.5); }
};
