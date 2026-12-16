// LONGO: "E se a humanidade tivesse que recomeçar nas nuvens de Vênus?" — palito, 1920x1080.
// Cenário novo: 'venus' (engine/envs27.js): Vila Pipa, balão transparente (centro (0,6,0), raio 40), piso y=0, varanda em r 40..43,7; zonas 'vila', 'sky' e 'solo'.
// gear(nome) = máscara de ar + capa de chuva amarela (usar em toda cena de varanda/por fora). altm() = medidor de altura/temperatura no canto.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { VEN_TEAR, VEN_PAINEL, VEN_OFIC, VEN_SOLO } from '/engine/envs27.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  lorena: { style: 'palito', ...P0, shirt: 0xff7043, trim: 0xffffff, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  genival: { style: 'palito', ...P0, shirt: 0x2a7fb8, trim: 0xffd21f, shorts: 0x4a3a2a, hair: 'old', cap: 0xe0263a },
  noemia: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd62828, shorts: 0x2a3a5a, scale: 0.96 },
  nilo: { style: 'palito', ...P0, shirt: 0x7cd93a, trim: 0xffffff, shorts: 0x2a4a8a, cap: 0x8338ec, scale: 0.66 },
  nilov: { style: 'palito', ...P0, shirt: 0x7cd93a, trim: 0xffffff, shorts: 0x2a4a8a, cap: 0x8338ec, scale: 0.94 },
};
// ---------- helpers ----------
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 34}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 64}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ad88a'};border-radius:26px;padding:${o.pad ?? '22px 44px'};color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0 && c.t < (o.t1 ?? 1e9)) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0 && c.t < (o.t1 ?? 1e9)) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep = []) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -300, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const VN = (c, p = {}) => c.env('venus', p);
const S = (c, n, x, z, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p: [x, o.py || 0, z], ry, a, e2, ...o }]);
const br1 = (v) => v.toFixed(1).replace('.', ',');
// queda: altura (km), temperatura, calor
const fallP = (km, o = {}) => { const k = clamp((50 - km) / 3); return { tod: 'night', km, temp: 40 + (50 - km) * 8, alarm: km < 49.9, heat: 0.25 * k + 0.45 * k * k, sink: k * 34, wind: 0.6, tear: 1, plant: 1, ...o }; };
const altm = (c, km, temp, o = {}) => { const bad = km < 49.6 && !o.ok; const col = o.ok ? '#7dff9a' : bad ? '#ff6a5a' : '#8fe8ff'; c.ui(`<div class="abs" style="left:${o.x ?? 1560}px;top:${o.y ?? 50}px;width:300px;background:rgba(10,14,28,.88);border:6px solid ${col};border-radius:26px;padding:16px 0 18px;text-align:center;color:#fff;font-weight:900"><div style="font-size:30px;color:${col};letter-spacing:3px">ALTURA ${o.ok ? '▲' : bad ? '▼' : ''}</div><div style="font-size:70px;line-height:1.1">${br1(km)} km</div><div style="font-size:48px;color:${temp > 45 ? '#ffb03a' : '#9dffb0'}">🌡️ ${Math.round(temp)} °C</div></div>`); };
// máscara + capa de chuva
const GEAR = {};
function gear(c, n, on = true) { const T = c.THREE, ch = c.CH[n]; if (!GEAR[n]) { const L = (col, o) => new T.MeshLambertMaterial({ color: col, side: T.DoubleSide, ...o }); const a = new T.Group(), b = new T.Group(); const coat = new T.Mesh(new T.CylinderGeometry(0.2, 0.43, 0.82, 22, 1, true), L(0xffc81e)); coat.position.y = 0.24; coat.scale.z = 0.82; a.add(coat); const tp = new T.Mesh(new T.SphereGeometry(0.2, 18, 8, 0, 7, 0, PI / 2), L(0xffc81e)); tp.position.y = 0.64; tp.scale.set(1, 0.3, 0.82); a.add(tp); for (let i = 0; i < 3; i++) { const q = new T.Mesh(new T.SphereGeometry(0.025, 8, 6), L(0x333333)); q.position.set(0, 0.5 - i * 0.17, 0.2 + i * 0.035); a.add(q); }
    const tank = new T.Mesh(new T.CapsuleGeometry(0.11, 0.3, 4, 12), L(0x4dd0e1)); tank.position.set(0, 0.36, -0.36); a.add(tank); const hood = new T.Mesh(new T.SphereGeometry(0.385, 24, 18, 0, PI * 2, 0, PI * 0.62), L(0xffc81e)); hood.rotation.x = -0.95; hood.position.set(0, 0.01, -0.035); b.add(hood); const mk = new T.Mesh(new T.SphereGeometry(0.15, 18, 12), L(0xe8eef2)); mk.scale.set(1, 0.78, 0.75); mk.position.set(0, -0.14, 0.27); b.add(mk); for (const s of [-1, 1]) { const f = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 0.07, 12), L(0x4dd0e1)); f.rotation.z = PI / 2; f.position.set(s * 0.14, -0.16, 0.3); b.add(f); } ch.torso.add(a); ch.head.add(b); GEAR[n] = [a, b]; } GEAR[n].forEach(g => g.visible = on); if (ch.cap) ch.cap.visible = !on; }
