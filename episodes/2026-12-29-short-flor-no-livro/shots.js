// SHORT: "Toda semana o livro voltava pra biblioteca com uma flor dentro" — Roblox, 1080x1920.
import { clamp, lerp, prog, ease, PI } from '/engine/kit.js';
export const SHOTS = {};
export const CAST = {
  marina: { shirt: 0x2a9d8f, pants: 0x2b2d42, skin: 'tan', hair: 'pony', hairColor: 0x2a160a, glasses: true, female: true, sleeves: 'long' },
  lia: { shirt: 0xb07cc6, pants: 0x4a3b5c, skin: 'light', hair: 'bun', hairColor: 0xe6e6e6, female: true, sleeves: 'long' },
  helio: { shirt: 0xf1e3c6, vest: 0x7a4a2b, pants: 0x3a3f4a, skin: 'brown', hair: 'short', hairColor: 0xdddddd, glasses: true, sleeves: 'long' },
  liaJ: { shirt: 0xb07cc6, pants: 0x2e6fb5, skin: 'light', hair: 'long', hairColor: 0x6b3a1a, female: true, scale: 0.86 },
  helioJ: { shirt: 0xffffff, pants: 0x2e3f6a, skin: 'brown', hair: 'short', hairColor: 0x1a1008, scale: 0.88 },
};
// Biblioteca com balcão (env library {desk}): balcão em z=2 (tampo y≈1.12); atendente em z=1.15 olhando +z; cliente em z=2.95 olhando −z.
const MAR = [0, 0, 1.15], CLI = [0, 0, 2.95], LIA = [-0.65, 0, 2.95], HEL = [0.65, 0, 2.95];
const lib = (c, o = {}) => c.env('library', { desk: true, bolts: [], ...o });
const deskBook = (c, x = 0) => c.prop('book', { p: [x, 1.13, 2.05], r: [PI / 2, 0, 0.3], s: 1.3 });
const big = (c, txt, cls, t0, t1, y = 300) => { const t = c.t; if (t < t0 || t > t1) return; const k = ease.oo(prog(t, t0, t0 + 0.25)); c.ui(`<div class="chip ${cls}" style="left:540px;top:${y}px;font-size:58px;padding:14px 34px;border-radius:18px;opacity:${k};transform:translate(-50%,-50%) scale(${0.8 + 0.2 * k})">${txt}</div>`); };
const sepia = (c, label) => c.ui(`<div class="abs" style="left:0;top:0;right:0;bottom:0;backdrop-filter:sepia(0.85) contrast(1.05) brightness(0.95);box-shadow:inset 0 0 0 40px #f3ead8, inset 0 0 160px 80px rgba(60,35,10,.45)"></div>` +
  (label ? `<div class="abs" style="left:0;right:0;top:130px;text-align:center;font-size:62px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000">${label}</div>` : ''));
const hand = "font-family:'Comic Sans MS','Segoe Print',cursive;font-weight:700;font-style:italic";
// flores em SVG (sem emoji)
const daisy = (s = 1) => { let p = ''; for (let i = 0; i < 12; i++) p += `<ellipse cx="60" cy="30" rx="10" ry="26" fill="#fff" stroke="#ddd" stroke-width="2" transform="rotate(${i * 30} 60 60)"/>`; return `<svg width="${150 * s}" height="${220 * s}" viewBox="0 0 120 176"><path d="M60 64 Q56 120 64 176" stroke="#2e8b3a" stroke-width="6" fill="none"/><ellipse cx="78" cy="130" rx="16" ry="7" fill="#2e8b3a" transform="rotate(-30 78 130)"/>${p}<circle cx="60" cy="60" r="15" fill="#f2c200"/></svg>`; };
const rose = (s = 1, dry = false) => { const R = dry ? '#9a5a4a' : '#d62839', R2 = dry ? '#7a4034' : '#a3162a', G = dry ? '#7a7a3a' : '#2e8b3a';
  return `<svg width="${150 * s}" height="${220 * s}" viewBox="0 0 120 176"><path d="M60 70 Q54 120 62 176" stroke="${G}" stroke-width="6" fill="none"/><ellipse cx="40" cy="126" rx="16" ry="7" fill="${G}" transform="rotate(30 40 126)"/><ellipse cx="78" cy="112" rx="16" ry="7" fill="${G}" transform="rotate(-30 78 112)"/>
  <path d="M30 50 Q60 100 90 50 Q90 80 60 88 Q30 80 30 50Z" fill="${R2}"/><circle cx="60" cy="46" r="26" fill="${R}"/><path d="M44 44 Q60 28 76 44 Q66 56 52 52" fill="none" stroke="${R2}" stroke-width="4"/><path d="M50 40 Q60 34 68 42" fill="none" stroke="${R2}" stroke-width="3"/></svg>`; };
