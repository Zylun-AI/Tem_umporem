// SHORT: "Toda vez que chovia, aparecia um guarda-chuva no ponto de ônibus…" — Roblox, 1080x1920.
// Rua = `street` (calçada x 9..15, y=0.12). Desenhado aqui:
//  - ponto de ônibus (cópia do short de 13/12): vidro em x=13.9, z −1.7..1.7, banco x≈13.4, teto y≈2.85 (x 12.3..14.1).
//    Guarda-chuvas fechados pendurados na borda do teto (x=12.5, z = HOOKS) e bilhete colado no vidro (x=13.83, z=−0.9).
//  - banca de jornal (esconderijo da Clara) em (11.4, ·, 6.0).
//  - chuva (`rain(c, k)`) = riscos em volta da câmera; guarda-chuva aberto na mão: `umb(c, nome, cor)` (usa a mão de verdade).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  clara: { female: true, shirt: 0xf4f1ea, pants: 0x2b2d42, skin: 'brown', hair: 'pony', hairColor: 0x1a1008, sleeves: 'long', vest: 0x3d5a80, faces: { happy: 'friendly-smile' } },
  abel: { shirt: 0x8d6e63, pants: 0x4a4e69, skin: 'light', hair: 'short', hairColor: 0xdedede, beard: 0xdedede, hat: 'fedora', hatColor: 0x3a3a48, sleeves: 'long', glasses: true, faces: { happy: 'joyful-smile' } },
  abelj: { shirt: 0xf2f2f2, pants: 0x3a3a48, skin: 'light', hair: 'short', hairColor: 0x3a2412, sleeves: 'long', tie: 0x2f4f8f },
  moco: { shirt: 0x6b4f3a, pants: 0x2b2b38, skin: 'tan', hair: 'short', hairColor: 0x1a1008, hat: 'fedora', hatColor: 0x222222, sleeves: 'long' },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const quote = (c, txt, t0, t1, y = 300) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); c.ui(`<div class="abs" style="left:70px;right:70px;top:${y - 90}px;padding:26px 30px;border-radius:26px;background:#fffaf0;border:6px solid #2b2d42;color:#2b2d42;font-size:54px;font-weight:900;text-align:center;line-height:1.15;box-shadow:0 14px 34px rgba(0,0,0,.4);opacity:${k};transform:scale(${0.85 + 0.15 * k})">${txt}</div>`); };
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>`);
const gloom = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;background:linear-gradient(rgba(40,60,90,.28),rgba(20,30,50,.18))"></div>`);

