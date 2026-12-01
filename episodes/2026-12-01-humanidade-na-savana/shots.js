// LONGO: "E se a humanidade tivesse que recomeçar na savana africana?" — palito, 1920x1080.
// Cenário novo: 'savanna' (engine/envs13.js): praça na origem, baobá (0,−10), cabanas em SAV_HUTS, fogueira (0,2), cupinzeiro (−8,11),
// boma r=22 em volta de (0,−4) com entrada em +z, roça x 25..39 z −14..6, rio seco em z=−45, buraco dos elefantes (4,−45), cacimbas SAV_CAC.
// Também: street (o norte congela), outro.
import { clamp, lerp, ease, PI, prog, stamp, bigNum, pop, seeded, subBtn } from '/engine/kit.js';
export const SHOTS = {};
const P0 = { num: null, flag: false };
export const CAST = {
  thais: { style: 'palito', ...P0, shirt: 0xb8a070, trim: 0x3a6a3a, shorts: 0x4a4a3a, hair: 'lia', scale: 0.96 },
  amaro: { style: 'palito', ...P0, shirt: 0xf2efe6, trim: 0x8a5a2a, shorts: 0x3a4a6a, hair: 'old', cap: 0x8a5a2a },
  mirela: { style: 'palito', ...P0, shirt: 0xf4f4f4, trim: 0xd23c2a, shorts: 0x2a3a5a, hair: 'lia', scale: 0.96 },
  zico: { style: 'palito', ...P0, shirt: 0xff7a1a, trim: 0x1a5ad6, shorts: 0x1a3a6a, cap: 0x1a5ad6, scale: 0.66 },
  zicoA: { style: 'palito', ...P0, shirt: 0xff7a1a, trim: 0x1a5ad6, shorts: 0x1a3a6a, cap: 0x1a5ad6, scale: 1.0 },
};
const title = (c, txt, t0, o = {}) => { if (c.t < t0) return; const s = pop(c.t, t0, 0.3) || 1; c.ui(`<div class="abs" style="left:0;right:0;top:${o.top ?? 70}px;text-align:center;transform:scale(${s})"><div style="display:inline-block;background:${o.bg ?? '#d62828'};border:7px solid #fff;border-radius:22px;padding:6px 60px;font-weight:900;font-size:${o.size ?? 86}px;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35)">${txt}</div></div>`); };
const card = (html, o = {}) => `<div class="abs" style="left:${o.x ?? 960}px;top:${o.y ?? 150}px;transform:translate(-50%,0) scale(${o.s ?? 1});opacity:${o.a ?? 1};background:rgba(10,14,28,.88);border:5px solid ${o.b ?? '#7ab8ff'};border-radius:26px;padding:22px 44px;color:#fff;font-weight:900;font-size:${o.size ?? 50}px;text-align:center;white-space:nowrap">${html}</div>`;
const big = (c, txt, t0, o = {}) => { if (c.t < t0) return; c.ui(bigNum(txt, o.x ?? 960, o.y ?? 250, { size: o.size ?? 130, color: o.color ?? '#ffd21f', glow: o.glow ?? 'rgba(255,210,31,.6)', s: pop(c.t, t0, 0.3) || 1 })); };
const cards = (c, list, y = 90, b = '#7ab8ff') => list.forEach(([w, txt, x], i) => { const t0 = typeof w === 'number' ? w : c.at(w); if (c.t > t0) c.ui(card(txt, { x: x ?? (560 + i * 800), y, size: 46, b, s: pop(c.t, t0, 0.25) || 1 })); });
const cardAt = (c, t0, html, o = {}) => { if (c.t > t0) c.ui(card(html, Object.assign({ s: pop(c.t, t0, 0.3) || 1 }, o))); };
const stampAt = (c, t0, txt, o = {}) => { if (c.t > t0) c.ui(stamp(txt, { top: o.top ?? 820, size: o.size ?? 80, s: pop(c.t, t0, 0.3) || 1 })); };
const at = (c, s) => c.at(s);
const H = (c, x, z) => c.ENV.savanna.g.userData.H(x, z);
const G = (c, x, z, dy = 0) => [x, H(c, x, z) + dy, z];
const sepia = (c) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:rgba(120,80,30,.28);mix-blend-mode:multiply;box-shadow:inset 0 0 260px 90px rgba(40,25,10,.7);pointer-events:none"></div>`);
const frost = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 240px 120px rgba(200,230,255,${0.85 * k});background:rgba(160,200,255,${0.14 * k});pointer-events:none"></div>`);
const heat = (c, k = 1) => c.ui(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;box-shadow:inset 0 0 260px 110px rgba(255,150,40,${0.55 * k});background:rgba(255,170,60,${0.10 * k});pointer-events:none"></div>`);
// figurantes em volta de um ponto
const people = (c, n, o = {}) => { const R = seeded(o.seed || 5); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + R() * 0.3, r = (o.r0 ?? 3.2) + R() * (o.dr ?? 2.4); const x = Math.sin(a) * r + (o.cx ?? 0), z = Math.cos(a) * r * 0.8 + (o.cz ?? 4);
  const jump = o.jump ? Math.abs(Math.sin(c.t * 2.4 + i * 0.9)) * 0.5 : 0; c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z) + jump, z], ry: o.ry ?? Math.atan2((o.cx ?? 0) - x, (o.cz ?? 4) - z) + (o.dry ?? 0), a: typeof o.a === 'function' ? o.a(i) : (o.a || 'idle'), e: o.e || 'neutral', s: 0.95 * (o.kids && i % 3 === 0 ? 0.65 : 1) }); } };
const line = (c, n, o = {}) => { for (let i = 0; i < n; i++) { const u = i / Math.max(1, n - 1); const x = lerp(o.x0, o.x1, u) + ((i % 2) ? 0.4 : -0.4), z = lerp(o.z0, o.z1, u); c.mini((o.i0 || 0) + i, { p: [x, H(c, x, z), z], ry: o.ry ?? 0, a: typeof o.a === 'function' ? o.a(i) : (o.a || 'carry'), e: o.e || 'neutral', s: 0.95 }); } };
const ELE = (x, z, ry, o = {}) => Object.assign({ x, z, ry }, o);

