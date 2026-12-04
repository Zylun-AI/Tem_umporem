// Cenário "pantanal": vila numa cordilheira (terra mais alta) no Pantanal (longo "no Pantanal").
//  - CHÃO: planície quase plana (y≈0). CORDILHEIRA (morrinho com mata) centrada em (0,−2), raio ~24, topo y≈1,2. Use g.userData.H(x,z).
//    BAÍA (lagoa) em PAN_BAIA=(−46,22), raio ~16, fundo y≈−1,6. Serra do Amolar bem longe em −x.
//  - VILA "Tuiuiú": casas de madeira em PALAFITAS em PAN_HOUSES (assoalho em H+1,3; varanda + escada virada pro centro); praça livre x −5..5, z −5..8.
//    Fogueira em (0,H,2) {fire}. Ninhal do tuiuiú (árvore alta + ninho) em PAN_NEST=(15,−15) {tuiu}. Curral em (24,12) (cerca 10×8).
//  - p.water 0..1 nível da água: 0 = seca (só a baía tem água, y≈−1), 0,6 ≈ cheia (planície coberta, y≈0,14; cordilheira seca), 0,75 = cheia grande (y≈0,42).
//  - p.dry 0..1 (capim seco/amarelo-palha), p.green 0..1 (rebrota verde), p.ipe 0..1 (ipês floridos amarelos).
//  - GADO: p.herd = {x, z, r, n 0..1, walk, ry} (até 30 cabeças, brancas e malhadas; walk = andando na direção ry). Cavalo: palito a:'ride' em H+0,78 (ver c.PROPS? não — use p.horses [[x,z,ry,walk]]).
//  - JACARÉS: p.jac 0..1 na margem da baía. CAPIVARAS: p.capy 0..1 perto da baía. TUIUIÚS: p.tuiu (ninho com 2 aves), p.fly 0..1 (bando voando).
//  - CHALANA (barco de madeira com cobertura): p.boat = {x, z, ry} (flutua no nível da água). Frente do barco: ry=0 aponta +z.
//  - FOGO vindo de −z: p.fireZ = z da frente de fogo (linha em x −160..160; ex. −160 longe → −34 no aceiro). Atrás dela (z < fireZ) o chão fica queimado.
//    p.backZ = z da linha do CONTRAFOGO (anda de −28 pra −z); entre backZ e −28 também fica queimado. p.burnt = z: tudo com z < burnt queimado (sem chamas).
//    p.aceiro 0..1 = faixa de terra limpa em z −29..−26 (x −90..90), aberta da esquerda pra direita. p.smoke 0..1 colunas de fumaça na frente.
//    p.bolt = [x,z] raio caindo. p.embers 0..1 fagulhas no ar perto da vila.
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'smoke' (céu laranja de queimada)|'storm'; p.rain 0..1; p.stars; p.more (mais casas, anos depois).
// Câmera: fique fora das casas (>3 m do centro), longe das palmeiras (>1 m) e do gado (>2 m).
export const PAN_HOUSES = [[-10, -5], [-9, 7], [9, 7], [10, -5], [0, -13]];
export const PAN_MORE = [[-17, 2], [17, 1], [-6, -19], [7, -20]];
export const PAN_BAIA = [-46, 22];
export const PAN_NEST = [15, -15];
export function pantanalEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const [BX, BZ] = PAN_BAIA;
  const ss = (k) => k * k * (3 - 2 * k);
  const H = (x, z) => {
    let h = (Math.sin(x * 0.05) * Math.cos(z * 0.043) + Math.sin(x * 0.017 + z * 0.021)) * 0.08;
    const d = Math.hypot(x, z + 2); h += 1.2 * ss(clamp((34 - d) / 12));
    const b = Math.hypot(x - BX, z - BZ); if (b < 20) h = lerp(h, -1.6, ss(clamp((20 - b) / 8)));
    return h;
  };
  mkEnv('pantanal', (g) => {
    const R = rng(1616); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(900, 900, 230, 230); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const kind = [], noise = [], zs = [], xs = [];
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); const y = H(x, z); tp.setY(i, y); xs.push(x); zs.push(z); kind.push(Math.hypot(x, z - 1.5) < 8 ? 1 : (y < -0.5 ? 2 : (Math.hypot(x, z + 2) < 26 ? 3 : 0))); noise.push((Math.sin(x * 0.7) * Math.cos(z * 0.6) + Math.sin(x * 0.23 - z * 0.31) + 2) * 0.25); }
    TG.computeVertexNormals(); const ground = new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })); g.add(ground);
    // serra do Amolar (longe)
    for (const [x, z, r, h] of [[-420, -160, 120, 55], [-460, 40, 150, 70], [-430, 220, 110, 45]]) { const m = new T.Mesh(new T.ConeGeometry(r, h, 18), lam(0x5a6a6a)); m.position.set(x, h / 2 - 4, z); m.scale.z = 1.6; g.add(m); }
    // ===== ÁGUA =====
    const waterM = new T.MeshPhongMaterial({ color: 0x4f86a0, emissive: 0x0a1a24, specular: 0x8899aa, shininess: 60, transparent: true, opacity: 0.9 });
    const water = new T.Mesh(new T.PlaneGeometry(900, 900), waterM); water.rotation.x = -Math.PI / 2; g.add(water);
    // aguapés (manchas verdes) na água
    const agP = []; for (let i = 0; i < 160; i++) { const a = R() * 6.283, r = 30 + R() * 140; agP.push([Math.cos(a) * r, Math.sin(a) * r - 2, 0.8 + R() * 2.2]); }
    for (let i = 0; i < 25; i++) { const a = R() * 6.283, r = R() * 13; agP.push([BX + Math.cos(a) * r, BZ + Math.sin(a) * r, 0.6 + R()]); }
    const agI = new T.InstancedMesh(new T.CircleGeometry(1, 7).rotateX(-Math.PI / 2), lam(0x4a8a3a), agP.length); g.add(agI); agI.frustumCulled = false;
    // ===== CAPIM =====
    const tufts = []; for (let i = 0; i < 3200; i++) { const a = R() * Math.PI * 2, r = 6 + Math.pow(R(), 0.65) * 170; const x = Math.cos(a) * r, z = Math.sin(a) * r - 2; if (Math.hypot(x, z - 1.5) < 9) continue; if (Math.hypot(x - BX, z - BZ) < 17) continue; if (PAN_HOUSES.some(([hx, hz]) => Math.hypot(x - hx, z - hz) < 3.4)) continue; tufts.push([x, z, 0.5 + R() * 0.8]); }
    const tuftG = new T.ConeGeometry(0.33, 1, 5); tuftG.translate(0, 0.5, 0); const tuftM = new T.MeshLambertMaterial({ color: 0x8aa040 });
    const tuftI = new T.InstancedMesh(tuftG, tuftM, tufts.length); tuftI.frustumCulled = false; g.add(tuftI); const dm = new T.Object3D();
    // ===== ÁRVORES =====
    const trunkM = lam(0x6a5444), palmM = lam(0x5a8a3a), canopyM = lam(0x3f7a34), ipeM = lam(0xf2c81a);
    const palms = []; const palm = (x, z, s) => { const p = new T.Group(); p.position.set(x, H(x, z), z); g.add(p); const tr = new T.Mesh(new T.CylinderGeometry(0.16 * s, 0.22 * s, 7 * s, 7), trunkM); tr.position.y = 3.5 * s; tr.rotation.z = (R() - 0.5) * 0.08; p.add(tr);
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; const f = new T.Mesh(new T.CircleGeometry(1.15 * s, 9, -0.7, 1.4), new T.MeshLambertMaterial({ color: 0x5a8a3a, side: T.DoubleSide })); f.position.set(Math.cos(a) * 0.9 * s, 7 * s + 0.2, Math.sin(a) * 0.9 * s); f.rotation.set(-0.5 - R() * 0.3, -a + Math.PI / 2, 0, 'YXZ'); f.rotation.order = 'YXZ'; f.rotation.y = -a; f.rotation.x = -0.9; p.add(f); palms.push(f); }
      return p; };
    const blobTree = (x, z, s, m) => { const t = new T.Group(); t.position.set(x, H(x, z), z); g.add(t); const tr = new T.Mesh(new T.CylinderGeometry(0.25 * s, 0.4 * s, 4 * s, 7), trunkM); tr.position.y = 2 * s; t.add(tr);
      const cr = []; for (const [dx, dy, dz, r] of [[0, 4.6, 0, 2.2], [1.4, 4.1, 0.6, 1.5], [-1.3, 4.2, -0.5, 1.6], [0.2, 5.3, -0.9, 1.4]]) { const c = new T.Mesh(new T.SphereGeometry(r * s, 9, 7), m); c.position.set(dx * s, dy * s, dz * s); t.add(c); cr.push(c); } t.userData.cr = cr; return t; };
    // mata da cordilheira (anel em volta da vila) + palmeiras carandá
    const mata = []; for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + R() * 0.1, r = 20 + R() * 7; const x = Math.cos(a) * r, z = Math.sin(a) * r - 2; if (z > 8 && Math.abs(x) < 9) continue; if (Math.hypot(x - 24, z - 12) < 9) continue; if (z < -16 && Math.abs(x) < 7) continue; mata.push(blobTree(x, z, 0.8 + R() * 0.5, canopyM)); }
    for (let i = 0; i < 30; i++) { const a = R() * 6.283, r = 14 + R() * 14; const x = Math.cos(a) * r, z = Math.sin(a) * r - 2; if (PAN_HOUSES.concat(PAN_MORE).some(([hx, hz]) => Math.hypot(x - hx, z - hz) < 4.5)) continue; if (Math.hypot(x - 24, z - 12) < 7) continue; if (z < -16 && Math.abs(x) < 6) continue; palm(x, z, 0.9 + R() * 0.4); }
    for (let i = 0; i < 70; i++) { const a = R() * 6.283, r = 40 + R() * 160; const x = Math.cos(a) * r, z = Math.sin(a) * r - 2; if (Math.hypot(x - BX, z - BZ) < 19) continue; if (Math.abs(z + 27.5) < 4) continue; palm(x, z, 0.9 + R() * 0.5); }
    // capões (ilhas de mata) na planície
    const capoes = []; for (const [cx, cz] of [[60, -70], [-80, -90], [110, 30], [-30, 90], [70, 95], [-120, -20], [20, -140], [-60, -160]]) for (let k = 0; k < 6; k++) capoes.push(blobTree(cx + (R() - 0.5) * 12, cz + (R() - 0.5) * 12, 0.9 + R() * 0.5, canopyM));
    const ipes = [[-4, -9], [13, 3], [-16, -10], [5, 15]].map(([x, z]) => blobTree(x, z, 0.85, ipeM));
    // ===== NINHAL DO TUIUIÚ =====
    const [NX, NZ] = PAN_NEST; const nt = new T.Group(); nt.position.set(NX, H(NX, NZ), NZ); g.add(nt);
    const ntr = new T.Mesh(new T.CylinderGeometry(0.35, 0.6, 9, 8), trunkM); ntr.position.y = 4.5; nt.add(ntr);
    for (const [dx, dz] of [[-1, 0.3], [1, -0.2], [0.2, 1]]) { const b = new T.Mesh(new T.CylinderGeometry(0.1, 0.18, 3, 6), trunkM); b.position.set(dx * 1.0, 8.8, dz * 1.0); b.rotation.set(dz * 0.8, 0, -dx * 0.8); nt.add(b); }
    const nest = new T.Mesh(new T.CylinderGeometry(1.5, 1.1, 0.5, 12), lam(0x7a5a3a)); nest.position.y = 10; nt.add(nest);
    const mkStork = () => { const s = new T.Group(); const body = new T.Mesh(new T.SphereGeometry(0.4, 10, 8), lam(0xf4f4f4)); body.scale.set(0.8, 0.8, 1.4); body.position.y = 1.0; s.add(body);
      const neck = new T.Mesh(new T.CylinderGeometry(0.09, 0.12, 0.7, 7), lam(0x111111)); neck.position.set(0, 1.45, 0.4); neck.rotation.x = 0.3; s.add(neck); const col = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 0.14, 8), lam(0xd62020)); col.position.set(0, 1.18, 0.32); s.add(col);
      const hd = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), lam(0x111111)); hd.position.set(0, 1.82, 0.5); s.add(hd); const bk = new T.Mesh(new T.ConeGeometry(0.06, 0.55, 6), lam(0x222222)); bk.position.set(0, 1.78, 0.8); bk.rotation.x = 1.75; s.add(bk);
      for (const sx of [-0.12, 0.12]) { const l = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.8, 5), lam(0x222222)); l.position.set(sx, 0.4, 0); s.add(l); }
      const wings = []; for (const sx of [-1, 1]) { const w = new T.Mesh(new T.BoxGeometry(1.2, 0.04, 0.5), lam(0x222222)); w.geometry.translate(sx * 0.6, 0, 0); w.position.set(sx * 0.2, 1.1, -0.05); s.add(w); wings.push(w); } s.userData.wings = wings; return s; };
    const storks = [mkStork(), mkStork()]; storks[0].position.set(-0.5, 10.2, 0); storks[1].position.set(0.6, 10.2, 0.2); storks[1].rotation.y = 2.4; storks.forEach(s => { s.userData.wings.forEach(w => w.visible = false); nt.add(s); });
    const flock = []; for (let i = 0; i < 9; i++) { const s = mkStork(); g.add(s); flock.push(s); }
    // ===== CASAS EM PALAFITA =====
    const woodM = lam(0x9a6a40), woodD = lam(0x6a4a2a), roofM = lam(0xb85a3a), roofP = lam(0xc9a55a);
    const mkHouse = (x, z, pal) => { const h = new T.Group(); const y0 = H(x, z); h.position.set(x, y0, z); h.rotation.y = Math.atan2(-x, -z - 1); g.add(h);
      for (const [px, pz] of [[-2, -1.6], [2, -1.6], [-2, 1.6], [2, 1.6], [-2, 2.9], [2, 2.9], [0, -1.6]]) { const st = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 1.6, 6), woodD); st.position.set(px, 0.6, pz); h.add(st); }
      const fl = new T.Mesh(new T.BoxGeometry(4.4, 0.15, 4.8), woodD); fl.position.set(0, 1.25, 0.65); h.add(fl);
      const wall = new T.Mesh(new T.BoxGeometry(4.2, 2.3, 3.4), woodM); wall.position.set(0, 2.45, 0); h.add(wall);
      const door = new T.Mesh(new T.BoxGeometry(0.9, 1.8, 0.08), woodD); door.position.set(-0.8, 2.2, 1.72); h.add(door);
      const win = new T.Mesh(new T.BoxGeometry(0.9, 0.7, 0.08), lam(0x2a1a10)); win.position.set(1.0, 2.6, 1.72); h.add(win); h.userData.win = win;
      const rf = new T.Mesh(new T.CylinderGeometry(0.01, 3.0, 1.6, 4, 1), pal ? roofP : roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(1.15, 1, 1.45); rf.position.set(0, 4.35, 0.5); h.add(rf);
      for (const sx of [-2.1, 2.1]) { const r = new T.Mesh(new T.BoxGeometry(0.08, 0.9, 0.08), woodD); r.position.set(sx, 1.75, 2.95); h.add(r); } const rail = new T.Mesh(new T.BoxGeometry(4.2, 0.08, 0.08), woodD); rail.position.set(0, 2.15, 2.95); rail.scale.x = 0.62; rail.position.x = 0.8; h.add(rail);
      for (let k = 0; k < 6; k++) { const s = new T.Mesh(new T.BoxGeometry(1.0, 0.08, 0.3), woodD); s.position.set(-1.3, 1.15 - k * 0.2, 3.1 + k * 0.25); h.add(s); }
      return h; };
    const houses = PAN_HOUSES.map(([x, z], i) => mkHouse(x, z, i % 2)); const more = PAN_MORE.map(([x, z], i) => mkHouse(x, z, (i + 1) % 2));
    // fogueira
    const fire = new T.Group(); fire.position.set(0, H(0, 2), 2); g.add(fire); for (let i = 0; i < 5; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.1, 6), lam(0x4a2a18)); l.rotation.set(Math.PI / 2, i * 1.25, 0.35); l.position.y = 0.12; fire.add(l); }
    const flame = new T.Mesh(new T.ConeGeometry(0.4, 1.1, 8), new T.MeshBasicMaterial({ color: 0xffa030 })); flame.position.y = 0.6; fire.add(flame); const fLight = new T.PointLight(0xff9a40, 0, 30, 1.4); fLight.position.y = 1.5; fire.add(fLight);
    // curral
    const cur = new T.Group(); cur.position.set(24, H(24, 12), 12); g.add(cur); for (let i = 0; i < 36; i++) { const u = i / 36 * 4; const sd = Math.floor(u), f = u - sd; const [px, pz] = sd === 0 ? [-5 + 10 * f, -4] : sd === 1 ? [5, -4 + 8 * f] : sd === 2 ? [5 - 10 * f, 4] : [-5, 4 - 8 * f]; if (sd === 3 && f > 0.35 && f < 0.65) continue; const p = new T.Mesh(new T.BoxGeometry(0.15, 1.3, 0.15), woodD); p.position.set(px, 0.65, pz); cur.add(p); }
    for (const [w, d, x, z] of [[10, 0.08, 0, -4], [10, 0.08, 0, 4], [0.08, 8, 5, 0]]) for (const y of [0.6, 1.1]) { const r = new T.Mesh(new T.BoxGeometry(w, 0.08, d), woodD); r.position.set(x, y, z); cur.add(r); }
    // ===== GADO =====
    const cowW = lam(0xeeeae0), cowB = lam(0x8a5a3a), cowK = lam(0x2a2420);
    const cows = []; for (let i = 0; i < 30; i++) { const m = i % 3 === 0 ? cowB : cowW; const c = new T.Group(); g.add(c); const b = new T.Mesh(new T.BoxGeometry(0.85, 0.8, 1.8), m); b.position.y = 1.05; c.add(b);
      const hump = new T.Mesh(new T.BoxGeometry(0.5, 0.3, 0.4), m); hump.position.set(0, 1.5, 0.6); c.add(hump);
      const hd = new T.Group(); hd.position.set(0, 1.3, 1.0); c.add(hd); const hm = new T.Mesh(new T.BoxGeometry(0.42, 0.45, 0.65), m); hm.position.set(0, -0.05, 0.25); hd.add(hm); for (const sx of [-1, 1]) { const hn = new T.Mesh(new T.ConeGeometry(0.05, 0.35, 5), lam(0xd8d0b8)); hn.position.set(sx * 0.22, 0.25, 0.05); hn.rotation.z = -sx * 0.6; hd.add(hn); const ear = new T.Mesh(new T.BoxGeometry(0.25, 0.08, 0.14), m); ear.position.set(sx * 0.3, 0.05, 0.1); hd.add(ear); }
      const legs = []; for (const [lx, lz] of [[-0.3, 0.7], [0.3, 0.7], [-0.3, -0.7], [0.3, -0.7]]) { const lg = new T.Group(); lg.position.set(lx, 0.7, lz); c.add(lg); const lm = new T.Mesh(new T.BoxGeometry(0.16, 0.7, 0.16), cowK); lm.position.y = -0.35; lg.add(lm); legs.push(lg); }
      c.userData = { hd, legs, ox: (R() - 0.5) * 2, oz: (R() - 0.5) * 2, r: R() }; cows.push(c); }
    // cavalos
    const horseM = lam(0x7a4a2a); const horses = []; for (let i = 0; i < 4; i++) { const h = new T.Group(); g.add(h); const b = new T.Mesh(new T.BoxGeometry(0.6, 0.65, 1.6), horseM); b.position.y = 1.15; h.add(b);
      const nk = new T.Mesh(new T.BoxGeometry(0.35, 0.9, 0.4), horseM); nk.position.set(0, 1.6, 0.85); nk.rotation.x = 0.5; h.add(nk); const hd = new T.Mesh(new T.BoxGeometry(0.3, 0.32, 0.65), horseM); hd.position.set(0, 2.0, 1.2); h.add(hd);
      const mane = new T.Mesh(new T.BoxGeometry(0.1, 0.8, 0.3), lam(0x2a1a10)); mane.position.set(0, 1.75, 0.75); mane.rotation.x = 0.5; h.add(mane); const sad = new T.Mesh(new T.BoxGeometry(0.66, 0.12, 0.6), lam(0x4a2a1a)); sad.position.set(0, 1.5, 0.05); h.add(sad);
      const legs = []; for (const [lx, lz] of [[-0.2, 0.65], [0.2, 0.65], [-0.2, -0.65], [0.2, -0.65]]) { const lg = new T.Group(); lg.position.set(lx, 0.85, lz); h.add(lg); const lm = new T.Mesh(new T.BoxGeometry(0.13, 0.85, 0.13), lam(0x4a2a1a)); lm.position.y = -0.42; lg.add(lm); legs.push(lg); }
      h.userData.legs = legs; horses.push(h); }
    // ===== JACARÉS / CAPIVARAS =====
    const jacs = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + R() * 0.2; const j = new T.Group(); g.add(j); const b = new T.Mesh(new T.BoxGeometry(0.45, 0.22, 1.5), lam(0x3a4a2a)); b.position.y = 0.11; j.add(b);
      const sn = new T.Mesh(new T.BoxGeometry(0.28, 0.14, 0.6), lam(0x3a4a2a)); sn.position.set(0, 0.08, 1.0); j.add(sn); const tl = new T.Mesh(new T.ConeGeometry(0.16, 1.3, 5), lam(0x34422a)); tl.rotation.x = -Math.PI / 2; tl.position.set(0, 0.08, -1.35); j.add(tl);
      for (const sx of [-0.06, 0.06]) { const e = new T.Mesh(new T.SphereGeometry(0.045, 6, 4), lam(0xd8c860)); e.position.set(sx * 2, 0.2, 0.7); j.add(e); }
      const r = 12.5 + R() * 3; j.position.set(BX + Math.cos(a) * r, 0, BZ + Math.sin(a) * r); j.rotation.y = Math.atan2(BX - j.position.x, BZ - j.position.z) + (R() - 0.5) * 0.8; jacs.push(j); }
    const capys = []; for (let i = 0; i < 6; i++) { const c = new T.Group(); g.add(c); const b = new T.Mesh(new T.BoxGeometry(0.55, 0.5, 0.9), lam(0x8a5a32)); b.position.y = 0.45; c.add(b); const hd = new T.Mesh(new T.BoxGeometry(0.35, 0.38, 0.4), lam(0x7a4a2a)); hd.position.set(0, 0.6, 0.55); c.add(hd);
      const a = 2.2 + i * 0.25; const r = 20 + (i % 2) * 2; c.position.set(BX + Math.cos(a) * r, 0, BZ + Math.sin(a) * r); c.rotation.y = i * 1.3; capys.push(c); }
    // ===== CHALANA =====
    const boat = new T.Group(); g.add(boat); const hull = new T.Mesh(new T.BoxGeometry(2.4, 0.8, 8), lam(0x2a6a8a)); hull.position.y = 0.1; boat.add(hull); const bow = new T.Mesh(new T.CylinderGeometry(0.01, 1.2, 0.8, 3), lam(0x2a6a8a)); bow.rotation.set(0, Math.PI, 0); bow.scale.set(1, 1, 1.6); bow.position.set(0, 0.1, 4.4); boat.add(bow);
    const deck = new T.Mesh(new T.BoxGeometry(2.2, 0.06, 8.6), lam(0x9a6a40)); deck.position.y = 0.52; boat.add(deck); for (const [px, pz] of [[-1, -3], [1, -3], [-1, 1], [1, 1]]) { const p = new T.Mesh(new T.BoxGeometry(0.08, 1.9, 0.08), woodD); p.position.set(px, 1.5, pz); boat.add(p); }
    const cover = new T.Mesh(new T.BoxGeometry(2.4, 0.1, 4.6), lam(0xf2efe6)); cover.position.set(0, 2.45, -1); boat.add(cover);
    // ===== FOGO =====
    const flameT = cvs(64, 128, (x, w, h) => { const gr = x.createRadialGradient(32, 96, 4, 32, 80, 60); gr.addColorStop(0, 'rgba(255,250,200,1)'); gr.addColorStop(0.35, 'rgba(255,170,40,.95)'); gr.addColorStop(0.7, 'rgba(230,70,20,.6)'); gr.addColorStop(1, 'rgba(120,20,0,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(32, 0); x.quadraticCurveTo(60, 70, 50, 110); x.quadraticCurveTo(32, 128, 14, 110); x.quadraticCurveTo(4, 70, 32, 0); x.fill(); });
    const NF = 420; const mkLine = () => { const sp = []; for (let i = 0; i < NF; i++) { const m = new T.Sprite(new T.SpriteMaterial({ map: flameT, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); m.userData = { x: -160 + (i / NF) * 320 + (R() - 0.5) * 1.5, dz: (R() - 0.5) * 2.4, s: 0.7 + R() * 1.3, ph: R() * 6 }; g.add(m); sp.push(m); } return sp; };
    const lineA = mkLine(), lineB = mkLine();
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const smokes = []; for (let i = 0; i < 70; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0x5a524a, transparent: true, opacity: 0.6, depthWrite: false })); s.userData = { x: -150 + R() * 300, r: R(), s: 14 + R() * 20 }; g.add(s); smokes.push(s); }
    const fireLight = new T.PointLight(0xff7a30, 0, 120, 1.2); g.add(fireLight); const fireLight2 = new T.PointLight(0xff7a30, 0, 120, 1.2); g.add(fireLight2);
    const aceiro = new T.Mesh(new T.PlaneGeometry(1, 3.6), lam(0x8a6a4a)); aceiro.rotation.x = -Math.PI / 2; g.add(aceiro);
    const embT = cvs(16, 16, (x) => { x.fillStyle = '#ffb040'; x.beginPath(); x.arc(8, 8, 6, 0, 7); x.fill(); });
    const NE = 300; const ep = new Float32Array(NE * 3); const es = []; for (let i = 0; i < NE; i++) es.push([R() * 80 - 40, R() * 18, R() * 60 - 50, R()]);
    const eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(ep, 3)); const embers = new T.Points(eg, new T.PointsMaterial({ map: embT, color: 0xffa040, size: 5, sizeAttenuation: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); embers.frustumCulled = false; g.add(embers);
    // raio
    const boltG = new T.BufferGeometry(); const boltL = new T.Line(boltG, new T.LineBasicMaterial({ color: 0xffffff, fog: false })); g.add(boltL); const boltLight = new T.PointLight(0xdde6ff, 0, 400, 1); g.add(boltLight);
    // ===== NUVENS / CHUVA / ESTRELAS =====
    const clouds = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 260; sp.position.set(Math.cos(a) * r, 70 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = R() * Math.PI * 2, e = 0.08 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cGr = new T.Color(0x86a046), cDry = new T.Color(0xc8b070), cGreen = new T.Color(0x4f9a36), cMud = new T.Color(0x7a6a4a), cPlaza = new T.Color(0xa88a62), cBurn = new T.Color(0x2a2522), cCord = new T.Color(0x6a8a3a);
    g.userData.houses = houses; g.userData.cows = cows;
    const burnedAt = (x, z, p) => (p.fireZ !== undefined && z < p.fireZ + Math.sin(x * 0.07) * 3) || (p.backZ !== undefined && z > p.backZ + Math.sin(x * 0.09) * 2 && z < -28.5) || (p.burnt !== undefined && z < p.burnt);
    const ok = (x, z, p) => !(p.aceiro && z > -29.2 && z < -25.8 && Math.abs(x) < 90 && x < -90 + 180 * p.aceiro);

    return { bg: 0xe0e4d0, fog: [0xd8dcc8, 140, 560], hemi: [0xfff4e0, 0x6a7a4a, 1.05], sun: [0xfff0d0, 1.1, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', sm = tod === 'smoke';
        const top = st ? 0x3a4048 : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : sm ? 0x3a2418 : 0x3a86d6, hor = st ? 0x6a6a70 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : sm ? 0xd86a2a : 0xe8ecd8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x6a6a70, 40, 260] : ni ? [0x141a3a, 80, 600] : du ? [0xe8905a, 120, 650] : da ? [0xf0b080, 110, 650] : sm ? [0x8a4a2a, 50, 330] : [0xd8dcc8, 140, 560];
        this.hemi = st ? [0xb8c0c8, 0x3a3428, 0.75] : ni ? [0x6a80c8, 0x101828, 0.45] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : sm ? [0xffa070, 0x3a2418, 0.75] : [0xfff4e0, 0x6a7a4a, 1.05];
        this.sun = st ? [0xc8d0d8, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xff9a50, 0.95, [-90, 18, -40]] : da ? [0xffb070, 0.85, [90, 15, -40]] : sm ? [0xff7a3a, 0.6, [-60, 25, -80]] : [0xfff0d0, 1.1, [60, 80, 30]];
        const dry = p.dry || 0, gr = p.green || 0, wl = -1.0 + 1.9 * (p.water || 0);
        const key = [dry, gr, p.fireZ, p.backZ, p.burnt, p.aceiro].map(v => v === undefined ? '-' : (+v).toFixed(2)).join('|');
        if (ground.userData.key !== key) { ground.userData.key = key; const ca = TG.attributes.color;
          for (let i = 0; i < kind.length; i++) { let c; const k = kind[i]; if (k === 2) c = cMud.clone(); else if (k === 1) c = cPlaza.clone(); else c = (k === 3 ? cCord : cGr).clone().lerp(cDry, dry * (k === 3 ? 0.6 : 1)).lerp(cGreen, gr * 0.85).multiplyScalar(0.88 + noise[i] * 0.24);
            if (k !== 2 && burnedAt(xs[i], zs[i], p)) c = cBurn.clone().multiplyScalar(0.8 + noise[i] * 0.4); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; tuftM.color.copy(cGr.clone().lerp(cDry, dry).lerp(new T.Color(0x4a9a30), gr));
          tufts.forEach(([x, z, s], i) => { const b = burnedAt(x, z, p) || !ok(x, z, p); dm.position.set(x, H(x, z), z); const k = b ? 0.001 : s; dm.scale.set(k, k * (0.8 + (i % 5) * 0.12) * (1 + dry * 0.3), k); dm.rotation.set(0, i, 0); dm.updateMatrix(); tuftI.setMatrixAt(i, dm.matrix); }); tuftI.instanceMatrix.needsUpdate = true;
          palms.forEach(f => f.material.color.set(dry > 0.5 ? 0x7a8a3a : 0x5a8a3a)); }
        water.position.y = wl; agP.forEach(([x, z, s], i) => { const show = H(x, z) < wl - 0.05; dm.position.set(x, wl + 0.02, z); dm.rotation.set(0, i, 0); dm.scale.setScalar(show ? s : 0.001); dm.updateMatrix(); agI.setMatrixAt(i, dm.matrix); }); agI.instanceMatrix.needsUpdate = true;
        ipes.forEach(tr => tr.userData.cr.forEach(c => c.material = (p.ipe || 0) > 0.5 ? ipeM : canopyM));
        more.forEach(h => h.visible = !!p.more);
        [...houses, ...more].forEach(h => h.userData.win.material.color.set(ni || p.lamp ? 0xffd07a : 0x2a1a10));
        const fi = p.fire || 0; fire.visible = fi > 0; flame.scale.set(1, (0.8 + 0.25 * Math.sin(t * 13)) * fi, 1); fLight.intensity = fi * (ni || du ? 6 : 1.5) * (0.85 + 0.15 * Math.sin(t * 11));
        // tuiuiús
        storks.forEach(s => s.visible = !!p.tuiu); flock.forEach((s, i) => { const f = p.fly || 0; s.visible = i < 9 * f; if (!s.visible) return; const a = t * 0.15 + i * 0.25; const r = 60 + (i % 3) * 6; s.position.set(Math.cos(a) * r * 0.6 + (i % 3) * 3, 26 + (i % 4) * 2 + Math.sin(t + i) * 0.5, -30 + Math.sin(a) * r * 0.4 - (i % 2) * 4); s.rotation.y = -a; s.userData.wings.forEach((w, k) => { w.visible = true; w.rotation.z = (k ? -1 : 1) * 0.5 * Math.sin(t * 3 + i); }); });
        // gado
        const Hd = p.herd; cows.forEach((c, i) => { const n = Hd ? (Hd.n ?? 1) : 0; c.visible = !!Hd && c.userData.r < n; if (!c.visible) return; const r = Hd.r ?? 6; const ry = Hd.ry || 0; const a = i * 2.399, d = Math.sqrt(i / 30) * r; let x = Hd.x + Math.cos(a) * d + c.userData.ox, z = Hd.z + Math.sin(a) * d + c.userData.oz;
          if (Hd.walk) { const s = (t * 1.2) % 1000; x += Math.sin(ry) * t * 1.1; z += Math.cos(ry) * t * 1.1; } const y = Math.max(H(x, z), Hd.swim ? wl - 0.8 : -9); c.position.set(x, y, z); c.rotation.y = ry + (Hd.walk ? 0 : Math.sin(i * 7.1) * 1.2);
          const w = Hd.walk ? Math.sin(t * 5 + i) : 0; c.userData.legs.forEach((lg, k) => lg.rotation.x = w * 0.4 * (k === 0 || k === 3 ? 1 : -1)); c.userData.hd.rotation.x = Hd.walk ? 0.1 : 0.45 + 0.2 * Math.sin(t * 0.7 + i * 2); });
        const Ho = p.horses || []; horses.forEach((h, i) => { const q = Ho[i]; h.visible = !!q; if (!q) return; h.position.set(q[0], Math.max(H(q[0], q[1]), q[4] ? wl - 0.6 : -9), q[1]); h.rotation.y = q[2] || 0; const w = q[3] ? Math.sin(t * 6 + i) : 0; h.userData.legs.forEach((lg, k) => lg.rotation.x = w * 0.45 * (k === 0 || k === 3 ? 1 : -1)); });
        jacs.forEach((j, i) => { j.visible = (p.jac || 0) > i / 14; const y = Math.max(H(j.position.x, j.position.z), wl - 0.06); j.position.y = y; });
        capys.forEach((c, i) => { c.visible = (p.capy || 0) > i / 6; c.position.y = Math.max(H(c.position.x, c.position.z), wl - 0.3); });
        const Bt = p.boat; boat.visible = !!Bt; if (Bt) { boat.position.set(Bt.x, wl + 0.05 + Math.sin(t * 1.3) * 0.04, Bt.z); boat.rotation.set(Math.sin(t * 1.1) * 0.015, Bt.ry || 0, Math.sin(t * 0.9) * 0.02); }
        // fogo
        const line = (sp, z0, on, sc, xl) => { sp.forEach((m, i) => { const u = m.userData; const z = z0 + u.dz + Math.sin(u.x * 0.07) * 3; m.visible = on && Math.abs(u.x) < xl && H(u.x, z) > wl - 0.02; if (!m.visible) return; const f = 0.75 + 0.35 * Math.sin(t * 9 + u.ph) + 0.15 * Math.sin(t * 23 + u.ph * 2);
          m.position.set(u.x, H(u.x, z) + 1.3 * u.s * sc * f, z); m.scale.set(1.4 * u.s * sc, 2.8 * u.s * sc * f, 1); }); };
        line(lineA, p.fireZ ?? 0, p.fireZ !== undefined, p.fireS ?? 1.6, 160); line(lineB, p.backZ ?? 0, p.backZ !== undefined, p.backS ?? 1.1, 85);
        fireLight.intensity = p.fireZ !== undefined ? (ni || sm ? 5 : 2) : 0; fireLight.position.set(0, 8, (p.fireZ ?? 0) + 6);
        fireLight2.intensity = p.backZ !== undefined ? (ni || sm ? 3 : 1) : 0; fireLight2.position.set(0, 6, (p.backZ ?? 0) + 4);
        const smk = p.smoke || 0; smokes.forEach((s, i) => { const u = s.userData; s.visible = smk > 0.01 && (p.fireZ !== undefined || p.burnt !== undefined); if (!s.visible) return; const z0 = (p.fireZ ?? p.burnt) - 6; const h = ((t * 2.5 + u.r * 60) % 60); s.position.set(u.x + h * 0.6, 4 + h, z0 - h * 0.3); s.scale.set(u.s * (1 + h / 40), u.s * (1 + h / 40), 1); s.material.opacity = 0.55 * smk * (1 - h / 60); s.material.color.set(ni ? 0x3a3230 : 0x6a5a50); });
        aceiro.visible = (p.aceiro || 0) > 0.01; if (aceiro.visible) { const w = 180 * p.aceiro; aceiro.scale.x = w; aceiro.position.set(-90 + w / 2, H(0, -27.5) + 0.04, -27.5); }
        const em = p.embers || 0; embers.visible = em > 0.01; if (embers.visible) { for (let i = 0; i < NE; i++) { const s = es[i]; const y = (s[1] + t * (2 + s[3] * 2)) % 18; ep[i * 3] = s[0] + Math.sin(t + i) * 1.5 + t * 1.5 % 10; ep[i * 3 + 1] = y + 0.5; ep[i * 3 + 2] = s[2] + t * 2 % 20 - (s[3] < em ? 0 : 999); } eg.attributes.position.needsUpdate = true; }
        const bo = p.bolt; boltL.visible = !!bo; boltLight.intensity = 0; if (bo) { const pts = []; let x = bo[0] + 6, y = 90, z = bo[1] - 4; const Rb = rng(Math.floor(t * 12) + 3); while (y > H(bo[0], bo[1])) { pts.push(new T.Vector3(x, y, z)); y -= 6 + Rb() * 6; x += (Rb() - 0.5) * 7 - 0.4; z += (Rb() - 0.5) * 4 + 0.3; } pts.push(new T.Vector3(bo[0], H(bo[0], bo[1]), bo[1])); boltG.setFromPoints(pts); boltLight.intensity = 6; boltLight.position.set(bo[0], 40, bo[1]); }
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x4a4e56 : ni ? 0x1a2036 : du ? 0xffb08a : sm ? 0x6a3a2a : 0xffffff); c.material.opacity = st ? 0.95 : sm ? 0.7 : (i % 3 === 0 ? 0.7 : 0) * (1 - dry * 0.8); });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, 0, p.rainAt ? p.rainAt[1] : -4); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
