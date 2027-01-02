// Cenário "galapagos": Vila Galápago numa baía das Ilhas Galápagos (longo "recomeçar em Galápagos").
//  - TERRENO: vila plana y=GAL_Y0 (1,0) de z −18 até +18; praia de z 18 a 27 (mar y=0 em z≈26,3; areia clara no meio, pedra de lava preta nas pontas).
//    Altura em GAL_H(x,z). Atrás (−z) o chão sobe devagar até o VULCÃO (cratera em GAL_VOLC (−40,·,−260), ~110 m acima).
//    MORRO VERDE (lugar seguro) em GAL_HILL (−34,·,−16), ~9 m, com bandeira. Mato verde (garúa) no alto, cinza/seco embaixo.
//  - BERÇÁRIO DAS TARTARUGAS em GAL_NUR (34,·,−20): curral de pedra (raio 7, portão pra −x), telhado de sombra, poça d'água.
//  - LAVA: p.lava 0..1 = quanto do rio de lava já desceu pelo caminho GAL_PATH (da cratera até z≈−2, passando POR CIMA do berçário);
//    p.cool 0..1 (lava esfria e vira pedra preta), p.erupt 0..1 (brilho, chafariz e coluna de fumaça na cratera), p.ash 0..1 (cinza caindo).
//    GAL_LAVAAT(k) = ponto [x,y,z] do caminho em k 0..1 (frente da lava = GAL_LAVAAT(p.lava)).
//  - VILA: casas de madeira com telhado de zinco em GAL_HOUSES (porta pra +z local); placa em GAL_SIGN (p.sign 'LINHA|LINHA' ou false).
//  - BICHOS: p.torts [{x,z,y?,ry,s (0,7 gigante; 0,12 filhote),walk,head (0 escondida..1 esticada),shell (cor)}] até 60;
//    p.igu (iguanas-marinhas pretas nas pedras da praia, padrão true), p.lions (leões-marinhos na areia, padrão true),
//    p.boobies [[x,z,ry,dance]] (atobás-de-pé-azul), p.peng [[x,z,ry]] (pinguins), p.carry [[x,z,ry,y?]] macas de lona (2 varas de 3,2 m).
//  - Clima: p.tod 'day'|'dawn'|'dusk'|'night'|'gray', p.mist (garúa), p.lamp, p.stars, p.more (mais casas), p.garden (hortas).
import * as T from 'three';
export const GAL_Y0 = 1.0;
export const GAL_VOLC = [-40, -260];
export const GAL_HILL = [-34, -16];
export const GAL_NUR = [34, -20];
export const GAL_SIGN = [-6, 14];
export const GAL_HOUSES = [[-14, 4, 0.1], [-4, 2, -0.05], [6, 3, 0.08], [15, 5, -0.12], [-20, -8, 0.25], [12, -9, -0.2]];
export const GAL_MORE = [[-26, 6, 0.3], [22, -3, -0.3], [-10, -12, 0.1], [2, -14, 0]];
const PATH = [[-27, -238], [-14, -200], [0, -160], [16, -118], [28, -80], [34, -50], [35, -30], [34, -18], [32, -8], [30, -2]];
export const GAL_H = (x, z) => {
  let y = GAL_Y0;
  if (z > 18) y = GAL_Y0 - (z - 18) * 0.12;
  if (z > 60) y = GAL_Y0 - 42 * 0.12 - (z - 60) * 0.03;
  if (z < -18) y += (-18 - z) * 0.07;
  y += 9 * Math.exp(-(((x - GAL_HILL[0]) ** 2) + ((z - GAL_HILL[1]) ** 2)) / (2 * 11 * 11));
  { const d = Math.hypot(x - GAL_VOLC[0], z - GAL_VOLC[1]); if (d < 160) y += 110 * Math.max(0, 1 - d / 160) ** 1.3 - (d < 20 ? (20 - d) * 1.4 : 0); }
  const ax = Math.abs(x); if (ax > 80 && z < 18) y += (ax - 80) * 0.18;
  return y;
};
// caminho da lava, amostrado a cada ~1 m
const PTS = (() => { const o = []; for (let i = 0; i < PATH.length - 1; i++) { const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1]; const n = Math.ceil(Math.hypot(bx - ax, bz - az)); for (let k = 0; k < n; k++) o.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); } o.push(PATH[PATH.length - 1]); return o; })();
export const GAL_LAVAAT = (k) => { const i = Math.max(0, Math.min(PTS.length - 1, Math.round(k * (PTS.length - 1)))); const [x, z] = PTS[i]; return [x, GAL_H(x, z) + 0.4, z]; };
export function galapagosEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('galapagos', (g) => {
    const R = rng(4242), PI = Math.PI, skyM = sky(g, 2600); g.userData.H = GAL_H;
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    // ===== terreno =====
    const grT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); const r2 = rng(5); for (let i = 0; i < 1500; i++) { const v = 0.78 + r2() * 0.22; x.fillStyle = `rgba(${190 * v | 0},${195 * v | 0},${170 * v | 0},.55)`; x.fillRect(r2() * w, r2() * h, 3, 3); } });
    grT.wrapS = grT.wrapT = T.RepeatWrapping; grT.repeat.set(70, 70);
    const landG = new T.PlaneGeometry(600, 560, 260, 240); landG.rotateX(-PI / 2); landG.translate(0, 0, -90);
    const cols = new Float32Array(landG.attributes.position.count * 3);
    { const a = landG.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = GAL_H(x, z); a.setY(i, y);
        const c = new T.Color(0.62, 0.6, 0.46);                                                // capim seco
        if (y > 5) c.lerp(new T.Color(0.32, 0.55, 0.24), Math.min(1, (y - 5) / 14));            // alto verde (garúa)
        if (Math.hypot(x - GAL_HILL[0], z - GAL_HILL[1]) < 14) c.lerp(new T.Color(0.35, 0.58, 0.26), 0.7);
        if (z > 17) c.set(0.93, 0.88, 0.76); if (z > 17 && Math.abs(x) > 24) c.set(0.2, 0.19, 0.19); if (z > 26) c.set(0.5, 0.48, 0.42); if (z > 31) c.set(0.28, 0.27, 0.26);
        const d = Math.hypot(x - GAL_VOLC[0], z - GAL_VOLC[1]); if (d < 90) c.lerp(new T.Color(0.24, 0.22, 0.22), Math.min(1, (90 - d) / 40));
        cols.set([c.r, c.g, c.b], i * 3); } landG.computeVertexNormals(); }
    landG.setAttribute('color', new T.BufferAttribute(cols, 3)); g.add(new T.Mesh(landG, new T.MeshLambertMaterial({ map: grT, vertexColors: true })));
    // pedras de lava preta na praia e no mar raso
    const rockM = new T.MeshLambertMaterial({ color: 0x2a2828, flatShading: true }); const shoreRocks = [];
    for (let i = 0; i < 200; i++) { const x = -90 + R() * 180, z = 16 + R() * 30; if (Math.abs(x) < 22 && z < 30) continue; if (Math.hypot(x + 30, z - 20.5) < 4 || Math.hypot(x - 28.5, z - 20.3) < 4) continue; const s = 0.4 + R() * 1.3; const m = new T.Mesh(new T.IcosahedronGeometry(s, 0), rockM); m.position.set(x, GAL_H(x, z) + s * 0.15, z); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.55; g.add(m); shoreRocks.push(m); }
    // campo de lava antiga (cinza escuro) espalhado na encosta
    for (let i = 0; i < 45; i++) { const x = -70 + R() * 150, z = -200 + R() * 150; const s = 0.8 + R() * 1.6; const m = new T.Mesh(new T.IcosahedronGeometry(s, 0), rockM); m.position.set(x, GAL_H(x, z) + s * 0.1, z); m.scale.y = 0.4; g.add(m); }
    // ===== plantas: cacto-árvore (Opuntia), palo santo, scalesia =====
    const cactM = lam(0x5a9a44), padM = lam(0x6aaa4a), trunkM = lam(0x8a7a5a), pals = lam(0xb8b2a6);
    const mkCactus = (x, z, s) => { const q = new T.Group(); q.position.set(x, GAL_H(x, z), z); q.scale.setScalar(s); g.add(q); cyl(q, 0.22, 0.3, 2.6, trunkM, 0, 1.3, 0, 8);
      for (let k = 0; k < 9; k++) { const a = k * 2.4, r = 0.3 + (k % 3) * 0.35; const pd = new T.Mesh(new T.SphereGeometry(0.42, 10, 6), k % 2 ? cactM : padM); pd.scale.set(1, 1.25, 0.28); pd.position.set(Math.cos(a) * r, 2.6 + (k % 4) * 0.38, Math.sin(a) * r); pd.rotation.set(0, a, (k % 3 - 1) * 0.5); q.add(pd); } return q; };
    const mkPalo = (x, z, s) => { const q = new T.Group(); q.position.set(x, GAL_H(x, z), z); q.scale.setScalar(s); g.add(q); cyl(q, 0.1, 0.16, 2.2, pals, 0, 1.1, 0, 6);
      for (let k = 0; k < 5; k++) { const a = k * 1.3; cyl(q, 0.04, 0.07, 1.6, pals, Math.cos(a) * 0.5, 2.5, Math.sin(a) * 0.5, 5, [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]); } return q; };
    const mkScal = (x, z, s) => { const q = new T.Group(); q.position.set(x, GAL_H(x, z), z); q.scale.setScalar(s); g.add(q); cyl(q, 0.18, 0.26, 3.4, trunkM, 0, 1.7, 0, 7); const top = new T.Mesh(new T.SphereGeometry(1.6, 10, 7), lam(0x3f7a34)); top.scale.y = 0.6; top.position.y = 3.6; q.add(top); return q; };
    for (let i = 0; i < 70; i++) { const x = -75 + R() * 150, z = -70 + R() * 86; if (Math.abs(x) < 28 && z > -20 && z < 18) continue; if (Math.hypot(x - GAL_NUR[0], z - GAL_NUR[1]) < 10) continue; if (Math.abs(x - 33) < 6 && z > -60) continue; (i % 3 ? mkPalo : mkCactus)(x, z, 0.8 + R() * 0.6); }
    for (const [x, z] of [[-30, 12], [26, 12], [-24, -14], [20, -14], [-38, 2], [40, 4]]) mkCactus(x, z, 1.1);
    for (let i = 0; i < 40; i++) { const a = PI + R() * PI, r = 13 + R() * 8; const x = GAL_HILL[0] + Math.cos(a) * r, z = GAL_HILL[1] + Math.sin(a) * r; mkScal(x, z, 0.8 + R() * 0.5); }
    for (let i = 0; i < 90; i++) { const x = -90 + R() * 180, z = -140 + R() * 60; mkScal(x, z, 1 + R()); }
    // ===== vila =====
    const woodC = [0xe8c99a, 0x9ad0c2, 0xf2a65a, 0xc9d99a, 0xe0a0a0, 0xa8c8e8];
    const mkHouse = (i) => { const h = new T.Group(); box(h, 4.4, 2.6, 3.6, woodC[i % 6], 0, 1.3 + 0.3, 0); box(h, 4.8, 0.3, 4.0, 0x6a5a4a, 0, 0.15, 0);
      const r1 = box(h, 5.0, 0.12, 2.3, 0xb8c0c8, 0, 3.35, -0.95, [0.5, 0, 0]); const r2 = box(h, 5.0, 0.12, 2.3, 0xa8b0b8, 0, 3.35, 0.95, [-0.5, 0, 0]);
      box(h, 0.9, 1.7, 0.1, 0x6b4423, 0, 1.15, 1.82); const w = box(h, 0.9, 0.7, 0.08, basic(0x3a4a5a), 1.4, 1.9, 1.83); const w2 = box(h, 0.9, 0.7, 0.08, basic(0x3a4a5a), -1.4, 1.9, 1.83);
      h.userData = { win: [w, w2] }; return h; };
    const houses = GAL_HOUSES.map(([x, z, ry], i) => { const h = mkHouse(i); h.position.set(x, GAL_H(x, z), z); h.rotation.y = ry; g.add(h); return h; });
    const more = GAL_MORE.map(([x, z, ry], i) => { const h = mkHouse(i + 2); h.position.set(x, GAL_H(x, z), z); h.rotation.y = ry; g.add(h); return h; });
    // hortas
    const garden = new T.Group(); g.add(garden); for (let k = 0; k < 4; k++) { const x = -36 + k * 4.5, z = -4; box(garden, 3.2, 0.3, 6, 0x5a3a22, x, GAL_H(x, z) + 0.15, z); for (let j = 0; j < 8; j++) { const q = new T.Mesh(new T.SphereGeometry(0.3, 8, 6), lam(0x4a9a3a)); q.position.set(x + (j % 2 - 0.5) * 1.4, GAL_H(x, z) + 0.45, z - 2.4 + (j >> 1) * 1.6); garden.add(q); } }
    // placa
    const signC = document.createElement('canvas'); signC.width = 512; signC.height = 256; const signX = signC.getContext('2d'); const signTex = new T.CanvasTexture(signC); signTex.colorSpace = T.SRGBColorSpace;
    const sign = new T.Group(); sign.position.set(GAL_SIGN[0], GAL_H(...GAL_SIGN), GAL_SIGN[1]); g.add(sign); for (const s of [-1, 1]) cyl(sign, 0.07, 0.07, 2.4, 0x5a3a1c, s * 1.1, 1.2, 0, 6);
    const signP = new T.Mesh(new T.PlaneGeometry(2.6, 1.3), new T.MeshLambertMaterial({ map: signTex })); signP.position.set(0, 1.9, 0.05); sign.add(signP); box(sign, 2.7, 1.4, 0.06, 0x5a3a1c, 0, 1.9, 0);
    let signTxt = null; const drawSign = (txt) => { if (txt === signTxt) return; signTxt = txt; signX.fillStyle = '#f2e6c8'; signX.fillRect(0, 0, 512, 256); signX.fillStyle = '#7a2a1a'; signX.textAlign = 'center'; const L = String(txt || '').split('|'); const fs = L.length > 2 ? 32 : 38, sp = L.length > 2 ? 48 : 58; signX.font = `900 ${fs}px Inter, sans-serif`; L.forEach((l, i) => signX.fillText(l, 256, 128 - (L.length - 1) * sp / 2 + i * sp + 12)); signTex.needsUpdate = true; };
    // bandeira no Morro Verde
    { const [x, z] = GAL_HILL; const y = GAL_H(x, z); cyl(g, 0.08, 0.08, 5, 0x5a3a1c, x + 3, y + 2.4, z - 2, 6); const fl = new T.Mesh(new T.PlaneGeometry(1.8, 1.1), new T.MeshLambertMaterial({ color: 0x2a9d2a, side: T.DoubleSide })); fl.position.set(x + 3.9, y + 4.3, z - 2); g.add(fl); g.userData.flag = fl; }
    // ===== berçário =====
    const nur = new T.Group(); nur.position.set(GAL_NUR[0], GAL_H(...GAL_NUR), GAL_NUR[1]); g.add(nur); const stM = new T.MeshLambertMaterial({ color: 0x4a4644, flatShading: true });
    for (let i = 0; i < 44; i++) { const a = i / 44 * PI * 2; if (Math.abs(a - PI) < 0.32) continue; for (let r = 0; r < 2; r++) { const m = new T.Mesh(new T.IcosahedronGeometry(0.42, 0), stM); m.position.set(Math.cos(a) * 7, 0.3 + r * 0.5, Math.sin(a) * 7); m.scale.set(1, 0.8, 1); nur.add(m); } }
    for (const [x, z] of [[2, -3], [5, -3], [2, 0], [5, 0]]) cyl(nur, 0.08, 0.08, 2.2, 0x6b4423, x, 1.1, z, 6); box(nur, 4, 0.1, 4, 0xc8b070, 3.5, 2.2, -1.5);
    const pond = new T.Mesh(new T.CircleGeometry(1.8, 18), new T.MeshLambertMaterial({ color: 0x5a8a8a })); pond.rotation.x = -PI / 2; pond.position.set(-2.5, 0.04, 2.5); nur.add(pond);
    const nurSign = new T.Mesh(new T.PlaneGeometry(2.4, 0.6), new T.MeshBasicMaterial({ map: cvs(256, 64, (x, w, h) => { x.fillStyle = '#f2e6c8'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a6a2a'; x.font = '900 30px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('BERÇÁRIO 🐢', w / 2, 43); }) }));
    nurSign.position.set(-7.2, 1.5, 0); nurSign.rotation.y = -PI / 2; nur.add(nurSign); cyl(nur, 0.05, 0.05, 1.5, 0x5a3a1c, -7.2, 0.75, 0.9, 5); cyl(nur, 0.05, 0.05, 1.5, 0x5a3a1c, -7.2, 0.75, -0.9, 5);
    const nurBurnt = new T.Group(); nur.add(nurBurnt); for (let i = 0; i < 20; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(0.5 + R() * 0.6, 0), rockM); m.position.set((R() - 0.5) * 12, 0.2, (R() - 0.5) * 12); m.scale.y = 0.5; nurBurnt.add(m); }
    // ===== tartarugas =====
    const shellT = cvs(256, 128, (x, w, h) => { x.fillStyle = '#5a5040'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2e2820'; x.lineWidth = 5;
      for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) { const cx = k * 32 + (r % 2) * 16, cy = r * 34 + 10; x.beginPath(); for (let j = 0; j < 6; j++) { const a = j / 6 * PI * 2; x.lineTo(cx + Math.cos(a) * 17, cy + Math.sin(a) * 15); } x.closePath(); x.stroke(); } });
    const skinM = lam(0x6e6a5a), eyeM = basic(0x111111);
    const mkTort = () => { const q = new T.Group(); const body = new T.Group(); q.add(body);
      const sh = new T.Mesh(new T.SphereGeometry(1, 20, 12, 0, PI * 2, 0, PI / 2), new T.MeshLambertMaterial({ map: shellT })); sh.scale.set(0.82, 0.78, 1.0); sh.position.y = 0.32; body.add(sh);
      const rim = new T.Mesh(new T.CylinderGeometry(0.84, 0.8, 0.14, 20), lam(0x3e3628)); rim.scale.z = 1.22; rim.position.y = 0.3; body.add(rim);
      const legs = []; for (const [lx, lz] of [[0.55, 0.62], [-0.55, 0.62], [0.55, -0.6], [-0.55, -0.6]]) { const lg = new T.Group(); lg.position.set(lx, 0.34, lz); body.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.15, 0.18, 0.36, 8), skinM); m.position.y = -0.18; lg.add(m); legs.push(lg); }
      const neck = new T.Group(); neck.position.set(0, 0.42, 0.85); body.add(neck); const nk = new T.Mesh(new T.CylinderGeometry(0.11, 0.13, 0.6, 8), skinM); nk.rotation.x = PI / 2 - 0.5; nk.position.set(0, 0.12, 0.22); neck.add(nk);
      const head = new T.Group(); head.position.set(0, 0.28, 0.5); neck.add(head); const hd = new T.Mesh(new T.SphereGeometry(0.17, 12, 8), skinM); hd.scale.set(0.9, 0.8, 1.3); head.add(hd);
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.035, 6, 4), eyeM); e.position.set(s * 0.12, 0.05, 0.08); head.add(e); }
      const mouth = box(head, 0.18, 0.02, 0.02, 0x2a2420, 0, -0.05, 0.2);
      q.userData = { body, sh, legs, neck }; q.visible = false; g.add(q); return q; };
    const torts = Array.from({ length: 60 }, mkTort);
    // ===== iguanas-marinhas, leões-marinhos, atobás, pinguins =====
    const iguM = lam(0x22201e), iguR = lam(0x7a3a2a);
    const igu = new T.Group(); g.add(igu);
    const hero = new T.Mesh(new T.IcosahedronGeometry(1.6, 0), rockM); hero.scale.set(1.4, 0.3, 1.0); hero.position.set(-30, GAL_H(-30, 20.5) + 0.05, 20.5);
    for (let i = 0; i < 30; i++) { const H0 = i < 6; const x = H0 ? -31.2 + (i % 3) * 1.1 : (i % 2 ? 1 : -1) * (25 + R() * 30), z = H0 ? 20 + (i >> 1) % 2 * 1.0 + (i % 2) * 0.3 : 18 + R() * 8; const q = new T.Group(); q.position.set(x, GAL_H(x, z) + (H0 ? 0.2 : 0.35), z); q.rotation.y = H0 ? 1.2 + i * 0.9 : R() * 6; q.scale.setScalar(1.8); igu.add(q);
      const b = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), i % 4 ? iguM : iguR); b.scale.set(0.7, 0.5, 1.6); q.add(b); const tl = new T.Mesh(new T.ConeGeometry(0.08, 0.9, 6), iguM); tl.rotation.x = -PI / 2; tl.position.z = -0.7; q.add(tl);
      const h = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), iguM); h.position.set(0, 0.05, 0.38); q.add(h); for (let k = 0; k < 5; k++) box(q, 0.02, 0.06, 0.05, 0x5a5048, 0, 0.12, 0.25 - k * 0.1); }
    const lions = new T.Group(); g.add(lions); const lionM = lam(0x7a6450);
    for (const [x, z, ry] of [[6, 22, 0.4], [9, 23, -0.8], [-10, 21.5, 1.2], [-13, 23, 2.4], [15, 24, 0.2]]) { const q = new T.Group(); q.position.set(x, GAL_H(x, z) + 0.2, z); q.rotation.y = ry; lions.add(q); const b = new T.Mesh(new T.SphereGeometry(0.4, 12, 8), lionM); b.scale.set(0.8, 0.6, 2.2); q.add(b); const h = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), lionM); h.position.set(0, 0.25, 0.9); q.add(h); box(q, 0.9, 0.05, 0.3, lionM, 0, -0.12, -0.8); }
    const boobM = lam(0xf4f0e8), boobW = lam(0x7a5a40), footM = lam(0x38b8e8);
    const mkBooby = () => { const q = new T.Group(); const b = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), boobM); b.scale.set(0.9, 1.2, 1.1); b.position.y = 0.42; q.add(b);
      for (const s of [-1, 1]) box(q, 0.05, 0.28, 0.3, boobW, s * 0.18, 0.45, -0.03); const h = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), boobM); h.position.set(0, 0.7, 0.05); q.add(h);
      const bk = new T.Mesh(new T.ConeGeometry(0.04, 0.2, 6), lam(0x6a8aa0)); bk.rotation.x = PI / 2; bk.position.set(0, 0.68, 0.22); q.add(bk); for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.02, 6, 4), eyeM); e.position.set(s * 0.06, 0.74, 0.13); q.add(e); }
      const feet = []; for (const s of [-1, 1]) { const f = new T.Group(); f.position.set(s * 0.08, 0.22, 0); q.add(f); box(f, 0.03, 0.22, 0.03, footM, 0, -0.11, 0); box(f, 0.12, 0.03, 0.16, footM, 0, -0.22, 0.04); feet.push(f); } q.userData.feet = feet; q.visible = false; g.add(q); return q; };
    const boobies = Array.from({ length: 8 }, mkBooby);
    const mkPeng = () => { const q = new T.Group(); const b = new T.Mesh(new T.CapsuleGeometry(0.13, 0.22, 4, 10), lam(0x1a1a22)); b.position.y = 0.26; q.add(b); const f = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), lam(0xf4f4f0)); f.scale.set(0.9, 1.4, 0.6); f.position.set(0, 0.24, 0.07); q.add(f);
      const bk = new T.Mesh(new T.ConeGeometry(0.03, 0.1, 6), lam(0x2a2a2a)); bk.rotation.x = PI / 2; bk.position.set(0, 0.44, 0.13); q.add(bk); q.visible = false; g.add(q); return q; };
    const pengs = Array.from({ length: 6 }, mkPeng);
    // ===== macas =====
    const mkCarry = () => { const q = new T.Group(); for (const s of [-1, 1]) cyl(q, 0.04, 0.04, 3.4, 0x8a6a44, s * 0.45, 0, 0, 6, [PI / 2, 0, 0]); const cl = new T.Mesh(new T.PlaneGeometry(0.9, 1.7), new T.MeshLambertMaterial({ color: 0xd8c8a0, side: T.DoubleSide })); cl.rotation.x = -PI / 2; cl.position.y = -0.03; q.add(cl); q.visible = false; g.add(q); return q; };
    const carries = Array.from({ length: 8 }, mkCarry);
    // ===== lava =====
    const lavaT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#ff7a1a'; x.fillRect(0, 0, w, h); const r2 = rng(9); x.fillStyle = '#2a1a14'; for (let i = 0; i < 70; i++) { x.beginPath(); const cx = r2() * w, cy = r2() * h, r = 8 + r2() * 26; for (let j = 0; j < 7; j++) { const a = j / 7 * PI * 2; x.lineTo(cx + Math.cos(a) * r * (0.7 + r2() * 0.5), cy + Math.sin(a) * r * (0.7 + r2() * 0.5)); } x.closePath(); x.fill(); } x.fillStyle = 'rgba(255,230,120,.8)'; for (let i = 0; i < 160; i++) x.fillRect(r2() * w, r2() * h, 3, 3); });
    lavaT.wrapS = lavaT.wrapT = T.RepeatWrapping;
    const coolT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#2c2826'; x.fillRect(0, 0, w, h); const r2 = rng(11); for (let i = 0; i < 90; i++) { x.fillStyle = r2() < 0.5 ? '#1a1716' : '#3e3936'; x.beginPath(); const cx = r2() * w, cy = r2() * h, r = 6 + r2() * 22; for (let j = 0; j < 6; j++) { const a = j / 6 * PI * 2; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill(); } }); coolT.wrapS = coolT.wrapT = T.RepeatWrapping;
    const NP = PTS.length, lavaG = new T.BufferGeometry(); const lp = new Float32Array(NP * 3 * 3), luv = new Float32Array(NP * 3 * 2); const idx = [];
    for (let i = 0; i < NP; i++) { const [x, z] = PTS[i]; const [nx, nz] = PTS[Math.min(NP - 1, i + 1)], [px, pz] = PTS[Math.max(0, i - 1)]; let dx = nx - px, dz = nz - pz; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
      const w = 3.2 + 1.4 * Math.sin(i * 0.13) + (i > NP - 30 ? 1.5 : 0); const pts3 = [[x - dz * w, z + dx * w], [x, z], [x + dz * w, z - dx * w]];
      pts3.forEach(([a, b], k) => { lp.set([a, GAL_H(a, b) + (k === 1 ? 0.55 : 0.25), b], (i * 3 + k) * 3); luv.set([k * 0.5, i / 8], (i * 3 + k) * 2); });
      if (i < NP - 1) for (let k = 0; k < 2; k++) { const a = i * 3 + k, b = a + 1, c = a + 3, d = a + 4; idx.push(a, c, b, b, c, d); } }
    lavaG.setAttribute('position', new T.BufferAttribute(lp, 3)); lavaG.setAttribute('uv', new T.BufferAttribute(luv, 2)); lavaG.setIndex(idx); lavaG.computeVertexNormals();
    const lavaM = new T.MeshBasicMaterial({ map: lavaT, side: T.DoubleSide }); const lava = new T.Mesh(lavaG, lavaM); lava.frustumCulled = false; g.add(lava);
    const front = new T.Mesh(new T.SphereGeometry(3.6, 14, 8, 0, PI * 2, 0, PI / 2), lavaM); front.scale.y = 0.35; g.add(front);
    const fireS = []; for (let i = 0; i < 40; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xffa040, blending: T.AdditiveBlending })); s.visible = false; g.add(s); fireS.push([s, R(), R()]); }
    const smokeS = []; for (let i = 0; i < 46; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0x4a4444 })); s.visible = false; g.add(s); smokeS.push([s, R(), R()]); }
    const lavaL = new T.PointLight(0xff6a20, 0, 40, 1.3); g.add(lavaL); const craterL = new T.PointLight(0xff5a10, 0, 400, 1.0); craterL.position.set(GAL_VOLC[0], GAL_H(...GAL_VOLC) + 30, GAL_VOLC[1] + 30); g.add(craterL);
    const crGlow = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xff6a20, blending: T.AdditiveBlending })); crGlow.position.set(GAL_VOLC[0], GAL_H(GAL_VOLC[0] + 20, GAL_VOLC[1]) + 6, GAL_VOLC[1]); crGlow.scale.setScalar(70); g.add(crGlow);
    const ashP = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { ashP[i * 3] = (R() - 0.5) * 120; ashP[i * 3 + 1] = R() * 40; ashP[i * 3 + 2] = (R() - 0.5) * 120; }
    const ashG = new T.BufferGeometry(); ashG.setAttribute('position', new T.BufferAttribute(ashP, 3)); const ash = new T.Points(ashG, new T.PointsMaterial({ color: 0x6a6462, size: 0.18 })); ash.frustumCulled = false; g.add(ash);
    const mistS = []; for (let i = 0; i < 30; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xe8eef0 })); const x = -60 + R() * 120, z = -150 + R() * 100; s.position.set(x, GAL_H(x, z) + 6 + R() * 6, z); s.scale.setScalar(30 + R() * 30); s.visible = false; g.add(s); mistS.push(s); }
    // ===== mar =====
    const seaG = new T.PlaneGeometry(2400, 2000, 140, 100); seaG.rotateX(-PI / 2); seaG.translate(0, 0, 700); const sea0 = seaG.attributes.position.array.slice();
    const seaM = new T.MeshPhongMaterial({ color: 0x1f8ab0, shininess: 60, transparent: true, opacity: 0.9, specular: 0x88aacc }); const sea = new T.Mesh(seaG, seaM); g.add(sea);
    const foamM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }); const foam = new T.Mesh(new T.PlaneGeometry(400, 1.2), foamM); foam.rotation.x = -PI / 2; foam.position.set(0, 0.05, 26.3); g.add(foam);
    // estrelas
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2000; stp[i * 3 + 1] = Math.sin(e) * 2000; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2000; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    return { bg: 0xcfe6f2, fog: [0xcfe6f2, 300, 1800], hemi: [0xf0f6ff, 0x8a8a6a, 1.0], sun: [0xfff2dc, 0.95, [60, 90, 80]], far: 3200,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', gr = tod === 'gray';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : gr ? 0x6a7280 : 0x2a80d8, hor = ni ? 0x161a30 : du ? 0xf0a070 : da ? 0xf8c8a8 : gr ? 0xb0b6bc : 0xd8ecf6;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x161a30, 200, 1500] : gr ? [0xb0b6bc, 120, 900] : [hor, 300, 1800];
        this.hemi = ni ? [0x7a8ec0, 0x2a3050, 0.55] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : gr ? [0xd0d4da, 0x707468, 0.95] : [0xf0f6ff, 0x8a8a6a, 1.0];
        this.sun = ni ? [0x9ab4ff, 0.25, [-30, 60, 40]] : du ? [0xff9a50, 0.8, [-120, 30, 60]] : da ? [0xffb880, 0.8, [120, 25, 80]] : gr ? [0xe0e4ea, 0.4, [40, 80, 60]] : [0xfff4e0, 0.95, [60, 90, 80]];
        // mar
        const wv = p.waves ?? 0.25; { const a = seaG.attributes.position; for (let i = 0; i < a.count; i++) { const x = sea0[i * 3], z = sea0[i * 3 + 2]; a.setY(i, Math.sin(x * 0.07 + t * 1.3) * 0.24 * wv + Math.sin(z * 0.11 - t * 1.7) * 0.3 * wv); } a.needsUpdate = true; seaG.computeVertexNormals(); }
        seaM.color.set(ni ? 0x0c2a44 : du ? 0x3a6a8a : gr ? 0x4a7488 : 0x1f8ab0); foam.position.z = 26.3 + Math.sin(t * 1.2) * 0.4; foamM.opacity = 0.5 + 0.3 * Math.sin(t * 2);
        // vila
        const lampOn = p.lamp ?? (ni || du ? 1 : 0); [...houses, ...more].forEach(h => h.userData.win.forEach(w => w.material.color.set(lampOn ? 0xffd27a : 0x3a4a5a)));
        const vl = p.vila !== false; houses.forEach(h => h.visible = vl); more.forEach(h => h.visible = vl && !!p.more); garden.visible = vl && p.garden !== false;
        drawSign(p.sign || 'VULCÃO ACORDOU?|TARTARUGA SAI PRIMEIRO!'); sign.visible = vl && p.sign !== false;
        g.userData.flag.rotation.y = Math.sin(t * 2) * 0.3;
        // lava
        const lv = p.lava || 0, cool = p.cool || 0; const n = Math.max(0, Math.round(lv * (NP - 1)));
        lava.visible = n > 1; lavaG.setDrawRange(0, Math.max(0, n - 1) * 12); lavaT.offset.y = -t * 0.08 * (1 - cool);
        if (cool > 0.5) { lavaM.map = coolT; lavaM.color.setRGB(1, 1, 1); } else { lavaM.map = lavaT; const k = 1 - cool * 1.2; lavaM.color.setRGB(k, k, k); }
        const F = GAL_LAVAAT(lv); front.visible = n > 1 && lv < 0.999; front.position.set(F[0], F[1] - 0.3, F[2]);
        lavaL.intensity = n > 1 ? 6 * (1 - cool) : 0; lavaL.position.set(F[0], F[1] + 4, F[2]);
        fireS.forEach(([s, r1, r2], i) => { const on = n > 1 && cool < 0.5; s.visible = on; if (!on) return; const k = Math.max(0, lv - r1 * 0.12); const P = GAL_LAVAAT(k); const u = (t * 0.6 + r2) % 1; s.position.set(P[0] + (r2 - 0.5) * 6, P[1] + u * 3, P[2] + (r1 - 0.5) * 4); s.scale.setScalar(1.5 + u * 2); s.material.opacity = (1 - u) * 0.55; });
        const nb = lv > 0.95 && cool > 0.3; nurBurnt.visible = nb;
        // erupção
        const er = p.erupt || 0; craterL.intensity = er * 3; crGlow.visible = er > 0.02; crGlow.material.opacity = er * (0.8 + 0.2 * Math.sin(t * 6));
        smokeS.forEach(([s, r1, r2], i) => { const on = er > 0.02; s.visible = on; if (!on) return; const u = (t * 0.05 + r1) % 1; s.position.set(GAL_VOLC[0] + (r2 - 0.5) * 30 + u * 40, GAL_H(GAL_VOLC[0] + 20, GAL_VOLC[1]) + 10 + u * 140, GAL_VOLC[1] + (r1 - 0.5) * 20); s.scale.setScalar(30 + u * 80); s.material.opacity = er * 0.7 * (1 - u * 0.6); s.material.color.set(ni ? 0x3a3030 : 0x5a5454); });
        const ap = p.ash || 0; ash.visible = ap > 0.02; if (ash.visible) { ash.material.opacity = ap; ash.material.transparent = true; const a = ashG.attributes.position; for (let i = 0; i < 1500; i++) { a.setY(i, 40 - ((ashP[i * 3 + 1] + t * 2) % 40)); } a.needsUpdate = true; if (p.ashAt) ash.position.set(p.ashAt[0], GAL_H(...p.ashAt), p.ashAt[1]); }
        mistS.forEach(s => { s.visible = !!p.mist; s.material.opacity = (p.mist || 0) * 0.6; });
        // tartarugas
        const TT = p.torts || []; torts.forEach((q, i) => { const o = TT[i]; q.visible = !!o; if (!o) return; const s = o.s ?? 0.7; q.scale.setScalar(s); const y = o.y ?? GAL_H(o.x, o.z); q.position.set(o.x, y, o.z); q.rotation.set(o.rx || 0, o.ry || 0, 0);
          const u = q.userData; const wk = o.walk ? Math.sin(t * 3 + i) : 0; u.legs.forEach((lg, k) => lg.rotation.x = wk * 0.5 * (k % 3 ? 1 : -1)); u.body.position.y = o.walk ? Math.abs(Math.sin(t * 3 + i)) * 0.03 : 0;
          const hdo = o.head ?? 0.7; u.neck.scale.setScalar(0.35 + 0.65 * hdo); u.neck.position.z = 0.55 + 0.3 * hdo; u.neck.rotation.x = (o.look || 0) * -0.5 + (o.eat ? Math.sin(t * 4) * 0.2 + 0.3 : 0); u.neck.rotation.y = o.turn || 0; u.legs.forEach(lg => lg.visible = hdo > 0.15); });
        igu.visible = p.igu !== false; lions.visible = p.lions !== false;
        const BB = p.boobies || []; boobies.forEach((q, i) => { const o = BB[i]; q.visible = !!o; if (!o) return; const [x, z, ry, dance] = o; q.position.set(x, GAL_H(x, z), z); q.rotation.y = ry || 0; q.userData.feet.forEach((f, k) => { f.rotation.x = dance ? Math.max(0, Math.sin(t * 6 + k * PI)) * -1.2 : 0; }); });
        const PG = p.peng || []; pengs.forEach((q, i) => { const o = PG[i]; q.visible = !!o; if (!o) return; q.position.set(o[0], GAL_H(o[0], o[1]) + 0.1, o[1]); q.rotation.set(0, o[2] || 0, Math.sin(t * 4 + i) * 0.08); });
        const CR = p.carry || []; carries.forEach((q, i) => { const o = CR[i]; q.visible = !!o; if (!o) return; q.position.set(o[0], o[3] ?? GAL_H(o[0], o[1]) + 1.0, o[1]); q.rotation.y = o[2] || 0; });
        stars.visible = ni || !!p.stars;
      } };
  });
}