// ---------- ponto de ônibus ----------
const HOOKS = [-1.1, -0.55, 0, 0.55, 1.1];
let STOP = null;
function mkStop(c) {
  if (STOP) return STOP; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, cl, x, y, z, o = {}) => { const mat = o.basic ? new T.MeshBasicMaterial({ color: cl }) : new T.MeshLambertMaterial({ color: cl }); if (o.op) { mat.transparent = true; mat.opacity = o.op; mat.depthWrite = false; } const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); g.add(m); return m; };
  box(0.12, 2.6, 3.4, 0x9fd4ff, 13.9, 1.42, 0, { op: 0.3 }); box(0.16, 0.16, 3.4, 0x555a60, 13.9, 2.7, 0);
  for (const z of [-1.65, 1.65]) box(0.12, 2.8, 0.12, 0x555a60, 13.9, 1.5, z);
  box(1.8, 0.1, 3.8, 0x2f6fb5, 13.2, 2.85, 0);
  box(0.06, 0.06, 3.0, 0x444a50, 12.5, 2.76, 0);                     // barra dos ganchos
  box(0.5, 0.08, 2.6, 0x8a5a2b, 13.4, 0.62, 0); box(0.08, 0.5, 2.6, 0x8a5a2b, 13.65, 0.9, 0); for (const z of [-1.1, 1.1]) box(0.08, 0.5, 0.08, 0x444444, 13.4, 0.37, z);
  box(0.08, 2.6, 0.08, 0x555a60, 9.9, 1.4, -2.2);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = '#1f5fae'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff'; x.font = '900 150px Inter'; x.textAlign = 'center'; x.fillText('🚌', 128, 170); x.font = '900 44px Inter'; x.fillText('PONTO', 128, 240);
  const tx = new T.CanvasTexture(cv); for (const s of [1, -1]) { const p = new T.Mesh(new T.PlaneGeometry(0.7, 0.7), new T.MeshBasicMaterial({ map: tx })); p.position.set(9.9, 2.5, -2.2 + s * 0.05); p.rotation.y = s > 0 ? 0 : PI; g.add(p); }
  // bilhete no vidro
  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 200; const b = bc.getContext('2d'); b.fillStyle = '#fff8dc'; b.fillRect(0, 0, 256, 200); b.fillStyle = '#2b2d42'; b.textAlign = 'center'; b.font = '900 40px Inter'; b.fillText('PODE', 128, 52); b.fillText('LEVAR ☂', 128, 98); b.font = '700 24px Inter'; b.fillText('devolve quando', 128, 142); b.fillText('o sol voltar', 128, 172);
  const note = new T.Mesh(new T.PlaneGeometry(0.5, 0.39), new T.MeshBasicMaterial({ map: new T.CanvasTexture(bc) })); note.position.set(13.82, 1.6, -0.9); note.rotation.y = -PI / 2; g.add(note);
  // guarda-chuvas fechados pendurados
  const cols = [0xf4a261, 0x2a9d8f, 0xd62828, 0x6a4c93, 0x264653];
  const hung = HOOKS.map((z, i) => { const u = new T.Group(); u.position.set(12.5, 2.74, z); g.add(u);
    const cone = new T.Mesh(new T.ConeGeometry(0.17, 1.0, 8), new T.MeshLambertMaterial({ color: cols[i] })); cone.rotation.x = PI; cone.position.y = -0.72; u.add(cone);
    const st = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, 0.25, 6), new T.MeshLambertMaterial({ color: 0x333333 })); st.position.y = -0.14; u.add(st);
    const hk = new T.Mesh(new T.TorusGeometry(0.06, 0.018, 6, 12, PI), new T.MeshLambertMaterial({ color: 0x5a3a20 })); hk.position.y = -0.02; u.add(hk);
    return u; });
  // banca de jornal
  box(1.7, 2.3, 1.7, 0x2e7d32, 11.4, 1.27, 6.0); box(1.9, 0.12, 1.9, 0x1b5e20, 11.4, 2.48, 6.0);
  const nc = document.createElement('canvas'); nc.width = 256; nc.height = 64; const n = nc.getContext('2d'); n.fillStyle = '#ffd23f'; n.fillRect(0, 0, 256, 64); n.fillStyle = '#1b5e20'; n.font = '900 46px Inter'; n.textAlign = 'center'; n.fillText('BANCA', 128, 50);
  const ns = new T.Mesh(new T.PlaneGeometry(1.5, 0.38), new T.MeshBasicMaterial({ map: new T.CanvasTexture(nc) })); ns.position.set(11.4, 2.2, 5.14); ns.rotation.y = PI; g.add(ns);
  box(1.5, 0.9, 0.04, 0xeeeeee, 11.4, 1.3, 5.14);
  STOP = { g, hung }; return STOP;
}
const street = (c, o = {}) => { c.env('street', Object.assign({ tod: 'gray', cars: false }, o)); const s = mkStop(c); const n = o.hung ?? 1; [2, 1, 3, 0, 4].forEach((j, i) => s.hung[j].visible = i < n); if (o.rain !== false && (o.tod ?? 'gray') !== 'day') { rain(c, o.rainK ?? 1); gloom(c); } else rain(c, 0); };

