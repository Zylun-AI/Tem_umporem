// Cenário "mata": vila num vale da Mata Atlântica, com a serra coberta de floresta (longo "na Mata Atlântica").
//  - CHÃO: vale plano y≈0 em x −40..40, z −18..16. Altura: MAT_H(x,z) (exportada; também em c.ENV.mata.g.userData.H).
//    ENCOSTA de trás (o "morro"): sobe a partir de z=−18 (≈0,55 m por metro) até ~y 24 em z=−62; serras dos lados (|x|>48) e ao fundo.
//    RIO na frente: centro z=24 (largura ~8, água y=−0,5); córrego desce a encosta em x≈25 (MAT_CREEK(z)) e cai no rio (p.muddy 0..1 = água barrenta; p.dryCreek = córrego some).
//  - VILA: rua de terra ao longo de x em z≈−3. Casas em MAT_HOUSES ([x,z,ry]): fileira de trás z=−11 (porta pra +z), fileira da frente z=5 (porta pra −z).
//    Casas de trás em x −10, 0, 10 ficam no caminho do deslizamento. Bananeiras e horta entre as casas.
//  - CAPELA/ESCOLA no morrote de pedra MAT_CHAPEL (−38, ·, 4) (topo y≈4,4), com sino (p.bell 0..1 balança). Ponto seguro.
//  - ENCOSTA CORTADA: x −14..14, z −20..−58: p.cut 0..1 tira a mata (vira pasto com tocos e bananal), p.regrow 0..1 = mudas/árvores voltando.
//  - p.crack 0..1 trincas na encosta e nas paredes das casas de trás; p.lean 0..1 árvores/poste inclinando na encosta.
//  - p.slide 0..1 = DESLIZAMENTO: língua de lama desce a encosta (x −12..12) e para na rua (z≈−5); casas de trás no caminho somem (escombros).
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm'; p.rain 0..1; p.mist 0..1 (névoa na serra); p.lamp (janelas acesas); p.stars; p.flower 0..1 (quaresmeiras roxas e ipês);
//    p.micos {x,y,z,n,r} micos-leões-dourados; p.fall cachoeira na serra da direita (40,·,−44) (padrão true); p.more = mais casas (anos depois).
// Câmera: no vale (y>1) ou alta sobre a vila; na encosta mantenha y > MAT_H+2 (árvores até ~9 m). Não entre nas casas (caixas 5 x 3 x 4).
export const MAT_HOUSES = [[-20, -11, 0], [-10, -11, 0], [0, -11, 0], [10, -11, 0], [20, -11, 0], [-20, 5, Math.PI], [-10, 5, Math.PI], [0, 5, Math.PI], [10, 5, Math.PI], [20, 5, Math.PI]];
export const MAT_MORE = [[30, -11, 0], [30, 5, Math.PI], [-28, 14, Math.PI], [28, 14, Math.PI]];
export const MAT_CHAPEL = [-38, 4.4, 4];
export const MAT_SLIDE_X = 12;
export const MAT_CREEK = (z) => 25 + Math.sin(z * 0.12) * 1.2;
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
export const MAT_H = (x, z) => {
  let h = Math.sin(x * 0.21) * Math.cos(z * 0.17) * 0.12;
  if (z < -18) { const d = -18 - z; h += d * 0.55 * (1 - ss(cl((d - 44) / 30)) * 0.5) + Math.sin(x * 0.09) * Math.min(d, 20) * 0.08; }
  const ax = Math.abs(x); if (ax > 46) h += (ax - 46) * 0.6 + Math.sin(z * 0.08 + x * 0.05) * 3;
  if (z > 19 && z < 29) h = lp(h, -1.4, ss(1 - Math.abs(z - 24) / 5));
  if (z > 32) h += (z - 32) * 0.45 + Math.sin(x * 0.06) * 3;
  const dk = Math.hypot(x - MAT_CHAPEL[0], z - MAT_CHAPEL[2]); if (dk < 12) h += 4.4 * ss(cl((12 - dk) / 6));
  return h;
};
export function mataEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky } = U;
  const T = THREE; const H = MAT_H;
  const merge = (list) => { const P = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return G; };
  mkEnv('mata', (g) => {
    const R = rng(2020); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    const inCut = (x, z) => Math.abs(x) < 14 && z < -19 && z > -58;
    // ===== TERRENO =====
    const cutCols = []; let groundG;
    const mkGround = (sx, sz, segx, segz, cx, cz, main) => { const G = new T.PlaneGeometry(sx, sz, segx, segz); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; const col = new Float32Array(p.count * 3);
      const cGrass = new T.Color(0x6a9a3a), cForest = new T.Color(0x2e5a24), cRock = new T.Color(0x8a8a80), cRoad = new T.Color(0xb08a5a), cMud = new T.Color(0x7a6040);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const y = H(x, z); p.setY(i, y); const n = 0.9 + (Math.sin(x * 1.1) * Math.cos(z * 0.9) + 1) * 0.07;
        let c = cGrass.clone(); if (z < -18 || Math.abs(x) > 46 || z > 30) c.lerp(cForest, ss(cl((Math.max(-18 - z, Math.abs(x) - 46, z - 30)) / 4)));
        if (Math.abs(z + 3) < 2.2 && Math.abs(x) < 42) c.lerp(cRoad, 0.85); if (z > 19 && z < 29) c.lerp(cMud, 0.6);
        const dk = Math.hypot(x - MAT_CHAPEL[0], z - MAT_CHAPEL[2]); if (dk < 9) c.lerp(cRock, 0.7 * ss(cl((9 - dk) / 3)));
        c.multiplyScalar(n); col.set([c.r, c.g, c.b], i * 3); if (main && inCut(x, z)) cutCols.push([i, c.clone(), n]); }
      G.setAttribute('color', new T.BufferAttribute(col, 3)); G.computeVertexNormals(); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); g.add(m); return G; };
    groundG = mkGround(240, 220, 180, 170, 0, -20, true); const farG = mkGround(1400, 1400, 70, 70, 0, 0); g.children[g.children.length - 1].position.y = -3;
    const setCut = (k, rg) => { const col = groundG.attributes.color; const cPas = new T.Color(0x9ab04a); cutCols.forEach(([i, c, n]) => { const q = c.clone().lerp(cPas.clone().multiplyScalar(n), k * (1 - rg * 0.7)); col.setXYZ(i, q.r, q.g, q.b); }); col.needsUpdate = true; };
    // ===== RIO e CÓRREGO =====
    const waterM = new T.MeshPhongMaterial({ color: 0x3a7a8a, emissive: 0x08161a, specular: 0x88aaaa, shininess: 50, transparent: true, opacity: 0.9 });
    const river = new T.Mesh(new T.PlaneGeometry(600, 10), waterM); river.rotation.x = -Math.PI / 2; river.position.set(0, -0.5, 24); g.add(river);
    const creekPts = []; for (let z = -60; z <= 22; z += 2) { const x = 25 + Math.sin(z * 0.12) * 1.2; creekPts.push([x, H(x, z) + 0.18, z]); }
    const cg = new T.BufferGeometry(); const cp = []; for (let i = 0; i < creekPts.length - 1; i++) { const [x0, y0, z0] = creekPts[i], [x1, y1, z1] = creekPts[i + 1]; const w = 1.0;
      cp.push(x0 - w, y0, z0, x0 + w, y0, z0, x1 - w, y1, z1, x0 + w, y0, z0, x1 + w, y1, z1, x1 - w, y1, z1); }
    cg.setAttribute('position', new T.BufferAttribute(new Float32Array(cp), 3)); cg.computeVertexNormals(); const creekM = new T.MeshBasicMaterial({ color: 0x6ab0c8, side: T.DoubleSide }); const creek = new T.Mesh(cg, creekM); g.add(creek);
    // cachoeira na serra da direita
    const fallG = new T.Group(); g.add(fallG); const fx = 52, fz = -44, fy = H(fx, fz);
    const fallM = new T.MeshBasicMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.85 }); const fall = new T.Mesh(new T.PlaneGeometry(4, 20), fallM); fall.position.set(fx - 3, fy - 2, fz + 6); fall.rotation.y = -0.6; fallG.add(fall);
    const rockF = new T.Mesh(new T.BoxGeometry(10, 22, 4), lam(0x6a6a60)); rockF.position.set(fx - 1.5, fy - 1, fz + 3.4); rockF.rotation.y = -0.6; fallG.add(rockF);
    // ===== MATA (instanciada) =====
    const trunkG = new T.CylinderGeometry(0.22, 0.34, 5, 6).translate(0, 2.5, 0);
    const crownG = merge([[0, 6.2, 0, 2.6], [1.6, 5.6, 0.5, 1.9], [-1.5, 5.8, -0.6, 2.0], [0.4, 7.2, -0.8, 1.7], [-0.6, 5.4, 1.4, 1.6]].map(([x, y, z, r]) => new T.IcosahedronGeometry(r, 1).scale(1, 0.7, 1).translate(x, y, z)));
    const palmG = merge([new T.CylinderGeometry(0.09, 0.12, 8, 5).translate(0, 4, 0), ...[0, 1, 2, 3, 4, 5].map(k => new T.ConeGeometry(0.35, 3.2, 4).rotateZ(Math.PI / 2 + 0.5).translate(1.4, 8, 0).rotateY(k * 1.05))]);
    const spots = [], cutSpots = [], palms = [], flowers = [];
    const village = (x, z) => x > -44 && x < 42 && z > -18 && z < 30;
    for (let i = 0; i < 6000 && spots.length < 1300; i++) { const x = (R() - 0.5) * 230, z = -130 + R() * 210; if (village(x, z)) continue; if (Math.abs(x - 25) < 3 && z > -62 && z < 22) continue; if (Math.hypot(x - fx, z - fz) < 9) continue;
      const s = 0.8 + R() * 0.7; const it = [x, z, s, R() * 6]; if (inCut(x, z)) cutSpots.push(it); else { if (R() < 0.12) palms.push(it); else if (R() < 0.1) flowers.push(it); else spots.push(it); } }
    for (let i = 0; i < 600 && cutSpots.length < 70; i++) { const x = (R() - 0.5) * 27, z = -20 - R() * 37; if (cutSpots.some(([a, b]) => Math.hypot(a - x, b - z) < 3)) continue; cutSpots.push([x, z, 0.8 + R() * 0.6, R() * 6]); }
    const inst = (geo, mat, list, extra) => { const im = new T.InstancedMesh(geo, mat, Math.max(1, list.length)); im.frustumCulled = false; g.add(im); list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z) - 0.2, z); dm.scale.setScalar(s); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); return im; };
    const leafCols = [0x2f6a2a, 0x3d7a32, 0x255a22, 0x4a8a3a];
    const trunkM = lam(0x5a4434);
    inst(trunkG, trunkM, spots); leafCols.forEach((cc, k) => inst(crownG, lam(cc), spots.filter((_, i) => i % 4 === k)));
    inst(palmG, lam(0x3a6a2a), palms);
    inst(trunkG, trunkM, flowers); const flowM = lam(0x2f6a2a); const flowIm = inst(crownG, flowM, flowers);
    const cutT = inst(trunkG, trunkM, cutSpots), cutL = inst(crownG, lam(0x37722e), cutSpots);
    const stumpIm = inst(new T.CylinderGeometry(0.3, 0.36, 0.6, 6).translate(0, 0.3, 0), lam(0x8a6a48), cutSpots);
    const banG = merge([new T.CylinderGeometry(0.12, 0.16, 2.2, 6).translate(0, 1.1, 0), ...[0, 1, 2, 3, 4].map(k => new T.BoxGeometry(0.5, 0.04, 2.0).translate(0, 0, 1.0).rotateX(-0.5).translate(0, 2.2, 0).rotateY(k * 1.26))]);
    const banSpots = []; for (let i = 0; i < 120; i++) { const x = (R() - 0.5) * 26, z = -21 - R() * 34; banSpots.push([x, z, 0.8 + R() * 0.5, R() * 6]); }
    const banIm = inst(banG, lam(0x6aa03a), banSpots);
    const youngIm = inst(crownG, lam(0x4a9a3a), cutSpots); const youngT = inst(trunkG, trunkM, cutSpots);
    const setScale = (im, list, k, lift = 0) => { list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z) - 0.2 + lift, z); dm.scale.setScalar(s * k + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; };
    // bananeiras e horta na vila
    const vBan = []; for (const [x, z] of [[-25, -15], [-15, -15.5], [-5, -15.5], [5, -15], [15, -15.5], [-25, 10], [-15, 11], [-5, 10], [5, 11], [15, 10], [25, 10], [-31, -8], [33, 2]]) vBan.push([x, z, 1 + R() * 0.3, R() * 6]);
    inst(banG, lam(0x6aa03a), vBan);
    // ===== CASAS =====
    const wallCols = [0xf2e6c8, 0xf0c8a0, 0xc8dce8, 0xf4f0e6, 0xe8d090, 0xd8e8c8, 0xf0d0d0, 0xe6d8b8, 0xc8d8f0, 0xf2e0c0, 0xe0e0e0, 0xf0c890];
    const winMs = [];
    const mkHouse = ([x, z, ry], i) => { const h = new T.Group(); const y = H(x, z); h.position.set(x, y, z); h.rotation.y = ry; g.add(h);
      const w = new T.Mesh(new T.BoxGeometry(5, 2.8, 4), lam(wallCols[i % wallCols.length])); w.position.y = 1.4; h.add(w);
      const roof = new T.Mesh(new T.CylinderGeometry(0.01, 3.9, 1.7, 4, 1), lam(0xb8502e)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.82); roof.position.y = 3.65; h.add(roof);
      const door = new T.Mesh(new T.BoxGeometry(0.95, 1.9, 0.08), lam(0x6a4228)); door.position.set(-1.1, 0.95, 2.02); h.add(door);
      const wm = new T.MeshBasicMaterial({ color: 0x3a3a44 }); winMs.push(wm); const win = new T.Mesh(new T.BoxGeometry(1.1, 0.8, 0.08), wm); win.position.set(1.0, 1.6, 2.02); h.add(win);
      const crack = new T.Mesh(new T.PlaneGeometry(0.12, 1.6), new T.MeshBasicMaterial({ color: 0x2a2018 })); crack.position.set(0.1, 1.5, 2.05); crack.rotation.z = 0.5; h.add(crack); h.userData.crack = crack;
      const crack2 = new T.Mesh(new T.PlaneGeometry(0.1, 1.0), new T.MeshBasicMaterial({ color: 0x2a2018 })); crack2.position.set(0.45, 0.8, 2.05); crack2.rotation.z = -0.4; h.add(crack2); h.userData.crack2 = crack2;
      return h; };
    const houses = MAT_HOUSES.map(mkHouse); const more = MAT_MORE.map((q, i) => mkHouse(q, i + 10));
    // escombros (aparecem quando o deslizamento passa)
    const debris = []; for (const hx of [-10, 0, 10]) { const d = new T.Group(); d.position.set(hx, 0, -11); g.add(d); d.visible = false;
      for (let k = 0; k < 7; k++) { const b = new T.Mesh(new T.BoxGeometry(1 + R() * 1.6, 0.3 + R() * 0.5, 0.8 + R() * 1.2), lam([0xb8502e, 0xf2e6c8, 0x6a4228, 0xe0d0b0][k % 4])); b.position.set((R() - 0.5) * 4, 1.4 + R() * 0.6, (R() - 0.5) * 3); b.rotation.set(R(), R() * 3, R()); d.add(b); } debris.push(d); }
    // ===== CAPELA (escola) no morrote =====
    const [chx, chy, chz] = MAT_CHAPEL; const ch = new T.Group(); ch.position.set(chx, H(chx, chz), chz); ch.rotation.y = Math.PI / 2; g.add(ch);
    const cw = new T.Mesh(new T.BoxGeometry(5, 3.4, 7), lam(0xf7f4ee)); cw.position.y = 1.7; ch.add(cw);
    const cr = new T.Mesh(new T.CylinderGeometry(0.01, 4.6, 2, 4, 1), lam(0x3a6ab0)); cr.rotation.y = Math.PI / 4; cr.scale.set(0.8, 1, 1.15); cr.position.y = 4.4; ch.add(cr);
    const tower = new T.Mesh(new T.BoxGeometry(1.8, 3, 1.8), lam(0xf7f4ee)); tower.position.set(0, 4.6, 3.6); ch.add(tower);
    const tr2 = new T.Mesh(new T.ConeGeometry(1.4, 1.8, 4), lam(0x3a6ab0)); tr2.rotation.y = Math.PI / 4; tr2.position.set(0, 7, 3.6); ch.add(tr2);
    const bellP = new T.Group(); bellP.position.set(0, 5.4, 4.55); ch.add(bellP); const bell = new T.Mesh(new T.CylinderGeometry(0.22, 0.42, 0.6, 10), lam(0xd8a830)); bell.position.y = -0.35; bellP.add(bell);
    const cdoor = new T.Mesh(new T.BoxGeometry(1.4, 2.3, 0.1), lam(0x7a4a2a)); cdoor.position.set(0, 1.15, 4.56); ch.add(cdoor);
    const crossM = lam(0xd8a830); const c1 = new T.Mesh(new T.BoxGeometry(0.12, 0.9, 0.12), crossM); c1.position.set(0, 8.3, 3.6); ch.add(c1); const c2 = new T.Mesh(new T.BoxGeometry(0.6, 0.12, 0.12), crossM); c2.position.set(0, 8.4, 3.6); ch.add(c2);
    // poste na encosta (inclina com p.lean)
    const pole = new T.Group(); pole.position.set(-8, H(-8, -26), -26); g.add(pole); const pm = new T.Mesh(new T.CylinderGeometry(0.1, 0.12, 6, 6), lam(0x8a7a66)); pm.position.y = 3; pole.add(pm);
    // trincas no chão da encosta
    const crackM = new T.MeshBasicMaterial({ color: 0x1e160e, transparent: true }); const gCracks = [];
    for (let k = 0; k < 9; k++) { const x = -10 + k * 2.5 + (R() - 0.5), z = -24 - (k % 3) * 3 - R() * 2; const m = new T.Mesh(new T.PlaneGeometry(3 + R() * 2, 0.22), crackM); m.rotation.set(-Math.PI / 2 + 0.5, 0, (R() - 0.5) * 0.5); m.position.set(x, H(x, z) + 0.15, z); g.add(m); gCracks.push(m); }
    // ===== DESLIZAMENTO =====
    const SX = MAT_SLIDE_X; const slG = new T.PlaneGeometry(SX * 2 + 2, 62, 30, 80); slG.rotateX(-Math.PI / 2); slG.translate(0, 0, -36); const slBase = slG.attributes.position.array.slice();
    const slM = new T.MeshLambertMaterial({ color: 0x9a6a3e, emissive: 0x1a0e04, flatShading: true }); const slide = new T.Mesh(slG, slM); slide.frustumCulled = false; g.add(slide);
    const logs = []; for (let k = 0; k < 14; k++) { const m = new T.Mesh(k % 2 ? new T.CylinderGeometry(0.2, 0.25, 4, 6) : new T.DodecahedronGeometry(0.8, 0), lam(k % 2 ? 0x5a4434 : 0x7a7064)); m.userData = { x: (R() - 0.5) * SX * 1.6, o: R() * 6, b: R() * 3 }; g.add(m); logs.push(m); }
    // ===== MICOS =====
    const micoG = merge([new T.SphereGeometry(0.16, 8, 6).scale(1, 0.9, 1.3), new T.SphereGeometry(0.13, 8, 6).translate(0, 0.12, 0.2), new T.SphereGeometry(0.2, 8, 6).scale(1, 1, 0.6).translate(0, 0.14, 0.14), new T.CylinderGeometry(0.03, 0.02, 0.6, 5).rotateX(0.6).translate(0, -0.14, -0.38)]);
    const micos = new T.InstancedMesh(micoG, new T.MeshLambertMaterial({ color: 0xf08a1a, emissive: 0x3a1a00 }), 20); micos.frustumCulled = false; g.add(micos);
    // ===== NÉVOA / CHUVA / ESTRELAS / NUVENS =====
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const mist = []; for (let i = 0; i < 26; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); const x = -120 + R() * 240, z = -50 - R() * 70; sp.position.set(x, H(x, z) + 6 + R() * 8, z); sp.scale.set(50, 14, 1); g.add(sp); mist.push(sp); }
    const clouds = []; for (let i = 0; i < 36; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 150 + R() * 250; sp.position.set(Math.cos(a) * r, 90 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = R() * Math.PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); g.add(stars);
    g.userData.houses = houses;
    return { bg: 0xd8ecf8, fog: [0xd8ecf8, 140, 650], hemi: [0xffffff, 0x7a8a5a, 1.0], sun: [0xfff4e0, 1.05, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const top = st ? 0x1e242a : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : 0x2a7ed6, hor = st ? 0x3a4248 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : 0xd8ecf8;
        skyM.userData.set(top, hor); this.bg = hor;
        const mi = p.mist || 0;
        this.fog = st ? [0x3a4048, 20, 170] : ni ? [0x141a3a, 70, 520] : du ? [0xe8905a, 120, 600] : da ? [0xf0b080, 110, 600] : [0xd8ecf8, 130 - mi * 50, 620];
        this.hemi = st ? [0x9aa4b0, 0x2a2a28, 0.62] : ni ? [0x6a80c8, 0x101828, 0.5] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xffffff, 0x7a8a5a, 1.0];
        this.sun = st ? [0xc8d0d8, 0.2, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 40]] : du ? [0xff9a50, 0.95, [-90, 18, 40]] : da ? [0xffb070, 0.85, [90, 15, 40]] : [0xfff4e0, 1.05, [60, 80, 30]];
        // encosta cortada / mata voltando
        const cut = p.cut || 0, rgw = p.regrow || 0; const sl = p.slide || 0;
        const key = `${cut.toFixed(2)}|${rgw.toFixed(2)}|${(p.lean || 0).toFixed(2)}`; if (g.userData.key !== key) { g.userData.key = key;
          const keep = 1 - ss(cut); setScale(cutT, cutSpots, keep); setScale(cutL, cutSpots, keep); setScale(stumpIm, cutSpots, cut > 0.5 && rgw < 0.6 ? 1 : 0);
          setScale(banIm, banSpots, cut > 0.5 ? 1 - ss(cl(rgw * 1.5)) : 0); const y = cut > 0.5 ? ss(rgw) : 0; setScale(youngT, cutSpots, y * 0.9); setScale(youngIm, cutSpots, y * 0.9); setCut(ss(cut), rgw);
          const ln = p.lean || 0; pole.rotation.set(0.35 * ln, 0, -0.2 * ln); }
        // flores (quaresmeira / ipê)
        flowM.color.set((p.flower || 0) > 0.5 ? 0x9a4ad0 : 0x2f6a2a);
        // córrego
        creekM.color.set(new T.Color(0x6ab0c8).lerp(new T.Color(0x8a6a3a), p.muddy || 0)); creek.visible = !p.dryCreek; waterM.color.set(new T.Color(st ? 0x3a5a62 : 0x3a7a8a).lerp(new T.Color(0x7a5a34), Math.max(p.muddy || 0, sl > 0.5 ? 0.6 : 0)));
        fallG.visible = p.fall !== false; fall.material.opacity = 0.75 + Math.sin(t * 9) * 0.08;
        // trincas
        const ck = p.crack || 0; gCracks.forEach((m, i) => { m.visible = ck > i / 9; m.material.opacity = 1; }); houses.forEach((h, i) => { h.userData.crack.visible = ck > 0.3 && i < 5; h.userData.crack2.visible = ck > 0.6 && i < 5; });
        // deslizamento
        const front = lp(-60, -5.5, ss(cl(sl * 1.05))); const a = slG.attributes.position.array;
        for (let i = 0; i < a.length; i += 3) { const x = slBase[i], z = slBase[i + 2]; const edge = cl((SX - Math.abs(x)) / 2.5); let th;
          if (sl <= 0.001 || z > front) th = -1.5; else { const back = cl((front - z) / 4); th = (0.4 + 1.3 * back + Math.sin(x * 0.9 + z * 0.7) * 0.25) * edge; if (edge <= 0) th = -1.5; }
          a[i + 1] = H(x, z) + th; } slG.attributes.position.needsUpdate = true; slG.computeVertexNormals(); slide.visible = sl > 0.001;
        logs.forEach((m, i) => { const u = m.userData; const z = front - 1 - u.b * 3; m.visible = sl > 0.02; m.position.set(u.x, H(u.x, z) + 1.4, z); m.rotation.set(t * 0.8 + u.o, u.o, t * 0.5); });
        const hit = (hx) => sl > 0.02 && front > -13 && Math.abs(hx) <= 10;
        houses.forEach((h, i) => { const [hx, hz] = MAT_HOUSES[i]; const gone = i < 5 && hit(hx) && Math.abs(hx) < SX; h.visible = !gone; });
        debris.forEach((d, k) => { d.visible = hit([-10, 0, 10][k]); d.position.y = H(d.position.x, -11); });
        more.forEach(h => h.visible = !!p.more);
        // sino
        const b = p.bell || 0; bellP.rotation.x = Math.sin(t * 7) * 0.6 * b;
        // janelas
        winMs.forEach(m => m.color.set(ni || st || p.lamp ? 0xffd07a : 0x3a3a44));
        // micos
        const M = p.micos; micos.visible = !!M; if (M) { const n = Math.min(20, M.n ?? 6); const RR = rng(55);
          for (let i = 0; i < 20; i++) { if (i >= n) { dm.scale.setScalar(1e-4); dm.updateMatrix(); micos.setMatrixAt(i, dm.matrix); continue; }
            const an = RR() * 6.283, rr = Math.sqrt(RR()) * (M.r ?? 2); const hop = Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.25;
            dm.position.set((M.x ?? 0) + Math.cos(an) * rr, (M.y ?? 1) + RR() * (M.dy ?? 0) + hop, (M.z ?? 0) + Math.sin(an) * rr); dm.rotation.set(0, RR() * 6.28 + Math.sin(t + i) * 0.4, 0); dm.scale.setScalar((M.s ?? 1.6) * (0.85 + RR() * 0.3)); dm.updateMatrix(); micos.setMatrixAt(i, dm.matrix); }
          micos.instanceMatrix.needsUpdate = true; }
        mist.forEach((m, i) => { m.material.opacity = (st ? 0.55 : 0.75) * Math.max(mi, st ? 0.6 : 0); m.material.color.set(ni ? 0x3a4060 : st ? 0x8a9298 : 0xffffff); m.position.x += 0; });
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x30343a : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : (i % 3 === 0 ? 0.7 : 0); });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y + (p.rainAt ? p.rainAt[2] || 0 : 0); rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, 0, p.rainAt ? p.rainAt[1] : 0); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