// livro aberto com flor no meio
const openBook = (c, t0, flower, o = {}) => { const t = c.t; if (t < t0) return; const k = ease.oo(prog(t, t0, t0 + 0.3)); const old = !!o.old;
  const pg = old ? '#e2c98e' : '#fbf7ec', cv = old ? '#6b3a1a' : '#2e6fb5';
  const lines = (n) => Array.from({ length: n }, (_, i) => `<div style="height:8px;margin:16px 0;background:${old ? 'rgba(90,60,20,.35)' : 'rgba(40,40,40,.18)'};width:${80 + (i * 37) % 20}%"></div>`).join('');
  c.ui(`<div class="abs" style="left:90px;right:90px;top:${o.top || 1230}px;height:420px;opacity:${k};transform:scale(${0.85 + 0.15 * k}) rotate(${old ? -2 : 1.5}deg)">
    <div class="abs" style="left:-14px;right:-14px;top:-12px;bottom:-14px;background:${cv};border-radius:14px;box-shadow:0 20px 40px rgba(0,0,0,.5)"></div>
    <div class="abs" style="left:0;width:50%;top:0;bottom:0;background:${pg};border-radius:8px 0 0 8px;padding:30px 34px;box-sizing:border-box;box-shadow:inset -18px 0 26px rgba(0,0,0,.18)">${lines(9)}</div>
    <div class="abs" style="right:0;width:50%;top:0;bottom:0;background:${pg};border-radius:0 8px 8px 0;padding:30px 34px;box-sizing:border-box;box-shadow:inset 18px 0 26px rgba(0,0,0,.18)">${lines(9)}<div style="position:absolute;right:26px;bottom:14px;font-size:30px;color:#7a6a50">112</div></div>
    <div class="abs" style="left:50%;top:50%;transform:translate(-50%,-50%) rotate(${o.rot || -18}deg)">${flower}</div>
    ${o.note ? `<div class="abs" style="left:0;right:0;top:-110px;text-align:center;${hand};font-size:62px;color:#fff;text-shadow:0 4px 0 #000">${o.note}</div>` : ''}
  </div>`); };

SHOTS.s01 = (c) => {
  const t = c.t; lib(c); const tF = c.at('com uma flor'); c.sfx('page', 0.1, 0.4);
  c.track('marina', [{ t: 0, p: MAR, ry: 0, a: 'hold', e2: t < tF ? 'neutral' : 'surprised', hold: 'book' }]);
  c.frame('marina', { yaw: 0.45, d: 3.2, h: 1.8, up: 0.2, f: 46, to: { d: 2.8 } });
  c.tag([0, 2.4, 1.2], 'BIBLIOTECA', 'blue', 0.2, tF);
  if (t > tF - 0.2) { openBook(c, tF - 0.2, daisy()); c.sfx('twinkle', tF, 0.4); }
};

SHOTS.s02 = (c) => {
  const t = c.t; lib(c); const tL = c.at('Dona Lia'); const tM = c.at('margarida');
  c.track('lia', [{ t: 0, p: [-0.3, 0, 5.0], ry: PI, a: 'walk', e2: 'happy', hold: 'book' }, { t: Math.min(1.3, tL), p: CLI, ry: PI, a: t < tM ? 'idle' : 'hold', e2: 'happy', hold: 'book' }]);
  c.track('marina', [{ t: 0, p: MAR, ry: 0, a: 'idle', e2: 'happy' }]);
  c.frame('lia', { yaw: 0.5, d: 3.1, h: 1.8, up: 0.2, f: 46, to: { d: 2.8 } });
  big(c, 'TERÇA', 'gold', 0.15, tM - 0.2);
  if (t > tM - 0.3) { openBook(c, tM - 0.3, daisy()); c.sfx('pop', tM - 0.2, 0.4); }
};

