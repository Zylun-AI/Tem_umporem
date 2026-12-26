// LONGO: "E se a humanidade tivesse que recomeçar em Mercúrio?" — palito, 1920x1080.
// Cenário novo: 'mercurio' (engine/envs36.js): a Vila Girassol (5 módulos em MER_MODS, x −30..30, deck y=2) anda pra −x em cima dos trilhos (z=±1,2);
// a cidade fica parada no mundo e o CHÃO anda com p.dist (1 m/s ≈ 3,6 km/h). Penhasco em z≈−34. Amanhecer vem de +x (p.dawn, p.glow, p.peaks, p.sun).
// Interior da cidade = `seahab` {space:true} (sala x −6..6, z −3,5..3,5); gaiola do canário Pingo desenhada aqui (CAGE em (2.6, ·, −3.0)).
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, subBtn } from '/engine/kit.js';
import { MER_MODS, MER_PILE, MER_BREAK, MER_CLIFF } from '/engine/envs36.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  estela: { style: 'palito', ...P0, shirt: 0xe8a020, trim: 0x2b2d42, shorts: 0x3a4a5a, hair: 'lia', scale: 0.96 },
  belmiro: { style: 'palito', ...P0, shirt: 0x2a5a9a, trim: 0xe8a020, shorts: 0x3a3a4a, hair: 'old', cap: 0x2a5a9a },
  regina: { style: 'palito', ...P0, shirt: 0xf0ece4, trim: 0xd62828, shorts: 0x3a3a4a, hair: 'lia', scale: 0.96 },
  pietro: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffd21f, shorts: 0x2b2d42, cap: 0x2aa04a, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#ffd21f'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 690, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const bigAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const pan = (c, p0, p1, l0, l1, f = 46, t0 = 0, t1 = c.dur) => c.cam([{ t: t0, p: p0, l: l0, f }, { t: t1, p: p1, l: l1 ?? l0, f }]);
const fic = (c) => c.ui('<div class="abs" style="left:1700px;top:1010px;font-size:28px;color:#fff;opacity:.8">(ficção)</div>');
const flash = (c, t0, col = '255,240,220') => { const k = 1 - prog(c.t, t0, t0 + 0.4); if (c.t > t0 && k > 0) tint(c, `rgba(${col},${0.4 * k})`); };
const S = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => c.track(n, [{ t: 0, p, ry, a, e2, ...o }]);
const SU = (c, n, p, ry, a = 'idle', e2 = 'happy', o = {}) => S(c, n, p, ry, a, e2, { suit: true, ...o });
const noMini = (c, n = 120) => { for (let i = 0; i < n; i++) { c.mini(i, { p: [0, -60, 0] }); suitM(c, i, false); } };
const suitM = (c, i, on = true) => { const m = c.MINI[i]; if (m && m.helmet) { m.helmet.visible = on; m.pack.visible = on; if (m.rim) m.rim.visible = on; } };
const ME = (c, p = {}) => c.env('mercurio', p);
const HAB = (c, p = {}) => { c.env('seahab', Object.assign({ space: true }, p)); return cage(c); };

// ---------- gaiola do Pingo (dentro da seahab) ----------
let CG = null;
function cage(c) {
  if (CG) return CG; const T = c.THREE; const g = new T.Group(); g.position.set(2.6, 0, -2.9); c.ENV.seahab.g.add(g);
  const lam = (col) => new T.MeshLambertMaterial({ color: col });
  { const m = new T.Mesh(new T.BoxGeometry(1.0, 0.9, 0.6), lam(0x8a6a4a)); m.position.y = 0.45; g.add(m); }
  { const b = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.05, 20), lam(0xd8b050)); b.position.y = 0.93; g.add(b); const tp = new T.Mesh(new T.SphereGeometry(0.3, 16, 8, 0, PI * 2, 0, PI / 2), new T.MeshLambertMaterial({ color: 0xd8b050, wireframe: true })); tp.position.y = 1.55; g.add(tp);
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; const w = new T.Mesh(new T.CylinderGeometry(0.008, 0.008, 0.62, 4), lam(0xd8b050)); w.position.set(Math.cos(a) * 0.3, 1.24, Math.sin(a) * 0.3); g.add(w); }
    const per = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.5, 6), lam(0x6b4a2f)); per.rotation.z = PI / 2; per.position.y = 1.12; g.add(per); }
  const bird = new T.Group(); bird.position.set(0, 1.2, 0); g.add(bird);
  { const body = new T.Mesh(new T.SphereGeometry(0.09, 14, 10), lam(0xffd21f)); body.scale.set(0.85, 1, 1.25); bird.add(body); const head = new T.Group(); head.position.set(0, 0.1, 0.07); bird.add(head);
    const hm = new T.Mesh(new T.SphereGeometry(0.065, 12, 10), lam(0xffd21f)); head.add(hm); const bk = new T.Mesh(new T.ConeGeometry(0.02, 0.05, 6), lam(0xff8a20)); bk.rotation.x = PI / 2; bk.position.z = 0.07; head.add(bk);
    for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.012, 6, 6), new T.MeshBasicMaterial({ color: 0x111111 })); e.position.set(s * 0.04, 0.02, 0.05); head.add(e); }
    const tail = new T.Mesh(new T.BoxGeometry(0.05, 0.015, 0.1), lam(0xe8b810)); tail.position.set(0, -0.02, -0.13); tail.rotation.x = 0.4; bird.add(tail); bird.userData.head = head; }
  CG = { g, bird }; return CG;
}
const sing = (c, on, t0 = 0) => { const B = cage(c).bird, t = c.t; B.userData.head.rotation.x = on ? -0.3 + Math.sin(t * 14) * 0.25 : 0.35; B.position.y = 1.2 + (on ? Math.abs(Math.sin(t * 7)) * 0.02 : 0);
  if (on && t > t0) for (let i = 0; i < 2; i++) { const k = ((t * 0.7 + i * 0.5) % 1); c.tag([2.6 + 0.2 + k * 0.4, 1.55 + k * 0.6, -2.85], '♪', 'gold', 0, 99); } };