// bolhas: kind 'solta' (cada uma pra um lado) | 'puxa' (todas pro alvo) ; o = {n, o:[origem], to:[alvo], dir}
const bubbles = (t, o) => { const L = []; const n = o.n ?? 24, life = o.life ?? 5; for (let i = 0; i < n; i++) { const ph = ((t + (o.lead ?? 0)) / life + i / n) % 1; if (o.start !== undefined) { const born = t - ph * life; if (born < o.start) continue; } const r = (0.038 + (i * 7 % 5) * 0.014) * (o.s ?? 1) * clamp(ph * 12); const O = o.o; if (o.to) { const e = Math.pow(ph, 1.5); const w = 0.5 * Math.sin(ph * PI) * (o.spread ?? 1); L.push([lerp(O[0], o.to[0], e) + Math.sin(i * 2.4 + t) * w, lerp(O[1], o.to[1], e) + Math.cos(i * 1.7 + t) * w, lerp(O[2], o.to[2], e) + Math.sin(i * 3.1) * w, r]); } else { const a = i * 2.399 + (o.ang ?? 0); const d = ph * (1.6 + (i % 4) * 0.5) * (o.spread ?? 1); L.push([O[0] + Math.cos(a) * d + Math.sin(t * 1.4 + i) * 0.12, O[1] + ph * (0.9 + (i % 3) * 0.5) * (o.rise ?? 1) + Math.sin(t * 2 + i) * 0.06, O[2] + Math.sin(a) * d, r * clamp((1 - ph) * 12)]); } } return L; };
const BLOW = { rsx: 1.25, rel: 0.95, rsz: 0.12, lsx: 0.7, lel: 1.3, lsz: -0.05 };
const people = (c, n, f, i0 = 0) => { for (let i = 0; i < n; i++) c.mini(i0 + i, f(i)); };
const ring = (i, n, r) => { const a = i / n * PI * 2; return [Math.cos(a) * r, 0, Math.sin(a) * r]; };
for (const k of []) ;
const reset = (c) => { for (const n in GEAR) gear(c, n, false); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; reset(c); hide(c); const tE = at(c, 'Embaixo dela'), tS = at(c, 'E embaixo da nuvem'), tD = at(c, 'derreter'); c.sfx('wind', 0.1, 0.5);
  if (t < tE) { VN(c, { tod: 'dusk', lamp: 1, trees: 1, plant: 1 }); pan(c, [-70, 30, 120], [-50, 22, 96], [0, 6, 0], null, 46, 0, tE); title(c, 'UMA CIDADE SEM CHÃO', 0.5, { bg: '#8338ec' }); }
  else if (t < tS) { VN(c, { tod: 'dusk', lamp: 1, trees: 1, plant: 1 }); pan(c, [58, 26, 46], [62, 40, 56], [0, -14, 0], [0, -24, 0], 54, tE, tS); }
  else { const k = prog(t, tS, tD); VN(c, { zone: 'solo', melt: 0 }); c.cam([{ t: tS, p: [VEN_SOLO[0] + 4, 30, 40], l: [VEN_SOLO[0], 10, -60], f: 52 }, { t: tD, p: [VEN_SOLO[0] + 3, 5, 16], l: [VEN_SOLO[0] + 20, 10, -100], f: 52 }, { t: c.dur, p: [VEN_SOLO[0] + 2.4, 4, 13], l: [VEN_SOLO[0] + 20, 10, -100], f: 52 }]); c.sfx('whoosh', tS, 0.6); if (t < tS + 0.35) c.flash('#ffb060', 1 - prog(t, tS, tS + 0.35)); bigAt(c, tD - 0.2, '🔥 460 °C', { color: '#ff6a3a', glow: 'rgba(255,80,20,.8)', size: 170, y: 220 }); c.sfx('boom', tD - 0.2, 0.6); vig(c, '255,70,0', 0.8); }
};
const dropAll = (t, v = 14) => { const f = {}; [['sofa', -9, 0], ['bed', 4, 0.9], ['fridge', 14, 1.7], ['table', -18, 2.4], ['bike', -2, 3.2], ['rolls', 9, 4.0], ['piano', -12, 4.8]].forEach(([k, x, d], i) => { const q = t - d + 0.6; const ph = q < 0 ? 0 : (q % 6.5); if (q < 0) return; f[k] = { x, y: -1 - ph * 4 - 2.2 * ph * ph, z: 50 + ph * 1.5, r: [ph * (0.9 + i * 0.2), i, ph * 0.7], s: 4 }; }); return f; };
SHOTS.b02 = (c) => {
  const t = c.t; reset(c); const tQ = at(c, 'Quem pode'), tB = at(c, 'com um potinho'); c.sfx('alarm', 0.1, 0.35); c.sfx('wind', 0, 0.6);
  const km = 48.2 - 0.1 * t;
  if (t < tQ) { hide(c); VN(c, fallP(km, { tilt: 0.05 * Math.sin(t * 0.9), wind: 0.9, fall: dropAll(t + 3), lamp: 1, trees: 1 })); pan(c, [-38, 34, 112], [-30, 20, 98], [0, 4, 0], [0, -2, 0], 48, 0, tQ); c.shake(0.4); altm(c, km, 40 + (50 - km) * 8); vig(c, '255,50,0', 0.7); }
  else { hide(c, ['nilo']); const P = [0, 0, 5]; VN(c, fallP(km, { lamp: 1, bub: bubbles(t, { o: [-0.35, 1.3, 5.6], n: 26, to: [-4.5, 5.5, 6.5], life: 3.4, spread: 1.1, s: 1.3, lead: 5 }) })); S(c, 'nilo', P[0], P[2], 0.1, 'idle', t > tB ? 'surprised' : 'worried', { over: BLOW, hold: 'wand' });
    pan(c, [1.0, 1.7, 9.2], [0.7, 1.5, 8.0], [0.25, 1.15, 5], null, 44, tQ, c.dur); people(c, 14, i => ({ p: [-8 + i * 1.25, 0, -3 - (i % 3) * 1.6], ry: i, a: i % 2 ? 'panic' : 'lookaround', e: 'scared', s: i % 4 ? 0.92 : 0.6 })); vig(c, '255,50,0', 0.5); cardAt(c, tB, '🫧 BOLHA DE SABÃO?!', { y: 60, b: '#8fe8ff', size: 60 }); c.sfx('pop', tB, 0.6); }
};
SHOTS.b03 = (c) => {
  const t = c.t; reset(c); hide(c); const k = prog(t, 0, c.dur - 0.6); const r = 150 + 130 * ease.i(k); VN(c, { tod: 'dusk', lamp: 1, trees: 1, sunA: 0.16 + 0.3 * k }); c.camSet([Math.sin(0.6 + k * 0.9) * r, 30 + k * 60, Math.cos(0.6 + k * 0.9) * r], [0, 4, 0], 46); title(c, '⏪ 7 ANOS ANTES', at(c, 'voltar sete'), { top: 120, size: 100 }); c.sfx('swoosh', at(c, 'voltar sete'), 0.6); c.state.fade = prog(t, c.dur - 0.4, c.dur);
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; reset(c); hide(c); const tT = at(c, 'O chão da Terra'), tN = at(c, 'e não parou'), tP = at(c, 'Nenhum prédio'); const k = prog(t, tT, c.dur);
  c.env('street', { tod: t < tT ? 'day' : 'gray', ruin: t > tP, cars: true, collapse: 0.75 * k }); c.sfx('crash', tT, 0.6); c.sfx('boom', tP, 0.6); c.sfx('siren', tN, 0.3);
  people(c, 22, i => { const x = -6 + (i % 8) * 1.7, z0 = -24 + Math.floor(i / 8) * 5 + (i % 3); return t < tT ? { p: [x, 0, z0 + 14 + t * 0.6], ry: 0, a: 'walk', e: 'happy' } : { p: [x + 0.3 * Math.sin(t * 9 + i), 0, z0 + 14 + tT * 0.6 + (t - tT) * 2.6], ry: 0, a: 'run', ph: t * 9 + i, e: 'scared' }; });
  if (t < tN) pan(c, [4.5, 3.2, 14], [3.5, 3.0, 11], [0, 2.4, -10], null, 52, 0, tN); else pan(c, [-5, 2.2, 15], [-3, 2.0, 13], [0, 7, -24], [0, 5, -24], 56, tN, c.dur); if (t > tT) c.shake(1.5 + Math.sin(t * 3) * 0.5); title(c, 'O GRANDE TREMOR', 0.4); fic(c);
};
SHOTS.b05 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'genival']); const tU = at(c, 'E o único jeito'), tN = at(c, 'é não ter'); c.env('street', { tod: 'gray', ruin: true, collapse: 0.8 }); const sw = 0.04 * Math.sin(t * 11);
  S(c, 'lorena', -0.7, 0, 0.25, 'surf', t > tN ? 'surprised' : 'worried', { rz: sw }); S(c, 'genival', t < tU ? 0.95 : 3.2, t < tU ? -0.3 : -2, -0.2, 'surf', 'scared', { rz: -sw }); people(c, 10, i => ({ p: [-5.5 + i * 1.2, 0, -4 - (i % 3) * 1.4], ry: 0.2, a: 'surf', e: 'worried' }));
  if (t < tU) { pan(c, [0.3, 1.8, 7], [0.2, 1.7, 5.6], [0, 1.35, -0.5], null, 46, 0, tU); c.shake(1.2); cardAt(c, at(c, 'onde terremoto'), '🔎 LUGAR SEM TERREMOTO', { b: '#ffd21f', y: 60 }); } else { c.frame('lorena', { yaw: 0.1, d: 2.7, h: 1.55, f: 44, t0: tU, to: { d: 2.3 } }); c.shake(0.8); stampAt(c, tN, 'SEM CHÃO', { color: '#ffd21f', top: 60, size: 100 }); c.sfx('boom', tN, 0.5); }
};
const planets = (c, t0) => { const t = c.t, k = ease.oo(prog(t, t0, c.dur)); let h = '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:#05060f">'; for (let i = 0; i < 90; i++) h += `<div class="abs" style="left:${(i * 397) % 1920}px;top:${(i * 211) % 1080}px;width:${2 + i % 3}px;height:${2 + i % 3}px;border-radius:50%;background:#fff;opacity:${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"></div>`;
  const orb = (x, y, d, bg, gl) => `<div class="abs" style="left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:${bg};box-shadow:inset -${d * 0.14}px -${d * 0.1}px ${d * 0.25}px rgba(0,0,0,.75),0 0 70px ${gl}"></div>`; const vx = lerp(1560, 1330, k), ex = lerp(380, 560, k); h += `<div class="abs" style="left:${ex}px;top:556px;width:${vx - ex}px;height:0;border-top:8px dashed #ffd21f"></div>`;
  h += orb(ex, 560, 400, 'radial-gradient(ellipse 34% 26% at 34% 36%,#4caf50 60%,transparent 66%),radial-gradient(ellipse 22% 34% at 62% 62%,#58b85a 60%,transparent 66%),radial-gradient(ellipse 60% 10% at 50% 6%,#fff 60%,transparent 70%),radial-gradient(ellipse 50% 7% at 40% 52%,rgba(255,255,255,.8) 40%,transparent 75%),#2f7de0', 'rgba(80,160,255,.6)'); h += orb(vx, 560, 380, 'repeating-linear-gradient(172deg,#f6dca0 0 26px,#e8b866 34px 52px,#fff0cc 62px 78px,#d99a4a 92px 104px)', 'rgba(255,210,120,.6)');
  h += `<div class="abs" style="left:${ex - 200}px;width:400px;top:790px;text-align:center;font-size:54px;font-weight:900;color:#8fc8ff">TERRA</div><div class="abs" style="left:${vx - 200}px;width:400px;top:790px;text-align:center;font-size:54px;font-weight:900;color:#ffd98a">VÊNUS</div></div>`; c.ui(h); };
