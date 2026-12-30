// SHORT: "Todo Réveillon ela comemorava 3 horas antes… e a rua inteira ria" — Roblox, 1080x1920.
// Rua = `street` {night} + casa da Dona Cema (cópia da fachada do short de 27/12, nº 41): parede em x=15,42 (z=DZ), muro baixo em x=14,2 com portão (dobradiça z=DZ−0,8).
// Varanda = faixa x 14,3..15,3. Vizinhos na calçada x 10..13. Fogos e confete em HTML; videochamada com o filho em HTML (`phone()`).
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  cema: { female: true, shirt: 0xf2f2f2, pants: 0x5a4a6a, skin: 'brown', hair: 'curly', hairColor: 0xdcdcdc, glasses: true, sleeves: 'short', faces: { happy: 'friendly-smile' } },
  pedro: { shirt: 0xf2c94c, pants: 0x2e6fb5, skin: 'tan', hair: 'spiky', hairColor: 0x2a160a, sleeves: 'short', scale: 0.82 },
  viz: { shirt: 0x2a9d8f, pants: 0x3a3a3a, skin: 'light', hair: 'short', hairColor: 0x6b4423, beard: 0x6b4423, sleeves: 'short', faces: { happy: 'laughing-fun' } },
  viza: { female: true, shirt: 0xe76f51, pants: 0x264653, skin: 'tan', hair: 'pony', hairColor: 0x1a1008, sleeves: 'short', faces: { happy: 'joyful-smile' } },
  rod: { shirt: 0x1d3557, pants: 0x3a3f4a, skin: 'brown', hair: 'short', hairColor: 0x111111, sleeves: 'long', beard: 0x111111 },
};
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const night = (c) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;background:radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,20,.45) 100%)"></div>`);

// ---------- RUA: casa da Dona Cema ----------
const DZ = 7, DX = 15.42, WX = 14.2;
let FAC = null;
function facade(c) {
  if (FAC) return FAC; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, gg = g, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); gg.add(m); return m; };
  box(0.12, 3.3, 5.0, 0xb9d3c4, DX + 0.02, 1.65, DZ);
  box(0.14, 2.6, 1.5, 0xffffff, DX - 0.02, 1.3, DZ); box(0.12, 2.45, 1.25, 0x8a4b2a, DX - 0.06, 1.24, DZ); box(0.06, 0.08, 0.08, 0xf2c94c, DX - 0.14, 1.2, DZ - 0.45);
  const win = box(0.08, 0.9, 1.1, 0xffd27a, DX - 0.04, 1.7, DZ + 1.75, g, true); box(0.1, 1.0, 1.2, 0xffffff, DX - 0.02, 1.7, DZ + 1.75);
  box(1.2, 0.04, 5.0, 0xb8b2a6, (DX + WX) / 2, 0.14, DZ);
  box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ - 1.65); box(0.22, 1.1, 1.7, 0xe9e1cf, WX, 0.67, DZ + 1.65);
  box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ - 1.65); box(0.28, 0.08, 1.76, 0xc9bfa9, WX, 1.25, DZ + 1.65);
  box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ - 2.5); box(1.3, 1.1, 0.22, 0xe9e1cf, (DX + WX) / 2 + 0.05, 0.67, DZ + 2.5);
  const gate = new T.Group(); gate.position.set(WX, 0.12, DZ - 0.8); g.add(gate);
  box(0.06, 0.06, 1.6, 0x2b2d42, 0, 1.15, 0.8, gate); box(0.06, 0.06, 1.6, 0x2b2d42, 0, 0.12, 0.8, gate);
  for (let i = 0; i <= 8; i++) box(0.04, 1.05, 0.04, 0x2b2d42, 0, 0.63, 0.02 + i * 0.195, gate);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 80; const x = cv.getContext('2d'); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff'; x.font = '900 56px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('41', 64, 60);
  const num = new T.Mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); num.position.set(WX - 0.12, 0.9, DZ + 1.65); num.rotation.y = -PI / 2; g.add(num);
  box(0.16, 0.22, 0.16, 0xffe9a8, DX - 0.1, 2.75, DZ - 1.1, g, true);
  // varal de luzinhas na varanda
  const cols = [0xff4d4d, 0xffd23f, 0x4dd2ff, 0x7dff6b, 0xff7ae0];
  for (let i = 0; i < 16; i++) { const z = DZ - 2.3 + i * 0.3; const m = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: cols[i % 5] })); m.position.set(DX - 0.12, 2.95 - Math.sin(i / 15 * PI) * 0.25, z); g.add(m); }
  FAC = { g, gate }; return FAC;
}
const street = (c, o = {}) => { c.env('street', { tod: 'night', cars: false }); const F = facade(c); F.gate.rotation.y = (o.gate || 0) * 0.85; c.glow([13.4, 2.6, 6.2], 0xffd9a0, o.glow ?? 10); };

