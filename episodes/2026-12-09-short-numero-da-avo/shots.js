// SHORT: "Ela mandava mensagem pro número da avó que já tinha partido… até alguém responder" — Roblox, 1080x1920.
// Sala da Lívia = `house` (sofá em z≈2,2 virado pra TV em z=−5,5). Porta-retrato da vó na mesa de centro (0,·,0.6), virado pro sofá.
// Quarto do Seu Ernesto = grupo montado aqui dentro do env house, em x=40 (poltrona em (39.6,·,−1.55) virada pra +z; sem parede em +z).
// O celular é uma tela de conversa em HTML (chat()) no alto da tela, acima do rosto.
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  livia: { female: true, shirt: 0xf28dbb, pants: 0x3a3f6b, skin: 'tan', hair: 'long', hairColor: 0x1e120a, sleeves: 'long' },
  ernesto: { shirt: 0xd9cfb8, pants: 0x4a4a52, skin: 'light', hair: 'short', hairColor: 0xe8e8e8, glasses: true, beard: 0xe8e8e8, sleeves: 'long', vest: 0x7a5a3a },
};
const LS = 0.85;
const SOFA = [0.45, 0.56, 2.15];
const GX = 40, CHAIR = [GX - 0.4, 0.36, -1.55];
const hideAll = (c, keep) => { for (const n of Object.keys(CAST)) if (!keep.includes(n)) c.track(n, [{ t: 0, p: [60, -20, 60] }]); };
const big = (c, txt, cls, t0, t1, y = 300, fs = 58) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:${fs}px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 300, size = 110, color) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k, color })); };

// ---------- celular (conversa) ----------
// rows: [{me, txt, t}] — só aparecem depois de t. buzz: 0..1 tremida.
const chat = (c, rows, o = {}) => {
  const t = c.t; const t0 = o.t0 ?? 0; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25));
  const vis = rows.filter(r => t >= r.t); const shown = vis.slice(-(o.max ?? 3));
  const bz = o.buzz ? Math.sin(t * 60) * 10 * o.buzz : 0;
  let h = `<div class="abs" style="left:150px;right:150px;top:${o.top ?? 70}px;height:${o.h ?? 420}px;border-radius:44px;background:#0f1218;border:8px solid #2b303a;box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;opacity:${k};transform:translateX(${bz}px) rotate(${bz * 0.15}deg) scale(${0.88 + 0.12 * k})">
   <div style="display:flex;align-items:center;gap:16px;padding:18px 26px;background:#1b2230;color:#fff;font-weight:900;font-size:34px"><div style="width:54px;height:54px;border-radius:50%;background:#f2c94c;display:flex;align-items:center;justify-content:center;font-size:32px">${o.avatar ?? '👵'}</div>${o.name ?? 'Vó 💛'}<span style="margin-left:auto;font-size:24px;color:#8fb4ff">${o.status ?? ''}</span></div>
   <div style="padding:14px 22px;display:flex;flex-direction:column;gap:12px">`;
  for (const r of shown) { const a = ease.oo(prog(t, r.t, r.t + 0.2));
    h += `<div style="align-self:${r.me ? 'flex-end' : 'flex-start'};max-width:82%;padding:12px 20px;border-radius:22px;font-weight:800;font-size:${r.fs ?? 32}px;line-height:1.2;background:${r.me ? '#2f9e5b' : '#f4f4f4'};color:${r.me ? '#fff' : '#111'};opacity:${a};transform:translateY(${(1 - a) * 20}px)">${r.txt}${r.me ? `<span style="font-size:20px;color:#cfe;margin-left:10px">✓ enviada</span>` : ''}</div>`; }
  if (o.typing && t >= o.typing) h += `<div style="align-self:flex-start;padding:12px 22px;border-radius:22px;background:#f4f4f4;color:#555;font-weight:900;font-size:34px">digitando${'.'.repeat(1 + Math.floor(t * 4) % 3)}</div>`;
  c.ui(h + '</div></div>');
};