SHOTS.b06 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'genival']); const tA = at(c, 'Praquele'), tV = at(c, 'Vênus'), tP = at(c, 'O planeta que'); c.env('street', { tod: 'night', ruin: true, collapse: 0.8 }); c.glow([0, 2, 3], 0xffd0a0, 10);
  S(c, 'genival', 0.9, 0.2, 0.3, 'pointup', 'surprised'); S(c, 'lorena', -0.6, 0.1, 0.1, 'lookup', 'happy');
  const star = (x, y, s) => c.ui(`<div class="abs" style="left:${x - 300}px;top:${y - 300}px;width:600px;height:600px;transform:scale(${s * (1 + 0.06 * Math.sin(t * 5))});background:radial-gradient(circle,rgba(255,255,240,1) 0%,rgba(255,250,210,.95) 6%,rgba(255,235,170,.35) 14%,rgba(255,220,140,0) 40%)"></div>`);
  if (t < tA) pan(c, [0.8, 1.7, 5.6], [0.6, 1.6, 4.9], [0.15, 1.5, 0], null, 46, 0, tA);
  else if (t < tP) { c.cam([{ t: tA, p: [0.4, 1.3, 4.6], l: [0.2, 2.6, 0], f: 52 }, { t: tP, p: [0.4, 1.2, 4.2], l: [0.2, 2.9, 0], f: 50 }]); star(960, 200, 0.5 + 0.9 * ease.io(prog(t, tA, tV))); if (t > tV) { bigAt(c, tV, 'VÊNUS', { y: 380, size: 130 }); c.sfx('twinkle', tV, 0.6); } }
  else { hide(c); planets(c, tP); cardAt(c, tP + 0.2, 'MAIS PERTO DA TERRA: <span style="color:#ffd21f">~38 MILHÕES DE KM</span>', { y: 70, b: '#ffd21f' }); if (t < tP + 0.4) c.flash('#fff4d0', 1 - prog(t, tP, tP + 0.4)); }
};
SHOTS.b07 = (c) => {
  const t = c.t; reset(c); hide(c); const tS = at(c, 'No solo'), tA = at(c, 'O ar aperta'), tV = at(c, 'Em 1982'), tM = at(c, 'e aguentou'); const X = VEN_SOLO[0]; VN(c, { zone: 'solo', melt: ease.i(prog(t, tM - 0.5, c.dur)) }); vig(c, '255,70,0', 0.6);
  if (t < tA) { c.cam([{ t: 0, p: [X + 14, 7, 26], l: [X - 10, 8, -90], f: 52 }, { t: tA, p: [X + 8, 5, 20], l: [X - 10, 10, -90], f: 52 }]); bigAt(c, tS + 0.5, '🌡️ 460 °C', { color: '#ff6a3a', y: 180, size: 150 }); c.sfx('sizzle', tS, 0.5); }
  else if (t < tV) { c.cam([{ t: tA, p: [X - 9, 3, 12], l: [X + 10, 8, -80], f: 50 }, { t: tV, p: [X - 8, 2.6, 10], l: [X + 10, 7, -80], f: 50 }]); cardAt(c, tA, 'PRESSÃO = <span style="color:#7fd8ff">900 METROS DE MAR 🌊</span>', { y: 90, b: '#4aa3ff', size: 58 }); c.sfx('boom', tA, 0.5); }
  else { c.cam([{ t: tV, p: [X + 2.4, 2.6, 8.6], l: [X, 1.6, 0], f: 46 }, { t: c.dur, p: [X + 1.6, 2.2, 6.4], l: [X, 1.6, 0], f: 46 }]); if (t < tM) title(c, 'VENERA 13 · 1982', tV + 0.1, { bg: '#b5532a' }); else { title(c, '⏱️ 127 MINUTOS', tM, { size: 84 }); c.sfx('error', tM, 0.5); c.puffs([X, 2.2, 0], 0.5 * prog(t, tM, c.dur), { color: 0x442211 }); } }
};
SHOTS.b08 = (c) => {
  const t = c.t; reset(c); hide(c); const tU = at(c, 'Suba'), tP = at(c, 'e a pressão'), tT = at(c, 'A temperatura'), tG = at(c, 'E a gravidade'); const X = VEN_SOLO[0]; const k = ease.io(prog(t, tU, tP + 0.6)); c.sfx('riser', tU, 0.5);
  if (t < tU + 0.5) { VN(c, { zone: 'solo' }); const q = ease.i(prog(t, tU - 0.2, tU + 0.5)); c.camSet([X + 6, 4 + q * 60, 22], [X, 6 + q * 90, -60], 52); if (t > tU) c.flash('#ffb060', prog(t, tU, tU + 0.5)); }
  else { VN(c, { zone: 'sky', heat: 1 - k, sink: 120 * (1 - k), vega: undefined }); c.camSet([0, 10 + 8 * k, 150], [0, 10 + 10 * k, 0], 52); if (t < tU + 0.9) c.flash('#ffb060', 1 - prog(t, tU + 0.5, tU + 0.9)); }
  // régua
  const km = 50 * k; const y = 900 - 700 * k; c.ui(`<div class="abs" style="left:150px;top:200px;width:36px;height:700px;border-radius:20px;border:5px solid #fff;background:linear-gradient(#9dffb0,#ffd21f 45%,#ff3b1e)"></div><div class="abs" style="left:215px;top:${y - 52}px;background:rgba(10,14,28,.9);border:5px solid #ffd21f;border-radius:20px;padding:10px 26px;font-weight:900;font-size:60px;color:#fff">${Math.round(km)} km</div>`);
  cardAt(c, tP, 'PRESSÃO ≈ <span style="color:#9dffb0">TERRA ✅</span>', { x: 1300, y: 210, size: 54 }); cardAt(c, tT, '🌡️ 30 A 70 °C', { x: 1300, y: 370, size: 54, b: '#ffd21f' }); cardAt(c, tG, 'GRAVIDADE: <span style="color:#9dffb0">90% ✅</span>', { x: 1300, y: 530, size: 54 }); for (const q of [tP, tT, tG]) c.sfx('ding', q, 0.5);
};
SHOTS.b09 = (c) => {
  const t = c.t; reset(c); hide(c); const tV = at(c, 'O ar de Vênus'), tE = at(c, 'Então o ar'), tF = at(c, 'flutua'), tB = at(c, 'Igual ao gás'); const up = ease.io(prog(t, tE + 0.4, tB + 0.8));
  VN(c, { zone: 'sky', dome: 0.34 }); const y = -26 + 30 * up; c.camSet([0, 8 - y, 62], [0, 4 - y * 0.75, 0], 48); // a câmera desce = o balão sobe
  if (t > tV) cardAt(c, tV + 0.6, 'AR DE VÊNUS: CO₂ <span style="color:#ff9a7a">PESADO ⬇</span>', { y: 60, b: '#ff8a5a', size: 52 }); cardAt(c, tE + 0.3, 'NOSSO AR: <span style="color:#8fe8ff">LEVE ⬆</span>', { y: 190, b: '#8fe8ff', size: 52 }); if (t > tF) { c.sfx('twinkle', tF, 0.6); } if (t > tB) bigAt(c, tB, '🎈', { x: 420, y: 560 - 60 * prog(t, tB, c.dur), size: 220 });
};
SHOTS.b10 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'nilo']); const tM = at(c, 'e mora'), tU = at(c, 'Um cientista'), t7 = at(c, 'setecentas');
  if (t < tM) { hide(c); VN(c, { zone: 'sky', dome: 0.25 + 0.75 * ease.io(prog(t, 0.6, tM)) }); pan(c, [30, 18, 150], [20, 14, 128], [0, 6, 0], null, 48, 0, tM); c.sfx('whoosh', 0.6, 0.5); }
  else if (t < tU) { VN(c, { tod: 'day', plant: 0.7 }); S(c, 'lorena', -0.8, 2, 0.2, 'wave'); S(c, 'nilo', 0.6, 2.2, -0.1, 'cheer'); pan(c, [0.5, 2.2, 11], [0.3, 1.8, 8.5], [0, 3.2, 0], [0, 2.6, 0], 52, tM, tU); }
  else { hide(c); VN(c, { tod: 'day', trees: 0.8 }); pan(c, [-60, 26, 120], [-40, 22, 132], [0, 6, 0], null, 48, tU, c.dur); cardAt(c, tU, 'GEOFFREY LANDIS · NASA · 2003', { y: 60, b: '#8fe8ff', size: 44, t1: at(c, 'um balão de um quilômetro') }); cardAt(c, at(c, 'um balão de um quilômetro'), 'BALÃO DE 1 KM 🎈', { y: 60, b: '#8fe8ff', size: 54 }); bigAt(c, t7, '700.000 TONELADAS', { y: 260, size: 130 }); c.sfx('boom', t7, 0.5); }
};
SHOTS.b11 = (c) => {
  const t = c.t; reset(c); hide(c); const tY = at(c, 'Em 1985'), tH = at(c, 'por mais de'); const z = -t * 0.6; VN(c, { zone: 'sky', vega: { x: 0, y: Math.sin(t * 0.7) * 0.4, z: 0, s: 1 }, wind: 0.25, tod: t > tH ? 'dusk' : 'day', sunA: 0.5 });
  if (t < tY) pan(c, [-26, 6, 40], [-14, 5, 26], [0, 3, 0], null, 46, 0, tY); else if (t < tH) pan(c, [7, 3.5, 13], [5, 3.2, 11], [0, 3.2, 0], null, 50, tY, tH); else pan(c, [-5, 0.8, 11], [-6.5, 0, 14], [0, 3.4, 0], null, 50, tH, c.dur);
  if (t < tH) title(c, '1985 · BALÕES VEGA', tY, { bg: '#b5532a' }); bigAt(c, tH, '+46 HORAS', { y: 420, size: 116, x: 1520 }); c.sfx('radio', tY, 0.4); c.sfx('ding', tH, 0.5);
};
SHOTS.b12 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena']); const tB = at(c, 'Um balão enorme'), tC = at(c, 'com casas'), tL = at(c, 'Quem cuidava'); const V0 = { tod: 'day', plant: 0.85, trees: 0.8 }; S(c, 'lorena', 4.9, -9.6, 0.3, t > tL ? 'wave' : 'idle', 'happy');
  if (t < tC) { VN(c, V0); pan(c, [80, 34, 100], [58, 26, 82], [0, 6, 0], null, 48, 0, tC); title(c, 'VILA PIPA', 0.5, { bg: '#ff7043', size: 84 }); }
  else if (t < tL) { VN(c, V0); people(c, 34, i => { const a = i * 0.9 + t * 0.05 * (i % 2 ? 1 : -1), r = 13 + (i % 5) * 2.2; return { p: [Math.cos(a) * r, 0, Math.sin(a) * r], ry: (i % 2 ? -a : -a + PI), a: 'walk', s: i % 5 ? 0.92 : 0.6 }; }); c.cam([{ t: tC, p: [-6, 15, 27], l: [-4, 0, -8], f: 56 }, { t: tL, p: [6, 12, 25], l: [0, 1, -8], f: 56 }]); bigAt(c, at(c, 'duzentas'), '200 PESSOAS', { y: 130, size: 110 }); }
  else { VN(c, V0); pan(c, [6.4, 2.0, -4.0], [6.3, 1.9, -5.0], [6.3, 1.8, -10.5], null, 46, tL, c.dur); cardAt(c, tL + 0.2, 'LORENA · <span style="color:#ffb08a">ENGENHEIRA DE BALÕES</span>', { y: 60, b: '#ff7043' }); }
};
SHOTS.b13 = (c) => {
  const t = c.t; reset(c); hide(c, ['genival', 'noemia', 'nilo']); const tN = at(c, 'A doutora'), tI = at(c, 'E o Nilo'), tC = at(c, 'cuidava das bolhas'); const V0 = { tod: 'day', plant: 0.9, trees: 0.8, bub: bubbles(t, { o: [0.15, 1.45, 4.75], n: 34, life: 6, spread: 1.5, s: 1.3 }) }; VN(c, V0);
  S(c, 'genival', VEN_OFIC[0] + 0.2, VEN_OFIC[2] + 0.95, t < tN ? PI * 0.12 : 0, 'tinker', 'happy', { over: { hipY: 0.92, lhx: 0, rhx: 0, lkn: 0, rkn: 0, lean: 0.12, rsx: 1.1 + 0.15 * Math.sin(t * 9), rel: 1.0, lsx: 0.9, lel: 1.0 } });
  S(c, 'noemia', -14, -5, 0.4, 'talk', 'happy', { hold: 'paper' }); c.mini(0, { p: [-12.9, 0, -4.3], ry: -1.2, a: 'sitleg', e: 'happy', s: 0.6 }); S(c, 'nilo', 0.3, 4, 0.15, 'idle', 'happy', { over: BLOW, hold: 'wand' }); if (t >= tN && t < tI) { for (let i = 0; i < 3; i++) c.mini(i, { p: [-12.6 + i * 1.0, 0, -4.4 + i * 0.5], ry: -2.2, a: i ? 'idle' : 'wave', e: 'happy', s: 0.6 + i * 0.12 }); }
  if (t < tN) { pan(c, [-3.6, 2.3, -11.2], [-4.2, 2.1, -12.2], [-5.8, 1.25, -17], null, 48, 0, tN); cardAt(c, 0.4, 'SEU GENIVAL · <span style="color:#ff8a8a">LONA DE CIRCO 🎪</span>', { y: 60, b: '#e0263a' }); }
  else if (t < tI) { pan(c, [-11.0, 1.9, 1.2], [-11.6, 1.8, 0.2], [-13.2, 1.2, -4.8], null, 46, tN, tI); cardAt(c, tN, 'DRA. NOÊMIA · <span style="color:#9dffb0">MÉDICA</span>', { y: 60 }); }
  else { pan(c, [1.4, 1.5, 8.4], [1.0, 1.4, 7.4], [0.3, 1.25, 4], null, 48, tI, c.dur); cardAt(c, tI + 0.1, 'NILO · <span style="color:#c9a0ff">10 ANOS</span>', { y: 60, b: '#8338ec' }); c.sfx('pop', tC, 0.5); }
};
SHOTS.b14 = (c) => {
  const t = c.t; reset(c); hide(c, ['nilo']); const tD = at(c, 'Dizia que'), tU = at(c, 'uma casca'), tS = at(c, 'segurando');
  if (t < tU) { const gr = ease.io(prog(t, tD - 0.3, tD + 1.4)); const bg = t < tD - 0.3 ? null : [0.95, 1.5, 5.0, 0.12 + 0.36 * gr]; VN(c, { tod: 'day', plant: 0.9, trees: 0.8, bub: [...(bg ? [bg] : []), ...bubbles(t, { o: [0.2, 1.4, 4.5], n: 26, life: 5, spread: 1.4, s: 1.2, rise: 1.4 })] }); S(c, 'nilo', 0.2, 4, t > tD ? 0.75 : 0.1, 'idle', 'happy', t > tD ? { hold: 'cup', gx: 0.6 } : { over: BLOW, hold: 'wand' }); if (t < tD - 0.3) pan(c, [-1.3, 1.5, 8], [-1.0, 1.4, 7], [0.2, 1.2, 4], null, 46, 0, tD); else pan(c, [0.6, 1.5, 8.2], [0.6, 1.5, 7.4], [0.6, 1.3, 4.4], null, 42, tD - 0.3, tU); }
  else { hide(c); VN(c, { tod: 'day', trees: 0.8, plant: 0.9 }); pan(c, [-20, 14, 128], [-14, 12, 108], [0, 6, 0], null, 46, tU, c.dur); cardAt(c, tU, '🫧 UMA CASCA FININHA', { y: 60, b: '#8fe8ff', size: 58 }); c.sfx('pad', tU, 0.4); }
};

