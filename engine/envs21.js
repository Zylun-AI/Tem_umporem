// Cenário "cerrado": vila no Cerrado, entre a chapada e uma vereda de buritis (longo "no Cerrado").
//  - CHÃO: desce devagar pra +z (y ≈ −0,1·z). Vila em z −12..10 (y ≈ +1..−1). Altura: CER_H(x,z) (também em c.ENV.cerrado.g.userData.H). A voçoroca NÃO entra no CER_H: use CER_G(x,z,gully) pra pisar perto dela.
//    Atrás (z<−16) a encosta sobe (roça, 0,22 m/m) até o pé da CHAPADA (paredão de arenito vermelho em z≈−72..−84, topo y≈44).
//    VEREDA na frente: córrego em z≈34 (água y≈−4), buritis nas margens (z 28..40). p.vereda 0..1 (1 cheia e verde; 0 seca, buritis amarelos).
//  - VILA: rua de terra ao longo de x em z≈−2. Casas em CER_HOUSES ([x,z,ry]): fileira de trás z=−9 (porta pra +z), da frente z=6 (porta pra −z).
//    A casa CER_HOUSES[5] = (10, ·, 6) é a "primeira casa" — a voçoroca vem por trás dela (de +z). Escola/capela CER_CHAPEL (−34, ·, 2), porta pra +x.
//    Estrada da chapada: sai da vila em x≈10 e sobe reto até z≈−68.
//  - VOÇOROCA: p.gully 0..1 = cabeça da erosão sobe da vereda (z≈30) até z≈11,5 (3 m atrás da casa [5]); centro CER_GX(z) ≈ 10, largura ~7 m, fundo até ~5 m; terra vermelha.
//    p.chunk 0..1 = pedaço da beirada desmoronando na cabeça; p.heal 0..1 = voçoroca coberta de mato (anos depois).
//  - ROÇA: x −32..32, z −18..−62: p.cut 0..1 tira o cerrado (terra + fileiras de roça); p.regrow 0..1 mudas voltando; p.barr 0..1 barraginhas (bacias redondas com água) na encosta e na vila.
//  - ENXURRADA: p.flow 0..1 lâmina de água barrenta descendo a estrada (x≈10) até a voçoroca; p.ditch 0..1 valetas ("bigodes") na estrada desviando a água pro cerrado (aí a lâmina para em z≈−20).
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'dry' (dry = céu de seca, poeira); p.dry 0..1 capim dourado/seco; p.ipe ipês-amarelos floridos; p.burnt 0..1 queimada (x 28..60) e p.sprout rebrota;
//    p.wolf {x,z,ry,walk,s} lobo-guará; p.pups n filhotes ao lado; p.rain; p.lamp janelas acesas; p.stars; p.more casas extras; p.smoke fumaça na chaminé.
// Câmera: na vila y>H+1; perto da voçoroca fique fora do buraco (|x−10|>4) ou alto; não entre nas casas (5 x 3 x 4).
export const CER_HOUSES = [[-24, -9, 0], [-12, -9, 0], [2, -9, 0], [16, -9, 0], [-20, 6, Math.PI], [10, 6, Math.PI], [24, 6, Math.PI], [-6, 6, Math.PI]];
export const CER_MORE = [[30, -9, 0], [-36, -12, 0], [36, 6, Math.PI], [-32, 14, Math.PI]];
export const CER_CHAPEL = [-36, 2];
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
export const CER_H = (x, z) => {
  let h = -0.1 * z + Math.sin(x * 0.17) * Math.cos(z * 0.13) * 0.25;
  if (z < -16) h = 1.6 + (-16 - z) * 0.22 + Math.sin(x * 0.11) * Math.min(-16 - z, 10) * 0.05;
  if (z < -70) h += ss(cl((-70 - z) / 12)) * 31;
  if (z > 26) { const d = Math.abs(z - 34); h = lp(-0.1 * 26, -4.6, ss(cl((8 - d) / 6))); if (z > 34) h = lp(-4.6, -4.2 + (z - 34) * 0.18, ss(cl((z - 34) / 8))); }
  const ax = Math.abs(x); if (ax > 70) h += (ax - 70) * 0.3;
  return h;
};
export const CER_GX = (z) => 10 + Math.sin(z * 0.21) * 1.4;
export const CER_HEAD = (g) => lp(30, 11.5, g);
// profundidade da voçoroca no ponto (pra pisar/enquadrar)
export const CER_GD = (x, z, g) => {
  if (g <= 0.001) return 0; const head = CER_HEAD(g); if (z < head - 0.5) return 0;
  const w = 3.6 * cl((z - head + 0.5) / 2.5 + 0.55) ; const dx = Math.abs(x - CER_GX(z)); if (dx > w) return 0;
  const wall = ss(cl((w - dx) / 1.1)); const deep = lp(2.5, 5.2, cl((z - head) / 10)) * cl((z - head + 0.5) / 1.5); const tail = 1 - ss(cl((z - 31) / 5));
  return wall * deep * tail;
};
export const CER_G = (x, z, g = 0) => CER_H(x, z) - CER_GD(x, z, g);
export function cerradoEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky } = U;
  const T = THREE; const H = CER_H;
  const merge = (list) => { const P = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return G; };
  mkEnv('cerrado', (g) => {
    const R = rng(2121); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    const inRoca = (x, z) => Math.abs(x) < 32 && z < -18 && z > -62;
    const PX0 = 1, PX1 = 19, PZ0 = 2, PZ1 = 40;     // remendo fino da voçoroca
    const inPatch = (x, z) => x > PX0 + 1.5 && x < PX1 - 1.5 && z > PZ0 + 1.5 && z < PZ1 - 1.5;
    // ===== TERRENO =====
    const cGrass = new T.Color(0x9aa84a), cDry = new T.Color(0xd2b46a), cRed = new T.Color(0xb8643a), cRoad = new T.Color(0xc08a5a), cRock = new T.Color(0xb8603a), cRock2 = new T.Color(0xe0a070), cBurn = new T.Color(0x2a241e), cVer = new T.Color(0x4a8a3a);
    const groundSets = [];
    const mkGround = (sx, sz, segx, segz, cx, cz, o = {}) => { const G = new T.PlaneGeometry(sx, sz, segx, segz); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; const col = new Float32Array(p.count * 3); const info = [];
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = H(x, z); if (o.hole && inPatch(x, z)) y -= 8; if (o.far && Math.abs(x) < 140 && z > -140 && z < 100) y -= 40; p.setY(i, y); const n = 0.88 + (Math.sin(x * 1.3) * Math.cos(z * 1.1) + 1) * 0.06;
        let kind = 0; if (z < -70) kind = 1; else if (Math.abs(z + 2) < 2.0 && Math.abs(x) < 46) kind = 2; else if (Math.abs(x - 10) < 1.6 && z < -12 && z > -70) kind = 2; else if (z > 28 && z < 40) kind = 3;
        info.push([i, x, z, y, n, kind]); }
      G.setAttribute('color', new T.BufferAttribute(col, 3)); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); m.receiveShadow = false; g.add(m); groundSets.push({ G, info, patch: !!o.patch }); return { G, m }; };
    mkGround(300, 260, 170, 150, 0, -20, { hole: true }); const far = mkGround(1400, 1400, 60, 60, 0, 0, { far: true }); far.m.position.y = -2.5;
    const patch = mkGround(PX1 - PX0, PZ1 - PZ0, 70, 150, (PX0 + PX1) / 2, (PZ0 + PZ1) / 2, { patch: true }); const patchBase = patch.G.attributes.position.array.slice();
    const paint = (st) => { for (const S of groundSets) { const col = S.G.attributes.color; for (const [i, x, z, y0, n, kind] of S.info) { let c;
        if (kind === 1) { c = cRock.clone().lerp(cRock2, (Math.sin(y0 * 0.9) + 1) * 0.35); if (y0 > 40) c = cGrass.clone().lerp(cDry, st.dry); }
        else { c = cGrass.clone().lerp(cDry, st.dry); if (kind === 2) c.lerp(cRoad, 0.85); if (kind === 3) c = cVer.clone().lerp(cDry, (1 - st.ver) * 0.8);
          if (inRoca(x, z) && kind !== 2) { const row = Math.sin(x * 2.2) > 0.3; c.lerp(row ? new T.Color(0x6a9a3a) : cRed, st.cut * (1 - st.regrow * 0.8)); }
          if (st.burnt > 0 && x > 28 && x < 62 && z > -14 && z < 26) c.lerp(cBurn.clone().lerp(new T.Color(0x6aa03a), st.sprout * 0.55), st.burnt); }
        if (S.patch) { const d = st.depth[i] || 0; if (d > 0.05) c = new T.Color(0xd07040).lerp(new T.Color(0x3a180a), cl(d / 4.5)).lerp(new T.Color(0x5a8a3a), st.heal * 0.85); }
        c.multiplyScalar(n); col.setXYZ(i, c.r, c.g, c.b); } col.needsUpdate = true; } };
    const setGully = (gv, chunk) => { const a = patch.G.attributes.position.array; const depth = []; for (let i = 0, k = 0; i < a.length; i += 3, k++) { const x = patchBase[i], z = patchBase[i + 2]; let d = CER_GD(x, z, gv);
        if (chunk > 0) { const hz = CER_HEAD(gv); const q = Math.hypot(x - CER_GX(hz), z - (hz - 0.9)); if (q < 1.4) d += ss(cl(chunk * 1.3)) * 2.5 * (1 - q / 1.4); }
        a[i + 1] = H(x, z) - d; depth.push(d); } patch.G.attributes.position.needsUpdate = true; patch.G.computeVertexNormals(); return depth; };
    // ===== VEREDA =====
    const waterM = new T.MeshPhongMaterial({ color: 0x3a8aa0, emissive: 0x081a20, specular: 0x99bbcc, shininess: 60, transparent: true, opacity: 0.92 });
    const water = new T.Mesh(new T.PlaneGeometry(600, 6), waterM); water.rotation.x = -Math.PI / 2; water.position.set(0, -4.1, 34); g.add(water);
    // ===== CHAPADA (faixas do paredão) =====
    for (let k = 0; k < 5; k++) { const m = new T.Mesh(new T.PlaneGeometry(600, 1.2), new T.MeshBasicMaterial({ color: k % 2 ? 0xe8b080 : 0x9a4a2a, transparent: true, opacity: 0.35, depthWrite: false })); const z = -74.5 - k * 1.8; m.position.set(0, H(0, z) + 0.6, z + 0.3); m.rotation.x = -0.25; g.add(m); }
    // ===== VEGETAÇÃO (instanciada) =====
    const trunkG = merge([new T.CylinderGeometry(0.12, 0.2, 1.6, 6).rotateZ(0.35).translate(0.25, 0.8, 0), new T.CylinderGeometry(0.09, 0.13, 1.3, 6).rotateZ(-0.6).translate(0.75, 2.0, 0), new T.CylinderGeometry(0.07, 0.1, 1.1, 5).rotateZ(0.8).translate(0.1, 2.0, 0.1)]);
    const crownG = merge([[0.9, 2.7, 0, 1.3], [-0.2, 2.6, 0.2, 1.0], [0.4, 3.0, -0.5, 0.9]].map(([x, y, z, r]) => new T.IcosahedronGeometry(r, 1).scale(1, 0.45, 1).translate(x, y, z)));
    const tuftG = merge([0, 1, 2, 3].map(k => new T.ConeGeometry(0.09, 0.8, 4).rotateZ(0.35).translate(0.12, 0.35, 0).rotateY(k * 1.57)));
    const termG = merge([new T.ConeGeometry(0.7, 1.9, 7).translate(0, 0.95, 0), new T.ConeGeometry(0.35, 0.9, 6).translate(0.4, 1.6, 0.1)]);
    const buritiG = merge([...[0, 1, 2, 3, 4, 5, 6, 7].map(k => new T.CircleGeometry(1.5, 8, -0.7, 1.4).rotateX(-Math.PI / 2 + 0.25).translate(0, 0, 1.3).rotateY(k * 0.785).translate(0, 11, 0))]);
    const spots = [], rocaSp = [], tufts = [], terms = [], ipes = [], buritis = [], burnSp = [];
    const village = (x, z) => x > -46 && x < 40 && z > -16 && z < 22;
    for (let i = 0; i < 9000 && spots.length < 900; i++) { const x = (R() - 0.5) * 280, z = -72 + R() * 135; if (village(x, z)) continue; if (z > 26 && z < 42) continue; if (Math.abs(x - 10) < 3.5 && z < -12) continue; if (x > PX0 - 1 && x < PX1 + 1 && z > PZ0 && z < PZ1) continue;
      const it = [x, z, 0.8 + R() * 0.7, R() * 6]; if (inRoca(x, z)) rocaSp.push(it); else if (R() < 0.08) ipes.push(it); else spots.push(it); }
    for (let i = 0; i < 6000 && tufts.length < 1400; i++) { const x = (R() - 0.5) * 220, z = -70 + R() * 100; if (village(x, z) && !(z > 12 || z < -13)) continue; if (Math.abs(z + 2) < 2.5 || (Math.abs(x - 10) < 2.5 && z < -12)) continue; if (x > PX0 + 2 && x < PX1 - 2 && z > PZ0 + 2 && z < 30) continue; tufts.push([x, z, 0.8 + R() * 0.8, R() * 6]); }
    for (let i = 0; i < 400 && terms.length < 34; i++) { const x = (R() - 0.5) * 200, z = -60 + R() * 82; if (village(x, z) || (x > PX0 - 2 && x < PX1 + 2 && z > 0)) continue; terms.push([x, z, 0.7 + R() * 0.7, R() * 6]); }
    for (let x = -140; x < 140; x += 4 + R() * 4) for (const side of [-1, 1]) { const z = 34 + side * (3.6 + R() * 2.5); const xx = x + R() * 2; if (xx > 1 && xx < 19) continue; if (side < 0 && xx > -15 && xx < 0) continue; buritis.push([xx, z, 0.85 + R() * 0.35, R() * 6]); }
    for (let i = 0; i < 300 && burnSp.length < 40; i++) { const x = 30 + R() * 30, z = -12 + R() * 36; burnSp.push([x, z, 0.8 + R() * 0.5, R() * 6]); }
    const put = (im, list, k = 1, lift = 0) => { list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z) - 0.1 + lift, z); dm.scale.setScalar(s * k + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; };
    const inst = (geo, mat, list) => { const im = new T.InstancedMesh(geo, mat, Math.max(1, list.length)); im.frustumCulled = false; g.add(im); put(im, list); return im; };
    const trunkM = lam(0x5a4636), crownM = lam(0x6a8a3a), tuftM = lam(0x9aa84a), ipeM = lam(0x6a8a3a), burT = lam(0x6a5a44), burL = lam(0x3a7a2a);
    inst(trunkG, trunkM, spots); inst(crownG, crownM, spots); const ipeT = inst(trunkG, trunkM, ipes); inst(crownG, ipeM, ipes);
    const rocaT = inst(trunkG, trunkM, rocaSp), rocaL = inst(crownG, crownM, rocaSp); const stumps = inst(new T.CylinderGeometry(0.16, 0.2, 0.4, 6).translate(0, 0.2, 0), lam(0x8a6a48), rocaSp);
    const youngT = inst(trunkG, trunkM, rocaSp), youngL = inst(crownG, lam(0x5a9a3a), rocaSp);
    const tuftIm = inst(tuftG, tuftM, tufts); inst(termG, lam(0xa8603a), terms);
    const burIm = inst(buritiG, burL, buritis); const burTr = inst(new T.CylinderGeometry(0.22, 0.3, 11, 7).translate(0, 5.5, 0), burT, buritis);
    const sproutIm = inst(tuftG, lam(0x5ab03a), burnSp); const burnTr = inst(trunkG, lam(0x2a2018), burnSp);
    // ===== CASAS =====
    const wallCols = [0xf0e0c0, 0xe8c8a0, 0xf4f0e6, 0xd8e0c0, 0xf0d0b0, 0xe8e0d0, 0xf2e6c8, 0xe0c8a8, 0xf0e8d8, 0xe8d8b8, 0xf0e0c0, 0xd8d0c0];
    const winMs = []; const smokes = [];
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const mkHouse = ([x, z, ry], i) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = ry; g.add(h);
      const w = new T.Mesh(new T.BoxGeometry(5, 2.7, 4), lam(wallCols[i % wallCols.length])); w.position.y = 1.35; h.add(w);
      const base = new T.Mesh(new T.BoxGeometry(5.1, 0.5, 4.1), lam(0xb8643a)); base.position.y = 0.25; h.add(base);
      const roof = new T.Mesh(new T.CylinderGeometry(0.01, 3.9, 1.5, 4, 1), lam(0xc0603a)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.82); roof.position.y = 3.45; h.add(roof);
      const door = new T.Mesh(new T.BoxGeometry(0.95, 1.9, 0.08), lam([0x2a6ab0, 0x3a8a4a, 0x8a3a2a][i % 3])); door.position.set(-1.1, 0.95, 2.02); h.add(door);
      const wm = new T.MeshBasicMaterial({ color: 0x3a3a44 }); winMs.push(wm); const win = new T.Mesh(new T.BoxGeometry(1.0, 0.8, 0.08), wm); win.position.set(1.0, 1.5, 2.02); h.add(win);
      const chim = new T.Mesh(new T.BoxGeometry(0.5, 1.2, 0.5), lam(0xd8c8b0)); chim.position.set(1.6, 3.6, -1.0); h.add(chim);
      const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xdddddd, transparent: true, opacity: 0, depthWrite: false })); sp.scale.set(2, 2, 1); h.add(sp); smokes.push(sp);
      return h; };
    const houses = CER_HOUSES.map(mkHouse); const more = CER_MORE.map((q, i) => mkHouse(q, i + 8));
    // escola/capela
    const [chx, chz] = CER_CHAPEL; const ch = new T.Group(); ch.position.set(chx, H(chx, chz), chz); ch.rotation.y = Math.PI / 2; g.add(ch);
    const cw = new T.Mesh(new T.BoxGeometry(5, 3.4, 7), lam(0xf7f4ee)); cw.position.y = 1.7; ch.add(cw);
    const cr = new T.Mesh(new T.CylinderGeometry(0.01, 4.6, 2, 4, 1), lam(0xc0603a)); cr.rotation.y = Math.PI / 4; cr.scale.set(0.8, 1, 1.15); cr.position.y = 4.4; ch.add(cr);
    const tower = new T.Mesh(new T.BoxGeometry(1.6, 2.4, 1.6), lam(0xf7f4ee)); tower.position.set(0, 4.4, 3.6); ch.add(tower); const tr2 = new T.Mesh(new T.ConeGeometry(1.3, 1.6, 4), lam(0x2a6ab0)); tr2.rotation.y = Math.PI / 4; tr2.position.set(0, 6.4, 3.6); ch.add(tr2);
    const cdoor = new T.Mesh(new T.BoxGeometry(1.4, 2.3, 0.1), lam(0x2a6ab0)); cdoor.position.set(0, 1.15, 3.56); ch.add(cdoor);
    // ===== BARRAGINHAS =====
    const barrs = []; const barrSpots = [[-20, -26], [-4, -24], [20, -27], [-26, -40], [-10, -38], [24, -42], [2, -46], [-18, -52], [16, -54], [18, 16], [26, 20], [-14, 18], [-28, 22], [4, 20]];
    for (const [x, z] of barrSpots) { const b = new T.Group(); b.position.set(x, H(x, z) + 0.06, z); g.add(b);
      const rim = new T.Mesh(new T.TorusGeometry(2.2, 0.35, 6, 20), lam(0xb8643a)); rim.rotation.x = -Math.PI / 2; rim.scale.set(1, 1, 0.5); b.add(rim);
      const wt = new T.Mesh(new T.CircleGeometry(2.1, 20), new T.MeshPhongMaterial({ color: 0x6a7a6a, emissive: 0x0a1210, shininess: 60 })); wt.rotation.x = -Math.PI / 2; wt.position.y = 0.02; b.add(wt); b.userData.w = wt; barrs.push(b); }
    // ===== ENXURRADA e VALETAS =====
    const flowT = cvs(64, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#6a4228'); gr.addColorStop(0.5, '#8a5c36'); gr.addColorStop(1, '#6a4228'); x.fillStyle = gr; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(230,200,150,${0.18 + (i % 4) * 0.06})`; x.fillRect(6 + (i * 37) % 52, (i * 53) % 256, 1.5, 50 + (i % 5) * 20); } });
    flowT.wrapS = flowT.wrapT = T.RepeatWrapping;
    const mkStrip = (pts, w) => { const G = new T.BufferGeometry(); const P = [], UV = []; let v = 0; for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); const nx = -(z1 - z0) / L * w, nz = (x1 - x0) / L * w;
        const y0 = H(x0, z0) + 0.12, y1 = H(x1, z1) + 0.12; P.push(x0 - nx, y0, z0 - nz, x0 + nx, y0, z0 + nz, x1 - nx, y1, z1 - nz, x0 + nx, y0, z0 + nz, x1 + nx, y1, z1 + nz, x1 - nx, y1, z1 - nz);
        UV.push(0, v, 1, v, 0, v + L / 4, 1, v, 1, v + L / 4, 0, v + L / 4); v += L / 4; }
      G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('uv', new T.BufferAttribute(new Float32Array(UV), 2)); G.computeVertexNormals(); return G; };
    const flowM = new T.MeshPhongMaterial({ map: flowT, color: 0x9a7a5a, specular: 0x887766, shininess: 70, transparent: true, opacity: 0.85, side: T.DoubleSide, depthWrite: false });
    const fPts = []; for (let z = -66; z <= -13; z += 2) fPts.push([10, z]); fPts.push([10, -11.5], [8.5, -6], [8.5, 2], [13.5, 4], [14.5, 8], [13.6, 11.0]);
    const flowFull = new T.Mesh(mkStrip(fPts, 1.1), flowM); flowFull.frustumCulled = false; g.add(flowFull);
    const fShort = []; for (let z = -66; z <= -20; z += 2) fShort.push([10, z]); const flowShort = new T.Mesh(mkStrip(fShort, 1.1), flowM); g.add(flowShort);
    const ditches = []; const spills = [];
    for (const [z, s] of [[-22, 1], [-32, -1], [-44, 1], [-56, -1]]) { const pts = [[10 - s * 1.5, z + 1.4], [10 + s * 10, z - 2.5]]; const dg = new T.Mesh(mkStrip(pts, 0.55), lam(0x5a3a22)); dg.position.y = -0.04; g.add(dg); ditches.push(dg);
      const sp = new T.Mesh(mkStrip([[10, z + 1.6], [10 + s * 11, z - 2.6], [10 + s * 15, z - 5]], 0.5), flowM); sp.position.y = 0.02; g.add(sp); spills.push(sp); }
    // pedaço da beirada (p.chunk)
    const chunkM = new T.Mesh(new T.DodecahedronGeometry(1.0, 0), lam(0xb8643a)); g.add(chunkM);
    // ===== LOBO-GUARÁ =====
    const mkWolf = () => { const w = new T.Group(); const fur = lam(0xd8742a), blk = lam(0x1a1410);
      const body = new T.Mesh(new T.CapsuleGeometry(0.22, 0.75, 4, 8), fur); body.rotation.x = Math.PI / 2; body.position.y = 1.0; w.add(body);
      const mane = new T.Mesh(new T.BoxGeometry(0.08, 0.08, 0.35), blk); mane.position.set(0, 1.2, 0.2); w.add(mane);
      const neck = new T.Mesh(new T.CylinderGeometry(0.1, 0.14, 0.45, 6), fur); neck.position.set(0, 1.25, 0.5); neck.rotation.x = -0.6; w.add(neck);
      const head = new T.Mesh(new T.ConeGeometry(0.15, 0.48, 6), fur); head.rotation.x = Math.PI / 2; head.position.set(0, 1.42, 0.82); w.add(head);
      const muz = new T.Mesh(new T.SphereGeometry(0.05, 6, 4), blk); muz.position.set(0, 1.42, 1.06); w.add(muz);
      for (const sx of [-1, 1]) { const ear = new T.Mesh(new T.ConeGeometry(0.08, 0.3, 4), fur); ear.position.set(sx * 0.1, 1.68, 0.68); w.add(ear); const eye = new T.Mesh(new T.SphereGeometry(0.025, 5, 4), new T.MeshBasicMaterial({ color: 0x111111 })); eye.position.set(sx * 0.07, 1.48, 0.9); w.add(eye); }
      const tail = new T.Mesh(new T.CylinderGeometry(0.05, 0.11, 0.5, 6), fur); tail.position.set(0, 0.9, -0.7); tail.rotation.x = 0.9; w.add(tail); const tip = new T.Mesh(new T.SphereGeometry(0.07, 6, 4), lam(0xf4f0e8)); tip.position.set(0, 0.7, -0.92); w.add(tip);
      const legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const pv = new T.Group(); pv.position.set(sx * 0.12, 0.95, sz * 0.36); w.add(pv); const lg = new T.Mesh(new T.CylinderGeometry(0.04, 0.035, 0.95, 5), blk); lg.position.y = -0.47; pv.add(lg); legs.push(pv); }
      w.userData.legs = legs; g.add(w); return w; };
    const wolves = [mkWolf(), mkWolf(), mkWolf()];
    // ===== CHUVA / ESTRELAS / NUVENS / POEIRA =====
    const clouds = []; for (let i = 0; i < 36; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 150 + R() * 250; sp.position.set(Math.cos(a) * r, 90 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1800 * 3); for (let i = 0; i < 1800; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); g.add(stars);
    g.userData.houses = houses;
    return { bg: 0xd8ecf8, fog: [0xd8ecf8, 150, 700], hemi: [0xffffff, 0x8a7a5a, 1.0], sun: [0xfff4e0, 1.05, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', dr = tod === 'dry';
        const top = st ? 0x1e242a : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : dr ? 0x7aa0c8 : 0x2a7ed6, hor = st ? 0x3a4248 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : dr ? 0xe8d0a8 : 0xd8ecf8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x3a4048, 25, 190] : ni ? [0x141a3a, 80, 560] : du ? [0xe8905a, 130, 650] : da ? [0xf0b080, 120, 650] : dr ? [0xe8d0a8, 90, 520] : [0xd8ecf8, 150, 700];
        this.hemi = st ? [0x9aa4b0, 0x2a2a28, 0.8] : ni ? [0x6a80c8, 0x101828, 0.5] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : dr ? [0xfff0d8, 0x8a6a4a, 1.0] : [0xffffff, 0x8a7a5a, 1.0];
        this.sun = st ? [0xc8d0d8, 0.2, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 40]] : du ? [0xff9a50, 0.95, [-90, 18, 40]] : da ? [0xffb070, 0.85, [90, 15, 40]] : dr ? [0xfff0d0, 1.1, [60, 80, 30]] : [0xfff4e0, 1.05, [60, 80, 30]];
        const dry = p.dry ?? (dr ? 1 : 0), cut = p.cut || 0, rgw = p.regrow || 0, ver = p.vereda ?? 1, gv = p.gully || 0, heal = p.heal || 0, ch = p.chunk || 0, burnt = p.burnt || 0, sprout = p.sprout || 0;
        const key = [dry, cut, rgw, ver, gv, heal, ch, burnt, sprout].map(v => (+v).toFixed(2)).join('|');
        if (g.userData.key !== key) { g.userData.key = key;
          const depth = setGully(gv, ch); paint({ dry, cut: ss(cut), regrow: rgw, ver, burnt, sprout, heal, depth });
          const keep = 1 - ss(cut); put(rocaT, rocaSp, keep); put(rocaL, rocaSp, keep); put(stumps, rocaSp, cut > 0.5 && rgw < 0.5 ? 1 : 0); const y = cut > 0.5 ? ss(rgw) * 0.85 : 0; put(youngT, rocaSp, y); put(youngL, rocaSp, y);
          crownM.color.set(new T.Color(0x6a8a3a).lerp(new T.Color(0x9a9a4a), dry * 0.6)); tuftM.color.set(new T.Color(0x8aa84a).lerp(new T.Color(0xe0c070), dry));
          burL.color.set(new T.Color(0x3a8a2a).lerp(new T.Color(0xc8a040), 1 - ver)); put(burIm, buritis, 1); put(burTr, buritis, 1);
          put(sproutIm, burnSp, burnt > 0.5 && sprout > 0.3 ? sprout : 0); put(burnTr, burnSp, burnt > 0.5 ? 1 : 0); }
        ipeM.color.set(p.ipe ? 0xffd21f : crownM.color.getHex());
        water.visible = ver > 0.05; water.position.y = -4.1 - (1 - ver) * 0.4; waterM.color.set(new T.Color(0x3a8aa0).lerp(new T.Color(0x6a5a3a), (p.flow || 0) * 0.5));
        // chunk
        chunkM.visible = ch > 0.01 && ch < 0.99; if (chunkM.visible) { const hz = CER_HEAD(gv); const k = ss(ch); chunkM.position.set(CER_GX(hz), H(CER_GX(hz), hz - 1) - k * 4.5, hz - 1 + k * 2); chunkM.rotation.set(k * 2, k, k * 1.4); }
        // barraginhas
        const bv = p.barr || 0; barrs.forEach((b, i) => { b.visible = bv > i / barrs.length * 0.999 + 0.001; b.userData.w.material.color.set(st || p.rain ? 0x7a5a3a : 0x5a8aa0); });
        // enxurrada
        const fl = p.flow || 0, di = p.ditch || 0; flowT.offset.y = -t * 1.4; flowM.opacity = 0.85 * Math.min(1, fl * 1.5);
        flowFull.visible = fl > 0.01 && di < 0.5; flowShort.visible = fl > 0.01 && di >= 0.5; ditches.forEach(d => d.visible = di > 0.01); spills.forEach(s => s.visible = fl > 0.01 && di >= 0.5);
        // lobos
        const W = p.wolf; wolves.forEach((w, i) => { const on = W && (i === 0 || i <= (p.pups || 0)); w.visible = !!on; if (!on) return;
          const s = i === 0 ? (W.s ?? 1) : 0.55; const ox = i === 0 ? 0 : (i === 1 ? -0.9 : 0.9), oz = i === 0 ? 0 : -0.9; const ry = W.ry || 0;
          const x = W.x + Math.cos(ry) * ox + Math.sin(ry) * oz, z = W.z - Math.sin(ry) * ox + Math.cos(ry) * oz; w.position.set(x, H(x, z), z); w.rotation.y = ry; w.scale.setScalar(s);
          const wk = W.walk ? 1 : 0; w.userData.legs.forEach((l, k) => l.rotation.x = Math.sin(t * 7 + (k % 2 ? 0 : Math.PI) + (k > 1 ? Math.PI : 0)) * 0.45 * wk); });
        // casas
        more.forEach(h => h.visible = !!p.more);
        winMs.forEach(m => m.color.set(ni || st || p.lamp ? 0xffd07a : 0x3a3a44));
        smokes.forEach((s, i) => { s.material.opacity = p.smoke ? 0.5 : 0; s.position.set(1.6, 4.5 + ((t * 0.6 + i * 0.3) % 1.5), -1.0); });
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x30343a : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : dr ? 0 : (i % 3 === 0 ? 0.7 : 0); });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { const ra = p.rainAt || [0, 0, 0]; for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y + (ra[2] || 0); rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(ra[0], 0, ra[1]); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
