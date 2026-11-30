// SHORT: "Ela pedia pro jornaleiro ler a manchete todo dia" — Roblox, 1080x1920.
// Cenário: `street` + banca de jornal desenhada aqui (calçada da direita, x 12,7..15, z KZ±1,6).
// Seu Zé atrás do balcão (x≈13,55, olha −x); Dona Ivone na calçada (x≈11,95, olha +x).
import { clamp, lerp, prog, ease, PI, stamp } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  ivone: { shirt: 0xb4507a, pants: 0x3d3550, skin: 'tan', hair: 'bun', hairColor: 0xe8e8e8, female: true, sleeves: 'long' },
  ze: { shirt: 0xf2efe6, pants: 0x3a3a44, skin: 'light', hair: 'short', hairColor: 0x9a9a9a, hat: 'cap', hatColor: 0x2f6f4f, vest: 0x2f6f4f, sleeves: 'short', beard: 0xbdbdbd },
};

const KZ = 3, KF = 12.7;           // banca: frente do balcão em x=KF, centro em z=KZ
let BANCA = null;
function banca(c) {
  if (BANCA) return BANCA; const T = c.THREE; const g = new T.Group(); c.ENV.street.g.add(g);
  const box = (w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : new T.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); g.add(m); return m; };
  const tex = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new T.CanvasTexture(cv); return t; };
  const plane = (w, h, map, x, y, z, ry) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
  // estrutura
  box(0.12, 2.8, 3.3, 0x2f6f4f, 15.0, 1.52, KZ);                                     // fundo
  for (const s of [-1, 1]) { box(2.3, 1.0, 0.1, 0x2f6f4f, 13.9, 0.62, KZ + s * 1.6); for (const px of [12.05, 14.95]) box(0.1, 2.8, 0.1, 0x245a3f, px, 1.52, KZ + s * 1.78); }  // laterais baixas + colunas
  box(3.3, 0.12, 3.7, 0x245a3f, 13.6, 2.98, KZ);                                     // teto
  box(0.06, 0.32, 3.7, 0xf2c230, 11.97, 2.86, KZ);                                   // beiral amarelo
  box(0.5, 1.0, 3.1, 0x2f6f4f, KF + 0.25, 0.62, KZ);                                 // balcão
  box(0.62, 0.05, 3.2, 0x7a5232, KF + 0.25, 1.14, KZ);                               // tampo
  // revistas na parede do fundo e no balcão
  const cols = ['#d62828', '#f77f00', '#2a9d8f', '#3a86ff', '#ffbe0b', '#8338ec', '#06d6a0', '#ef476f'];
  const mags = tex(512, 256, (x, w, h) => { x.fillStyle = '#1f4d36'; x.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) { const px = 12 + k * 71, py = 10 + r * 82; x.fillStyle = cols[(r * 3 + k) % 8]; x.fillRect(px, py, 60, 74); x.fillStyle = '#fff'; x.fillRect(px + 6, py + 6, 48, 10); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(px + 10, py + 26, 40, 30); } });
  plane(3.0, 1.5, mags, 14.93, 1.95, KZ, -PI / 2);
  const news = tex(256, 128, (x, w, h) => { x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#222'; x.font = '900 30px Inter, sans-serif'; x.fillText('JORNAL', 14, 34); for (let i = 0; i < 6; i++) x.fillRect(14, 50 + i * 12, 100 + (i % 3) * 30, 6); x.fillStyle = '#999'; x.fillRect(160, 46, 80, 66); });
  for (const dz of [-1.0, 0, 1.0]) { const m = new T.Mesh(new T.PlaneGeometry(0.5, 0.36), new T.MeshBasicMaterial({ map: news })); m.position.set(KF + 0.3, 1.175, KZ + dz); m.rotation.set(-PI / 2, 0, PI / 2); g.add(m); }
  // placa "BANCA DO ZÉ" no beiral
  const sign = tex(512, 96, (x, w, h) => { x.fillStyle = '#f2c230'; x.fillRect(0, 0, w, h); x.fillStyle = '#1f3d2c'; x.font = '900 58px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('BANCA DO ZÉ', w / 2, 70); });
  plane(2.6, 0.3, sign, 11.93, 2.86, KZ, -PI / 2);
  // papelão (aparece só no final) na lateral voltada para +z
  const card = tex(512, 300, (x, w, h) => { x.fillStyle = '#c99a5b'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,80,40,.25)'; for (let i = 0; i < 9; i++) x.fillRect(0, 30 * i + 8, w, 3); x.fillStyle = '#1a1a1a'; x.font = 'italic 900 76px "Comic Sans MS", cursive'; x.textAlign = 'center'; x.fillText('PARABÉNS,', w / 2, 125); x.fillText('DONA IVONE!', w / 2, 220); x.fillStyle = '#d62828'; x.font = '900 46px sans-serif'; x.fillText('♥', w / 2, 278); });
  const cm = plane(1.25, 0.73, card, 14.86, 2.05, KZ + 0.85, -PI / 2); cm.visible = false; g.userData.card = cm;
  BANCA = g; return g;
}
const street = (c, tod = 'day', card = false) => { c.env('street', { tod }); const g = banca(c); g.userData.card.visible = card; };
const IV = [11.95, 0.12, KZ + 0.15], ZE = [13.5, 0.12, KZ - 0.1];
const MID = [12.72, 0.12, KZ];

const big = (c, txt, cls, t0, t1, y = 300) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:58px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const st = (c, txt, t0, top = 1330, size = 100) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(stamp(txt, { top, size, s: 1.4 - 0.4 * k, a: k })); };
// jornal na tela: manchete com palavras acendendo uma a uma a partir de t0 (n palavras por segundo)
const HEAD = ['PREFEITURA', 'VAI', 'REFORMAR', 'A', 'PRAÇA', 'CENTRAL'];
const paperUI = (c, t0, t1, rate = 2.2, top = 250) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const n = Math.floor((t - t0 - 0.3) * rate);
  const words = HEAD.map((w, i) => `<span style="padding:0 6px;border-radius:8px;${i === n ? 'background:#ffd23f;' : ''}${i < n ? 'color:#222' : i === n ? 'color:#111' : 'color:#888'}">${w}</span>`).join(' ');
  const fx = 0.3 + Math.min(n, HEAD.length - 1) / HEAD.length;
  c.ui(`<div class="abs" style="left:120px;right:120px;top:${top}px;padding:22px 30px 26px;background:#f4f1ea;border:3px solid #bbb;border-radius:8px;box-shadow:0 14px 34px rgba(0,0,0,.45);opacity:${k};transform:rotate(-1.5deg) scale(${0.9 + 0.1 * k});font-family:Georgia,serif;text-align:center">
   <div style="font-size:26px;letter-spacing:6px;color:#555;border-bottom:3px double #555;padding-bottom:6px;margin-bottom:12px">DIÁRIO DO BAIRRO</div>
   <div style="font-size:54px;font-weight:900;line-height:1.2">${words}</div>
   ${n >= 0 && n < HEAD.length ? `<div style="position:absolute;left:${(fx * 100).toFixed(0)}%;bottom:-36px;font-size:70px">👆</div>` : ''}</div>`); };

SHOTS.s01 = (c) => {
  const t = c.t; street(c); c.sfx('traffic', 0, 0.25); c.sfx('footsteps', 0, 0.35); const tB = c.at('banca'); c.sfx('rustle', tB + 0.3, 0.5);
  c.track('ivone', [{ t: 0, p: [IV[0] - 0.3, 0.12, IV[2] + 2.2], ry: PI, a: 'walk', e2: 'happy' }, { t: tB - 0.2, p: IV, ry: PI / 2 - 0.5, a: 'idle', e2: 'happy' }, { t: tB + 0.4, p: IV, ry: PI / 2 - 0.5, a: 'hold', e2: 'happy', hold: t > tB + 0.3 ? 'paper' : null }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: t < tB ? 'idle' : 'wave', e2: 'happy' }]);
  c.frame(MID, { yaw: 0.10, d: 6.0, h: 2.0, up: 0.35, f: 46, drop: 0.1, to: { d: 5.3 } });
  big(c, 'TODO DIA', 'white', 0.1, tB - 0.2, 300);
  big(c, '📰 BANCA DO SEU ZÉ', 'gold', tB - 0.2, c.dur, 300);
};

SHOTS.s02 = (c) => {
  const t = c.t; street(c); const tL = c.at('lê a'); const tE = c.at('Esqueci');
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: t < tE ? 'talk' : 'shrug', e2: t < tE ? 'happy' : 'smirk', hold: 'paper' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: 'idle', e2: 'happy' }]);
  if (t < tE - 0.15) c.frame('ivone', { yaw: -0.2, d: 2.7, h: 1.85, up: 0.2, f: 44, to: { d: 2.4 }, t1: tE });
  else c.frame('ze', { yaw: -1.00, d: 2.6, h: 1.85, up: 0.2, f: 44, t0: tE - 0.15, to: { d: 2.3 } });
  c.bubble(c.CH.ivone, 'Lê a manchete<br>pra mim?', tL - 0.1, tE - 0.15, [0, 2.3, 0]);
  big(c, '“ESQUECI OS ÓCULOS”', 'white', tE - 0.1, c.dur, 1330);
};

