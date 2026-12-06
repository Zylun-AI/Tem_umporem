// LONGO: "E se a humanidade tivesse que recomeçar nos Lençóis Maranhenses?" — palito, 1920x1080.
// Cenário novo: 'lencois' (engine/envs18.js): vila na origem; dunas e lagoas em −z (lagoa grande em (−6,−40)); praia e mar em +z (z>56);
// farol de 35 m em (24,·,34) (galeria em y=LEN_GAL); jangada p.boat. Também: street, classroom, outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
import { LEN_HOUSES, LEN_FAROL, LEN_LAGOA, LEN_H, LEN_LVL, LEN_WAVE, LEN_GAL, LEN_BOATY } from '/engine/envs18.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  paloma: { style: 'palito', ...P0, shirt: 0xe8a020, trim: 0xffffff, shorts: 0x2a4a7a, hair: 'lia', scale: 0.96 },
  nonato: { style: 'palito', ...P0, shirt: 0x3a7ab8, trim: 0xf2e2b0, shorts: 0x5a4a3a, hair: 'old', cap: 0xd8c8a0 },
  celeste: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd84a7a, shorts: 0x2a3a5a, scale: 0.96 },
  juninho: { style: 'palito', ...P0, shirt: 0xd62828, trim: 0xffd21f, shorts: 0x2a4a6a, scale: 0.64 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 76}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1, color: o.color })); };
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (x, z) => LEN_H(x, z);
const G = (x, z, dy = 0) => [x, H(x, z) + dy, z];
const LE = (c, p) => c.env('lencois', p);
const hide = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [0, -50, 0] }]); };
const vig = (c, rgb, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(${rgb},${0.5 * k});pointer-events:none"></div>`);
const tint = (c, rgba) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:${rgba};pointer-events:none"></div>`);
const cuts = (c, list) => { let k = 0; for (let i = 0; i < list.length; i++) if (c.t >= list[i][0]) k = i; list[k][1](list[k][0], list[k + 1] ? list[k + 1][0] : c.dur); };
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 0);
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z), z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 0) - z), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
// fila/grupo numa linha (x0,z0)→(x1,z1)
const line = (c, n, x0, z0, x1, z1, o = {}) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0; const x = lerp(x0, x1, u) + Math.sin(i * 3.7) * (o.j ?? 0.6), z = lerp(z0, z1, u) + Math.cos(i * 2.3) * (o.j ?? 0.6);
  c.mini((o.i0 || 0) + i, { p: [x, H(x, z), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: o.s ?? 0.95 }); } };
const flashAt = (c, list) => { for (const q of list) { const k = c.t - q; if (k > 0 && k < 0.35) { c.flash('#dfe8ff', (1 - k / 0.35) * 0.7); c.sfx('boom', q, 0.5); return true; } } return false; };
const [FX, FZ] = LEN_FAROL; const FY = H(FX, FZ);
// ponto na galeria do farol (ângulo a; r 2,1) e ry olhando pra fora/dentro
const gal = (a, r = 2.1) => [FX + Math.cos(a) * r, FY + LEN_GAL - 0.2, FZ + Math.sin(a) * r];
const faceIn = (a) => Math.atan2(-Math.cos(a), -Math.sin(a));
// jangada: posição de um ponto local (lx,lz) na jangada B
const BW = (c, B, lx, lz, dy = 0) => { const s = Math.sin(B.ry || 0), co = Math.cos(B.ry || 0); const x = B.x + lx * co + lz * s, z = B.z - lx * s + lz * co; return [x, LEN_BOATY(B.x, B.z, c.t, B.A ?? 0.25) + dy, z]; };
const onBoat = (c, B, o = {}) => {
  c.track('nonato', [{ t: 0, p: BW(c, B, 0, -1.6, 0.25), ry: (B.ry || 0), a: o.na || 'sit', e2: o.ne || 'worried', hold: o.nh }]);
  c.track('juninho', [{ t: 0, p: BW(c, B, 0.35, 0.5, -0.05), ry: (B.ry || 0) + (o.jry || 0), a: o.ja || 'crouch', e2: o.je || 'scared' }]);
};
const STORM = { tod: 'storm', rain: 1, waves: 1.3, lamp: 1, lag: 0.15, dry: 0.3 };
// traíra (peixe) desenhada
let FISH = null; const fish = (c, p, ry = 0, s = 1, vis = true) => { if (!FISH) { const T = c.THREE; const g = new T.Group(); const m = new T.MeshLambertMaterial({ color: 0x6a6a3a });
  const b = new T.Mesh(new T.SphereGeometry(0.25, 12, 8), m); b.scale.set(0.7, 0.75, 2.0); g.add(b); const tl = new T.Mesh(new T.ConeGeometry(0.2, 0.35, 4), m); tl.rotation.x = -PI / 2; tl.position.z = -0.6; tl.scale.x = 0.3; g.add(tl);
  for (const sx of [-0.12, 0.12]) { const e = new T.Mesh(new T.SphereGeometry(0.04, 6, 4), new T.MeshBasicMaterial({ color: 0x111111 })); e.position.set(sx, 0.07, 0.35); g.add(e); } c.ENV.lencois.g.add(g); FISH = g; }
  FISH.visible = vis; FISH.position.set(...p); FISH.rotation.set(0, ry, 0); FISH.scale.setScalar(s); };
