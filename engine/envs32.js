// Cenário "salar": Salar de Uyuni (longo "no maior deserto de sal do mundo"). Chão de sal y=0, plano até o horizonte, com hexágonos.
//  - VILA ESPELHO em volta da origem: casas de blocos de sal com teto de palha em SAL_HOUSES [x,z,ry] (porta = +z local, virada pro centro; a 1ª é a do Benício).
//    p.melt 0..1 = casas derretendo (paredes baixam, ficam cinza-molhadas, quinas somem, teto afunda); p.rebuilt = base de pedra + telhado largo ("chapéu") + placa.
//    Braseiro no centro (0,0,0): p.fire 0..1. Varal de carne-de-sol em SAL_RACKS: p.racks 0..1. Lampiões nas portas: p.lamp 0..1 (padrão: noite/tempestade).
//    p.sign = placas "SAL TEM QUE RESPEITAR" nas casas (com rebuilt). p.blocks = pilha de blocos de sal cortados em SAL_CUT.
//  - SALINA: montes de sal (colheita) em SAL_PILES: p.piles 0..1.
//  - MONTINHOS (marcos) da vila até a ilha: SAL_CONES (12, a cada 18 m, eixo x≈0, z −22..−220). p.cones 0..1 quantos aparecem; p.gone = [índices] derretidos;
//    p.stoneCones = viram montinhos de pedra (final). Os montinhos brilham branquinho quando p.wet (de noite pegam a luz da lanterna).
//  - ILHA DO CACTO: morro de pedra em SAL_ISLAND (0,·,−262), raio ~42, até ~16 m de altura, com cactos gigantes. Praia de pedra (chão firme) começa em z≈−224.
//    Horta na ilha em SAL_GARDEN (p.garden 0..1). Abrigo/lona na ilha: p.camp (gente chegando). Altura: SAL_H(x,z) (0 fora da ilha).
//  - LAGOA dos flamingos (água vermelha) em SAL_LAGOA (150,−40) raio 45: p.flam 0..1 = bando (até 160); p.flamSky = bando voando.
//    Flamingo de estimação (Chiclete): p.pet = {x, y, z, ry, walk, s (escala, padrão 1 → ~1,3 m), baby (filhote cinza), head (abaixa o pescoço 0..1)}.
//  - CORDA: p.rope = [[x,y,z], ...]. ÁGUA/ESPELHO: p.wet 0..1 (lâmina d'água que reflete o céu: >0,5 = espelho), p.rain 0..1, p.rainAt [x,z], p.bolt [x,z].
//  - TEMPO: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'pink' (céu rosado), p.stars, p.glare 0..1 (brilho branco forte do meio-dia).
//  - Montanhas/vulcões no horizonte (r≈1500..2200). camera.far = 3000.
// Câmera: fora das casas (>2,8 m do centro de cada uma) e fora dos cactos/rochas da ilha.
import * as T from 'three';
import { Reflector } from '/node_modules/three/examples/jsm/objects/Reflector.js';
export const SAL_HOUSES = [[-9, 9, 2.35], [-13, -1, 1.65], [-9, -11, 0.7], [3, -13.5, -0.25], [12, -7, -1.05], [13, 4, -1.85], [5, 13, -2.75], [-3, 15, 2.95]];
export const SAL_RACKS = [[-3, 6, 0.3], [3.5, 6.5, -0.3]];
export const SAL_PILES = [22, 14];
export const SAL_CUT = [-6, 2];
export const SAL_CONES = Array.from({ length: 12 }, (_, i) => [Math.sin(i * 0.9) * 2.2, -22 - i * 18]);
export const SAL_ISLAND = [0, -262];
export const SAL_GARDEN = [8, -228];
export const SAL_LAGOA = [150, -40];
export const SAL_H = (x, z) => { const dx = x - SAL_ISLAND[0], dz = (z - SAL_ISLAND[1]) * 1.15; const r = Math.hypot(dx, dz); if (r > 44) return 0; const a = Math.atan2(dz, dx);
  const k = Math.max(0, 1 - r / (40 + 4 * Math.sin(a * 3))); return 16 * Math.pow(k, 1.6) + 0.6 * k * Math.sin(x * 0.7) * Math.cos(z * 0.6) + (r < 42 ? 0.35 : 0); };