SHOTS.s03 = (c) => {
  const t = c.t; const tA = c.at('Até que'); street(c, t < tA - 0.2 ? 'dusk' : 'day');
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: 'idle', e2: 'happy' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: t < tA - 0.2 ? 'talk' : 'think', e2: t < tA - 0.2 ? 'happy' : 'worried', hold: t < tA - 0.2 ? 'paper' : null }]);
  if (t < tA - 0.2) { c.frame(MID, { yaw: -0.12, d: 5.4, h: 2.0, up: 0.35, f: 46, drop: 0.1, to: { d: 4.8 }, t1: tA }); st(c, '10 ANOS', 0.2, 300, 120); }
  else { c.frame('ze', { yaw: -0.85, d: 2.4, h: 1.85, up: 0.15, f: 44, t0: tA - 0.2, to: { d: 2.1 } }); c.sfx('tick', tA, 0.4); big(c, 'ESPERA AÍ…', 'white', tA + 0.3, c.dur, 1330); }
};

SHOTS.s04 = (c) => {
  const t = c.t; street(c); const tN = c.at('nunca'); const tS = c.at('não sabia'); c.sfx('heartbeat', 0, 0.4);
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: 'idle', e2: t < tS ? 'neutral' : 'sad' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: 'idle', e2: 'worried' }]);
  if (t < tS - 0.2) { c.frame('ivone', { yaw: -0.3, d: 2.1, h: 1.9, up: 0.12, f: 42, to: { d: 1.85 }, t1: tS }); big(c, '👓 ❌ NUNCA USOU ÓCULOS', 'white', tN - 0.1, tS - 0.2, 1330); }
  else { c.frame('ivone', { yaw: -0.10, d: 2.6, h: 1.8, up: 0.2, f: 44, t0: tS - 0.2, to: { d: 2.3 } }); c.sfx('dramatic', tS, 0.5); st(c, 'NÃO SABIA LER', tS, 1330, 92); }
};