// ---------- fogos e confete (HTML) ----------
const FWC = ['#ffd23f', '#ff4d6d', '#4dd2ff', '#7dff6b', '#ff9f1c', '#ffffff'];
const burst = (x, y, k, col, R = 150) => { if (k <= 0 || k >= 1) return ''; const r = R * ease.oo(k), a = 1 - k * k; let h = '';
  for (let i = 0; i < 16; i++) { const an = i / 16 * PI * 2; h += `<div class="abs" style="left:${x + Math.cos(an) * r - 7}px;top:${y + Math.sin(an) * r + k * k * 40 - 7}px;width:14px;height:14px;border-radius:50%;background:${col};box-shadow:0 0 18px 6px ${col};opacity:${a}"></div>`; }
  return h + `<div class="abs" style="left:${x - 40}px;top:${y - 40}px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle, ${col}cc, transparent 70%);opacity:${(1 - k) * 0.8}"></div>`; };
// fogos no topo da tela entre t0 e t1 (área y 60..520, longe dos rostos)
const fireworks = (c, t0, t1 = 99, n = 3, box = [80, 60, 1000, 480]) => { const t = c.t; if (t < t0 || t > t1 + 1.2) return; let h = '';
  for (let i = 0; i < 9; i++) { const st = t0 + i * (0.9 / n * 1.4) + (i % 3) * 0.17; if (st > t1) break; const k = (t - st) / 1.2; const x = box[0] + ((i * 397) % 1000) / 1000 * (box[2] - box[0]), y = box[1] + ((i * 211) % 1000) / 1000 * (box[3] - box[1]);
    h += burst(x, y, k, FWC[i % FWC.length], 120 + (i % 3) * 40); }
  for (let i = 0; i < 9; i++) { const st = t0 + i * 1.3 + 0.6; if (st > t1) break; const k = (t - st) / 1.2; const x = box[0] + ((i * 613 + 300) % 1000) / 1000 * (box[2] - box[0]), y = box[1] + ((i * 479 + 500) % 1000) / 1000 * (box[3] - box[1]); h += burst(x, y, k, FWC[(i + 2) % FWC.length], 110); }
  c.ui(h); };
const confetti = (c, from, t0, dur = 2.2) => { const t = c.t; const k = t - t0; if (k < 0 || k > dur) return; const s = c.proj(from); let h = '';
  for (let i = 0; i < 34; i++) { const an = -PI / 2 + ((i * 37) % 100 / 100 - 0.5) * 2.0, v = 520 + (i * 53) % 300; const x = s.x + Math.cos(an) * v * k * 0.8, y = s.y + Math.sin(an) * v * k + 380 * k * k;
    h += `<div class="abs" style="left:${x}px;top:${y}px;width:16px;height:9px;background:${FWC[i % 5]};transform:rotate(${i * 47 + k * 600}deg);opacity:${1 - k / dur}"></div>`; }
  c.ui(h); };