// ---------- chuva ----------
let RAIN = null;
function rain(c, k = 1) {
  const T = c.THREE; const N = 2200;
  if (!RAIN) { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 6), 3)); RAIN = new T.LineSegments(geo, new T.LineBasicMaterial({ color: 0xcfe3f5, transparent: true, opacity: 0.55, depthWrite: false })); RAIN.frustumCulled = false; c.scene.add(RAIN);
    RAIN.userData.seed = Array.from({ length: N }, (_, i) => [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12345.678 % 1, Math.sin(i * 37.719) * 9871.31 % 1].map(v => Math.abs(v))); }
  RAIN.visible = k > 0; if (!k) return;
  const cp = c.camera.position, a = RAIN.geometry.attributes.position.array, t = c.t + (c.beat?.start || 0);
  const n = Math.floor(N * clamp(k));
  for (let i = 0; i < N; i++) { const [sx, sy, sz] = RAIN.userData.seed[i]; const o = i * 6;
    if (i >= n) { for (let j = 0; j < 6; j++) a[o + j] = 0; a[o + 1] = -50; a[o + 4] = -50; continue; }
    const x = cp.x + (sx - 0.5) * 22, z = cp.z + (sz - 0.5) * 22; const y = ((sy * 12 - t * 11) % 12 + 12) % 12 - 1;
    a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = x + 0.02; a[o + 4] = y + 0.38; a[o + 5] = z; }
  RAIN.geometry.attributes.position.needsUpdate = true;
}

// ---------- guarda-chuva aberto na mão ----------
const UMB = {};
function mkUmb(T, col) {
  const g = new T.Group();
  const can = new T.Mesh(new T.ConeGeometry(0.95, 0.42, 8, 1, true), new T.MeshLambertMaterial({ color: col, side: T.DoubleSide })); can.position.y = 0.0; g.add(can);
  const tip = new T.Mesh(new T.CylinderGeometry(0.02, 0.02, 0.18, 6), new T.MeshLambertMaterial({ color: 0x333333 })); tip.position.y = 0.28; g.add(tip);
  const stick = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 1, 6), new T.MeshLambertMaterial({ color: 0x333333 })); g.add(stick); g.userData.stick = stick;
  return g;
}
const V = (c) => new c.THREE.Vector3();
// nome: personagem com a mão direita pra cima (use UPOSE no over); canopy fica acima da cabeça
const UPOSE = { rsx: -1.15, rsz: 0.15, rel: 1.25 };
function umb(c, name, col = 0x2a9d8f, key = name, up = 2.55, fwd = 0.1) {
  const T = c.THREE; if (!UMB[key]) { UMB[key] = mkUmb(T, col); c.scene.add(UMB[key]); }
  const u = UMB[key]; u.visible = true; const ch = c.CH[name]; ch.root.updateMatrixWorld(true);
  const hand = V(c); ch.arms.R.hold.getWorldPosition(hand);
  const ry = ch.root.rotation.y; const top = new T.Vector3(ch.root.position.x + Math.sin(ry) * fwd, ch.root.position.y + up, ch.root.position.z + Math.cos(ry) * fwd);
  u.position.copy(top); const st = u.userData.stick; const d = hand.clone().sub(top); const L = d.length();
  st.scale.y = L; st.position.set(0, -L / 2, 0);
  u.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), d.normalize());
  return u;
}
const noUmb = (keys) => { for (const k of keys) if (UMB[k]) UMB[k].visible = false; };
const ALLU = ['clara', 'abel', 'moco', 'abelj'];

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t, tP = c.at('no ponto'); noUmb(ALLU); hideAll(c, []);
  if (t < tP - 0.1) { street(c, { hung: 0 }); c.cam([{ t: 0, p: [3.5, 4.2, -9], l: [12.5, 1.6, 0], f: 46 }, { t: tP, p: [4.5, 3.8, -7.5], l: [12.5, 1.6, 0], f: 44 }]); big(c, '🌧️ TODA VEZ QUE CHOVIA…', 'blue', 0.2, c.dur); c.sfx('water', 0, 0.3); }
  else { street(c, { hung: 1 }); c.cam([{ t: 0, p: [9.4, 1.6, -3.4], l: [12.5, 1.9, 0], f: 40 }, { t: c.dur, p: [9.6, 1.6, -3.1], l: [12.5, 1.9, 0], f: 38 }]); st(c, '☂️ PENDURADO', tP, 300, 100, '#ffe066'); c.sfx('ding', tP, 0.4); }
};