// ================= VANTAGENS =================
SHOTS.b15 = (c) => {
  const t = c.t; reset(c); hide(c); const tQ = at(c, 'quarenta por cento'), tL = at(c, 'E a luz'), tP = at(c, 'Então tinha'); VN(c, { tod: 'day', trees: 0.9, plant: 1 });
  if (t < tL) { pan(c, [34, 12, 64], [40, 9, 56], [40, -2, 18], [42, -1, 14], 50, 0, tL); title(c, '✅ ENERGIA DE SOBRA', 0.4, { bg: '#2f8a4a' }); bigAt(c, tQ, '☀️ +40%', { y: 240, size: 150 }); c.sfx('power', tQ, 0.5); }
  else if (t < tP) { pan(c, [-95, 4, 60], [-85, -2, 64], [0, -6, 0], null, 50, tL, tP); for (let i = 0; i < 5; i++) { const u = (t * 0.6 + i * 0.2) % 1; const x = 620 + i * 150; c.ui(`<div class="abs" style="left:${x}px;top:${980 - u * 300}px;font-size:80px;color:#ffe680;font-weight:900;opacity:${Math.sin(u * PI)};text-shadow:0 4px 0 rgba(0,0,0,.4)">⬆</div>`); } }
  else { pan(c, [30, -24, 62], [22, -22, 58], [12, -3, 20], null, 50, tP, c.dur); cardAt(c, at(c, 'até virado'), 'PAINEL PRA BAIXO ⬇☀️', { y: 70 }); c.sfx('ding', at(c, 'até virado'), 0.5); }
};
SHOTS.b16 = (c) => {
  const t = c.t; reset(c); hide(c, ['noemia', 'nilo']); const tP = at(c, 'Planta se'), tL = at(c, 'é quase só'), tA = at(c, 'Era só'); const g = 0.3 + 0.75 * ease.io(prog(t, 0.2, tP)); VN(c, { tod: 'day', plant: g, trees: 1 }); S(c, 'noemia', -20.6, 11.5, 0.3, t > tA ? 'cheer' : 'wipe', 'happy', t > tA ? {} : { over: { rsx: 1.2 + 0.15 * Math.sin(t * 5), rel: 0.5, lean: 0.2, hx: 0.2 } }); S(c, 'nilo', -19.2, 11.6, -0.1, 'cheer');
  people(c, 12, i => ({ p: [-28 + (i % 6) * 2.4, 0, i < 6 ? -1.5 : 7.5], ry: i % 2 ? 0 : PI, a: ['crouch', 'idle', 'carryidle'][i % 3], e: 'happy', s: i % 4 ? 0.92 : 0.6 }));
  if (t < tP) pan(c, [-13.5, 9.5, 17], [-15, 7.5, 15.5], [-21.5, 0.3, 1], null, 50, 0, tP); else if (t < tA) { pan(c, [-17.4, 2.4, 16.2], [-17.9, 2.2, 15.4], [-20.2, 1.3, 10.6], null, 50, tP, tA); cardAt(c, tL, 'AR DE VÊNUS = <span style="color:#9dffb0">COMIDA DE PLANTA 🌱</span>', { y: 60, size: 50 }); } else { pan(c, [-19.6, 1.8, 16.6], [-19.7, 1.7, 15.8], [-19.9, 1.35, 11.5], null, 48, tA, c.dur); c.sfx('cheer', tA, 0.3); }
};
SHOTS.b17 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'nilo']); const tN = at(c, 'No chão'), tD = at(c, 'Na vila'), tW = at(c, 'E o Sol nascia');
  if (t < tN) { hide(c); VN(c, { tod: 'day', wind: 0.8, trees: 1 }); pan(c, [-60, 12, 110], [-30, 12, 116], [0, 6, 0], [6, 6, 0], 48, 0, tN); c.sfx('wind', 0.2, 0.5); }
  else if (t < tD) { hide(c); VN(c, { zone: 'solo' }); const X = VEN_SOLO[0]; c.cam([{ t: tN, p: [X - 3, 3, 14], l: [X + 14, 10, -80], f: 52 }, { t: tD, p: [X - 4, 3, 15], l: [X + 14, 11, -80], f: 52 }]); bigAt(c, at(c, 'cento e dezessete'), '🌅 117 DIAS', { color: '#ffb03a', y: 200, size: 150 }); }
  else if (t < tW) { hide(c); const k = prog(t, tD, tW); VN(c, { tod: 'day', trees: 1, sunA: 0.25 + k * 2.4 }); pan(c, [0, 14, 140], [0, 14, 132], [0, 14, 0], null, 50, tD, tW); bigAt(c, at(c, 'uns quatro'), '≈ 4 DIAS', { y: 190, size: 160 }); c.sfx('whoosh', tD, 0.5); }
  else { VN(c, { tod: 'dusk', lamp: 1, trees: 1, sunA: 0.12 + 0.06 * prog(t, tW, c.dur) }); S(c, 'lorena', -26, -26.5, PI * 0.95, 'idle', 'happy'); S(c, 'nilo', -24.6, -26.3, PI * 1.1, 'pointup', 'happy'); c.camSet([-22.5 + prog(t, tW, c.dur) * 0.5, 1.9, -21.0], [-27.5, 2.6, -32], 52); cardAt(c, tW, '⬅ O SOL NASCE NO <span style="color:#ffd21f">OESTE</span>', { y: 60, b: '#ffd21f' }); }
};
const VAR = (a) => [Math.sin(a) * 41.8, 0, Math.cos(a) * 41.8];
SHOTS.b18 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'nilo', 'genival']); const tN = at(c, 'Nada daquele'), tC = at(c, 'Como a pressão'), tM = at(c, 'bastava'), tK = at(c, 'e uma capa'); VN(c, { tod: 'day', wind: 0.2, trees: 1 });
  if (t < tN) { S(c, 'lorena', -0.8, 36.4, 0, 'walk', 'happy'); S(c, 'nilo', 0.5, 36.6, 0, 'walk', 'happy'); hide(c, ['lorena', 'nilo']); pan(c, [10, 5, 52], [7, 4, 50], [0, 1.5, 38], null, 50, 0, tN); title(c, 'A VARANDA', 0.4, { bg: '#3a86ff' }); }
  else if (t < tC) { hide(c, ['genival']); S(c, 'genival', 0.4, 33.2, 0, 'shrug', 'worried', { suit: true }); pan(c, [1.2, 1.9, 39.0], [1.1, 1.8, 38.3], [0.4, 1.6, 33.2], null, 46, tN, tC); stampAt(c, at(c, 'traje de'), '👨‍🚀 NÃO PRECISA', { top: 40, size: 80 }); c.sfx('error', at(c, 'traje de'), 0.4); }
  else { gear(c, 'lorena', t > tK); gear(c, 'nilo', t > tK); if (t <= tK) { /* só a máscara */ for (const n of ['lorena', 'nilo']) { gear(c, n, true); GEAR[n][0].visible = false; GEAR[n][1].children[0].visible = false; } } else for (const n of ['lorena', 'nilo']) GEAR[n][1].children[0].visible = true;
    S(c, 'lorena', -0.75, 41.7, 0.15, t > tK ? 'cheer' : 'idle', 'happy'); S(c, 'nilo', 0.75, 41.9, -0.1, t > tK ? 'cheer' : 'idle', 'happy'); hide(c, ['lorena', 'nilo']); pan(c, [1.6, 2.0, 47.2], [1.1, 1.8, 46.2], [0, 1.3, 41.7], null, 46, tC, c.dur); if (t > tM) cardAt(c, tM, '😷 MÁSCARA' + (t > tK ? ' + 🧥 CAPA' : ''), { y: 60, b: '#ffc81e', size: 60 }); c.sfx('pop', tM, 0.5); c.sfx('pop', tK, 0.5); }
};