// cidade andando: chão anda dist = d0 + t (1 m/s)
const MOVE = (c, o = {}) => ME(c, Object.assign({ dist: (o.d0 || 0) + c.t * (o.v ?? 1) }, o));
// vista de lado da cidade inteira
const WIDE = (c, t0, t1, z = 60) => pan(c, [-40, 16, z], [-30, 15, z - 4], [0, 6, 0], [4, 6, 0], 46, t0, t1);
// figurantes de traje do lado da cidade
const crowdOut = (c, n, x0, x1, z0, z1, ry, a = 'idle', i0 = 0) => { for (let i = 0; i < n; i++) { const u = ((i * 0.7548777 + 0.31) % 1), v = ((i * 0.5698403 + 0.17) % 1); c.mini(i0 + i, { p: [lerp(x0, x1, u), 0, lerp(z0, z1, v)], ry, a: typeof a === 'function' ? a(i) : a, e: 'worried', s: i % 6 === 0 ? 0.62 : 0.95 }); suitM(c, i0 + i, true); } };

// ===================== GANCHO =====================
SHOTS.b01 = (c) => { const t = c.t; const tM = at(c, 'Mas hoje'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ME(c, { dist: t, glow: 0.3 }); pan(c, [-52, 13, 42], [-44, 12, 38], [0, 5, 0], [-4, 5, 0], 44, t0, t1); fic(c); }],
    [tM, (t0, t1) => { const k = prog(t, tM, tM + 0.8); ME(c, { dist: tM + ease.o(k) * 0.6, alarm: 1, glow: 0.6, peaks: 1 }); pan(c, [-58, 5, 16], [-55, 5, 14], [-30, 4, 0], null, 46, t0, t1); c.shake(0.25 * (1 - k)); stampAt(c, tM + 0.2, '🛑 PAROU', { color: '#ff3b30' }); c.sfx('alarm', tM + 0.3, 0.35); }]]);
  if (t < 0.6) tint(c, `rgba(0,0,0,${1 - t / 0.6})`); c.sfx('engine', 0.1, 0.25); c.sfx('crash', tM, 0.4); };

SHOTS.b02 = (c) => { const t = c.t; const tQ = at(c, 'quatrocentos'), tM = at(c, 'quarenta minutos'); hide(c, ['estela']); noMini(c);
  cuts(c, [[0, (t0, t1) => { ME(c, { dist: 2, alarm: 1, glow: 1, peaks: 1, dawn: 900 }); pan(c, [10, 9, 14], [14, 9.5, 14], [400, 30, -40], null, 46, t0, t1); cardAt(c, t0 + 0.4, '🌅 O SOL VAI NASCER', { b: '#ffa040', y: 80 }); }],
    [tQ, (t0, t1) => { ME(c, { dist: 2, alarm: 1, glow: 1, peaks: 1, dawn: 900 }); SU(c, 'estela', [40, 0, 5], PI / 2, 'idle', 'scared'); c.frame('estela', { yaw: 0.5, d: 3.4, f: 44, t0, t1, to: { d: 3.0 } }); bigAt(c, t0 + 0.1, '🔥 +400 °C', { x: 1460, y: 300, color: '#ff6a3a', glow: 'rgba(255,90,40,.6)' }); if (t > tM) bigAt(c, tM, '⏱️ 40 MIN', { x: 1460, y: 520, size: 110, color: '#fff', glow: 'rgba(255,255,255,.5)' }); }]]);
  c.sfx('heartbeat', 0.2, 0.4); };

SHOTS.b03 = (c) => { hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  bigAt(c, 0.2, '⏪ 6 ANOS ANTES', { y: 540, size: 150, color: '#fff', glow: 'rgba(120,200,255,.7)' }); c.sfx('whoosh', 0.1, 0.5); };

// ===================== COMEÇO =====================
const sombra = (c, k) => c.ui(`<div class="abs" style="left:1180px;top:150px;width:640px;height:300px;border-radius:26px;background:rgba(5,8,18,.85);border:5px solid #9ad8ff;transform:scale(${k})">
  <div class="abs" style="left:30px;top:70px;width:150px;height:150px;border-radius:50%;background:radial-gradient(#fff6c0,#ffb030);box-shadow:0 0 60px #ffb030"></div>
  <div class="abs" style="left:250px;top:50px;width:170px;height:190px;border-radius:45%;background:radial-gradient(rgba(150,140,130,.95),rgba(80,70,60,.6) 60%,rgba(60,50,40,0));"></div>
  <div class="abs" style="left:500px;top:110px;width:80px;height:80px;border-radius:50%;background:radial-gradient(#cfe8ff,#5a8ac0)"></div>
  <div class="abs" style="left:240px;top:250px;font-size:30px;color:#fff;font-weight:900">POEIRA</div><div class="abs" style="left:490px;top:205px;font-size:30px;color:#fff;font-weight:900">TERRA</div></div>`);
SHOTS.b04 = (c) => { const t = c.t; const tG = at(c, 'Grande Sombra'), tA = at(c, 'A Terra foi'); hide(c, ['estela', 'belmiro']); noMini(c);
  c.env('farm', { cycle: 0.5, dead: 1, plant: 1 }); S(c, 'estela', [-1.5, 0, 4.5], PI + 0.2, 'lookup', 'worried'); S(c, 'belmiro', [0.6, 0, 4.8], PI - 0.2, 'idle', 'sad');
  if (t < tA) pan(c, [3, 2.2, 13], [2.2, 2.0, 11], [0, 1, 2], null, 46); else pan(c, [2, 1.2, 9], [2, 1.4, 8.5], [-2, 4, -10], null, 46, tA, c.dur);
  tint(c, 'rgba(60,80,120,.45)'); if (t > 0.3 && t < tA) sombra(c, pop(t, 0.3, 0.3) || 1); if (t > tG) title(c, '🌑 A GRANDE SOMBRA', tG, { bg: '#2a3a5a', top: t < tA ? 880 : 70 }); if (t > tA) stampAt(c, tA, '🥶 FRIO', { color: '#9ad8ff' }); c.sfx('wind', 0.2, 0.4); fic(c); };