SHOTS.s02 = (c) => {
  const t = c.t, tB = c.at('pode levar'); noUmb(ALLU); hideAll(c, []); street(c, { hung: 1 });
  c.cam([{ t: 0, p: [12.0, 1.35, 0.0], l: [13.82, 1.25, -0.9], f: 44 }, { t: c.dur, p: [12.2, 1.32, -0.2], l: [13.82, 1.25, -0.9], f: 42 }]);
  big(c, '📝 UM BILHETE', 'white', 0.1, tB - 0.1);
  quote(c, '“Pode levar.<br>Devolve quando<br>o sol voltar.” ☀️', tB, c.dur, 1560);
};

SHOTS.s03 = (c) => {
  const t = c.t, tC = c.at('Chegou'), tE = c.at('e foi contratada');
  noUmb(ALLU); hideAll(c, ['clara']);
  if (t < tC - 0.1) { street(c, { hung: 1 });
    const tg = Math.min(tC - 0.6, 1.6);
    c.track('clara', [{ t: 0, p: [11.2, 0.12, -3.2], ry: 0.3, a: 'walk', e2: 'worried', hold: 'paper' }, { t: tg - 0.7, p: [12.0, 0.12, -0.3], ry: PI / 2, a: 'idle', e2: 'surprised', hold: 'paper' }, { t: tg, p: [12.0, 0.12, -0.3], ry: PI / 2, a: 'idle', e2: 'happy', hold: 'paper', over: { rsx: -2.5, rel: 0.2 } }]);
    c.frame('clara', { yaw: -0.9, d: 6.2, h: 1.6, f: 46 }); big(c, '💼 DIA DA ENTREVISTA', 'gold', 0.2, c.dur);
  } else if (t < tE - 0.1) { street(c, { hung: 0 });
    c.track('clara', [{ t: 0, p: [11.0, 0.12, -6], ry: PI, a: 'walk', e2: 'happy', over: UPOSE }, { t: c.dur, p: [11.0, 0.12, -6 - 1.2 * c.dur], ry: PI, a: 'walk', e2: 'happy', over: UPOSE }]);
    umb(c, 'clara', 0xd62828); c.frame('clara', { yaw: 0.35, d: 6.5, h: 1.7, f: 46, t0: tC }); big(c, '☂️ SEQUINHA', 'blue', tC, c.dur);
  } else { street(c, { tod: 'day', hung: 0 });
    c.track('clara', [{ t: 0, p: [11.0, 0.12, -30], ry: 0, a: 'cheer', e2: 'happy' }]);
    c.frame('clara', { yaw: 0.2, d: 5.2, h: 1.6, f: 46, t0: tE }); st(c, '✅ CONTRATADA!', tE, 300, 96, '#7dff9a'); c.sfx('tada', tE, 0.5);
  }
};

SHOTS.s04 = (c) => {
  const t = c.t, tN = c.at('ninguém nunca'); noUmb(ALLU); hideAll(c, ['clara']); street(c, { tod: 'day', hung: 0 });
  c.track('clara', [{ t: 0, p: [11.0, 0.12, -2.6], ry: 0.4, a: 'walk', e2: 'happy' }, { t: Math.min(1.4, tN - 0.3), p: [11.9, 0.12, -0.6], ry: PI / 2, a: 'idle', e2: 'happy' }, { t: tN, p: [11.9, 0.12, -0.6], ry: PI / 2 + 0.2, a: 'shrug', e2: 'surprised' }]);
  if (t < tN - 0.1) c.frame('clara', { yaw: -0.8, d: 6.0, h: 1.6, f: 46 });
  else { c.cam([{ t: 0, p: [9.2, 1.9, 2.6], l: [12.2, 1.7, -0.4], f: 50 }, { t: c.dur, p: [9.4, 1.85, 2.4], l: [12.2, 1.7, -0.4], f: 48 }]); big(c, '↩️ DEVOLVIDOS: 0', 'red', tN, c.dur); }
};