// ================= O PREÇO =================
SHOTS.b19 = (c) => {
  const t = c.t; reset(c); hide(c, ['genival', 'nilo']); const tA = at(c, 'ácido'), tG = at(c, 'Gotinhas'), tD = at(c, 'bem devagar'); VN(c, { tod: 'dusk', sunA: 0.3, acid: 0.4 + 0.5 * prog(t, 0.5, tA), acidAt: [0, 0, 42], wind: 0.3, lamp: 1 });
  gear(c, 'genival'); gear(c, 'nilo'); for (const n of ['genival', 'nilo']) GEAR[n][1].children[0].visible = true; S(c, 'genival', -0.5, 41.8, t < tG ? 0.2 : 0.35, t < tG ? 'lookup' : 'idle', 'worried', t < tG ? {} : { hold: 'cloth', over: { rsx: 1.25, rel: 1.0, hx: 0.25 } }); S(c, 'nilo', 1.0, 41.9, -0.2, 'lookaround', 'worried');
  if (t < tG) { pan(c, [0.8, 2.0, 47.4], [0.6, 1.9, 46.2], [0.15, 1.75, 41.7], null, 46, 0, tG); stampAt(c, tA, 'ÁCIDO SULFÚRICO', { top: 50, size: 92, color: '#d8ff3a' }); c.sfx('dramatic', tA, 0.5); c.sfx('sizzle', tA, 0.4); } else { c.frame('genival', { yaw: -0.15, d: 3.4, h: 1.4, up: 0.15, f: 44, t0: tG, to: { d: 2.9 } }); c.sfx('sizzle', tG, 0.5); cardAt(c, tG + 0.3, '👕 🔩 🛞 → 💨', { x: 1450, y: 200, b: '#d8ff3a', size: 70 }); }
};
const TP = VEN_TEAR; // ponto no topo
const gen = (c, a, e2, o = {}) => { gear(c, 'genival'); GEAR.genival[1].children[0].visible = true; c.track('genival', [{ t: 0, p: [TP[0] - 3.1, TP[1] + 0.45, TP[2] - 1.6], ry: 1.0, a, e2, ...o }]); };
const ropeTo = (o = [0, 0, 0]) => [TP[0] - 3.1 + o[0], TP[1] + 1.7 + o[1], TP[2] - 1.7 + o[2]];
SHOTS.b20 = (c) => {
  const t = c.t; reset(c); hide(c, ['genival', 'lorena']); const tB = at(c, 'Os balões de'), tA = at(c, 'O teflon'), tC = at(c, 'O problema'), tT = at(c, 'Todo dia');
  if (t < tB) { S(c, 'lorena', 0.4, 34.0, 0, 'talk', 'happy', { hold: 'pan' }); hide(c, ['lorena']); VN(c, { tod: 'day', trees: 1 }); pan(c, [1.2, 1.8, 38.9], [1.1, 1.75, 38.2], [0.4, 1.45, 34], null, 46, 0, tB); cardAt(c, at(c, 'teflon'), '🍳 TEFLON', { y: 60, size: 70 }); }
  else if (t < tA) { hide(c); VN(c, { zone: 'sky', vega: { x: 0, y: 0, z: 0 } }); pan(c, [4.5, 7, 9], [3.8, 6.8, 8], [0, 5.2, 0], null, 46, tB, tA); title(c, '1985: TAMBÉM TEFLON ✅', tB, { bg: '#2f8a4a' }); }
  else if (t < tT) { hide(c); VN(c, { tod: 'day', acid: 0.7, acidAt: [0, 40, 16], trees: 1 }); pan(c, [6, 50, 28], [4.5, 48, 25], [0, 43, 14], null, 46, tA, tT); if (t < tC) cardAt(c, tA, 'TEFLON: <span style="color:#9dffb0">AGUENTA ✅</span>', { y: 60 }); else cardAt(c, tC, 'COSTURA: <span style="color:#ff8a7a">PONTO FRACO ⚠️</span>', { y: 60, b: '#ff4b3e' }); c.sfx('error', tC, 0.4); }
  else { VN(c, { tod: 'day', rope: ropeTo(), trees: 1, wind: 0.2 }); gen(c, 'kneel', 'neutral', { over: { rsx: 1.3 + 0.2 * Math.sin(t * 5), hx: 0.35 } }); pan(c, [4.2, 47.2, 22.5], [2.6, 46.4, 20.5], [-2.4, 44.6, 13.6], null, 48, tT, c.dur); c.sfx('wind', tT, 0.4); }
};
let SC = null;
function scale(c, on) { const T = c.THREE; if (!SC) { const g = new T.Group(); c.ENV.venus.g.add(g); const a = new T.Mesh(new T.BoxGeometry(2.2, 0.16, 1.6), new T.MeshLambertMaterial({ color: 0x90a4ae })); a.position.y = 0.08; g.add(a); const b = new T.Mesh(new T.BoxGeometry(0.12, 2.1, 0.12), new T.MeshLambertMaterial({ color: 0x607d8b })); b.position.set(-1.25, 1.05, -0.5); g.add(b); const d = new T.Mesh(new T.BoxGeometry(0.9, 0.6, 0.14), new T.MeshLambertMaterial({ color: 0x263238 })); d.position.set(-1.25, 2.2, -0.5); g.add(d); const s = new T.Mesh(new T.PlaneGeometry(0.76, 0.46), new T.MeshBasicMaterial({ color: 0x9dffb0 })); s.position.set(-1.25, 2.2, -0.42); g.add(s); g.position.set(0, 0, 5); SC = g; } SC.visible = on; }
SHOTS.b21 = (c) => {
  const t = c.t; reset(c); const tS = at(c, 'Se a vila'), tE = at(c, 'E a cada'), tO = at(c, 'oito graus');
  if (t < tS) { hide(c, ['nilo', 'lorena', 'noemia']); VN(c, { tod: 'day', trees: 1, fall: { chest2: null } }); scale(c, true); S(c, 'noemia', 0.1, 5, 0.1, 'idle', 'worried', { py: 0.16, hold: 'suitcase' }); S(c, 'lorena', 1.9, 4.8, -0.5, 'idle', 'deadpan', { hold: 'paper', over: { rsx: 1.1, rel: 1.3 } }); S(c, 'nilo', -2.3, 5.2, 0.5, 'idle', 'happy', { hold: 'cup' }); people(c, 7, i => ({ p: [3.4 + i * 1.0, 0, 3.4 - i * 0.5], ry: -0.9, a: 'idle', e: 'neutral' })); pan(c, [0.6, 2.2, 11.2], [0.4, 2.0, 10], [0, 1.4, 5], null, 46, 0, tS); cardAt(c, at(c, 'tudo era pesado'), '⚖️ CADA QUILO CONTA', { y: 60, b: '#ffd21f' }); c.sfx('ding', at(c, 'tudo era pesado'), 0.5); }
  else { hide(c); const k = ease.io(prog(t, tS, c.dur)); VN(c, { tod: 'dusk', sunA: 0.3, heat: 0.75 * k, sink: 36 * k, trees: 1, lamp: 1 }); pan(c, [-50, 18, 112], [-40, 12, 106], [0, 2, 0], null, 48, tS, c.dur); if (t > tE) altm(c, 50 - 2 * prog(t, tE, c.dur), 40 + 16 * prog(t, tE, c.dur), { x: 180, y: 120 }); bigAt(c, tO, '+8 °C POR KM', { color: '#fff', glow: 'rgba(255,40,0,.95)', y: 150, size: 130, x: 1150 }); c.sfx('riser', tE, 0.4); }
};