const noFish = (c) => { if (FISH) FISH.visible = false; };
// cartão: lente de Fresnel
const lensCard = (c, t0, o = {}) => { if (c.t < t0) return; const k = pop(c.t, t0, 0.3) || 1; const f = Math.min(1, (c.t - t0) / 1.2);
  c.ui(`<div class="abs" style="left:${o.x ?? 1460}px;top:${o.y ?? 140}px;transform:translate(-50%,0) scale(${k});background:rgba(10,14,28,.9);border:5px solid #7ad8ff;border-radius:26px;padding:16px 20px;color:#fff;font-weight:900;font-size:34px;text-align:center">
  <svg width="520" height="300" viewBox="0 0 520 300"><circle cx="90" cy="150" r="16" fill="#ffd27a"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${170 + i * 6},${40 + i * 22} Q${200 + i * 4},150 ${170 + i * 6},${260 - i * 22}" stroke="#bfe8ff" stroke-width="10" fill="none"/>`).join('')}
  ${[-60, -30, 0, 30, 60].map(d => `<line x1="90" y1="150" x2="190" y2="${150 + d}" stroke="#ffd27a" stroke-width="4" opacity=".7"/><line x1="200" y1="${150 + d}" x2="${200 + 300 * f}" y2="${150 + d * 0.15}" stroke="#fff2b0" stroke-width="6" opacity=".9"/>`).join('')}</svg>
  <div>${o.txt ?? 'A LENTE JUNTA A LUZ NUMA FAIXA SÓ'}</div></div>`); };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tJ = at(c, 'uma jangada'), tN = at(c, 'não sabe'); c.sfx('wind', 0, 0.5); c.sfx('waves', 0, 0.7); flashAt(c, [1.2, tN + 1.0]);
  const B = { x: 30, z: 170, ry: 2.6, A: 1.1, sail: 0.6 }; hide(c, ['nonato', 'juninho']); LE(c, { ...STORM, boat: B, rainAt: [30, 170] });
  onBoat(c, B, { na: 'sit', ne: 'worried', ja: 'crouch', je: 'scared' });
  const bp = BW(c, B, 0, 0);
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [bp[0] + 18, 9, bp[2] + 16], l: [bp[0], bp[1] + 1, bp[2]], f: 44 }, { t: b, p: [bp[0] + 12, 6, bp[2] + 11], l: [bp[0], bp[1] + 1, bp[2]], f: 44 }])],
    [tN - 0.1, (a, b) => { const nh = BW(c, B, 0.2, 0, 1.2); c.cam([{ t: a, p: [bp[0] + 4.2, bp[1] + 2.6, bp[2] - 3.2], l: nh, f: 40 }, { t: b, p: [bp[0] + 3.6, bp[1] + 2.3, bp[2] - 2.8], l: nh, f: 40 }]); }]]);
  if (t < tN) c.chip(960, 140, '⛈️ LITORAL DO MARANHÃO · NOITE', 'blue', 0.4, tN);
  if (t > tN) title(c, '🧭 PRA QUE LADO É A TERRA?', tN, { bg: '#2a4a8a' });
  vig(c, '0,0,20', 0.9);
};
SHOTS.b02 = (c) => {
  const t = c.t; const tF = at(c, 'Um farol'), tA = at(c, 'apagado'); c.sfx('wind', 0, 0.5); flashAt(c, [tA + 0.5]);
  hide(c, []); LE(c, { ...STORM });
  for (let i = 0; i < 12; i++) { const x = 6 + (i % 6) * 1.6, z = 46 + Math.floor(i / 6) * 1.6; c.mini(i, { p: [x, H(x, z), z], ry: 0.2, a: i % 3 ? 'idle' : 'lookaround', e: 'worried', s: 0.95 }); }
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [2, 3, 40], l: [12, 2, 70], f: 46 }, { t: b, p: [3, 3, 42], l: [14, 2, 70], f: 46 }])],
    [tF - 0.1, (a, b) => c.cam([{ t: a, p: [FX - 17, 2.2, FZ + 5], l: [FX, 30, FZ], f: 50 }, { t: b, p: [FX - 15, 2.6, FZ + 4.5], l: [FX, 30, FZ], f: 50 }])]]);
  if (t < tF) c.chip(960, 140, '🏖️ NA PRAIA, A VILA ESPERA', 'white', 0.3, tF);
  if (t > tF) big(c, '35 m', tF + 0.2, { x: 1450, y: 300 });
  stampAt(c, tA, '❌ APAGADO', { top: 780 }); vig(c, '0,0,20', 0.9);
};
SHOTS.b03 = (c) => {
  const t = c.t; const tL = at(c, 'uma lamparina'), tM = at(c, 'Mas pra entender'), tV = at(c, 'voltar um ano'); c.sfx('whoosh', tV, 0.6);
  hide(c, ['paloma']); LE(c, { ...STORM });
  c.track('paloma', [{ t: 0, p: G(FX - 4.2, FZ + 0.8), ry: -0.4, a: 'lookup', e2: 'worried', hold: 'light' }]);
  if (t < tM - 0.1) c.frame('paloma', { yaw: 0.3, d: 3.4, h: 1.5, up: 0.4, f: 44, to: { d: 3.0 } });
  else c.cam([{ t: tM - 0.1, p: [FX - 10, 6, FZ + 8], l: [FX, 20, FZ], f: 50 }, { t: c.dur, p: [FX - 10, 14, FZ + 8], l: [FX, 30, FZ], f: 50 }]);
  if (t > tL && t < tM) { c.chip(700, 160, '🪔 LAMPARINA', 'gold', tL, 1e9); c.chip(1220, 160, '🫗 ÓLEO', 'gold', tL + 0.8, 1e9); }
  if (t > tV) { const k = prog(t, tV, tV + 0.6); c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(255,255,255,${k})"></div>`); title(c, '⏪ 1 ANO ANTES', tV + 0.1, { bg: '#2a4a8a' }); }
  vig(c, '0,0,20', 0.8);
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tV = at(c, 'verde'), tU = at(c, 'Uma alga'), tQ = at(c, 'E quem bebe'); c.sfx('water', 0, 0.4);
  hide(c, []); c.env('street', { tod: 'gray' });
  for (let i = 0; i < 10; i++) c.mini(i, { p: [-6 + i * 1.4, 0.12, 3 + (i % 2) * 1.2], ry: 0.1 * (i - 5), a: t > tQ && i % 2 ? 'hurt' : 'idle', e: t > tQ ? 'sad' : 'worried' });
  c.cam([{ t: 0, p: [0, 3, 14], l: [0, 1.4, 2], f: 44 }, { t: c.dur, p: [0, 2.6, 11], l: [0, 1.3, 2], f: 44 }]);
  tint(c, `rgba(40,140,40,${0.28 * prog(t, tV, tV + 1.5)})`);
  if (t > tV) { const f = prog(t, tV, tV + 1.6); c.ui(`<div class="abs" style="left:1500px;top:180px;width:220px;height:300px;border:8px solid #fff;border-top:none;border-radius:0 0 30px 30px;background:linear-gradient(to top, rgb(${lerp(80, 40, f)},${lerp(170, 160, f)},${lerp(230, 50, f)}) 70%, transparent 70%)"></div>`); }
  if (t > tU) title(c, '🦠 A ÁGUA VERDE', tU, { bg: '#2a7a3a' }); if (t > tU + 1) c.chip(960, 230, '⚠️ FICÇÃO', 'white', tU + 1, 1e9);
};
SHOTS.b05 = (c) => {
  const t = c.t; const tD = at(c, 'estuda dunas'), tC = at(c, 'vem do céu'), tL = at(c, 'Os Lençóis'); c.sfx('chalk', tC - 0.5, 0.5); c.sfx('tada', tL, 0.5);
  hide(c, ['paloma']);
  if (t < tL - 0.15) { c.env('classroom', { board: (x, W, Hh) => { x.fillStyle = '#1d3c8a'; x.font = '900 80px Inter'; x.fillText('☁️ CHUVA', 90, 110); x.font = '900 90px Inter'; x.fillText('↓ ↓ ↓', 110, 210); x.fillStyle = '#e8c878'; x.strokeStyle = '#8a6a2a'; x.lineWidth = 6; x.beginPath(); x.moveTo(40, 540); x.quadraticCurveTo(260, 230, 480, 540); x.quadraticCurveTo(700, 300, 920, 540); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#2a9ad8'; x.fillRect(420, 480, 120, 60);
      x.fillStyle = '#1d3c8a'; x.font = '900 76px Inter'; x.fillText('AREIA FILTRA', 960, 200); x.fillStyle = '#2a8f5a'; x.fillText('= ÁGUA LIMPA', 960, 320); x.fillStyle = '#c0392b'; x.fillText('SEM RIO!', 960, 450); } });
    c.track('paloma', [{ t: 0, p: [-4.6, 0, -3.4], ry: 0.7, a: t > tC ? 'point' : 'talk', e2: 'happy', hold: t > tC ? 'marker' : null }]);
    c.cam([{ t: 0, p: [1.4, 1.9, 3.6], l: [-1.2, 1.8, -4.8], f: 50 }, { t: tL, p: [1.2, 1.85, 2.8], l: [-1.2, 1.8, -4.8], f: 50 }]);
    if (t > tD) c.chip(1500, 140, 'PALOMA, 32 · DUNAS', 'gold', tD, 1e9); }
  else { LE(c, { lag: 1 }); c.cam([{ t: tL - 0.15, p: [40, 60, 20], l: [-10, 0, -80], f: 50 }, { t: c.dur, p: [30, 52, 10], l: [-10, 0, -80], f: 50 }]); title(c, 'LENÇÓIS MARANHENSES', tL, { bg: '#1a8ab0' }); }
};
SHOTS.b06 = (c) => {
  const t = c.t; const tC = at(c, 'A doutora Celeste'), tN = at(c, 'O Seu Nonato'), tJ = at(c, 'o Juninho'), tR = at(c, 'Regra número um');
  hide(c, ['paloma', 'celeste', 'nonato', 'juninho']); LE(c, { lag: 1 });
  const W = (n, x, z, dz, o = {}) => c.track(n, [{ t: 0, p: G(x, z), ry: 0.15, a: 'walk', e2: 'happy', ...o }, { t: c.dur, p: G(x + dz * 0.15, z + dz), ry: 0.15, a: 'walk', e2: 'happy', ...o }]);
  W('paloma', 0, -14, 7); W('celeste', -1.8, -16, 7); W('nonato', 1.8, -16.5, 7, { hold: 'rod' }); W('juninho', 1.0, -15.2, 7, { e2: 'surprised' });
  for (let i = 0; i < 20; i++) { const x = -6 + (i % 5) * 2.6, z0 = -20 - Math.floor(i / 5) * 2.2; const z = z0 + t * 0.6; c.mini(i, { p: [x, H(x, z), z], ry: 0.1, a: 'walk', e: 'neutral', s: 0.95 }); }
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [10, 6, 2], l: [0, 2, -16], f: 44 }, { t: b, p: [8, 5, 0], l: [0, 2, -14], f: 44 }])],
    [tN - 0.1, (a, b) => { const p = G(1.8 + 0.05, -16.5 + 7 * (c.t / c.dur)); c.cam([{ t: a, p: [p[0] + 2.4, p[1] + 1.6, p[2] + 3.4], l: [p[0], p[1] + 1.3, p[2]], f: 40 }, { t: b, p: [p[0] + 2.1, p[1] + 1.6, p[2] + 3.0], l: [p[0], p[1] + 1.3, p[2]], f: 40 }]); }],
    [tR - 0.1, (a, b) => c.cam([{ t: a, p: [-3, 3.2, 2], l: [0, 1.4, -12], f: 44 }, { t: b, p: [-2.4, 3, 0], l: [0, 1.4, -11], f: 44 }])]]);
  if (t < tN) c.chip(960, 140, '👥 80 PESSOAS', 'white', 0.2, tN);
  if (t > tC && t < tN) c.tag([-1.8 + 0.1, H(-1.8, -14) + 2.4, -16 + 7 * t / c.dur], 'DRA. CELESTE', 'white', tC, tN);
  if (t > tN && t < tR) c.tag([1.8, H(1.8, -14) + 2.5, -16.5 + 7 * t / c.dur], 'SEU NONATO', 'blue', tN, tR);
  if (t > tJ && t < tR) c.tag([1.0, H(1, -14) + 1.8, -15.2 + 7 * t / c.dur], 'JUNINHO', 'gold', tJ, tR);
  if (t > tR) cardAt(c, tR, '📜 REGRA 1: DAQUI NINGUÉM SAI<br>SEM A ÁGUA IR JUNTO', { y: 90, b: '#ffd21f', size: 46 });
};