SHOTS.b05 = (c) => { const t = c.t; const tC = at(c, 'com mais sol'); hide(c, ['estela', 'pietro']); noMini(c); c.env('plane', { space: true });
  const seats = []; for (let r = 0; r < 6; r++) for (const x of [-2.0, -1.15, 1.15, 2.0]) seats.push([x, 6 - 1.4 * r]); seats.forEach(([x, z], i) => { if (i === 5 || i === 6) return; c.mini(i, { p: [x, 0.22, z], ry: PI, a: 'sit', e: i % 3 ? 'happy' : 'neutral' }); });
  S(c, 'estela', [-1.15, 0.22, 6 - 1.4], PI, 'sit', 'happy'); S(c, 'pietro', [1.15, 0.22, 6 - 1.4], PI, 'sit', 'happy');
  if (t < tC) { pan(c, [0, 2.2, -4], [0, 2.1, -3], [0, 0.9, 6], null, 50); bigAt(c, 0.4, '👥 300 BRASILEIROS', { y: 160, size: 110 }); }
  else { pan(c, [0.2, 1.6, 1.6], [0.2, 1.6, 2.0], [0, 1.1, 4.6], null, 46, tC, c.dur); cardAt(c, tC + 0.2, '☀️ O LUGAR COM MAIS SOL', { b: '#ffd21f', y: 80 }); }
  c.sfx('engine', 0.1, 0.2); fic(c); };