// ================= A NOITE DA QUEDA =================
SHOTS.b22 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena']); const tA = at(c, 'a Lorena'), tC = at(c, 'Correu'), t5 = at(c, 'Cinquenta quilômetros'), t95 = at(c, 'quarenta e nove e meio'), t9 = c.dur - 0.9 > at(c, 'quarenta e nove.') ? at(c, 'quarenta e nove.') : c.dur - 1.2; const km = t < t95 - 0.1 ? 50 : t < t9 ? 49.5 : 49.0; c.sfx('wind', 0.1, 0.7);
  if (t < tA) { hide(c); VN(c, fallP(50, { wind: 1, trees: 1 })); pan(c, [-70, 16, 104], [-56, 12, 98], [0, 6, 0], null, 48, 0, tA); c.shake(0.3); }
  else if (t < t5) { VN(c, fallP(50, {})); const k = prog(t, tC - 0.2, t5 + 0.3); c.track('lorena', t < tC ? [{ t: 0, p: [1, 0, -2], ry: 0.2, a: 'shout', e2: 'scared' }] : [{ t: tC - 0.2, p: [1, 0, -2], ry: 2.5, a: 'run', e2: 'scared' }, { t: t5 + 0.3, p: [6.8, 0, -9.4], ry: 2.5, a: 'run', e2: 'scared' }]); if (t < tC) c.frame('lorena', { yaw: 0.1, d: 3.0, h: 1.55, f: 46, t0: tA, t1: tC, to: { d: 2.6 } }); else c.camSet([9, 3, 0], [lerp(1, 6.6, k), 1.3, lerp(-2, -9, k)], 50); if (t > at(c, 'com o ouvido')) cardAt(c, at(c, 'com o ouvido'), '👂 POC!', { y: 60, b: '#ffd21f', t1: tC }); c.sfx('pop', at(c, 'estalando'), 0.6); c.sfx('footsteps', tC, 0.5); }
  else { VN(c, fallP(km, { alarm: t > t95 })); S(c, 'lorena', 5.9, -8.9, 2.7, t > t9 ? 'panic' : 'idle', 'scared'); pan(c, [7.9, 2.3, -5.4], [7.6, 2.3, -7.0], [7.0, 2.1, -11], null, 46, t5, c.dur); if (t > t95) { vig(c, '255,30,0', 0.5 + 0.4 * Math.sin(t * 8)); } c.sfx('error', t95, 0.5); c.sfx('alarm', t9, 0.6); if (t > t9) c.shake(0.5); }
};
SHOTS.b23 = (c) => {
  const t = c.t; reset(c); const tO = at(c, 'O ar estava'), tS = at(c, 'E sem ar'), tN = at(c, 'A doutora'), tG = at(c, 'e subindo'); const km = 49.2 - 0.02 * t; c.sfx('alarm', 0.2, 0.3);
  if (t < tS) { hide(c); VN(c, fallP(km, { tear: 0.4 + 0.6 * prog(t, 0.3, tO), wind: 1, windAt: [0, 25, 0] })); pan(c, [5, 49, 27], [3.5, 47, 24.5], [0, 43, 14.5], null, 46, 0, tS); if (t > tO - 0.5) c.puffs([TP[0], TP[1], TP[2]], 0.9, { color: 0xe8f6ff, rise: 6, spread: 4, speed: 1.4, op: 0.5 }); c.shake(0.4); c.sfx('rustle', 0.3, 0.8); c.sfx('sizzle', tO, 0.6); }
  else if (t < tN) { hide(c); VN(c, fallP(km, { tilt: 0.05 * Math.sin(t), trees: 1 })); pan(c, [46, 30, 100], [42, 38, 100], [0, 4, 0], [0, -3, 0], 48, tS, tN); altm(c, km, 40 + (50 - km) * 8); c.shake(0.4); c.sfx('boom', tS, 0.5); }
  else { hide(c, ['noemia', 'nilo']); VN(c, fallP(49, {})); S(c, 'noemia', -0.3, 4, 0.2, 'idle', t > tG ? 'scared' : 'worried', { hold: 'marker', over: { rsx: 1.7, rel: 1.3, rsz: -0.1 } }); S(c, 'nilo', 1.0, 4.2, -0.2, 'lookup', 'worried', { hold: 'cup' }); people(c, 12, i => ({ p: [-7 + i * 1.3, 0, -1 - (i % 3)], ry: i, a: i % 3 ? 'panic' : 'lookaround', e: 'scared', s: i % 4 ? 0.92 : 0.6 })); pan(c, [0.9, 1.9, 9], [0.6, 1.8, 7.6], [0.1, 1.45, 4], null, 46, tN, c.dur); bigAt(c, at(c, 'quarenta e oito graus'), '🌡️ 48 °C' + (t > tG ? ' ⬆' : ''), { color: '#ff8a4a', y: 130, size: 120 }); vig(c, '255,70,0', 0.6); }
};
SHOTS.b24 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'genival']); const tM = at(c, 'maior que'), tE = at(c, 'No escuro'), tN = at(c, 'Ninguém achava'); const km = 48.7 - 0.03 * t; const V0 = fallP(km, { lamp: t > tE ? 0.35 : 1 });
  VN(c, { ...V0 }); c.sfx('wind', tE, 0.8);
  S(c, 'lorena', -1, 2, 0.4, 'lookup', 'scared', { hold: 'light', over: { rsx: 2.3 + 0.2 * Math.sin(t * 2), rel: 0.2 } }); S(c, 'genival', 1.1, 2.3, -0.3, 'lookaround', 'worried', { hold: 'light', over: { rsx: 2.1, rel: 0.2, hx: -0.4 } });
  people(c, 24, i => { const q = ring(i, 24, 6 + (i % 3) * 2.5); if (q[2] > 1.5 && t < tM) q[2] = -q[2]; return { p: q, ry: i * 2.1 + Math.sin(t + i), a: i % 2 ? 'lookup' : 'pointup', e: 'scared', s: i % 5 ? 0.92 : 0.6 }; });
  if (t < tM) pan(c, [0.5, 1.2, 7.6], [0.4, 1.1, 7.0], [0, 2.1, 2], null, 52, 0, tM);
  else if (t < tN) { const a = 0.5 + (t - tM) * 0.16; c.camSet([Math.sin(a) * 34, 34, Math.cos(a) * 34], [0, 0, 0], 56); for (let i = 0; i < 4; i++) { const p = [Math.sin(t * 1.1 + i * 1.6) * 600 + 960, Math.cos(t * 0.9 + i * 2.1) * 300 + 480]; c.ui(`<div class="abs" style="left:${p[0] - 160}px;top:${p[1] - 160}px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,200,.35),rgba(255,250,200,0) 70%)"></div>`); } cardAt(c, tM, '🔦 ONDE ESTÁ O RASGO?', { y: 60, b: '#ffd21f' }); }
  else { c.frame('lorena', { yaw: 0.1, d: 3.0, h: 1.6, up: -0.3, f: 46, t0: tN, to: { d: 2.6 } }); bigAt(c, tN, '❌', { x: 420, y: 300, size: 200 }); c.sfx('error', tN, 0.5); } altm(c, km, 40 + (50 - km) * 8); vig(c, '255,60,0', 0.5);
};
SHOTS.b25 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena']); const tJ = at(c, 'joga fora'), tF = at(c, 'Foi cama'), tP = at(c, 'foi até'), tQ = at(c, 'A queda'), tM = at(c, 'Mas não'); const km = 48.5 - 0.05 * Math.min(t, tQ) ;
  if (t < tF) { VN(c, fallP(km, {})); S(c, 'lorena', 0, 4, 0.1, 'shout', 'angry'); people(c, 12, i => ({ p: [-7 + i * 1.3, 0, 0 - (i % 3)], ry: 0.1, a: 'lookaround', e: 'scared' })); c.frame('lorena', { yaw: 0.15, d: 3.8, h: 1.75, f: 46, t1: tF, to: { d: 3.3 } }); if (t > tJ) stampAt(c, tJ, 'JOGA FORA!', { top: 24, size: 80 }); c.sfx('alarm', 0.1, 0.4); }
  else if (t < tP) { hide(c); const q = t - tF; const mk = (x, d, r) => { const u = Math.max(0, q - d); return { x, y: 0.2 + 4.2 * u - 4.5 * u * u, z: 42 + Math.min(u, 4) * 4.2, r: [u * 1.3, r, u * 0.6], s: 1.35 }; }; VN(c, fallP(km, { fall: { bed: mk(-3.4, 0.0, 0.4), fridge: mk(0, 0.7, 0), sofa: mk(3.6, 1.4, 0.3), table: mk(-6.5, 1.8, 0) }, wind: 0.8 })); for (let i = 0; i < 8; i++) { c.mini(i, { p: [-7.6 + i * 2.1, 0, 41.3], ry: 0.1, a: 'idle', e: 'sad' }); } pan(c, [7, 4.2, 54], [6, 3.4, 53], [0, 1.0, 42], [0, 0.2, 43], 52, tF, tP); c.glow([1.5, 5, 47], 0xffe0b8, 34); c.sfx('whoosh', tF, 0.6); c.sfx('whoosh', tF + 0.8, 0.6); c.sfx('whoosh', tF + 1.5, 0.6); }
  else if (t < tQ) { hide(c); const u = t - tP; const z = 40.4 + Math.min(u, 1.2) * 1.9, f = Math.max(0, u - 1.2); VN(c, fallP(km, { fall: { piano: { x: 0, y: (f > 0 ? 4.6 * f - 6 * f * f : 0), z: z + f * 3.4, r: [f * 1.3, 0, f * 0.3], s: 1.3 } }, wind: 0.8 })); for (const s of [0, 1, 2]) c.mini(s, { p: [(s - 1) * 0.95, 0, Math.min(z - 1.25, 41.4)], ry: 0, a: f > 0.4 ? 'idle' : 'run', ph: u * 4, e: f > 0.4 ? 'cry' : 'sad', s: s === 1 ? 0.62 : 0.92 }); pan(c, [5.4, 2.6, 48.5], [4.6, 2.4, 48.2], [0, 0.9, 42.0], [0, 0.1, 42.5], 50, tP, tQ); c.glow([2.5, 4.5, 46.5], 0xffe0b8, 30); c.sfx('crank', tP, 0.5); if (f > 0) { cardAt(c, tP + 1.4, '🎹 💔', { y: 60, size: 80, b: '#ffd21f' }); c.sfx('boom', tP + 1.6, 0.4); } }
  else { hide(c); VN(c, fallP(km, { fall: dropAll(t + 2), trees: 1 })); pan(c, [-46, 24, 108], [-42, 18, 102], [0, 2, 0], null, 48, tQ, c.dur); if (t > tM) { cardAt(c, tM, 'AINDA CAINDO ⚠️', { y: 60, b: '#ff4b3e', size: 62 }); c.sfx('error', tM, 0.5); } } altm(c, km, 40 + (50 - km) * 8); vig(c, '255,60,0', 0.5);
};