// ===== props do episódio =====
let PR = null;
function props(c) {
  if (PR) return PR; const T = c.THREE; const g = new T.Group(); c.scene.add(g);
  const lam = (col, o = {}) => new T.MeshLambertMaterial({ color: col, ...o });
  // poço da vila (5, 0, 7)
  const well = new T.Group(); g.add(well); const ring = new T.Mesh(new T.CylinderGeometry(1.0, 1.05, 0.8, 18, 1, true), lam(0x9a8a7a, { side: T.DoubleSide })); ring.position.y = 0.4; well.add(ring);
  const wtop = new T.Mesh(new T.TorusGeometry(1.0, 0.12, 6, 18), lam(0x8a7a6a)); wtop.rotation.x = PI / 2; wtop.position.y = 0.8; well.add(wtop);
  const hole = new T.Mesh(new T.CircleGeometry(0.95, 18), lam(0x140c06)); hole.rotation.x = -PI / 2; hole.position.y = 0.05; well.add(hole);
  for (const sx of [-1.1, 1.1]) { const p = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 2.0, 6), lam(0x5a3a22)); p.position.set(sx, 1.0, 0); well.add(p); }
  const bar = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 2.3, 6), lam(0x5a3a22)); bar.rotation.z = PI / 2; bar.position.y = 1.95; well.add(bar);
  const rope = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, 1.0, 4), lam(0xd8c08a)); rope.position.set(0, 1.45, 0); well.add(rope);
  const bucket = new T.Mesh(new T.CylinderGeometry(0.2, 0.15, 0.3, 10), lam(0x7a7a7a)); bucket.position.set(0, 0.95, 0); well.add(bucket);
  well.position.set(5, 0, 7); well.rotation.y = 0.3;
  // ovo de avestruz
  const egg = new T.Mesh(new T.SphereGeometry(0.15, 12, 9), lam(0xf4eee0)); egg.scale.y = 1.25; g.add(egg);
  const eggHole = new T.Mesh(new T.CircleGeometry(0.35, 14), lam(0x7a5a3a)); eggHole.rotation.x = -PI / 2; g.add(eggHole);
  // potes de barro
  const jars = new T.Group(); g.add(jars); for (let i = 0; i < 6; i++) { const j = new T.Mesh(new T.SphereGeometry(0.35, 12, 9), lam(0xa8562a)); j.scale.y = 1.2; j.position.set((i % 3) * 0.8, 0.4, Math.floor(i / 3) * 0.8); jars.add(j); const n = new T.Mesh(new T.CylinderGeometry(0.14, 0.18, 0.2, 10), lam(0x8a4a22)); n.position.set((i % 3) * 0.8, 0.85, Math.floor(i / 3) * 0.8); jars.add(n); }
  // balde de água parada (malária)
  const pail = new T.Group(); g.add(pail); const pb = new T.Mesh(new T.CylinderGeometry(0.35, 0.28, 0.45, 14), lam(0x3a7ad0)); pb.position.y = 0.22; pail.add(pb); const pw = new T.Mesh(new T.CircleGeometry(0.33, 14), new T.MeshPhongMaterial({ color: 0x4a6a4a, emissive: 0x0a1a0a })); pw.rotation.x = -PI / 2; pw.position.y = 0.42; pail.add(pw);
  // mosquitos
  const mos = new T.Group(); g.add(mos); for (let i = 0; i < 14; i++) { const m = new T.Mesh(new T.SphereGeometry(0.03, 5, 4), new T.MeshBasicMaterial({ color: 0x111111 })); mos.add(m); }
  // mosquiteiro (sobre uma esteira)
  const net = new T.Group(); g.add(net); const mat = new T.Mesh(new T.BoxGeometry(1.0, 0.08, 2.0), lam(0xc8a060)); mat.position.y = 0.04; net.add(mat);
  const cone = new T.Mesh(new T.ConeGeometry(1.1, 2.2, 16, 1, true), new T.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false })); cone.position.y = 1.1; cone.scale.z = 1.4; net.add(cone);
  // rádio
  const radio = new T.Group(); g.add(radio); const rb = new T.Mesh(new T.BoxGeometry(0.6, 0.35, 0.22), lam(0x8a4a2a)); radio.add(rb); const ant = new T.Mesh(new T.CylinderGeometry(0.01, 0.01, 0.6), lam(0x999999)); ant.position.set(0.2, 0.4, 0); ant.rotation.z = -0.3; radio.add(ant);
  const tab = new T.Mesh(new T.BoxGeometry(1.2, 0.08, 0.8), lam(0x6a4a2a)); tab.position.y = -0.22; radio.add(tab); for (const [sx, sz] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]]) { const l = new T.Mesh(new T.BoxGeometry(0.06, 0.7, 0.06), lam(0x5a3a22)); l.position.set(sx, -0.6, sz); radio.add(l); }
  // barragem de areia (muro baixo atravessando o rio em x=−30)
  const dam = new T.Mesh(new T.BoxGeometry(1.4, 1.5, 15), lam(0x9a9088)); g.add(dam);
  // pilha de terra do poço
  const dirt = new T.Mesh(new T.SphereGeometry(1, 12, 8), lam(0x8a5a32)); dirt.scale.set(1.2, 0.45, 0.9); g.add(dirt);
  PR = { well, egg, eggHole, jars, pail, mos, net, radio, dam, dirt, bucket, rope }; return PR;
}
function hideProps() { if (!PR) return; PR.eggHole.scale.setScalar(1); for (const k of ['egg', 'eggHole', 'jars', 'pail', 'mos', 'net', 'radio', 'dam', 'dirt']) PR[k].visible = false; PR.well.visible = true; }
const SV = (c, p = {}) => { props(c); hideProps(); c.env('savanna', Object.assign({ boma: true }, p)); };
const DROUGHT = { dry: 1, leaves: 0, plant: 1, dead: 1 };

// ================= GANCHO =================
SHOTS.b01 = (c) => {
  const t = c.t; const tA = at(c, 'África'), tT = at(c, 'trezentas'), tG = at(c, 'árvore gigante'); c.sfx('wind', 0, 0.4); c.sfx('pop', tT, 0.5);
  SV(c, { tod: 'dusk', fire: 1, ...DROUGHT });
  people(c, 16, { cx: 0, cz: 3, r0: 3, dr: 5, a: (i) => i % 3 ? 'idle' : 'walk', seed: 3 });
  if (t < tG - 0.3) c.cam([{ t: 0, p: [80, 50, 90], l: [0, 0, -4], f: 40 }, { t: tG, p: [36, 22, 44], l: [0, 1, -4], f: 42 }]);
  else c.cam([{ t: tG - 0.3, p: [14, 3, 8], l: [0, 6, -10], f: 46 }, { t: c.dur, p: [12, 2.5, 5], l: [0, 7, -10], f: 46 }]);
  title(c, '🌳 VILA BAOBÁ', 0.6, { bg: '#c8701a' }); if (t > tA) c.chip(1520, 300, '🌍 ÁFRICA', 'gold', tA, 1e9);
  big(c, '300 PESSOAS', tT, { y: 880, size: 110 });
};
SHOTS.b02 = (c) => {
  const t = c.t; const tR = at(c, 'O rio virou'), tP = at(c, 'o poço'), tS = at(c, 'só mais três'); c.sfx('wind', 0, 0.5); c.sfx('dramatic', tS, 0.6);
  SV(c, { tod: 'day', ...DROUGHT });
  if (t < tR - 0.2) { c.cam([{ t: 0, p: [20, 30, 40], l: [0, 0, -10], f: 44 }, { t: tR, p: [18, 26, 30], l: [0, 0, -14], f: 44 }]); heat(c, 0.8); big(c, '☀️ 8 MESES SEM CHUVA', 0.3, { y: 200, size: 100, color: '#ff8a2a', glow: 'rgba(255,120,40,.7)' }); }
  else if (t < tP - 0.2) { c.cam([{ t: tR - 0.2, p: [14, 1.2, -39], l: [-10, -0.8, -46], f: 46 }, { t: tP, p: [10, 1.1, -40], l: [-12, -0.8, -46], f: 46 }]); c.chip(960, 160, '🏜️ O RIO VIROU AREIA', 'red', tR, 1e9); }
  else { c.track('amaro', [{ t: 0, p: G(c, 6.4, 8.6), ry: -2.3, a: 'lookdown', e2: 'worried' }]); c.track('zico', [{ t: 0, p: G(c, 3.5, 8.4), ry: 2.2, a: 'lookdown', e2: 'sad' }]);
    c.cam([{ t: tP - 0.2, p: [5.2, 2.6, 12.5], l: [5, 0.6, 7], f: 46 }, { t: c.dur, p: [5.2, 2.4, 11.5], l: [5, 0.6, 7], f: 46 }]); c.chip(960, 160, '🪣 O POÇO SECOU', 'red', tP, 1e9);
    stampAt(c, tS, 'SÓ MAIS 3 DIAS DE ÁGUA', { top: 820, size: 86 }); }
};
SHOTS.b03 = (c) => {
  const t = c.t; const tM = at(c, 'manada'), tV = at(c, 'voltar'); c.sfx('heartbeat', 0, 0.4); c.sfx('whoosh', tV, 0.5);
  const u = prog(t, 0, c.dur); SV(c, { tod: 'dusk', ...DROUGHT, ele: ELE(lerp(40, 28, u), lerp(-24, -33, u), -2.2, { walk: true }) });
  if (t < tM + 1.5) { c.track('zico', [{ t: 0, p: G(c, 3, -31), ry: PI - 0.6, a: t < tM ? 'idle' : 'point', e2: 'surprised' }]); c.track('thais', [{ t: 0, p: G(c, 1.6, -30.7), ry: PI - 0.7, a: 'idle', e2: 'worried' }]);
    c.frame([2.3, 0, -30.9], { yaw: PI - 2.2, d: 4.6, h: 1.4, f: 44, to: { d: 4.0 } }); }
  else c.cam([{ t: tM + 1.5, p: [14, 3.0, -22], l: [32, 2, -30], f: 44 }, { t: c.dur, p: [16, 3.0, -23], l: [30, 2, -32], f: 42 }]);
  if (t > tM) c.tag([34, 5, -28], '🐘 A MANADA', 'gold', tM, tV);
  if (t > tV) { big(c, '2 ANOS ANTES', tV, { y: 230, size: 120, color: '#fff', glow: 'rgba(120,180,255,.7)' }); c.state.fade = prog(t, c.dur - 0.5, c.dur) * 0.8; }
};