// mapinha do sistema solar
const solar = (c, k, hi = true) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;opacity:${k}">
  <div class="abs" style="left:-260px;top:280px;width:520px;height:520px;border-radius:50%;background:radial-gradient(#fffbe0,#ffc040 55%,#ff8a20);box-shadow:0 0 140px 40px rgba(255,170,60,.7)"></div>
  ${[[470, 40, '#a8a49c', 'MERCÚRIO'], [720, 70, '#e8d8a8', 'VÊNUS'], [1010, 74, '#4a90e0', 'TERRA'], [1320, 50, '#d06a3a', 'MARTE']].map(([x, r, cc, n], i) => `<div class="abs" style="left:${x - r}px;top:${540 - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff8,${cc} 45%,#0006);${i === 0 && hi ? 'box-shadow:0 0 0 8px #ffd21f,0 0 50px #ffd21f;' : ''}"></div><div class="abs" style="left:${x - 120}px;top:${560 + r}px;width:240px;text-align:center;font-size:${i === 0 ? 40 : 30}px;font-weight:900;color:${i === 0 ? '#ffd21f' : '#fff'}">${n}</div>`).join('')}</div>`);
SHOTS.b06 = (c) => { const t = c.t; const tY = at(c, 'mais de três vezes'), tS = at(c, 'sete vezes'); hide(c, []); noMini(c); c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46);
  tint(c, '#05060c'); solar(c, clamp(t / 0.5)); if (t > tY) cardAt(c, tY, '☀️ SOL 3x MAIOR', { x: 1300, y: 120, b: '#ffa040' }); if (t > tS) cardAt(c, tS, '💡 LUZ ATÉ 7x MAIS FORTE', { x: 1300, y: 830, b: '#ffd21f' }); c.sfx('riser', 0.1, 0.3); };

SHOTS.b07 = (c) => { const t = c.t; const tA = at(c, 'oitenta e oito'), tD = at(c, 'cento e setenta e seis'); hide(c, []); noMini(c); ME(c, { dist: 0, glow: 0.3 });
  pan(c, [-75, 18, 56], [-68, 17, 52], [0, 4, 0], null, 46); vig(c, '0,0,0', 0.8);
  if (t > tA) bigAt(c, tA, '1 ANO = 88 DIAS', { y: 220, size: 110, color: '#9ad8ff', glow: 'rgba(120,200,255,.6)' }); if (t > tD) bigAt(c, tD, '1 DIA = 176 DIAS', { y: 420, size: 130 }); };

SHOTS.b08 = (c) => { const t = c.t; const tQ = at(c, 'quatrocentos e trinta'), tN = at(c, 'cento e oitenta'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { ME(c, { dist: 0, dawn: 90, glow: 1, peaks: 1, sun: 0.8, pile: 8 }); pan(c, [60, 6, 30], [70, 6, 28], [140, 2, 0], null, 48, t0, t1); if (t > tQ) { bigAt(c, tQ, '🔥 430 °C', { color: '#ff6a3a', glow: 'rgba(255,90,40,.7)', size: 160 }); tint(c, 'rgba(255,120,40,.12)'); } }],
    [tN - 0.3, (t0, t1) => { ME(c, { dist: 0, glow: 0.2, peaks: 0 }); pan(c, [-80, 8, 30], [-86, 8, 28], [-150, 2, -10], null, 48, t0, t1); bigAt(c, tN, '🥶 −180 °C', { color: '#9ad8ff', glow: 'rgba(120,200,255,.7)', size: 160 }); tint(c, 'rgba(40,80,160,.15)'); }]]); };

const jump = (t, t0, per = 1.6, h = 1.6) => { if (t < t0) return 0; const k = ((t - t0) % per) / per; return 4 * h * k * (1 - k); };
SHOTS.b09 = (c) => { const t = c.t; const tG = at(c, 'a gravidade'), tQ = at(c, 'Quem pesa'); hide(c, ['estela', 'pietro']); noMini(c); ME(c, { dist: 0, glow: 0.3 });
  if (t < tG) { pan(c, [-52, 2.5, 14], [-51, 3.5, 14], [-44, 14, -30], null, 50); cardAt(c, 0.3, '⭐ CÉU PRETO, ATÉ DE DIA', { b: '#9ad8ff', y: 820 }); }
  else { const y1 = jump(t, tG + 0.3), y2 = jump(t, tG + 0.9); SU(c, 'estela', [-44, y1, 6], 0.4, y1 > 0.05 ? 'cheer' : 'idle', 'happy'); SU(c, 'pietro', [-41.5, y2, 6.4], -0.3, y2 > 0.05 ? 'cheer' : 'idle', 'happy');
    pan(c, [-43, 2.4, 14], [-43, 2.6, 13], [-43, 2.0, 6], null, 46, tG, c.dur); bigAt(c, tG + 0.2, '38%', { x: 1500, y: 260, size: 170 }); if (t > tQ) cardAt(c, tQ, '⚖️ 100 KG → 38 KG', { x: 1500, y: 420, b: '#7ad88a' }); } };

SHOTS.b10 = (c) => { const t = c.t; const tI = at(c, 'Ela tinha'), tF = at(c, 'É só fugir'); hide(c, ['estela']); noMini(c); HAB(c); sing(c, false);
  S(c, 'estela', [-3.2, 0, -0.5], -PI / 2 + 0.3, t < tI ? 'idle' : 'point', t < tI ? 'happy' : 'smirk');
  c.frame('estela', { yaw: 0.5, d: 3.4, f: 44, to: { d: 3.0 } }); title(c, 'ESTELA · ENGENHEIRA DE TRILHOS', 0.3, { bg: '#e8a020', size: 62 }); if (t > tF) stampAt(c, tF, '🏃 FUGIR DO SOL', { color: '#ffd21f' }); };

SHOTS.b11 = (c) => { const t = c.t; const tB = at(c, 'Ele conhecia'); hide(c, ['belmiro']); noMini(c); ME(c, { dist: 0, glow: 0.3, pile: 8 });
  if (t < tB) { SU(c, 'belmiro', [-40, 0, 3.4], -0.6, 'idle', 'happy'); pan(c, [-44, 2.4, 9], [-43.5, 2.3, 8.4], [-38.5, 2.2, 0], null, 46); }
  else { SU(c, 'belmiro', [-42, 0, 2.3], -PI / 2, 'kneel', 'smirk'); pan(c, [-44.5, 1.1, 5.6], [-44.2, 1.1, 5.2], [-42, 0.7, 1.6], null, 44, tB, c.dur); c.sfx('clang', tB + 0.3, 0.3); cardAt(c, tB + 0.2, '👂 TRILHO PELO BARULHO', { b: '#7ad88a', y: 820 }); }
  title(c, 'SEU BELMIRO · MAQUINISTA', 0.3, { bg: '#2a5a9a', size: 62 }); if (t < tB) cardAt(c, 0.8, '🚂 TRENS DE +3 KM', { b: '#ffd21f', y: 820 }); };

SHOTS.b12 = (c) => { const t = c.t; const tP = at(c, 'E o Pietro'), tN = at(c, 'Nas minas'); hide(c, ['regina', 'pietro']); noMini(c); HAB(c);
  S(c, 'regina', [-1.0, 0, 0.4], -0.6, 'idle', 'happy'); S(c, 'pietro', [1.5, 0, -2.0], 0.5, 'idle', 'happy'); sing(c, true, tP);
  cuts(c, [[0, (t0, t1) => { c.frame('regina', { yaw: 0.3, d: 3.2, f: 44, t0, t1 }); title(c, 'DRA. REGINA', 0.3, { bg: '#d62828', size: 62 }); }],
    [tP, (t0, t1) => { pan(c, [0.6, 1.5, 0.4], [0.8, 1.45, 0.1], [2.5, 1.05, -2.6], null, 44, t0, t1); title(c, 'PIETRO, 10 ANOS + PINGO 🐤', t0 + 0.1, { bg: '#2aa04a', size: 62 }); if (t > tN) cardAt(c, tN, '⛏️ CANÁRIO = ALARME DE AR', { b: '#ffd21f', y: 840 }); }]]);
  c.sfx('twinkle', tP + 0.3, 0.3); };

// ===================== VANTAGENS =====================
SHOTS.b13 = (c) => { const t = c.t; const tL = at(c, 'logo na frente'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { MOVE(c, { d0: 10, glow: 0.6, peaks: 0.5 }); WIDE(c, t0, t1); title(c, '🌻 VILA GIRASSOL', t0 + 0.4, { bg: '#e8a020' }); }],
    [tL, (t0, t1) => { MOVE(c, { d0: 10, glow: 1, peaks: 1, dawn: 700 }); pan(c, [-90, 40, 20], [-80, 38, 18], [200, 0, 0], null, 50, t0, t1); cardAt(c, t0 + 0.2, '🌑 LADO ESCURO ⬅ · ➡ AMANHECER 🌅', { b: '#ffa040', y: 80 }); }]]);
  c.sfx('engine', 0.1, 0.25); fic(c); };

const globe = (c, k, t) => { const a = t * 0.4; c.ui(`<div class="abs" style="left:1340px;top:120px;width:480px;height:480px;opacity:${k}"><div class="abs" style="left:40px;top:40px;width:400px;height:400px;border-radius:50%;background:linear-gradient(90deg,#1a1c24 0%,#2a2c34 50%,#f0e0b0 50%,#ffd890 100%);border:6px solid #fff;overflow:hidden"></div>
  <div class="abs" style="left:228px;top:28px;width:24px;height:424px;background:linear-gradient(90deg,rgba(255,160,60,0),rgba(255,180,90,.9));"></div>
  <div class="abs" style="left:196px;top:224px;width:34px;height:34px;border-radius:50%;background:#e8a020;border:4px solid #fff;box-shadow:0 0 20px #ffd21f"></div>
  <div class="abs" style="left:60px;top:455px;font-size:30px;font-weight:900;color:#fff">NOITE</div><div class="abs" style="left:330px;top:455px;font-size:30px;font-weight:900;color:#ffd21f">DIA</div></div>`); };
SHOTS.b14 = (c) => { const t = c.t; const tT = at(c, 'três vírgula seis'), tV = at(c, 'A velocidade de uma'); hide(c, ['pietro']); noMini(c); MOVE(c, { d0: 30, glow: 0.6, peaks: 0.5 });
  SU(c, 'pietro', [-20, 0, 5.2], -PI / 2, 'walk', 'happy');
  if (t < tV) { pan(c, [-14, 3, 16], [-15, 3, 15], [-22, 2.5, 2], null, 46); globe(c, clamp(t / 0.5), t); if (t > tT) bigAt(c, tT, '3,6 KM/H', { x: 640, y: 220, size: 150 }); }
  else { c.frame('pietro', { yaw: 0.9, d: 3.6, f: 44, t0: tV }); bigAt(c, tV, '🚶 = 🌅', { x: 1400, y: 250, size: 150 }); } c.sfx('footsteps', 0.2, 0.3); };

SHOTS.b15 = (c) => { const t = c.t; const tM = at(c, 'um mastro'), tE = at(c, 'Energia que'); hide(c, []); noMini(c); MOVE(c, { d0: 50, glow: 1, peaks: 1, panel: clamp((t - tM) / 1.5) });
  if (t < tM) { pan(c, [-30, 6, 30], [-26, 6, 28], [0, 4, 0], null, 46); cardAt(c, 0.4, '🐢 NUNCA PARA · NUNCA CORRE', { b: '#7ad88a', y: 80 }); }
  else { pan(c, [14, 4, 24], [12, 6, 22], [0, 32, 0], [0, 38, 0], 50, tM, c.dur); if (t > tE) cardAt(c, tE, '⚡ ENERGIA SEM FIM', { b: '#ffd21f', y: 860 }); } };

SHOTS.b16 = (c) => { const t = c.t; const tG = at(c, 'pode haver gelo'), tC = at(c, 'Caminhões'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { c.env('void', {}); c.camSet([0, 1.5, 8], [0, 1.5, 0], 46); tint(c, '#05060c');
      c.ui(`<div class="abs" style="left:660px;top:140px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#c8c4bc,#7a7670 60%,#3a3836);box-shadow:0 0 60px rgba(255,255,255,.2)"></div><div class="abs" style="left:880px;top:150px;width:160px;height:60px;border-radius:50%;background:radial-gradient(#e8f6ff,#9ad8ff 60%,rgba(154,216,255,0))"></div><div class="abs" style="left:880px;top:670px;width:160px;height:60px;border-radius:50%;background:radial-gradient(#e8f6ff,#9ad8ff 60%,rgba(154,216,255,0))"></div>`);
      if (t > tG) cardAt(c, tG, '🧊 GELO NAS CRATERAS DOS POLOS', { b: '#9ad8ff', y: 820 }); }],
    [tC, (t0, t1) => { MOVE(c, { d0: 60, glow: 0.6, ice: true, rover: { x: lerp(120, 64, clamp((t - t0) / (t1 - t0))), z: 6, ry: PI, lights: 1, spin: t * 5 } }); pan(c, [70, 4, 18], [68, 4, 17], [56, 2, 2], null, 46, t0, t1); cardAt(c, t0 + 0.3, '🚚 VAGÃO-TANQUE', { b: '#9ad8ff', y: 80 }); }]]); };

const sunrise2 = (c, t, t0) => { const k = clamp((t - t0) / 3.2); const y = k < 0.4 ? 1 - k / 0.4 * 0.5 : k < 0.6 ? 0.5 + (k - 0.4) / 0.2 * 0.18 : 0.68 - (k - 0.6) / 0.4 * 0.7;
  c.ui(`<div class="abs" style="left:560px;top:160px;width:800px;height:420px;border-radius:26px;background:linear-gradient(#0a0c18,#26222a);border:5px solid #ffa040;overflow:hidden"><div class="abs" style="left:310px;top:${80 + y * 300}px;width:180px;height:180px;border-radius:50%;background:radial-gradient(#fffbe0,#ffc040);box-shadow:0 0 80px #ffb030"></div><div class="abs" style="left:0;top:330px;width:800px;height:90px;background:#3a3836"></div></div>`); };
SHOTS.b17 = (c) => { const t = c.t; const tV = at(c, 'volta um pouquinho'), tD = at(c, 'Dois nasceres'); hide(c, []); noMini(c); ME(c, { dist: 0, glow: 1, peaks: 1, sun: 0.4 });
  pan(c, [-20, 10, 16], [-18, 10, 15], [500, 10, 0], null, 46); sunrise2(c, t, 0.4); if (t > tD) cardAt(c, tD, '🌅🌅 2 NASCERES NO MESMO DIA', { b: '#ffa040', y: 820 }); };

// ===================== PREÇO =====================
SHOTS.b18 = (c) => { const t = c.t; const tN = at(c, 'nunca pode parar'), tV = at(c, 'Uma volta inteira'); hide(c, []); noMini(c); MOVE(c, { d0: 80, glow: 0.5 });
  if (t < tV) { pan(c, [-60, 5, 12], [-56, 5, 11], [-36, 4, 0], null, 46); if (t > tN) stampAt(c, tN, '⛔ NUNCA PARA', { color: '#ff3b30' }); if (t > tN + 1.5) cardAt(c, tN + 1.5, '🎄 NEM NO NATAL', { b: '#7ad88a', y: 80 }); }
  else { WIDE(c, tV, c.dur, 80); bigAt(c, tV, '1 VOLTA = 176 DIAS', { y: 200, size: 110 }); } };

SHOTS.b19 = (c) => { const t = c.t; const tE = at(c, 'Enterprise'), tM = at(c, 'mais de três quilômetros'); hide(c, []); noMini(c); MOVE(c, { d0: 100, glow: 0.4 });
  if (t < tE) { pan(c, [-8, 3, 18], [-12, 3, 18], [-40, 16, MER_CLIFF], null, 50); cardAt(c, 0.6, '🍎 O PLANETA ENCOLHEU · O CHÃO ENRUGOU', { b: '#ffd21f', y: 80 }); }
  else { pan(c, [30, 40, 40], [20, 38, 36], [-40, 10, MER_CLIFF], null, 50, tE, c.dur); cardAt(c, tE, '⛰️ ENTERPRISE RUPES · ~1.000 KM', { b: '#ffa040', y: 80 }); if (t > tM) bigAt(c, tM, '+3 KM DE ALTURA', { y: 300, size: 110 }); } };

SHOTS.b20 = (c) => { const t = c.t; const tT = at(c, 'Era a Terra'), tP = at(c, 'E o Pingo'); hide(c, ['pietro']); noMini(c);
  if (t < tP) { MOVE(c, { d0: 120, glow: 0.3 }); SU(c, 'pietro', [-60, 0, 8], -2.55, 'lookup', 'sad');
    c.frame('pietro', { yaw: 0.5, d: 3.4, f: 44, up: 0.4 }); if (t > tT) cardAt(c, tT, '🌍 A TERRA: UM PONTINHO AZUL', { b: '#5ac8ff', y: 80 }); }
  else { HAB(c, { power: 0.6 }); sing(c, true, tP); S(c, 'pietro', [2.4, 0, -1.6], PI, 'idle', 'sad'); pan(c, [0.6, 1.5, 0.4], [0.8, 1.45, 0.1], [2.5, 1.05, -2.6], null, 44, tP, c.dur); } };

const rule = (c, t0) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:960px;top:140px;transform:translate(-50%,0) scale(${s});background:#e8a020;border:8px solid #2b2d42;border-radius:20px;padding:24px 50px;color:#2b2d42;font-weight:900;font-size:54px;text-align:center;line-height:1.25">REGRA Nº 1<br><span style="font-size:46px">A CIDADE NUNCA PARA.<br>SE PARAR, TODO MUNDO AJUDA.</span></div>`); };
SHOTS.b21 = (c) => { const t = c.t; const tA = at(c, 'a cidade nunca para'); hide(c, ['estela', 'belmiro', 'regina', 'pietro']); noMini(c); HAB(c); sing(c, true);
  S(c, 'estela', [-2.4, 0, 0.0], 0.4, 'idle', 'happy'); S(c, 'belmiro', [-0.6, 0, -0.6], 0.1, 'idle', 'smirk'); S(c, 'regina', [1.0, 0, -0.4], -0.3, 'idle', 'happy'); S(c, 'pietro', [0.2, 0, 0.9], 0, 'cheer', 'happy');
  pan(c, [0, 1.9, 3.3], [0, 1.85, 3.0], [-0.4, 1.3, -0.5], null, 50); rule(c, tA - 0.6); };

