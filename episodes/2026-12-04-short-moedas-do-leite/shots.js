// SHORT: "O menino sempre pagava o leite com moedas faltando" — Roblox, 1080x1920.
// Cenário: `market` (supermercado; caixas em x=−18+2,5i, z=14, balcão 0,9×1,0×2,2). Usamos o caixa de x=−8 (CX).
// Desenhado aqui: placa "MERCADINHO DO GERALDO", moedas e caixinha de leite no balcão, potinho, prateleira de leite atrás.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  rafa: { shirt: 0xf2c230, pants: 0x2f5fa8, skin: 'tan', hair: 'curly', hairColor: 0x2a1a10, sleeves: 'short', faces: { happy: 'joyful-smile' } },
  ger: { shirt: 0xf2efe6, pants: 0x4a3b2c, skin: 'light', hair: 'short', hairColor: 0x6a6a6a, vest: 0x2a8f5a, sleeves: 'long', beard: 0x7a7a7a },
  moca: { shirt: 0xd62828, pants: 0x2b2b33, skin: 'brown', hair: 'pony', hairColor: 0x1a1008, female: true, sleeves: 'short', logo: '★' },
  velho: { shirt: 0xf2efe6, pants: 0x4a3b2c, skin: 'light', hair: 'short', hairColor: 0xeeeeee, vest: 0x2a8f5a, sleeves: 'long', beard: 0xf0f0f0, glasses: true },
  adulto: { shirt: 0x2b3442, pants: 0x2b3442, skin: 'tan', hair: 'curly', hairColor: 0x2a1a10, sleeves: 'long', tie: 0xf2c230, faces: { happy: 'joyful-smile' } },
};
const CX = -8, CZ = 14;                       // caixa
const GER = [CX - 0.72, 0, CZ - 0.2];        // atrás do balcão, olhando +x
const CLI = [CX + 0.7, 0, CZ - 0.2];        // cliente, olhando −x
const MOCA = [CX - 1.0, 0, CZ + 1.6];        // moça do caixa ao lado do Geraldo
const KID = 0.72;