// ================= COMEÇO =================
SHOTS.b04 = (c) => {
  const t = c.t; const tE = at(c, 'esfriar'), tN = at(c, 'não derrete'), tEu = at(c, 'Europa'), tAs = at(c, 'Ásia'), tAm = at(c, 'América do Norte'); c.sfx('wind', 0, 0.6); c.sfx('dramatic', tN, 0.5); [tEu, tAs, tAm].forEach(q => c.sfx('pop', q, 0.5));
  hideProps(); c.env('street', { tod: 'gray', light: 'red' });
  c.track('thais', [{ t: 0, p: [11.5, 0.12, 4], ry: -PI / 2 + 0.4, a: 'idle', e2: 'neutral', hold: 'phone' }, { t: tN, p: [11.5, 0.12, 4], ry: -PI / 2 + 0.4, a: 'lookup', e2: 'scared' }]);
  c.cam([{ t: 0, p: [14.5, 2.6, 12], l: [8, 1.6, 0], f: 48 }, { t: c.dur, p: [13.6, 2.3, 9.5], l: [8, 1.6, 0], f: 46 }]);
  frost(c, prog(t, tE, tN + 1));
  if (t > tE) big(c, '🥶 O NORTE ESFRIA', tE, { y: 200, size: 100, color: '#bfe6ff', glow: 'rgba(120,200,255,.8)' });
  if (t > tN) c.ui(stamp('A NEVE NÃO DERRETE', { top: 440, size: 90, s: pop(t, tN, 0.3) || 1 }));
  cards(c, [['Europa', '❄️ EUROPA', 460], ['Ásia', '❄️ ÁSIA', 960], ['América do Norte', '❄️ AMÉRICA DO NORTE', 1460]], 820, '#7ab8ff');
};
SHOTS.b05 = (c) => {
  const t = c.t; const tM = at(c, 'milhões'), tN = at(c, 'nasceu'); c.sfx('footsteps', 0.2, 0.5); c.sfx('whoosh', tN - 0.2, 0.5);
  SV(c, { tod: 'dawn', boma: false, dry: 0.2, plant: 0, gir: [[40, 60, -0.5]] });
  const k = t * 1.1; for (let i = 0; i < 30; i++) { const z = 120 - ((i * 4.2 + k) % 126); const x = -60 + Math.sin(i * 1.7) * 1.4 + Math.sin(z * 0.05) * 3; c.mini(i, { p: [x, H(c, x, z), z], ry: PI, a: i % 4 === 0 ? 'carry' : 'walk', e: 'tired', s: 0.95 }); }
  c.cam([{ t: 0, p: [-46, 6, -8], l: [-60, 1.5, 40], f: 44 }, { t: c.dur, p: [-50, 5, -4], l: [-60, 1.5, 36], f: 44 }]);
  if (t > tM) c.chip(960, 140, '⬇️ RUMO AO EQUADOR', 'gold', tM, tN - 0.2);
  if (t > tN - 0.2) big(c, 'ONDE A HUMANIDADE NASCEU', tN - 0.2, { y: 200, size: 96 });
};
SHOTS.b06 = (c) => {
  const t = c.t; const tJ = at(c, 'Jebel'), tT = at(c, 'trezentos mil'), tA = at(c, 'ancestrais'); c.sfx('whoosh', tJ, 0.5); c.sfx('ding', tT, 0.6);
  SV(c, { tod: 'dawn', boma: false, dry: 0.3, gnus: 0.5, gir: [[30, 40, 1.2, true], [36, 46, 1.3, true]] });
  for (let i = 0; i < 6; i++) { const x = 12 + i * 2.2, z = 26 + Math.sin(i) * 1.5; if (t > tA) c.mini(i, { p: [x, H(c, x, z), z], ry: PI / 2, a: 'walk', e: 'neutral', s: 0.95 }); }
  c.cam([{ t: 0, p: [-30, 8, 70], l: [30, 4, 20], f: 44 }, { t: c.dur, p: [-20, 6, 60], l: [30, 4, 24], f: 44 }]); sepia(c);
  if (t > tJ) c.ui(card('🦴 JEBEL IRHOUD, MARROCOS', { y: 120, s: pop(t, tJ, 0.3) || 1, b: '#ffd21f' }));
  if (t > tT) big(c, '~300 MIL ANOS', tT, { y: 400, size: 130 });
  if (t > tA) c.chip(960, 900, '👣 NOSSOS ANCESTRAIS', 'gold', tA, 1e9);
};
SHOTS.b07 = (c) => {
  const t = c.t; const tT = at(c, 'a Thaís'), tA = at(c, 'O Seu Amaro'), tM = at(c, 'A doutora Mirela'), tZ = at(c, 'E o Zico'), tG = at(c, 'uma girafa'); [tT, tA, tM, tZ].forEach(q => c.sfx('pop', q, 0.5));
  SV(c, { tod: 'day', dry: 0.2 });
  const pos = { thais: [-2.4, 15], amaro: [-0.8, 15.5], mirela: [0.8, 15.5], zico: [2.3, 15.2] };
  c.track('thais', [{ t: 0, p: G(c, ...pos.thais), ry: 0.15, a: t > tT && t < tA ? 'wave' : 'idle', e2: 'happy', hold: 'book' }]);
  c.track('amaro', [{ t: 0, p: G(c, ...pos.amaro), ry: 0.05, a: t > tA && t < tM ? 'talk' : 'idle', e2: 'smirk' }]);
  c.track('mirela', [{ t: 0, p: G(c, ...pos.mirela), ry: -0.05, a: t > tM && t < tZ ? 'wave' : 'idle', e2: 'happy', hold: 'bag' }]);
  c.track('zico', [{ t: 0, p: G(c, ...pos.zico), ry: -0.15, a: t > tG ? 'lookaround' : t > tZ ? 'cheer' : 'idle', e2: t > tG ? 'surprised' : 'happy' }]);
  const shot = t < tT - 0.2 ? null : t < tA - 0.2 ? 'thais' : t < tM - 0.2 ? 'amaro' : t < tZ - 0.2 ? 'mirela' : 'zico';
  if (!shot) c.cam([{ t: 0, p: [0, 2.4, 25], l: [0, 1.4, 15], f: 44 }, { t: tT, p: [0, 2.3, 23], l: [0, 1.4, 15], f: 44 }]);
  else c.frame(shot, { yaw: 0.25, d: shot === 'zico' ? 2.6 : 3.0, h: shot === 'zico' ? 0.95 : 1.45, f: 44 });
  const lab = { thais: ['🐘 THAÍS', 'estuda elefantes'], amaro: ['🌾 SEU AMARO', 'agricultor do sertão'], mirela: ['🩺 DRA. MIRELA', 'médica'], zico: ['🧢 ZICO, 10 ANOS', 'nunca viu uma girafa'] };
  if (shot) { const [a, b] = lab[shot]; c.ui(card(`${a}<div style="font-size:34px;color:#ffd21f;margin-top:6px">${b}</div>`, { x: 1380, y: 300, b: '#ffd21f' })); }
};
SHOTS.b08 = (c) => {
  const t = c.t; const tC = at(c, 'Capim'), tM = at(c, 'milhares'), tU = at(c, 'um milhão'); c.sfx('wind', 0, 0.4); c.sfx('ding', tU, 0.6);
  SV(c, { tod: 'day', dry: 0.25, gnus: t < tM ? 0.4 : 1, gir: [[44, 30, 0.8, true], [48, 36, 0.9, true]] });
  if (t < tM - 0.2) { c.track('zico', [{ t: 0, p: G(c, 6, 30), ry: 0.6, a: 'walk', e2: 'surprised' }, { t: tM, p: G(c, 7.2, 31.5), ry: 0.6, a: 'lookaround', e2: 'surprised' }]);
    c.frame('zico', { yaw: 0.5, d: 3.2, h: 0.9, f: 44, to: { d: 2.7 } }); if (t > tC) c.chip(960, 140, '🌾 CAPIM ATÉ A CINTURA', 'gold', tC, tM); }
  else { c.cam([{ t: tM - 0.2, p: [20, 14, 20], l: [90, 0, 60], f: 44 }, { t: c.dur, p: [26, 12, 24], l: [100, 0, 66], f: 42 }]);
    if (t > tU) big(c, '+1 MILHÃO DE GNUS', tU, { y: 200, size: 110 }); }
};
SHOTS.b09 = (c) => {
  const t = c.t; const tR = at(c, 'regra número um'), tE = at(c, 'elefante'), tS = at(c, 'seis toneladas'); c.sfx('pop', tR, 0.5); c.sfx('boom', tS, 0.5);
  SV(c, { tod: 'day', dry: 0.25, ele: ELE(lerp(16, 10, prog(c.t, 0, c.dur)), 38, -1.9, { walk: true, n: 3 }) });
  c.track('thais', [{ t: 0, p: G(c, -0.8, 19), ry: 0.6, a: t < tE ? 'talk' : 'point', e2: 'angry' }]); c.track('zico', [{ t: 0, p: G(c, 0.6, 20), ry: -2.4, a: 'idle', e2: 'worried' }]);
  if (t < tE - 0.2) { c.frame([0, 0, 19.5], { yaw: 0.2, d: 4.2, h: 1.3, f: 44, to: { d: 3.6 } });
    if (t > tR) c.ui(card('📜 REGRA Nº 1<div style="font-size:38px;color:#ffd21f;margin-top:8px">ninguém sozinho no capim alto<br>ninguém perto dos elefantes</div>', { x: 1380, y: 200, b: '#ffd21f', s: pop(t, tR, 0.3) || 1 })); }
  else { c.cam([{ t: tE - 0.2, p: [-2, 2.2, 21], l: [10, 2.5, 37], f: 42 }, { t: c.dur, p: [-1.5, 2.2, 22], l: [8, 2.5, 37], f: 40 }]); if (t > tS) big(c, '🐘 ATÉ 6 TONELADAS', tS, { y: 200, size: 110, color: '#ff8a5a', glow: 'rgba(255,100,60,.6)' }); }
};