// ===================== CLÍMAX =====================
SHOTS.b22 = (c) => { const t = c.t; const tP = at(c, 'Pedras despencaram'), tE = at(c, 'E o trilho'); hide(c, []); noMini(c);
  const rk = clamp((t - tP) / 2.2), bk = clamp((t - tE) / 0.6);
  cuts(c, [[0, (t0, t1) => { MOVE(c, { d0: -0.0, v: 0 , glow: 0.5 }); pan(c, [-50, 6, 20], [-48, 6, 19], [-36, 4, 0], null, 46, t0, t1); c.shake(0.5); stampAt(c, 0.3, '💥 TREMOR', { color: '#ffa040' }); c.sfx('boom', 0.2, 0.6); }],
    [tP - 0.2, (t0, t1) => { ME(c, { dist: 0, rocks: rk, broken: bk, glow: 0.5 }); pan(c, [-48, 6, 22], [-50, 6, 21], [MER_BREAK, 8, -8], [MER_BREAK, 3, -2], 48, t0, t1); c.shake(0.3 * (1 - rk)); c.sfx('crash', tP, 0.5);
      if (t > tE) stampAt(c, tE, 'TRILHO TORTO!', { color: '#ff3b30' }); }]]); };

SHOTS.b23 = (c) => { const t = c.t; const tC = at(c, 'A cidade parou'), tL = at(c, 'E lá atrás'); hide(c, ['belmiro']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const k = clamp(t / Math.max(0.5, tC)); ME(c, { dist: -6 + ease.o(k) * 6, rocks: 1, broken: 1, alarm: 1, glow: 0.6 }); pan(c, [-78, 4, 15], [-76, 4, 15], [-40, 2.5, 0], null, 46, t0, t1); c.sfx('saw', 0.2, 0.25); cardAt(c, 0.3, '🛑 FREIO!', { b: '#ff3b30', y: 80 }); }],
    [tC, (t0, t1) => { ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 0.7 }); SU(c, 'belmiro', [-38.5, 0, 4.0], -PI / 2 + 0.5, 'idle', 'worried'); c.frame('belmiro', { yaw: 0.4, d: 3.4, f: 44, t0, t1: tL }); if (t > tC + 0.3 && t < tL) stampAt(c, tC + 0.3, 'PARADA', { color: '#ffa040' }); }],
    [tL, (t0, t1) => { ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: 800 }); pan(c, [30, 10, 14], [34, 10, 14], [600, 40, -60], null, 40, t0, t1); cardAt(c, t0 + 0.3, '🏔️ OS PICOS JÁ PEGAM SOL', { b: '#ffa040', y: 80 }); }]]); };

