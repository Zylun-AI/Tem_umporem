// Cenário "polder": vila num pôlder da Holanda, abaixo do nível do mar (longo "abaixo do nível do mar").
//  - CHÃO do pôlder em y=0. Use g.userData.H(x,z) para a altura (dique e terp).
//  - DIQUE ao longo de x, crista em z=DZ=−34 (z −36,5..−31,5), topo y=6,5 (estrada na crista). Rampa de dentro: z −31,5→−21,5 (y 6,5→0).
//    Rampa de fora (lado do mar): z −36,5→−50,5. MAR para z<−36: nível p.sea (padrão 4; tempestade ~5,6) + ondas p.waves 0..1.
//  - TERP (morro da vila) centrado em (0, 12): topo plano r<11 em y=2,2, rampa até r=18. Casas em POL_HOUSES (r≈8,5, porta pro centro), igreja em +z.
//    Praça livre no topo (r<5). Vão sem casas do lado do dique (−z).
//  - MOINHOS em POL_MILLS (x=−26), pás viradas pra +x; canal (água) em x=−30,5 (largura 4). p.wind 0..2 velocidade das pás (padrão 0,6).
//  - VALAS (água) em x = 18, 30, 42, 54 (z −19..90) e vala do pé do dique em z=−20,5.
//  - FERVEDOURO em POL_BOIL=(6,−15): p.boil 0..1 (água barrenta borbulhando + poça), p.clean 0..1 (água limpa),
//    p.ring 0..1 anel de sacos de areia (r≈1,9, 3 camadas; a água sobe dentro do anel).
//  - p.bags 0..1 sacos de areia na crista (lado do mar, x −30..30). p.flood 0..1 pôlder alagado (água até y≈2,6). p.ice (valas/canal congelados), p.snow.
//  - p.tulips 0..1 campo de tulipas (x 30..58, z 26..50). p.cows vacas (x 10..30, z −10..6). p.boat {x,z,ry} barquinho no canal/valas (y≈0,05).
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'gray', p.rain 0..1, p.stars, p.more (mais casas e 2 moinhos, anos depois), p.spray (borrifo das ondas no dique; padrão = storm).
// Câmera: fique fora das casas (>3 m do centro), dos moinhos (>3 m) e acima do chão (use H). Na crista do dique, y = 6,5.
export const POL_DZ = -34, POL_DH = 6.5;
export const POL_TERP = [0, 12];
export const POL_HOUSES = [-2.2, -1.4, -0.6, 0.6, 1.4, 2.2].map(a => [Math.sin(a) * 8.5, 12 + Math.cos(a) * 8.5, a]);
export const POL_MILLS = [[-26, -12], [-26, 2], [-26, 16], [-26, 30], [-26, 44]];
export const POL_MORE_MILLS = [[-26, 58], [-26, 72]];
export const POL_BOIL = [6, -15];
export function polderEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const DZ = POL_DZ, DH = POL_DH, CW = 2.5;
  const sm = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
  const H = (x, z) => {
    const d = z - DZ; let h;
    if (Math.abs(d) <= CW) h = DH;
    else if (d > 0) h = DH * (1 - sm((d - CW) / 10));
    else h = lerp(DH, -3, sm((-d - CW) / 14));
    if (z > DZ + CW) { const r = Math.hypot(x - POL_TERP[0], z - POL_TERP[1]); const tp = r < 11 ? 2.2 : 2.2 * (1 - sm((r - 11) / 7)); h = Math.max(h, tp); }
    return h;
  };
  mkEnv('polder', (g) => {
    const R = rng(1414); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(700, 640, 260, 300); TG.rotateX(-Math.PI / 2); TG.translate(0, 0, 160); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const kind = [], noise = [];
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, H(x, z)); const r = Math.hypot(x, z - 12);
      kind.push(z < DZ - CW - 0.5 ? 3 : (Math.abs(z - DZ) <= CW + 10.5 && z < -21 ? 2 : (r < 5.5 ? 1 : 0))); noise.push((Math.sin(x * 0.7) * Math.cos(z * 0.6) + Math.sin(x * 0.23 - z * 0.31)) * 0.25 + 0.5); }
    TG.computeVertexNormals(); const ground = new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })); g.add(ground);
    // estrada na crista
    const road = new T.Mesh(new T.PlaneGeometry(700, 3.2), lam(0x8a8478)); road.rotation.x = -Math.PI / 2; road.position.set(0, DH + 0.03, DZ); g.add(road);
    for (let i = -60; i <= 60; i++) { const post = new T.Mesh(new T.BoxGeometry(0.12, 0.7, 0.12), lam(0xf2f2f2)); post.position.set(i * 6, DH + 0.35, DZ + 2.3); g.add(post); }
    // ===== MAR =====
    const SG = new T.PlaneGeometry(1400, 620, 200, 90); SG.rotateX(-Math.PI / 2); SG.translate(0, 0, -36 - 310); const sp0 = Float32Array.from(SG.attributes.position.array);
    const seaM = new T.MeshPhongMaterial({ color: 0x3a6a8a, emissive: 0x08141c, specular: 0x8aa0b0, shininess: 40, flatShading: true });
    const sea = new T.Mesh(SG, seaM); g.add(sea);
    // ===== ÁGUA DO PÔLDER (valas, canal, enchente) =====
    const ditchM = new T.MeshPhongMaterial({ color: 0x4a7a8a, emissive: 0x0a1a20, specular: 0x9ab0c0, shininess: 70 });
    const ditches = []; const ditch = (x, z, w, l) => { const m = new T.Mesh(new T.PlaneGeometry(w, l), ditchM); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.04, z); g.add(m); ditches.push(m); return m; };
    for (const x of [18, 30, 42, 54, 70, 86]) ditch(x, 35, 1.4, 110);
    for (const x of [-46, -62, -80]) ditch(x, 35, 1.4, 110);
    ditch(15, -20.4, 150, 1.2); ditch(-30.5, 30, 4, 104);
    const floodM = new T.MeshPhongMaterial({ color: 0x6a8a90, emissive: 0x0a1210, specular: 0x8a9a90, shininess: 50, transparent: true, opacity: 0.94 });
    const flood = new T.Mesh(new T.PlaneGeometry(900, 600), floodM); flood.rotation.x = -Math.PI / 2; flood.position.set(0, 0, -21 + 300); g.add(flood);
    // ===== TERP: casas e igreja =====
    const brick = (base, seed) => cvs(128, 128, (x, w, h) => { const Rb = rng(seed); x.fillStyle = base; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 8; c++) { x.fillStyle = `rgba(0,0,0,${0.05 + Rb() * 0.12})`; x.fillRect(c * 16 + (r % 2) * 8, r * 8, 15, 7); }
      x.fillStyle = '#f4f0e6'; for (const [wx, wy] of [[22, 40], [76, 40]]) { x.fillRect(wx, wy, 30, 36); x.fillStyle = '#3a5a7a'; x.fillRect(wx + 4, wy + 4, 10, 12); x.fillRect(wx + 16, wy + 4, 10, 12); x.fillRect(wx + 4, wy + 20, 10, 12); x.fillRect(wx + 16, wy + 20, 10, 12); x.fillStyle = '#f4f0e6'; } });
    const bTex = [brick('#8a3a2a', 1), brick('#6a4a3a', 2), brick('#9a5a3a', 3)];
    const gableG = (w, h, d) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); const ge = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); ge.translate(0, 0, -d / 2); return ge; };
    const mkHouse = (x, z, ry, i, tall = 3.2) => { const hg = new T.Group(); hg.position.set(x, H(x, z), z); hg.rotation.y = ry; g.add(hg);
      const body = new T.Mesh(new T.BoxGeometry(4, tall, 4.6), new T.MeshLambertMaterial({ map: bTex[i % 3] })); body.position.y = tall / 2; hg.add(body);
      const gab = new T.Mesh(gableG(4, 2.6, 4.6), new T.MeshLambertMaterial({ map: bTex[i % 3] })); gab.rotation.y = Math.PI / 2; gab.position.y = tall; gab.scale.set(1, 1, 1); hg.add(gab);
      for (const s of [-1, 1]) { const rf = new T.Mesh(new T.BoxGeometry(4.9, 0.14, 3.2), lam(i % 2 ? 0x2a2a30 : 0x7a3a2a)); rf.position.set(0, tall + 1.3, s * 1.05); rf.rotation.x = s * 0.9; hg.add(rf); }
      const door = new T.Mesh(new T.BoxGeometry(0.9, 1.7, 0.08), lam([0x2a6a3a, 0x1a3a6a, 0x6a1a1a][i % 3])); door.position.set(0, 0.85, 2.32); hg.add(door);
      const wf = new T.Mesh(new T.BoxGeometry(1.0, 1.1, 0.06), new T.MeshBasicMaterial({ color: 0xffe0a0 })); wf.position.set(1.2, 1.9, 2.32); hg.add(wf); const wf2 = wf.clone(); wf2.position.x = -1.2; hg.add(wf2);
      hg.userData.win = [wf, wf2]; return hg; };
    const houses = POL_HOUSES.map(([x, z, a], i) => mkHouse(x, z, a + Math.PI, i));
    // igreja (em +z)
    const church = new T.Group(); church.position.set(0, 2.2, 21.5); g.add(church);
    { const b = new T.Mesh(new T.BoxGeometry(5, 4.5, 7), new T.MeshLambertMaterial({ map: bTex[1] })); b.position.y = 2.25; church.add(b); const gb = new T.Mesh(gableG(5, 3, 7), new T.MeshLambertMaterial({ map: bTex[1] })); gb.position.y = 4.5; church.add(gb);
      const tw = new T.Mesh(new T.BoxGeometry(2.2, 9, 2.2), new T.MeshLambertMaterial({ map: bTex[0] })); tw.position.set(0, 4.5, 4.2); church.add(tw); const sp = new T.Mesh(new T.ConeGeometry(1.7, 5, 4), lam(0x2a3a3a)); sp.rotation.y = Math.PI / 4; sp.position.set(0, 11.5, 4.2); church.add(sp);
      const clk = new T.Mesh(new T.CircleGeometry(0.6, 16), new T.MeshBasicMaterial({ color: 0xf4f0e0 })); clk.position.set(0, 7.5, 2.5); clk.rotation.y = Math.PI; church.add(clk); }
    const moreH = [[-24, 24], [-20, 36], [24, 14], [26, 24], [-8, 40], [8, 42]].map(([x, z], i) => mkHouse(x, z, Math.atan2(-x, 12 - z), i + 1));
    // ===== MOINHOS =====
    const thatch = cvs(64, 128, (x, w, h) => { const Rt = rng(9); x.fillStyle = '#4a4238'; x.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { x.strokeStyle = `rgba(${90 + Rt() * 40},${80 + Rt() * 30},${60 + Rt() * 20},.6)`; x.beginPath(); const px = Rt() * w, py = Rt() * h; x.moveTo(px, py); x.lineTo(px + (Rt() - 0.5) * 3, py + 10); x.stroke(); } });
    thatch.wrapS = thatch.wrapT = T.RepeatWrapping; thatch.repeat.set(4, 2);
    const lattice = cvs(64, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#efe6d2'; x.lineWidth = 4; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); } for (let j = 0; j <= 16; j++) { x.beginPath(); x.moveTo(0, j * h / 16); x.lineTo(w, j * h / 16); x.stroke(); } x.fillStyle = 'rgba(240,232,214,.35)'; x.fillRect(0, 0, w, h); });
    const latM = new T.MeshLambertMaterial({ map: lattice, transparent: true, side: T.DoubleSide, alphaTest: 0.1 });
    const mkMill = (x, z) => { const m = new T.Group(); m.position.set(x, 0, z); m.rotation.y = Math.PI / 2; g.add(m);
      const tw = new T.Mesh(new T.CylinderGeometry(1.6, 2.6, 10, 8), new T.MeshLambertMaterial({ map: thatch })); tw.position.y = 5; m.add(tw);
      const base = new T.Mesh(new T.CylinderGeometry(2.7, 2.8, 1.4, 8), lam(0x6a3a2a)); base.position.y = 0.7; m.add(base);
      const door = new T.Mesh(new T.BoxGeometry(1.0, 1.6, 0.1), lam(0x2a5a3a)); door.position.set(0, 0.9, 2.55); m.add(door);
      const cap = new T.Mesh(new T.ConeGeometry(2.0, 2.4, 8), lam(0x3a342c)); cap.position.y = 11.1; m.add(cap);
      const hub = new T.Group(); hub.position.set(0, 10.4, 2.0); m.add(hub); const ax = new T.Mesh(new T.CylinderGeometry(0.25, 0.25, 1.2, 8), lam(0x3a2a1a)); ax.rotation.x = Math.PI / 2; hub.add(ax);
      for (let k = 0; k < 4; k++) { const arm = new T.Group(); arm.rotation.z = k * Math.PI / 2; hub.add(arm); const st = new T.Mesh(new T.BoxGeometry(0.22, 9.4, 0.18), lam(0x5a3a22)); st.position.y = 4.7; arm.add(st);
        const sl = new T.Mesh(new T.PlaneGeometry(1.7, 7.4), latM); sl.position.set(0.95, 5.5, 0.05); arm.add(sl); }
      m.userData.hub = hub; return m; };
    const mills = POL_MILLS.map(([x, z]) => mkMill(x, z)); const moreMills = POL_MORE_MILLS.map(([x, z]) => mkMill(x, z));
    // ===== ÁRVORES (choupos) =====
    for (let i = 0; i < 40; i++) { const x = i < 20 ? 100 : -100 + (i - 20) * 10, z = i < 20 ? -10 + i * 8 : 120; const tr = new T.Mesh(new T.CylinderGeometry(0.15, 0.25, 3, 6), lam(0x4a3a2a)); tr.position.set(x, 1.5, z); g.add(tr); const cr = new T.Mesh(new T.SphereGeometry(1.4, 8, 6), lam(0x3a6a2a)); cr.scale.y = 2.6; cr.position.set(x, 5.5, z); g.add(cr); }
    // ===== TULIPAS =====
    const TUL = [0xe63946, 0xffd21f, 0xff7ab6, 0xff8a1a, 0xf4f4f4, 0x9a3ad6]; const tulG = new T.SphereGeometry(0.2, 6, 5); tulG.scale(1, 1.3, 1);
    const NTU = 34 * 30; const tulI = new T.InstancedMesh(tulG, new T.MeshLambertMaterial({ color: 0xffffff }), NTU); const tuP = []; const dm = new T.Object3D(); const cc = new T.Color();
    for (let r = 0; r < 34; r++) for (let k = 0; k < 30; k++) { const i = r * 30 + k; tuP.push([30 + r * 0.85, 26 + k * 0.82, R()]); tulI.setColorAt(i, cc.set(TUL[Math.floor(r / 6) % TUL.length])); }
    tulI.instanceColor.needsUpdate = true; g.add(tulI); const tulBed = new T.Mesh(new T.PlaneGeometry(30, 26), lam(0x4a7a2a)); tulBed.rotation.x = -Math.PI / 2; tulBed.position.set(44, 0.02, 38); g.add(tulBed);
    // ===== VACAS =====
    const cowT = cvs(64, 64, (x, w, h) => { x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1a1a'; const Rc = rng(4); for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(Rc() * w, Rc() * h, 6 + Rc() * 9, 5 + Rc() * 7, Rc() * 3, 0, 7); x.fill(); } });
    const cowM = new T.MeshLambertMaterial({ map: cowT });
    const cows = [[12, -6, 0.4], [16, -1, 2.0], [21, -8, -1], [25, 1, 0.9], [13, 4, 2.6], [28, -5, -2.2]].map(([x, z, ry]) => { const c = new T.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
      const b = new T.Mesh(new T.BoxGeometry(0.9, 0.85, 1.8), cowM); b.position.y = 1.05; c.add(b); const hd = new T.Mesh(new T.BoxGeometry(0.5, 0.5, 0.6), cowM); hd.position.set(0, 1.25, 1.1); c.add(hd);
      const mz = new T.Mesh(new T.BoxGeometry(0.42, 0.25, 0.2), lam(0xe8a8a0)); mz.position.set(0, 1.1, 1.45); c.add(mz);
      for (const [lx, lz] of [[-0.3, 0.7], [0.3, 0.7], [-0.3, -0.7], [0.3, -0.7]]) { const l = new T.Mesh(new T.BoxGeometry(0.18, 0.7, 0.18), lam(0xf0f0ea)); l.position.set(lx, 0.35, lz); c.add(l); } c.userData.hd = hd; return c; });
    // ===== BARQUINHO =====
    const boat = new T.Group(); g.add(boat); { const hull = new T.Mesh(new T.BoxGeometry(1.4, 0.5, 3.6), lam(0x2a5a8a)); hull.position.y = 0.2; boat.add(hull); const in_ = new T.Mesh(new T.BoxGeometry(1.1, 0.1, 3.2), lam(0x8a6a4a)); in_.position.y = 0.42; boat.add(in_); const bow = new T.Mesh(new T.ConeGeometry(0.7, 1.0, 4), lam(0x2a5a8a)); bow.rotation.set(Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, 0.5); bow.position.set(0, 0.2, 2.3); boat.add(bow); }
    // ===== SACOS DE AREIA =====
    const bagG = new T.BoxGeometry(0.9, 0.3, 0.5); bagG.translate(0, 0.15, 0); const bagM = lam(0xc8b080);
    const NB = 61 * 2; const crestBags = new T.InstancedMesh(bagG, bagM, NB); for (let i = 0; i < NB; i++) { const k = i % 61, l = Math.floor(i / 61); dm.position.set(-30 + k + (l ? 0.45 : 0), DH + l * 0.3, DZ - 2.1); dm.rotation.set(0, 0.03 * Math.sin(i), 0); dm.scale.setScalar(1); dm.updateMatrix(); crestBags.setMatrixAt(i, dm.matrix); } g.add(crestBags);
    const NR = 16 * 3; const ringBags = new T.InstancedMesh(bagG, bagM, NR); for (let i = 0; i < NR; i++) { const k = i % 16, l = Math.floor(i / 16); const a = (k + (l % 2) * 0.5) / 16 * Math.PI * 2; dm.position.set(POL_BOIL[0] + Math.sin(a) * 1.9, l * 0.29, POL_BOIL[1] + Math.cos(a) * 1.9); dm.rotation.set(0, a + Math.PI / 2, 0); dm.updateMatrix(); ringBags.setMatrixAt(i, dm.matrix); } g.add(ringBags);
    // ===== FERVEDOURO =====
    const boilG = new T.Group(); boilG.position.set(POL_BOIL[0], 0, POL_BOIL[1]); g.add(boilG);
    const mudM = new T.MeshPhongMaterial({ color: 0x7a5a3a, emissive: 0x1a1208, shininess: 60 }); const puddle = new T.Mesh(new T.CircleGeometry(1, 24), mudM); puddle.rotation.x = -Math.PI / 2; puddle.position.y = 0.05; boilG.add(puddle);
    const dome = new T.Mesh(new T.SphereGeometry(0.45, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mudM); dome.position.y = 0.04; boilG.add(dome);
    const grains = []; for (let i = 0; i < 14; i++) { const s = new T.Mesh(new T.SphereGeometry(0.07, 5, 4), lam(0x5a4028)); boilG.add(s); grains.push(s); }
    const ringW = new T.Mesh(new T.CircleGeometry(1.75, 24), mudM); ringW.rotation.x = -Math.PI / 2; boilG.add(ringW);
    // ===== BORRIFO, NUVENS, CHUVA, ESTRELAS =====
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const spray = []; for (let i = 0; i < 46; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xe8f0f4, transparent: true, opacity: 0.7, depthWrite: false })); s.userData = { x: -70 + R() * 140, ph: R() * 3, s: 2 + R() * 3 }; g.add(s); spray.push(s); }
    const clouds = []; for (let i = 0; i < 46; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 300; s.position.set(Math.cos(a) * r, 55 + R() * 45, Math.sin(a) * r); const sc = 50 + R() * 70; s.scale.set(sc * 1.7, sc * 0.7, 1); g.add(s); clouds.push(s); }
    const NRN = 3000; const rp = new Float32Array(NRN * 3); const rs = []; for (let i = 0; i < NRN; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1200 * 3); for (let i = 0; i < 1200; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cGrass = new T.Color(0x6aa040), cDike = new T.Color(0x5a9038), cPlaza = new T.Color(0x9a8a6a), cMud = new T.Color(0x5a5a3a), cSnow = new T.Color(0xeef2f6);

    return { bg: 0xdfe8f0, fog: [0xdfe8f0, 160, 560], hemi: [0xf4f8ff, 0x6a7a4a, 1.0], sun: [0xfff4e0, 1.0, [60, 80, 40]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', gr = tod === 'gray';
        const top = st ? 0x2a3038 : ni ? 0x050a1e : du ? 0x3a3a7a : da ? 0x6a6aa0 : gr ? 0x7a8088 : 0x3a76c8, hor = st ? 0x4a5058 : ni ? 0x141a3a : du ? 0xff9a50 : da ? 0xffc090 : gr ? 0xb8bcc0 : 0xdfe8f0;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x4a5058, 30, 220] : ni ? [0x141a3a, 80, 600] : du ? [0xe8a070, 140, 650] : da ? [0xf0c0a0, 120, 650] : gr ? [0xb8bcc0, 60, 380] : [0xdfe8f0, 160, 560];
        this.hemi = st ? [0x9aa4b0, 0x2a3028, 0.7] : ni ? [0x6a80c8, 0x101828, 0.45] : du ? [0xffc8a0, 0x4a3a50, 0.9] : da ? [0xffd8b8, 0x5a4a5a, 0.9] : gr ? [0xd8dce0, 0x5a6050, 0.85] : [0xf4f8ff, 0x6a7a4a, 1.0];
        this.sun = st ? [0xa8b4c0, 0.22, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xffa060, 0.95, [-90, 16, -20]] : da ? [0xffc090, 0.85, [90, 14, -30]] : gr ? [0xe8ecf0, 0.45, [30, 60, 30]] : [0xfff4e0, 1.0, [60, 80, 40]];
        // terreno
        const snow = p.snow ? 1 : 0, fl = p.flood || 0; const key = snow + '|' + (fl > 0.5 ? 1 : 0);
        if (ground.userData.key !== key) { ground.userData.key = key; const ca = TG.attributes.color;
          for (let i = 0; i < kind.length; i++) { let c; const k = kind[i]; if (k === 3) c = new T.Color(0x6a6a5a); else if (k === 2) c = cDike.clone(); else if (k === 1) c = cPlaza.clone(); else c = cGrass.clone(); if (k !== 3) c.multiplyScalar(0.9 + noise[i] * 0.2); if (snow && k !== 3) c.lerp(cSnow, 0.85); if (fl > 0.5 && k === 0) c.lerp(cMud, 0.6); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; }
        // mar
        const lvl = p.sea ?? (st ? 5.6 : 4.0); const A = (p.waves ?? (st ? 1 : 0.2)); const a = SG.attributes.position.array;
        for (let i = 0; i < a.length; i += 3) { const x = sp0[i], z = sp0[i + 2]; const near = clamp((-36 - z) / 6); let y = lvl + A * near * (0.35 * Math.sin(x * 0.13 + t * 1.4) + 0.3 * Math.sin(z * 0.19 - t * 1.9 + x * 0.04) + 0.12 * Math.sin(x * 0.5 - t * 3.1));
          a[i + 1] = Math.min(y, z > -37.5 ? DH - 0.35 : 99); }
        SG.attributes.position.needsUpdate = true; SG.computeVertexNormals();
        seaM.color.set(st ? 0x3a4a50 : ni ? 0x0a1a2a : du ? 0x4a5a7a : gr ? 0x5a6a70 : 0x3a6a8a);
        // água do pôlder
        const ice = !!p.ice; ditchM.color.set(ice ? 0xd8eaf4 : ni ? 0x1a2a3a : st ? 0x3a4a48 : 0x4a7a8a); ditchM.shininess = ice ? 120 : 70;
        flood.visible = fl > 0.005; flood.position.y = 0.06 + fl * 2.6;
        // vilas, moinhos
        moreH.forEach(h => h.visible = !!p.more); moreMills.forEach(m => m.visible = !!p.more);
        const lit = ni || du || st || da; [...houses, ...moreH].forEach(h => h.userData.win.forEach(w => w.material.color.set(lit && p.power !== 0 ? 0xffd88a : 0xc8d8e8)));
        const wv = p.wind ?? (st ? 1.8 : 0.6); [...mills, ...moreMills].forEach((m, i) => { m.userData.hub.rotation.z = -t * wv * 1.6 - i * 0.7; });
        // tulipas
        const tu = p.tulips || 0; tulI.visible = tu > 0.01; tulBed.visible = tu > 0.01; if (tu > 0.01) { for (let i = 0; i < NTU; i++) { const [x, z, r] = tuP[i]; const s = clamp(tu * 1.3 - r * 0.3); dm.position.set(x, 0.45 * s + 0.05, z); dm.rotation.set(0, 0, 0); dm.scale.setScalar(Math.max(0.01, s)); dm.updateMatrix(); tulI.setMatrixAt(i, dm.matrix); } tulI.instanceMatrix.needsUpdate = true; }
        cows.forEach((c, i) => { c.visible = !!p.cows; c.userData.hd.rotation.x = 0.35 + 0.25 * Math.sin(t * 0.7 + i * 2); });
        boat.visible = !!p.boat; if (p.boat) { boat.position.set(p.boat.x, 0.05, p.boat.z); boat.rotation.y = p.boat.ry || 0; boat.rotation.z = 0.03 * Math.sin(t * 1.3); }
        // sacos
        crestBags.count = Math.round(clamp(p.bags || 0) * NB); crestBags.visible = crestBags.count > 0;
        const rgk = clamp(p.ring || 0); ringBags.count = Math.round(rgk * NR); ringBags.visible = ringBags.count > 0;
        // fervedouro
        const bo = clamp(p.boil || 0), cl = clamp(p.clean || 0); boilG.visible = bo > 0.01 || rgk > 0;
        mudM.color.set(new T.Color(0x7a5a3a).lerp(new T.Color(0x6a8a98), cl)); mudM.opacity = 1;
        puddle.scale.setScalar(0.3 + 1.6 * bo); dome.visible = bo > 0.05; const pump = (1 - 0.7 * cl) * (1 - 0.5 * rgk);
        dome.scale.set(0.6 + 0.5 * bo, (0.3 + 0.9 * Math.abs(Math.sin(t * 9)) * bo) * pump + 0.05, 0.6 + 0.5 * bo);
        grains.forEach((s, i) => { const ph = (t * 1.7 + i * 0.37) % 1; s.visible = bo > 0.2 && cl < 0.5; const a2 = i * 2.4; s.position.set(Math.sin(a2) * ph * 0.7, 0.1 + Math.sin(ph * Math.PI) * 0.9 * bo * pump, Math.cos(a2) * ph * 0.7); });
        const layers = Math.floor(rgk * 3 + 0.001); ringW.visible = layers >= 1; ringW.position.y = 0.06 + Math.min(layers, 3) * 0.26;
        // borrifo
        const spr = p.spray ?? st; spray.forEach((s, i) => { s.visible = !!spr; if (!spr) return; const u = s.userData; const k = ((t * 0.55 + u.ph) % 1); s.position.set(u.x, DH - 0.4 + k * 2.6, DZ - 3.2 - k * 1.2); s.scale.setScalar(u.s * (0.35 + 0.6 * k)); s.material.opacity = 0.45 * Math.sin(k * Math.PI); });
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x3a4048 : ni ? 0x1a2036 : du ? 0xffb08a : gr ? 0xc8ccd0 : 0xffffff); c.material.opacity = st || gr ? 0.95 : (i % 2 === 0 ? 0.85 : 0); });
        const rn = st ? (p.rain ?? 1) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NRN; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0] + (p.rainAt ? p.rainAt[0] : 0); rp[i * 3 + 1] = y + (p.rainY || 0); rp[i * 3 + 2] = s[2] + (p.rainAt ? p.rainAt[1] : -10); } rg.attributes.position.needsUpdate = true; }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