// ================= VANTAGENS =================
SHOTS.b10 = (c) => {
  const t = c.t; const tS = at(c, 'sorgo'), tMi = at(c, 'milheto'), tA = at(c, 'nasceram aqui'), tC = at(c, 'Comida que'); c.sfx('pop', tS, 0.5); c.sfx('pop', tMi, 0.5); c.sfx('ding', tC, 0.6);
  const gr = ease.io(prog(t, tS, tC)); SV(c, { tod: 'day', dry: 0.2, plant: 0.15 + 0.85 * gr });
  c.track('amaro', [{ t: 0, p: G(c, 32, 7.4), ry: 0.3, a: t < tA ? 'crouch' : 'idle', e2: 'happy', hold: t < tA ? 'bean' : null }]);
  if (t < tA - 0.2) c.frame('amaro', { yaw: 0.4, d: 3.6, h: 1.0, f: 44, to: { d: 3.0 } });
  else c.cam([{ t: tA - 0.2, p: [44, 6, 14], l: [32, 1.2, -4], f: 44 }, { t: c.dur, p: [42, 5, 12], l: [32, 1.4, -4], f: 44 }]);
  cards(c, [['sorgo', '🌾 SORGO', 660], ['milheto', '🌾 MILHETO', 1260]], 90, '#5ad88a');
  if (t > tC) c.ui(stamp('NÃO MORRE NA SECA', { top: 820, size: 86, s: pop(t, tC, 0.3) || 1 }));
};
SHOTS.b11 = (c) => {
  const t = c.t; const tCu = at(c, 'cupinzeiros têm'), tHa = at(c, 'Harare'), tV = at(c, 'A vila faz'); c.sfx('pop', tCu, 0.5); c.sfx('whoosh', tHa, 0.5); c.sfx('ding', tV, 0.6);
  SV(c, { tod: 'day', dry: 0.2, chim: t > tV });
  if (t < tHa - 0.2) { c.track('zico', [{ t: 0, p: G(c, -6.4, 9.4), ry: -0.85, a: 'lookup', e2: 'surprised' }]);
    c.cam([{ t: 0, p: [-1.8, 2.0, 14.5], l: [-7.5, 2.4, 11], f: 46 }, { t: tHa, p: [-1.6, 1.9, 13.8], l: [-7.5, 2.7, 11], f: 46 }]);
    if (t > tCu) { const k = (t * 0.6) % 1; c.ui(`<div class="abs" style="left:1240px;top:140px;width:520px;padding:20px;background:rgba(10,14,28,.88);border:5px solid #ffd21f;border-radius:24px;color:#fff;font-weight:900;font-size:40px;text-align:center">🐜 CUPINZEIRO<div style="position:relative;height:260px;margin-top:10px"><div style="position:absolute;left:170px;bottom:0;width:140px;height:240px;background:#b0703a;clip-path:polygon(50% 0,100% 100%,0 100%)"></div>
      <div style="position:absolute;left:220px;top:${200 - k * 190}px;font-size:46px;opacity:${1 - k}">🔥⬆️</div><div style="position:absolute;left:40px;bottom:10px;font-size:40px">💨➡️</div></div><div style="font-size:30px;color:#ffd21f">o ar quente sobe e sai</div></div>`); } }
  else if (t < tV - 0.2) { c.cam([{ t: tHa - 0.2, p: [6, 3, 16], l: [0, 2, 0], f: 46 }, { t: tV, p: [5, 3, 14], l: [0, 2, 0], f: 46 }]);
    c.ui(card('🏢 EASTGATE — HARARE, ZIMBÁBUE<div style="font-size:36px;color:#ffd21f;margin-top:8px">ventilado como um cupinzeiro</div>', { y: 140, b: '#ffd21f', s: pop(t, tHa, 0.3) || 1 })); c.ui(stamp('QUASE SEM AR-CONDICIONADO', { top: 820, size: 70, s: 1 })); }
  else { c.cam([{ t: tV - 0.2, p: [-24, 10, 16], l: [-11, 2, -6], f: 44 }, { t: c.dur, p: [-22, 9, 12], l: [-11, 2, -6], f: 44 }]); c.tag([-12.3, 5.2, -4.5], '🌬️ CHAMINÉ DE BARRO', 'gold', tV, 1e9); }
};
SHOTS.b12 = (c) => {
  const t = c.t; const tT = at(c, 'tronco'), tF = at(c, 'folhas'), tV = at(c, 'vitamina'); c.sfx('ding', tT + 0.5, 0.5); c.sfx('pop', tF, 0.5); c.sfx('pop', tV, 0.5);
  SV(c, { tod: 'day', dry: 0, leaves: 1 });
  c.track('thais', [{ t: 0, p: G(c, 2.5, -5.8), ry: PI + 0.5, a: t < tF ? 'point' : 'pointup', e2: 'happy' }]); c.track('zico', [{ t: 0, p: G(c, 3.6, -5.2), ry: PI + 0.2, a: t < tV ? 'lookup' : 'eat', e2: t < tV ? 'surprised' : 'happy', hold: t > tV ? 'ball' : null }]);
  c.cam([{ t: 0, p: [7.5, 1.7, -1.5], l: [1.5, 3.2, -9], f: 48 }, { t: c.dur, p: [7, 1.8, -2.5], l: [1, 4.2, -9], f: 48 }]);
  if (t > tT) c.tag([-1.2, 3.5, -8.0], '💧 MILHARES DE LITROS', 'blue', tT, 1e9);
  if (t > tF) c.tag([-2, 9.5, -12], '🍃 FOLHAS = COMIDA', 'green', tF, 1e9);
  if (t > tV) c.chip(960, 900, '🍋 FRUTO: VITAMINA C', 'gold', tV, 1e9);
};
SHOTS.b13 = (c) => {
  const t = c.t; const tK = at(c, 'Kalahari'), tO = at(c, 'ovo de avestruz'), tE = at(c, 'enterradas'); c.sfx('pop', tO, 0.5); c.sfx('rustle', tE, 0.5);
  SV(c, { tod: 'day', dry: 0.3 }); PR.eggHole.visible = true; PR.eggHole.position.set(-3, 0.03, 8); PR.egg.visible = true;
  const dn = clamp((t - tE) / 1.2); PR.egg.position.set(-3 + 0.35 * (1 - dn), 0.2 + (1 - dn) * 0.55 - dn * 0.2, 8.3 - dn * 0.3); if (dn >= 1) PR.egg.visible = false;
  c.track('zico', [{ t: 0, p: G(c, -2.3, 8.4), ry: -PI / 2 - 0.3, a: t < tE ? 'hold' : 'kneel', e2: 'happy' }]); c.track('amaro', [{ t: 0, p: G(c, -1.4, 6.6), ry: -PI / 2 - 0.8, a: 'idle', e2: 'smirk' }]);
  c.frame([-2.4, 0, 7.8], { yaw: -1.45, d: 3.6, h: 1.0, f: 44, to: { d: 3.0 } });
  if (t > tK) c.ui(card('🏜️ POVO SAN — KALAHARI', { y: 110, b: '#ffd21f', s: pop(t, tK, 0.3) || 1 }));
  if (t > tO) c.chip(1440, 820, '🥚 CANTIL DE OVO DE AVESTRUZ', 'white', tO, 1e9);
};
SHOTS.b14 = (c) => {
  const t = c.t; const tP = at(c, 'pão de sorgo'), tG = at(c, 'vê uma girafa'), tM = at(c, 'mais alta'); c.sfx('crackle', tP, 0.4); c.sfx('tada', tM, 0.5);
  if (t < tP - 0.2) { SV(c, { tod: 'dawn', dry: 0, boma: false, gnus: 0.6, gir: [[30, 34, 1.4, true]] }); c.cam([{ t: 0, p: [-10, 4, 40], l: [60, 4, -30], f: 44 }, { t: tP, p: [-8, 4, 38], l: [60, 6, -30], f: 44 }]); big(c, 'PRIMEIRO ANO', 0.3, { y: 200, size: 110, color: '#fff', glow: 'rgba(255,180,90,.7)' }); }
  else if (t < tG - 0.2) { SV(c, { tod: 'dusk', dry: 0, fire: 1 });
    [['thais', -1.6, 3.2], ['amaro', 1.6, 3.2], ['mirela', -1.2, 0.8], ['zico', 1.2, 0.9]].forEach(([n, x, z]) => c.track(n, [{ t: 0, p: G(c, x, z), ry: Math.atan2(-x, 2 - z), a: 'eat', e2: 'happy', hold: 'bread' }]));
    people(c, 10, { cx: 0, cz: 2, r0: 3.6, dr: 1.5, a: 'eat', e: 'happy', seed: 9, i0: 0 }); c.cam([{ t: tP - 0.2, p: [-5.5, 2.6, 9.5], l: [0, 1, 2], f: 46 }, { t: tG, p: [-5, 2.4, 8.5], l: [0, 1, 2], f: 46 }]); }
  else { SV(c, { tod: 'day', dry: 0, gir: [[3.5, 27, PI + 0.5]] });
    c.track('zico', [{ t: 0, p: G(c, 1.2, 20.5), ry: 0.4, a: 'lookup', e2: 'surprised' }]); c.cam([{ t: tG - 0.2, p: [-3.5, 1.2, 17], l: [3, 3.5, 26], f: 50 }, { t: c.dur, p: [-3.2, 1.1, 16], l: [3, 4, 26], f: 50 }]);
    if (t > tM) big(c, '🦒 ~5 METROS', tM, { y: 200, size: 110 }); }
};