SHOTS.b24 = (c) => { const t = c.t; const tP = at(c, 'o Pingo parou'), tV = at(c, 'Tinha um vazamento'), tF = at(c, 'Ele fechou'); hide(c, ['pietro']); noMini(c); HAB(c, { alarm: t > tV ? 1 : 0, haze: t > tV ? 0.3 : 0 }); sing(c, t < tP + 0.3);
  if (t < tF) { S(c, 'pietro', [2.4, 0, -1.4], PI, 'idle', t < tP + 0.4 ? 'neutral' : 'scared'); pan(c, [0.6, 1.5, 0.4], [0.8, 1.45, 0.2], [2.5, 1.05, -2.6], null, 44); if (t > tP + 0.5 && t < tV) stampAt(c, tP + 0.5, '🤫 SILÊNCIO', { color: '#fff', top: 760 }); if (t > tV) stampAt(c, tV, '⚠️ VAZAMENTO DE AR', { color: '#ff3b30', top: 760 }); }
  else { c.track('pietro', [{ t: tF, p: [2.4, 0, -1.4], ry: PI / 2 + 0.6, a: 'run', e2: 'scared' }, { t: c.dur, p: [-3.5, 0, 2.2], ry: -PI / 2 - 0.5, a: 'run', e2: 'scared' }]); pan(c, [0, 1.8, 3.2], [-0.4, 1.8, 3.2], [0, 1.0, 0], null, 50, tF, c.dur); c.sfx('door', tF + 0.2, 0.5); cardAt(c, tF + 0.3, '🚪 PORTA FECHADA', { b: '#7ad88a', y: 80 }); }
  c.sfx('alarm', tV, 0.3); };

