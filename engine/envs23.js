// Cenário "chapada": vila num vale da Chapada Diamantina, na beira de um rio de água cor de chá (longo "na Chapada Diamantina").
//  - RIO corre ao longo de x, pra +x (vem de −x, da cachoeira). Leito y≈−3,2 em z 15..29 (centro z=22). Margem de lá (z>29) sobe num paredão de arenito até y≈24.
//  - PRAINHA: areia da margem da vila desce de z=4 (y 0) até z=15 (y −3,2). CASAS DA BEIRA (CHA_LOW, porta pra +z = rio) em z=8, y≈−1.
//    p.low 0..1 mostra as casas da beira (0 = foram tiradas dali); p.soak 0..1 marca de lama nas paredes delas.
//  - VILA: terraço y≈0 em z −18..4, rua ao longo de x em z≈−2. Casas em CHA_HOUSES (porta pra +z). Igrejinha CHA_CHURCH (−30,·,−12).
//    ALTO: atrás (z<−18) o chão sobe até y≈6 (z<−32); casas novas lá em CHA_HIGH (p.moved 0..1). Horta em terraços no Alto (p.garden).
//  - MORRO DO VIGIA: centro CHA_VIG (−62,·,−6), topo y≈14; posto do vigia com mastro, bandeira e sino no topo. p.bell balanço do sino; p.flare 0..1 rojão subindo e estourando.
//  - PEDRA no meio do rio: CHA_ROCK (4,·,21), topo y=−0,7 (dá pra subir). p.rope {a:[x,y,z], b:[x,y,z]} corda esticada.
//  - ÁGUA: p.level altura base (padrão −2,4); p.wave = x da frente da cabeça d'água; p.surge 0..1 (1 = +3,0 m atrás da frente); p.muddy 0..1 cor barrenta;
//    p.leaves 0..1 folhas boiando; p.debris 0..1 galhos e troncos na frente da onda; p.fall 0..1 volume da cachoeira (lá em x≈−170).
//  - CÉU: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'; p.far 0..1 nuvem preta de chuva lá na serra (x<−120) com o sol na vila; p.rain; p.stars; p.lamp; p.smoke.
//  - p.tents 0..1 barracas brancas do garimpo (flashback 1845, na prainha e no terraço); p.more casas extras; p.dry 0..1 capim seco.
//  - GRUTA (Poço Encantado) longe e enterrada, centrada em CHA_CAVE (400,−60,0): chão em y0−2,2, poço azul (raio 7) em (0,·,−3) local, raio de luz do teto (p.beam 0..1). Câmera dentro: |dx|<12, |dz|<12, dy −1..8.
// Câmera: na vila y > H+1,2; perto do rio fique acima da água (level+surge·3+0,6); não entre nas casas (5 x 3,2 x 4).
export const CHA_HOUSES = [[-22, -8, 0], [-10, -8, 0], [2, -8, 0], [14, -8, 0], [26, -8, 0], [-16, -16, 0], [8, -16, 0]];
export const CHA_LOW = [[-18, 8, 0], [-6, 8, 0], [16, 8, 0], [28, 8, 0]];
export const CHA_HIGH = [[-20, -40, 0], [-8, -40, 0], [4, -40, 0], [16, -40, 0]];
export const CHA_MORE = [[38, -8, 0], [-34, -2, 0], [32, -16, 0]];
export const CHA_CHURCH = [-32, -14];
export const CHA_VIG = [-62, -6];
export const CHA_ROCK = [4, 21];
export const CHA_CAVE = [400, -60, 0];   // [x, y, z]
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
export const CHA_H = (x, z) => {
  let h = Math.sin(x * 0.15) * Math.cos(z * 0.12) * 0.15;
  if (z > 4) h = lp(h, -3.2, ss(cl((z - 4) / 11)));
  if (z > 29) h = lp(-3.2, 24 + Math.sin(x * 0.07) * 4, ss(cl((z - 29) / 9)));
  if (z < -18) h += 6 * ss(cl((-18 - z) / 14));
  if (z < -60) h += (-60 - z) * 0.25;
  const dv = Math.hypot(x - CHA_VIG[0], z - CHA_VIG[1]); if (dv < 22 && z < 12) h += 14 * ss(cl((22 - dv) / 16)) * (z > 4 ? ss(cl((12 - z) / 8)) : 1);
  if (x < -90) { const w = Math.abs(z - 22); if (w > 8) h = Math.max(h, lp(h, 30, ss(cl((-90 - x) / 40)) * ss(cl((w - 8) / 10)))); }
  if (x < -160) h = Math.max(h, lp(-3.2, 46, ss(cl((-160 - x) / 8))));
  return h;
};
// nível da água no x (cabeça d'água)
export const CHA_LVL = (p, x) => (p.level ?? -2.4) + (p.surge || 0) * 3.0 * ss(cl(((p.wave ?? 1e4) - x) / 5));
export function chapadaEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky } = U;
  const T = THREE; const H = CHA_H;
  const merge = (list) => { const P = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return G; };
  mkEnv('chapada', (g) => {
    const R = rng(2323); const skyM = sky(g); g.userData.H = H; const dm = new T.Object3D();
    // ===== TERRENO =====
    const cGrass = new T.Color(0x8a9a4a), cDry = new T.Color(0xc8b070), cSand = new T.Color(0xe8d2a8), cRock = new T.Color(0xc0703a), cRock2 = new T.Color(0xe8b080), cRoad = new T.Color(0xc89a6a), cBed = new T.Color(0x6a4a2a);
    const gsets = [];
    const mkGround = (sx, sz, nx, nz, cx, cz, far) => { const G = new T.PlaneGeometry(sx, sz, nx, nz); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; const col = new Float32Array(p.count * 3); const info = [];
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = H(x, z); if (far && Math.abs(x) < 190 && z > -110 && z < 70) y -= 30; p.setY(i, y); info.push([i, x, z, y, 0.88 + (Math.sin(x * 1.3) * Math.cos(z * 1.1) + 1) * 0.06]); }
      G.setAttribute('color', new T.BufferAttribute(col, 3)); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); g.add(m); gsets.push({ G, info }); return m; };
    mkGround(400, 190, 220, 120, -10, -15, false); mkGround(1400, 1400, 70, 70, 0, 0, true).position.y = -1;
    const paint = (dry) => { for (const S of gsets) { const col = S.G.attributes.color; for (const [i, x, z, y, n] of S.info) { let c;
        if (z > 29 || y > 18 || (x < -95 && Math.abs(z - 22) > 9)) { c = cRock.clone().lerp(cRock2, (Math.sin(y * 0.8) + 1) * 0.35); if (y < 4 && z > 29) c.lerp(cGrass, 0.4); }
        else if (z > 4) { c = cSand.clone(); if (z > 14) c.lerp(cBed, 0.8); }
        else { c = cGrass.clone().lerp(cDry, dry); if (Math.abs(z + 2) < 1.8 && x > -40 && x < 44) c.lerp(cRoad, 0.85); if (y > 9) c.lerp(cRock, 0.6); }
        c.multiplyScalar(n); col.setXYZ(i, c.r, c.g, c.b); } col.needsUpdate = true; } };
    // faixas do paredão (estratos)
    for (let k = 0; k < 6; k++) { const m = new T.Mesh(new T.PlaneGeometry(600, 1.4), new T.MeshBasicMaterial({ color: k % 2 ? 0xf0c090 : 0x8a3a1a, transparent: true, opacity: 0.3, depthWrite: false })); const z = 34 + k * 2.2; m.position.set(0, H(0, z) + 0.5, z - 0.4); m.rotation.x = 0.9; g.add(m); }
    // ===== MORROS-TESTEMUNHO (mesas no horizonte) =====
    const mesaM = lam(0xb8683a), mesaTop = lam(0x6a7a3a);
    for (let i = 0; i < 16; i++) { const a = R() * Math.PI * 2, r = 230 + R() * 220; const x = Math.cos(a) * r, z = Math.sin(a) * r; const h = 50 + R() * 70, rad = 30 + R() * 45;
      const m = new T.Mesh(new T.CylinderGeometry(rad, rad * 1.25, h, 9), mesaM); m.position.set(x, h / 2 - 5, z); m.rotation.y = R() * 3; g.add(m);
      const tp = new T.Mesh(new T.CylinderGeometry(rad * 0.98, rad, 2, 9), mesaTop); tp.position.set(x, h - 4, z); tp.rotation.y = m.rotation.y; g.add(tp); }
    // ===== CACHOEIRA (lá em x≈−170) =====
    const fallT = cvs(64, 256, (x, w, h) => { x.fillStyle = '#e8eef0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) { x.fillStyle = `rgba(170,130,90,${0.15 + (i % 4) * 0.05})`; x.fillRect((i * 23) % 60, (i * 41) % 256, 2, 30 + (i % 5) * 14); } });
    fallT.wrapS = fallT.wrapT = T.RepeatWrapping; fallT.repeat.set(1, 3);
    const fallM = new T.MeshBasicMaterial({ map: fallT, transparent: true, opacity: 0.85, side: T.DoubleSide, depthWrite: false });
    const fall = new T.Mesh(new T.PlaneGeometry(5, 52), fallM); fall.position.set(-161.5, 21, 22); fall.rotation.y = Math.PI / 2; g.add(fall);
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const mists = []; for (let i = 0; i < 14; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); g.add(sp); mists.push(sp); }
    // ===== VEGETAÇÃO =====
    const trunkG = merge([new T.CylinderGeometry(0.14, 0.22, 2.4, 6).translate(0, 1.2, 0)]);
    const crownG = merge([[0, 3.0, 0, 1.5], [0.8, 2.6, 0.3, 1.0], [-0.7, 2.7, -0.2, 1.1]].map(([x, y, z, r]) => new T.IcosahedronGeometry(r, 1).translate(x, y, z)));
    const shrubG = new T.IcosahedronGeometry(0.6, 0).scale(1, 0.6, 1).translate(0, 0.25, 0);
    const rockG = new T.DodecahedronGeometry(1, 0).scale(1, 0.6, 1);
    const flowerG = merge([0, 1, 2].map(k => new T.SphereGeometry(0.07, 5, 4).translate(Math.cos(k * 2.1) * 0.12, 0.45, Math.sin(k * 2.1) * 0.12)));
    const trees = [], shrubs = [], rocks = [], flowers = [];
    const village = (x, z) => x > -44 && x < 46 && z > -48 && z < 15;
    for (let i = 0; i < 6000 && trees.length < 260; i++) { const x = (R() - 0.5) * 360, z = -80 + R() * 130; if (village(x, z) || (z > 4 && z < 31) || H(x, z) > 20) continue; if (Math.hypot(x - CHA_VIG[0], z - CHA_VIG[1]) < 14) continue; trees.push([x, z, 0.7 + R() * 0.6, R() * 6]); }
    for (let x = -150; x < 160; x += 3 + R() * 4) { if (x > -40 && x < 44) continue; for (const z of [12 + R() * 2, 31 + R() * 2]) trees.push([x, z, 0.8 + R() * 0.5, R() * 6]); }
    for (let i = 0; i < 6000 && shrubs.length < 700; i++) { const x = (R() - 0.5) * 300, z = -70 + R() * 76; if (Math.abs(z + 2) < 2.4 && x > -40 && x < 44) continue; if (village(x, z) && R() < 0.75) continue; shrubs.push([x, z, 0.7 + R() * 0.8, R() * 6]); }
    for (let i = 0; i < 3000 && rocks.length < 160; i++) { const x = (R() - 0.5) * 300, z = -70 + R() * 110; if (x > -46 && x < 48 && z > -50 && z < 15) continue; if (z > 14 && z < 29 && x > -30 && x < 40) continue; rocks.push([x, z, 0.5 + R() * 1.6, R() * 6]); }
    for (let i = 0; i < 4000 && flowers.length < 500; i++) { const x = (R() - 0.5) * 240, z = -70 + R() * 70; if (village(x, z) && z > -20) continue; flowers.push([x, z, 0.8 + R() * 0.5, R() * 6]); }
    const put = (im, list, k = 1, lift = 0) => { list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z) - 0.1 + lift, z); dm.scale.setScalar(s * k + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; };
    const inst = (geo, mat, list, lift = 0) => { const im = new T.InstancedMesh(geo, mat, Math.max(1, list.length)); im.frustumCulled = false; g.add(im); put(im, list, 1, lift); return im; };
    const crownM = lam(0x4a7a32), shrubM = lam(0x7a8a3a);
    inst(trunkG, lam(0x5a4030), trees); inst(crownG, crownM, trees); inst(shrubG, shrubM, shrubs); inst(rockG, lam(0x9a8070), rocks, 0.1); inst(flowerG, new T.MeshBasicMaterial({ color: 0xf8f4e8 }), flowers);
    // pedras grandes no rio + a PEDRA
    const boulders = [[-24, 18, 1.8], [-10, 25, 1.3], [22, 19, 1.6], [34, 24, 2.0], [-40, 21, 1.5]];
    for (const [x, z, s] of boulders) { const b = new T.Mesh(rockG, lam(0x7a6a5a)); b.position.set(x, -3.0, z); b.scale.set(s * 1.4, s * 1.3, s); b.rotation.y = x; g.add(b); }
    const rock = new T.Mesh(new T.CylinderGeometry(1.5, 2.3, 2.6, 9), lam(0x6a5a4a)); rock.position.set(CHA_ROCK[0], -2.0, CHA_ROCK[1]); g.add(rock);
    const rockTop = new T.Mesh(new T.CylinderGeometry(1.35, 1.5, 0.15, 9), lam(0x7a6a58)); rockTop.position.set(CHA_ROCK[0], -0.75, CHA_ROCK[1]); g.add(rockTop);
    // espuma em volta das pedras (no nível da água)
    const rings = []; for (const [x, z, r] of [...boulders.map(b => [b[0], b[1], b[2] * 1.3]), [CHA_ROCK[0], CHA_ROCK[1], 2.3]]) { const m = new T.Mesh(new T.RingGeometry(r * 0.95, r * 1.35, 20), new T.MeshBasicMaterial({ color: 0xf4ece0, transparent: true, opacity: 0.55, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.userData.x = x; g.add(m); rings.push(m); }
    const shore = new T.Mesh(new T.PlaneGeometry(400, 0.5), new T.MeshBasicMaterial({ color: 0xf4ece0, transparent: true, opacity: 0.5, depthWrite: false })); shore.rotation.x = -Math.PI / 2; g.add(shore);
    // ===== ÁGUA (vértices seguem a cabeça d'água) =====
    const wT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#b8b8b8'; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.2})`; x.fillRect((i * 67) % w, (i * 113) % h, 22 + (i % 5) * 10, 2); } for (let i = 0; i < 50; i++) { x.fillStyle = 'rgba(60,60,60,0.5)'; x.fillRect((i * 89) % w, (i * 41) % h, 30, 2); } });
    wT.wrapS = wT.wrapT = T.RepeatWrapping; wT.repeat.set(40, 4);
    const waterM = new T.MeshPhongMaterial({ map: wT, color: 0x5a2410, emissive: 0x24384a, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.9 });
    const WG = new T.PlaneGeometry(340, 34, 340, 1); WG.rotateX(-Math.PI / 2); WG.translate(-5, 0, 21); const water = new T.Mesh(WG, waterM); water.frustumCulled = false; g.add(water);
    // espuma da frente da onda
    const foam = new T.Object3D();
    const foamS = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xd8c4a0, transparent: true, opacity: 0.8, depthWrite: false })); g.add(sp); foamS.push(sp); }
    // galhos/troncos e folhas
    const logs = []; for (let i = 0; i < 16; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.18, 0.22, 2.5 + R() * 2.5, 6), lam(0x5a4030)); l.rotation.set(Math.PI / 2, 0, R() * 3); l.userData = { o: R() * 26, z: 14 + R() * 15, r: R() * 6 }; g.add(l); logs.push(l); }
    const leafG = new T.CircleGeometry(0.45, 5).rotateX(-Math.PI / 2); const NL = 260; const leafIm = new T.InstancedMesh(leafG, new T.MeshBasicMaterial({ color: 0x8ac83a }), NL); leafIm.frustumCulled = false; g.add(leafIm);
    const leafS = []; for (let i = 0; i < NL; i++) leafS.push([R() * 340 - 175, 14 + R() * 15, R()]);
    // ===== CASAS (sobrados coloniais coloridos) =====
    const walls = [0xf2d46a, 0x6ab0d8, 0xe88a6a, 0x8ac87a, 0xf0e8d8, 0xd87aa8, 0xf0a84a, 0x7ad0c0];
    const winMs = [], smokes = [], soaks = [];
    const mkHouse = ([x, z, ry], i, base) => { const h = new T.Group(); h.position.set(x, base ?? H(x, z), z); h.rotation.y = ry; g.add(h);
      const w = new T.Mesh(new T.BoxGeometry(5, 3.2, 4), lam(walls[i % walls.length])); w.position.y = 1.6; h.add(w);
      const trim = new T.Mesh(new T.BoxGeometry(5.12, 0.2, 4.12), lam(0xffffff)); trim.position.y = 3.15; h.add(trim);
      const roof = new T.Mesh(new T.CylinderGeometry(0.01, 3.95, 1.4, 4, 1), lam(0xc0502a)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.82); roof.position.y = 3.9; h.add(roof);
      const door = new T.Mesh(new T.BoxGeometry(1.0, 2.1, 0.1), lam([0x2a5a9a, 0x3a7a3a, 0x8a2a2a][i % 3])); door.position.set(-1.1, 1.05, 2.02); h.add(door);
      const dfr = new T.Mesh(new T.BoxGeometry(1.25, 2.3, 0.06), lam(0xffffff)); dfr.position.set(-1.1, 1.12, 2.0); h.add(dfr);
      const wm = new T.MeshBasicMaterial({ color: 0x3a3a44 }); winMs.push(wm);
      for (const wx of [0.4, 1.6]) { const win = new T.Mesh(new T.BoxGeometry(0.75, 1.1, 0.1), wm); win.position.set(wx, 1.6, 2.02); h.add(win); const wf = new T.Mesh(new T.BoxGeometry(0.95, 1.3, 0.06), lam(0xffffff)); wf.position.set(wx, 1.6, 2.0); h.add(wf); }
      const chim = new T.Mesh(new T.BoxGeometry(0.5, 1.2, 0.5), lam(0xe8e0d0)); chim.position.set(1.6, 4.0, -1.0); h.add(chim);
      const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xdddddd, transparent: true, opacity: 0, depthWrite: false })); sp.scale.set(2, 2, 1); h.add(sp); smokes.push(sp);
      return h; };
    const houses = CHA_HOUSES.map((q, i) => mkHouse(q, i)); const more = CHA_MORE.map((q, i) => mkHouse(q, i + 3));
    const low = CHA_LOW.map((q, i) => { const h = mkHouse(q, i + 5); const sk = new T.Mesh(new T.BoxGeometry(5.06, 1, 4.06), new T.MeshLambertMaterial({ color: 0x5a3a1a, transparent: true, opacity: 0.75 })); sk.position.y = 0.5; h.add(sk); soaks.push(sk); return h; });
    const high = CHA_HIGH.map((q, i) => mkHouse(q, i + 1));
    // igrejinha
    const [chx, chz] = CHA_CHURCH; const ch = new T.Group(); ch.position.set(chx, H(chx, chz), chz); g.add(ch);
    const cw = new T.Mesh(new T.BoxGeometry(6, 4.2, 8), lam(0xf7f4ee)); cw.position.y = 2.1; ch.add(cw);
    const cr = new T.Mesh(new T.CylinderGeometry(0.01, 5.4, 2, 4, 1), lam(0xc0502a)); cr.rotation.y = Math.PI / 4; cr.scale.set(0.8, 1, 1.15); cr.position.y = 5.2; ch.add(cr);
    for (const sx of [-1, 1]) { const tw = new T.Mesh(new T.BoxGeometry(1.4, 6.6, 1.4), lam(0xf7f4ee)); tw.position.set(sx * 2.3, 3.3, 3.4); ch.add(tw); const tp = new T.Mesh(new T.ConeGeometry(1.0, 1.4, 4), lam(0x2a6ab0)); tp.rotation.y = Math.PI / 4; tp.position.set(sx * 2.3, 7.3, 3.4); ch.add(tp); }
    const cdoor = new T.Mesh(new T.BoxGeometry(1.5, 2.5, 0.1), lam(0x2a6ab0)); cdoor.position.set(0, 1.25, 4.02); ch.add(cdoor);
    // horta em terraços no Alto
    const garden = new T.Group(); g.add(garden); for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) { const x = -32 + j * 4.2, z = -24 - k * 3.2; const b = new T.Mesh(new T.BoxGeometry(3.4, 0.35, 2.2), lam(0x6a4a2a)); b.position.set(x, H(x, z) + 0.15, z); garden.add(b);
      for (let q = 0; q < 4; q++) { const pl = new T.Mesh(new T.IcosahedronGeometry(0.32, 0), lam(0x4aa03a)); pl.position.set(x - 1.2 + q * 0.8, H(x, z) + 0.5, z); garden.add(pl); } }
    // barracas do garimpo
    const tents = new T.Group(); g.add(tents); const tentG = new T.CylinderGeometry(0.01, 1.6, 1.8, 3).rotateZ(Math.PI / 2).rotateX(Math.PI / 2);
    for (let i = 0; i < 40; i++) { const x = -36 + R() * 74, z = -14 + R() * 24; const tn = new T.Mesh(new T.ConeGeometry(1.4, 1.7, 4), lam(0xf8f6f0)); tn.position.set(x, H(x, z) + 0.85, z); tn.rotation.y = R() * 3; tents.add(tn); }
    // ===== MORRO DO VIGIA =====
    const [vx, vz] = CHA_VIG; const vy = H(vx, vz); const vig = new T.Group(); vig.position.set(vx, vy, vz); g.add(vig);
    const hut = new T.Mesh(new T.BoxGeometry(2.6, 2.2, 2.6), lam(0xd8b890)); hut.position.set(-2.4, 1.1, -2.2); vig.add(hut);
    const hr = new T.Mesh(new T.ConeGeometry(2.3, 1.1, 4), lam(0xc0502a)); hr.rotation.y = Math.PI / 4; hr.position.set(-2.4, 2.75, -2.2); vig.add(hr);
    const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 6, 6), lam(0x6a4a2a)); pole.position.set(1.5, 3, -1.5); vig.add(pole);
    const flag = new T.Mesh(new T.PlaneGeometry(1.4, 0.9), new T.MeshLambertMaterial({ color: 0xd62828, side: T.DoubleSide })); flag.position.set(2.2, 5.5, -1.5); vig.add(flag);
    const frame = new T.Mesh(new T.BoxGeometry(0.12, 2.2, 1.8), lam(0x5a3a22)); frame.position.set(-0.2, 1.1, 1.6); vig.add(frame); const fr2 = new T.Mesh(new T.BoxGeometry(0.12, 0.12, 1.8), lam(0x5a3a22)); fr2.position.set(-0.2, 2.2, 1.6); vig.add(fr2);
    const bell = new T.Group(); bell.position.set(-0.2, 2.15, 1.6); vig.add(bell); const bm = new T.Mesh(new T.CylinderGeometry(0.15, 0.36, 0.55, 12, 1, true), new T.MeshLambertMaterial({ color: 0xc8a030, side: T.DoubleSide })); bm.position.y = -0.35; bell.add(bm);
    // rojão
    const rocket = new T.Mesh(new T.SphereGeometry(0.4, 8, 6), new T.MeshBasicMaterial({ color: 0xffe07a })); g.add(rocket);
    const trail = new T.Mesh(new T.CylinderGeometry(0.12, 0.3, 1, 6), new T.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.7 })); g.add(trail);
    const burst = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xff4020, transparent: true, depthWrite: false, fog: false })); g.add(burst);
    const sparks = []; for (let i = 0; i < 24; i++) { const s = new T.Mesh(new T.SphereGeometry(0.18, 5, 4), new T.MeshBasicMaterial({ color: i % 2 ? 0xff5020 : 0xffd040 })); s.userData.d = new T.Vector3(R() - 0.5, R() - 0.3, R() - 0.5).normalize(); g.add(s); sparks.push(s); }
    // corda
    const ropeM = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1, 6), lam(0xf0c860)); g.add(ropeM);
    // ===== GRUTA (Poço Encantado) =====
    const cave = new T.Group(); cave.position.set(CHA_CAVE[0], CHA_CAVE[1], CHA_CAVE[2]); g.add(cave);
    const dome = new T.Mesh(new T.SphereGeometry(16, 28, 18), new T.MeshLambertMaterial({ color: 0x4a3a30, side: T.BackSide })); dome.scale.set(1, 0.6, 1); dome.position.y = 2; cave.add(dome);
    const cfloor = new T.Mesh(new T.CircleGeometry(16, 28), lam(0x5a4a3a)); cfloor.rotation.x = -Math.PI / 2; cfloor.position.y = -2.2; cave.add(cfloor);
    const poolM = new T.MeshPhongMaterial({ color: 0x1a8aff, emissive: 0x0a4aa0, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.92 }); const pool = new T.Mesh(new T.CircleGeometry(7, 32), poolM); pool.rotation.x = -Math.PI / 2; pool.position.set(0, -2.1, -3); cave.add(pool);
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; const st = new T.Mesh(new T.ConeGeometry(0.3 + (i % 3) * 0.15, 1.2 + (i % 4) * 0.7, 6), lam(0x7a6a58)); st.rotation.x = Math.PI; st.position.set(Math.cos(a) * (8 + (i % 3) * 2), 9.2 - (i % 4) * 0.5, Math.sin(a) * (8 + (i % 3) * 2)); cave.add(st); }
    const beamM = new T.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.35, depthWrite: false, side: T.DoubleSide }); const beam = new T.Mesh(new T.CylinderGeometry(0.9, 1.6, 13, 16, 1, true), beamM); beam.position.set(1.5, 4.2, -3); beam.rotation.z = 0.25; cave.add(beam);
    const caveL = new T.PointLight(0x6ab8ff, 0, 30, 1.2); caveL.position.set(0, 1, -3); cave.add(caveL); const caveL2 = new T.PointLight(0xffd8a8, 0.8, 30, 1.2); caveL2.position.set(0, 6, 6); cave.add(caveL2);
    // ===== CÉU: nuvens, nuvem de chuva longe, chuva, estrelas =====
    const clouds = []; for (let i = 0; i < 30; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 160 + R() * 240; sp.position.set(Math.cos(a) * r, 90 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 60; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const farC = []; for (let i = 0; i < 16; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0x2a2e36, transparent: true, opacity: 0, depthWrite: false, fog: false })); sp.position.set(-180 - R() * 90, 40 + R() * 26, -60 + R() * 140); const s = 80 + R() * 60; sp.scale.set(s * 1.6, s * 0.8, 1); g.add(sp); farC.push(sp); }
    const farR = []; const frT = cvs(32, 128, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(60,64,72,0.9)'); gr.addColorStop(1, 'rgba(60,64,72,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    for (let i = 0; i < 8; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: frT, transparent: true, opacity: 0, depthWrite: false, fog: false })); sp.position.set(-210 - R() * 100, 28, -30 + R() * 100); sp.scale.set(40 + R() * 30, 60, 1); g.add(sp); farR.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1800 * 3); for (let i = 0; i < 1800; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); g.add(stars);
    g.userData.houses = houses; g.userData.low = low; g.userData.high = high;
    return { bg: 0xd8ecf8, fog: [0xd8ecf8, 160, 760], hemi: [0xffffff, 0x8a7a5a, 1.0], sun: [0xfff4e0, 1.05, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const top = st ? 0x1e242a : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : 0x2a7ed6, hor = st ? 0x3a4248 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : 0xd8ecf8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x3a4048, 30, 220] : ni ? [0x141a3a, 90, 600] : du ? [0xe8905a, 140, 700] : da ? [0xf0b080, 130, 700] : [0xd8ecf8, 160, 760];
        this.hemi = st ? [0x9aa4b0, 0x2a2a28, 0.8] : ni ? [0x6a80c8, 0x101828, 0.5] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xffffff, 0x8a7a5a, 1.0];
        this.sun = st ? [0xc8d0d8, 0.2, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 40]] : du ? [0xff9a50, 0.95, [-90, 18, 40]] : da ? [0xffb070, 0.85, [90, 15, 40]] : [0xfff4e0, 1.05, [60, 80, 30]];
        const dry = p.dry || 0; const key = dry.toFixed(2); if (g.userData.key !== key) { g.userData.key = key; paint(dry); crownM.color.set(new T.Color(0x4a7a32).lerp(new T.Color(0x9a8a4a), dry * 0.6)); shrubM.color.set(new T.Color(0x7a8a3a).lerp(new T.Color(0xc0a060), dry)); }
        // água
        const pos = WG.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, CHA_LVL(p, pos.getX(i))); pos.needsUpdate = true; WG.computeVertexNormals();
        const mud = p.muddy || 0; waterM.color.set(new T.Color(0x5a2410).lerp(new T.Color(0xa07040), mud)); waterM.emissive.set(new T.Color(0x24384a).lerp(new T.Color(0x3a2a18), mud)); waterM.opacity = 0.9 + mud * 0.08; wT.offset.x = -t * (0.04 + (p.surge || 0) * 0.08);
        rings.forEach(r => { const y = CHA_LVL(p, r.userData.x); r.position.y = y + 0.03; r.visible = y < -0.85; r.material.opacity = 0.45 + Math.sin(t * 3 + r.userData.x) * 0.1; });
        { const L0 = CHA_LVL(p, 0); let zz = 4; for (let k = 0; k < 40; k++) { const zm = 4 + k * 0.3; if (H(0, zm) <= L0) { zz = zm; break; } } shore.position.set(-5, L0 + 0.03, zz + Math.sin(t * 1.5) * 0.15); shore.visible = L0 < -0.3 && !(p.surge > 0.01 && (p.wave ?? 1e4) < 200); }
        const sg = p.surge || 0, wv = p.wave ?? 1e4; const fv = sg > 0.01 && wv > -170 && wv < 170; foamS.forEach(s => s.visible = fv);
        if (fv) { const top = CHA_LVL(p, wv - 6);
          foamS.forEach((s, i) => { const z = 5 + (i % 20) * 1.6, back = i >= 20 ? 3 : 0; s.position.set(wv - 1 - back + Math.sin(t * 5 + i) * 0.6, top + 0.5 + Math.sin(t * 7 + i * 2) * 0.35 - back * 0.2, z); s.scale.setScalar(3.2 + (i % 3) * 0.8); s.material.opacity = 0.9; }); }
        const db = p.debris || 0; logs.forEach((l, i) => { const on = db > i / logs.length; l.visible = on && wv < 1e3; if (!l.visible) return; const x = wv - 2 - l.userData.o; l.position.set(x, CHA_LVL(p, x) + 0.1, l.userData.z); l.rotation.z = l.userData.r + t * 0.8; });
        const lv = p.leaves || 0; leafS.forEach(([x0, z, r], i) => { const on = r < lv; let x = ((x0 + t * 2.2 + 175) % 340) - 175; dm.position.set(x, CHA_LVL(p, x) + 0.05, z + Math.sin(t + i) * 0.3); dm.scale.setScalar(on ? 1 : 1e-4); dm.rotation.set(0, r * 6 + t, 0); dm.updateMatrix(); leafIm.setMatrixAt(i, dm.matrix); }); leafIm.instanceMatrix.needsUpdate = true;
        // cachoeira
        const fl = p.fall ?? 0.5; fall.scale.x = 0.5 + fl * 1.6; fallM.opacity = 0.6 + fl * 0.35; fallM.color.set(new T.Color(0xffffff).lerp(new T.Color(0xc8a070), mud)); fallT.offset.y = t * (0.8 + fl * 1.2);
        mists.forEach((s, i) => { const k = ((t * 0.15 + i / mists.length) % 1); s.position.set(-158 + k * 10, 0 + k * 8 + (i % 3), 22 + Math.sin(i * 2.3) * 6); s.scale.setScalar(8 + k * 14 + fl * 6); s.material.opacity = (0.35 + fl * 0.3) * (1 - k); });
        // casas
        low.forEach(h => h.visible = (p.low ?? 1) > 0.5); soaks.forEach(s => s.visible = (p.soak || 0) > 0.01); high.forEach(h => h.visible = (p.moved || 0) > 0.5); more.forEach(h => h.visible = !!p.more);
        garden.visible = !!p.garden; tents.visible = !!p.tents; houses.forEach(h => h.visible = !p.tents); ch.visible = !p.tents; if (p.tents) { low.forEach(h => h.visible = false); high.forEach(h => h.visible = false); more.forEach(h => h.visible = false); }
        winMs.forEach(m => m.color.set(ni || st || p.lamp ? 0xffd07a : 0x3a3a44));
        smokes.forEach((s, i) => { s.material.opacity = p.smoke ? 0.5 : 0; s.position.set(1.6, 4.9 + ((t * 0.6 + i * 0.3) % 1.5), -1.0); });
        // vigia
        bell.rotation.x = Math.sin(t * 9) * 0.6 * (p.bell || 0); flag.rotation.y = Math.sin(t * 3) * 0.3;
        const fr = p.flare || 0; const up = cl(fr / 0.55), bs = cl((fr - 0.55) / 0.45); const by = vy + 6 + up * 40;
        rocket.visible = fr > 0.001 && fr < 0.56; trail.visible = rocket.visible; if (rocket.visible) { rocket.position.set(vx + 2, by, vz + 2); trail.position.set(vx + 2, by - 1.6, vz + 2); trail.scale.y = 3; }
        burst.visible = bs > 0.001 && bs < 1; sparks.forEach(s => { s.visible = burst.visible; if (s.visible) { s.position.set(vx + 2 + s.userData.d.x * bs * 12, vy + 46 + s.userData.d.y * bs * 12 - bs * bs * 4, vz + 2 + s.userData.d.z * bs * 12); s.scale.setScalar(1.4 * (1 - bs) + 0.2); } });
        if (burst.visible) { burst.position.set(vx + 2, vy + 46, vz + 2); burst.scale.setScalar(6 + bs * 18); burst.material.opacity = 0.9 * (1 - bs); }
        // corda
        const rp2 = p.rope; ropeM.visible = !!rp2; if (rp2) { const a = new T.Vector3(...rp2.a), b = new T.Vector3(...rp2.b); const d = b.clone().sub(a); ropeM.position.copy(a).add(b).multiplyScalar(0.5); ropeM.scale.set(1, d.length(), 1); ropeM.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); }
        // gruta
        beam.visible = (p.beam ?? 1) > 0.01; beamM.opacity = 0.35 * (p.beam ?? 1); caveL.intensity = 1.6 * (p.beam ?? 1) + 0.3;
        // céu
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x30343a : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : (i % 3 === 0 ? 0.7 : 0); });
        const far = p.far || 0; farC.forEach(c => c.material.opacity = 0.97 * far); farR.forEach((r, i) => { r.material.opacity = 0.7 * far; r.position.y = 28 + Math.sin(t * 2 + i) * 1; });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { const ra = p.rainAt || [0, 0, 0]; for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y + (ra[2] || 0); rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(ra[0], 0, ra[1]); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