// ================= VANTAGENS =================
SHOTS.b07 = (c) => {
  const t = c.t; const tN = at(c, 'noventa mil'), tT = at(c, 'trinta metros'), tS = at(c, 'Só que'), tC = at(c, 'aqui chove'); c.sfx('wind', 0, 0.3);
  hide(c, []); LE(c, { lag: t > tC ? 1 : 0.0 });
  c.cam([{ t: 0, p: [-30, 34, -30], l: [-40, 4, -140], f: 50 }, { t: c.dur, p: [-20, 28, -42], l: [-40, 4, -150], f: 50 }]);
  if (t > tN) c.chip(620, 160, '≈ 90 MIL HECTARES DE DUNAS', 'gold', tN, 1e9); if (t > tT) c.chip(1300, 160, '⛰️ ATÉ ~30 m', 'white', tT, 1e9);
  if (t > tS && t < tC) title(c, '🏜️ UM DESERTO?', tS, { top: 760, bg: '#c88a2a' });
  if (t > tC) { title(c, '🌧️ AQUI CHOVE', tC, { top: 760, bg: '#1a8ab0' }); c.sfx('tada', tC, 0.4); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tA = at(c, 'A água enche'), tM = at(c, 'milhares de lagoas'), tJ = at(c, 'Junho e julho'); c.sfx('water', tA, 0.5);
  hide(c, []); const lg = t < tA ? 0.05 : lerp(0.05, 1, prog(t, tA, tJ));
  LE(c, { tod: t < tM ? 'storm' : 'day', rain: t < tM ? 1 : 0, lag: lg, rainAt: [-6, -40] });
  c.cam([{ t: 0, p: [6, 26, -8], l: [-6, -1, -44], f: 46 }, { t: c.dur, p: [4, 22, -12], l: [-6, -1, -44], f: 46 }]);
  c.chip(960, 140, '🌧️ +1.200 mm DE CHUVA POR ANO', 'blue', 0.3, 1e9);
  if (t > tM) title(c, '💧 MILHARES DE LAGOAS', tM, { top: 780, bg: '#1a8ab0' }); if (t > tJ) c.chip(960, 240, '📅 JUNHO E JULHO: TUDO CHEIO', 'green', tJ, 1e9);
};
SHOTS.b09 = (c) => {
  const t = c.t; const tP = at(c, 'tem peixe'), tN = at(c, 'Na praia'), tE = at(c, 'olhando as estrelas'); c.sfx('splash', tP + 0.3, 0.5);
  hide(c, ['nonato', 'juninho']);
  if (t < tN - 0.1) { LE(c, { lag: 1 }); const lw = LEN_LVL(1); const px = -6, pz = -27.5;
    c.track('juninho', [{ t: 0, p: G(px, pz), ry: PI, a: t > tP + 0.4 ? 'cheer' : 'idle', e2: 'surprised' }]); c.track('nonato', [{ t: 0, p: G(px + 1.6, pz + 0.4), ry: PI - 0.3, a: 'idle', e2: 'happy', hold: 'rod' }]);
    const j = prog(t, tP + 0.2, tP + 1.0); fish(c, [px - 0.4, lw + Math.sin(j * PI) * 1.4 - 0.1, pz - 2.0 - j], 0.5, 1.2, j > 0 && j < 1);
    c.cam([{ t: 0, p: [px + 3.5, H(px, pz) + 2.0, pz + 5.5], l: [px - 0.5, H(px, pz) + 0.6, pz - 2], f: 44 }, { t: tN, p: [px + 3.0, H(px, pz) + 1.9, pz + 4.8], l: [px - 0.5, H(px, pz) + 0.6, pz - 2], f: 44 }]);
    if (t > tP) c.chip(960, 140, '🐟 PEIXE EM LAGOA QUE APARECEU DO NADA', 'green', tP, 1e9); }
  else { noFish(c); const ni = t > tE - 0.3; LE(c, { tod: ni ? 'night' : 'dusk', lag: 1, stars: ni, fire: 1, lamp: 1 });
    c.track('nonato', [{ t: 0, p: G(2, 50), ry: PI, a: ni ? 'pointup' : 'carry', e2: 'happy' }]); c.track('juninho', [{ t: 0, p: G(3.2, 50.6), ry: ni ? 0.4 : PI, a: ni ? 'lookup' : 'carry', e2: 'happy' }]);
    c.cam([{ t: tN - 0.1, p: [7.5, 2.2, 45.5], l: [2.6, 1.2, 50.5], f: 42 }, { t: c.dur, p: [7, 2.2, 45.0], l: [2.6, 1.4, 50.5], f: 42 }]);
    if (t > tE) cardAt(c, tE, '⭐ VOLTAR PRA CASA PELAS ESTRELAS', { y: 90, b: '#ffd21f' }); }
};

// ================= PREÇO =================
SHOTS.b10 = (c) => {
  const t = c.t; const tC = at(c, 'A chuva para'), tV = at(c, 'o vento de nordeste'), tM = at(c, 'mais de cinquenta'); c.sfx('wind', 0, 0.8);
  hide(c, ['paloma']); LE(c, { lag: lerp(0.9, 0.7, t / c.dur), dry: 0.4 });
  c.track('paloma', [{ t: 0, p: G(-2, -12), ry: 0.75, a: 'wipe', e2: 'tired' }]);
  c.puffs([-6, H(-6, -18) + 0.4, -18], 0.6 * prog(t, tV, tV + 1), { color: 0xf4efe2, op: 0.4, spread: 6, rise: 1.0, speed: 1.4 });
  c.cam([{ t: 0, p: [3.5, H(3, -8) + 2.0, -7.5], l: [-2, H(-2, -12) + 1.3, -12], f: 42 }, { t: c.dur, p: [3.0, H(3, -8) + 1.9, -8.2], l: [-2, H(-2, -12) + 1.3, -12], f: 42 }]);
  title(c, '📅 AGOSTO', 0.3, { bg: '#c88a2a' });
  if (t > tM) cardAt(c, tM, '💨 +50 km/h · TODO DIA', { y: 760, b: '#ffb04a' });
};
SHOTS.b11 = (c) => {
  const t = c.t; const tU = at(c, 'E uma manhã'), tA = at(c, 'andam'), tQ = at(c, 'De quatro'); c.sfx('wind', 0, 0.6); c.sfx('dramatic', tA, 0.5);
  hide(c, ['paloma', 'juninho']); LE(c, { lag: 0.6, dry: 0.5, creep: 0.25 });
  if (t < tU - 0.1) { c.track('juninho', [{ t: 0, p: G(1, 4), ry: 0.5, a: 'eat', e2: 'deadpan' }]); c.cam([{ t: 0, p: [3.2, H(3, 7) + 1.2, 7.2], l: [1, H(1, 4) + 0.8, 4], f: 40 }, { t: tU, p: [2.9, H(3, 7) + 1.2, 6.6], l: [1, H(1, 4) + 0.8, 4], f: 40 }]);
    c.puffs([-1.5, 0.6, 2.5], 0.25, { color: 0xf4efe2, op: 0.35, spread: 1.2, rise: 0.4, speed: 1.6 }); c.chip(960, 140, 'AREIA EM TUDO 😩', 'white', 0.3, 1e9); }
  else { c.track('paloma', [{ t: 0, p: G(-10, -18), ry: PI, a: t > tA ? 'shrug' : 'write', e2: t > tA ? 'surprised' : 'neutral', hold: t > tA ? null : 'book' }]);
    c.cam([{ t: tU - 0.1, p: [-3, H(-3, -10) + 2.4, -9], l: [-12, 3, -24], f: 44 }, { t: c.dur, p: [-4, H(-4, -11) + 2.2, -10], l: [-12, 3, -24], f: 44 }]);
    if (t > tA) title(c, '🏃 AS DUNAS ANDAM', tA, { bg: '#d62828' }); if (t > tQ) cardAt(c, tQ, '4 A 25 METROS POR ANO', { y: 780, b: '#ffd21f' }); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tE = at(c, 'Eles desmontam'), tL = at(c, 'E as lagoas'); c.sfx('wind', 0, 0.5);
  hide(c, ['nonato', 'paloma']);
  if (t < tE - 0.1) { LE(c, { lag: 0.55, dry: 0.5, creep: lerp(0.3, 1, prog(t, 0, tE)) }); c.cam([{ t: 0, p: [-2, 4, 4], l: [-13, 1.8, -10], f: 44 }, { t: tE, p: [-3, 3.6, 2], l: [-13, 1.8, -10], f: 44 }]);
    if (t > 0.6) c.chip(960, 140, '🌊 UMA ONDA EM CÂMERA LENTA', 'white', 0.6, 1e9); }
  else if (t < tL - 0.1) { LE(c, { lag: 0.5, dry: 0.5, creep: 1, moved: true });
    c.track('nonato', [{ t: tE, p: G(-8, -6), ry: 0.9, a: 'carry', e2: 'tired' }, { t: tL, p: G(-4, -2), ry: 0.9, a: 'carry', e2: 'tired' }]);
    c.track('paloma', [{ t: tE, p: G(-9.5, -7.5), ry: 0.9, a: 'carry', e2: 'tired' }, { t: tL, p: G(-5.5, -3.5), ry: 0.9, a: 'carry', e2: 'tired' }]);
    c.cam([{ t: tE - 0.1, p: [0, 2.6, 2], l: [-7, 1.2, -5], f: 42 }, { t: tL, p: [0.5, 2.5, 1.5], l: [-6, 1.2, -4], f: 42 }]); c.chip(960, 140, '🏚️ RECONSTRÓI MAIS LONGE', 'gold', tE, 1e9); }
  else { LE(c, { lag: lerp(0.5, 0.2, prog(t, tL, c.dur)), dry: 0.6, creep: 1, moved: true }); c.cam([{ t: tL - 0.1, p: [6, 26, -8], l: [-6, -1, -44], f: 46 }, { t: c.dur, p: [4, 23, -11], l: [-6, -1, -44], f: 46 }]);
    cardAt(c, tL, '📉 AS LAGOAS ENCOLHEM', { y: 780, b: '#ffb04a' }); }
};
SHOTS.b13 = (c) => {
  const t = c.t; const tP = at(c, 'E os peixes'), tC = at(c, 'cava a areia'), tD = at(c, 'dormindo na lama'); c.sfx('rustle', tC, 0.5); c.sfx('pop', tD, 0.5);
  hide(c, ['juninho']); LE(c, { lag: 0.0, dry: 0.7, creep: 1, moved: true });
  const px = -6, pz = -36; const y = H(px, pz);
  if (t < tC - 0.1) { noFish(c); c.cam([{ t: 0, p: [6, 26, -8], l: [-6, -1, -44], f: 46 }, { t: tC, p: [4, 23, -11], l: [-6, -1, -44], f: 46 }]); title(c, '📅 DEZEMBRO: LAGOAS SECAS', 0.3, { bg: '#c88a2a' }); }
  else { c.track('juninho', [{ t: 0, p: [px + 0.9, y, pz + 0.4], ry: -PI / 2 - 0.3, a: t < tD ? 'kneel' : 'cheer', e2: t < tD ? 'neutral' : 'surprised' }]);
    fish(c, [px - 0.1, y + 0.12 + (t > tD ? 0.25 : 0), pz + 0.2], 0.2 + (t > tD ? Math.sin(t * 6) * 0.2 : 0), 0.75, t > tD - 0.3);
    c.puffs([px, y + 0.2, pz + 0.2], t < tD ? 0.25 : 0, { color: 0xcdbf9c, op: 0.5, spread: 0.6, rise: 0.6, speed: 1.6 });
    c.cam([{ t: tC - 0.1, p: [px + 3.4, y + 2.2, pz + 5.4], l: [px + 0.4, y + 1.0, pz], f: 44 }, { t: c.dur, p: [px + 3.1, y + 2.1, pz + 5.0], l: [px + 0.4, y + 1.0, pz], f: 44 }]);
    if (t > tD) cardAt(c, tD, '🐟 TRAÍRA: DORME NA LAMA<br>ATÉ A CHUVA VOLTAR', { y: 90, x: 1400, b: '#5ad88a', size: 44 }); }
};
SHOTS.b14 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); hide(c, ['paloma', 'juninho', 'nonato', 'celeste']); noFish(c); LE(c, { tod: 'dusk', lag: 0.3, fire: 1, lamp: 1, moved: true });
  c.track('paloma', [{ t: 0, p: G(-1.6, 3.4), ry: -0.8, a: 'wave', e2: 'happy' }]); c.track('celeste', [{ t: 0, p: G(1.4, 4.4), ry: -1.2, a: 'clap', e2: 'happy' }]);
  c.track('nonato', [{ t: 0, p: G(1.8, 0.4), ry: -0.9, a: 'idle', e2: 'happy' }]); c.track('juninho', [{ t: 0, p: G(-1.4, 0.2), ry: -0.6, a: 'dance', e2: 'happy' }]);
  c.cam([{ t: 0, p: [-6.8, 2.6, 7.6], l: [0, 1.2, 2], f: 42 }, { t: c.dur, p: [-6.0, 2.5, 6.8], l: [0, 1.2, 2], f: 42 }]);
  subBtn(c, tI);
};

