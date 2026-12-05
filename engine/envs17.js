// Cenário "caatinga": vila no sertão nordestino, com açude de parede de terra (longo "no sertão").
//  - CHÃO: planície (y≈0) na vila. Use g.userData.H(x,z). Chapadas (morros de topo reto) bem longe.
//  - VILA "Mandacaru": praça livre na origem (x −8..8, z −5..8); casas de taipa/tijolo com telhado de telha em CAA_HOUSES (frente virada pro centro),
//    cada uma com CISTERNA de placa (cilindro branco, r 1,35) ao lado: posição em CAA_CIST (calculada). p.cist (false = sem cisternas). p.more = mais casas.
//    p.lamp 0..1 janelas acesas. Fogueira em (0,0,2) {fire}. p.flags = bandeirinhas de festa sobre a praça.
//  - IGREJINHA no alto de um morrinho em CAA_CHAPEL=(−27,·,16) (topo y≈4,3), porta virada pra +x.
//  - UMBUZEIRO grande (copa larga e baixa) em CAA_UMBU=(3,0,25). p.umbu 0..1 flores/frutos. MANDACARU grande em CAA_MAND=(−15,0,−13); outros espalhados.
//    p.flower 0..1 = mandacarus florindo (flores brancas no topo).
//  - VEGETAÇÃO: p.dry 0..1 (galhos cinza sem folha, chão de terra) ↔ p.green 0..1 (folhas verdes, chão verde).
//  - AÇUDE: parede de terra (barragem) ao longo de x −44..14,5 em z=−43 (topo y=3,2, largura do topo 2, base 9). Bacia atrás (z<−44), fundo y≈−1, morros dos lados.
//    p.acude 0..1 nível (0 = barro rachado, 1 = y≈3,3 passando do topo). Use CAA_LVL(a) = y da água. Sangradouro (canal) em x 14,5..18,5, soleira y=2,4,
//    de z −50 a −44, depois desce até o riacho (leito em x≈16,5, z −30..70). p.block 0..1 = entulho no sangradouro; p.spill 0..1 = água descendo o canal e o riacho.
//    p.leak 0..1 = água minando na face de baixo da parede (x≈−8). p.over 0..1 = água passando por cima da parede (x −20..0).
//  - ROÇA de milho x 24..36, z −14..2 (p.plant 0..1, p.dead 0..1). PALMA forrageira x 24..34, z 8..18 (p.palma 0..1).
//  - CABRAS: p.goats = {x, z, r, n 0..1, walk, ry} (até 14).
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm'; p.rain 0..1; p.bolt=[x,z] raio; p.stars; p.heat (céu esbranquiçado de calor).
// Câmera: fora das casas (>3,2 m do centro), longe do tronco do umbuzeiro (>1,5 m), da parede do açude (fique em z>−38 ou em cima, y>3,6).
export const CAA_HOUSES = [[-13, -6], [-13, 5], [-6, 14], [7, 14], [13, 5], [13, -6], [-6, -16], [7, -16]];
export const CAA_MORE = [[-21, -2], [-20, -15], [21, -12], [-14, 22], [12, 23], [0, -24]];
export const CAA_CHAPEL = [-27, 16];
export const CAA_UMBU = [3, 25];
export const CAA_MAND = [-15, -13];
export const CAA_LVL = (a) => -0.95 + 4.25 * a;
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
const WZ = -43, WX0 = -44, WX1 = 14.5, WTOP = 3.2;
export const CAA_H = (x, z) => {
  let h = (Math.sin(x * 0.031) * Math.cos(z * 0.027) + Math.sin(x * 0.012 + z * 0.016)) * 0.25;
  const dv = Math.hypot(x, z + 2); h *= cl((dv - 34) / 30);
  // morrinho da igrejinha
  const dc = Math.hypot(x - CAA_CHAPEL[0], z - CAA_CHAPEL[1]); h += 4.3 * ss(cl((12 - dc) / 8));
  // vale do açude: morros nos dois lados (só atrás/na altura da parede)
  const behind = ss(cl((-34 - z) / 10));
  const hills = 4.4 * (ss(cl((x - 12) / 3)) + ss(cl((-36 - x) / 6)));
  h += hills * behind;
  if (z < -44) h = lp(h, Math.min(h, -1 + (hills > 0.01 ? hills : 0)), ss(cl((-44 - z) / 4)));
  // fundo da bacia: sobe no fim do vale
  if (z < -80) h += ss(cl((-80 - z) / 25)) * 6;
  // sangradouro (canal) e riacho
  if (x > 14.5 && x < 18.5) { const e = ss(cl(Math.min(x - 14.5, 18.5 - x) / 0.8)); if (z > -52 && z < -44) h = lp(h, Math.min(h, 2.4), e); else if (z >= -44 && z < -30) h = lp(h, Math.min(h, lp(2.4, -0.4, (z + 44) / 14)), e); }
  if (z >= -30) { const r = Math.abs(x - 16.5); if (r < 2.4) h = lp(h, -0.45, ss(cl((2.4 - r) / 1.2))); }
  const far = Math.hypot(x, z) - 260; if (far > 0) h += far * far * 0.0004;
  return h;
};
export function caatingaEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE; const H = CAA_H;
  mkEnv('caatinga', (g) => {
    const R = rng(1717); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    // ===== TERRENO (perto: fino; longe: grosso) =====
    const mkGround = (size, seg, cx, cz, sink) => { const G = new T.PlaneGeometry(size, size, seg, seg); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; G.setAttribute('color', new T.BufferAttribute(new Float32Array(p.count * 3), 3));
      const info = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = H(x, z); if (sink && Math.abs(x - (-10)) < 88 && Math.abs(z - (-20)) < 88) y -= 0.4; p.setY(i, y);
        const k = (z < -44 && x > WX0 - 2 && x < 20 && y < 1.8) ? 2 : (Math.hypot(x, z - 1.5) < 10 ? 1 : (z > -31 && Math.abs(x - 16.5) < 1.9 ? 3 : 0)); info.push([k, (Math.sin(x * 0.9) * Math.cos(z * 0.8) + Math.sin(x * 0.31 - z * 0.27) + 2) * 0.25]); }
      G.computeVertexNormals(); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); g.add(m); return { m, G, info }; };
    const grounds = [mkGround(180, 225, -10, -20, false), mkGround(1000, 160, 0, 0, true)];
    const crackT = cvs(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const Rc = rng(9); x.strokeStyle = 'rgba(60,40,20,.9)'; x.lineWidth = 2.5; for (let i = 0; i < 55; i++) { let px = Rc() * w, py = Rc() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (Rc() - 0.5) * 60; py += (Rc() - 0.5) * 60; x.lineTo(px, py); } x.stroke(); } });
    crackT.wrapS = crackT.wrapT = T.RepeatWrapping; crackT.repeat.set(8, 8);
    const crack = new T.Mesh(new T.PlaneGeometry(58, 34), new T.MeshBasicMaterial({ map: crackT, transparent: true, depthWrite: false })); crack.rotation.x = -Math.PI / 2; crack.position.set(-15, -0.9, -62); g.add(crack);
    // ===== ÁGUA DO AÇUDE =====
    const waterM = new T.MeshPhongMaterial({ color: 0x5a7a6a, emissive: 0x0a1a1a, specular: 0x99aabb, shininess: 60, transparent: true, opacity: 0.93 });
    const water = new T.Mesh(new T.PlaneGeometry(62.5, 60), waterM); water.rotation.x = -Math.PI / 2; water.position.set(-11.25, 0, -73.6); g.add(water);
    // ===== PAREDE DO AÇUDE =====
    const sh = new T.Shape(); sh.moveTo(-4.5, -1.3); sh.lineTo(4.5, -1.3); sh.lineTo(4.5, 0); sh.lineTo(1, WTOP); sh.lineTo(-1, WTOP); sh.lineTo(-4.5, 0); sh.lineTo(-4.5, -1.3);
    const wg = new T.ExtrudeGeometry(sh, { depth: WX1 - WX0, bevelEnabled: false }); wg.rotateY(Math.PI / 2); wg.translate(WX0, 0, WZ);
    const wallM = lam(0x9a7a52); const wall = new T.Mesh(wg, wallM); g.add(wall);
    const topStrip = new T.Mesh(new T.BoxGeometry(WX1 - WX0, 0.06, 2), lam(0xb8986a)); topStrip.position.set((WX0 + WX1) / 2, WTOP + 0.02, WZ); g.add(topStrip);
    // pedras na face de cima (rip-rap)
    for (let i = 0; i < 70; i++) { const x = WX0 + 1 + R() * (WX1 - WX0 - 2), u = R(); const r = new T.Mesh(new T.DodecahedronGeometry(0.25 + R() * 0.25, 0), lam(0x7a7068)); r.position.set(x, lerp(0, WTOP, u) - 0.05, WZ - 1 - (1 - u) * 3.5); r.rotation.set(R() * 3, R() * 3, 0); g.add(r); }
    // vazamento (face de baixo, z>WZ)
    const leakG = new T.Group(); g.add(leakG); const LX = -8;
    const wetM = new T.MeshLambertMaterial({ color: 0x4a3a28, transparent: true, opacity: 0.8 }); const wet = new T.Mesh(new T.CircleGeometry(1.6, 18), wetM); wet.position.set(LX, 1.1, WZ + 3.3); wet.rotation.x = -Math.atan2(4.5 - 1, WTOP) + 0; wet.rotation.x = -(Math.PI / 2 - Math.atan2(WTOP, 3.5)); wet.scale.set(1, 0.7, 1); leakG.add(wet);
    const streamM = new T.MeshBasicMaterial({ color: 0xbfd8e8, transparent: true, opacity: 0.75 }); const streams = [];
    for (let i = 0; i < 4; i++) { const s = new T.Mesh(new T.BoxGeometry(0.12, 1.4, 0.06), streamM); s.position.set(LX - 0.6 + i * 0.4, 0.55, WZ + 3.9); s.rotation.x = -0.45; leakG.add(s); streams.push(s); }
    const puddle = new T.Mesh(new T.CircleGeometry(2.5, 20), new T.MeshPhongMaterial({ color: 0x6a5a48, emissive: 0x1a140c, shininess: 80, transparent: true, opacity: 0.85 })); puddle.rotation.x = -Math.PI / 2; puddle.position.set(LX, 0.03, WZ + 6.5); leakG.add(puddle);
    // água por cima da parede
    const overM = new T.MeshPhongMaterial({ color: 0x8a7a5a, emissive: 0x1a140c, shininess: 40, transparent: true, opacity: 0.85 });
    const overTop = new T.Mesh(new T.BoxGeometry(20, 0.12, 2.1), overM); overTop.position.set(-10, WTOP + 0.06, WZ); g.add(overTop);
    const overFace = new T.Mesh(new T.PlaneGeometry(20, Math.hypot(3.5, WTOP)), overM); overFace.position.set(-10, WTOP / 2 + 0.06, WZ + 1 + 1.75); overFace.rotation.x = -(Math.PI / 2 - Math.atan2(WTOP, 3.5)) + 0; g.add(overFace);
    // ===== SANGRADOURO: entulho + água descendo =====
    const block = new T.Group(); block.position.set(16.5, 2.4, -46); g.add(block);
    for (let i = 0; i < 26; i++) { const r = new T.Mesh(i % 3 ? new T.DodecahedronGeometry(0.35 + R() * 0.35, 0) : new T.CylinderGeometry(0.06, 0.09, 2.2, 5), lam(i % 3 ? [0x7a7068, 0x8a6a4a, 0x6a6058][i % 3] : 0x5a4a3a)); r.position.set((R() - 0.5) * 3.6, R() * 1.0, (R() - 0.5) * 2.4); r.rotation.set(R() * 3, R() * 3, R() * 3); r.userData.h = r.position.clone(); block.add(r); }
    const spillPts = []; for (let z = -52; z <= 72; z += 1) spillPts.push(z);
    const spG = new T.BufferGeometry(); const spP = new Float32Array(spillPts.length * 2 * 3); const spI = []; spillPts.forEach((z, i) => { for (let s = 0; s < 2; s++) { const x = 16.5 + (s ? 1 : -1) * (z < -30 ? 1.9 : 1.4); spP.set([x, H(16.5, z) + 0.12, z], (i * 2 + s) * 3); } if (i) spI.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); });
    spG.setAttribute('position', new T.BufferAttribute(spP, 3)); spG.setIndex(spI); spG.computeVertexNormals();
    const flowT = cvs(64, 256, (x, w, h) => { x.fillStyle = '#7a6a50'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(230,220,200,${0.2 + Math.random() * 0.3})`; x.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 8, 10 + Math.random() * 30); } });
    flowT.wrapS = flowT.wrapT = T.RepeatWrapping; flowT.repeat.set(1, 20);
    const uv = new Float32Array(spillPts.length * 2 * 2); spillPts.forEach((z, i) => { uv.set([0, i / spillPts.length, 1, i / spillPts.length], i * 4); }); spG.setAttribute('uv', new T.BufferAttribute(uv, 2));
    const spill = new T.Mesh(spG, new T.MeshLambertMaterial({ map: flowT, transparent: true, opacity: 0.9, side: T.DoubleSide })); g.add(spill);
    // ===== CASAS + CISTERNAS =====
    const wallCols = [0xf2ece0, 0xe8c890, 0xbfd8e8, 0xf0d0b0, 0xe8e0a8, 0xd8e8c8];
    const roofM = lam(0xb5532f), doorM = lam(0x3a5a8a), winM = new T.MeshBasicMaterial({ color: 0x2a2018 }); const winsAll = [];
    const prism = (w, h, d, m) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); const ge = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); ge.translate(0, 0, -d / 2); return new T.Mesh(ge, m); };
    const cistPos = [];
    const mkHouse = ([x, z], i) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = Math.atan2(-x, -z); g.add(h);
      const w = new T.Mesh(new T.BoxGeometry(5, 2.7, 4.4), lam(wallCols[i % wallCols.length])); w.position.y = 1.35; h.add(w);
      const rf = prism(5.0, 1.3, 5.8, roofM); rf.rotation.y = Math.PI / 2; rf.position.y = 2.7; rf.scale.set(1.04, 1, 1); h.add(rf);
      const bar = new T.Mesh(new T.BoxGeometry(5.1, 0.35, 4.5), lam(0xa8805a)); bar.position.y = 0.17; h.add(bar);
      const d = new T.Mesh(new T.BoxGeometry(0.95, 1.9, 0.08), doorM); d.position.set(-0.8, 0.95, 2.21); h.add(d);
      const wi = new T.Mesh(new T.BoxGeometry(0.9, 0.8, 0.08), winM.clone()); wi.position.set(1.1, 1.55, 2.21); h.add(wi); winsAll.push(wi);
      // cisterna ao lado (local x +3,9)
      const cs = new T.Group(); cs.position.set(3.95, 0, 0.6); h.add(cs);
      const cy = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 1.3, 22), lam(0xeceae2)); cy.position.y = 0.65; cs.add(cy);
      const cap = new T.Mesh(new T.CylinderGeometry(0.35, 1.42, 0.4, 22), lam(0xdcd8cc)); cap.position.y = 1.5; cs.add(cap);
      const lid = new T.Mesh(new T.BoxGeometry(0.5, 0.1, 0.5), lam(0x3a7ad6)); lid.position.y = 1.72; cs.add(lid);
      const pipe = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 1.2, 6), lam(0x8a8a8a)); pipe.position.set(-1.0, 2.2, 0); pipe.rotation.z = 0.9; cs.add(pipe);
      const band = new T.Mesh(new T.CylinderGeometry(1.37, 1.37, 0.12, 22), lam(0x3a7ad6)); band.position.y = 1.0; cs.add(band);
      h.userData.cs = cs; h.updateMatrixWorld(); const wp = new T.Vector3(); cs.getWorldPosition(wp); cistPos.push([wp.x, wp.z]); return h; };
    const houses = CAA_HOUSES.map(mkHouse); const more = CAA_MORE.map((p, i) => mkHouse(p, i + 3));
    g.userData.cist = cistPos;
    // ===== IGREJINHA =====
    const ch = new T.Group(); const [CX, CZ] = CAA_CHAPEL; ch.position.set(CX, H(CX, CZ), CZ); ch.rotation.y = Math.PI / 2; g.add(ch);
    const cw = new T.Mesh(new T.BoxGeometry(4.2, 3.6, 6.5), lam(0xf6f4ee)); cw.position.y = 1.8; ch.add(cw); const cr = prism(4.5, 1.6, 6.9, lam(0xa8452a)); cr.position.y = 3.6; ch.add(cr);
    const fr = new T.Mesh(new T.BoxGeometry(4.4, 4.8, 0.3), lam(0xf6f4ee)); fr.position.set(0, 2.4, 3.3); ch.add(fr); const top = prism(4.4, 1.4, 0.3, lam(0xf6f4ee)); top.position.set(0, 4.8, 3.3); ch.add(top);
    const cdoor = new T.Mesh(new T.BoxGeometry(1.3, 2.2, 0.1), lam(0x3a6a9a)); cdoor.position.set(0, 1.1, 3.47); ch.add(cdoor);
    const crs1 = new T.Mesh(new T.BoxGeometry(0.12, 0.9, 0.12), lam(0x3a6a9a)); crs1.position.set(0, 6.6, 3.3); ch.add(crs1); const crs2 = new T.Mesh(new T.BoxGeometry(0.55, 0.12, 0.12), lam(0x3a6a9a)); crs2.position.set(0, 6.75, 3.3); ch.add(crs2);
    const chWin = new T.Mesh(new T.CircleGeometry(0.4, 14), winM.clone()); chWin.position.set(0, 3.7, 3.47); ch.add(chWin); winsAll.push(chWin);
    // ===== VEGETAÇÃO =====
    const okVeg = (x, z) => !(Math.hypot(x, z - 1) < 26) && !(x > 21 && x < 38 && z > -17 && z < 21) && !(Math.abs(x - 16.5) < 3.5 && z > -56) && !(z < -36 && z > -50 && x > WX0 - 3 && x < 21) && !(z < -44 && x > WX0 && x < 15 && H(x, z) < 3.4) && !(Math.hypot(x - CX, z - CZ) < 6);
    // arbustos/árvores baixas: galhos (cinza) + folhagem (verde, escala com green)
    const NB = 1500; const twG = new T.CylinderGeometry(0.04, 0.1, 1.8, 4); twG.translate(0, 0.9, 0); const twM = lam(0x8a8478); const twI = new T.InstancedMesh(twG, twM, NB * 3);
    const lfG = new T.IcosahedronGeometry(1, 0); const lfM = lam(0x6a9a3a); const lfI = new T.InstancedMesh(lfG, lfM, NB); const bush = []; let ti = 0;
    for (let i = 0; i < NB * 3 && bush.length < NB; i++) { const a = R() * Math.PI * 2, r = 12 + Math.pow(R(), 0.8) * 190; const x = Math.cos(a) * r - 5, z = Math.sin(a) * r - 10; if (!okVeg(x, z)) continue; const s = 0.6 + R() * 1.1; bush.push([x, H(x, z), z, s, R()]); }
    bush.forEach(([x, y, z, s, r], i) => { for (let k = 0; k < 3; k++) { dm.position.set(x, y, z); dm.rotation.set((r - 0.5) * 0.6 + (k - 1) * 0.45, r * 6 + k * 2.1, (k - 1) * 0.4); dm.scale.set(s, s * (0.9 + r * 0.6), s); dm.updateMatrix(); twI.setMatrixAt(ti++, dm.matrix); } });
    twI.count = ti; g.add(twI); g.add(lfI);
    // mandacarus
    const cacM = lam(0x4a7a4a), flM = lam(0xfaf6ea); const cacti = []; const flowers = [];
    const mkCac = (x, z, s) => { const c = new T.Group(); c.position.set(x, H(x, z), z); c.scale.setScalar(s); g.add(c); const tr = new T.Mesh(new T.CylinderGeometry(0.22, 0.26, 4.2, 8), cacM); tr.position.y = 2.1; c.add(tr);
      const arms = [[0.6, 1.6, 2.2, 0], [-0.55, 2.2, 1.6, 1.6], [0.1, 1.3, 1.5, 3.2]]; arms.forEach(([dx, y0, len, rot], k) => { const a = new T.Group(); a.position.y = y0; a.rotation.y = rot; c.add(a); const hz = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.6, 7), cacM); hz.rotation.z = Math.PI / 2; hz.position.x = 0.3; a.add(hz); const up = new T.Mesh(new T.CylinderGeometry(0.15, 0.17, len, 7), cacM); up.position.set(0.58, len / 2, 0); a.add(up);
        const f = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), flM); f.position.set(0.58, len + 0.08, 0); a.add(f); flowers.push(f); });
      const f0 = new T.Mesh(new T.SphereGeometry(0.2, 8, 6), flM); f0.position.y = 4.3; c.add(f0); flowers.push(f0); cacti.push(c); return c; };
    mkCac(CAA_MAND[0], CAA_MAND[1], 1.5); mkCac(-20, 8, 1.0); mkCac(20, 20, 1.1); mkCac(-30, -22, 1.2); mkCac(9, -28, 0.9);
    for (let i = 0; i < 45; i++) { const a = R() * Math.PI * 2, r = 28 + R() * 120; const x = Math.cos(a) * r, z = Math.sin(a) * r - 5; if (!okVeg(x, z)) continue; mkCac(x, z, 0.8 + R() * 0.6); }
    // xique-xique (cacto baixo) — pequenos
    // umbuzeiro
    const um = new T.Group(); um.position.set(CAA_UMBU[0], 0, CAA_UMBU[1]); g.add(um); const barkM = lam(0x7a6a5a);
    const ut = new T.Mesh(new T.CylinderGeometry(0.45, 0.7, 1.8, 9), barkM); ut.position.y = 0.9; um.add(ut);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const b = new T.Mesh(new T.CylinderGeometry(0.12, 0.25, 3.4, 6), barkM); b.position.set(Math.cos(a) * 1.3, 2.4, Math.sin(a) * 1.3); b.rotation.set(Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0); um.add(b); }
    const umC = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const l = new T.Mesh(new T.SphereGeometry(1.8, 10, 7), lam(0x5a8a3a)); l.position.set(Math.cos(a) * 2.9, 3.3 + (i % 2) * 0.3, Math.sin(a) * 2.9); l.scale.y = 0.55; um.add(l); umC.push(l); }
    const umTop = new T.Mesh(new T.SphereGeometry(2.6, 12, 8), lam(0x5a8a3a)); umTop.position.y = 3.7; umTop.scale.y = 0.5; um.add(umTop); umC.push(umTop);
    const umF = []; for (let i = 0; i < 26; i++) { const a = i * 2.39; const r = 1.5 + (i % 5) * 0.6; const f = new T.Mesh(new T.SphereGeometry(0.11, 6, 5), lam(i % 2 ? 0xc8d84a : 0xfaf6ea)); f.position.set(Math.cos(a) * r, 2.9 + (i % 3) * 0.25, Math.sin(a) * r); um.add(f); umF.push(f); }
    // ===== ROÇA DE MILHO =====
    const NM = 360; const miG = new T.CylinderGeometry(0.03, 0.045, 2.0, 4); miG.translate(0, 1, 0); const miM = lam(0x7aa040); const miI = new T.InstancedMesh(miG, miM, NM); const miP = [];
    const leG = new T.BoxGeometry(0.9, 0.02, 0.12); leG.translate(0.45, 0, 0); const leI = new T.InstancedMesh(leG, miM, NM * 2);
    for (let i = 0; i < NM; i++) { const row = i % 12, k = Math.floor(i / 12); miP.push([24.5 + row * 1.0 + (k % 2) * 0.3, -14 + k * 0.55, R()]); } g.add(miI); g.add(leI);
    const fieldDirt = new T.Mesh(new T.PlaneGeometry(13, 17), lam(0x8a5a32)); fieldDirt.rotation.x = -Math.PI / 2; fieldDirt.position.set(30.5, 0.03, -6); g.add(fieldDirt);
    // ===== PALMA =====
    const NP = 220; const paG = new T.SphereGeometry(0.3, 8, 6); paG.scale(1, 1.4, 0.25); const paM = lam(0x6a9a5a); const paI = new T.InstancedMesh(paG, paM, NP); const paP = [];
    for (let i = 0; i < NP; i++) { const pl = Math.floor(i / 5), k = i % 5; const px = 24.5 + (pl % 7) * 1.4, pz = 8.5 + Math.floor(pl / 7) * 1.5; paP.push([px, pz, k, R()]); } g.add(paI);
    // ===== CABRAS =====
    const goatM = [lam(0xf2ede4), lam(0x8a5a32), lam(0x3a3028)]; const goats = [];
    for (let i = 0; i < 14; i++) { const gg = new T.Group(); g.add(gg); const m = goatM[i % 3]; const b = new T.Mesh(new T.BoxGeometry(0.42, 0.42, 0.85), m); b.position.y = 0.72; gg.add(b);
      const hd = new T.Group(); hd.position.set(0, 0.95, 0.5); gg.add(hd); const hm = new T.Mesh(new T.BoxGeometry(0.24, 0.26, 0.38), m); hm.position.z = 0.1; hm.rotation.x = 0.5; hd.add(hm);
      for (const s of [-1, 1]) { const ho = new T.Mesh(new T.ConeGeometry(0.035, 0.28, 5), lam(0x5a4a3a)); ho.position.set(s * 0.07, 0.2, -0.02); ho.rotation.x = -0.6; hd.add(ho); const ea = new T.Mesh(new T.BoxGeometry(0.2, 0.05, 0.08), m); ea.position.set(s * 0.17, 0.05, 0.02); hd.add(ea); }
      const legs = []; for (const [lx, lz] of [[-0.14, 0.3], [0.14, 0.3], [-0.14, -0.3], [0.14, -0.3]]) { const lg = new T.Group(); lg.position.set(lx, 0.55, lz); gg.add(lg); const lm = new T.Mesh(new T.BoxGeometry(0.08, 0.55, 0.08), m); lm.position.y = -0.27; lg.add(lm); legs.push(lg); }
      gg.userData = { legs, hd, r: [R(), R(), R()] }; goats.push(gg); }
    // ===== FOGUEIRA + BANDEIRINHAS =====
    const fire = new T.Group(); fire.position.set(0, 0, 2); g.add(fire); for (let i = 0; i < 6; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 1.3, 6), lam(0x4a2a18)); l.rotation.set(Math.PI / 2, i * 1.05, 0.35); l.position.y = 0.14; fire.add(l); }
    const flame = new T.Mesh(new T.ConeGeometry(0.5, 1.4, 8), new T.MeshBasicMaterial({ color: 0xffa030 })); flame.position.y = 0.7; fire.add(flame); const fl2 = new T.Mesh(new T.ConeGeometry(0.28, 0.9, 8), new T.MeshBasicMaterial({ color: 0xfff0a0 })); fl2.position.y = 0.5; fire.add(fl2);
    const fLight = new T.PointLight(0xff9a40, 0, 32, 1.4); fLight.position.y = 1.6; fire.add(fLight);
    const flags = new T.Group(); g.add(flags); const fcols = [0xe63946, 0xffd21f, 0x2a9d8f, 0x3a86ff, 0xf77f00, 0x8ac926];
    const poles = [[-9, -5], [9, 9], [-9, 9], [9, -5]]; poles.forEach(([x, z]) => { const p = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 4.2, 6), lam(0x7a5a3a)); p.position.set(x, 2.1, z); flags.add(p); });
    [[0, 1], [2, 3], [0, 2], [1, 3]].forEach(([a, b], li) => { const A = poles[a], B = poles[b]; const L = Math.hypot(B[0] - A[0], B[1] - A[1]); const n = Math.floor(L / 0.7);
      for (let k = 1; k < n; k++) { const u = k / n; const x = lerp(A[0], B[0], u), z = lerp(A[1], B[1], u); const y = 4.0 - Math.sin(u * Math.PI) * 0.8; const f = new T.Mesh(new T.ConeGeometry(0.2, 0.36, 3), new T.MeshLambertMaterial({ color: fcols[(k + li) % fcols.length], side: T.DoubleSide })); f.position.set(x, y - 0.2, z); f.rotation.set(Math.PI, Math.atan2(B[0] - A[0], B[1] - A[1]), 0); f.scale.z = 0.2; flags.add(f); } });
    // ===== CHAPADAS AO LONGE =====
    for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.35 + R() * 0.15; const r = 330 + R() * 60; const m = new T.Mesh(new T.CylinderGeometry(40 + R() * 40, 70 + R() * 50, 40 + R() * 30, 9), lam(0x9a7a5a)); m.position.set(Math.cos(a) * r, 10, Math.sin(a) * r); m.scale.z = 0.6; g.add(m); }
    // ===== NUVENS / CHUVA / RAIO / ESTRELAS =====
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const clouds = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 100 + R() * 260; sp.position.set(Math.cos(a) * r, 60 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3500; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const bolt = new T.Group(); g.add(bolt); const boltM = new T.MeshBasicMaterial({ color: 0xeef4ff, fog: false }); { let x = 0, y = 90, z = 0; const Rb = rng(77); while (y > 0) { const nx = x + (Rb() - 0.5) * 7, ny = y - 6 - Rb() * 5, nz = z + (Rb() - 0.5) * 4; const L = Math.hypot(nx - x, ny - y, nz - z); const s = new T.Mesh(new T.BoxGeometry(0.35, L, 0.35), boltM); s.position.set((x + nx) / 2, (y + ny) / 2, (z + nz) / 2); s.lookAt(nx, ny, nz); s.rotateX(Math.PI / 2); bolt.add(s); x = nx; y = ny; z = nz; } }
    const boltL = new T.PointLight(0xdfe8ff, 0, 400, 1.2); boltL.position.y = 40; bolt.add(boltL);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * Math.PI * 2, e = 0.08 + R() * 1.4; stp[i * 3] = Math.cos(a) * Math.cos(e) * 560; stp[i * 3 + 1] = Math.sin(e) * 560; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 560; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cDry = new T.Color(0xb88a5a), cGreen = new T.Color(0x6a9a3a), cBed = new T.Color(0x8a6a4a), cPlaza = new T.Color(0xc8a070), cMud = new T.Color(0x7a5a3a);
    g.userData.houses = houses;

    return { bg: 0xe8d8b0, fog: [0xe0d4bc, 150, 560], hemi: [0xfff4e0, 0x8a6a3a, 1.05], sun: [0xfff0d0, 1.15, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const hot = p.heat ? 1 : 0;
        const top = st ? 0x2a3038 : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : (hot ? 0x8ab0d8 : 0x3a7ad0), hor = st ? 0x4a4e56 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : (hot ? 0xfff2d8 : 0xf0e0c0);
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x4a4e56, 30, 220] : ni ? [0x141a3a, 80, 600] : du ? [0xe8905a, 120, 650] : da ? [0xf0b080, 110, 650] : [hot ? 0xf6ecd8 : 0xe0d4bc, 150, 560];
        this.hemi = st ? [0xb4bccc, 0x4a4640, 0.95] : ni ? [0x6a80c8, 0x101828, 0.45] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xfff4e0, 0x8a6a3a, 1.05];
        this.sun = st ? [0xc8d0d8, 0.3, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xff9a50, 0.95, [-90, 18, -40]] : da ? [0xffb070, 0.85, [90, 15, -40]] : [0xfff0d0, 1.15, [60, 80, 30]];
        const dry = p.dry ?? 0.5, gr = p.green || 0; const wetG = st ? 0.25 : 0;
        const key = dry.toFixed(2) + '|' + gr.toFixed(2) + '|' + wetG; grounds.forEach(G0 => { if (G0.m.userData.key === key) return; G0.m.userData.key = key; const ca = G0.G.attributes.color;
          for (let i = 0; i < G0.info.length; i++) { const [k, n] = G0.info[i]; let c; if (k === 2) c = cMud.clone(); else if (k === 1) c = cPlaza.clone(); else if (k === 3) c = cBed.clone(); else c = cDry.clone().lerp(new T.Color(0xc8a878), dry * 0.5).lerp(cGreen, gr * 0.85).multiplyScalar(0.86 + n * 0.28); if (wetG) c.multiplyScalar(1 - wetG); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; });
        twM.color.set(new T.Color(0x9a948a).lerp(new T.Color(0x5a4a3a), gr * 0.6));
        lfM.color.copy(new T.Color(0x6a9a3a).lerp(new T.Color(0x4a8a2a), gr)); const lf = clamp(gr * 1.1 + (1 - dry) * 0.25);
        bush.forEach(([x, y, z, s, r], i) => { const v = lf > r * 0.4 ? lf : 0.0001; dm.position.set(x, y + 1.3 * s, z); dm.rotation.set(0, r * 6, 0); dm.scale.set(1.0 * s * v, 0.7 * s * v, 1.0 * s * v); dm.updateMatrix(); lfI.setMatrixAt(i, dm.matrix); }); lfI.count = bush.length; lfI.instanceMatrix.needsUpdate = true;
        const fl = p.flower || 0; flowers.forEach((f, i) => { f.visible = fl > (i % 7) / 8; f.scale.setScalar(0.4 + 0.6 * fl); });
        const uLeaf = clamp(1 - dry * 0.85 + gr); umC.forEach(l => { l.visible = uLeaf > 0.08; l.scale.set(uLeaf, 0.55 * uLeaf, uLeaf); }); if (umTop.visible) umTop.scale.y = 0.5 * uLeaf; const uf = p.umbu || 0; umF.forEach((f, i) => f.visible = uf > (i % 10) / 10);
        // açude
        const lvl = CAA_LVL(p.acude ?? 0.6); water.position.y = lvl; water.visible = lvl > -0.92; crack.visible = lvl < -0.3; crack.material.opacity = clamp((-0.3 - lvl) / 0.5);
        waterM.color.set(st || (p.acude ?? 0) > 0.8 && p.muddy !== false && p.over ? 0x7a6a4a : (p.muddy ? 0x7a6a4a : 0x5a7a6a));
        const lk = p.leak || 0; leakG.visible = lk > 0.01; wet.scale.set(0.5 + lk, (0.5 + lk) * 0.7, 1); streams.forEach((s, i) => { s.visible = lk > i * 0.22; s.scale.y = 0.6 + 0.4 * Math.sin(t * 9 + i); }); puddle.scale.setScalar(0.2 + lk * 1.2); streamM.opacity = 0.5 + 0.3 * lk;
        const ov = p.over || 0; overTop.visible = overFace.visible = ov > 0.01; overM.opacity = 0.85 * ov;
        const bk = p.block ?? 0; block.visible = bk > 0.02; block.children.forEach((r, i) => { const on = (i / block.children.length) < bk; r.visible = on; });
        const sp = p.spill || 0; spill.visible = sp > 0.01; spill.material.opacity = 0.9 * Math.min(1, sp * 1.5); flowT.offset.y = -t * 1.8; spill.scale.y = 0.5 + 0.5 * sp; spill.position.y = 0.05 * sp;
        // casas
        more.forEach(h => h.visible = !!p.more); const cs = p.cist !== false; [...houses, ...more].forEach(h => h.userData.cs.visible = cs);
        const lamp = p.lamp || 0; winsAll.forEach((w, i) => w.material.color.set(lamp > (i % 5) / 6 ? 0xffc860 : 0x2a2018));
        const fi = p.fire || 0; fire.visible = fi > 0; flame.scale.set(1, (0.8 + 0.25 * Math.sin(t * 13)) * fi, 1); fl2.scale.set(1, (0.8 + 0.3 * Math.sin(t * 17 + 1)) * fi, 1); fLight.intensity = fi * (ni || du ? 7 : 1.5) * (0.85 + 0.15 * Math.sin(t * 11));
        flags.visible = !!p.flags; flags.children.forEach((f, i) => { if (f.geometry.type === 'ConeGeometry') f.rotation.z = Math.sin(t * 3 + i) * 0.25; });
        // milho
        const pl = p.plant ?? 0.8, de = p.dead || 0; miM.color.copy(new T.Color(0x7aa040).lerp(new T.Color(0xa88a5a), de)); let li = 0;
        for (let i = 0; i < NM; i++) { const [x, z, r] = miP[i]; const s = Math.max(0.01, clamp(pl * 1.25 - r * 0.25)); const tilt = de * (0.4 + r * 0.6) + Math.sin(t * 1.5 + x) * 0.04 * (1 - de); dm.position.set(x, 0, z); dm.rotation.set(tilt, r * 6, 0); dm.scale.set(1, s, 1); dm.updateMatrix(); miI.setMatrixAt(i, dm.matrix);
          for (let k = 0; k < 2; k++) { dm.position.set(x, s * (0.7 + k * 0.6), z); dm.rotation.set(0, r * 6 + k * Math.PI, -0.5 - de * 0.6); dm.scale.setScalar(s); dm.updateMatrix(); leI.setMatrixAt(li++, dm.matrix); } }
        miI.instanceMatrix.needsUpdate = true; leI.instanceMatrix.needsUpdate = true;
        // palma
        const pa = p.palma ?? 0.8; paM.color.set(new T.Color(0x6a9a5a).lerp(new T.Color(0x8a9a5a), dry * 0.3));
        for (let i = 0; i < NP; i++) { const [x, z, k, r] = paP[i]; const s = Math.max(0.001, clamp(pa * 1.3 - r * 0.3)) * (k === 0 ? 1 : 0.85); const y = k === 0 ? 0.4 : 0.85 + (k > 2 ? 0.35 : 0); const ox = k === 0 ? 0 : Math.cos(k * 1.9) * 0.22, a = k === 0 ? 0 : Math.cos(k * 1.9) * 0.6;
          dm.position.set(x + ox * s, y * s, z); dm.rotation.set(0, r * 3 + k, a); dm.scale.setScalar(s); dm.updateMatrix(); paI.setMatrixAt(i, dm.matrix); } paI.instanceMatrix.needsUpdate = true;
        // cabras
        const Gt = p.goats; goats.forEach((gg, i) => { const n = Gt ? Math.round((Gt.n ?? 1) * 14) : 0; gg.visible = i < n; if (!gg.visible) return; const [a, b, c] = gg.userData.r; const ang = a * Math.PI * 2, rr = (Gt.r ?? 4) * Math.sqrt(b);
          let x = Gt.x + Math.cos(ang) * rr, z = Gt.z + Math.sin(ang) * rr; const ry = (Gt.ry ?? c * 6) + (Gt.walk ? 0 : (c - 0.5) * 2.5); if (Gt.walk) { x += Math.sin(Gt.ry || 0) * t * 0.9; z += Math.cos(Gt.ry || 0) * t * 0.9; }
          gg.position.set(x, H(x, z), z); gg.rotation.y = ry; const w = Gt.walk ? Math.sin(t * 8 + i) : 0; gg.userData.legs.forEach((lg, k) => lg.rotation.x = w * 0.5 * (k === 0 || k === 3 ? 1 : -1)); gg.userData.hd.rotation.x = Gt.walk ? 0 : (Math.sin(t * 1.3 + i * 2) > 0.2 ? 0.9 : 0.1); });
        // nuvens, chuva, raio
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x3a3e46 : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.97 : (i % 4 === 0 ? 0.6 : 0) * (1 - (p.heat ? 0.8 : 0)); });
        const rn = st ? (p.rain ?? 1) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 24 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, p.rainAt ? (p.rainAt[2] || 0) : 0, p.rainAt ? p.rainAt[1] : -10); }
        const bo = p.bolt; bolt.visible = !!bo; if (bo) { bolt.position.set(bo[0], 0, bo[1]); boltL.intensity = 30; }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