// ================= PREÇO =================
SHOTS.b15 = (c) => {
  const t = c.t; const tMa = at(c, 'malária'), tMo = at(c, 'mosquiteiro'), tP = at(c, 'parada'); c.sfx('buzz', 0, 0.4); c.sfx('dramatic', tMa, 0.5); c.sfx('splash', tP + 0.5, 0.5);
  SV(c, { tod: 'dusk', dry: 0.1 }); PR.pail.visible = true; PR.pail.position.set(-3, 0, 5); PR.mos.visible = t < tP + 0.6;
  PR.mos.children.forEach((m, i) => m.position.set(-3 + Math.sin(t * 5 + i) * 0.5, 0.9 + Math.sin(t * 7 + i * 2) * 0.35, 5 + Math.cos(t * 6 + i * 1.3) * 0.5));
  if (t > tP + 0.4) { PR.pail.rotation.z = -clamp((t - tP - 0.4) / 0.4) * 1.5; }
  if (t < tMo - 0.2) { c.track('mirela', [{ t: 0, p: G(c, -1.6, 5.4), ry: -PI / 2 - 0.2, a: 'point', e2: 'angry' }]);
    c.frame('mirela', { yaw: -0.7, d: 3.4, h: 1.2, side: -0.6, f: 44, to: { d: 3.0 } }); if (t > tMa) c.ui(card('🦟 MALÁRIA', { x: 1400, y: 150, b: '#ff3b30', s: pop(t, tMa, 0.3) || 1 })); }
  else { PR.net.visible = true; PR.net.position.set(-7.5, 0, 0.5); PR.net.rotation.y = 0.3;
    c.track('zico', [{ t: 0, p: [-7.2, 0.22, 1.4], ry: 0.3, rx: -PI / 2, a: 'lie', e2: 'tired' }]); c.track('mirela', [{ t: 0, p: G(c, -2.4, 5.2), ry: PI / 2 + 0.2, a: t < tP + 0.3 ? 'idle' : 'hold', e2: 'neutral' }]);
    c.cam([{ t: tMo - 0.2, p: [-4.9, 1.3, 1.6], l: [-7.6, 0.35, 0.9], f: 46 }, { t: c.dur, p: [-4.6, 1.5, 3.2], l: [-6.5, 0.5, 2.0], f: 46 }]);
    c.chip(960, 140, '🛏️ MOSQUITEIRO', 'white', tMo, 1e9); if (t > tP) c.chip(960, 880, '🚫 ÁGUA PARADA', 'red', tP, 1e9); }
};
SHOTS.b16 = (c) => {
  const t = c.t; const tL = at(c, 'os leões'), tC = at(c, 'cerca de galhos'); c.sfx('crickets', 0, 0.5); c.sfx('dramatic', tL, 0.5);
  SV(c, { tod: 'night', dry: 0.1, fire: 1, eyes: t > tL, boma: t > tC - 0.2 });
  if (t < tC - 0.2) { c.track('amaro', [{ t: 0, p: G(c, -0.6, 4.4), ry: 2.6, a: 'lookaround', e2: 'scared' }]); c.track('zico', [{ t: 0, p: G(c, 0.6, 4.6), ry: 2.9, a: 'idle', e2: 'scared' }]);
    c.cam([{ t: 0, p: [3.5, 1.9, -1.0], l: [-6, 0.9, 22], f: 46 }, { t: tC, p: [3.2, 1.8, -0.4], l: [-6, 0.9, 22], f: 46 }]);
    if (t > tL) c.chip(960, 140, '🦁 LEÕES CAÇAM NO ESCURO', 'red', tL, 1e9); }
  else { people(c, 6, { cx: -8, cz: 17, r0: 1.5, dr: 1.5, a: 'carry', e: 'worried', seed: 4 });
    c.cam([{ t: tC - 0.2, p: [-1.5, 4, 15], l: [-8, 0.8, 17.5], f: 46 }, { t: c.dur, p: [-1.8, 3.6, 16], l: [-8, 0.8, 17.5], f: 46 }]); c.tag([-13, 2.4, 13], '🌵 BOMA DE ESPINHOS', 'gold', tC, 1e9); }
};
SHOTS.b17 = (c) => {
  const t = c.t; const tC = at(c, 'estação das chuvas'), tS = at(c, 'estação da seca'), tI = at(c, 'o inimigo'), tG = at(c, 'tudo que pode'); c.sfx('pop', tC, 0.5); c.sfx('pop', tS, 0.5); c.sfx('water', tG, 0.4);
  if (t < tI - 0.2) { const wet = t > tC && t < tS - 0.1; SV(c, { tod: wet ? 'storm' : 'day', rain: wet ? 1 : 0, dry: wet ? 0 : 0.8, green: wet ? 0.8 : 0, river: wet ? 0.6 : 0, leaves: wet ? 1 : 0.2 });
    c.cam([{ t: 0, p: [26, 12, -20], l: [0, 0, -45], f: 44 }, { t: tI, p: [22, 10, -24], l: [0, 0, -45], f: 44 }]);
    if (t > tC) c.ui(card('🌧️ CHUVAS', { x: 660, y: 110, b: '#5ab8ff', a: wet ? 1 : 0.5 })); if (t > tS) c.ui(card('☀️ SECA', { x: 1260, y: 110, b: '#ff8a2a', a: !wet ? 1 : 0.5 })); }
  else { SV(c, { tod: 'day', dry: 0.4 }); PR.jars.visible = true; PR.jars.position.set(7, 0, 3);
    c.track('amaro', [{ t: 0, p: G(c, 6.4, 5.6), ry: 0.6, a: t < tG ? 'talk' : 'carry', e2: 'worried', hold: t > tG ? 'can' : null }]);
    c.frame('amaro', { yaw: 0.35, d: 3.6, h: 1.3, side: 0.6, f: 44, to: { d: 3.1 } }); if (t > tI) c.chip(1400, 150, '⚠️ O INIMIGO É A SECA', 'red', tI, 1e9); }
};