// ================= O FAROL =================
SHOTS.b15 = (c) => {
  const t = c.t; const tT = at(c, 'E toda tarde'), tF = at(c, 'farol de Preguiças'); c.sfx('waves', 0, 0.5);
  hide(c, ['nonato', 'juninho']);
  if (t < tT - 0.1) { const B = { x: 6, z: lerp(56, 72, prog(t, 0, tT)), ry: 0.1, sail: 1, A: 0.25 }; LE(c, { tod: 'dawn', lag: 0.2, dry: 0.5, boat: B, moved: true }); onBoat(c, B, { ne: 'happy', ja: 'idle', je: 'happy' });
    c.cam([{ t: 0, p: [-6, 3.2, 46], l: [6, 1, 64], f: 44 }, { t: tT, p: [-4, 3.2, 48], l: [6, 1, 70], f: 44 }]); c.chip(960, 140, '🌅 TODA MADRUGADA', 'gold', 0.3, 1e9); }
  else { const B = { x: 12, z: 150, ry: PI + 0.1, sail: 1, A: 0.35 }; LE(c, { tod: 'dusk', lag: 0.2, dry: 0.5, boat: B, moved: true }); onBoat(c, B, { ne: 'happy', ja: 'point', je: 'happy', jry: -0.2 });
    const bp = BW(c, B, 0, 0); c.cam([{ t: tT - 0.1, p: [bp[0] - 8, bp[1] + 3.0, bp[2] + 4], l: [FX, 12, FZ], f: 40 }, { t: c.dur, p: [bp[0] - 7.4, bp[1] + 2.9, bp[2] + 3.6], l: [FX, 14, FZ], f: 38 }]);
    if (t > tF) c.tag([FX, FY + 38, FZ], 'FAROL DE PREGUIÇAS', 'gold', tF, 1e9); }
};
SHOTS.b16 = (c) => {
  const t = c.t; const tA = at(c, 'foi aceso'), tL = at(c, 'Lá em cima'), tJ = at(c, 'Ela junta');
  hide(c, []); LE(c, { lag: 0.2, dry: 0.5, moved: true });
  if (t < tL - 0.1) { c.cam([{ t: 0, p: [FX - 18, 2, FZ + 10], l: [FX, 18, FZ], f: 50 }, { t: tL, p: [FX - 16, 3, FZ + 9], l: [FX, 20, FZ], f: 50 }]);
    big(c, '35 m', 0.4, { x: 600, y: 300 }); if (t > tA) big(c, '1940', tA, { x: 600, y: 470, color: '#fff', glow: 'rgba(255,255,255,.4)' }); }
  else { c.cam([{ t: tL - 0.1, p: [FX - 5.5, FY + LEN_GAL + 1.6, FZ + 4.5], l: [FX, FY + LEN_GAL + 1.0, FZ], f: 44 }, { t: c.dur, p: [FX - 5.0, FY + LEN_GAL + 1.5, FZ + 4.0], l: [FX, FY + LEN_GAL + 1.0, FZ], f: 42 }]);
    title(c, '🔍 LENTE DE FRESNEL', tL, { bg: '#1a8ab0' }); if (t > tJ) lensCard(c, tJ, { x: 1440, y: 230 }); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const tS = at(c, 'Mas sem energia'), tA = at(c, 'A Paloma anota'); c.sfx('page', tA, 0.5);
  hide(c, ['paloma']);
  if (t < tS - 0.1) { LE(c, { tod: 'night', stars: true, beam: 1, lamp2: 1, rot: t * 2.1, lag: 0.2, moved: true }); c.cam([{ t: 0, p: [-30, 16, 70], l: [FX, 30, FZ], f: 50 }, { t: tS, p: [-26, 15, 66], l: [FX, 30, FZ], f: 50 }]);
    c.chip(960, 140, '⚡ COM ENERGIA (ANTES)', 'gold', 0.2, 1e9); if (t > 0.8) cardAt(c, 0.8, '43 MILHAS NÁUTICAS ≈ 80 km', { y: 780, b: '#ffd21f' }); }
  else { LE(c, { tod: 'dusk', lag: 0.2, moved: true, lamp: 1 }); c.track('paloma', [{ t: 0, p: G(FX - 4.5, FZ - 2), ry: t > tA ? -2.29 : -2.0, a: t > tA ? 'write' : 'lookup', e2: t > tA ? 'smirk' : 'sad', hold: 'book' }]);
    c.cam([{ t: tS - 0.1, p: [FX - 9, H(FX - 9, FZ - 6) + 2.0, FZ - 6], l: [FX - 4.3, FY + 1.6, FZ - 2], f: 42 }, { t: c.dur, p: [FX - 8.4, H(FX - 8, FZ - 5.6) + 1.9, FZ - 5.6], l: [FX - 4.3, FY + 1.5, FZ - 2], f: 42 }]);
    if (t < tA) stampAt(c, tS, 'TORRE NO ESCURO', { top: 120, size: 70 }); if (t > tA) cardAt(c, tA, '📓 "UM DIA, EU ACENDO ISSO."', { y: 90, b: '#ffd21f' }); }
};

// ================= CLÍMAX =================
SHOTS.b18 = (c) => {
  const t = c.t; const tO = at(c, 'O peixe some'), tN = at(c, 'Numa tarde'), tE = at(c, 'ainda não voltou'); c.sfx('wind', tN, 0.5); if (t > tE) c.sfx('dramatic', tE, 0.5);
  hide(c, ['paloma', 'celeste']);
  if (t < tN - 0.1) { const B = { x: 8, z: lerp(70, 120, prog(t, 0, tN)), ry: 0.05, sail: 1, A: 0.4 }; LE(c, { tod: 'day', lag: 0.1, dry: 0.6, boat: B, moved: true, waves: 0.4 });
    c.track('nonato', [{ t: 0, p: BW(c, B, 0, -1.6, 0.25), ry: 0.05, a: 'sit', e2: 'neutral' }]); c.track('juninho', [{ t: 0, p: BW(c, B, 0.35, 0.5, -0.05), ry: 0.05, a: 'idle', e2: 'neutral' }]);
    c.cam([{ t: 0, p: [-4, 6, 44], l: [8, 1, 90], f: 44 }, { t: tN, p: [-3, 6, 45], l: [8, 1, 110], f: 40 }]); title(c, '📅 JANEIRO', 0.3, { bg: '#2a4a8a' }); }
  else { const k = prog(t, tN, tE); hide(c, ['paloma', 'celeste']); LE(c, { tod: k < 0.5 ? 'dusk' : 'storm', rain: k * 0.8, waves: lerp(0.4, 1.1, k), lag: 0.1, dry: 0.6, moved: true, lamp: 1 });
    c.track('paloma', [{ t: 0, p: G(4, 47), ry: 0.1, a: 'lookaround', e2: 'worried' }]); c.track('celeste', [{ t: 0, p: G(5.6, 46.6), ry: 0.1, a: 'idle', e2: 'worried' }]);
    for (let i = 0; i < 10; i++) { const x = 1 + (i % 5) * 1.6, z = 44.5 - Math.floor(i / 5) * 1.6; c.mini(i, { p: [x, H(x, z), z], ry: 0.1, a: 'idle', e: 'worried' }); }
    c.cam([{ t: tN - 0.1, p: [9, 2.6, 52], l: [4, 1.4, 46], f: 44 }, { t: c.dur, p: [8.4, 2.4, 51.4], l: [4, 1.4, 46], f: 44 }]);
    if (t > tE) stampAt(c, tE, '🚣 AINDA NÃO VOLTOU', { top: 120, size: 70 }); }
};
SHOTS.b19 = (c) => {
  const t = c.t; const tO = at(c, 'As ondas'), tS = at(c, 'segura firme'), tP = at(c, 'Mas pra onde'); c.sfx('waves', 0, 0.8); c.sfx('wind', 0, 0.5); flashAt(c, [tO + 0.5]);
  const B = { x: 30, z: 170, ry: 2.6 + Math.sin(t * 0.7) * 0.3, A: 1.2, sail: 0.4 }; hide(c, ['nonato', 'juninho']); LE(c, { ...STORM, boat: B, rainAt: [30, 170] });
  onBoat(c, B, { na: t > tS - 0.2 ? 'shout' : 'sit', ne: 'scared', ja: 'crouch', je: 'scared' });
  const nh = BW(c, B, 0, -1.6, 1.3), bp = BW(c, B, 0, 0);
  cuts(c, [[0, (a, b) => c.cam([{ t: a, p: [bp[0] + 10, bp[1] + 4, bp[2] + 9], l: bp, f: 44 }, { t: b, p: [bp[0] + 8, bp[1] + 3.6, bp[2] + 7], l: bp, f: 44 }])],
    [tS - 0.15, (a, b) => { const s = Math.sin(B.ry), co = Math.cos(B.ry); c.cam([{ t: a, p: [nh[0] + s * 4.6 + co * 1.8, nh[1] + 1.0, nh[2] + co * 4.6 - s * 1.8], l: [nh[0], nh[1] + 0.3, nh[2]], f: 40 }, { t: b, p: [nh[0] + s * 4.2 + co * 1.7, nh[1] + 1.0, nh[2] + co * 4.2 - s * 1.7], l: [nh[0], nh[1] + 0.3, nh[2]], f: 40 }]); }],
    [tP - 0.1, (a, b) => c.cam([{ t: a, p: [bp[0] - 6, bp[1] + 2.5, bp[2] - 8], l: [bp[0] - 40, 2, bp[2] - 60], f: 50 }, { t: b, p: [bp[0] - 5, bp[1] + 2.4, bp[2] - 7], l: [bp[0] - 40, 2, bp[2] - 60], f: 50 }])]]);
  if (t > tS && t < tP) c.bubble(c.CH.nonato, 'Segura firme, Juninho!', tS, tP);
  if (t > tP) title(c, '❓ PRA ONDE FICA A TERRA?', tP, { bg: '#2a4a8a' });
  vig(c, '0,0,20', 0.9);
};
SHOTS.b20 = (c) => {
  const t = c.t; const tP = at(c, 'A Paloma olha'), tA = at(c, 'Antigamente'), tL = at(c, 'E a lente'); flashAt(c, [0.8]); c.sfx('wind', 0, 0.5);
  hide(c, ['paloma', 'celeste']); LE(c, { ...STORM });
  c.track('celeste', [{ t: 0, p: G(5.6, 46.6), ry: 0.1, a: 'idle', e2: 'worried' }]);
  for (let i = 0; i < 10; i++) { const x = 1 + (i % 5) * 1.6, z = 44.5 - Math.floor(i / 5) * 1.6; c.mini(i, { p: [x, H(x, z), z], ry: 0.1, a: 'idle', e: 'worried' }); }
  if (t < tP - 0.1) { c.track('paloma', [{ t: 0, p: G(8.8, 49), ry: 0.1, a: 'idle', e2: 'worried' }]); c.cam([{ t: 0, p: [3, 4, 36], l: [4, 1.2, 60], f: 46 }, { t: tP, p: [3.5, 3.6, 38], l: [4, 1.2, 60], f: 46 }]); }
  else { c.track('paloma', [{ t: 0, p: G(8.8, 49), ry: Math.atan2(FX - 8.8, FZ - 49), a: t > tA ? 'think' : 'lookup', e2: t > tA ? 'surprised' : 'worried' }]);
    c.frame('paloma', { yaw: 0.55, d: 3.4, h: 1.5, up: 0.3, f: 42, side: 0.6, t0: tP - 0.1, to: { d: 3.0 } });
    if (t > tA) cardAt(c, tA, '🔥 ANTES DA ELETRICIDADE:<br>FARÓIS QUEIMAVAM ÓLEO', { y: 90, b: '#ffb04a', size: 46 }); if (t > tL) lensCard(c, tL, { x: 1460, y: 420, txt: 'CHAMA PEQUENA → LUZ ENORME' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b21 = (c) => {
  const t = c.t; const tS = at(c, 'e sobe'), tD = at(c, 'Degrau por degrau'), tC = at(c, 'A doutora Celeste'); c.sfx('wind', 0, 0.6); c.sfx('footsteps', tD, 0.5); c.sfx('door', tS, 0.5);
  hide(c, ['paloma', 'celeste']);
  if (t < tD - 0.1) { LE(c, { ...STORM }); c.track('paloma', [{ t: 0, p: G(FX - 6, FZ + 1), ry: PI / 2, a: 'run', e2: 'scared', hold: 'light' }, { t: tS, p: G(FX - 2.6, FZ), ry: PI / 2, a: 'run', e2: 'scared', hold: 'light' }]);
    c.track('celeste', [{ t: 0, p: G(FX - 8, FZ + 1.6), ry: PI / 2, a: 'run', e2: 'scared', hold: 'bottle' }, { t: tS + 0.5, p: G(FX - 4.2, FZ + 0.8), ry: PI / 2, a: 'run', e2: 'scared', hold: 'bottle' }]);
    c.cam([{ t: 0, p: [FX - 7, FY + 2.4, FZ + 7], l: [FX - 3, FY + 1.2, FZ], f: 44 }, { t: tD, p: [FX - 7.4, FY + 2.2, FZ + 6.5], l: [FX - 2.6, FY + 1.2, FZ], f: 44 }]); }
  else { LE(c, { ...STORM, climb: prog(t, tD, c.dur) }); c.cam([{ t: tD - 0.1, p: [FX - 16, FY + 6, FZ + 9], l: [FX, FY + 12, FZ], f: 50 }, { t: c.dur, p: [FX - 15, FY + 16, FZ + 9], l: [FX, FY + 26, FZ], f: 50 }]);
    if (t > tC) cardAt(c, tC, '🔥 FÓSFOROS NUM SACO PLÁSTICO', { y: 780, b: '#ffb04a' }); }
  vig(c, '0,0,20', 0.8);
};
SHOTS.b22 = (c) => {
  const t = c.t; const tP = at(c, 'A primeira chama'), tS = at(c, 'A segunda'), tT = at(c, 'Na terceira'), tG = at(c, 'pega'); c.sfx('wind', 0, 0.8);
  [tP, tS, tT].forEach(q => c.sfx('click', q, 0.6)); c.sfx('crackle', tG, 0.6);
  const fl = (q) => t > q && t < q + 0.5; const l2 = t > tG ? 1 : (fl(tP) || fl(tS)) ? 0.4 : 0;
  hide(c, ['paloma', 'celeste']); LE(c, { ...STORM, lamp2: l2 });
  const aP = PI - 1.05, aC = PI + 1.0;
  c.track('paloma', [{ t: 0, p: gal(aP, 1.75), ry: faceIn(aP), a: t > tT ? 'crouch' : 'tinker', e2: t > tG ? 'happy' : 'scared', hold: 'light' }]);
  c.track('celeste', [{ t: 0, p: gal(aC, 2.15), ry: faceIn(aC), a: t < tP ? 'hug' : 'tinker', e2: 'scared', hold: t < tP ? 'bottle' : null }]);
  const cx = FX - 5.6, cz = FZ + 1.8, cy = FY + LEN_GAL + 1.7;
  c.cam([{ t: 0, p: [cx, cy, cz], l: [FX - 1.4, FY + LEN_GAL + 1.0, FZ - 0.2], f: 44 }, { t: c.dur, p: [cx + 0.4, cy - 0.1, cz - 0.2], l: [FX - 1.4, FY + LEN_GAL + 1.0, FZ - 0.2], f: 42 }]);
  if (t > tP && t < tS) c.chip(700, 160, '1ª ❌', 'red', tP + 0.4, 1e9); if (t > tS && t < tT) c.chip(960, 160, '2ª ❌', 'red', tS + 0.4, 1e9);
  if (t > tG) { title(c, '🔥 PEGOU!', tG, { bg: '#e07a1a' }); c.glow([FX, FY + LEN_GAL + 1.1, FZ], 0xffb050, 6); }
  vig(c, '0,0,20', 0.7);
};
SHOTS.b23 = (c) => {
  const t = c.t; const tL = at(c, 'e a luz sai'), tG = at(c, 'as duas giram'), tU = at(c, 'Um lampejo'); c.sfx('wind', 0, 0.5); if (t > tL) c.sfx('riser', tL, 0.4);
  const rot = t < tG ? 0.6 : 0.6 + (t - tG) * 2.09; const bm = t < tL ? 0 : prog(t, tL, tL + 0.6);
  hide(c, ['paloma', 'celeste']); LE(c, { ...STORM, lamp2: 1, beam: bm, rot });
  if (t < tG - 0.1) { const aP = PI - 0.25; c.track('paloma', [{ t: 0, p: gal(aP, 1.75), ry: faceIn(aP), a: 'crouch', e2: 'happy' }]); c.track('celeste', [{ t: 0, p: gal(PI + 0.55, 2.15), ry: faceIn(PI + 0.55), a: 'cheer', e2: 'happy' }]);
    c.cam([{ t: 0, p: [FX - 14, FY + LEN_GAL + 4, FZ + 14], l: [FX, FY + LEN_GAL, FZ], f: 46 }, { t: tG, p: [FX - 30, FY + LEN_GAL + 2, FZ + 34], l: [FX + 10, FY + 20, FZ], f: 50 }]); }
  else { const a1 = rot + 1.2, a2 = rot + 1.2 + PI; c.track('paloma', [{ t: 0, p: gal(a1, 1.75), ry: faceIn(a1) - PI / 2, a: 'walk', e2: 'happy' }]); c.track('celeste', [{ t: 0, p: gal(a2, 1.75), ry: faceIn(a2) - PI / 2, a: 'walk', e2: 'happy' }]);
    if (t < tU - 0.1) c.cam([{ t: tG - 0.1, p: [FX - 5.2, FY + LEN_GAL + 2.4, FZ + 3.0], l: [FX, FY + LEN_GAL + 0.8, FZ], f: 46 }, { t: tU, p: [FX - 4.8, FY + LEN_GAL + 2.4, FZ + 3.6], l: [FX, FY + LEN_GAL + 0.8, FZ], f: 46 }]);
    else c.cam([{ t: tU - 0.1, p: [-20, 8, 70], l: [FX, FY + 30, FZ], f: 50 }, { t: c.dur, p: [-18, 8, 68], l: [FX, FY + 30, FZ], f: 50 }]); }
  if (t > tU) cardAt(c, tU, '💡 1 LAMPEJO A CADA 3 SEGUNDOS', { y: 90, b: '#7ad8ff' });
  vig(c, '0,0,20', 0.6);
};
SHOTS.b24 = (c) => {
  const t = c.t; const tV = at(c, 'Vô! Ali'), tO = at(c, 'O Seu Nonato vira'), tH = at(c, 'Uma hora depois'), tC = at(c, 'E a vila inteira'); c.sfx('waves', 0, 0.6);
  if (t > tH) c.sfx('cheer', tC, 0.6);
  if (t < tH - 0.1) { const ry = t < tO ? 2.6 : lerp(2.6, PI + 0.6, prog(t, tO, tO + 1.5)); const B = { x: 30, z: 170, ry, A: 1.0, sail: 0.5 };
    hide(c, ['nonato', 'juninho']); LE(c, { ...STORM, rain: 0.8, boat: B, beam: 1, lamp2: 1, rot: 0.6 + t * 2.09, rainAt: [30, 170] });
    onBoat(c, B, { na: t > tO ? 'sit' : 'sit', ne: t > tV ? 'surprised' : 'scared', ja: t > tV ? 'point' : 'crouch', je: t > tV ? 'surprised' : 'scared', jry: t > tV ? 0.6 : 0 });
    const jh = BW(c, B, 0.35, 0.5, 0.9); const s = Math.sin(ry), co = Math.cos(ry);
    if (t < tO - 0.1) c.cam([{ t: 0, p: [jh[0] + s * 3.6 + co * 1.8, jh[1] + 1.2, jh[2] + co * 3.6 - s * 1.8], l: [jh[0], jh[1] + 0.2, jh[2]], f: 42 }, { t: tO, p: [jh[0] + s * 3.3 + co * 1.7, jh[1] + 1.2, jh[2] + co * 3.3 - s * 1.7], l: [jh[0], jh[1] + 0.2, jh[2]], f: 42 }]);
    else { const bp = BW(c, B, 0, 0); c.cam([{ t: tO - 0.1, p: [bp[0] + 2, bp[1] + 3.0, bp[2] + 9], l: [FX, FY + 30, FZ], f: 46 }, { t: tH, p: [bp[0] + 2, bp[1] + 3.0, bp[2] + 8], l: [FX, FY + 30, FZ], f: 46 }]); }
    if (t > tV && t < tO) c.bubble(c.CH.juninho, 'Vô! Ali!', tV, tO); vig(c, '0,0,20', 0.8); }
  else { const B = { x: 6, z: 52, ry: PI, sail: 0.3, beach: true }; hide(c, ['nonato', 'juninho', 'paloma', 'celeste']); LE(c, { tod: 'dawn', rain: 0.2, waves: 0.5, boat: B, lag: 0.15, moved: true });
    c.track('nonato', [{ t: 0, p: G(5.2, 49.5), ry: PI, a: 'tired', e2: 'happy' }]); c.track('juninho', [{ t: 0, p: G(6.6, 49.0), ry: PI - 0.4, a: t > tC ? 'hug' : 'idle', e2: 'happy' }]);
    c.track('paloma', [{ t: 0, p: G(7.6, 47.6), ry: 0.4, a: t > tC ? 'hug' : 'run', e2: 'happy' }]); c.track('celeste', [{ t: 0, p: G(4.2, 47.8), ry: 0.2, a: 'clap', e2: 'happy' }]);
    for (let i = 0; i < 12; i++) { const x = -1 + (i % 6) * 1.8, z = 44.2 - Math.floor(i / 6) * 1.7 + (t - tH) * 0.8; c.mini(i, { p: [x, H(x, z), z], ry: 0.1, a: t > tC ? 'cheer' : 'run', e: 'happy' }); }
    c.cam([{ t: tH - 0.1, p: [12, 2.8, 41], l: [5.5, 1.2, 48.6], f: 44 }, { t: c.dur, p: [11, 2.6, 41.6], l: [5.5, 1.2, 48.6], f: 44 }]);
    if (t > tH) cardAt(c, tH + 0.1, '🏖️ A QUILHA RASPA NA AREIA', { y: 90, b: '#5ad88a' }); }
};

// ================= FINAL =================
SHOTS.b25 = (c) => {
  const t = c.t; const tL = at(c, 'As lagoas enchem'), tT = at(c, 'as traíras'), tD = at(c, 'O deserto fica'); c.sfx('water', 0, 0.4);
  hide(c, ['juninho']); const lg = lerp(0.1, 1, prog(t, tL - 0.5, tD + 1));
  if (t < tT - 0.1) { noFish(c); LE(c, { tod: t < tL ? 'storm' : 'day', rain: t < tL + 1.5 ? 1 : 0, lag: lg, moved: true, rainAt: [-6, -40] }); c.cam([{ t: 0, p: [6, 26, -8], l: [-6, -1, -44], f: 46 }, { t: tT, p: [4, 22, -12], l: [-6, -1, -44], f: 46 }]); }
  else if (t < tD - 0.1) { LE(c, { lag: lg, moved: true }); const lw = LEN_LVL(lg), px = -6, pz = -28.5; const j = ((t - tT) * 0.9) % 1;
    c.track('juninho', [{ t: 0, p: G(px + 1.6, pz + 1.4), ry: 0.9, a: 'cheer', e2: 'happy' }]);
    fish(c, [px - 0.5, lw + Math.sin(j * PI) * 1.2 - 0.15, pz - 2 - j * 1.5], 0.4, 1.2, true);
    c.cam([{ t: tT - 0.1, p: [px + 4.5, H(px, pz) + 2.2, pz + 5.5], l: [px, lw + 0.6, pz - 2], f: 44 }, { t: tD, p: [px + 4.0, H(px, pz) + 2.1, pz + 5.0], l: [px, lw + 0.6, pz - 2], f: 44 }]);
    cardAt(c, tT, '🐟 AS TRAÍRAS ACORDAM', { y: 90, b: '#5ad88a' }); }
  else { noFish(c); LE(c, { lag: lg, moved: true }); c.cam([{ t: tD - 0.1, p: [-30, 34, -30], l: [-40, 4, -140], f: 50 }, { t: c.dur, p: [-24, 30, -38], l: [-40, 4, -150], f: 50 }]); title(c, '💙 AZUL OUTRA VEZ', tD, { top: 780, bg: '#1a8ab0' }); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tR = at(c, 'Toda noite'), tP = at(c, 'O primeiro nome'); c.sfx('waves', 0, 0.4);
  hide(c, ['juninho', 'paloma']); noFish(c); LE(c, { tod: 'night', stars: true, lag: 1, moved: true, lamp2: 1, beam: 1, rot: t * 2.09, lamp: 1 });
  const aJ = PI - 0.4; c.track('juninho', [{ t: 0, p: gal(aJ, 2.0), ry: faceIn(aJ) + PI, a: 'idle', e2: 'happy' }]); c.track('paloma', [{ t: 0, p: gal(aJ - 0.7, 2.1), ry: faceIn(aJ - 0.7) + PI, a: 'idle', e2: 'happy' }]);
  const P = gal(aJ - 0.35, 2.0); c.cam([{ t: 0, p: [P[0] - 5.2, P[1] + 1.4, P[2] - 1.2], l: [P[0], P[1] + 1.0, P[2]], f: 44 }, { t: c.dur, p: [P[0] - 4.8, P[1] + 1.4, P[2] - 1.1], l: [P[0], P[1] + 1.0, P[2]], f: 44 }]);
  if (t > tR) cardAt(c, tR, '🌊 MAR RUIM? ALGUÉM SOBE E ACENDE', { y: 90, b: '#7ad8ff' });
  if (t > tP) c.ui(`<div class="abs" style="left:1480px;top:330px;transform:translate(-50%,0) scale(${pop(t, tP, 0.3) || 1});background:#fdf6d8;border-radius:14px;padding:22px 34px;color:#1d3c8a;font:900 40px 'Comic Sans MS',cursive;line-height:58px;box-shadow:0 10px 30px rgba(0,0,0,.5)">FAROLEIROS<br>1. JUNINHO ✔<br>2. ...<br>3. ...</div>`);
};
SHOTS.b27 = (c) => {
  const t = c.t; const tA = at(c, 'A humanidade não'), tR = at(c, 'Recomeçou'); c.sfx('waves', 0, 0.3);
  hide(c, []); noFish(c); LE(c, { tod: 'dusk', lag: 1, moved: true, more: true, lamp: 1, fire: 1, lamp2: 1, beam: 0.7, rot: t * 2.09 });
  people(c, 16, { cx: 0, cz: 2, r0: 4.6, dr: 2.5, a: (i) => i % 3 ? 'dance' : 'clap', e: 'happy', seed: 4 });
  if (t < tA - 0.1) c.cam([{ t: 0, p: [-34, 24, 44], l: [0, 0, -4], f: 46 }, { t: tA, p: [-30, 21, 39], l: [0, 0, -4], f: 46 }]);
  else c.cam([{ t: tA - 0.1, p: [-30, 30, -48], l: [10, 6, 30], f: 48 }, { t: c.dur, p: [-26, 26, -44], l: [10, 8, 30], f: 48 }]);
  if (t < tA) c.chip(960, 140, '🏠 100 CASAS · ANOS DEPOIS', 'gold', 0.3, 1e9);
  if (t > tR) cardAt(c, tR, 'ANDANDO JUNTO COM A AREIA 🏜️💡', { y: 800, b: '#ffd21f' });
};
SHOTS.b28 = (c) => {
  const t = c.t; const tQ = at(c, 'Subiria no farol'), tM = at(c, 'me conta onde'), tS = at(c, 'Se inscreve'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6);
  hide(c, ['paloma', 'celeste', 'nonato', 'juninho']); noFish(c); c.env('outro');
  const w = t > tS + 1.5;
  [['paloma', -3.0, 0.25], ['celeste', -1.0, 0.1], ['nonato', 1.0, -0.1], ['juninho', 3.0, -0.25]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy', hold: n === 'nonato' ? 'rod' : null }]));
  c.cam([{ t: 0, p: [0, 1.9, 13.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 12.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tS - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">VOCÊ SUBIRIA NO FAROL OU IRIA NA JANGADA?</div>`);
    ['FAROL 🗼', 'JANGADA ⛵'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#ffd21f', '#7ad8ff'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tS - 0.1) subBtn(c, tS);
};