// ---------- porta-retrato da vó (na mesa de centro) ----------
let PH = null;
function photo(c) {
  if (PH) return PH; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 320; const x = cv.getContext('2d');
  x.fillStyle = '#f6e7c8'; x.fillRect(0, 0, 256, 320); x.fillStyle = '#c9a0d6'; x.fillRect(48, 230, 160, 90);      // blusa
  x.fillStyle = '#ffd23f'; x.fillRect(78, 110, 100, 100); x.fillStyle = '#e8e8e8'; x.fillRect(68, 92, 120, 34); x.fillRect(68, 92, 18, 70); x.fillRect(170, 92, 18, 70); // cabeça + cabelo branco
  x.fillStyle = '#111'; x.fillRect(102, 145, 10, 14); x.fillRect(144, 145, 10, 14); x.lineWidth = 5; x.strokeStyle = '#111'; x.beginPath(); x.arc(128, 172, 20, 0.2, PI - 0.2); x.stroke();
  const pic = new T.Mesh(new T.PlaneGeometry(0.36, 0.45), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); pic.position.set(0, 0.72, 0.62); pic.rotation.x = -0.18; g.add(pic);
  const fr = new T.Mesh(new T.BoxGeometry(0.44, 0.53, 0.03), new T.MeshLambertMaterial({ color: 0x6b4423 })); fr.position.set(0, 0.72, 0.6); fr.rotation.x = -0.18; g.add(fr);
  const L = new T.PointLight(0xffc98a, 1.6, 9, 1.5); L.position.set(0.9, 2.0, 0.1); c.ENV.house.g.add(L); const L2 = new T.PointLight(0xffd9a0, 1.2, 8, 1.5); L2.position.set(GX - 1.0, 2.2, 1.5); c.ENV.house.g.add(L2);
  PH = g; return g;
}