let ADD = null;
function extras(c) {
  if (ADD) return ADD; const T = c.THREE; const g = new T.Group(); c.ENV.market.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  const canvas = (w, h, fn) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h); return new T.CanvasTexture(cv); };
  // placa na parede da frente (z=20), virada pra dentro
  const sg = canvas(1024, 256, (x, w, h) => { x.fillStyle = '#2a8f5a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffe9a8'; x.lineWidth = 12; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#ffe9a8'; x.font = '900 104px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('MERCADINHO', w / 2, 120); x.font = '900 70px Inter, sans-serif'; x.fillText('DO GERALDO', w / 2, 210); });
  const sign = new T.Mesh(new T.PlaneGeometry(4.4, 1.1), new T.MeshBasicMaterial({ map: sg })); sign.position.set(CX - 0.5, 3.3, 19.8); sign.rotation.y = PI; g.add(sign);
  // prateleira de leite na parede z=20 atrás do caixa
  box(5, 0.08, 0.5, 0x7a4a2b, CX - 0.5, 1.1, 19.6); box(5, 0.08, 0.5, 0x7a4a2b, CX - 0.5, 1.7, 19.6);
  for (let i = 0; i < 18; i++) for (const y of [1.27, 1.87]) { box(0.16, 0.26, 0.16, 0xffffff, CX - 2.8 + i * 0.27, y, 19.6); box(0.16, 0.06, 0.16, 0x2f6fd6, CX - 2.8 + i * 0.27, y + 0.15, 19.6); }
  // leite no balcão
  const milk = new T.Group(); g.add(milk); box(0.2, 0.32, 0.2, 0xffffff, 0, 0.16, 0).removeFromParent();
  const m1 = new T.Mesh(new T.BoxGeometry(0.2, 0.32, 0.2), new T.MeshLambertMaterial({ color: 0xffffff })); m1.position.y = 0.16; milk.add(m1);
  const m2 = new T.Mesh(new T.BoxGeometry(0.2, 0.08, 0.2), new T.MeshLambertMaterial({ color: 0x2f6fd6 })); m2.position.y = 0.34; milk.add(m2);
  milk.position.set(CX + 0.15, 1.05, CZ + 0.45);
  // moedas no balcão
  const coins = []; const R = (i) => (Math.sin(i * 12.9898) * 43758.5453) % 1;
  for (let i = 0; i < 14; i++) { const m = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 0.014, 14), new T.MeshLambertMaterial({ color: i % 3 ? 0xd4af37 : 0xc0c0c0, emissive: 0x2a2000 })); m.userData.home = [CX + 0.1 + Math.abs(R(i)) * 0.25 - 0.12, 1.06 + (i % 4) * 0.014, CZ - 0.45 + Math.abs(R(i + 7)) * 0.3]; m.position.set(...m.userData.home); g.add(m); coins.push(m); }
  // notas (pagamento de adulto)
  const notes = new T.Group(); g.add(notes); for (let i = 0; i < 5; i++) { const n = new T.Mesh(new T.BoxGeometry(0.28, 0.006, 0.13), new T.MeshLambertMaterial({ color: [0x3a86c8, 0xd98c3a, 0x3aa655][i % 3] })); n.position.set(0, i * 0.008, 0); n.rotation.y = i * 0.15; notes.add(n); } notes.position.set(CX + 0.05, 1.06, CZ - 0.3);
  // potinho de vidro (para as moedas), atrás do balcão
  const jar = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.26, 16), new T.MeshLambertMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.5 })); jar.position.set(CX - 0.25, 1.18, CZ + 0.75); g.add(jar);
  ADD = { g, milk, coins, notes, jar }; return ADD;
}
// coins: quantas moedas no balcão (0..14); spread 0..1 = moedas sendo contadas (puxadas pro lado do Geraldo)
function set(c, { coins = 0, spread = 0, milk = true, notes = false } = {}) {
  const A = extras(c); A.milk.visible = milk; A.notes.visible = notes;
  A.coins.forEach((m, i) => { m.visible = i < coins; const h = m.userData.home; const k = clamp(spread * 14 - i); m.position.set(lerp(h[0], CX - 0.3 + (i % 5) * 0.012, ease.io(k)), lerp(h[1], 1.06 + (i % 5) * 0.014, k), lerp(h[2], CZ - 0.55 + (i / 5 | 0) * 0.1, ease.io(k))); });
}
const mkt = (c) => { c.env('market', { power: 1 }); extras(c); };
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
const clink = (c, t0, n, dt = 0.18) => { for (let i = 0; i < n; i++) c.sfx('tick', t0 + i * dt, 0.3); };
const ger = (c, o = {}) => c.track('ger', [{ t: 0, p: GER, ry: PI / 2, a: 'idle', e2: 'happy', ...o }]);
const kid = (c, o = {}) => c.track('rafa', [{ t: 0, p: CLI, ry: -PI / 2, a: 'idle', e2: 'neutral', s: KID, ...o }]);

SHOTS.s01 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['rafa', 'ger']); const tL = c.at('litro de leite'); const tM = c.at('punhado');
  ger(c);
  if (t < tM - 0.2) {
    // Rafa vem do corredor com a caixinha de leite
    set(c, { coins: 0, milk: false });
    c.track('rafa', [{ t: 0, p: [CX + 2.6, 0, CZ - 3.6], ry: -0.6, a: 'walk', e2: 'happy', s: KID, hold: 'cup' }, { t: tM - 0.5, p: [CX + 0.95, 0, CZ - 0.6], ry: -0.9, a: 'walk', e2: 'happy', s: KID, hold: 'cup' }, { t: tM, p: CLI, ry: -PI / 2, a: 'idle', e2: 'happy', s: KID, hold: 'cup' }]);
    c.frame([CX + 1.6, 0, CZ - 2.0], { yaw: -0.5, d: 5.4, h: 1.2, up: 0.4, f: 48, drop: 0.2, to: { d: 4.8 } });
    big(c, 'RAFA, 9 ANOS', 'white', 0.2, c.dur, 300, 60);
    if (t > tL) big(c, '🥛 1 LITRO DE LEITE', 'blue', tL, c.dur, 420, 52);
  } else {
    set(c, { coins: Math.round(14 * prog(t, tM - 0.1, tM + 0.7)) }); clink(c, tM - 0.05, 5, 0.12);
    kid(c, { a: 'hold', e2: 'happy', hold: 'money' });
    c.frame([CX + 0.15, 1.05, CZ - 0.3], { yaw: PI, d: 1.5, h: 0.75, up: 0.45, f: 44, t0: tM - 0.2, to: { d: 1.3 } });
    st(c, '🪙 MOEDAS', tM, 300, 110);
  }
};