SHOTS.s05 = (c) => {
  const t = c.t; street(c); const tD = c.at('no dia seguinte'); const tL = c.at('leu devagar');
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: t < tL ? 'idle' : 'lookdown', e2: t < tL ? 'neutral' : 'surprised' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: t < tL ? 'idle' : 'point', e2: 'happy', hold: t < tD ? null : 'paper' }]);
  if (t < tD - 0.2) { c.frame('ze', { yaw: -0.75, d: 2.4, h: 1.85, up: 0.15, f: 44, to: { d: 2.2 }, t1: tD }); big(c, 'ELE NÃO DISSE NADA', 'white', 0.1, tD - 0.2, 1330); }
  else { c.frame(MID, { yaw: 0.04, d: 4.4, h: 2.0, up: 0.3, f: 44, drop: 0.1, t0: tD - 0.2, to: { d: 4.0 } }); c.sfx('page', tD, 0.5); paperUI(c, tL - 0.1, c.dur, 2.6); }
};

SHOTS.s06 = (c) => {
  const t = c.t;
  const ts = [0, c.at('dia. e no') + 0.3, c.at('outro. e no') + 0.35];
  const i = t < ts[1] ? 0 : t < ts[2] ? 1 : 2;
  street(c, ['gray', 'day', 'dusk'][i]); c.sfx('page', ts[i] + 0.1, 0.4);
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: i === 2 ? 'point' : 'lookdown', e2: ['neutral', 'happy', 'happy'][i] }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: i === 2 ? 'idle' : 'point', e2: 'happy', hold: 'paper' }]);
  const yaws = [0.15, -0.15, 0.0];
  c.frame(MID, { yaw: yaws[i], d: 4.6, h: 2.0, up: 0.3, f: 44, drop: 0.1, t0: ts[i], to: { d: 4.2 }, t1: c.dur });
  big(c, ['DIA 2', 'DIA 3', 'DIA 4…'][i], 'gold', ts[i], c.dur, 300);
};

