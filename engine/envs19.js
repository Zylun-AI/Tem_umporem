// Cenário "mangue": vila de palafitas no meio de um manguezal (longo "no mangue").
//  - CHÃO: lama do mangue em y≈−0,6 (MAN_H(x,z)); terra firme atrás da vila (z < −16) sobe até y≈1,2 (coqueiros e roça em z −20..−40);
//    mar aberto em +z (z > 44, fundo desce até −2,6). Canal (gamboa) sinuoso a oeste: centro x = MAN_CANAL(z) (largura ~5, fundo −2,2).
//  - ÁGUA: p.tide 0..1 → y = MAN_LVL(tide) (−1,3 lama exposta … +1,0 raízes meio cobertas); p.surge soma metros (ressaca; 1,6 encosta no assoalho).
//    p.waves 0..1,5 = ondas vindas do mar (−z). No mangue as ondas morrem em poucos metros; na clareira cortada (p.cut) elas chegam na vila.
//  - VILA: palafitas em MAN_HOUSES (assoalho em y = MAN_DECK = 2,4; porta pra +z), passarela em z = −2 de x −24 a 24 (tábua y = MAN_DECK),
//    e escadinhas/píer em (x, −2..8). Casa 2 = POSTO DE SAÚDE (cruz vermelha) em (0, 4), bem na frente da clareira.
//    Personagem em pé no assoalho/passarela: y = MAN_DECK. Varanda da frente de cada casa: z = hz + 2,3 (largura 4,6).
//  - MANGUE: árvores com raízes-escora (copa y 3..7) por todo lado, menos: vila (x −25..25, z −14..8), canal e mar.
//    Cinturão da frente: z 9..42. CLAREIRA: x −7..7, z 9..42 → p.cut 0..1 corta (tocos), p.plant 0..1 mudas (propágulos), p.regrow 0..1 árvores de volta.
//  - p.crabs {x,z,r,n,walk} caranguejos-uçá na lama; p.canoes [[x,z,ry]] canoas na água/lama; p.ropes 0..1 cordas do posto de saúde até o mangue de trás;
//    p.noporch = a varanda do posto foi arrancada; p.shake 0..1 o posto treme (ondas batendo); p.lamp 0..1 janelas; p.moon lua cheia; p.tod 'day'|'dawn'|'dusk'|'night'|'storm'; p.rain; p.stars; p.smoke (fumaça/poeira vermelha no horizonte).
// Câmera: dentro da vila (x −24..24, z −13..8) ou no mar/canal; fora das copas (y<2,6 ou bem acima de 8) quando passar no mangue; >2,6 m do centro das casas.
export const MAN_HOUSES = [[-18, 2], [-9, 3.5], [0, 4], [9, 3.5], [18, 2], [-13, -8], [-4, -9], [5, -9], [14, -8]];
export const MAN_DECK = 2.4;
export const MAN_CLINIC = [0, 4];
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
export const MAN_LVL = (tide) => -1.3 + 2.3 * tide;
export const MAN_CANAL = (z) => -31 + 5 * Math.sin(z * 0.045) + Math.max(0, z - 20) * 0.08;
export const MAN_H = (x, z) => {
  let h = -0.6 + Math.sin(x * 0.37) * Math.cos(z * 0.29) * 0.1 + Math.sin(x * 0.11 + z * 0.07) * 0.08;
  const dc = Math.abs(x - MAN_CANAL(z)); if (dc < 5) h = lp(-2.2, h, ss(dc / 5));
  if (z < -14) h = lp(h, 1.2 + Math.sin(x * 0.07) * 0.2, ss(cl((-z - 14) / 10)));
  if (z > 44) h = lp(h, -2.6, ss(cl((z - 44) / 20)));
  return h;
};
// atenuação das ondas: 1 no mar, morre no mangue; na clareira cortada chega na vila
export const MAN_ATT = (x, z, cut = 0, regrow = 0) => { if (z >= 42) return 1; const d = 42 - z; const forest = Math.exp(-d / 5);
  const inGap = ss(cl((7.5 - Math.abs(x)) / 2.5)) * (z > -6 ? 1 : 0); const gap = Math.exp(-d / 45) * cl((z + 8) / 6); const k = inGap * cut * (1 - regrow);
  return lp(forest, Math.max(forest, gap), k); };