SHOTS.s02 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['rafa', 'ger']); const tF = c.at('faltava'); const tD = c.at('Dez');
  set(c, { coins: 14 }); ger(c, { a: 'lookdown', e2: 'neutral' }); kid(c, { e2: 'worried' });
  if (t < tD - 0.1) {
    c.frame('rafa', { yaw: -1.0, d: 2.4, h: 1.55, up: 0.0, f: 46, to: { d: 2.1 }, t1: tD });
    if (t > tF) st(c, 'FALTAVA…', tF, 300, 110);
  } else {
    c.frame([CX + 0.1, 1.05, CZ - 0.3], { yaw: PI - 0.15, d: 1.5, h: 0.75, up: 0.1, f: 44, t0: tD - 0.1, to: { d: 1.3 } });
    big(c, '− R$ 0,10', 'red', tD, c.dur, 300, 70); if (t > tD + 0.8) big(c, '− R$ 0,20', 'red', tD + 0.8, c.dur, 420, 70);
  }
};

SHOTS.s03 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['rafa', 'ger']); const tC = c.at('contava'); const tT = c.at('tá certinho');
  set(c, { coins: 14, spread: prog(t, tC, tT - 0.1) }); if (t > tC) clink(c, tC, 7, 0.25);
  kid(c, { e2: t < tT ? 'worried' : 'happy' });
  ger(c, { a: t < tT ? 'lookdown' : 'talk', e2: t < tT ? 'neutral' : 'happy' });
  if (t < tT - 0.15) {
    c.frame('ger', { yaw: -0.45, d: 3.1, h: 1.6, up: 0.1, f: 46, to: { d: 2.8 }, t1: tT });
    big(c, 'SEU GERALDO', 'white', 0.1, c.dur, 300, 60);
  } else {
    c.frame([CX, 0.2, CZ - 0.2], { yaw: PI, d: 4.3, h: 1.5, up: 0.3, f: 46, t0: tT - 0.15, to: { d: 3.9 } });
    c.bubble(c.CH.ger, 'Tá certinho! 😊', tT - 0.1, c.dur, [0, 2.1, 0]); c.sfx('ding', tT, 0.4);
  }
};

SHOTS.s04 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['ger', 'moca']); const tO = c.at('o senhor');
  set(c, { coins: 14, spread: 1, milk: false });
  ger(c, { e2: 'smirk', ry: PI / 2 + 0.7 });
  c.track('moca', [{ t: 0, p: MOCA, ry: PI + 0.6, a: t < tO ? 'idle' : 'shout', e2: 'angry' }]);
  c.frame('moca', { yaw: 0.25, d: 2.9, h: 1.75, up: 0.2, f: 46, to: { d: 2.6 } });
  if (t > tO - 0.1) c.bubble(c.CH.moca, 'O senhor tá perdendo<br>dinheiro! 😤', tO - 0.1, c.dur, [0, 2.15, 0]);
};

SHOTS.s05 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['ger', 'moca']); const tU = c.at('um dia');
  set(c, { coins: 14, spread: 1, milk: false });
  ger(c, { ry: PI / 2 + 0.7, a: t < tU ? 'idle' : 'talk', e2: t < tU ? 'smirk' : 'happy' });
  c.track('moca', [{ t: 0, p: MOCA, ry: PI + 0.6, a: 'idle', e2: 'surprised' }]);
  c.frame('ger', { yaw: 0.2, d: 2.6, h: 1.8, up: 0.15, f: 46, to: { d: 2.3 } });
  big(c, '😉', 'white', 0.1, tU - 0.1, 300, 80);
  if (t > tU - 0.1) c.bubble(c.CH.ger, 'Um dia ele cresce. 😌', tU - 0.1, c.dur, [0, 2.1, 0]);
};