// ---------- quarto do Seu Ernesto ----------
let ROOM = null;
function room(c) {
  if (ROOM) return ROOM; const T = c.THREE; const g = new T.Group(); c.ENV.house.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  box(7, 0.04, 7, 0x8a6a4a, GX, 0.0, 0);
  box(7, 3.4, 0.2, 0xe4d6bc, GX, 1.7, -3.3); box(0.2, 3.4, 7, 0xe4d6bc, GX - 3.5, 1.7, 0); box(0.2, 3.4, 7, 0xe4d6bc, GX + 3.5, 1.7, 0); box(7, 0.2, 7, 0xf5f2ea, GX, 3.4, 0);
  const win = box(1.6, 1.2, 0.06, 0x9fd6ff, GX + 1.8, 2.0, -3.18, true); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 2.6, -3.15); box(1.75, 0.1, 0.12, 0xffffff, GX + 1.8, 1.4, -3.15); box(0.1, 1.2, 0.12, 0xffffff, GX + 1.8, 2.0, -3.15);
  const P = CHAIR; box(1.1, 0.45, 0.95, 0x8a4f4f, P[0], 0.27, P[2]); box(1.1, 1.0, 0.25, 0x7a4040, P[0], 0.75, P[2] - 0.5); box(0.2, 0.65, 0.95, 0x7a4040, P[0] - 0.62, 0.4, P[2]); box(0.2, 0.65, 0.95, 0x7a4040, P[0] + 0.62, 0.4, P[2]);
  // criado-mudo com abajur e porta-retrato da esposa
  box(0.55, 0.6, 0.5, 0x6b4423, GX - 1.75, 0.3, -2.4); const lamp = new T.Mesh(new T.CylinderGeometry(0.16, 0.24, 0.3, 16), new T.MeshBasicMaterial({ color: 0xfff2c0 })); lamp.position.set(GX - 1.85, 0.95, -2.55); g.add(lamp); box(0.04, 0.3, 0.04, 0x333333, GX - 1.85, 0.72, -2.55);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 160; const x = cv.getContext('2d'); x.fillStyle = '#f6e7c8'; x.fillRect(0, 0, 128, 160); x.fillStyle = '#ffd23f'; x.fillRect(39, 50, 50, 50); x.fillStyle = '#6b4a3a'; x.fillRect(34, 40, 60, 18); x.fillStyle = '#7fb3d5'; x.fillRect(24, 110, 80, 50); x.fillStyle = '#111'; x.fillRect(52, 68, 5, 7); x.fillRect(72, 68, 5, 7);
  const pic = new T.Mesh(new T.PlaneGeometry(0.22, 0.28), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); pic.position.set(GX - 1.6, 0.76, -2.25); pic.rotation.y = 0.5; g.add(pic);
  // estante e quadro
  box(1.4, 2.0, 0.4, 0x6b4423, GX + 2.3, 1.0, -2.95); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) box(0.12, 0.36, 0.28, [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60][(i + j) % 4], GX + 1.8 + j * 0.24, 0.45 + i * 0.6, -2.9);
  // mesinha com o bolo (s09)
  const cake = new T.Group(); g.add(cake);
  const tb = new T.Mesh(new T.BoxGeometry(0.9, 0.05, 0.7), new T.MeshLambertMaterial({ color: 0x6b4423 })); tb.position.set(0, 0.6, 0); cake.add(tb);
  for (const sx of [-0.38, 0.38]) for (const sz of [-0.28, 0.28]) { const l = new T.Mesh(new T.BoxGeometry(0.05, 0.6, 0.05), new T.MeshLambertMaterial({ color: 0x6b4423 })); l.position.set(sx, 0.3, sz); cake.add(l); }
  const pl = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.02, 24), new T.MeshLambertMaterial({ color: 0xffffff })); pl.position.set(0, 0.64, 0); cake.add(pl);
  const ck = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.18, 24), new T.MeshLambertMaterial({ color: 0xe8b04a })); ck.position.set(0, 0.74, 0); cake.add(ck);
  const top = new T.Mesh(new T.CylinderGeometry(0.225, 0.225, 0.04, 24), new T.MeshLambertMaterial({ color: 0x5a2e1a })); top.position.set(0, 0.84, 0); cake.add(top);
  const ch = new T.Mesh(new T.SphereGeometry(0.04, 10, 8), new T.MeshLambertMaterial({ color: 0xd62828 })); ch.position.set(0, 0.88, 0); cake.add(ch);
  cake.position.set(GX + 0.35, 0, -0.35);
  ROOM = { g, win, lamp, cake }; return ROOM;
}
const house = (c, o = {}) => { c.env('house', { night: true, tv: false, ...o }); photo(c); PH.children.forEach(m => m.visible = !!o.photo); const R = room(c); R.win.material.color.set(o.day ? 0x9fd6ff : 0x16234a); R.lamp.material.color.set(o.day ? 0xe8dcc0 : 0xfff2c0); R.cake.visible = !!o.cake; };

// mensagens da Lívia
const M1 = { me: true, txt: 'Boa noite, vó! 💛' };

// =====================================================================
SHOTS.s01 = (c) => {
  const t = c.t; house(c); hideAll(c, ['livia']); const tM = c.at('mensagem');
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'neutral', hold: 'phone', s: LS }, { t: tM, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: LS }]);
  if (t < tM - 0.15) { c.cam([{ t: 0, p: [3.2, 2.4, -1.8], l: [0.3, 1.0, 2.0], f: 44 }, { t: tM, p: [2.8, 2.2, -1.2], l: [0.3, 1.0, 2.0], f: 44 }]); big(c, '🌙 TODA NOITE', 'white', 0.15, c.dur, 300, 62); }
  else { c.frame('livia', { yaw: 0.3, d: 3.1, h: 1.8, up: 0.05, drop: 0.55, f: 46, t0: tM - 0.15, to: { d: 2.8 } }); chat(c, [{ ...M1, t: tM + 0.1 }], { t0: tM - 0.1 }); c.sfx('pop', tM + 0.1, 0.4); }
};