SHOTS.s03 = (c) => {
  const t = c.t; lib(c); const tR = c.at('com uma rosa');
  c.track('helio', [{ t: 0, p: [0.3, 0, 5.0], ry: PI, a: 'walk', e2: 'smirk', hold: 'book' }, { t: 1.2, p: CLI, ry: PI, a: t < tR ? 'idle' : 'hold', e2: 'happy', hold: 'book' }]);
  c.track('marina', [{ t: 0, p: MAR, ry: 0, a: 'idle', e2: t < tR ? 'neutral' : 'surprised' }]);
  c.frame('helio', { yaw: -0.5, d: 3.1, h: 1.8, up: 0.2, f: 46, to: { d: 2.8 } });
  big(c, 'QUINTA', 'blue', 0.15, tR - 0.2);
  if (t > tR - 0.3) { openBook(c, tR - 0.3, rose(), { rot: 16 }); c.sfx('pop', tR - 0.2, 0.4); }
};

SHOTS.s04 = (c) => {
  const t = c.t; lib(c); const tN = c.at('Nem sabiam');
  if (t < tN - 0.15) {
    c.track('lia', [{ t: 0, p: [-0.2, 0, 3.4], ry: 0.3, a: 'walk', e2: 'neutral' }, { t: c.dur, p: [0.6, 0, 6.6], ry: 0.3, a: 'walk', e2: 'neutral' }]);
    c.frame('lia', { yaw: 0.4, d: 3.3, h: 1.8, up: 0.2, f: 46 });
    big(c, 'NUNCA SE VIRAM', 'red', 0.3, c.dur);
  } else {
    c.track('helio', [{ t: 0, p: [0.6, 0, 6.6], ry: PI - 0.2, a: 'walk', e2: 'neutral' }, { t: c.dur, p: [0.2, 0, 4.2], ry: PI - 0.2, a: 'walk', e2: 'neutral' }]);
    c.frame('helio', { yaw: -0.4, d: 3.3, h: 1.8, up: 0.2, f: 46, t0: tN - 0.15 });
    big(c, 'NEM O NOME', 'red', tN, c.dur);
  }
};

SHOTS.s05 = (c) => {
  const t = c.t; lib(c); const tL = c.at('ligou'); const tH = c.at('o mesmo horário'); deskBook(c);
  c.track('marina', [{ t: 0, p: MAR, ry: 0, a: t < tL ? 'think' : 'phone', e2: t < tL ? 'smirk' : 'happy', hold: t < tL ? null : 'phone' }]);
  c.frame('marina', { yaw: -0.45, d: 3.1, h: 1.8, up: 0.2, f: 46, to: { d: 2.8 } });
  if (t > tL) { c.sfx('phone', tL, 0.35); c.bubble(c.CH.marina, 'O livro chegou! Quarta, às três.', tL + 0.2, c.dur); }
  big(c, 'QUARTA • 15:00', 'gold', tH, c.dur);
};

SHOTS.s06 = (c) => {
  const t = c.t; lib(c); const tE = c.at('esticaram'); deskBook(c);
  const reach = t > tE;
  c.track('lia', [{ t: 0, p: [-1.6, 0, 3.6], ry: PI - 0.5, a: 'walk', e2: 'neutral' }, { t: Math.min(1.1, tE - 0.1), p: LIA, ry: PI, a: reach ? 'point' : 'idle', e2: 'neutral' }]);
  c.track('helio', [{ t: 0, p: [1.6, 0, 3.6], ry: PI + 0.5, a: 'walk', e2: 'neutral' }, { t: Math.min(1.1, tE - 0.1), p: HEL, ry: PI, a: reach ? 'point' : 'idle', e2: 'neutral' }]);
  c.frame([0, 0, 2.6], { yaw: PI - 0.5, d: 4.4, h: 1.5, up: 0.3, f: 46, drop: 0.1, to: { d: 3.9 } });
  big(c, 'QUARTA • 15:00', 'gold', 0.1, tE);
  if (reach) { c.sfx('whoosh', tE, 0.3); }
};

SHOTS.s07 = (c) => {
  const t = c.t; lib(c); const tH = c.at('Hélio?'); deskBook(c);
  c.track('lia', [{ t: 0, p: LIA, ry: PI, a: 'idle', e2: 'neutral' }, { t: 0.6, p: LIA, ry: PI / 2 - 0.6, a: t < tH ? 'idle' : 'talk', e2: 'surprised' }]);
  c.track('helio', [{ t: 0, p: HEL, ry: PI, a: 'idle', e2: 'neutral' }, { t: 0.9, p: HEL, ry: -PI / 2 + 0.6, a: 'idle', e2: t < tH + 0.6 ? 'neutral' : 'surprised' }]);
  if (t < tH - 0.15) c.frame([0, 0, 2.95], { yaw: 0, d: 4.2, h: 1.8, up: 0.2, f: 46, to: { d: 3.8 } });
  else { c.frame(HEL, { yaw: -0.35, d: 2.9, h: 1.8, up: 0.2, f: 46, t0: tH - 0.15 }); c.bubble(c.CH.lia, 'Hélio? Da escola, em 1962?', tH - 0.1, c.dur); c.sfx('dramatic', tH, 0.45); }
};