SHOTS.s06 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['adulto', 'velho']); const tM = c.at('um moço'); const tC = c.at('caderninho');
  set(c, { coins: 0, milk: false }); c.track('velho', [{ t: 0, p: GER, ry: PI / 2, a: 'idle', e2: 'neutral' }]);
  if (t < tC - 0.2) {
    c.track('adulto', [{ t: 0, p: [CX + 2.2, 0, CZ - 7.0], ry: -0.3, a: 'walk', e2: 'neutral', hold: 'book' }, { t: c.dur, p: [CX + 1.4, 0, CZ - 3.0], ry: -0.3, a: 'walk', e2: 'neutral', hold: 'book' }]);
    c.frame([CX + 1.5, 0, CZ - 4.5], { yaw: 0.15, d: 7.0, h: 1.4, up: 0.5, f: 48, drop: 0.2, to: { d: 5.2 } });
    st(c, '20 ANOS DEPOIS', 0.05, 300, 96);
  } else {
    c.track('adulto', [{ t: 0, p: [CX + 1.8, 0, CZ - 1.4], ry: -PI / 2 - 0.4, a: 'walk', e2: 'neutral', hold: 'book' }, { t: c.dur, p: [CX + 1.0, 0, CZ - 0.4], ry: -PI / 2, a: 'idle', e2: 'smirk', hold: 'book' }]);
    c.frame('adulto', { yaw: -0.7, d: 2.8, h: 1.7, up: 0.15, f: 46, t0: tC - 0.2, to: { d: 2.5 } });
    big(c, '📓 CADERNINHO VELHO', 'gold', tC, c.dur, 300, 54);
  }
};

// página do caderno (HTML)
const page = (c, t0, n) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3));
  const rows = [['03/03', '0,10'], ['04/03', '0,20'], ['05/03', '0,10'], ['08/03', '0,15'], ['09/03', '0,10'], ['10/03', '0,20'], ['11/03', '0,05']].slice(0, n);
  c.ui(`<div style="position:absolute;left:540px;top:330px;transform:translate(-50%,-50%) rotate(-3deg) scale(${0.85 + 0.15 * k});opacity:${k};width:560px;padding:26px 34px;background:#fdf6d8;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.45);background-image:repeating-linear-gradient(#fdf6d8 0 46px,#9cc3e6 46px 48px);font:700 40px 'Comic Sans MS','Segoe Print',cursive;color:#1d3c8a;line-height:48px">`
    + `<div style="color:#c0392b;font-weight:900">FALTOU (Rafa, 9 anos)</div>` + rows.map(r => `<div style="display:flex;justify-content:space-between"><span>${r[0]}</span><span>R$ ${r[1]}</span></div>`).join('') + `</div>`); };

SHOTS.s07 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['adulto', 'velho']); const tE = c.at('Era o Rafa'); const tN = c.at('No caderno'); const tC = c.at('cada centavo');
  set(c, { coins: 0, milk: false });
  c.track('velho', [{ t: 0, p: GER, ry: PI / 2, a: 'idle', e2: t < tN ? 'surprised' : 'surprised' }]);
  c.track('adulto', [{ t: 0, p: CLI, ry: -PI / 2, a: t < tN ? 'idle' : 'hold', e2: 'happy', hold: 'book' }]);
  if (t < tN - 0.15) {
    c.frame('adulto', { yaw: -0.75, d: 2.7, h: 1.75, up: 0.1, f: 46, to: { d: 2.4 } });
    big(c, 'ERA O RAFA', 'white', tE, c.dur, 300, 64);
  } else {
    c.frame([CX, 0.2, CZ - 0.2], { yaw: PI + 0.2, d: 4.4, h: 1.5, up: 0.3, f: 46, t0: tN - 0.15, to: { d: 4.1 } });
    page(c, tN, Math.min(7, 1 + Math.floor((t - tN) / 0.35))); if (t > tN) c.sfx('rustle', tN, 0.4);
  }
};