SHOTS.s07 = (c) => {
  const t = c.t; street(c); const tP = c.at('pegou'); const tF = c.at('ficou parada');
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: t < tP + 0.3 ? 'hold' : 'idle', e2: 'smirk', hold: t < tP + 0.3 ? 'paper' : null }]);
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: t < tP + 0.3 ? 'idle' : 'hold', e2: t < tF ? 'neutral' : 'surprised', hold: t < tP + 0.3 ? null : 'paper' }]);
  if (t < tF - 0.2) c.frame(MID, { yaw: 0.12, d: 5.2, h: 2.0, up: 0.35, f: 46, drop: 0.1, to: { d: 4.6 }, t1: tF });
  else c.frame('ivone', { yaw: 0.90, d: 2.3, h: 1.85, up: 0.12, f: 42, t0: tF - 0.2, to: { d: 2.0 } });
  st(c, '6 MESES DEPOIS', 0.15, 300, 96);
};

SHOTS.s08 = (c) => {
  const t = c.t; street(c); const tV = c.at('voz alta'); const tP = c.at('primeira frase');
  c.track('ivone', [{ t: 0, p: IV, ry: PI / 2 - 0.5, a: 'talk', e2: t < tP ? 'surprised' : 'happy' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: 'idle', e2: t < tP ? 'surprised' : 'happy' }]);
  if (t < tP - 0.2) c.frame('ivone', { yaw: 0.15, d: 2.2, h: 1.9, up: 0.1, f: 42, to: { d: 1.9 }, t1: tP });
  else c.frame('ze', { yaw: -0.80, d: 2.4, h: 1.85, up: 0.15, f: 44, t0: tP - 0.2, to: { d: 2.1 } });
  c.bubble(c.CH.ivone, 'Pa… ra…', 0.3, tP - 0.2, [0, 2.3, 0]);
  if (t > tP) big(c, 'A PRIMEIRA FRASE DA VIDA DELA', 'gold', tP, c.dur, 1330);
};

SHOTS.s09 = (c) => {
  const t = c.t; const tE = c.at('Era um papelão'); const tB = c.at('Parabéns'); street(c, 'day', true);
  c.track('ivone', [{ t: 0, p: IV, ry: t < tE - 0.2 ? PI / 2 - 0.5 : 0.5, a: t < tB ? 'talk' : 'cheer', e2: t < tB ? 'surprised' : 'happy' }]);
  c.track('ze', [{ t: 0, p: ZE, ry: -PI / 2 + 0.5, a: t < tB ? 'idle' : 'clap', e2: 'happy' }]);
  if (t < tE - 0.2) { c.frame('ivone', { yaw: 0.3, d: 2.4, h: 1.85, up: 0.15, f: 44, to: { d: 2.1 }, t1: tE }); big(c, 'NÃO ERA A MANCHETE', 'white', 0.1, tE - 0.2, 1330); }
  else if (t < tB + 0.5) c.cam([{ t: tE - 0.2, p: [12.6, 2.0, KZ + 1.3], l: [14.86, 2.0, KZ + 0.85], f: 44 }, { t: tB + 0.5, p: [11.6, 2.15, KZ + 1.6], l: [14.86, 2.0, KZ + 0.85], f: 46 }]);
  else { c.frame('ivone', { yaw: -0.25, d: 2.5, h: 1.85, up: 0.15, f: 44, t0: tB + 0.5, to: { d: 2.2 } });
    if (t > tB) { c.sfx('tada', tB, 0.45); c.sfx('aww', tB + 0.6, 0.35); } }
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