// ================= CTA =================
SHOTS.b18 = (c) => {
  const t = c.t; const tI = at(c, 'inscrever'); c.sfx('pop', 0.3, 0.5); c.sfx('click', tI + 1.1, 0.8); c.sfx('ding', tI + 1.15, 0.6);
  SV(c, { tod: 'day', dry: 0.2 });
  const jy = Math.max(0, Math.sin(t * 2.2)) * 0.35; c.track('zico', [{ t: 0, p: G(c, -0.6, 8), ry: -0.15, a: t < tI ? 'wave' : 'cheer', e2: 'happy', y: H(c, -0.6, 8) + jy }]);
  c.track('amaro', [{ t: 0, p: G(c, 1.0, 7.6), ry: -0.3, a: 'wave', e2: 'happy' }]);
  c.cam([{ t: 0, p: [0.2, 2.4, 13.5], l: [0.2, 1.7, 7.5], f: 44 }, { t: c.dur, p: [0.2, 2.4, 12.8], l: [0.2, 1.7, 7.5], f: 44 }]);
  subBtn(c, tI);
};

// ================= O PORÉM =================
const months = (c, n, o = {}) => { const M = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN']; c.ui(`<div class="abs" style="left:${o.x ?? 360}px;top:${o.y ?? 820}px;display:flex;gap:16px">${M.map((m, i) => `<div style="width:170px;padding:14px 0;text-align:center;border-radius:18px;font-weight:900;font-size:40px;color:#fff;background:${i < n ? 'rgba(200,60,40,.92)' : 'rgba(10,14,28,.7)'};border:4px solid #fff">${m}<div style="font-size:44px">${i < n ? '☀️' : '·'}</div></div>`).join('')}</div>`); };
SHOTS.b19 = (c) => {
  const t = c.t; const tP = at(c, 'tem um porém'), tN = at(c, 'não vem'), tS = at(c, 'segundo ano'), tG = at(c, 'sem uma gota'); c.sfx('dramatic', tP, 0.7); c.sfx('hit', tG, 0.5);
  SV(c, { tod: 'day', dry: 0.6 + 0.4 * prog(t, tS, c.dur), leaves: 0.3 * (1 - prog(t, tS, c.dur)) });
  c.track('amaro', [{ t: 0, p: G(c, 1, 9), ry: 0.4, a: 'lookup', e2: 'worried' }]); c.track('thais', [{ t: 0, p: G(c, -0.4, 9.4), ry: 0.2, a: 'lookup', e2: 'worried' }]);
  if (t < tS - 0.2) { c.frame([0.3, 0, 9.2], { yaw: 0.3, d: 5.2, h: 0.7, up: 0.9, f: 44, to: { d: 4.6 } }); if (t > tP) title(c, '⚠️ TEM UM PORÉM', tP, { top: 800 }); }
  else { c.cam([{ t: tS - 0.2, p: [16, 18, 30], l: [0, 2, -6], f: 44 }, { t: c.dur, p: [14, 16, 26], l: [0, 2, -6], f: 44 }]); heat(c, 0.7);
    months(c, Math.min(6, Math.floor(1 + (t - tS) * 1.4))); if (t > tG) big(c, '0 GOTAS', tG, { y: 220, size: 130, color: '#ff6a3a', glow: 'rgba(255,90,40,.7)' }); }
};
SHOTS.b20 = (c) => {
  const t = c.t; const tR = at(c, 'areia rachada'), tS = at(c, 'O sorgo'), tP = at(c, 'O poço'), tT = at(c, 'três dias'); c.sfx('wind', 0, 0.5); c.sfx('dramatic', tT, 0.6);
  SV(c, { tod: 'day', ...DROUGHT });
  if (t < tS - 0.2) { c.cam([{ t: 0, p: [-2, 1.0, -40], l: [10, -1.0, -46], f: 46 }, { t: tS, p: [-4, 0.9, -41], l: [10, -1.0, -46], f: 46 }]); heat(c, 0.6); if (t > tR) c.chip(960, 140, '🏜️ AREIA RACHADA', 'red', tR, 1e9); }
  else if (t < tP - 0.2) { c.cam([{ t: tS - 0.2, p: [42, 2.2, 10], l: [32, 1, -2], f: 46 }, { t: tP, p: [41, 2.0, 9], l: [32, 1, -2], f: 46 }]); c.chip(960, 140, '🌾 O SORGO SECOU', 'red', tS, 1e9); }
  else { PR.bucket.position.y = 0.95 + 0.2 * prog(t, tP, tP + 1.5); c.track('mirela', [{ t: 0, p: G(c, 6.6, 8.3), ry: -2.0, a: 'lookdown', e2: 'worried' }]); c.track('zico', [{ t: 0, p: G(c, 3.6, 8.6), ry: 2.0, a: 'idle', e2: 'sad', hold: 'bottle' }]);
    c.cam([{ t: tP - 0.2, p: [5.4, 2.4, 12.4], l: [5, 0.9, 7], f: 46 }, { t: c.dur, p: [5.3, 2.3, 11.6], l: [5, 0.9, 7], f: 46 }]); if (t > tT) c.ui(stamp('ÁGUA PRA 3 DIAS', { top: 820, size: 90, s: pop(t, tT, 0.3) || 1 })); }
};
SHOTS.b21 = (c) => {
  const t = c.t; const t8 = at(c, 'Oito'), tD = at(c, 'Dez'), tS = at(c, 'Só terra'), tC = at(c, 'olha pro céu'); c.sfx('hit', t8, 0.5); c.sfx('hit', tD, 0.5); c.sfx('dramatic', tS, 0.5);
  SV(c, { tod: 'day', ...DROUGHT }); PR.dirt.visible = true; PR.dirt.position.set(-7.0, 0, 5.4); PR.dirt.scale.set(1.2, 0.3 + 0.3 * prog(t, 0, tS), 0.9);
  PR.eggHole.visible = true; PR.eggHole.position.set(-5, 0.03, 5.6); PR.eggHole.scale.setScalar(3);
  if (t < tC - 0.2) { const dig = Math.sin(t * 6) > 0; c.track('amaro', [{ t: 0, p: G(c, -5, 6.9), ry: PI, a: t < tS ? (dig ? 'crouch' : 'crank') : 'tired', e2: t < tS ? 'angry' : 'sad', hold: t < tS ? 'wrench' : null }]);
    c.frame('amaro', { yaw: 0.55, d: 3.6, h: 1.0, f: 44, to: { d: 3.1 } });
    if (t > t8) big(c, t > tD ? '⛏️ 10 M' : '⛏️ 8 M', t > tD ? tD : t8, { x: 1500, y: 220, size: 110, color: '#fff', glow: 'rgba(0,0,0,.5)' }); if (t > tS) c.ui(stamp('SÓ TERRA SECA', { top: 820, size: 86, s: pop(t, tS, 0.3) || 1 })); }
  else { people(c, 12, { cx: 0, cz: 4, r0: 2.5, dr: 3, a: 'lookup', e: 'worried', seed: 12, ry: 0, dry: 0 });
    c.cam([{ t: tC - 0.2, p: [0, 1.4, 14], l: [0, 6, -10], f: 48 }, { t: c.dur, p: [0, 1.2, 12], l: [0, 9, -10], f: 48 }]); heat(c, 0.6); }
};

// ================= CLÍMAX =================
SHOTS.b22 = (c) => {
  const t = c.t; const tM = at(c, 'manada'), tN = at(c, 'Vó Nana'), tL = at(c, 'leito seco'); c.sfx('dramatic', tM, 0.5); c.sfx('pop', tN, 0.5);
  const u = prog(t, 0, c.dur); SV(c, { tod: 'day', ...DROUGHT, ele: ELE(lerp(24, 13, u), lerp(-32, -40, u), -2.1, { walk: true }) });
  if (t < tN - 0.2) { c.track('zico', [{ t: 0, p: G(c, 3, -31), ry: PI - 0.6, a: 'point', e2: 'surprised' }]); c.track('thais', [{ t: 0, p: G(c, 1.6, -30.7), ry: PI - 0.7, a: 'idle', e2: 'surprised' }]);
    c.frame([2.3, 0, -30.9], { yaw: PI - 2.2, d: 4.6, h: 1.4, f: 44, to: { d: 4.0 } }); }
  else { const E = c.ENV.savanna.g.userData.eles[0].position; c.cam([{ t: tN - 0.2, p: [E.x - 8, 3.2, E.z + 10], l: [E.x, 2.4, E.z], f: 44 }, { t: c.dur, p: [E.x - 9, 3.0, E.z + 9], l: [E.x - 1, 2.2, E.z - 1], f: 44 }]);
    c.tag([E.x, E.y + 4.6, E.z], '🐘 VÓ NANA', 'gold', tN, 1e9); if (t > tL) c.chip(960, 880, '➡️ RUMO AO RIO SECO', 'white', tL, 1e9); }
};
SHOTS.b23 = (c) => {
  const t = c.t; const tC = at(c, 'cava'), tB = at(c, 'brota'); c.sfx('rustle', tC, 0.6); c.sfx('splash', tB, 0.5); c.sfx('tada', tB + 0.2, 0.5);
  const dg = clamp((t - tC) / (tB - tC)); const drink = clamp((t - tB - 0.6) / 0.8);
  SV(c, { tod: 'day', ...DROUGHT, dig: dg, ele: ELE(4.2, -41.6, PI, { dig: drink > 0 ? 0 : (t > tC ? 1 : 0), drink, n: 6 }) });
  if (t < tB - 0.3) c.cam([{ t: 0, p: [11, 1.8, -50], l: [4.2, 1.6, -43], f: 46 }, { t: tB, p: [10, 1.6, -49.5], l: [4.2, 1.0, -44], f: 46 }]);
  else { c.cam([{ t: tB - 0.3, p: [9, 1.0, -49.5], l: [4, -0.6, -45], f: 46 }, { t: c.dur, p: [8.5, 1.2, -50.5], l: [4, 0, -44.5], f: 46 }]); c.ui(stamp('💧 ÁGUA!', { top: 140, size: 120, s: pop(t, tB, 0.3) || 1 })); }
};
SHOTS.b24 = (c) => {
  const t = c.t; const tT = at(c, 'Tanzânia'), tV = at(c, 'mais velhas'), tP = at(c, 'perderam'); c.sfx('whoosh', tT, 0.5); c.sfx('ding', tP, 0.6);
  if (t < tT - 0.2) { SV(c, { tod: 'day', ...DROUGHT, dig: 1, ele: ELE(4.2, -41.6, PI, { drink: 1 }) }); c.track('thais', [{ t: 0, p: G(c, -6, -35), ry: PI - 0.5, a: 'talk', e2: 'happy' }]);
    c.frame('thais', { yaw: 0.5, d: 3.2, h: 1.45, f: 44, to: { d: 2.8 } }); }
  else { const u = prog(t, tT, c.dur); SV(c, { tod: 'dusk', boma: false, dry: 0.9, leaves: 0, ele: ELE(lerp(-30, -6, u), lerp(60, 50, u), PI / 2 - 0.3, { walk: true }) });
    c.cam([{ t: tT - 0.2, p: [-30, 6, 80], l: [-18, 2, 54], f: 44 }, { t: c.dur, p: [-24, 5, 76], l: [-6, 2, 50], f: 44 }]); sepia(c);
    c.ui(card('🇹🇿 TANZÂNIA, 1993', { y: 110, b: '#ffd21f', s: pop(t, tT, 0.3) || 1 }));
    if (t > tV) c.chip(960, 300, '👵 MATRIARCAS MAIS VELHAS', 'gold', tV, 1e9); if (t > tP) big(c, 'MENOS FILHOTES PERDIDOS', tP, { y: 880, size: 90, color: '#5ad88a', glow: 'rgba(90,216,138,.6)' }); }
};
SHOTS.b25 = (c) => {
  const t = c.t; const tR = at(c, 'Amaro ri'), tC = at(c, 'cacimba'), tD = at(c, 'Debaixo da areia'), tF = at(c, 'filtra'); c.sfx('pop', tC, 0.6); c.sfx('water', tD, 0.4);
  SV(c, { tod: 'day', ...DROUGHT, dig: 1, ele: ELE(4.2, -41.6, PI, { drink: 1 }) });
  if (t < tD - 0.2) { c.track('amaro', [{ t: 0, p: G(c, -7, -36), ry: PI - 0.4, a: 'cheer', e2: 'happy' }]); c.frame('amaro', { yaw: 0.4, d: 3.2, h: 1.45, f: 44, to: { d: 2.8 } }); if (t > tC) c.ui(card('🇧🇷 CACIMBA', { x: 1380, y: 200, b: '#5ad88a', size: 70, s: pop(t, tC, 0.3) || 1 })); }
  else { c.cam([{ t: tD - 0.2, p: [-4, 3.2, -34], l: [-14, -1, -46], f: 44 }, { t: c.dur, p: [-5, 3, -35], l: [-15, -1, -46], f: 44 }]);
    const k = (t * 0.5) % 1; c.ui(`<div class="abs" style="left:1100px;top:120px;width:700px;height:420px;border:6px solid #fff;border-radius:24px;overflow:hidden;background:#e8d8a8;box-shadow:0 14px 34px rgba(0,0,0,.45)">
      <div style="position:absolute;left:0;right:0;top:0;height:70px;background:#9ac8ff"></div><div style="position:absolute;left:20px;top:12px;font-weight:900;font-size:34px;color:#1a2a4a">☀️ RIO SECO</div>
      <div style="position:absolute;left:0;right:0;top:70px;height:140px;background:repeating-linear-gradient(90deg,#d8c08a 0 18px,#cdb47c 18px 36px)"></div><div style="position:absolute;left:24px;top:110px;font-weight:900;font-size:34px;color:#5a3a1a">AREIA</div>
      <div style="position:absolute;left:0;right:0;top:210px;height:120px;background:#5a9ad8;overflow:hidden"><div style="position:absolute;left:${-200 + k * 200}px;top:30px;font-size:52px;white-space:nowrap;color:#fff;font-weight:900">➡️ ➡️ ➡️ ➡️ ➡️ ➡️ ➡️</div></div>
      <div style="position:absolute;left:0;right:0;top:330px;bottom:0;background:#6a4a2a"></div><div style="position:absolute;left:24px;top:345px;font-weight:900;font-size:34px;color:#fff">💧 ÁGUA ESCONDIDA CORRENDO</div></div>`);
    if (t > tF) c.chip(1450, 600, '🧽 A AREIA FILTRA', 'blue', tF, 1e9); }
};
SHOTS.b26 = (c) => {
  const t = c.t; const tE = at(c, 'ir embora'), tC = at(c, 'cava as suas'), tF = at(c, 'fila de baldes'), tS = at(c, 'o céu escurece'), tP = at(c, 'primeira chuva'); c.sfx('rustle', tC, 0.5); c.sfx('water', tF, 0.4); c.sfx('boom', tS, 0.6); c.sfx('cheer', tP + 0.3, 0.6);
  if (t < tC - 0.2) { const u = prog(t, 0, tC); SV(c, { tod: 'day', ...DROUGHT, dig: 1, ele: ELE(lerp(4.2, 18, u), lerp(-42, -32, u), 1.0, { walk: true }) });
    people(c, 8, { cx: -12, cz: -31, r0: 1.5, dr: 2, a: 'idle', e: 'neutral', seed: 6, ry: PI + 0.4, dry: 0 });
    c.cam([{ t: 0, p: [-14, 3.4, -26], l: [6, 1.5, -40], f: 44 }, { t: tC, p: [-13, 3.2, -27], l: [12, 1.5, -36], f: 44 }]); c.chip(960, 140, '⏳ A MANADA BEBE PRIMEIRO', 'gold', 0.3, 1e9); }
  else if (t < tS - 0.2) { SV(c, { tod: 'day', ...DROUGHT, dig: 1, holes: 3 * clamp((t - tC) / 1.6) });
    line(c, 16, { x0: -6, z0: -42, x1: -1, z1: -20, ry: 0.1, a: (i) => i % 2 ? 'carry' : 'carryidle', e: 'happy', i0: 0 });
    c.track('amaro', [{ t: 0, p: G(c, -7.4, -44), ry: 0.4, a: 'crouch', e2: 'happy', hold: 'can' }]); c.track('zico', [{ t: 0, p: G(c, -4.8, -40), ry: -0.6, a: 'carry', e2: 'happy', hold: 'can' }]);
    c.cam([{ t: tC - 0.2, p: [-16, 4.5, -36], l: [-4, 0, -40], f: 44 }, { t: tS, p: [-15, 5, -33], l: [-3, 0, -34], f: 44 }]); if (t > tF) c.chip(960, 140, '🪣 FILA DE BALDES', 'blue', tF, 1e9); }
  else { const r = clamp((t - tP + 0.3) / 0.6); SV(c, { tod: 'storm', rain: r, dry: 1 - r * 0.6, leaves: 0, dig: 1, holes: 3 });
    people(c, 14, { cx: 0, cz: 4, r0: 2.4, dr: 3, a: t > tP ? 'cheer' : 'lookup', e: t > tP ? 'happy' : 'surprised', seed: 21, jump: t > tP });
    c.track('zico', [{ t: 0, p: G(c, 0.4, 7), ry: 0.2, a: t > tP ? 'dance' : 'lookup', e2: t > tP ? 'happy' : 'surprised' }]); c.track('amaro', [{ t: 0, p: G(c, -1.2, 7.4), ry: 0.4, a: t > tP ? 'cheer' : 'lookup', e2: t > tP ? 'cry' : 'surprised' }]);
    c.cam([{ t: tS - 0.2, p: [1.4, 1.6, 14], l: [0, 2.6, 4], f: 46 }, { t: c.dur, p: [1.2, 1.5, 12.5], l: [0, 2.4, 4], f: 46 }]); if (t > tP) big(c, '🌧️ CHUVA!', tP, { y: 200, size: 140, color: '#7ad0ff', glow: 'rgba(120,200,255,.8)' }); }
};

// ================= FINAL =================
SHOTS.b27 = (c) => {
  const t = c.t; const tB = at(c, 'barragens'), tQ = at(c, 'Quênia'), tR = at(c, 'regra nova'), tM = at(c, 'a manada bebe'); c.sfx('pop', tB, 0.5); c.sfx('ding', tM, 0.6);
  SV(c, { tod: 'day', green: 1, dry: 0, river: 0.55, leaves: 1, chim: true, ele: t > tR - 0.2 ? ELE(10, -40, PI, { drink: 1 }) : null }); PR.dam.visible = true; PR.dam.position.set(-30, -0.5, -45);
  if (t < tR - 0.2) { c.cam([{ t: 0, p: [-14, 9, -28], l: [-30, 0, -45], f: 44 }, { t: tR, p: [-16, 8, -30], l: [-30, 0, -45], f: 44 }]); c.tag([-30, 1.6, -45], '🧱 BARRAGEM DE AREIA', 'gold', tB, 1e9); if (t > tQ) c.chip(960, 880, '🇰🇪 COMO NO QUÊNIA', 'white', tQ, 1e9); }
  else { people(c, 8, { cx: -6, cz: -32, r0: 1.4, dr: 2, a: 'idle', e: 'happy', seed: 8, ry: PI + 0.5, dry: 0 });
    c.cam([{ t: tR - 0.2, p: [-12, 3.5, -27], l: [6, 1.5, -40], f: 44 }, { t: c.dur, p: [-11, 3.2, -28], l: [8, 1.5, -40], f: 44 }]); if (t > tM) c.ui(stamp('A MANADA BEBE PRIMEIRO', { top: 140, size: 86, s: pop(t, tM, 0.3) || 1 })); }
};
SHOTS.b28 = (c) => {
  const t = c.t; const tR = at(c, 'rádio'), tF = at(c, 'fica'), tZ = at(c, 'agora adulto'); c.sfx('radio', tR, 0.5); c.sfx('ding', tF, 0.5);
  if (t < tF - 0.2) { SV(c, { tod: 'day', green: 0.7, leaves: 1, chim: true, more: true }); PR.radio.visible = true; PR.radio.position.set(2.2, 0.95, 4);
    c.track('thais', [{ t: 0, p: G(c, 1.2, 4.9), ry: 2.2, a: 'think', e2: 'happy' }]); c.track('amaro', [{ t: 0, p: G(c, 3.3, 4.9), ry: -2.2, a: 'idle', e2: 'happy' }]);
    c.cam([{ t: 0, p: [2.3, 2.0, 9.0], l: [2.2, 1.2, 4], f: 46 }, { t: tF, p: [2.3, 1.9, 8.2], l: [2.2, 1.2, 4], f: 46 }]); if (t > tR) c.chip(960, 140, '📻 O GELO DO NORTE DERRETE', 'blue', tR, 1e9); }
  else { const u = prog(t, tF, c.dur); SV(c, { tod: 'dusk', green: 0.6, leaves: 1, more: true, boma: false, ele: ELE(lerp(-6, 4, u), 52, PI / 2, { walk: true }) });
    c.track('zicoA', [{ t: 0, p: G(c, -4, 40), ry: 0.4, a: 'idle', e2: 'happy', hold: 'book' }]); c.track('thais', [{ t: 0, p: G(c, -5.4, 39.6), ry: 0.5, a: 'idle', e2: 'happy' }]);
    c.cam([{ t: tF - 0.2, p: [-9, 2.2, 34], l: [0, 2, 50], f: 44 }, { t: c.dur, p: [-8.5, 2.0, 35], l: [2, 2, 50], f: 44 }]); if (t > tZ) c.tag([-4, 2.6, 40], 'ZICO, 25 ANOS', 'gold', tZ, 1e9); }
};
SHOTS.b29 = (c) => {
  const t = c.t; const tE = at(c, 'escutar'); c.sfx('whoosh', 0.2, 0.4);
  SV(c, { tod: 'dusk', green: 0.6, leaves: 1, more: true, fire: 1, chim: true, ele: ELE(-34, -40, PI / 2, { walk: false, drink: 0 }), gir: [[40, -30, 0.3]] });
  c.cam([{ t: 0, p: [30, 6, 30], l: [0, 6, -14], f: 44 }, { t: c.dur, p: [24, 5, 24], l: [-4, 6, -14], f: 44 }]);
  if (t > tE) c.ui(`<div class="abs" style="left:0;right:0;top:120px;text-align:center;font-weight:900;font-size:76px;color:#fff;text-shadow:0 6px 0 #000;opacity:${clamp((t - tE) / 0.4)}">ESCUTAR QUEM JÁ VIVIA LÁ</div>`);
  c.state.fade = prog(t, c.dur - 0.4, c.dur) * 0.6;
};
SHOTS.b30 = (c) => {
  const t = c.t; const tQ = at(c, 'Encararia'), tM = at(c, 'E deixa nos comentários'), tS = at(c, 'Se inscreve'), tB = at(c, 'Até lá'); c.sfx('whoosh', tM, 0.5); c.sfx('click', tS + 1.1, 0.8); c.sfx('ding', tS + 1.15, 0.6); c.sfx('tada', tB, 0.6);
  hideProps(); c.env('outro');
  const w = t > tB;
  [['thais', -3.0, 0.3], ['mirela', -1.0, 0.1], ['amaro', 1.0, -0.1], ['zico', 3.0, -0.3]].forEach(([n, x, ry]) => c.track(n, [{ t: 0, p: [x, 0, 5.1], ry, a: w ? 'wave' : 'idle', e2: 'happy' }]));
  c.cam([{ t: 0, p: [0, 1.9, 12.4], l: [0, 2.0, 5], f: 42 }, { t: c.dur, p: [0, 2.0, 11.4], l: [0, 2.0, 5], f: 42 }]);
  if (t > tQ && t < tM - 0.2) { const a = clamp((t - tQ) / 0.4); c.ui(`<div class="abs" style="left:0;top:130px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;opacity:${a};text-shadow:0 5px 0 #000">MORARIA NA SAVANA?</div>`);
    ['MORARIA 🐘', 'NEM PENSAR 🦁'].forEach((l, i) => { const s = pop(t, tQ + 0.5 + i * 0.3, 0.25); c.ui(`<div class="abs" style="left:${500 + i * 480}px;top:240px;width:440px;padding:20px 0;text-align:center;border-radius:24px;background:${['#5ad88a', '#ff6b4a'][i]};color:#111;font-weight:900;font-size:50px;white-space:nowrap;transform:scale(${s})">${l}</div>`); }); }
  if (t > tM - 0.2 && t < tS - 0.1) { c.ui(`<div class="abs" style="left:0;top:120px;width:1920px;text-align:center;font-weight:900;font-size:60px;color:#fff;text-shadow:0 5px 0 #000">PRÓXIMO EPISÓDIO</div>`); c.ui(bigNum('ONDE A HUMANIDADE RECOMEÇA? 💬', 960, 270, { size: 90, color: '#ffd21f', glow: 'rgba(255,210,31,.6)', s: pop(t, tM - 0.2, 0.3) || 1 })); }
  if (t > tS - 0.1) subBtn(c, tS);
};