export function salarEnvs({ cvs, mkEnv, rng, sky, clamp, lerp, lam }) {
  mkEnv('salar', (g) => {
    const R = rng(3232), PI = Math.PI, skyM = sky(g, 2600); g.userData.H = SAL_H; const dm = new T.Object3D();
    const mm = c => (c && c.isMaterial) ? c : lam(c);
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    // ===== CHÃO DE SAL (hexágonos) =====
    const hexT = cvs(512, 512, (x, w, h) => { x.fillStyle = '#f6f4f0'; x.fillRect(0, 0, w, h); const r = 64, hh = r * Math.sqrt(3);
      for (let i = -1; i < 4; i++) for (let j = -1; j < 4; j++) { const cx = i * r * 1.5, cy = j * hh + (i % 2 ? hh / 2 : 0); x.beginPath(); for (let k = 0; k <= 6; k++) { const a = k * PI / 3; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; k ? x.lineTo(px, py) : x.moveTo(px, py); }
        x.strokeStyle = '#d6d0c4'; x.lineWidth = 9; x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.stroke(); } });
    hexT.wrapS = hexT.wrapT = T.RepeatWrapping; hexT.repeat.set(1200, 1200); hexT.anisotropy = 8;
    const ground = new T.Mesh(new T.PlaneGeometry(6000, 6000), new T.MeshLambertMaterial({ map: hexT })); ground.rotation.x = -PI / 2; g.add(ground);
    // espelho (lâmina d'água)
    const refl = new Reflector(new T.PlaneGeometry(6000, 6000), { textureWidth: 1920, textureHeight: 1080, color: 0xb8bec4, clipBias: 0.003 }); refl.rotation.x = -PI / 2; refl.position.y = 0.04; g.add(refl);
    const haze = new T.Mesh(new T.PlaneGeometry(6000, 6000), new T.MeshBasicMaterial({ map: hexT, transparent: true, opacity: 0.2, depthWrite: false })); haze.rotation.x = -PI / 2; haze.position.y = 0.05; g.add(haze);
    // ===== MONTANHAS NO HORIZONTE =====
    const mts = new T.Group(); g.add(mts); for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2 + R() * 0.1, r = 1500 + R() * 700; const h = 60 + R() * 170, w = h * (2.2 + R() * 1.5);
      const m = new T.Mesh(new T.ConeGeometry(w, h, 7), lam([0x8a7a8a, 0x9a8070, 0x7a6a7a, 0xa08a78][i % 4])); m.position.set(Math.cos(a) * r, h / 2 - 2, Math.sin(a) * r); m.rotation.y = R() * 3; mts.add(m);
      if (h > 170) { const s = new T.Mesh(new T.ConeGeometry(w * 0.28, h * 0.28, 7), lam(0xf4f4f8)); s.position.set(m.position.x, h - h * 0.14 - 2, m.position.z); s.rotation.y = m.rotation.y; mts.add(s); } }
    // ===== ILHA DO CACTO =====
    { const G = new T.PlaneGeometry(100, 100, 90, 90); G.rotateX(-PI / 2); G.translate(SAL_ISLAND[0], 0, SAL_ISLAND[1]); const P = G.attributes.position; const col = new Float32Array(P.count * 3); G.setAttribute('color', new T.BufferAttribute(col, 3));
      const cA = new T.Color(0x7a6a5a), cB = new T.Color(0x9a8a72), cC = new T.Color(0x5a5048); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = SAL_H(x, z); P.setY(i, y > 0 ? y : -0.5); const n = Math.sin(x * 0.9) * Math.cos(z * 0.8) + Math.sin(x * 0.3 + z * 0.2); const c = cA.clone().lerp(n > 0 ? cB : cC, Math.abs(n) * 0.5); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
      G.computeVertexNormals(); g.add(new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true }))); }
    const rocks = []; for (let i = 0; i < 260; i++) { const a = R() * PI * 2, r = R() * 40; const x = SAL_ISLAND[0] + Math.cos(a) * r, z = SAL_ISLAND[1] + Math.sin(a) * r / 1.15; if (SAL_H(x, z) < 0.5) continue; if (Math.hypot(x - SAL_GARDEN[0], z - SAL_GARDEN[1]) < 8 || Math.abs(x) < 5 && z > -238) continue; rocks.push([x, z, 0.6 + R() * 1.8]); }
    const rI = new T.InstancedMesh(new T.DodecahedronGeometry(1, 0), lam(0xffffff), rocks.length); const cc = new T.Color(); rocks.forEach(([x, z, s], i) => { dm.position.set(x, SAL_H(x, z) + s * 0.2, z); dm.rotation.set(i, i * 2, 0); dm.scale.set(s, s * 0.7, s); dm.updateMatrix(); rI.setMatrixAt(i, dm.matrix); cc.set([0x8a7c6a, 0x6a5e52, 0xa0927c][i % 3]); rI.setColorAt(i, cc); }); g.add(rI);
    const cacti = []; for (let i = 0; i < 400 && cacti.length < 120; i++) { const a = R() * PI * 2, r = 4 + R() * 36; const x = SAL_ISLAND[0] + Math.cos(a) * r, z = SAL_ISLAND[1] + Math.sin(a) * r / 1.15; if (SAL_H(x, z) < 1.2) continue; if (Math.hypot(x - SAL_GARDEN[0], z - SAL_GARDEN[1]) < 7 || Math.abs(x) < 5 && z > -240) continue; cacti.push([x, z, 3 + R() * 8, R() * 6]); }
    const caM = lam(0x5a7a3a), caM2 = lam(0x4a6a32); const caG = new T.CylinderGeometry(0.42, 0.5, 1, 8); caG.translate(0, 0.5, 0); const capG = new T.SphereGeometry(0.42, 8, 5, 0, PI * 2, 0, PI / 2);
    const arms = [], trunks = [], caps = []; cacti.forEach(([x, z, h, ry]) => { const y0 = SAL_H(x, z); trunks.push([x, y0, z, h, 1]); caps.push([x, y0 + h, z]); const na = Math.floor(h / 3.5); for (let k = 0; k < na; k++) { const a = ry + k * 2.2, hy = y0 + h * (0.35 + 0.2 * k), ax = x + Math.cos(a) * 0.95, az = z + Math.sin(a) * 0.95, ah = h * 0.35;
      arms.push([x + Math.cos(a) * 0.5, hy, z + Math.sin(a) * 0.5, 1.0, 0.75, a]); trunks.push([ax, hy, az, ah, 0.75]); caps.push([ax, hy + ah, az, 0.75]); } });
    const tI = new T.InstancedMesh(caG, caM, trunks.length); trunks.forEach(([x, y, z, h, s], i) => { dm.position.set(x, y, z); dm.rotation.set(0, 0, 0); dm.scale.set(s, h, s); dm.updateMatrix(); tI.setMatrixAt(i, dm.matrix); }); g.add(tI);
    const kI = new T.InstancedMesh(capG, caM, caps.length); caps.forEach(([x, y, z, s = 1], i) => { dm.position.set(x, y, z); dm.scale.setScalar(s); dm.updateMatrix(); kI.setMatrixAt(i, dm.matrix); }); g.add(kI);
    const aG = new T.CylinderGeometry(0.36, 0.36, 1, 8); aG.rotateZ(PI / 2); const aI = new T.InstancedMesh(aG, caM2, arms.length); arms.forEach(([x, y, z, l, s, a], i) => { dm.position.set(x, y, z); dm.rotation.set(0, -a, 0); dm.scale.set(l, s, s); dm.updateMatrix(); aI.setMatrixAt(i, dm.matrix); }); g.add(aI);
    // horta da ilha
    const garden = new T.Group(); garden.position.set(SAL_GARDEN[0], SAL_H(...SAL_GARDEN), SAL_GARDEN[1]); g.add(garden); const gPl = [];
    for (let i = 0; i < 3; i++) { const z = (i - 1) * 2.2; box(garden, 4.6, 0.4, 0.2, 0x8a7a68, 0, 0.2, z - 0.8); box(garden, 4.6, 0.4, 0.2, 0x8a7a68, 0, 0.2, z + 0.8); box(garden, 4.4, 0.3, 1.4, 0x4a3426, 0, 0.18, z); for (let j = 0; j < 7; j++) { const s = new T.Mesh(new T.SphereGeometry(0.25, 7, 5), lam([0x4a9a3a, 0x7a9a2a, 0x9a4a8a][i])); s.position.set(-1.8 + j * 0.6, 0.45, z + (j % 2 - 0.5) * 0.4); garden.add(s); gPl.push(s); } }
    // abrigo na ilha (lona)
    const camp = new T.Group(); camp.position.set(-8, SAL_H(-8, -232), -232); g.add(camp); for (const [x, c] of [[-3, 0x2a6ad6], [3, 0xe07a2a]]) { const tt = new T.Mesh(new T.ConeGeometry(2.4, 2.6, 4), lam(c)); tt.position.set(x, 1.3, 0); tt.rotation.y = PI / 4; camp.add(tt); }
    // ===== VILA =====
    const blockT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#c9c3b8'; x.fillRect(0, 0, w, h); const r2 = rng(5); for (let row = 0; row < 4; row++) for (let j = 0; j < 3; j++) { const v = 228 + Math.floor(r2() * 22); x.fillStyle = `rgb(${v},${v - 3},${v - 8})`; x.fillRect(j * 46 + (row % 2) * 23 - 20, row * 32 + 2, 43, 29); x.fillStyle = 'rgba(160,150,135,.25)'; for (let k = 0; k < 4; k++) x.fillRect(j * 46 + (row % 2) * 23 - 20, row * 32 + 6 + k * 7, 43, 1); } });
    blockT.wrapS = blockT.wrapT = T.RepeatWrapping;
    const stoneT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#4a4440'; x.fillRect(0, 0, w, h); const r2 = rng(9); for (let row = 0; row < 6; row++) for (let j = 0; j < 4; j++) { const v = 100 + Math.floor(r2() * 50); x.fillStyle = `rgb(${v},${v - 8},${v - 14})`; x.fillRect(j * 34 + (row % 2) * 17 - 8, row * 21 + 1, 31, 19); } });
    stoneT.wrapS = stoneT.wrapT = T.RepeatWrapping;
    const signT = cvs(512, 128, (x, w, h) => { x.fillStyle = '#6a4424'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2412'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#ffe9b0'; x.font = '900 50px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAL TEM QUE RESPEITAR', w / 2, h / 2 + 3); });
    const houses = SAL_HOUSES.map(([x, z, ry], i) => { const h = new T.Group(); h.position.set(x, 0, z); h.rotation.y = ry; g.add(h);
      const wm = new T.MeshLambertMaterial({ map: blockT, color: 0xffffff }); const walls = new T.Group(); h.add(walls);
      const W = (w, d, px, pz) => { const m = new T.Mesh(new T.BoxGeometry(w, 2.4, d), wm); m.position.set(px, 1.2, pz); walls.add(m); };
      W(4.4, 0.45, 0, -1.9); W(0.45, 3.8, -2.0, 0); W(0.45, 3.8, 2.0, 0); W(1.6, 0.45, -1.4, 1.9); W(1.6, 0.45, 1.4, 1.9); { const m = new T.Mesh(new T.BoxGeometry(1.2, 0.5, 0.45), wm); m.position.set(0, 2.15, 1.9); walls.add(m); }
      const door = box(h, 1.1, 1.85, 0.08, 0x5a3a22, 0, 0.93, 1.68);
      const win = box(h, 0.08, 0.5, 0.7, 0x203040, 2.24, 1.4, 0); win.material = new T.MeshBasicMaterial({ color: 0x203040 });
      const roof = new T.Group(); roof.position.y = 2.4; h.add(roof); const rm = lam(0xc8a050); for (const s of [-1, 1]) { const r = box(roof, 2.6, 0.18, 4.6, rm, s * 1.1, 0.55, 0); r.rotation.z = -s * 0.45; }
      const hat = new T.Group(); h.add(hat); hat.position.y = 2.4; for (const s of [-1, 1]) { const r = box(hat, 3.6, 0.2, 6.2, lam(0x8a5a32), s * 1.55, 0.7, 0); r.rotation.z = -s * 0.42; }
      const base = new T.Group(); h.add(base); const stM = new T.MeshLambertMaterial({ map: stoneT }); for (const [w, d, px, pz] of [[4.7, 0.6, 0, -1.9], [0.6, 4.2, -2.05, 0], [0.6, 4.2, 2.05, 0], [1.7, 0.6, -1.45, 1.9], [1.7, 0.6, 1.45, 1.9]]) { const m = new T.Mesh(new T.BoxGeometry(w, 0.9, d), stM); m.position.set(px, 0.45, pz); base.add(m); }
      const sign = new T.Mesh(new T.PlaneGeometry(1.9, 0.48), new T.MeshBasicMaterial({ map: signT })); sign.position.set(0, 2.62, 2.18); h.add(sign);
      const puddle = new T.Mesh(new T.CircleGeometry(3.4, 20), new T.MeshBasicMaterial({ color: 0xcfd6d8, transparent: true, opacity: 0.6, depthWrite: false })); puddle.rotation.x = -PI / 2; puddle.position.y = 0.07; h.add(puddle);
      const L = new T.PointLight(0xffb060, 0, 9, 1.4); L.position.set(0.9, 2.0, 2.6); h.add(L); const lamp = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), new T.MeshBasicMaterial({ color: 0x3a3020 })); lamp.position.set(0.9, 1.95, 2.2); h.add(lamp);
      h.userData = { walls, wm, roof, hat, base, sign, puddle, L, lamp, win, door }; return h; });
    // braseiro
    const pit = new T.Group(); g.add(pit); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; box(pit, 0.4, 0.3, 0.3, 0x5a524a, Math.cos(a) * 0.8, 0.15, Math.sin(a) * 0.8).rotation.y = -a; }
    const flames = []; for (let i = 0; i < 4; i++) { const f = new T.Mesh(new T.ConeGeometry(0.2 - i * 0.03, 0.8 - i * 0.1, 7), new T.MeshBasicMaterial({ color: i % 2 ? 0xffc040 : 0xff6a20 })); f.position.set((i % 2 - 0.5) * 0.2, 0.5, (i > 1 ? 0.12 : -0.1)); pit.add(f); flames.push(f); }
    const fireL = new T.PointLight(0xff9a40, 0, 18, 1.3); fireL.position.set(0, 1.4, 0); g.add(fireL);
    // varais de carne-de-sol
    const racks = new T.Group(); g.add(racks); SAL_RACKS.forEach(([x, z, ry]) => { const r = new T.Group(); r.position.set(x, 0, z); r.rotation.y = ry; racks.add(r); for (const s of [-1.4, 1.4]) cyl(r, 0.05, 0.05, 1.8, 0x6a4a2a, s, 0.9, 0); cyl(r, 0.03, 0.03, 2.9, 0x8a6a4a, 0, 1.75, 0, 6, [0, 0, PI / 2]);
      for (let k = 0; k < 9; k++) box(r, 0.16, 0.55, 0.04, [0x8a2a1a, 0xa03a22, 0x7a2418][k % 3], -1.2 + k * 0.3, 1.45, 0, [0, 0, (k % 2 - 0.5) * 0.1]); });
    // pilha de blocos cortados
    const cut = new T.Group(); cut.position.set(SAL_CUT[0], 0, SAL_CUT[1]); g.add(cut); const bkM = new T.MeshLambertMaterial({ map: blockT }); for (let i = 0; i < 10; i++) { const m = new T.Mesh(new T.BoxGeometry(0.7, 0.35, 0.35), bkM); m.position.set((i % 4) * 0.75 - 1.1, 0.18 + Math.floor(i / 4) * 0.36, (Math.floor(i / 4) % 2) * 0.1); m.rotation.y = (i % 3) * 0.05; cut.add(m); }
    // salina: montes de sal
    const piles = new T.Group(); g.add(piles); const pG = new T.ConeGeometry(0.55, 0.8, 10); pG.translate(0, 0.4, 0); const pM = lam(0xfafaf6); for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const m = new T.Mesh(pG, pM); m.position.set(SAL_PILES[0] + i * 2.2 + (j % 2) * 1.1, 0, SAL_PILES[1] + j * 2.0); m.scale.setScalar(0.85 + ((i * 7 + j * 3) % 5) * 0.07); piles.add(m); }
    // montinhos-marco
    const coneM = new T.MeshLambertMaterial({ color: 0xffffff, emissive: 0x000000 }), stoneCM = lam(0x6a625a);
    const cones = SAL_CONES.map(([x, z]) => { const c = new T.Group(); c.position.set(x, 0, z); g.add(c); const salt = new T.Mesh(new T.ConeGeometry(0.85, 1.1, 14), coneM); salt.position.y = 0.55; c.add(salt);
      const st = new T.Group(); c.add(st); [0.6, 0.48, 0.38, 0.28, 0.2].reduce((y, r, i) => { const m = new T.Mesh(new T.DodecahedronGeometry(r, 0), stoneCM); m.scale.y = 0.65; m.position.y = y + r * 0.6; m.rotation.y = i; st.add(m); return y + r * 1.15; }, 0);
      c.userData = { salt, st }; return c; });
    // ===== LAGOA + FLAMINGOS =====
    const lag = new T.Mesh(new T.CircleGeometry(45, 40), new T.MeshLambertMaterial({ color: 0xd07a80, transparent: true, opacity: 0.7, depthWrite: false })); lag.rotation.x = -PI / 2; lag.position.set(SAL_LAGOA[0], 0.06, SAL_LAGOA[1]); lag.scale.set(1.4, 1, 1); g.add(lag);
    const mkFlam = (pink = 0xf2a0b0, k = 1) => { const f = new T.Group(); const pm = lam(pink); const body = new T.Mesh(new T.SphereGeometry(0.22, 12, 9), pm); body.scale.set(0.8, 0.75, 1.35); body.position.y = 0.88; f.add(body);
      const tail = new T.Mesh(new T.ConeGeometry(0.12, 0.3, 8), lam(0x2a2a2a)); tail.rotation.x = -PI / 2 - 0.4; tail.position.set(0, 0.92, -0.33); f.add(tail);
      const neck = new T.Group(); neck.position.set(0, 0.95, 0.22); f.add(neck); const n1 = new T.Mesh(new T.CylinderGeometry(0.035, 0.045, 0.42, 7), pm); n1.position.y = 0.2; n1.rotation.x = 0.35; neck.add(n1); const n2g = new T.Group(); n2g.position.set(0, 0.4, 0.07); neck.add(n2g); const n2 = new T.Mesh(new T.CylinderGeometry(0.03, 0.035, 0.32, 7), pm); n2.position.y = 0.15; n2.rotation.x = -0.25; n2g.add(n2);
      const head = new T.Group(); head.position.set(0, 0.32, -0.03); n2g.add(head); const hd = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), pm); head.add(hd); const bk = new T.Mesh(new T.ConeGeometry(0.035, 0.16, 7), lam(0x1a1a1a)); bk.rotation.x = PI / 2 + 0.6; bk.position.set(0, -0.04, 0.1); head.add(bk); const bk2 = new T.Mesh(new T.CylinderGeometry(0.03, 0.035, 0.06, 7), lam(0xf4f0e0)); bk2.rotation.x = PI / 2; bk2.position.set(0, -0.005, 0.07); head.add(bk2);
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.018, 6, 5), new T.MeshBasicMaterial({ color: 0xf0d040 })); e.position.set(s * 0.05, 0.02, 0.03); head.add(e); const pp = new T.Mesh(new T.SphereGeometry(0.009, 5, 4), new T.MeshBasicMaterial({ color: 0x000000 })); pp.position.set(s * 0.062, 0.022, 0.04); head.add(pp); }
      const legs = []; for (const s of [-1, 1]) { const lg = new T.Group(); lg.position.set(s * 0.07, 0.8, 0); f.add(lg); const l = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 0.8, 5), lam(0xe0707a)); l.position.y = -0.4; lg.add(l); const ft = new T.Mesh(new T.BoxGeometry(0.08, 0.02, 0.12), lam(0xe0707a)); ft.position.set(0, -0.8, 0.04); lg.add(ft); legs.push(lg); }
      for (const s of [-1, 1]) { const w = new T.Mesh(new T.SphereGeometry(0.15, 8, 6), lam(k ? 0xe8808f : pink)); w.scale.set(0.3, 0.6, 1.2); w.position.set(s * 0.15, 0.92, -0.02); f.add(w); }
      f.userData = { neck, n2g, legs }; return f; };
    const pet = mkFlam(0xf7a8b8); g.add(pet); const petBaby = mkFlam(0xc8c4c0, 0); g.add(petBaby);
    const flock = []; for (let i = 0; i < 160; i++) { const f = mkFlam([0xf2a0b0, 0xf590a0, 0xffb8c4][i % 3]); const a = R() * PI * 2, r = Math.sqrt(R()) * 40; f.position.set(SAL_LAGOA[0] + Math.cos(a) * r * 1.4, 0, SAL_LAGOA[1] + Math.sin(a) * r); f.rotation.y = R() * PI * 2; f.userData.ph = R() * 6; f.userData.a0 = [f.position.x, f.position.z, a]; g.add(f); flock.push(f); }
    // ===== CORDA =====
    const ropeG = new T.BufferGeometry(); const rope = new T.Line(ropeG, new T.LineBasicMaterial({ color: 0xffd21f })); rope.frustumCulled = false; g.add(rope);
    // ===== CHUVA, RAIO, ESTRELAS =====
    const NR = 2600; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([(R() - 0.5) * 70, R() * 30, (R() - 0.5) * 70, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const boltG = new T.BufferGeometry(); const boltL = new T.Line(boltG, new T.LineBasicMaterial({ color: 0xffffff, fog: false })); g.add(boltL); const boltLight = new T.PointLight(0xdde6ff, 0, 600, 1); g.add(boltLight);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.03 + R() * 1.4; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2400; stp[i * 3 + 1] = Math.sin(e) * 2400; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2400; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.6)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    const clouds = []; for (let i = 0; i < 34; i++) { const a = R() * PI * 2, r = 700 + R() * 1200; const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, fog: false, opacity: 0.9 })); s.position.set(Math.cos(a) * r, 220 + R() * 260, Math.sin(a) * r); const w = 260 + R() * 380; s.scale.set(w, w * 0.32, 1); g.add(s); clouds.push(s); }

    const fly = (f, t, walk, head = 0) => { const U = f.userData; const ph = t * 6 * walk; U.legs[0].rotation.x = Math.sin(ph) * 0.45 * walk; U.legs[1].rotation.x = -Math.sin(ph) * 0.45 * walk; U.neck.rotation.x = 0.1 * Math.sin(ph * 0.5) * walk + head * 1.5; U.n2g.rotation.x = head * 1.2; f.position.y += Math.abs(Math.sin(ph)) * 0.02 * walk; };
    return { bg: 0xd8e8f8, fog: [0xdce8f2, 900, 2600], hemi: [0xf4f8ff, 0xe8e4dc, 1.0], sun: [0xfff6e8, 1.1, [60, 90, 50]], far: 3000,
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', pk = tod === 'pink';
        const top = st ? 0x1a1e28 : ni ? 0x030616 : du ? 0x2a2a6a : da ? 0x5a6aa8 : pk ? 0x6a5ab0 : 0x1e5ad0, hor = st ? 0x3a404c : ni ? 0x0e1630 : du ? 0xff9a5a : da ? 0xffc8a0 : pk ? 0xffa8c0 : 0xcfe2f6;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x3a404c, 60, 700] : ni ? [0x0e1630, 300, 2600] : du ? [0xe8a07a, 700, 2600] : da ? [0xf0c0a0, 700, 2600] : pk ? [0xf0b0c8, 700, 2600] : [0xdce8f2, 900, 2600];
        const gl = p.glare || 0;
        this.hemi = st ? [0x8a94aa, 0x5a5e66, 0.95] : ni ? [0x4a5ea8, 0x1a2238, 0.5] : du ? [0xffc8a0, 0x8a6a70, 0.9] : da ? [0xffd8b8, 0x9a8a90, 0.95] : pk ? [0xffd0e0, 0xb89aa8, 1.0] : [0xf4f8ff, 0xe8e4dc, 1.0 + gl * 0.35];
        this.sun = st ? [0x9aa8c8, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 20]] : du ? [0xff9a50, 0.9, [-90, 16, 20]] : da ? [0xffb880, 0.9, [90, 14, 40]] : pk ? [0xffc0d0, 0.8, [-80, 20, -30]] : [0xfff6e8, 1.1 + gl * 0.3, [60, 90, 50]];
        const wet = p.wet || 0; refl.visible = wet > 0.02; haze.visible = wet > 0.02; haze.material.opacity = lerp(0.85, 0.12, clamp(wet * 1.4)); ground.visible = wet < 0.98 || true;
        haze.material.color.set(ni ? 0x6a7088 : st ? 0x9aa0aa : 0xffffff);
        const lp = p.lamp ?? (ni || st ? 1 : 0), me = clamp(p.melt || 0), rb = !!p.rebuilt;
        houses.forEach((h, i) => { const U = h.userData; const m = me * (0.75 + 0.25 * ((i * 37) % 7) / 6);
          U.walls.scale.set(1 - m * 0.06, 1 - m * 0.42, 1 - m * 0.06); U.walls.position.y = 0; U.wm.color.set(new T.Color(0xffffff).lerp(new T.Color(0x9aa2a8), m));
          U.walls.children.forEach((w, k) => { w.rotation.z = m * 0.05 * Math.sin(k * 3 + i); });
          U.roof.visible = !rb; U.roof.position.y = 2.4 * (1 - m * 0.42) - m * 0.1; U.roof.rotation.x = m * 0.18 * Math.sin(i); U.roof.rotation.z = m * 0.12 * Math.cos(i * 2);
          U.hat.visible = rb; U.hat.position.y = 2.3; U.base.visible = rb; U.sign.visible = rb && !!p.sign; U.sign.position.y = 2.62;
          U.puddle.visible = m > 0.05 && wet < 0.5; U.puddle.material.opacity = 0.6 * m;
          U.L.intensity = lp * 2.0; U.lamp.material.color.set(lp > 0 ? 0xffe0a0 : 0x3a3020);  U.win.material.color.set(lp > 0 ? 0xffd98a : 0x203040); h.visible = !(p.hideHouse && p.hideHouse.includes(i)); });
        const fi = p.fire ?? (ni ? 1 : 0.6); flames.forEach((f, i) => { f.visible = fi > 0; f.scale.set(1, Math.max(0.01, fi * (0.8 + 0.3 * Math.sin(t * 13 + i * 2))), 1); }); fireL.intensity = fi * (3 + 0.6 * Math.sin(t * 11)) * (ni || st || du ? 1.4 : 0.4); pit.visible = !(wet > 0.5);
        racks.visible = (p.racks ?? 1) > 0.5; cut.visible = !!p.blocks; piles.visible = (p.piles ?? 1) > 0.5;
        const cn = p.cones ?? 1, gone = p.gone || [], sc = !!p.stoneCones; cones.forEach((c, i) => { c.visible = i < cn * cones.length && !gone.includes(i); c.userData.salt.visible = !sc; c.userData.st.visible = sc; });
        coneM.emissive.set(ni || st ? (wet > 0.3 ? 0x2a2e38 : 0x181a22) : 0x000000);
        const gd = p.garden ?? 1; gPl.forEach((s, j) => { s.visible = gd > 0.05; s.scale.setScalar(Math.max(0.01, gd * (0.7 + (j % 3) * 0.2))); }); camp.visible = !!p.camp;
        const pt = p.pet; pet.visible = !!pt && !pt.baby; petBaby.visible = !!pt && !!pt.baby; if (pt) { const f = pt.baby ? petBaby : pet; f.position.set(pt.x, pt.y ?? SAL_H(pt.x, pt.z), pt.z); f.rotation.y = pt.ry || 0; f.scale.setScalar((pt.s ?? 1) * (pt.baby ? 0.55 : 1.45)); fly(f, t, pt.walk || 0, pt.head || 0); }
        const fl = p.flam ?? 0.8, fs = p.flamSky || 0; flock.forEach((f, i) => { f.visible = i < fl * flock.length; if (!f.visible) return; const [x0, z0, a] = f.userData.a0;
          if (fs > 0) { const k = (i * 0.618) % 1; const ang = a + t * 0.08; f.position.set(x0 - 60 + Math.cos(ang) * 30 + t * 6, 30 + k * 40 + Math.sin(t + i) * 2, z0 + Math.sin(ang) * 20); f.rotation.set(0.1, PI / 2, 0); f.userData.legs.forEach(l => l.rotation.x = 1.3); f.userData.neck.rotation.x = 1.25; f.userData.n2g.rotation.x = 0; return; }
          f.position.set(x0 + Math.sin(t * 0.2 + f.userData.ph) * 0.6, 0, z0); f.rotation.set(0, a + t * 0.05, 0); const wk = (i % 3 === 0) ? 1 : 0; fly(f, t + f.userData.ph, wk * 0.5, (i % 4 === 1) ? 0.8 : 0); });
        lag.material.color.set(ni ? 0x3a2030 : st ? 0x5a4048 : 0xd07a80);
        const rpts = p.rope; rope.visible = !!rpts; if (rpts) { const pts = []; for (let i = 0; i < rpts.length - 1; i++) { const a = rpts[i], b = rpts[i + 1]; const n = 10; for (let j = 0; j <= n; j++) { const u = j / n; pts.push(new T.Vector3(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * PI) * 0.05 * Math.hypot(b[0] - a[0], b[2] - a[2]), lerp(a[2], b[2], u))); } } ropeG.setFromPoints(pts); }
        const rn = st ? (p.rain ?? 1) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0] + (30 - y) * 0.25; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; const ra = p.rainAt || [0, 0]; rain.position.set(ra[0], 0, ra[1]); }
        const bo = p.bolt; boltL.visible = !!bo; boltLight.intensity = 0; if (bo) { const pts = []; let x = bo[0] + 8, y = 160, z = bo[1] - 6; const Rb = rng(Math.floor(t * 12) + 3); while (y > 0) { pts.push(new T.Vector3(x, y, z)); y -= 7 + Rb() * 7; x += (Rb() - 0.5) * 9 - 0.5; z += (Rb() - 0.5) * 5 + 0.4; } pts.push(new T.Vector3(bo[0], 0, bo[1])); boltG.setFromPoints(pts); boltLight.intensity = 10; boltLight.position.set(bo[0], 40, bo[1]); }
        stars.visible = (ni && !st) || !!p.stars;
        clouds.forEach((s, i) => { s.visible = !ni || st; s.material.color.set(st ? 0x2a2e36 : du ? 0xffb08a : pk ? 0xffc0d0 : da ? 0xffe0d0 : 0xffffff); s.material.opacity = st ? 1 : 0.85; s.position.y = st ? 120 + (i % 5) * 20 : s.position.y; });
      } };
  });
}