// ---------- videochamada (HTML) ----------
const faceImg = (n, s) => `<img src="/assets/roblox-faces/${n}.png" style="position:absolute;left:${s * 0.08}px;top:${s * 0.12}px;width:${s * 0.84}px;height:${s * 0.84}px">`;
const avatar = (o = {}) => { const s = o.s || 220; return `<div style="position:relative;width:${s * 2}px;height:${s * 1.9}px;margin:0 auto">
   <div class="abs" style="left:${s * 0.25}px;top:${s * 0.95}px;width:${s * 1.5}px;height:${s * 1.2}px;background:${o.shirt || '#1d3557'};border-radius:14px"></div>
   <div class="abs" style="left:${s * 0.5}px;top:${s * 0.02}px;width:${s}px;height:${s}px;background:${o.skin || '#9c6a43'};border-radius:${s * 0.28}px;overflow:hidden">
     <div class="abs" style="left:0;top:0;width:${s}px;height:${s * 0.2}px;background:#111"></div>${faceImg(o.face || 'joyful-smile', s)}</div></div>`; };
// mostra o celular grande na tela (de y=150 a ~1010)
const phone = (c, t0, o = {}) => { const t = c.t; if (t < t0 || t > (o.t1 ?? 99)) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const lt = t - t0;
  let fw = ''; for (let i = 0; i < 8; i++) { const st = i * 0.55 + (i % 2) * 0.2; const kk = ((lt - st) % 4.4) / 1.2; fw += burst(60 + ((i * 271) % 360), 70 + ((i * 167) % 230), kk, FWC[i % 6], 70 + (i % 3) * 20); }
  c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;background:rgba(0,0,10,${0.55 * k})"></div>
  <div class="abs" style="left:270px;width:540px;top:150px;height:860px;border-radius:60px;background:#111;border:10px solid #2b303a;box-shadow:0 30px 80px rgba(0,0,0,.7);overflow:hidden;opacity:${k};transform:scale(${0.85 + 0.15 * k}) rotate(${(1 - k) * -6}deg)">
    <div class="abs" style="left:0;top:0;right:0;bottom:0;background:linear-gradient(#0b1440,#1d2a6b 60%,#3a2a4a)"></div>
    <div class="abs" style="left:0;right:0;top:0;height:420px">${fw}</div>
    <div class="abs" style="left:0;right:0;bottom:170px;height:120px;background:#0a0f22"></div>
    ${[30, 110, 200, 300, 390].map((x, i) => `<div class="abs" style="left:${x}px;bottom:200px;width:${60 + (i % 2) * 30}px;height:${90 + (i * 37) % 80}px;background:#141b38"></div>`).join('')}
    <div class="abs" style="left:0;right:0;bottom:60px">${avatar({ face: o.face || 'joyful-smile' })}</div>
    <div class="abs" style="left:30px;top:30px;padding:10px 22px;border-radius:30px;background:rgba(0,0,0,.55);color:#fff;font-weight:900;font-size:36px">📹 Rodrigo 💙</div>
    <div class="abs" style="right:30px;top:96px;padding:10px 22px;border-radius:20px;background:#ffd23f;color:#111;font-weight:900;font-size:40px">LISBOA 00:00</div>
    ${o.sub ? `<div class="abs" style="left:24px;right:24px;bottom:28px;text-align:center;color:#fff;font-weight:900;font-size:44px;text-shadow:0 4px 0 #000">${o.sub}</div>` : ''}
  </div>`); };

const CEMA = [14.85, 0.12, 6.0];
const minis = (c, n, o = {}) => { for (let i = 0; i < n; i++) { const row = i % 3, col = (i / 3) | 0; c.mini(i, { p: [10.0 - row * 1.0 + (col % 2) * 0.3, 0.12, 2.6 + col * 1.2], ry: PI / 2 + (col - n / 6) * 0.08, a: o.a ? (typeof o.a === 'function' ? o.a(i) : o.a) : 'clap', e: o.e || 'happy' }); } };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t, tN = c.at('às nove'), tF = c.at('feliz ano novo'); street(c); hideAll(c, ['cema']);
  c.track('cema', [{ t: 0, p: CEMA, ry: -PI / 2 - 0.3, a: 'idle', e2: 'happy', hold: 'pan' }, { t: tF, p: CEMA, ry: -PI / 2 - 0.3, a: 'cheer', e2: 'happy', hold: 'pan' }]);
  if (t < tF - 0.15) { c.cam([{ t: 0, p: [7.0, 4.2, 1.2], l: [14.4, 1.6, 6.0], f: 46 }, { t: tF, p: [8.0, 3.6, 2.2], l: [14.4, 1.6, 6.0], f: 46 }]); big(c, '📅 31 DE DEZEMBRO', 'gold', 0.1, tN); big(c, '🕘 21:00', 'blue', tN, c.dur, 300, 70); }
  else { c.frame('cema', { yaw: 0.25, d: 5.4, h: 1.5, f: 46, t0: tF, to: { d: 5.0 } }); big(c, '🎉 FELIZ ANO NOVO!', 'gold', tF, c.dur); c.sfx('cheer', tF, 0.2); }
  night(c);
};

SHOTS.s02 = (c) => {
  const t = c.t, tD = c.at('Contava'), tP = c.at('batia numa panela'), tC = c.at('e jogava confete'); street(c); hideAll(c, ['cema']);
  const n = Math.max(0, 10 - Math.floor((t - tD) / ((tP - tD) / 10)));
  c.track('cema', [{ t: 0, p: CEMA, ry: -PI / 2, a: t < tP ? 'talk' : t < tC ? 'wave' : 'cheer', e2: t < tP ? 'smirk' : 'happy', hold: t < tC ? 'pan' : null }]);
  if (t < tP - 0.1) { c.frame('cema', { yaw: -0.3, d: 5.0, h: 1.5, f: 46, to: { d: 4.6 } }); big(c, String(Math.max(n, 1)), 'white', 0.05, tP, 300, 110); }
  else { c.frame('cema', { yaw: 0.35, d: 5.0, h: 1.5, f: 46, t0: tP, to: { d: 5.4 } }); if (t < tC) { c.sfx('pan', tP + 0.05, 0.5); c.sfx('pan', tP + 0.45, 0.5); } }
  if (t > tC - 0.1) { confetti(c, [14.85, 2.3, 6.0], tC - 0.1); c.sfx('pop', tC, 0.4); big(c, '🎊 SOZINHA', 'blue', tC, c.dur); }
  night(c);
};

SHOTS.s03 = (c) => {
  const t = c.t, tE = c.at('errou a hora'); street(c); hideAll(c, ['viz', 'viza']);
  c.track('viz', [{ t: 0, p: [11.6, 0.12, 2.4], ry: PI / 4, a: 'point', e2: 'happy' }]);
  c.track('viza', [{ t: 0, p: [10.4, 0.12, 3.0], ry: PI / 4 + 0.2, a: 'clap', e2: 'happy' }]);
  c.mini(0, { p: [9.6, 0.12, 1.6], ry: PI / 4, a: 'clap', e: 'happy' }); c.mini(1, { p: [12.4, 0.12, 1.2], ry: PI / 4 - 0.3, a: 'point', e: 'happy' });
  c.cam([{ t: 0, p: [12.4, 2.6, 9.4], l: [11.0, 1.4, 2.4], f: 46 }, { t: c.dur, p: [12.0, 2.3, 7.4], l: [11.2, 1.5, 2.4], f: 46 }]);
  c.sfx('laugh', 0.2, 0.4); big(c, '🤣 ERROU A HORA!', 'red', 0.2, c.dur);
  night(c);
};

SHOTS.s04 = (c) => {
  const t = c.t, tP = c.at('perguntar'); street(c); hideAll(c, ['pedro', 'cema']);
  c.track('pedro', [{ t: 0, p: [11.0, 0.12, 4.0], ry: PI / 2 + 0.4, a: 'walk', e2: 'neutral', s: 0.6 }, { t: Math.min(2.0, tP - 0.1), p: [13.55, 0.12, 6.7], ry: PI / 2, a: t < tP ? 'idle' : 'talk', e2: 'worried', s: 0.6 }]);
  c.track('cema', [{ t: 0, p: [14.75, 0.12, 6.2], ry: -PI / 2, a: 'idle', e2: 'neutral', hold: 'phone' }]);
  if (t < tP - 0.15) { c.cam([{ t: 0, p: [10.0, 2.4, 10.6], l: [11.0, 0.9, 4.0], f: 46 }, { t: Math.min(2.0, tP - 0.1), p: [10.4, 2.3, 10.4], l: [13.4, 0.9, 6.6], f: 46 }, { t: tP, p: [10.4, 2.3, 10.4], l: [13.4, 0.9, 6.6], f: 46 }]); big(c, '👦 PEDRINHO, 10 ANOS', 'gold', 0.2, c.dur, 300, 54); }
  else { c.frame([14.15, 0, 6.45], { yaw: -PI / 2 - 0.55, d: 4.8, h: 1.25, f: 46, t0: tP, to: { d: 4.4 } }); big(c, '“Por que a senhora comemora tão cedo?”', 'white', tP, c.dur, 300, 40); }
  night(c);
};

SHOTS.s05 = (c) => {
  const t = c.t, tV = c.at('virou o celular'), tL = c.at('já era meia-noite'); street(c); hideAll(c, ['pedro', 'cema']);
  c.track('pedro', [{ t: 0, p: [13.55, 0.12, 6.7], ry: PI / 2, a: 'idle', e2: 'surprised', s: 0.6 }]);
  c.track('cema', [{ t: 0, p: [14.75, 0.12, 6.2], ry: -PI / 2, a: 'phone', e2: 'smirk', hold: 'phone' }, { t: tV, p: [14.75, 0.12, 6.2], ry: -PI / 2 - 0.3, a: 'hold', e2: 'happy', hold: 'phone' }]);
  c.frame('cema', { yaw: 0.3, d: 5.2, h: 1.5, f: 46, to: { d: 4.9 } });
  phone(c, tV + 0.25, { sub: t > tL ? 'FELIZ ANO NOVO, MÃE!' : '' });
  if (t > tV + 0.3) c.sfx('boom', tV + 0.5, 0.25);
  night(c);
};

SHOTS.s06 = (c) => {
  const t = c.t, tE = c.at('E a passagem'); street(c, { glow: 6 }); hideAll(c, ['cema']);
  c.track('cema', [{ t: 0, p: [14.8, 0.12, 5.6], ry: -PI / 2 + 0.4, a: 'phone', e2: 'sad', hold: 'phone' }]);
  c.frame('cema', { yaw: 0.0, d: 5.0, h: 1.5, f: 46, to: { d: 4.6 } });
  big(c, '✈️ 6 ANOS EM PORTUGAL', 'blue', 0.1, tE, 300, 54);
  big(c, '💸 PASSAGEM CARA DEMAIS', 'red', tE, c.dur, 300, 52);
  night(c);
};

SHOTS.s07 = (c) => {
  const t = c.t, tJ = c.at('junto com ele'); street(c); hideAll(c, ['cema']);
  c.track('cema', [{ t: 0, p: CEMA, ry: -PI / 2 - 0.2, a: t < tJ ? 'phone' : 'wave', e2: 'happy', hold: 'phone' }]);
  c.frame('cema', { yaw: -0.25, d: 5.2, h: 1.5, f: 46, to: { d: 4.8 } });
  const k = ease.oo(prog(t, 0.15, 0.5));
  c.ui(`<div class="abs" style="left:0;right:0;top:220px;display:flex;justify-content:center;gap:16px;align-items:center;opacity:${k}">
    <div class="chip blue" style="position:relative;font-size:40px;padding:12px 20px;border-radius:18px">BRASIL 21:00</div>
    <div style="font-size:64px;font-weight:900;color:#fff;text-shadow:0 4px 0 #000">=</div>
    <div class="chip gold" style="position:relative;font-size:40px;padding:12px 20px;border-radius:18px">LISBOA 00:00</div></div>`);
  if (t > tJ) { fireworks(c, tJ, c.dur, 2); c.sfx('aww', tJ, 0.3); big(c, '💙 JUNTO COM ELE', 'green', tJ, c.dur, 380, 54); }
  night(c);
};

SHOTS.s08 = (c) => {
  const t = c.t, tR = c.at('a rua inteira'); street(c); hideAll(c, ['cema', 'pedro', 'viz', 'viza']);
  c.track('cema', [{ t: 0, p: CEMA, ry: -PI / 2 - 0.3, a: t < tR ? 'idle' : 'cheer', e2: t < tR ? 'surprised' : 'happy', hold: 'pan' }]);
  c.track('pedro', [{ t: 0, p: [13.5, 0.12, 5.4], ry: PI / 2 - 0.3, a: 'cheer', e2: 'happy', s: 0.6, hold: 'pan' }]);
  c.track('viz', [{ t: 0, p: [12.8, 0.12, 9.6], ry: PI / 2 - 0.1, a: 'wave', e2: 'happy', hold: 'pan' }]);
  c.track('viza', [{ t: 0, p: [12.0, 0.12, 9.0], ry: PI / 2 + 0.5, a: 'cheer', e2: 'happy' }]);
  minis(c, 15, { a: (i) => ['cheer', 'clap', 'wave'][i % 3] });
  if (t < tR - 0.1) { c.cam([{ t: 0, p: [10.4, 5.0, -4.0], l: [12.6, 1.2, 5.6], f: 48 }, { t: tR, p: [10.8, 4.7, -3.4], l: [12.6, 1.2, 5.6], f: 48 }]); big(c, '📅 UM ANO DEPOIS', 'gold', 0.1, c.dur); }
  else { c.cam([{ t: tR, p: [15.1, 4.6, 0.6], l: [10.6, 0.9, 5.6], f: 50 }, { t: c.dur, p: [15.1, 4.4, 1.0], l: [10.6, 0.9, 5.8], f: 50 }]); big(c, '🕘 21:00 EM PONTO', 'blue', tR, c.dur); c.sfx('cheer', tR, 0.35); }
  night(c);
};

SHOTS.s09 = (c) => {
  const t = c.t, tD = c.at('Dez'), tZ = c.at('no zero'), tA = c.at('abriu o portão');
  const op = ease.io(prog(t, tA - 0.1, tA + 0.6)); street(c, { gate: op * 1.7 }); hideAll(c, ['cema', 'pedro', 'rod']);
  c.track('cema', [{ t: 0, p: CEMA, ry: -PI / 2 - 0.3, a: t < tZ ? 'talk' : 'idle', e2: t < tZ ? 'happy' : 'surprised', hold: 'pan' }]);
  c.track('pedro', [{ t: 0, p: [13.5, 0.12, 5.4], ry: PI / 2 - 0.3, a: t < tZ ? 'cheer' : 'idle', e2: 'happy', s: 0.6 }]);
  c.track('rod', [{ t: 0, p: [12.4, 0.12, 7.0], ry: PI / 2, a: 'idle', e2: 'happy', hold: 'suitcase' }, { t: tA + 0.1, p: [12.4, 0.12, 7.0], ry: PI / 2, a: 'walk', e2: 'happy', hold: 'suitcase' }, { t: c.dur, p: [13.9, 0.12, 7.1], ry: PI / 2, a: 'idle', e2: 'happy', hold: 'suitcase' }]);
  minis(c, 12, { a: () => (t < tZ ? 'clap' : 'idle'), e: t < tZ ? 'happy' : 'surprised' });
  // contagem 10 → 0 (o resto da contagem anda rápido até o "zero")
  if (t < tZ + 0.4) { const n = t < tZ ? Math.max(1, 10 - Math.floor((t - tD) / ((tZ - tD) / 10))) : 0; big(c, String(n), n === 0 ? 'gold' : 'white', Math.max(0.01, tD - 0.05), tZ + 0.4, 300, 120); }
  if (t < tA - 0.1) c.cam([{ t: 0, p: [15.1, 4.6, 0.6], l: [10.6, 0.9, 5.6], f: 50 }, { t: c.dur, p: [15.1, 4.4, 1.0], l: [10.6, 0.9, 5.8], f: 50 }]);
  else { c.cam([{ t: tA - 0.1, p: [10.8, 3.0, 12.6], l: [13.4, 1.3, 6.8], f: 48 }, { t: c.dur, p: [11.0, 2.9, 12.2], l: [13.4, 1.3, 6.8], f: 48 }]); big(c, '🚪 ALGUÉM ABRIU O PORTÃO', 'red', tA, c.dur, 300, 50); c.sfx('door', tA, 0.4); c.sfx('dramatic', tA + 0.2, 0.4); }
  night(c);
};

SHOTS.s10 = (c) => {
  const t = c.t, tR = c.at('Era o Rodrigo'), tV = c.at('uma vaquinha'); street(c, { gate: 1.7 }); hideAll(c, ['cema', 'rod', 'pedro', 'viz', 'viza']);
  const hug = t > tR + 0.9;
  c.track('cema', [{ t: 0, p: hug ? [14.8, 0.12, 6.55] : CEMA, ry: hug ? 0 : -0.6, a: hug ? 'hug' : 'idle', e2: hug ? 'cry' : 'surprised' }]);
  c.track('rod', [{ t: 0, p: hug ? [14.8, 0.12, 7.45] : [14.4, 0.12, 7.3], ry: hug ? PI : PI + 0.6, a: hug ? 'hug' : 'wave', e2: 'happy', hold: hug ? null : 'suitcase' }]);
  c.track('pedro', [{ t: 0, p: [13.5, 0.12, 5.4], ry: PI / 2 - 0.2, a: 'cheer', e2: 'happy', s: 0.6 }]);
  c.track('viz', [{ t: 0, p: [12.8, 0.12, 9.6], ry: PI / 2 - 0.1, a: 'clap', e2: 'happy' }]);
  c.track('viza', [{ t: 0, p: [12.0, 0.12, 9.0], ry: PI / 2 + 0.5, a: 'cheer', e2: 'happy' }]);
  minis(c, 12, { a: (i) => ['cheer', 'clap'][i % 2] });
  if (t < tV - 0.15) { c.frame([14.8, 0.12, 7.0], { yaw: -PI / 2 + 0.1, d: 5.2, h: 1.45, f: 46, to: { d: 4.8 } }); c.bubble(c.CH.rod, 'Feliz ano novo, mãe!', tR + 0.1, tV, [0, 2.1, 0]); }
  else { c.cam([{ t: tV - 0.15, p: [15.1, 4.6, 0.6], l: [10.6, 0.9, 5.6], f: 50 }, { t: c.dur, p: [15.1, 4.4, 1.0], l: [10.6, 0.9, 5.8], f: 50 }]); big(c, '💛 VAQUINHA DA RUA', 'green', tV, c.dur); c.sfx('cheer', tV, 0.3); }
  fireworks(c, 0.2, c.dur, 3); if (t > 0.3) c.sfx('boom', 0.4, 0.2);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
  night(c);
};