SHOTS.s08 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['adulto', 'velho']); const tE = c.at('Eu sempre soube'); const tV = c.at('Vim pagar');
  set(c, { coins: 0, milk: false, notes: t > tV + 0.2 });
  c.track('velho', [{ t: 0, p: GER, ry: PI / 2, a: 'idle', e2: t < tE ? 'surprised' : 'sad' }]);
  c.track('adulto', [{ t: 0, p: CLI, ry: -PI / 2, a: t < tV ? 'talk' : 'hold', e2: 'happy', hold: t < tV + 0.2 ? 'money' : null }]);
  if (t < tE - 0.15) {
    c.frame('adulto', { yaw: 0.3, d: 2.4, h: 1.75, up: 0.15, f: 46, to: { d: 2.1 }, t1: tE });
    c.bubble(c.CH.adulto, 'R$ 312,00,<br>Seu Geraldo. 📓', 0.1, c.dur, [0, 2.15, 0]);
  } else {
    c.frame([CX, 0.2, CZ - 0.2], { yaw: PI - 0.35, d: 4.3, h: 1.5, up: 0.3, f: 46, t0: tE - 0.15, to: { d: 4.0 } });
    c.bubble(c.CH.adulto, t < tV ? 'Eu sempre soube. 🙂' : 'Vim pagar. 💵', tE - 0.1, c.dur, [0, 2.15, 0]);
    if (t > tV) c.sfx('ding', tV + 0.1, 0.4);
  }
};

SHOTS.s09 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['adulto', 'velho']); const tC = c.at('contou'); const tF = c.at('Faltavam'); const tD = c.at('dez centavos');
  set(c, { coins: 0, milk: false, notes: true });
  c.track('velho', [{ t: 0, p: GER, ry: PI / 2, a: 'lookdown', e2: t < tF ? 'neutral' : 'surprised', hold: 'money' }]);
  c.track('adulto', [{ t: 0, p: CLI, ry: -PI / 2, a: 'idle', e2: 'smirk' }]);
  if (t < tF - 0.15) {
    c.frame('velho', { yaw: 0.3, d: 2.4, h: 1.6, up: 0.25, f: 46, to: { d: 2.1 }, t1: tF });
    if (t > tC) { const n = Math.floor((t - tC) / 0.4) * 20 + 20; big(c, `R$ ${Math.min(n, 300)}…`, 'white', tC, c.dur, 300, 60); for (let i = 0; i < 6; i++) c.sfx('rustle', tC + i * 0.4, 0.2); }
  } else {
    c.frame([CX - 0.3, 0.2, CZ - 0.2], { yaw: PI - 0.5, d: 3.4, h: 1.5, up: 0.3, f: 46, t0: tF - 0.15, to: { d: 3.1 } });
    if (t > tD - 0.1) { st(c, '− R$ 0,10', tD - 0.1, 300, 120); c.sfx('ding', tD, 0.4); }
  }
};

SHOTS.s10 = (c) => {
  const t = c.t; mkt(c); hideAll(c, ['adulto', 'velho']); const tR = c.at('riram'); const tT = c.at('tá certinho');
  set(c, { coins: 0, milk: false, notes: true });
  c.track('velho', [{ t: 0, p: GER, ry: PI / 2, a: t < tR ? 'idle' : 'clap', e2: t < tR ? 'smirk' : 'happy' }]);
  c.track('adulto', [{ t: 0, p: CLI, ry: -PI / 2, a: t < tR ? 'idle' : 'clap', e2: t < tR ? 'smirk' : 'happy' }]);
  c.frame([CX, 0.2, CZ - 0.2], { yaw: PI, d: 4.4, h: 1.5, up: 0.3, f: 46, to: { d: 4.0 } });
  if (t > tR) c.sfx('laugh', tR, 0.35);
  if (t > tT - 0.1) big(c, 'TÁ CERTINHO 💚', 'green', tT - 0.1, c.dur, 300, 72);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