SHOTS.b25 = (c) => { const t = c.t; const tT = at(c, 'trinta e cinco'), tR = at(c, 'Os trilhos reserva'); hide(c, ['estela']); noMini(c); ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: 700 });
  if (t < tR) { SU(c, 'estela', [MER_BREAK + 4, 0, 4.2], -PI / 2 - 0.4, 'phone', 'worried', { hold: 'phone' }); c.frame('estela', { yaw: 0.6, d: 3.6, f: 44, to: { d: 3.2 } }); if (t > tT) bigAt(c, tT, '⏱️ 35 MIN', { x: 1460, y: 280, size: 140, color: '#ff6a3a', glow: 'rgba(255,90,40,.6)' }); }
  else { pan(c, [30, 6, 16], [34, 6, 15], [MER_PILE[0], 0.5, MER_PILE[2]], null, 46, tR, c.dur); c.tag([MER_PILE[0], 1.4, MER_PILE[2]], 'TRILHOS RESERVA', 'gold', tR + 0.2, 99); } };

// trilho carregado por um grupo: centro (x,z), y no ombro
const RAIL_Y = 1.55;
const carriers = (c, names, x, z, a = 'carry') => names.forEach((n, i) => SU(c, n, [x - 2.25 + i * 1.5, 0, z + 0.45], -PI / 2, a, 'worried'));
SHOTS.b26 = (c) => { const t = c.t; const tR = at(c, 'a regra número um'), tG = at(c, 'Com a gravidade'), tQ = at(c, 'quatro pessoas'); hide(c, ['estela', 'belmiro', 'regina']); noMini(c);
  cuts(c, [[0, (t0, t1) => { ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: 650 }); crowdOut(c, 40, -30, 30, 5, 9, -PI / 2, 'walk'); pan(c, [-50, 4, 22], [-46, 4, 21], [0, 1.5, 6], null, 48, t0, t1); if (t > tR) title(c, 'REGRA Nº 1', tR, { bg: '#e8a020' }); }],
    [tG, (t0, t1) => { const x = lerp(38, 20, clamp((t - t0) / (t1 - t0))); ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: 650, pile: 6, carry: [[x, RAIL_Y, 5.45, 0]] });
      c.track('estela', [{ t: t0, p: [x - 2.25, 0, 5.9], ry: -PI / 2, a: 'carry', e2: 'worried', suit: true }, { t: t1, p: [x - 2.25, 0, 5.9], ry: -PI / 2, a: 'carry', e2: 'worried', suit: true }]);
      c.track('regina', [{ t: t0, p: [x + 0.75, 0, 5.9], ry: -PI / 2, a: 'carry', e2: 'worried', suit: true }]); c.track('belmiro', [{ t: t0, p: [x - 0.75, 0, 5.0], ry: -PI / 2, a: 'carry', e2: 'worried', suit: true }]);
      c.mini(0, { p: [x + 2.25, 0, 5.0], ry: -PI / 2, a: 'carry', e: 'worried', s: 0.95 }); suitM(c, 0);
      c.camSet([x - 1, 2.4, 13], [x, 1.4, 5.5], 46); if (t > tQ) bigAt(c, tQ, '4 PESSOAS = 10 NA TERRA', { y: 200, size: 100, color: '#7ad88a', glow: 'rgba(120,220,140,.6)' }); }]]); };

const radio = (c, txt, col = '#ffd21f') => c.ui(`<div class="abs" style="left:1500px;top:120px;width:340px;padding:18px;border-radius:24px;background:#10141c;border:8px solid #2b303a;text-align:center;color:${col};font-weight:900;font-size:84px;font-family:monospace">📻 ${txt}</div>`);
SHOTS.b27 = (c) => { const t = c.t; const tV = at(c, 'Vinte minutos'), tQ = at(c, 'Quinze'), tD = at(c, 'Dez.'), tL = at(c, 'E a luz laranja'); hide(c, ['pietro']); noMini(c);
  const mins = t < tQ ? 20 : t < tD ? 15 : 10;
  if (t < tL) { HAB(c, { alarm: 1 }); sing(c, false); S(c, 'pietro', [-3.6, 0, -1.2], -PI / 2 - 0.3, 'talk', 'worried', { hold: 'phone' }); c.frame('pietro', { yaw: 0.6, d: 2.6, f: 44, to: { d: 2.3 } }); if (t > tV) radio(c, `${mins}:00`); }
  else { const k = clamp((t - tL) / (c.dur - tL)); ME(c, { dist: 0, rocks: 1, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: lerp(260, 200, k) }); pan(c, [-20, 14, 30], [-10, 14, 30], [140, 0, 0], null, 48, tL, c.dur); radio(c, '10:00'); } };

SHOTS.b28 = (c) => { const t = c.t; const tB = at(c, 'O Seu Belmiro ouviu'), tP = at(c, 'pode ir'); hide(c, ['belmiro', 'estela']); noMini(c);
  cuts(c, [[0, (t0, t1) => { const u = (t - t0) / (t1 - t0); const CR = []; for (let i = 0; i < 4; i++) { const x = 40 - ((u * 70 + i * 18) % 72); CR.push([x, RAIL_Y + 0.1, 5.3, 0]); }
      ME(c, { dist: 0, rocks: 0.15, broken: 1, alarm: 1, glow: 1, peaks: 1, dawn: 170, pile: 3, carry: CR });
      for (let i = 0; i < 48; i++) { const x = 40 - i * 2.1; c.mini(i, { p: [x, 0, i % 2 ? 6.1 : 4.6], ry: i % 2 ? PI : 0, a: 'carry', e: 'worried', s: 0.95 }); suitM(c, i); }
      pan(c, [-70, 7, 26], [-64, 7, 24], [0, 1.5, 5], [-10, 1.5, 5], 46, t0, t1); cardAt(c, t0 + 0.3, '🤝 DE MÃO EM MÃO', { b: '#7ad88a', y: 80 }); }],
    [tB, (t0, t1) => { const fx = clamp((t - tB) / 1.0); ME(c, { dist: 0, broken: 1, fixed: fx, alarm: 1, glow: 1, peaks: 1, dawn: 150, pile: 0 }); SU(c, 'belmiro', [MER_BREAK + 3.5, 0, 3.2], -PI / 2 - 0.4, t < tP ? 'kneel' : 'shout', t < tP ? 'worried' : 'happy'); SU(c, 'estela', [MER_BREAK - 1, 0, 3.6], PI / 2, 'idle', 'worried');
      pan(c, [MER_BREAK + 1, 2.0, 9], [MER_BREAK + 1.5, 2.0, 8.4], [MER_BREAK + 1.5, 0.8, 1.5], null, 46, t0, t1); if (t > tB + 0.8) c.sfx('clang', tB + 0.8, 0.5); if (t > tP) stampAt(c, tP, '“PODE IR!”', { color: '#7ad88a' }); }]]); };