// ================= AS BOLHAS =================
const SIX = [3, 12, 10];
SHOTS.b26 = (c) => {
  const t = c.t; reset(c); hide(c, ['nilo']); const tS = at(c, 'As bolhas dele'), tN = at(c, 'Naquela'), tT = at(c, 'todas iam'); const km = 47.9 - 0.02 * t;
  if (t < tS) { VN(c, fallP(km, { bub: bubbles(t, { o: [0.75, 1.5, 4.9], n: 26, to: [3.4, 4.6, 5.5], life: 3.2, spread: 1.1, s: 1.2, lead: 5 }) })); S(c, 'nilo', 0, 4, 0.1, 'idle', 'surprised', { hold: 'cup', gx: 0.7, gy: 0.6, over: { hx: -0.2, hy: 0.35, rsx: 0.9, rel: 1.2 } }); pan(c, [0.9, 1.5, 8], [0.7, 1.45, 7.2], [0.3, 1.35, 4], null, 44, 0, tS); }
  else if (t < tN) { VN(c, { tod: 'day', plant: 0.9, trees: 0.8, bub: bubbles(t, { o: [0, 1.4, 4.6], n: 40, life: 4.5, spread: 1.7, s: 1.3 }) }); S(c, 'nilo', 0, 4, 0.1, 'cheer', 'happy', { hold: 'cup' }); pan(c, [-0.8, 1.8, 9], [-0.5, 1.7, 8.4], [0, 1.5, 4], null, 48, tS, tN); cardAt(c, tS + 0.2, '⬅ 🫧 ⬆ 🫧 ➡', { y: 60, b: '#8fe8ff', size: 64 }); }
  else { VN(c, fallP(km, { bub: bubbles(t, { o: [-0.2, 1.4, 4.5], n: 44, to: [9, 9, 2.5], life: 4.0, spread: 0.7, s: 1.5, lead: 6 }) })); S(c, 'nilo', -0.6, 4, 1.2, t > tT ? 'point' : 'idle', 'surprised', { hold: t > tT ? null : 'cup', over: t > tT ? { rsx: 2.1 } : BLOW }); people(c, 8, i => ({ p: [-6 + i * 0.9, 0, 0 - (i % 2) * 1.2], ry: 0.8, a: 'idle', e: 'surprised' })); pan(c, [1.0, 1.6, 12], [1.6, 1.5, 11], [1.6, 2.4, 4], null, 50, tN, c.dur); if (t > tT) { c.sfx('twinkle', tT, 0.7); cardAt(c, tT, '🫧 ➡ ➡ ➡', { y: 60, b: '#8fe8ff', size: 70 }); } }
  if (t < tS || t >= tN) { altm(c, km, 40 + (50 - km) * 8); vig(c, '255,60,0', 0.4); }
};
SHOTS.b27 = (c) => {
  const t = c.t; reset(c); const tM = at(c, 'O menino saiu'), tV = at(c, 'e a vila'), tS = at(c, 'Elas subiram'), tR = at(c, 'até um risco'), tA = at(c, 'Achou'); const km = 47.6 - 0.02 * t;
  if (t < tS) { hide(c, ['nilo', 'lorena', 'genival']); const x = lerp(-9, 9, prog(t, 0, tS)), z = 3; VN(c, fallP(km, { bub: bubbles(t, { o: [x + 0.6, 1.4, z + 0.3], n: 40, to: [x + 8, 8, z + 3], life: 3, spread: 0.8, s: 1.5, lead: 6 }) })); const run = (n, dx, dz, a, e2, o) => c.track(n, [{ t: 0, p: [-9 + dx, 0, z + dz], ry: PI / 2, a, e2, ...o }, { t: tS, p: [9 + dx, 0, z + dz], ry: PI / 2, a, e2, ...o }]); run('nilo', 0, 0, 'run', 'happy', { hold: 'cup', over: BLOW }); run('lorena', -2.2, -0.8, 'run', 'surprised'); run('genival', -3.4, 0.6, 'run', 'surprised'); people(c, t > tV ? 18 : 8, i => ({ p: [x - 4.8 - Math.floor(i / 3) * 1.4, 0, z - 1.5 + (i % 3) * 1.4], ry: PI / 2, a: 'run', ph: t * 9 + i, e: 'surprised', s: i % 4 ? 0.92 : 0.62 })); c.camSet([x + 2.4 - 2.5 * prog(t, tM, tS), 2.0, z + 8], [x - 0.6 - 1.5 * prog(t, tV, tS), 1.5, z], 50); c.sfx('footsteps', tM, 0.6); cardAt(c, 0.8, 'O AR PUXA A BOLHA! 💨', { y: 60, b: '#8fe8ff', t1: tM }); }
  else if (t < tR) { hide(c, ['nilo', 'lorena']); VN(c, fallP(km, { bub: bubbles(t, { o: [0, 1.6, -0.5], n: 70, to: TP, life: 5, spread: 1.6, s: 3.2, lead: 8 }) })); S(c, 'nilo', -0.3, -1.5, 0.15, 'pointup', 'surprised'); S(c, 'lorena', 1.0, -2.0, 0, 'lookup', 'surprised'); pan(c, [-1.6, 0.7, -8], [-1.4, 0.5, -7], [-0.4, 6.4, 0], [-0.2, 9.5, 2], 62, tS, tR); c.sfx('riser', tS, 0.5); }
  else if (t < tA + 1.1) { hide(c); VN(c, fallP(km, { bub: bubbles(t, { o: [-1, 34, 9], n: 40, to: [TP[0], TP[1] - 0.2, TP[2]], life: 2.6, spread: 2.2, s: 3, lead: 8 }) })); pan(c, [-5, 36, 4], [-3.5, 38, 7], [0.2, 43, 15.2], null, 50, tR, tA + 1.1); if (t > tA) { stampAt(c, tA, 'ACHOU!', { top: 60, size: 130, color: '#5dff8a' }); c.sfx('tada', tA, 0.6); } }
  else { hide(c, ['nilo', 'lorena', 'genival']); VN(c, fallP(km, {})); S(c, 'nilo', 0, 4, 0, 'cheer'); S(c, 'lorena', -1.1, 3.7, 0.1, 'cheer'); S(c, 'genival', 1.2, 3.7, -0.1, 'lookup', 'worried'); pan(c, [0, 1.6, 8.4], [0, 1.5, 8], [0, 1.45, 4], null, 46, tA + 1.1, c.dur); } altm(c, km, 40 + (50 - km) * 8);
};
SHOTS.b28 = (c) => {
  const t = c.t; reset(c); hide(c, ['genival', 'lorena', 'nilo']); const tR = at(c, 'E os rolos'), tE = at(c, 'Então'), tD = at(c, 'Dentro'), tU = at(c, 'o último'); const O = VEN_OFIC, km = 47.4; const ch = ease.oo(prog(t, tE + 1.0, tE + 1.8)); const CX = O[0] + 2.9, CZ = O[2] + 0.9;
  if (t < tE) { VN(c, fallP(km, { empty: true })); S(c, 'genival', O[0] + 0.2, O[2] + 1.6, t > tR ? 0.2 : PI * 0.8, t > tR ? 'shrug' : 'lookaround', t > tR ? 'sad' : 'worried'); S(c, 'lorena', O[0] - 1.6, O[2] + 1.6, 0.6, 'idle', 'worried'); S(c, 'nilo', O[0] + 1.6, O[2] + 2.2, -0.4, 'idle', 'worried'); pan(c, [O[0] + 1.2, 2.1, O[2] + 7.6], [O[0] + 0.8, 1.9, O[2] + 6.4], [O[0] + 0.1, 1.3, O[2] + 0.8], null, 48, 0, tE); if (t > tR) stampAt(c, tR + 0.3, 'SEM PANO', { top: 60, size: 100 }); c.sfx('error', tR + 0.3, 0.4); }
  else if (t < tU) { hide(c, ['genival']); VN(c, fallP(km, { empty: true, chest: ch })); c.track('genival', [{ t: 0, p: [CX + 1.5, 0, CZ + 0.1], ry: -PI / 2 + 0.5, a: 'kneel', e2: t > tD ? 'surprised' : 'neutral' }]); pan(c, [CX + 0.1, 2.0, CZ + 4.2], [CX + 0.2, 1.8, CZ + 3.4], [CX + 0.6, 0.85, CZ], null, 46, tE, tU); c.sfx('door', tE + 1.0, 0.6); c.glow([CX, 1.4, CZ + 0.6], 0xffd080, 5 * ch); if (t > tD) c.sfx('twinkle', tD, 0.5); }
  else { hide(c, ['genival', 'nilo']); VN(c, fallP(km, { empty: true, chest: 1, lonaOut: true })); lona(c, [O[0] + 4.0, 1.18, CZ + 2.06], 0); c.track('genival', [{ t: 0, p: [O[0] + 4.0, 0, CZ + 1.5], ry: 0, a: 'carryidle', e2: 'sad', over: { lsx: 1.35, rsx: 1.35, lel: 0.2, rel: 0.2, hx: 0.3 } }]); S(c, 'nilo', O[0] + 5.3, CZ + 1.3, -0.5, 'idle', 'surprised'); c.glow([O[0] + 4, 2.4, CZ + 4], 0xffd8a0, 10); pan(c, [O[0] + 4.6, 1.9, CZ + 6.2], [O[0] + 4.4, 1.8, CZ + 5.2], [O[0] + 4.3, 1.25, CZ + 1.5], null, 46, tU, c.dur); cardAt(c, tU + 0.3, '🎪 A LONA DO CIRCO', { y: 60, b: '#e0263a', size: 62 }); c.sfx('pad', tU, 0.5); }
  if (t < tE) altm(c, km, 61); vig(c, '255,60,0', 0.35);
};
let LN = null;
function lona(c, p, ry) { const T = c.THREE; if (!LN) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#e0263a'; x.fillRect(i * 32, 0, 32, 256); } const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; const g = new T.PlaneGeometry(1.3, 0.85, 14, 8); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.05 * Math.sin(q.getX(i) * 9) * (0.6 - q.getY(i))); g.computeVertexNormals(); LN = new T.Mesh(g, new T.MeshLambertMaterial({ map: tx, side: T.DoubleSide, emissive: 0x301010 })); c.ENV.venus.g.add(LN); } LN.visible = true; LN.position.set(...p); LN.rotation.y = ry; }
SHOTS.b29 = (c) => {
  const t = c.t; reset(c); hide(c, ['genival']); const tM = at(c, 'botou'), tS = at(c, 'e subiu'), tA = at(c, 'amarrado'), tQ = at(c, 'Quarenta e sete'), tL = at(c, 'sessenta'); const km = 47.0 + 0.3 * (1 - prog(t, 0, tQ)), tp = 64; c.sfx('wind', tS, 0.9);
  if (t < tS) { if (t > tM) { gear(c, 'genival'); GEAR.genival[1].children[0].visible = true; } const O = VEN_OFIC; VN(c, fallP(km, { empty: true, chest: 1, lonaOut: true })); c.glow([O[0] + 4, 2.4, O[2] + 5], 0xffd8a0, 9); c.track('genival', [{ t: 0, p: [O[0] + 4, 0, O[2] + 2.4], ry: 0, a: t > tM ? 'idle' : 'wipe', e2: t > tM ? 'angry' : 'neutral', over: t > tM ? { lsx: 0.4, rsx: 0.4, lel: 1.4, rel: 1.4, lsz: 0.6, rsz: 0.6 } : { rsx: 1.3 + 0.15 * Math.sin(t * 8), rsz: 0.1 + 0.3 * Math.sin(t * 5), rel: 0.5, lsx: 1.2, lel: 0.5, hx: 0.3 } }]); if (t <= tM) lona(c, [O[0] + 4, 1.18, O[2] + 2.96], 0); pan(c, [O[0] + 4.8, 1.9, O[2] + 7], [O[0] + 4.5, 1.8, O[2] + 6.1], [O[0] + 4, 1.35, O[2] + 2.4], null, 46, 0, tS); c.sfx('zip', tM, 0.5); }
  else { const k = prog(t, tS, tQ + 0.5); const th = lerp(62, 27, ease.o(k)) * PI / 180; gear(c, 'genival'); GEAR.genival[1].children[0].visible = true; const P = [-2.6, 6 + 40 * Math.cos(th), 40 * Math.sin(th)]; VN(c, fallP(km, { wind: 1, windAt: [0, 25, 10], rope: [P[0] + 0.1, P[1] + 0.55, P[2] + 0.3], acid: 0.5, acidAt: [P[0], P[1] - 6, P[2]] })); const s = Math.sin(t * 5); c.track('genival', [{ t: 0, p: [P[0], P[1] - 0.42, P[2] + 0.35], ry: PI - 0.5, a: 'idle', e2: 'angry', rx: 0, over: { lean: 0.55, hx: -0.35, lsx: 1.7 + 0.3 * s, rsx: 1.7 - 0.3 * s, lel: 0.5, rel: 0.5, lhx: 0.9 + 0.3 * s, rhx: 0.5 - 0.3 * s, lkn: 1.0, rkn: 0.7, hipY: 0.82 } }]);
    c.glow([P[0] + 2.5, P[1] + 3, P[2] + 2.5], 0xffe0b0, 16); if (t < tA) c.camSet([P[0] + 5.5, P[1] + 1.5, P[2] + 5.5], [P[0] + 0.3, P[1] + 1.0, P[2]], 48); else if (t < tQ) c.camSet([P[0] - 30, P[1] + 14, P[2] + 34], [0, 28, 6], 50); else c.camSet([P[0] + 4.2, P[1] + 2.3, P[2] + 2.6], [P[0] + 0.2, P[1] + 1.1, P[2]], 48); c.shake(0.8); c.sfx('rustle', tA, 0.6); } if (t > tS) altm(c, t > tQ ? 47 : km, t > tL ? tp : 40 + (50 - km) * 8); vig(c, '255,60,0', 0.6); if (t > tL) c.sfx('dramatic', tL, 0.5);
};
SHOTS.b30 = (c) => {
  const t = c.t; reset(c); const tC = at(c, 'ele costurou'), tF = at(c, 'Quando fechou'), tL = at(c, 'lá embaixo'), tB = at(c, 'E a bolha'), tP = at(c, 'ficou parada');
  if (t < tL) { hide(c, ['genival']); const pa = t < tF ? 0.15 + 0.75 * prog(t, 0, tF) : lerp(0.9, 1, prog(t, tF, tF + 0.6)); VN(c, fallP(47, { wind: 0.9, windAt: [0, 25, 10], rope: ropeTo([0, -0.3, 0]), patch: pa, tear: 1 })); gen(c, 'kneel', t > tF + 0.3 ? 'happy' : 'angry', { over: { rsx: 1.3 + 0.35 * Math.sin(t * 6), rel: 0.8 + 0.4 * Math.cos(t * 6), rsz: 0.05 + 0.04 * Math.sin(t * 40), lsx: 1.2, lel: 0.6, hx: 0.35 } }); if (t < tC) pan(c, [3.6, 46.8, 21.4], [2.6, 46.4, 20.4], [-1.9, 44.5, 14.4], null, 46, 0, tC); else if (t < tF) pan(c, [1, 49.5, 20], [0.5, 49, 19], [-1.0, 43.6, 14.6], null, 46, tC, tF); else pan(c, [2.0, 45.8, 19.6], [1.4, 45.6, 19.0], [-2.4, 44.6, 14], null, 46, tF, tL); c.shake(0.45); c.glow([0.5, 47.5, 18], 0xffe0b0, 18); altm(c, 47, 64); c.sfx('click', tF + 0.5, 0.7); for (let i = 0; i < 5; i++) c.sfx('zip', 0.4 + i * 0.9, 0.3); }
  else { hide(c, ['nilo', 'lorena', 'noemia']); const r = 0.24 * ease.oo(prog(t, tL + 0.5, tB)); VN(c, fallP(47, { wind: 0.2, patch: 1, tear: 1, bub: r > 0.01 ? [[0.62 * prog(t, tL + 0.5, tB + 0.2) - 0.05, 1.5 + 0.02 * Math.sin(t * 1.5), 4.75, r]] : [] })); S(c, 'nilo', -0.3, 4, 0.35, 'idle', t > tP ? 'happy' : 'worried', t < tB ? { over: BLOW, hold: 'wand' } : { hold: 'cup', gx: 0.7 }); S(c, 'lorena', -2.2, 2.6, 0.6, 'idle', t > tP ? 'surprised' : 'worried'); S(c, 'noemia', 2.6, 2.4, -0.5, 'idle', t > tP ? 'surprised' : 'worried'); people(c, 14, i => ({ p: [-7 + i * 1.1, 0, -0.5 - (i % 3)], ry: 0, a: 'idle', e: 'worried', s: i % 4 ? 0.92 : 0.6 })); pan(c, [0.6, 1.6, 8.4], [0.35, 1.5, 7.0], [0.1, 1.3, 4], null, 46, tL, c.dur); if (t > tP) { cardAt(c, tP, '🫧 PARADA!', { y: 60, size: 70 }); c.sfx('twinkle', tP, 0.7); } }
};
SHOTS.b31 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'nilo', 'noemia']); const t8 = at(c, 'quarenta e oito'), tV = at(c, 'A vila estava'); const up = t > t8; const km = up ? 48 : 47; const V0 = fallP(km, { wind: 0.2, patch: 1, alarm: !up, heat: up ? lerp(0.7, 0.1, prog(t, t8, c.dur)) : 0.7, sink: up ? lerp(34, 4, prog(t, t8, c.dur)) : 34 });
  if (t < tV) { VN(c, V0); const q = up ? 'cheer' : 'idle'; S(c, 'lorena', 5.5, -9.0, up ? 0.3 : 2.7, q, up ? 'happy' : 'worried'); S(c, 'nilo', 8.4, -8.9, up ? -0.2 : PI + 0.4, q, up ? 'happy' : 'worried'); S(c, 'noemia', 9.6, -9.6, up ? -0.4 : PI + 0.7, q, up ? 'happy' : 'worried'); pan(c, [7.1, 2.4, -2.8], [7.1, 2.3, -4.6], [7.0, 1.95, -11], null, 48, 0, tV); c.sfx('heartbeat', 0.3, 0.5); c.sfx('tada', t8, 0.7); c.sfx('cheer', t8 + 0.1, 0.6); if (up) bigAt(c, t8, '⬆ 48 KM!', { color: '#7dff9a', glow: 'rgba(120,255,150,.6)', y: 130, size: 130 }); }
  else { hide(c); VN(c, { ...V0, trees: 1 }); const k = prog(t, tV, c.dur); c.camSet([-60, 26 - k * 16, 104], [0, 2 + k * 4, 0], 48); altm(c, 48 + k, 56 - 8 * k, { ok: true }); }
};