SHOTS.s02 = (c) => {
  const t = c.t; const tE = c.at('escola'), tB = c.at('bolo'), tP = c.at('tinha partido'); house(c, { photo: true }); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: LS }, { t: tB + 0.4, p: SOFA, ry: PI, a: 'sit', e2: 'smirk', hold: 'phone', s: LS }, { t: tP - 0.3, p: SOFA, ry: PI, a: 'sit', e2: 'sad', hold: 'phone', s: LS }]);
  if (t < tP - 0.6) {
    c.frame('livia', { yaw: -0.3, d: 3.1, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 2.8 } });
    chat(c, [{ ...M1, t: -1 }, { me: true, txt: 'Tirei 9 na prova 📚', t: tE }, { me: true, txt: 'O bolo de fubá solou 😅', t: tB }], { t0: 0 });
    if (t > tE) c.sfx('pop', tE, 0.3); if (t > tB) c.sfx('pop', tB, 0.3);
  } else {
    c.cam([{ t: tP - 0.6, p: [-0.7, 1.15, 1.75], l: [0, 0.75, 0.6], f: 40 }, { t: c.dur, p: [-0.5, 1.05, 1.5], l: [0, 0.75, 0.6], f: 40 }]);
    big(c, '🕊️ A VÓ TINHA PARTIDO', 'white', tP - 0.5, c.dur, 300, 54);
  }
};

SHOTS.s03 = (c) => {
  const t = c.t; const tS = c.at('sempre igual'), tN = c.at('nenhuma'); house(c); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'sad', hold: 'phone', s: LS }, { t: tN, p: SOFA, ry: PI, a: 'sit', e2: 'cry', hold: 'phone', s: LS }]);
  c.frame('livia', { yaw: 0.5, d: 3.4, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 2.9 } });
  const rows = [{ me: true, txt: 'Saudade, vó', t: -1 }, { me: true, txt: 'Hoje choveu 🌧️', t: 0.6 }, { me: true, txt: 'Boa noite, vó 💛', t: tS }, { me: true, txt: 'Fiz 1 ano de faculdade?', t: 99 }];
  chat(c, rows.slice(0, 3), { t0: 0, status: t > tN ? 'visto há 1 ano' : '' });
  if (t > tN) { st(c, '📅 365 NOITES', tN, 560, 70, '#ffd23f'); c.sfx('ding', tN, 0.3); }
};

SHOTS.s04 = (c) => {
  const t = c.t; const tV = c.at('vibrou'); house(c); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'tired', hold: 'phone', s: LS }, { t: tV + 0.15, p: SOFA, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: LS }]);
  if (t < tV - 0.1) { c.cam([{ t: 0, p: [-2.8, 2.6, -1.4], l: [0.3, 0.9, 2.0], f: 46 }, { t: tV, p: [-2.4, 2.4, -0.9], l: [0.3, 0.9, 2.0], f: 46 }]); big(c, '🌙 23:47', 'white', 0.15, c.dur, 300, 62); }
  else { c.frame('livia', { yaw: 0, d: 2.9, h: 1.8, up: 0.05, drop: 0.55, f: 46, t0: tV - 0.1, to: { d: 2.5 } }); st(c, '📳 BZZZ!', tV, 300, 110, '#ff6a5e'); c.sfx('phone', tV, 0.6); c.shake(0.04 * (1 - prog(t, tV, tV + 0.8))); }
};