// lembrança: sala de aula em 1962
SHOTS.s08 = (c) => {
  const t = c.t; c.env('classroom', {}); const tE = c.at('emprestou'); const tF = c.at('com uma flor'); c.sfx('swoosh', 0, 0.5);
  const give = t > tE;
  c.track('helioJ', [{ t: 0, p: [0.55, 0, 0.6], ry: -PI / 2 + 0.5, a: give ? 'idle' : 'hold', e2: 'worried', hold: give ? null : 'book' }]);
  c.track('liaJ', [{ t: 0, p: [-0.55, 0, 0.6], ry: PI / 2 - 0.5, a: give ? 'hold' : 'idle', e2: give ? 'happy' : 'neutral', hold: give ? 'book' : null }]);
  c.frame([0, 0, 0.6], { yaw: 0.1, d: 4.4, h: 1.3, up: 0.3, f: 46, drop: 0.15, to: { d: 3.9 } });
  sepia(c, '1962');
  if (t > tF - 0.3) { openBook(c, tF - 0.3, rose(), { rot: 12, old: true }); c.sfx('twinkle', tF, 0.4); }
};

SHOTS.s09 = (c) => {
  const t = c.t; const tA = c.at('antes de devolver'); const op = ease.io(prog(t, 0.1, 0.7));
  c.env('classroom', { door: op });
  c.track('liaJ', [{ t: 0, p: [6.9, 0, 2.3], ry: -PI / 2 + 0.5, a: 'wave', e2: 'sad', hold: 'suitcase' }]);
  c.track('helioJ', [{ t: 0, p: [5.6, 0, 2.4], ry: PI / 2 - 0.5, a: 'idle', e2: 'sad' }]);
  c.frame([6.4, 0, 2.35], { yaw: -0.4, d: 3.6, h: 1.3, up: 0.3, f: 46, drop: 0.15, to: { d: 3.1 } });
  sepia(c, '1962');
  big(c, 'ELA SE MUDOU', 'red', tA - 0.2, c.dur, 1450);
};

SHOTS.s10 = (c) => {
  const t = c.t; lib(c); const tB = c.at('abriu a bolsa'); const tV = c.at('livro velhinho'); const tD = c.at('vim devolver'); deskBook(c);
  const hug = t > c.dur - 1.2;
  c.track('lia', [{ t: 0, p: hug ? [0.55, 0, 3.4] : LIA, ry: hug ? -PI / 2 : PI / 2 - 0.6, a: hug ? 'hug' : (t < tV ? 'lookdown' : 'hold'), e2: hug ? 'happy' : (t < tD ? 'smirk' : 'cry'), hold: hug ? null : (t < tV ? 'bag' : 'book') }]);
  c.track('helio', [{ t: 0, p: hug ? [-0.25, 0, 3.4] : HEL, ry: hug ? PI / 2 : -PI / 2 + 0.6, a: hug ? 'hug' : 'idle', e2: t < tV ? 'surprised' : 'cry' }]);
  c.track('marina', [{ t: 0, p: MAR, ry: 0, a: 'idle', e2: t < tD ? 'surprised' : 'cry' }]);
  if (hug) c.frame([0.15, 0, 3.4], { yaw: 0.25, d: 3.4, h: 1.55, up: 0.3, f: 48, drop: 0.2 });
  else if (t < tD - 0.2) { c.frame(LIA, { yaw: 0.35, d: 3.0, h: 1.8, up: 0.2, f: 46, to: { d: 2.8 } }); if (t > tV - 0.2) openBook(c, tV - 0.2, rose(1, true), { rot: 12, old: true }); }
  else { c.frame(HEL, { yaw: -0.35, d: 2.9, h: 1.8, up: 0.2, f: 46, t0: tD - 0.2 }); openBook(c, tV - 0.2, rose(1, true), { rot: 12, old: true, note: 'Vim devolver, Hélio.' }); c.sfx('aww', tD, 0.4); }
  if (t > tB && t < tB + 0.2) c.sfx('pop', tB, 0.3);
  c.state.fade = prog(t, c.dur - 0.35, c.dur);
};