// ================= FINAL =================
const LATER = { tod: 'day', more: 1, trees: 1.2, plant: 1.2, patch: 1, sunA: 0.6 };
SHOTS.b32 = (c) => {
  const t = c.t; reset(c); hide(c, ['nilov']); const tH = at(c, 'Hoje são'), tC = at(c, 'E o chefe'), tN = at(c, 'é o Nilo');
  if (t < tC) { hide(c); VN(c, { ...LATER }); pan(c, [60, 60, 190], [-30, 44, 170], [0, 0, -60], null, 54, 0, tC); if (t < tH) title(c, '⏩ ANOS DEPOIS', 0.3, { bg: '#3a7a4a' }); else bigAt(c, tH + 0.5, '+10 CIDADES-BALÃO', { y: 120, size: 100 }); }
  else { VN(c, { ...LATER, bub: bubbles(t, { o: [0.1, 2.0, 4.7], n: 50, life: 5, spread: 2.0, s: 1.6, rise: 1.2 }) }); S(c, 'nilov', 0, 4, 0.1, t > tN ? 'cheer' : 'idle', 'happy', t > tN ? { hold: 'cup' } : { over: BLOW, hold: 'wand' }); for (let i = 0; i < 6; i++) c.mini(i, { p: [(i < 3 ? -3.6 + i * 1.05 : 1.3 + (i - 3) * 1.05), 0, 3.6 - (i % 2) * 0.7], ry: i < 3 ? 0.3 : -0.3, a: 'cheer', e: 'happy', s: 0.62 }); pan(c, [0.5, 1.9, 9.6], [0.3, 1.8, 8.4], [0, 1.5, 4], null, 48, tC, c.dur); if (t > tN) title(c, '🫧 CHEFE DOS CAÇADORES DE FURO', tN, { bg: '#8338ec', size: 58 }); c.sfx('cheer', tN, 0.4); }
};
SHOTS.b33 = (c) => {
  const t = c.t; reset(c); hide(c); const tR = at(c, 'um remendo'), tN = at(c, 'Ninguém'); VN(c, { ...LATER, tear: 1 }); if (t < tR) pan(c, [-40, 60, 90], [-16, 56, 52], [0, 20, 0], [0, 40, 12], 48, 0, tR); else pan(c, [3, 51, 26], [1.6, 48.5, 23], [0, 43, 14.6], null, 46, tR, c.dur); c.sfx('twinkle', tR, 0.5); if (t > tN) cardAt(c, tN, '🎪 ❤️', { y: 70, size: 90, b: '#e0263a' });
};
SHOTS.b34 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'genival', 'noemia', 'nilov']); const tS = at(c, 'Sobreviveu porque'), tC = at(c, 'cada um soltou'); const D = { ...LATER, tod: 'dusk', sunA: 0.14, lamp: 1 }; VN(c, D);
  if (t < tS) { hide(c); pan(c, [-120, 40, 190], [-90, 30, 170], [0, 4, -20], null, 50, 0, tS); } else { S(c, 'genival', -1.9, 4.2, 0.15, 'idle', 'happy'); S(c, 'lorena', -0.65, 4, 0.05, 'idle', 'happy'); S(c, 'nilov', 0.65, 4, -0.05, 'idle', 'happy', { hold: 'cup' }); S(c, 'noemia', 1.9, 4.2, -0.15, 'idle', 'happy'); people(c, 20, i => ({ p: [-8 + (i % 10) * 1.75, 0, 0.6 - Math.floor(i / 10) * 1.6], ry: 0, a: 'idle', e: 'happy', s: i % 4 ? 0.92 : 0.62 })); c.glow([0, 3, 8], 0xffd8a8, 14); pan(c, [0.4, 2.2, 11.5], [0.2, 2.0, 9.4], [0, 1.5, 4], null, 46, tS, c.dur); cardAt(c, tC, 'CADA UM SOLTOU <span style="color:#ffd21f">O QUE ERA SEU</span>', { b: '#ffd21f', y: 60 }); }
};
SHOTS.b35 = (c) => {
  const t = c.t; reset(c); hide(c, ['lorena', 'genival', 'noemia', 'nilov']); const tJ = at(c, 'O que você'), tI = at(c, 'Se inscreve'), tP = at(c, 'me conta onde'); VN(c, { ...LATER, bub: bubbles(t, { o: [-0.2, 2.2, 3.6], n: 34, life: 6, spread: 2.4, s: 1.5 }) });
  S(c, 'lorena', -3.2, 3.6, 0.15, 'wave'); S(c, 'nilov', -1.9, 4, 0.05, 'wave', 'happy', { hold: 'cup' }); S(c, 'genival', -0.6, 3.8, -0.05, 'idle'); S(c, 'noemia', 0.7, 3.6, -0.15, 'wave'); pan(c, [0, 2.4, 11.4], [0, 2.2, 10.2], [0, 1.4, 4], null, 46); if (t > tJ && t < tI) cardAt(c, tJ, '🛋️ 📺 🎹 🚲 ?', { y: 70, size: 76, b: '#ffd21f' }); if (t > tI) subBtn(c, tI); if (t > tP) cardAt(c, tP, '💬 ONDE A HUMANIDADE RECOMEÇA DEPOIS?', { b: '#ffd21f', y: 90, size: 44 }); c.state.fade = prog(t, c.dur - 0.8, c.dur);
};
for (const k of Object.keys(SHOTS)) { const f = SHOTS[k]; SHOTS[k] = (c) => { if (LN) LN.visible = false; if (SC) SC.visible = false; for (const n in GEAR) GEAR[n][1].children[0].visible = true; f(c); }; }