SHOTS.s05 = (c) => {
  const t = c.t; const tR = c.at('Respondendo'); house(c); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: LS }, { t: tR, p: SOFA, ry: PI, a: 'sit', e2: 'scared', hold: 'phone', s: LS }]);
  c.frame('livia', { yaw: -0.25, d: 2.8, h: 1.8, up: 0.05, drop: 0.55, f: 44, to: { d: 2.5 } });
  chat(c, [{ me: true, txt: 'Boa noite, vó 💛', t: -1 }], { t0: 0, status: 'online', typing: tR - 0.2, buzz: 1 - prog(t, 0, 0.6) });
  if (t > tR) { st(c, '😱 RESPONDENDO', tR, 560, 76, '#ff6a5e'); c.sfx('dramatic', tR, 0.4); }
};

SHOTS.s06 = (c) => {
  const t = c.t; const tL = c.at('Eu leio'); house(c); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'surprised', hold: 'phone', s: LS }, { t: tL + 0.4, p: SOFA, ry: PI, a: 'sit', e2: 'cry', hold: 'phone', s: LS }]);
  if (t < tL - 0.15) c.frame('livia', { yaw: 0.35, d: 3.0, h: 1.8, up: 0.05, drop: 0.55, f: 46, to: { d: 2.7 } });
  else c.frame('livia', { yaw: -0.45, d: 2.7, h: 1.8, up: 0.05, drop: 0.55, f: 44, t0: tL - 0.15, to: { d: 2.4 } });
  chat(c, [{ me: true, txt: 'Boa noite, vó 💛', t: -1 }, { me: false, txt: 'Oi, Lívia. Esse número agora é meu.', t: 0.15 }, { me: false, txt: 'Eu leio tudo há um ano.', t: tL }], { t0: 0, status: 'online' });
  c.sfx('ding', 0.15, 0.4); if (t > tL) c.sfx('ding', tL, 0.4);
};

SHOTS.s07 = (c) => {
  const t = c.t; const tV = c.at('viúvo'), tS = c.at('sozinho'); house(c); hideAll(c, ['ernesto']);
  c.track('ernesto', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'sad', hold: 'phone', s: 1 }]);
  if (t < tV - 0.15) { c.frame('ernesto', { yaw: 0.2, d: 3.0, h: 2.05, up: 0.05, f: 46, drop: 0.6, to: { d: 3.2 } }); big(c, '👴 SEU ERNESTO', 'gold', 0.2, c.dur, 300, 62); }
  else { c.cam([{ t: tV - 0.15, p: [GX + 1.6, 2.6, 2.6], l: [GX - 1.0, 1.0, -1.8], f: 46 }, { t: c.dur, p: [GX + 1.4, 2.5, 2.2], l: [GX - 1.0, 1.0, -1.8], f: 46 }]); if (t > tS) big(c, '🏠 MORAVA SOZINHO', 'white', tS, c.dur, 300, 58); }
};

SHOTS.s08 = (c) => {
  const t = c.t; const tU = c.at('únicas'); house(c); hideAll(c, ['ernesto', 'livia']);
  if (t < tU - 0.15) {
    c.track('ernesto', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'worried', hold: 'phone', s: 1 }, { t: 1.0, p: CHAIR, ry: 0, a: 'sit', e2: 'cry', hold: 'phone', s: 1 }]);
    c.frame('ernesto', { yaw: -0.25, d: 2.7, h: 2.05, up: 0.05, f: 46, drop: 0.6, to: { d: 3.0 } });
    chat(c, [{ me: true, txt: 'Desculpa não ter falado antes…', t: 0.1, fs: 30 }], { t0: 0, name: 'Lívia 🌻', avatar: '👧', status: 'online' });
  } else {
    c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'cry', hold: 'phone', s: LS }, { t: tU + 1.2, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: LS }]);
    c.frame('livia', { yaw: 0.2, d: 3.0, h: 1.8, up: 0.05, drop: 0.55, f: 46, t0: tU - 0.15, to: { d: 2.6 } });
    chat(c, [{ me: false, txt: 'Desculpa não ter falado antes…', t: -1, fs: 28 }, { me: false, txt: 'Suas mensagens eram as únicas que eu recebia. 💛', t: tU - 0.1, fs: 30 }], { t0: tU - 0.15, name: 'Vó 💛', status: 'online' });
    c.sfx('ding', tU, 0.4);
  }
};