SHOTS.s05 = (c) => {
  const t = c.t; noUmb(ALLU); hideAll(c, ['clara']); street(c, { tod: 'dusk', hung: 0 });
  const peek = 0.5 + 0.5 * Math.sin(clamp(t / 1.2) * PI / 2);
  c.track('clara', [{ t: 0, p: [lerp(11.0, 10.3, peek), 0.12, 7.2], ry: PI - 0.25, a: 'idle', e2: 'worried', over: Object.assign({ roll: 0.12 }, UPOSE) }]);
  umb(c, 'clara', 0xd62828);
  c.cam([{ t: 0, p: [8.9, 1.75, 3.4], l: [10.4, 1.65, 7.0], f: 46 }, { t: c.dur, p: [9.0, 1.72, 3.6], l: [10.4, 1.65, 7.0], f: 44 }]);
  big(c, '🕵️‍♀️ DE VIGIA', 'gold', 0.2, c.dur);
};

SHOTS.s06 = (c) => {
  const t = c.t, tP = c.at('Pendurou'), tF = c.at('e foi embora'); noUmb(ALLU); hideAll(c, ['abel']);
  street(c, { tod: 'dusk', hung: t > tP + 0.6 ? 1 : 0 });
  if (t < tP - 0.1) {
    c.track('abel', [{ t: 0, p: [11.2, 0.12, -5.5], ry: 0, a: 'walk', e2: 'neutral', hold: 'umbrella' }, { t: c.dur, p: [11.2, 0.12, -5.5 + 1.1 * c.dur], ry: 0, a: 'walk', e2: 'neutral', hold: 'umbrella' }]);
    c.cam([{ t: 0, p: [9.4, 1.8, 0.6], l: [11.2, 1.7, -4.5], f: 46 }, { t: c.dur, p: [9.5, 1.8, 0.9], l: [11.2, 1.7, -3.5], f: 46 }]); big(c, '👴 SEU ABEL', 'gold', 0.2, c.dur, 300, 60); big(c, '🔧 CONSERTA GUARDA-CHUVA', 'white', 0.5, c.dur, 420, 46);
  } else if (t < tF - 0.1) {
    c.track('abel', [{ t: 0, p: [12.0, 0.12, 0], ry: PI / 2, a: 'idle', e2: 'neutral', hold: 'umbrella', over: { rsx: -2.7, rel: 0.2 } }, { t: tP + 0.6, p: [12.0, 0.12, 0], ry: PI / 2, a: 'idle', e2: 'happy' }]);
    c.cam([{ t: 0, p: [13.5, 1.9, -2.7], l: [12.0, 1.75, 0.1], f: 50 }, { t: c.dur, p: [13.5, 1.9, -2.5], l: [12.0, 1.75, 0.1], f: 48 }]);
  } else {
    c.track('abel', [{ t: 0, p: [11.4, 0.12, -1.0], ry: PI - 0.1, a: 'walk', e2: 'sad', over: { hx: 0.25 } }, { t: c.dur, p: [11.4, 0.12, -1.0 - 1.0 * c.dur], ry: PI - 0.1, a: 'walk', e2: 'sad', over: { hx: 0.25 } }]);
    c.frame('abel', { yaw: 0.25, d: 5.6, h: 1.5, f: 46, t0: tF }); big(c, '💧 SEM GUARDA-CHUVA', 'blue', tF, c.dur);
  }
};

SHOTS.s07 = (c) => {
  const t = c.t, tE = c.at('um estranho'), tD = c.at('no dia'); noUmb(ALLU); hideAll(c, ['abelj', 'moco']); street(c, { hung: 0 });
  c.track('abelj', [{ t: 0, p: [11.6, 0.12, 0.2], ry: -PI / 2 + 0.3, a: 'idle', e2: 'sad', over: { hx: 0.2 } }, { t: tD, p: [11.6, 0.12, 0.2], ry: -PI / 2 + 0.3, a: 'idle', e2: 'surprised' }]);
  if (t < tE - 0.1) { c.frame('abelj', { yaw: 0.4, d: 5.6, h: 1.6, f: 46 }); big(c, '🎞️ 1971', 'white', 0.1, c.dur, 300, 64); }
  else {
    const tw = Math.min(tE + 1.0, tD - 0.2);
    c.track('moco', [{ t: tE, p: [9.6, 0.12, -1.6], ry: PI / 2 + 0.6, a: 'walk', e2: 'happy', over: UPOSE }, { t: tw, p: [10.4, 0.12, -0.5], ry: PI / 2 + 0.6, a: 'idle', e2: 'happy', over: UPOSE }]);
    const un = umb(c, 'moco', 0x264653, 'moco');
    if (t > tD) { un.position.x = lerp(un.position.x, 11.3, clamp((t - tD) / 0.5)); }
    c.cam([{ t: 0, p: [7.2, 2.0, 3.2], l: [11.0, 1.6, -0.2], f: 48 }, { t: c.dur, p: [7.4, 1.95, 3.0], l: [11.0, 1.6, -0.2], f: 46 }]);
    big(c, '🤝 UM ESTRANHO', 'gold', tE + 0.2, c.dur);
  }
  sepia(c);
};