SHOTS.b29 = (c) => { const t = c.t; const tS = at(c, 'três minutos de sobra'), tL = at(c, 'E a luz do Sol'), tN = at(c, 'Ninguém se machucou'); hide(c, []); noMini(c);
  cuts(c, [[0, (t0, t1) => { const d = Math.max(0, t - 0.3) ** 2 * 0.3; ME(c, { dist: d, fixed: 1, broken: 0, glow: 1, peaks: 1, dawn: 120 }); pan(c, [-60, 5, 16], [-56, 5, 15], [-36, 4, 0], null, 46, t0, t1); c.sfx('engine', 0.2, 0.35); if (t > tS) bigAt(c, tS, '⏱️ 3 MIN DE SOBRA', { y: 230, size: 110, color: '#7ad88a', glow: 'rgba(120,220,140,.6)' }); }],
    [tL, (t0, t1) => { const d = (tL - 0.3) ** 2 * 0.3 + (t - tL) * 1.2; ME(c, { dist: d, fixed: 1, glow: 1, peaks: 1, sun: 0.35, dawn: lerp(80, 44, clamp((t - tL) / 2.5)) }); pan(c, [64, 9, 24], [60, 9, 22], [36, 2, 0], null, 46, t0, t1); if (t > tN) cardAt(c, tN, '✅ NINGUÉM SE MACHUCOU', { b: '#7ad88a', y: 80 }); }]]); };

// ===================== FINAL =====================
const sign2 = (c, t0) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:960px;top:150px;transform:translate(-50%,0) scale(${s});background:#ffd21f;border:8px solid #2b2d42;border-radius:20px;padding:22px 46px;color:#2b2d42;font-weight:900;font-size:50px;text-align:center;line-height:1.25">🐤 SE O CANÁRIO PARAR DE CANTAR,<br>ESCUTA ELE.</div>`); };
SHOTS.b30 = (c) => { const t = c.t; const tD = at(c, 'E o depósito'); hide(c, ['pietro', 'regina']); noMini(c);
  if (t < tD) { MOVE(c, { d0: 200, glow: 0.8, peaks: 0.6, more: true, panel: 0.8 }); pan(c, [-60, 36, 120], [-80, 34, 116], [-100, 2, 0], [-110, 2, 0], 50); cardAt(c, 0.4, '🌻🌻🌻 3 CIDADES', { b: '#e8a020', y: 80 }); }
  else { HAB(c); sing(c, true); S(c, 'pietro', [1.9, 0, -1.7], PI - 0.4, 'cheer', 'happy'); S(c, 'regina', [3.4, 0, -1.4], PI + 0.4, 'clap', 'happy'); pan(c, [1.4, 1.6, 1.6], [1.6, 1.55, 1.3], [2.6, 1.1, -2.6], null, 46, tD, c.dur); sign2(c, tD + 0.2); } c.sfx('twinkle', tD, 0.3); };

const probe = (c, k) => c.ui(`<div class="abs" style="left:1230px;top:140px;width:520px;height:330px;opacity:${k}">
  <div class="abs" style="left:200px;top:110px;width:120px;height:110px;background:linear-gradient(#e8e0c8,#b8a878);border:4px solid #fff;border-radius:8px"></div>
  <div class="abs" style="left:0;top:140px;width:200px;height:50px;background:repeating-linear-gradient(90deg,#1a2a6a 0 22px,#3a4a9a 22px 26px);border:3px solid #ccc"></div>
  <div class="abs" style="left:320px;top:140px;width:200px;height:50px;background:repeating-linear-gradient(90deg,#1a2a6a 0 22px,#3a4a9a 22px 26px);border:3px solid #ccc"></div>
  <div class="abs" style="left:240px;top:60px;width:40px;height:50px;border-radius:50% 50% 0 0;background:#ddd"></div>
  <div class="abs" style="left:0;top:260px;width:520px;text-align:center;font-size:40px;font-weight:900;color:#fff">🛰️ BEPICOLOMBO</div></div>`);
SHOTS.b31 = (c) => { const t = c.t; const tC = at(c, 'chegou à órbita'), tA = at(c, 'A gente ainda'); hide(c, []); noMini(c); ME(c, { dist: 0, glow: 0.4, earth: true, pile: 8 });
  pan(c, [-200, 60, 160], [-180, 56, 150], [0, 0, 0], null, 46); probe(c, clamp(t / 0.6));
  if (t > tC) cardAt(c, tC, '📅 NOVEMBRO DE 2026 · 8 ANOS DE VIAGEM', { b: '#9ad8ff', y: 820 }); };

SHOTS.b32 = (c) => { const t = c.t; hide(c, ['estela', 'belmiro', 'regina', 'pietro']); noMini(c); c.env('outro', {});
  S(c, 'estela', [-2.4, 0, 0], 0.2, 'wave', 'happy'); S(c, 'belmiro', [-0.8, 0, -0.3], 0.1, 'wave', 'happy'); S(c, 'regina', [0.8, 0, -0.3], -0.1, 'wave', 'happy'); S(c, 'pietro', [2.3, 0, 0.2], -0.2, 'cheer', 'happy');
  c.camSet([0, 1.6, 7.5], [0, 1.2, 0], 46); subBtn(c, 1.5); cardAt(c, 0.6, '💬 COMENTA AÍ!', { b: '#ffd21f', y: 60 }); };
