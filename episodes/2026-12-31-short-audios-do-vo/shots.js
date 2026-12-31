// SHORT: "O vô mandava um áudio de 10 minutos todo dia… e ninguém ouvia" — Roblox, 1080x1920.
// Sala do vô Ary = `house` (sofá em z≈2,2 virado pra TV em z=−5,5).
// Quarto da Bia = grupo montado aqui dentro do env house, em x=40 (poltrona em (39.6,·,−1.55) virada pra +z; sem parede em +z).
// Flashback (s04) = `street` em sépia, o Ary jovem anda com a mala na calçada (x≈11).
// O grupo da família é uma tela de conversa em HTML (chat()) no alto da tela, acima do rosto. O livro aberto é HTML (book()).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  ary: { shirt: 0x7fa7c9, pants: 0x4a4a52, skin: 'tan', hair: 'short', hairColor: 0xe8e8e8, glasses: true, beard: 0xe8e8e8, sleeves: 'long', vest: 0x8a6a3a },
  aryj: { shirt: 0xe8e0c8, pants: 0x5a4a3a, skin: 'tan', hair: 'short', hairColor: 0x1e120a, sleeves: 'long', hat: 'fedora', hatColor: 0x5a4a3a },
  bia: { female: true, shirt: 0x8e6cf0, pants: 0x2b2d42, skin: 'tan', hair: 'pony', hairColor: 0x2a160a, sleeves: 'long', scale: 0.9 },
  mae: { female: true, shirt: 0xe76f51, pants: 0x264653, skin: 'tan', hair: 'long', hairColor: 0x3a2412, sleeves: 'short', faces: { happy: 'joyful-smile' } },
};
const BS = 0.9;
const SOFA = [0.45, 0.56, 2.15], SOFA2 = [-0.55, 0.56, 2.15];
const GX = 40, CHAIR = [GX - 0.4, 0.36, -1.55];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k});white-space:nowrap">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:80px;top:90px;font-size:54px;font-weight:900;color:#5a3a1a;background:#f3ead8;padding:6px 22px;border-radius:10px">${label}</div>` : ''));

// ---------- grupo da família (conversa) ----------
// rows: [{who, me, txt, audio:'10:02', play:0..1, t}] — só aparecem depois de t.
const wave = (play, me) => { let h = ''; for (let i = 0; i < 26; i++) { const hh = 10 + ((i * 37) % 23) * 1.4; h += `<div style="width:6px;height:${hh}px;border-radius:3px;background:${i / 26 < play ? '#3fb6ff' : (me ? '#cfe' : '#9aa3ad')}"></div>`; } return h; };
const chat = (c, rows, o = {}) => {
  const t = c.t; const t0 = o.t0 ?? 0; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25));
  const vis = rows.filter(r => t >= r.t); const shown = vis.slice(-(o.max ?? 3));
  let h = `<div class="abs" style="left:130px;right:130px;top:${o.top ?? 60}px;height:${o.h ?? 440}px;border-radius:44px;background:#0f1218;border:8px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;opacity:${k};transform:scale(${0.88 + 0.12 * k})">
   <div style="display:flex;align-items:center;gap:16px;padding:16px 26px;background:#1b2230;color:#fff;font-weight:900;font-size:34px"><div style="width:54px;height:54px;border-radius:50%;background:#f2c94c;display:flex;align-items:center;justify-content:center;font-size:32px">👨‍👩‍👧‍👦</div>Família 💛<span style="margin-left:auto;font-size:24px;color:#8fb4ff">${o.status ?? '14 participantes'}</span></div>
   <div style="padding:14px 22px;display:flex;flex-direction:column;gap:12px">`;
  for (const r of shown) { const a = ease.oo(prog(t, r.t, r.t + 0.2));
    const body = r.audio ? `<div style="display:flex;align-items:center;gap:10px"><div style="font-size:40px">${(r.play ?? 0) > 0 ? '⏸️' : '▶️'}</div><div style="display:flex;align-items:center;gap:4px">${wave(r.play ?? 0, r.me)}</div><div style="font-size:26px;margin-left:8px">${r.audio}</div></div>` : r.txt;
    h += `<div style="align-self:${r.me ? 'flex-end' : 'flex-start'};max-width:86%;padding:10px 20px;border-radius:22px;font-weight:800;font-size:${r.fs ?? 34}px;line-height:1.2;background:${r.me ? '#2f9e5b' : '#f4f4f4'};color:${r.me ? '#fff' : '#111'};opacity:${a};transform:translateY(${(1 - a) * 20}px)">${r.who ? `<div style="font-size:22px;color:${r.me ? '#d7ffe6' : r.col || '#d0457a'};margin-bottom:2px">${r.who}</div>` : ''}${body}</div>`; }
  c.ui(h + '</div></div>');
};
const AUD = (t, play = 0) => ({ who: 'Vô Ary', me: false, audio: '10:02', col: '#2f6fb5', t, play });
const voice = (c, txt, t0, top = 90) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); let w = ''; for (let i = 0; i < 18; i++) { const hh = 14 + Math.abs(Math.sin(t * 9 + i * 1.7)) * 46; w += `<div style="width:9px;height:${hh}px;border-radius:5px;background:#3fb6ff"></div>`; }
  c.ui(`<div class="abs" style="left:110px;right:110px;top:${top}px;padding:22px 30px;border-radius:30px;background:rgba(15,18,24,.92);border:6px solid #2b303a;opacity:${k};color:#fff;font-weight:900;font-size:40px;line-height:1.25;text-align:center">
   <div style="display:flex;justify-content:center;align-items:center;gap:6px;height:70px;margin-bottom:10px">🎤&nbsp;${w}</div>“${txt}”</div>`); };

// ---------- livro (HTML) ----------
const hand = `font-family:'Comic Sans MS','Segoe Print',cursive;font-weight:700`;
const book = (c, t0, o = {}) => { o = { top: 1250, ...o }; return book0(c, t0, o); };
const book0 = (c, t0, o = {}) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3));
  const lines = (n) => Array.from({ length: n }, (_, i) => `<div style="height:8px;margin:16px 0;background:rgba(40,40,40,.18);width:${80 + (i * 37) % 20}%"></div>`).join('');
  const right = o.last ? `<div style="${hand};font-size:44px;color:#2a1a0a;line-height:1.25;margin-top:30px">Capítulo 701</div><div style="${hand};font-size:34px;color:#2a1a0a;line-height:1.3;margin-top:18px">O dia em que alguém ouviu.</div><div style="font-size:46px;margin-top:20px">💛</div>` : lines(9);
  c.ui(`<div class="abs" style="left:80px;right:80px;top:${o.top || 70}px;height:420px;opacity:${k};transform:scale(${0.85 + 0.15 * k}) rotate(1.5deg)">
    <div class="abs" style="left:-14px;right:-14px;top:-12px;bottom:-14px;background:#8e6cf0;border-radius:14px;box-shadow:0 20px 40px rgba(0,0,0,.5)"></div>
    <div class="abs" style="left:0;width:50%;top:0;bottom:0;background:#fbf7ec;border-radius:8px 0 0 8px;padding:30px 34px;box-sizing:border-box;box-shadow:inset -18px 0 26px rgba(0,0,0,.18)">${lines(9)}</div>
    <div class="abs" style="right:0;width:50%;top:0;bottom:0;background:#fbf7ec;border-radius:0 8px 8px 0;padding:30px 34px;box-sizing:border-box;box-shadow:inset 18px 0 26px rgba(0,0,0,.18)">${right}<div style="position:absolute;right:26px;bottom:14px;font-size:30px;color:#7a6a50">${o.last ? 412 : 87}</div></div>
  </div>`); };
const cover = (c, t0, top = 70) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3));
  c.ui(`<div class="abs" style="left:290px;width:500px;top:${top}px;height:470px;border-radius:12px 22px 22px 12px;background:linear-gradient(90deg,#6a4ad0 0 7%,#8e6cf0 7%);box-shadow:0 24px 50px rgba(0,0,0,.55);opacity:${k};transform:scale(${0.8 + 0.2 * k}) rotate(-3deg);color:#fff;text-align:center;font-weight:900">
   <div style="margin-top:70px;font-size:40px;color:#ffd23f">VÔ ARY</div><div style="font-size:58px;line-height:1.1;margin-top:14px">CAPÍTULO<br>POR<br>CAPÍTULO</div><div style="font-size:60px;margin-top:22px">🎤📖</div></div>`); };

// ---------- quarto da Bia ----------
let ROOM = null;
function room(c) {
  if (ROOM) return ROOM; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  box(7, 0.04, 7, 0x8a6a4a, GX, 0.0, 0);
  box(7, 3.4, 0.2, 0xd6cdf0, GX, 1.7, -3.3); box(0.2, 3.4, 7, 0xd6cdf0, GX - 3.5, 1.7, 0); box(0.2, 3.4, 7, 0xd6cdf0, GX + 3.5, 1.7, 0); box(7, 0.2, 7, 0xf5f2ea, GX, 3.4, 0);
  box(1.6, 1.2, 0.06, 0x16234a, GX + 1.8, 2.0, -3.18, true); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 2.6, -3.15); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 1.4, -3.15); box(0.1, 1.2, 0.12, 0xffffff, GX + 1.8, 2.0, -3.15);
  const P = CHAIR; box(1.1, 0.45, 0.95, 0x5a7ab0, P[0], 0.27, P[2]); box(1.1, 1.0, 0.25, 0x4a6aa0, P[0], 0.75, P[2] - 0.5); box(0.2, 0.65, 0.95, 0x4a6aa0, P[0] - 0.62, 0.4, P[2]); box(0.2, 0.65, 0.95, 0x4a6aa0, P[0] + 0.62, 0.4, P[2]);
  box(0.55, 0.6, 0.5, 0xffffff, GX - 1.75, 0.3, -2.4); const lamp = new T.Mesh(new T.CylinderGeometry(0.16, 0.24, 0.3, 16), new T.MeshBasicMaterial({ color: 0xfff2c0 })); lamp.position.set(GX - 1.85, 0.95, -2.55); g.add(lamp); box(0.04, 0.3, 0.04, 0x333333, GX - 1.85, 0.72, -2.55);
  // pôsteres e estante
  box(0.9, 1.2, 0.03, 0xff7ae0, GX - 1.6, 2.1, -3.18, true); box(0.7, 0.9, 0.03, 0x4dd2ff, GX + 0.2, 2.2, -3.18, true);
  box(1.4, 2.0, 0.4, 0xffffff, GX + 2.6, 1.0, -2.95); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) box(0.12, 0.36, 0.28, [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60][(i + j) % 4], GX + 2.1 + j * 0.24, 0.45 + i * 0.6, -2.9);
  // pilha de cadernos (s07): 0..1 = altura
  const pile = new T.Group(); g.add(pile); pile.position.set(GX + 0.9, 0, -1.2); const cols = [0x8e6cf0, 0xf2c94c, 0xe76f51, 0x2a9d8f, 0x4dd2ff];
  const nbs = []; for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.BoxGeometry(0.5, 0.05, 0.36), new T.MeshLambertMaterial({ color: cols[i % 5] })); m.position.set(((i * 37) % 7 - 3) * 0.012, 0.03 + i * 0.055, 0); m.rotation.y = ((i * 53) % 9 - 4) * 0.05; pile.add(m); nbs.push(m); }
  const L = new T.PointLight(0xffd9a0, 1.4, 8, 1.5); L.position.set(GX - 1.0, 2.2, 1.5); c.ENV.house.g.add(L);
  ROOM = { g, nbs, pile }; return ROOM;
}
// sala: bolo de 80 anos na mesa de centro (s08)
let CAKE = null;
function cake(c) {
  if (CAKE) return CAKE; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const pl = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.02, 24), new T.MeshLambertMaterial({ color: 0xffffff })); pl.position.set(0, 0.49, 0); g.add(pl);
  const ck = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.2, 24), new T.MeshLambertMaterial({ color: 0xf6e7c8 })); ck.position.set(0, 0.6, 0); g.add(ck);
  const top = new T.Mesh(new T.CylinderGeometry(0.245, 0.245, 0.04, 24), new T.MeshLambertMaterial({ color: 0xe76f9a })); top.position.set(0, 0.71, 0); g.add(top);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#ffd23f'; x.font = '900 96px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('80', 64, 100);
  const n = new T.Mesh(new T.PlaneGeometry(0.22, 0.22), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true })); n.position.set(0, 0.86, 0); g.add(n); g.userData.num = n;
  g.position.set(0, 0, 0.6); CAKE = g; return g;
}
const house = (c, o = {}) => { c.env('house', { night: !!o.night, tv: false }); room(c).nbs.forEach((m, i) => m.visible = i < Math.round((o.pile ?? 0) * 12)); const k = cake(c); k.visible = !!o.cake; k.userData.num.rotation.y = PI; };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; const tA = c.at('um áudio'), tG = c.at('no grupo'); house(c); hideAll(c, ['ary']);
  c.track('ary', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone' }, { t: tA, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone' }]);
  if (t < tA - 0.15) { c.cam([{ t: 0, p: [3.4, 2.5, -1.6], l: [0.3, 1.1, 2.0], f: 44 }, { t: tA, p: [3.0, 2.3, -1.0], l: [0.3, 1.1, 2.0], f: 44 }]); big(c, '🌅 6:00 DA MANHÃ', 'gold', 0.15, c.dur, 300, 62); }
  else { c.frame('ary', { yaw: 0.3, d: 3.6, h: 1.85, up: 0.05, drop: 0.55, f: 46, t0: tA - 0.15, to: { d: 3.3 } }); chat(c, [{ who: 'Vô Ary', txt: 'Bom dia, família! 🌞', col: '#2f6fb5', t: tA - 0.1 }, AUD(tG)], { t0: tA - 0.15 }); c.sfx('pop', tA, 0.4); if (t > tG) c.sfx('pop', tG, 0.4); }
};

SHOTS.s02 = (c) => {
  const t = c.t; const tF = c.at('com figurinha'); house(c); hideAll(c, ['ary']);
  c.track('ary', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone' }, { t: tF + 0.6, p: SOFA, ry: PI, a: 'sit', e2: 'sad', hold: 'phone' }]);
  c.frame('ary', { yaw: -0.35, d: 3.5, h: 1.85, up: 0.05, drop: 0.55, f: 46, to: { d: 3.2 } });
  chat(c, [AUD(-1), { who: 'Tia Rô', txt: '🌻 BOM DIAAA!', fs: 40, col: '#d0457a', t: tF }, { who: 'Fábio', txt: '☕ Bom dia ✨', fs: 40, col: '#2a9d8f', t: tF + 0.45 }], { t0: 0, max: 3 });
  big(c, '🎧 NINGUÉM OUVIA', 'red', 0.1, tF - 0.1, 640, 54);
  if (t > tF) c.sfx('pop', tF, 0.3); if (t > tF + 0.45) c.sfx('pop', tF + 0.45, 0.3);
};

SHOTS.s03 = (c) => {
  const t = c.t; const tB = c.at('a neta Bia'), tP = c.at('apertou o play'); house(c, { night: true }); hideAll(c, ['bia']);
  c.track('bia', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'tired', hold: 'phone', s: BS }, { t: tP, p: CHAIR, ry: 0, a: 'sit', e2: 'neutral', hold: 'phone', s: BS }]);
  if (t < tB - 0.1) { c.cam([{ t: 0, p: [GX + 1.8, 2.7, 2.8], l: [GX - 0.6, 1.0, -1.6], f: 46 }, { t: tB, p: [GX + 1.5, 2.5, 2.3], l: [GX - 0.6, 1.0, -1.6], f: 46 }]); big(c, '🌙 01:12', 'white', 0.15, c.dur, 300, 62); }
  else { c.frame('bia', { yaw: 0.25, d: 3.1, h: 1.7, up: 0.05, drop: 0.55, f: 46, t0: tB - 0.1, to: { d: 2.8 } }); chat(c, [AUD(-1, t > tP ? prog(t, tP, tP + 20) : 0)], { t0: tB - 0.1, max: 1, h: 250 }); if (t > tP) { st(c, '▶️ PLAY', tP, 1450, 90, '#4ade80'); c.sfx('click', tP, 0.5); } }
};

SHOTS.s04 = (c) => {
  const t = c.t; const tS = c.at('São Paulo'), tM = c.at('uma mala'); c.env('street', { tod: 'day', cars: false }); hideAll(c, ['aryj']);
  c.track('aryj', [{ t: 0, p: [11.2, 0, -4], ry: 0, a: 'walk', e2: 'neutral', hold: 'suitcase' }, { t: c.dur, p: [11.2, 0, 4.5], ry: 0, a: 'walk', e2: 'happy', hold: 'suitcase' }]);
  if (t < tM - 0.1) c.frame('aryj', { yaw: 0.45, d: 4.0, h: 1.8, up: 0.1, f: 46, to: { d: 3.6 } });
  else c.frame('aryj', { yaw: -0.4, d: 3.0, h: 1.8, up: 0.1, f: 46, t0: tM - 0.1, to: { d: 2.7 } });
  sepia(c, '1966');
  voice(c, 'Capítulo um…', 0.05, 150);
  if (t > tS) big(c, '🏙️ SÃO PAULO', 'white', tS, c.dur, 1480, 54);
};

SHOTS.s05 = (c) => {
  const t = c.t; const tC = c.at('Ele contava'), tD = c.at('por dia'); house(c, { night: true }); hideAll(c, ['bia']);
  c.track('bia', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'surprised', hold: 'phone', s: BS }, { t: tC + 0.3, p: CHAIR, ry: 0, a: 'sit', e2: 'happy', hold: 'phone', s: BS }]);
  if (t < tC - 0.1) c.frame('bia', { yaw: -0.35, d: 3.0, h: 1.7, up: 0.05, drop: 0.55, f: 46, to: { d: 2.7 } });
  else c.frame('bia', { yaw: 0.4, d: 3.3, h: 1.7, up: 0.05, drop: 0.55, f: 46, t0: tC - 0.1, to: { d: 3.0 } });
  const caps = ['📖 CAP. 1', '📖 CAP. 2', '📖 CAP. 3']; caps.forEach((s, i) => { const tt = tC + i * 0.45; if (t > tt) big(c, s, ['gold', 'blue', 'green'][i], tt, c.dur, 130 + i * 120, 54); });
  if (t > tD) c.sfx('ding', tD, 0.3);
};

SHOTS.s06 = (c) => {
  const t = c.t; const tS = c.at('Setecentos'); house(c, { night: true }); hideAll(c, ['bia']);
  c.track('bia', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'surprised', hold: 'phone', s: BS }, { t: tS + 0.4, p: CHAIR, ry: 0, a: 'sit', e2: 'cry', hold: 'phone', s: BS }]);
  c.frame('bia', { yaw: 0.05, d: 3.0, h: 1.7, up: 0.05, drop: 0.55, f: 46, to: { d: 2.7 } });
  const rows = []; for (let i = 0; i < 6; i++) rows.push(AUD(i * 0.12));
  if (t < tS - 0.1) { chat(c, rows, { t0: 0, max: 3, status: '📅 2 anos', h: 420, top: 1260 }); }
  else st(c, '🎤 700 ÁUDIOS', tS - 0.1, 1450, 100, '#ff6a5e');
  if (t > tS) c.sfx('dramatic', tS, 0.4);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tE = c.at('E escreveu'); const pile = t < tE ? 0.1 : clamp(0.1 + (t - tE) / 2.2, 0, 1); house(c, { night: true, pile }); hideAll(c, ['bia']);
  c.track('bia', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'happy', hold: 'phone', s: BS }, { t: tE - 0.2, p: CHAIR, ry: 0, a: 'sit', e2: 'happy', hold: 'book', s: BS }]);
  if (t < tE - 0.15) { c.frame('bia', { yaw: -0.3, d: 3.1, h: 1.7, up: 0.05, drop: 0.55, f: 46, to: { d: 2.8 } }); big(c, '🎧 OUVIU TODOS', 'blue', 0.15, c.dur, 300, 58); }
  else { c.cam([{ t: tE - 0.15, p: [GX + 2.4, 2.1, 2.6], l: [GX + 0.2, 0.8, -1.3], f: 50 }, { t: c.dur, p: [GX + 2.2, 2.0, 2.2], l: [GX + 0.2, 0.8, -1.3], f: 50 }]); big(c, `📓 ${Math.max(1, Math.round(pile * 12))} CADERNOS`, 'gold', tE, c.dur, 300, 58); c.sfx('page', tE, 0.4); }
};

SHOTS.s08 = (c) => {
  const t = c.t; const tO = c.at('oitenta'), tL = c.at('um livro'); house(c, { cake: true }); hideAll(c, ['ary', 'bia']);
  const BIA = [1.25, 0, 1.45], MAE = [1.9, 0, 1.0];
  c.track('ary', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'happy' }, { t: tL, p: SOFA, ry: PI, a: 'sit', e2: 'surprised' }]);
  c.track('bia', [{ t: 0, p: [2.6, 0, 0.0], ry: -0.6, a: 'walk', e2: 'happy', hold: 'book', s: BS }, { t: Math.min(tL - 0.2, 1.4), p: BIA, ry: -2.0, a: 'hold', e2: 'happy', hold: 'book', s: BS }]);
  if (t < tL - 0.15) { c.cam([{ t: 0, p: [0.5, 2.1, -2.7], l: [0.85, 1.1, 1.6], f: 46 }, { t: tL, p: [0.5, 2.0, -2.3], l: [0.85, 1.1, 1.6], f: 46 }]); if (t > tO - 0.1) big(c, '🎂 80 ANOS', 'gold', tO - 0.1, c.dur, 1480, 64); }
  else { c.cam([{ t: tL - 0.15, p: [0.6, 1.8, -1.4], l: [0.85, 1.5, 1.7], f: 46 }, { t: c.dur, p: [0.6, 1.78, -1.1], l: [0.85, 1.5, 1.7], f: 46 }]); cover(c, tL - 0.1, 1230); c.sfx('tada', tL, 0.4); }
};

SHOTS.s09 = (c) => {
  const t = c.t; const tU = c.at('última página'), tC = c.at('começou a chorar'); house(c); hideAll(c, ['ary', 'bia']);
  c.track('ary', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'book' }, { t: tU, p: SOFA, ry: PI, a: 'sit', e2: 'surprised', hold: 'book' }, { t: tC, p: SOFA, ry: PI, a: 'sit', e2: 'cry', hold: 'book' }]);
  c.track('bia', [{ t: 0, p: SOFA2, ry: PI, a: 'sit', e2: 'happy', s: BS }]);
  if (t < tC - 0.15) { c.cam([{ t: 0, p: [-0.05, 1.8, -2.6], l: [-0.05, 1.5, 2.15], f: 42 }, { t: c.dur, p: [-0.05, 1.78, -2.1], l: [-0.05, 1.5, 2.15], f: 42 }]); book(c, 0.1); c.sfx('page', 0.2, 0.4); if (t > tU) c.sfx('page', tU, 0.4); }
  else { c.cam([{ t: tC - 0.15, p: [0.25, 1.75, -0.6], l: [0.35, 1.55, 2.15], f: 42 }, { t: c.dur, p: [0.3, 1.73, -0.2], l: [0.35, 1.55, 2.15], f: 42 }]); st(c, '😢', tC, 1500, 120); }
};

SHOTS.s10 = (c) => {
  const t = c.t; const tC = c.at('capítulo setecentos'), tA = c.at('alguém ouviu'); house(c); hideAll(c, ['ary', 'bia']);
  c.track('ary', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'cry', hold: 'book' }, { t: tA + 0.6, p: SOFA, ry: PI - 0.4, a: 'sit', e2: 'happy', hold: 'book' }]);
  c.track('bia', [{ t: 0, p: SOFA2, ry: PI, a: 'sit', e2: 'happy', s: BS }, { t: tA + 0.6, p: SOFA2, ry: PI + 0.4, a: 'sit', e2: 'happy', s: BS }]);
  if (t < tA + 0.5) { c.cam([{ t: 0, p: [-0.05, 1.8, -2.4], l: [-0.05, 1.5, 2.15], f: 42 }, { t: c.dur, p: [-0.05, 1.78, -1.9], l: [-0.05, 1.5, 2.15], f: 42 }]); book(c, tC - 0.2, { last: true }); c.sfx('page', tC - 0.2, 0.4); }
  else { c.cam([{ t: tA + 0.5, p: [-0.05, 2.0, -2.2], l: [-0.05, 1.15, 2.15], f: 40 }, { t: c.dur, p: [-0.05, 1.95, -1.8], l: [-0.05, 1.15, 2.15], f: 40 }]); st(c, '💛', tA + 0.5, 1500, 130); c.sfx('twinkle', tA + 0.5, 0.4); }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