export const MAN_WAVE = (x, z, t, A = 0.3) => (Math.sin(z * 0.33 + t * 2.3) * 0.62 + Math.sin(x * 0.17 + z * 0.12 + t * 1.7) * 0.3 + Math.cos(x * 0.05 - t * 0.9) * 0.15) * A;
export function mangueEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky } = U;
  const T = THREE; const H = MAN_H;
  // junta várias geometrias (posição+normal) numa só
  const merge = (list) => { const P = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return G; };
  mkEnv('mangue', (g) => {
    const R = rng(1919); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    // ===== TERRENO =====
    const mkGround = (sx, sz, segx, segz, cx, cz) => { const G = new T.PlaneGeometry(sx, sz, segx, segz); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; const col = new Float32Array(p.count * 3);
      const cMud = new T.Color(0x5a4a38), cWet = new T.Color(0x4a3c2e), cLand = new T.Color(0x8a9a4a), cSand = new T.Color(0xcdbb8a);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const y = H(x, z); p.setY(i, y); const n = 0.9 + (Math.sin(x * 1.3) * Math.cos(z * 1.1) + 1) * 0.08;
        let c = (y < -1 ? cWet : cMud).clone(); if (z < -14) c.lerp(cLand, ss(cl((-z - 16) / 8))); if (z > 44) c.lerp(cSand, ss(cl((z - 44) / 6)) * 0.5); c.multiplyScalar(n); col.set([c.r, c.g, c.b], i * 3); }
      G.setAttribute('color', new T.BufferAttribute(col, 3)); G.computeVertexNormals(); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); g.add(m); return m; };
    mkGround(220, 200, 160, 140, 0, 0); const far = mkGround(1400, 1400, 70, 70, 0, 0); far.position.y = -0.3;
    // ===== ÁGUA =====
    const WG = new T.PlaneGeometry(240, 260, 150, 160); WG.rotateX(-Math.PI / 2); WG.translate(0, 0, 40); const wBase = WG.attributes.position.array.slice();
    const waterM = new T.MeshPhongMaterial({ color: 0x4a6a5a, emissive: 0x0a1a14, specular: 0x99bbaa, shininess: 60, transparent: true, opacity: 0.86, flatShading: true });
    const water = new T.Mesh(WG, waterM); g.add(water);
    const sea2 = new T.Mesh(new T.PlaneGeometry(2000, 2000), new T.MeshPhongMaterial({ color: 0x2f6a80, emissive: 0x081820, shininess: 40 })); sea2.rotation.x = -Math.PI / 2; sea2.position.set(0, -0.2, 1140); g.add(sea2);
    // ===== MANGUE (árvores instanciadas) =====
    const rootM = lam(0x5e4a3a), leafM = lam(0x2f6a2a), leafM2 = lam(0x3d7a32);
    const mkTreeGeo = () => { const parts = []; const tr = new T.CylinderGeometry(0.14, 0.22, 3.2, 6); tr.translate(0, 2.6, 0); parts.push(tr);
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + 0.3; const L = 2.4; const r = new T.CylinderGeometry(0.05, 0.08, L, 5); r.translate(0, -L / 2, 0); r.rotateZ(0.62 + (i % 2) * 0.12); r.rotateY(a); r.translate(0, 1.55 + (i % 3) * 0.15, 0); parts.push(r); }
      for (let i = 0; i < 3; i++) { const a = i * 2.1; const r = new T.CylinderGeometry(0.04, 0.06, 2.2, 5); r.translate(0, -1.1, 0); r.rotateZ(-0.5); r.rotateY(a); r.translate(0, 4.0, 0); parts.push(r); }
      return merge(parts); };
    const mkLeafGeo = () => merge([[0, 5.4, 0, 2.2], [1.5, 4.8, 0.6, 1.6], [-1.4, 5.0, -0.5, 1.7], [0.3, 6.2, -0.9, 1.4], [-0.5, 4.6, 1.3, 1.4]].map(([x, y, z, r]) => { const s = new T.IcosahedronGeometry(r, 1); s.scale(1, 0.62, 1); s.translate(x, y, z); return s; }));
    const treeG = mkTreeGeo(), leafG = mkLeafGeo();
    const spots = [], gapSpots = [];
    const inVillage = (x, z) => x > -26 && x < 26 && z > -15 && z < 8.5;
    for (let i = 0; i < 900 && spots.length + gapSpots.length < 420; i++) { const x = (R() - 0.5) * 190, z = -12 + R() * 56; const y = H(x, z);
      if (inVillage(x, z) || Math.abs(x - MAN_CANAL(z)) < 5.5 || z > 43 || y > 0.2) continue;
      if ([...spots, ...gapSpots].some(([a, b]) => Math.hypot(a - x, b - z) < 3.4)) continue;
      const s = 0.75 + R() * 0.55; if (Math.abs(x) < 7 && z > 8.5) gapSpots.push([x, z, s, R() * 6]); else spots.push([x, z, s, R() * 6]); }
    // garante a clareira bem povoada (pra parecer mangue fechado antes do corte)
    for (let i = 0; i < 400 && gapSpots.length < 34; i++) { const x = (R() - 0.5) * 13, z = 10 + R() * 32; if ([...spots, ...gapSpots].some(([a, b]) => Math.hypot(a - x, b - z) < 3.0)) continue; gapSpots.push([x, z, 0.75 + R() * 0.5, R() * 6]); }
    const mkInst = (geo, mat, list) => { const im = new T.InstancedMesh(geo, mat, list.length); im.frustumCulled = false; g.add(im); list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z), z); dm.scale.setScalar(s); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); return im; };
    mkInst(treeG, rootM, spots); mkInst(leafG, leafM, spots.filter((_, i) => i % 2 === 0)); mkInst(leafG, leafM2, spots.filter((_, i) => i % 2 === 1));
    const gapT = mkInst(treeG, rootM, gapSpots), gapL = mkInst(leafG, leafM2, gapSpots);
    const stumpG = merge([new T.CylinderGeometry(0.2, 0.26, 0.9, 6).translate(0, 1.0, 0), ...[0, 1, 2, 3, 4].map(i => { const r = new T.CylinderGeometry(0.05, 0.08, 1.6, 5); r.translate(0, -0.8, 0); r.rotateZ(0.7); r.rotateY(i * 1.25); r.translate(0, 1.1, 0); return r; })]);
    const stumps = mkInst(stumpG, lam(0x7a5e44), gapSpots);
    const seedG = merge([new T.CylinderGeometry(0.03, 0.04, 0.9, 5).translate(0, 0.45, 0), new T.IcosahedronGeometry(0.22, 0).scale(1, 0.6, 1).translate(0, 0.95, 0)]);
    const seedSpots = []; for (let i = 0; i < 70; i++) seedSpots.push([(R() - 0.5) * 13, 10 + R() * 31, 0.8 + R() * 0.5, R() * 6]);
    const seeds = mkInst(seedG, lam(0x4a8a3a), seedSpots);
    const setGap = (k, sc) => { gapSpots.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z), z); dm.scale.setScalar(s * sc * k + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); gapT.setMatrixAt(i, dm.matrix); gapL.setMatrixAt(i, dm.matrix); }); gapT.instanceMatrix.needsUpdate = true; gapL.instanceMatrix.needsUpdate = true; };
    // pneumatóforos (espetinhos na lama)
    const pnG = new T.CylinderGeometry(0.02, 0.03, 0.35, 4); pnG.translate(0, 0.17, 0); const pn = []; for (let i = 0; i < 2500; i++) { const x = (R() - 0.5) * 120, z = -12 + R() * 54; if (inVillage(x, z) && R() < 0.7) continue; if (Math.abs(x - MAN_CANAL(z)) < 4) continue; pn.push([x, z, 0.7 + R() * 0.8, 0]); }
    mkInst(pnG, lam(0x6a5a44), pn);
    // ===== TERRA FIRME: coqueiros e roça =====
    const palmM = new T.MeshLambertMaterial({ color: 0x4a8a3a, side: T.DoubleSide }), trunkM = lam(0x7a6450);
    for (let i = 0; i < 18; i++) { const x = -60 + i * 7 + R() * 3, z = -24 - R() * 20; const p = new T.Group(); p.position.set(x, H(x, z), z); p.rotation.z = (R() - 0.5) * 0.2; g.add(p);
      const tr = new T.Mesh(new T.CylinderGeometry(0.16, 0.24, 9, 6), trunkM); tr.position.y = 4.5; p.add(tr);
      for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; const f = new T.Mesh(new T.CircleGeometry(1.8, 8, -0.8, 1.6), palmM); f.position.set(Math.cos(a) * 1.2, 9, Math.sin(a) * 1.2); f.rotation.order = 'YXZ'; f.rotation.y = -a + Math.PI / 2; f.rotation.x = -0.5; p.add(f); } }
    // ===== PALAFITAS =====
    const D = MAN_DECK; const wood = lam(0x8a6a48), woodD = lam(0x5a4430), plank = lam(0xa08060);
    const wallCols = [0xd8c8a0, 0x9ac0c8, 0xe0b080, 0xf2f0e8, 0xb8d0a0, 0xe8c8c8, 0xc8b898, 0xa8c0d8, 0xe0d0a8];
    const houses = MAN_HOUSES.map(([x, z], i) => { const h = new T.Group(); h.position.set(x, 0, z); g.add(h); const clinic = i === 2;
      for (const [px, pz] of [[-2.2, -1.8], [2.2, -1.8], [-2.2, 1.8], [2.2, 1.8], [-2.2, 3.2], [2.2, 3.2], [0, -1.8], [0, 3.2]]) { const y0 = H(x + px, z + pz) - 0.3; const L = D - y0; const p = new T.Mesh(new T.CylinderGeometry(0.12, 0.14, L, 6), woodD); p.position.set(px, y0 + L / 2, pz); h.add(p); }
      const floor = new T.Mesh(new T.BoxGeometry(4.8, 0.16, 3.8), plank); floor.position.set(0, D - 0.08, -0.1); h.add(floor);
      const wall = new T.Mesh(new T.BoxGeometry(4.4, 2.3, 3.6), lam(wallCols[i % wallCols.length])); wall.position.set(0, D + 1.15, 0); h.add(wall);
      const roof = new T.Mesh(new T.CylinderGeometry(0.01, 3.5, 1.6, 4, 1), lam(clinic ? 0xb8b8b8 : 0x9a5a3a)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 1.15); roof.position.set(0, D + 3.1, 0); h.add(roof);
      const door = new T.Mesh(new T.BoxGeometry(0.9, 1.8, 0.08), woodD); door.position.set(-0.9, D + 0.9, 1.82); h.add(door);
      const win = new T.Mesh(new T.BoxGeometry(0.9, 0.7, 0.08), new T.MeshBasicMaterial({ color: 0x2a1a10 })); win.position.set(1.0, D + 1.4, 1.82); h.add(win); h.userData.win = win;
      // guarda-corpo da varanda
      const porch = new T.Group(); h.add(porch); h.userData.porch = porch;
      for (const sx of [-2.3, 2.3]) { const r = new T.Mesh(new T.BoxGeometry(0.06, 0.06, 1.6), wood); r.position.set(sx, D + 0.8, 2.6); porch.add(r); }
      const rf = new T.Mesh(new T.BoxGeometry(4.6, 0.06, 0.06), wood); rf.position.set(0, D + 0.8, 3.35); porch.add(rf);
      for (let k = 0; k < 7; k++) { const pp = new T.Mesh(new T.BoxGeometry(0.06, 0.8, 0.06), wood); pp.position.set(-2.3 + k * 0.766, D + 0.4, 3.35); porch.add(pp); }
      const pf = new T.Mesh(new T.BoxGeometry(4.8, 0.16, 1.7), plank); pf.position.set(0, D - 0.07, 2.55); porch.add(pf);
      if (clinic) { const cv = cvs(128, 128, (c2, w, hh) => { c2.fillStyle = '#fff'; c2.fillRect(0, 0, w, hh); c2.fillStyle = '#d62828'; c2.fillRect(48, 14, 32, 100); c2.fillRect(14, 48, 100, 32); });
        const sg = new T.Mesh(new T.PlaneGeometry(1.0, 1.0), new T.MeshBasicMaterial({ map: cv })); sg.position.set(0.9, D + 2.0, 1.83); h.add(sg); win.position.set(1.4, D + 1.0, 1.82); win.scale.set(0.7, 0.8, 1); }
      return h; });
    // passarela z = −2 (atrás das casas da frente) + píeres ligando cada casa
    const walk = new T.Group(); g.add(walk);
    const plankRun = (x0, z0, x1, z1, w = 1.4) => { const L = Math.hypot(x1 - x0, z1 - z0); const n = Math.ceil(L / 2.5);
      const b = new T.Mesh(new T.BoxGeometry(w, 0.12, L), plank); b.position.set((x0 + x1) / 2, D - 0.06, (z0 + z1) / 2); b.rotation.y = Math.atan2(x1 - x0, z1 - z0); walk.add(b);
      for (let k = 0; k <= n; k++) { const u = k / n; const x = lp(x0, x1, u), z = lp(z0, z1, u); const y0 = H(x, z) - 0.3; const L2 = D - y0; for (const s of [-1, 1]) { const ox = s * (w / 2) * Math.cos(b.rotation.y), oz = -s * (w / 2) * Math.sin(b.rotation.y); const p = new T.Mesh(new T.CylinderGeometry(0.07, 0.08, L2, 5), woodD); p.position.set(x + ox, y0 + L2 / 2, z + oz); walk.add(p); } } };
    plankRun(-24, -2.6, 24, -2.6); for (const [x, z] of MAN_HOUSES) plankRun(x, z > 0 ? -2.6 : z + 1.8, x, z > 0 ? z - 1.9 : -2.6, 1.1);
    plankRun(0, -3.3, 0, -14, 1.2); plankRun(-24, -2.6, MAN_CANAL(-2.6) + 3.2, -2.6, 1.2);
    // ===== CANOAS =====
    const canoeG = merge([new T.CylinderGeometry(0.5, 0.5, 4.2, 10, 1, false, Math.PI / 2, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2).scale(0.9, 0.7, 1)]);
    const canoeM = new T.MeshLambertMaterial({ color: 0x6a3a22, side: T.DoubleSide }); const canoes = []; for (let i = 0; i < 6; i++) { const m = new T.Mesh(canoeG, canoeM); m.visible = false; g.add(m); canoes.push(m); }
    // ===== CARANGUEJOS =====
    const crabG = merge([new T.SphereGeometry(0.16, 8, 6).scale(1.3, 0.55, 1), new T.SphereGeometry(0.07, 6, 4).scale(1.4, 0.7, 1).translate(0.22, 0.02, 0.12), new T.SphereGeometry(0.07, 6, 4).scale(1.4, 0.7, 1).translate(-0.22, 0.02, 0.12),
      ...[-1, 1].flatMap(s => [0, 1, 2].map(k => new T.BoxGeometry(0.18, 0.025, 0.025).translate(s * 0.22, -0.03, -0.08 + k * 0.08)))]);
    const NC = 60; const crabs = new T.InstancedMesh(crabG, lam(0x4a4a6a), NC); crabs.frustumCulled = false; g.add(crabs);
    const crabLeg = new T.InstancedMesh(new T.SphereGeometry(0.075, 5, 4), lam(0xe0702a), NC * 2); crabLeg.frustumCulled = false; g.add(crabLeg);
    // ===== CORDAS (posto de saúde amarrado no mangue de trás) =====
    const ropeM = new T.LineBasicMaterial({ color: 0xe8d8a8 }); const ropes = []; const [CX, CZ] = MAN_CLINIC;
    for (const [a, b] of [[[CX - 2.2, D - 0.4, CZ - 1.8], [-8, 1.2, -13]], [[CX + 2.2, D - 0.4, CZ - 1.8], [8, 1.2, -13]], [[CX - 2.2, D - 0.6, CZ + 1.8], [-11, 1.4, -2.6]], [[CX + 2.2, D - 0.6, CZ + 1.8], [11, 1.4, -2.6]]]) {
      const geo = new T.BufferGeometry().setFromPoints([new T.Vector3(...a), new T.Vector3(...a)]); const l = new T.Line(geo, ropeM); l.userData = { a, b }; g.add(l); ropes.push(l); }
    // ===== LUA / NUVENS / CHUVA / ESTRELAS / POEIRA =====
    const moon = new T.Mesh(new T.SphereGeometry(14, 20, 14), new T.MeshBasicMaterial({ color: 0xfff6dc, fog: false })); moon.position.set(-120, 140, 420); g.add(moon);
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const clouds = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 260; sp.position.set(Math.cos(a) * r, 70 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const dust = []; for (let i = 0; i < 14; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xc0583a, transparent: true, opacity: 0.0, depthWrite: false, fog: false })); sp.position.set(-200 + i * 30, 30 + R() * 20, -260 - R() * 40); sp.scale.set(120, 60, 1); g.add(sp); dust.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = R() * Math.PI * 2, e = 0.08 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    g.userData.houses = houses;
    return { bg: 0xd8ecf8, fog: [0xd8ecf8, 140, 650], hemi: [0xffffff, 0x8a7a5a, 1.0], sun: [0xfff4e0, 1.05, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const top = st ? 0x22282e : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : 0x2a7ed6, hor = st ? 0x3e464c : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : 0xd8ecf8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x3a4048, 25, 200] : ni ? [0x141a3a, 80, 600] : du ? [0xe8905a, 130, 650] : da ? [0xf0b080, 120, 650] : [0xd8ecf8, 140, 650];
        this.hemi = st ? [0x9aa4b0, 0x2a2a28, 0.6] : ni ? [0x6a80c8, 0x101828, 0.5] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xffffff, 0x8a7a5a, 1.0];
        this.sun = st ? [0xc8d0d8, 0.2, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 40]] : du ? [0xff9a50, 0.95, [-90, 18, 40]] : da ? [0xffb070, 0.85, [90, 15, 40]] : [0xfff4e0, 1.05, [60, 80, 30]];
        // água
        const lvl = MAN_LVL(p.tide ?? 0.6) + (p.surge || 0); const A = p.waves ?? 0.15; const cut = p.cut || 0, rg2 = p.regrow || 0;
        const a = WG.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const x = wBase[i], z = wBase[i + 2]; a[i + 1] = lvl + MAN_WAVE(x, z, t, A) * MAN_ATT(x, z, cut, rg2); }
        WG.attributes.position.needsUpdate = true; WG.computeVertexNormals(); waterM.color.set(st ? 0x34484a : ni ? 0x1a2e3a : 0x4a6a5a); sea2.position.y = lvl - 0.05;
        // clareira
        const gk = `${cut.toFixed(2)}|${rg2.toFixed(2)}|${(p.plant || 0).toFixed(2)}`; if (g.userData.gk !== gk) { g.userData.gk = gk;
          setGap(1, cut > 0.5 ? rg2 : 1); stumps.visible = cut > 0.5 && rg2 < 0.6; const pl = (p.plant || 0) * (1 - ss(cl(rg2 * 2))); seeds.visible = pl > 0.01;
          seedSpots.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z), z); dm.scale.setScalar(s * pl + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); seeds.setMatrixAt(i, dm.matrix); }); seeds.instanceMatrix.needsUpdate = true; }
        // casas
        houses.forEach((h, i) => { h.userData.win.material.color.set(ni || st || p.lamp ? 0xffd07a : 0x2a1a10); });
        houses[2].userData.porch.visible = !p.noporch; const sk = p.shake || 0; houses[2].rotation.set(Math.sin(t * 7) * 0.012 * sk, 0, Math.sin(t * 5.3) * 0.02 * sk); houses[2].position.set(CX + Math.sin(t * 6) * 0.04 * sk, 0, CZ);
        const rp2 = p.ropes || 0; ropes.forEach((l, i) => { l.visible = rp2 > 0.01; const k = cl(rp2 * 4 - i * 0.7); const A2 = l.userData.a, B2 = l.userData.b; const pa = l.geometry.attributes.position; pa.setXYZ(1, lp(A2[0], B2[0], k), lp(A2[1], B2[1], k), lp(A2[2], B2[2], k)); pa.needsUpdate = true; });
        // canoas
        canoes.forEach((m, i) => { const q = p.canoes && p.canoes[i]; m.visible = !!q; if (!q) return; const [x, z, ry] = q; const wy = lvl + MAN_WAVE(x, z, t, A) * MAN_ATT(x, z, cut, rg2); const gy = H(x, z);
          m.position.set(x, Math.max(wy - 0.15, gy + 0.32), z); m.rotation.set(Math.sin(t * 1.7 + i) * 0.04 * (wy > gy ? 1 : 0), ry || 0, Math.sin(t * 1.3 + i) * 0.06 * (wy > gy ? 1 : 0)); });
        // caranguejos
        const C = p.crabs; crabs.visible = crabLeg.visible = !!C; if (C) { const n = Math.min(NC, C.n ?? 30); const RR = rng(77);
          for (let i = 0; i < NC; i++) { if (i >= n) { dm.scale.setScalar(1e-4); dm.updateMatrix(); crabs.setMatrixAt(i, dm.matrix); crabLeg.setMatrixAt(i * 2, dm.matrix); crabLeg.setMatrixAt(i * 2 + 1, dm.matrix); continue; }
            const an = RR() * 6.283, rr = Math.sqrt(RR()) * (C.r ?? 4); const sp = (C.walk ?? 0.4) * (0.6 + RR()); const dir = RR() * 6.283; const ph = t * sp;
            const x = (C.x ?? 0) + Math.cos(an) * rr + Math.cos(dir) * Math.sin(ph) * 1.2, z = (C.z ?? 0) + Math.sin(an) * rr + Math.sin(dir) * Math.sin(ph) * 1.2; const y = (C.y ?? H(x, z)) + 0.08;
            dm.position.set(x, y, z); dm.rotation.set(0, dir + Math.PI / 2, 0); dm.scale.setScalar((C.s ?? 0.6) * (0.8 + RR() * 0.4)); dm.updateMatrix(); crabs.setMatrixAt(i, dm.matrix);
            for (const s of [0, 1]) { const o = new T.Vector3(s ? 0.24 : -0.24, 0.02, 0.15).multiplyScalar(dm.scale.x).applyAxisAngle(new T.Vector3(0, 1, 0), dm.rotation.y); const d2 = new T.Object3D(); d2.position.set(x + o.x, y + o.y, z + o.z); d2.scale.setScalar(dm.scale.x * 1.2); d2.updateMatrix(); crabLeg.setMatrixAt(i * 2 + s, d2.matrix); } }
          crabs.instanceMatrix.needsUpdate = true; crabLeg.instanceMatrix.needsUpdate = true; }
        moon.visible = !!p.moon || (ni && !st);
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x30343a : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : (i % 3 === 0 ? 0.7 : 0); });
        const sm = p.smoke || 0; dust.forEach(d => { d.material.opacity = 0.75 * sm; d.visible = sm > 0.01; });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y + (p.rainAt ? p.rainAt[2] || 0 : 0); rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, 0, p.rainAt ? p.rainAt[1] : 0); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