SHOTS.s08 = (c) => {
  const t = c.t, tE = c.at('Então'); noUmb(ALLU); hideAll(c, ['abel', 'clara']); street(c, { tod: 'dusk', hung: 1 });
  c.track('abel', [{ t: 0, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'talk', e2: 'sad', over: { hx: 0.15 } }, { t: tE, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'talk', e2: 'happy' }]);
  c.track('clara', [{ t: 0, p: [10.6, 0.12, 1.0], ry: 0.0, a: 'idle', e2: 'sad', over: UPOSE }]);
  umb(c, 'clara', 0xd62828);
  c.cam([{ t: 0, p: [7.6, 1.9, 4.6], l: [11.1, 1.75, 1.7], f: 44 }, { t: c.dur, p: [7.9, 1.9, 4.3], l: [11.1, 1.75, 1.7], f: 42 }]);
  quote(c, t < tE ? '“Eu nunca consegui devolver…”' : '“…então devolvo pra cidade.” 🏙️', 0.2, c.dur, 330);
};

SHOTS.s09 = (c) => {
  const t = c.t; noUmb(ALLU); hideAll(c, ['abel', 'clara']); street(c, { tod: 'dusk', hung: 1 });
  const u = ease.io(clamp((t - 0.3) / 1.3));
  c.track('abel', [{ t: 0, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'idle', e2: 'sad', over: { hx: 0.15 } }, { t: 1.6, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'lookup', e2: 'surprised' }]);
  c.track('clara', [{ t: 0, p: [10.6, 0.12, 1.0], ry: 0.0, a: 'idle', e2: 'happy', over: UPOSE }, { t: 1.6, p: [10.95, 0.12, 1.6], ry: 0.45, a: 'idle', e2: 'happy', over: UPOSE }]);
  const un = umb(c, 'clara', 0xd62828, 'clara', 2.55, lerp(0.1, 0.55, u));
  c.cam([{ t: 0, p: [7.4, 1.9, 4.8], l: [11.2, 1.8, 1.9], f: 46 }, { t: c.dur, p: [7.7, 1.95, 4.5], l: [11.2, 1.8, 1.9], f: 44 }]);
  big(c, '☂️', 'white', 1.4, c.dur, 300, 80);
};

SHOTS.s10 = (c) => {
  const t = c.t; noUmb(ALLU); hideAll(c, ['abel', 'clara']); street(c, { tod: 'dusk', hung: 1 });
  c.track('abel', [{ t: 0, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'idle', e2: 'cry' }, { t: 1.4, p: [11.6, 0.12, 2.4], ry: -1.75, a: 'idle', e2: 'happy' }]);
  c.track('clara', [{ t: 0, p: [10.95, 0.12, 1.6], ry: 0.45, a: 'idle', e2: 'happy', over: UPOSE }]);
  umb(c, 'clara', 0xd62828, 'clara', 2.55, 0.55);
  c.cam([{ t: 0, p: [8.3, 1.85, 4.1], l: [11.25, 1.85, 2.0], f: 42 }, { t: c.dur, p: [7.6, 2.3, 5.0], l: [11.25, 1.8, 2.0], f: 46 }]);
  st(c, '❤️ DEVOLVIDO', 0.3, 300, 96, '#ff8fab'); c.sfx('aww', 0.3, 0.4);
};