SHOTS.s09 = (c) => {
  const t = c.t; const tB = c.at('bolo'), tD = c.at('deu certo'); house(c, { night: false, day: true, cake: true }); hideAll(c, ['ernesto', 'livia']);
  c.track('ernesto', [{ t: 0, p: CHAIR, ry: 0, a: 'sit', e2: 'surprised', s: 1 }, { t: 1.2, p: CHAIR, ry: 0.3, a: 'sit', e2: 'happy', s: 1 }, { t: tD + 0.2, p: CHAIR, ry: 0.3, a: 'sit', e2: 'happy', s: 1 }]);
  c.track('livia', [{ t: 0, p: [GX + 1.6, 0, 1.8], ry: PI + 0.5, a: 'walk', e2: 'happy', s: LS }, { t: 1.1, p: [GX + 1.1, 0, 0.8], ry: -PI / 2 + 0.6, a: 'idle', e2: 'happy', s: LS }, { t: tD + 0.2, p: [GX + 1.1, 0, 0.8], ry: -PI / 2 + 0.6, a: 'cheer', e2: 'happy', s: LS }]);
  if (t < tD - 0.15) { c.cam([{ t: 0, p: [GX - 0.6, 2.5, 5.4], l: [GX + 0.25, 1.25, -0.4], f: 46 }, { t: tD, p: [GX - 0.4, 2.4, 5.0], l: [GX + 0.25, 1.25, -0.4], f: 46 }]); big(c, '☀️ DOMINGO', 'gold', 0.2, c.dur, 300, 62); if (t > tB) big(c, '🎂 COM UM BOLO', 'white', tB, c.dur, 420, 54); }
  else { c.cam([{ t: tD - 0.15, p: [GX + 0.2, 2.4, 6.0], l: [GX + 0.5, 1.15, -0.3], f: 46 }, { t: c.dur, p: [GX + 0.2, 2.3, 5.6], l: [GX + 0.5, 1.15, -0.3], f: 46 }]); st(c, '🎂 DEU CERTO!', tD, 170, 96, '#4ade80'); c.sfx('tada', tD, 0.4); }
};

SHOTS.s10 = (c) => {
  const t = c.t; const tV = c.at('vibra'), tN = c.at('boa noite'); house(c); hideAll(c, ['livia']);
  c.track('livia', [{ t: 0, p: SOFA, ry: PI, a: 'sit', e2: 'neutral', hold: 'phone', s: LS }, { t: tN, p: SOFA, ry: PI, a: 'sit', e2: 'happy', hold: 'phone', s: LS }]);
  if (t < tV - 0.15) { c.cam([{ t: 0, p: [3.0, 2.5, -1.6], l: [0.3, 1.0, 2.0], f: 44 }, { t: tV, p: [2.6, 2.3, -1.0], l: [0.3, 1.0, 2.0], f: 44 }]); big(c, '🌙 TODA NOITE', 'white', 0.15, c.dur, 300, 62); }
  else {
    c.frame('livia', { yaw: 0.25, d: 3.0, h: 1.8, up: 0.05, drop: 0.55, f: 46, t0: tV - 0.15, to: { d: 2.6 } });
    chat(c, [{ me: true, txt: 'Boa noite, vô! 💛', t: -1 }, { me: false, txt: 'Boa noite, netinha. 🌙', t: tN }], { t0: tV - 0.1, name: 'Vô Ernesto 💛', avatar: '👴', status: 'online', buzz: 1 - prog(t, tV, tV + 0.5) });
    c.sfx('phone', tV, 0.4); if (t > tN) c.sfx('twinkle', tN, 0.4);
  }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
