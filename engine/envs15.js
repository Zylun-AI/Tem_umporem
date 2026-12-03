// Cenário "steppe": acampamento de nômades na estepe da Mongólia (longo "na estepe da Mongólia").
//  - CHÃO: estepe ondulada; acampamento plano em volta da origem (r<26, y≈0). Use g.userData.H(x,z).
//    SERRA (onde o vento varre a neve) sobe em −z: começa em z≈−40 e chega a ~16 m em z≈−95. Montanhas nevadas longe (z≈−330).
//  - GERS (tendas redondas de feltro): STE_GERS (raio 2,7; porta laranja virada pra +z = "sul"). p.gers 0..5 quantos existem (padrão 5).
//    p.build 0..1 = o ger STE_BUILD sendo montado (0..0,35 treliça, ..0,7 varas do teto, ..1 feltro). p.smoke (fumaça das chaminés).
//  - CURRAL (khashaa) em STE_CORRAL (cerca 14x10, quebra-vento de tábuas no lado −z). p.corral (padrão true).
//  - MANADA: p.herd = {x, z, r (raio, padrão 7), n 0..1 (fração dos ~260 bichos), ry (direção da caminhada), walk, eat 0..1 (cabeça baixa),
//    down 0..1 (fração deitada/fraca), scrape (raspando o gelo)}. ~70% ovelhas brancas, 30% cabras. Frente: ry=0 olha +z.
//  - CAVALOS: p.horses = [[x, z, ry, walk 0|1, dig 0|1], ...] (até 8; ~1,45 m na cernelha). dig = cavando a neve com a pata.
//    Para montar: palito com a:'ride' em [x, H+0.78, z] e mesmo ry do cavalo.
//  - p.snow 0..1 neve no chão, p.crust 0..1 casca de gelo brilhante sobre a neve, p.bare 0..1 neve varrida no alto da serra (capim aparece, z<−55),
//    p.dig 0..1 trilha de neve quebrada atrás dos cavalos (p.digPath = [[x,z],...]). p.dry 0..1 capim seco, p.green 0..1 verão verde.
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'gray', p.snowfall 0..1, p.wind 0..1 (neve de lado), p.snowAt [x,z] centro da neve caindo, p.stars.
//  - p.hay 0..3 montes de feno no curral. p.rock (pedra grande em STE_ROCK, sempre visível). p.more (mais gers, anos depois).
//  - INTERIOR de um ger em STE_IN (x=300): raio 5, parede 2,0 m, teto até 3,9 m (toono r=0,8 no centro). Fogão no centro (cano até o toono).
//    Porta em +z (z=+5). Camas em x=±3,4 (z −1..1,2), baú no fundo (z −4,3). p.fire 0..1 (fogo no fogão), p.sunclock 0..1 (mancha de sol andando
//    pela parede, de oeste a leste), p.lamp 0..1 lampião. Câmera dentro: distância do centro < 4,2 e longe do fogão (>1,2 m); y 1..2,8.
// Câmera fora: >3,4 m do centro dos gers, acima do chão (H+0,6).
export const STE_GERS = [[-10, -3], [0, -9], [10, -3], [-13, 8], [13, 8]];
export const STE_MORE = [[-22, -6], [22, -6], [-24, 10], [24, 10], [0, -21]];
export const STE_BUILD = [0, 6];
export const STE_CORRAL = [24, -18];
export const STE_ROCK = [-9, -52];
export const STE_IN = [300, 0, 0];
export function steppeEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const sm = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
  const H = (x, z) => {
    if (x > 200) return 0;
    let h = (Math.sin(x * 0.031) * Math.cos(z * 0.027) + Math.sin(x * 0.013 + z * 0.019 + 1)) * 1.6;
    h *= sm((Math.hypot(x, z) - 26) / 40);
    if (z < -40) { const k = (-z - 40); h += Math.min(16, k * 0.3) + Math.sin(x * 0.07) * Math.min(1, k / 30) * 2.2; }
    const far = Math.hypot(x, z) - 240; if (far > 0) h += far * far * 0.0004;
    return h;
  };
  mkEnv('steppe', (g) => {
    const R = rng(1515); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(700, 700, 230, 230); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const nz = []; const ridgeK = [];
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, H(x, z)); nz.push((Math.sin(x * 0.9) * Math.cos(z * 0.8) + Math.sin(x * 0.23 - z * 0.31) + 2) * 0.25); ridgeK.push(sm((-z - 55) / 15)); }
    TG.computeVertexNormals(); const groundM = new T.MeshPhongMaterial({ vertexColors: true, shininess: 4, specular: 0x000000 }); const ground = new T.Mesh(TG, groundM); g.add(ground);
    // ===== CAPIM =====
    const tufts = []; for (let i = 0; i < 2400; i++) { const x = (R() - 0.5) * 240, z = 40 - R() * 170; if (Math.hypot(x, z) < 6) continue; tufts.push([x, z, 0.3 + R() * 0.4]); }
    const tuftG = new T.ConeGeometry(0.22, 1, 5); tuftG.translate(0, 0.5, 0); const tuftM = lam(0x7aa046); const tuftI = new T.InstancedMesh(tuftG, tuftM, tufts.length); const dm = new T.Object3D();
    g.add(tuftI);
    // ===== MONTANHAS =====
    const mts = []; for (let i = 0; i < 9; i++) { const x = -360 + i * 90 + (R() - 0.5) * 40, z = -330 - R() * 60, s = 60 + R() * 50; const m = new T.Mesh(new T.ConeGeometry(s * 1.6, s, 8, 1, true), lam(0x7a7f8e)); m.position.set(x, s / 2 - 6, z); g.add(m); const c = new T.Mesh(new T.ConeGeometry(s * 0.55, s * 0.34, 8, 1, true), lam(0xf4f6fa)); c.position.set(x, s - 6 - s * 0.17, z); g.add(c); mts.push(m); }
    // ===== PEDRA =====
    const rock = new T.Group(); rock.position.set(STE_ROCK[0], H(...STE_ROCK), STE_ROCK[1]); g.add(rock); for (const [dx, dy, dz, s] of [[0, 0.8, 0, 1.6], [1.3, 0.5, 0.6, 1.0], [-1.1, 0.4, 0.4, 0.9]]) { const r = new T.Mesh(new T.DodecahedronGeometry(s, 0), lam(0x6a6a70)); r.position.set(dx, dy, dz); r.scale.y = 0.8; r.rotation.set(dx, dz, 0); rock.add(r); }
    // ===== GERS =====
    const feltT = cvs(256, 64, (x, w, h) => { x.fillStyle = '#f2eee4'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9c2b0'; x.fillRect(0, 10, w, 3); x.fillRect(0, 50, w, 3); });
    const feltM = new T.MeshLambertMaterial({ map: feltT }), roofM = lam(0xece6da), doorM = lam(0xe0761e), ropeM = lam(0x6a4a30), latM = lam(0xc8621e);
    const smokeT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const mkGer = (x, z, build) => { const h = new T.Group(); h.position.set(x, H(x, z), z); g.add(h);
      const wall = new T.Mesh(new T.CylinderGeometry(2.7, 2.7, 1.8, 28, 1, true), feltM); wall.position.y = 0.9; h.add(wall);
      const roof = new T.Mesh(new T.ConeGeometry(2.95, 1.25, 28, 1, true), roofM); roof.position.y = 1.8 + 0.62; h.add(roof);
      const cap = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.12, 16), lam(0xc8621e)); cap.position.y = 3.0; h.add(cap);
      for (const y of [0.45, 1.35]) { const b = new T.Mesh(new T.TorusGeometry(2.72, 0.04, 4, 40), ropeM); b.rotation.x = Math.PI / 2; b.position.y = y; h.add(b); }
      const band = new T.Mesh(new T.CylinderGeometry(2.74, 2.74, 0.22, 28, 1, true), lam(0x2a4a8a)); band.position.y = 1.7; h.add(band);
      const door = new T.Mesh(new T.BoxGeometry(0.95, 1.6, 0.12), doorM); door.position.set(0, 0.8, 2.68); h.add(door);
      const df = new T.Mesh(new T.BoxGeometry(1.15, 1.75, 0.08), lam(0x8a3a10)); df.position.set(0, 0.86, 2.64); h.add(df);
      const orn = new T.Mesh(new T.BoxGeometry(0.6, 0.06, 0.02), lam(0xffd21f)); orn.position.set(0, 1.25, 2.75); h.add(orn); const orn2 = orn.clone(); orn2.position.y = 0.4; h.add(orn2);
      const pipe = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 1.3, 8), lam(0x2a2a2a)); pipe.position.set(0.35, 3.1, -0.2); h.add(pipe);
      const smk = []; for (let i = 0; i < 6; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, color: 0xd8d8d8, transparent: true, opacity: 0.5, depthWrite: false })); h.add(s); smk.push(s); }
      const parts = [wall, roof, cap, band, door, df, orn, orn2, pipe];
      let lat = null, poles = null; if (build) { lat = new T.Group(); h.add(lat); for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2; for (const s of [-1, 1]) { const st = new T.Mesh(new T.BoxGeometry(0.04, 2.0, 0.04), latM); st.position.set(Math.sin(a) * 2.68, 0.9, Math.cos(a) * 2.68); st.rotation.y = a; st.rotateZ(s * 0.55); lat.add(st); } }
        poles = new T.Group(); h.add(poles); for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; const p0 = new T.Vector3(Math.sin(a) * 2.7, 1.8, Math.cos(a) * 2.7), p1 = new T.Vector3(Math.sin(a) * 0.5, 2.95, Math.cos(a) * 0.5); const len = p0.distanceTo(p1);
          const m = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, len, 5), latM); m.position.copy(p0).add(p1).multiplyScalar(0.5); m.lookAt(p1); m.rotateX(Math.PI / 2); poles.add(m); } const ring = new T.Mesh(new T.TorusGeometry(0.5, 0.06, 6, 20), latM); ring.rotation.x = Math.PI / 2; ring.position.y = 2.95; poles.add(ring);
        for (const s of [-1, 1]) { const c = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 3.0, 6), latM); c.position.set(s * 0.35, 1.5, 0); poles.add(c); } }
      h.userData = { parts, smk, lat, poles, door }; return h; };
    const gers = STE_GERS.map(([x, z]) => mkGer(x, z)); const more = STE_MORE.map(([x, z]) => mkGer(x, z)); const bger = mkGer(STE_BUILD[0], STE_BUILD[1], true);
    // ===== CURRAL =====
    const corral = new T.Group(); corral.position.set(STE_CORRAL[0], 0, STE_CORRAL[1]); g.add(corral); const wood = lam(0x7a5a3a);
    for (let i = 0; i <= 14; i++) for (const z of [-5, 5]) { if (z === 5 && i > 5 && i < 9) continue; const p = new T.Mesh(new T.BoxGeometry(0.14, 1.4, 0.14), wood); p.position.set(-7 + i, 0.7, z); corral.add(p); }
    for (let i = 0; i <= 10; i++) for (const x of [-7, 7]) { const p = new T.Mesh(new T.BoxGeometry(0.14, 1.4, 0.14), wood); p.position.set(x, 0.7, -5 + i); corral.add(p); }
    for (const y of [0.5, 1.15]) { for (const z of [-5]) { const r = new T.Mesh(new T.BoxGeometry(14, 0.1, 0.08), wood); r.position.set(0, y, z); corral.add(r); } for (const x of [-7, 7]) { const r = new T.Mesh(new T.BoxGeometry(0.08, 0.1, 10), wood); r.position.set(x, y, 0); corral.add(r); } for (const x0 of [-4.5, 4.5]) { const r = new T.Mesh(new T.BoxGeometry(5, 0.1, 0.08), wood); r.position.set(x0 * 1 + (x0 < 0 ? -0.0 : 0), y, 5); corral.add(r); } }
    const wb = new T.Mesh(new T.BoxGeometry(14.2, 1.9, 0.12), lam(0x6a4a30)); wb.position.set(0, 0.95, -5.1); corral.add(wb);
    corral.children.forEach(m => { const wp = m.position; m.position.y += H(STE_CORRAL[0] + wp.x, STE_CORRAL[1] + wp.z); });
    const hays = []; for (let i = 0; i < 3; i++) { const hm = new T.Mesh(new T.CylinderGeometry(0.9, 1.3, 1.4, 10), lam(0xc8a84a)); hm.position.set(-4.5 + i * 2.6, 0.7 + H(STE_CORRAL[0] - 4.5 + i * 2.6, STE_CORRAL[1] - 3.4), -3.4); corral.add(hm); hays.push(hm); }
    // ===== MANADA (instanciada) =====
    const NH = 260; const hb = []; for (let i = 0; i < NH; i++) { const a = R() * Math.PI * 2, r = Math.sqrt(R()); hb.push([Math.cos(a) * r, Math.sin(a) * r, R(), R() < 0.7 ? 0 : 1, R()]); }
    const bodyG = new T.SphereGeometry(0.42, 10, 8); bodyG.scale(0.85, 0.8, 1.25); const bodyI = new T.InstancedMesh(bodyG, new T.MeshLambertMaterial({ color: 0xffffff }), NH);
    const headI = new T.InstancedMesh(new T.BoxGeometry(0.22, 0.26, 0.34), new T.MeshLambertMaterial({ color: 0xffffff }), NH);
    const legG = new T.BoxGeometry(0.4, 0.42, 0.08); legG.translate(0, -0.21, 0); const legI = new T.InstancedMesh(legG, lam(0x3a3028), NH * 2);
    const cSheep = new T.Color(0xeeeae0), cGoat = [new T.Color(0x5a4232), new T.Color(0x2a2624), new T.Color(0xd8cfc0)], cHead = new T.Color(0x2a2420), cHeadS = new T.Color(0xe8dccc);
    hb.forEach((b, i) => { bodyI.setColorAt(i, b[3] ? cGoat[i % 3] : cSheep.clone().multiplyScalar(0.92 + b[2] * 0.08)); headI.setColorAt(i, b[3] ? cGoat[i % 3] : (i % 4 ? cHead : cHeadS)); });
    [bodyI, headI, legI].forEach(m => { m.frustumCulled = false; g.add(m); });
    // ===== CAVALOS =====
    const hcols = [0x8a5a32, 0x5a3a22, 0xc8a070, 0x3a2a20, 0xa07a50, 0xe8e0d0, 0x6a4a30, 0x9a6a40];
    const mkHorse = (col) => { const e = new T.Group(); g.add(e); const M = lam(col), D = lam(0x221a14);
      const body = new T.Mesh(new T.CapsuleGeometry ? new T.CapsuleGeometry(0.38, 1.0, 6, 10) : new T.CylinderGeometry(0.38, 0.38, 1.4, 10), M); body.rotation.x = Math.PI / 2; body.position.y = 1.2; e.add(body);
      const neck = new T.Group(); neck.position.set(0, 1.35, 0.6); e.add(neck); const nm = new T.Mesh(new T.CylinderGeometry(0.17, 0.27, 0.95, 8), M); nm.position.set(0, 0.35, 0.15); nm.rotation.x = 0.55; neck.add(nm);
      const head = new T.Mesh(new T.BoxGeometry(0.26, 0.28, 0.6), M); head.position.set(0, 0.78, 0.5); head.rotation.x = 0.35; neck.add(head);
      const mane = new T.Mesh(new T.BoxGeometry(0.08, 0.2, 0.9), D); mane.position.set(0, 0.55, 0.0); mane.rotation.x = -0.95; neck.add(mane);
      for (const s of [-0.08, 0.08]) { const ear = new T.Mesh(new T.ConeGeometry(0.04, 0.14, 4), M); ear.position.set(s, 0.98, 0.3); neck.add(ear); const eye = new T.Mesh(new T.SphereGeometry(0.03, 5, 4), D); eye.position.set(s * 1.7, 0.86, 0.55); neck.add(eye); }
      const tail = new T.Mesh(new T.CylinderGeometry(0.05, 0.14, 0.8, 6), D); tail.position.set(0, 1.0, -0.88); tail.rotation.x = -0.35; e.add(tail);
      const legs = []; for (const [lx, lz] of [[-0.2, 0.5], [0.2, 0.5], [-0.2, -0.5], [0.2, -0.5]]) { const lg = new T.Group(); lg.position.set(lx, 1.0, lz); e.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.08, 0.06, 1.0, 6), M); m.position.y = -0.5; lg.add(m); const hf = new T.Mesh(new T.CylinderGeometry(0.075, 0.085, 0.1, 6), D); hf.position.y = -0.98; lg.add(hf); legs.push(lg); }
      const saddle = new T.Mesh(new T.BoxGeometry(0.62, 0.12, 0.55), lam(0x8a2a1a)); saddle.position.set(0, 1.6, 0.05); e.add(saddle);
      e.userData = { neck, legs, tail, saddle }; return e; };
    const horses = hcols.map(mkHorse);
    // ===== TRILHA DE NEVE QUEBRADA =====
    const trailM = new T.MeshLambertMaterial({ color: 0x8a8a6a, transparent: true, opacity: 0.85, depthWrite: false }); const trail = []; for (let i = 0; i < 60; i++) { const m = new T.Mesh(new T.CircleGeometry(1.3, 10), trailM); m.rotation.x = -Math.PI / 2; g.add(m); trail.push(m); }
    // ===== INTERIOR DO GER =====
    const IN = new T.Group(); IN.position.set(...STE_IN); g.add(IN);
    const rugT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#9a1e1e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffd21f'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28); x.strokeStyle = '#2a4a8a'; x.lineWidth = 6; x.strokeRect(34, 34, w - 68, h - 68); x.fillStyle = '#e07a1e'; for (let i = 0; i < 4; i++) { x.save(); x.translate(w / 2, h / 2); x.rotate(i * Math.PI / 2); x.fillRect(-10, 50, 20, 40); x.restore(); } });
    const fl = new T.Mesh(new T.CircleGeometry(5, 40), lam(0x8a6a4a)); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.01; IN.add(fl); const rug = new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshLambertMaterial({ map: rugT })); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.02; IN.add(rug);
    const iw = new T.Mesh(new T.CylinderGeometry(5, 5, 2.0, 48, 1, true), new T.MeshLambertMaterial({ color: 0xece4d2, side: T.BackSide })); iw.position.y = 1.0; IN.add(iw);
    for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; for (const s of [-1, 1]) { const st = new T.Mesh(new T.BoxGeometry(0.05, 2.3, 0.05), latM); st.position.set(Math.sin(a) * 4.93, 1.0, Math.cos(a) * 4.93); st.rotation.y = a; st.rotateZ(s * 0.6); IN.add(st); } }
    const ir = new T.Mesh(new T.ConeGeometry(5.02, 1.9, 48, 1, true), new T.MeshLambertMaterial({ color: 0xe8dcc4, side: T.BackSide })); ir.position.y = 2.0 + 0.95; IN.add(ir);
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; const p0 = new T.Vector3(Math.sin(a) * 4.9, 2.0, Math.cos(a) * 4.9), p1 = new T.Vector3(Math.sin(a) * 0.8, 3.65, Math.cos(a) * 0.8); const m = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, p0.distanceTo(p1), 5), latM); m.position.copy(p0).add(p1).multiplyScalar(0.5); m.lookAt(p1); m.rotateX(Math.PI / 2); IN.add(m); }
    const toono = new T.Mesh(new T.TorusGeometry(0.8, 0.09, 8, 28), latM); toono.rotation.x = Math.PI / 2; toono.position.y = 3.65; IN.add(toono);
    const skyHole = new T.Mesh(new T.CircleGeometry(0.78, 24), new T.MeshBasicMaterial({ color: 0x9ac8f0 })); skyHole.rotation.x = Math.PI / 2; skyHole.position.y = 3.72; IN.add(skyHole);
    for (const s of [-1, 1]) { const c = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 3.6, 8), lam(0xd8701e)); c.position.set(s * 0.45, 1.8, -0.6); IN.add(c); }
    const stove = new T.Group(); IN.add(stove); const sb = new T.Mesh(new T.BoxGeometry(0.8, 0.55, 0.6), lam(0x2a2a2c)); sb.position.y = 0.4; stove.add(sb); for (const [x, z] of [[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]]) { const l = new T.Mesh(new T.BoxGeometry(0.06, 0.15, 0.06), lam(0x2a2a2c)); l.position.set(x, 0.07, z); stove.add(l); }
    const sp = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 3.2, 10), lam(0x3a3a3c)); sp.position.set(0, 2.2, -0.15); stove.add(sp);
    const kettle = new T.Mesh(new T.CylinderGeometry(0.16, 0.2, 0.25, 12), lam(0xb8bcc0)); kettle.position.set(0.15, 0.8, 0.1); stove.add(kettle);
    const fireW = new T.Mesh(new T.PlaneGeometry(0.4, 0.22), new T.MeshBasicMaterial({ color: 0xffa030 })); fireW.position.set(0, 0.38, 0.305); stove.add(fireW);
    const fireL = new T.PointLight(0xff9a40, 0, 12, 1.2); fireL.position.set(0, 0.9, 0.6); IN.add(fireL);
    const lampL = new T.PointLight(0xffd89a, 0, 14, 1.2); lampL.position.set(-2.4, 2.4, -2.4); IN.add(lampL); const lampM = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), new T.MeshBasicMaterial({ color: 0xffe0a0 })); lampM.position.copy(lampL.position); IN.add(lampM);
    const bedM = lam(0xd8701e), blanketM = lam(0x2a5a9a);
    for (const s of [-1, 1]) { const bd = new T.Group(); bd.position.set(s * 3.5, 0, 0.1); bd.rotation.y = s * 0.0; IN.add(bd); const fr = new T.Mesh(new T.BoxGeometry(1.0, 0.45, 2.2), bedM); fr.position.y = 0.23; bd.add(fr); const bl = new T.Mesh(new T.BoxGeometry(0.95, 0.12, 2.1), s < 0 ? blanketM : lam(0x9a2a5a)); bl.position.y = 0.5; bd.add(bl); }
    const chest = new T.Mesh(new T.BoxGeometry(1.8, 0.8, 0.6), bedM); chest.position.set(0, 0.4, -4.25); IN.add(chest); const ch2 = new T.Mesh(new T.BoxGeometry(1.6, 0.04, 0.02), lam(0xffd21f)); ch2.position.set(0, 0.6, -3.94); IN.add(ch2);
    const idoor = new T.Mesh(new T.BoxGeometry(1.0, 1.7, 0.1), doorM); idoor.position.set(0, 0.85, 4.92); IN.add(idoor);
    const sunM = new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.85, depthWrite: false, blending: T.AdditiveBlending }); const sunSpot = new T.Mesh(new T.CircleGeometry(0.75, 24), sunM); IN.add(sunSpot);
    const beamM = new T.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.12, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }); const beam = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 1, 16, 1, true), beamM); IN.add(beam);
    const inHemi = new T.PointLight(0xfff0dd, 0, 12, 1); inHemi.position.set(0, 3.2, 0); IN.add(inHemi);
    // ===== NEVE CAINDO / ESTRELAS / NUVENS =====
    const NFL = 3000; const flp = new Float32Array(NFL * 3); const fls = []; for (let i = 0; i < NFL; i++) fls.push([R() * 120 - 60, R() * 36, R() * 120 - 60, R()]);
    const flg = new T.BufferGeometry(); flg.setAttribute('position', new T.BufferAttribute(flp, 3)); const flakes = new T.Points(flg, new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9 })); flakes.frustumCulled = false; g.add(flakes);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const clouds = []; for (let i = 0; i < 30; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 140 + R() * 240; s.position.set(Math.cos(a) * r, 80 + R() * 50, Math.sin(a) * r); const k = 60 + R() * 60; s.scale.set(k * 1.8, k * 0.5, 1); g.add(s); clouds.push(s); }
    const cG = new T.Color(0x8ab04e), cDry = new T.Color(0xb8a060), cGreen = new T.Color(0x5aa03a), cSnow = new T.Color(0xf4f7fb), cIce = new T.Color(0xcfe2f4), cCamp = new T.Color(0x9a8a5a);
    g.userData.horses = horses;

    return { bg: 0xcfe2f4, fog: [0xd8e4ee, 160, 600], hemi: [0xf4f8ff, 0x7a7a5a, 1.0], sun: [0xfff2dd, 1.1, [70, 80, 60]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', gy = tod === 'gray';
        const top = st ? 0x8a929c : ni ? 0x040818 : du ? 0x2a2a6a : da ? 0x5a6aa8 : gy ? 0x8a96a6 : 0x2a6ad8, hor = st ? 0xc8d0d8 : ni ? 0x101a38 : du ? 0xff9a5a : da ? 0xffc8a0 : gy ? 0xc0c8d0 : 0xd8e8f8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0xc8d0d8, 6, 70] : ni ? [0x101a38, 60, 500] : du ? [0xe8a07a, 140, 650] : da ? [0xf0c0a0, 140, 650] : gy ? [0xc0c8d0, 60, 380] : [0xd8e4ee, 160, 600];
        this.hemi = st ? [0xdfe6ee, 0x8a8a90, 0.95] : ni ? [0x5a70b8, 0x101828, 0.45] : du ? [0xffc8a0, 0x4a3a50, 0.9] : da ? [0xffd8b8, 0x5a4a60, 0.95] : gy ? [0xe0e6ee, 0x6a6a6a, 0.95] : [0xf4f8ff, 0x7a7a5a, 1.0];
        this.sun = st ? [0xe0e8f0, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 20]] : du ? [0xff9a50, 0.9, [-90, 16, 20]] : da ? [0xffb880, 0.85, [90, 14, 30]] : gy ? [0xe8eef4, 0.35, [20, 60, 30]] : [0xfff2dd, 1.1, [70, 80, 60]];
        const sn = p.snow || 0, cr = p.crust || 0, bare = p.bare || 0, dry = p.dry || 0, gr = p.green || 0;
        const key = [sn, cr, bare, dry, gr].map(v => v.toFixed(2)).join('|');
        if (ground.userData.key !== key) { ground.userData.key = key; const ca = TG.attributes.color;
          for (let i = 0; i < nz.length; i++) { const x = tp.getX(i), z = tp.getZ(i); let c = cG.clone().lerp(cDry, dry).lerp(cGreen, gr * 0.8).multiplyScalar(0.86 + nz[i] * 0.26); if (Math.hypot(x, z) < 20) c.lerp(cCamp, 0.35);
            let s = sn * (0.82 + 0.18 * nz[i]); s *= 1 - bare * ridgeK[i] * clamp(0.55 + nz[i] * 1.2); const snowC = cSnow.clone().lerp(cIce, cr * 0.7).multiplyScalar(0.94 + nz[i] * 0.08); c.lerp(snowC, clamp(s)); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; groundM.shininess = 4 + cr * 90; groundM.specular.setRGB(cr * 0.55, cr * 0.6, cr * 0.7);
          tuftM.color.copy(new T.Color(0x7aa046).lerp(new T.Color(0xa89a5a), dry).lerp(new T.Color(0x4a9a30), gr));
          tufts.forEach(([x, z, s], i) => { const rk = sm((-z - 55) / 15); const vis = 1 - sn * (1 - bare * rk); const sc = s * Math.max(0.02, vis); dm.position.set(x, H(x, z), z); dm.scale.set(s, sc, s); dm.rotation.set(0, i, 0); dm.updateMatrix(); tuftI.setMatrixAt(i, dm.matrix); }); tuftI.instanceMatrix.needsUpdate = true; }
        // gers
        const ng = p.gers ?? 5; gers.forEach((h, i) => { h.visible = i < ng; }); more.forEach(h => h.visible = !!p.more);
        const bk = p.build; bger.visible = bk !== undefined; if (bk !== undefined) { const U = bger.userData; U.lat.visible = bk > 0.02; U.lat.scale.y = clamp(bk / 0.35); U.poles.visible = bk > 0.35; U.poles.scale.setScalar(Math.max(0.01, clamp((bk - 0.35) / 0.35))); U.parts.forEach(m => m.visible = bk > 0.72); const k = clamp((bk - 0.72) / 0.28); U.parts[0].scale.y = Math.max(0.01, k); U.parts[0].position.y = 0.9 * k; U.parts[1].visible = bk > 0.85; }
        const smo = p.smoke ?? (ni || st || sn > 0.3 ? 1 : 0); [...gers, ...more, bger].forEach((h, gi) => h.userData.smk.forEach((s, i) => { const u = ((t * 0.25 + i / 6 + gi * 0.13) % 1); s.visible = smo > 0 && h.visible && !(h === bger && (bk ?? 0) < 1); s.position.set(0.35 + u * (1.5 + (p.wind || 0) * 5), 3.8 + u * 3.2, -0.2 + u * 0.3); s.scale.setScalar(0.5 + u * 1.6); s.material.opacity = 0.45 * (1 - u) * smo; s.material.color.set(ni ? 0x6a6a7a : 0xd8d8d8); }));
        corral.visible = p.corral ?? true; const nh = p.hay ?? 3; hays.forEach((h, i) => h.visible = i < nh);
        // manada
        const HD = p.herd; const n = HD ? Math.round((HD.n ?? 1) * NH) : 0; bodyI.count = n; headI.count = n; legI.count = n * 2;
        if (HD && n > 0) { const r0 = HD.r ?? 7, ry0 = HD.ry ?? 0, wk = !!HD.walk, eat = HD.eat || 0, down = HD.down || 0, scr = HD.scrape || 0; const cr0 = Math.cos(ry0), sr0 = Math.sin(ry0);
          for (let i = 0; i < n; i++) { const [ux, uz, rr, , ph] = hb[i]; const lx = ux * r0, lz = uz * r0 * 1.3; const x = HD.x + lx * cr0 + lz * sr0, z = HD.z - lx * sr0 + lz * cr0; const y = H(x, z);
            const ry = ry0 + (wk ? (ph - 0.5) * 0.5 : ph * 6.28); const lying = rr < down; const bob = wk && !lying ? Math.abs(Math.sin(t * 7 + i)) * 0.06 : 0;
            const sc = 0.8 + ph * 0.35; const cy = Math.cos(ry), sy = Math.sin(ry);
            dm.rotation.set(0, ry, lying ? 1.35 : 0); dm.scale.setScalar(sc); dm.position.set(x, y + (lying ? 0.3 : 0.62) * sc + bob, z); dm.updateMatrix(); bodyI.setMatrixAt(i, dm.matrix);
            const hdn = lying ? 0.2 : Math.max(eat * (0.6 + 0.4 * Math.sin(t * 1.3 + i)), scr); const hy = lying ? 0.32 : 0.86 - hdn * 0.5 + (scr ? Math.sin(t * 9 + i) * 0.05 : 0);
            dm.rotation.set(hdn * 0.9, ry, 0); dm.position.set(x + sy * 0.55 * sc, y + hy * sc, z + cy * 0.55 * sc); dm.updateMatrix(); headI.setMatrixAt(i, dm.matrix);
            for (let k = 0; k < 2; k++) { const off = k ? -0.32 : 0.32; const sw = wk && !lying ? Math.sin(t * 7 + i + k * Math.PI) * 0.4 : 0; dm.rotation.set(lying ? 1.4 : sw, ry, 0); dm.scale.set(sc, lying ? 0.01 : sc, sc); dm.position.set(x + sy * off * sc, y + 0.42 * sc, z + cy * off * sc); dm.updateMatrix(); legI.setMatrixAt(i * 2 + k, dm.matrix); } }
          [bodyI, headI, legI].forEach(m => m.instanceMatrix.needsUpdate = true); }
        // cavalos
        const Hs = p.horses || []; horses.forEach((e, i) => { const q = Hs[i]; e.visible = !!q; if (!q) return; const [x, z, ry, walk, dig] = q; e.position.set(x, H(x, z), z); e.rotation.y = ry || 0; const U = e.userData; const w = walk ? Math.sin(t * 6 + i) : 0;
          U.legs.forEach((lg, k) => lg.rotation.x = w * 0.45 * (k === 0 || k === 3 ? 1 : -1)); if (dig) U.legs[i % 2].rotation.x = -0.6 + 0.6 * Math.sin(t * 8 + i);
          U.neck.rotation.x = dig ? 0.9 + 0.1 * Math.sin(t * 4 + i) : (walk ? 0.05 * w : 0.08 * Math.sin(t * 0.7 + i)); U.tail.rotation.z = Math.sin(t * 1.7 + i) * 0.2; U.saddle.visible = q[5] !== false; });
        // trilha
        const dp = p.digPath || [], dk = p.dig || 0; trail.forEach((m, i) => { const N = dp.length; m.visible = false; if (N < 2 || dk <= 0) return; const u = i / (trail.length - 1); if (u > dk) return; const f = u * (N - 1), a = Math.floor(f), b = Math.min(N - 1, a + 1), w = f - a; const x = lerp(dp[a][0], dp[b][0], w), z = lerp(dp[a][1], dp[b][1], w); m.visible = true; m.position.set(x, H(x, z) + 0.06, z); });
        // interior
        const fi = p.fire ?? 1; fireW.visible = fi > 0; fireW.material.color.setRGB(1, 0.55 + 0.15 * Math.sin(t * 13), 0.2); fireL.intensity = fi * (3.2 + 0.6 * Math.sin(t * 11)); lampL.intensity = (p.lamp || 0) * 3; lampM.visible = (p.lamp || 0) > 0;
        inHemi.intensity = ni || st ? 0.6 : 2.2; skyHole.material.color.set(ni ? 0x0a1028 : st ? 0x9aa4b0 : 0x9ac8f0);
        const sc = p.sunclock; sunSpot.visible = beam.visible = sc !== undefined && !ni && !st; if (sc !== undefined) { const a = lerp(-1.1, 1.1, sc); const wx = -Math.sin(a) * 4.85, wz = -Math.cos(a) * 4.85 * 0.0 - 0.0; // parede oposta ao sol
          const px = Math.sin(lerp(-1.4, 1.4, sc)) * 4.6, pz = -Math.cos(lerp(-1.4, 1.4, sc)) * 4.6 * 0.6 - 1.5; sunSpot.position.set(px, 0.03, pz); sunSpot.rotation.set(-Math.PI / 2, 0, 0); sunSpot.scale.set(1.2, 1.6, 1);
          const top = new T.Vector3(0, 3.7, 0), bot = new T.Vector3(px, 0.03, pz); beam.position.copy(top).add(bot).multiplyScalar(0.5); beam.scale.set(1, top.distanceTo(bot), 1); beam.lookAt(bot); beam.rotateX(Math.PI / 2); }
        // neve caindo / estrelas / nuvens
        const wind = p.wind || 0; const sf = st ? Math.max(p.snowfall ?? 1, 0) : (p.snowfall || 0); flakes.visible = sf > 0.01; flakes.material.opacity = 0.9 * Math.min(1, sf * 1.3);
        if (sf > 0.01) { const [cx, cz] = p.snowAt || [0, -10]; for (let i = 0; i < NFL; i++) { const s = fls[i]; const y = ((s[1] - t * (3 + wind * 3) - s[3] * 20) % 36 + 36) % 36; const xx = ((s[0] + t * wind * 22 + s[3] * 9) % 120 + 180) % 120 - 60; flp[i * 3] = cx + xx; flp[i * 3 + 1] = H(cx + xx, cz + s[2]) + y; flp[i * 3 + 2] = cz + s[2]; } flg.attributes.position.needsUpdate = true; }
        stars.visible = (ni && !st) || !!p.stars; clouds.forEach((c, i) => { c.visible = !ni; c.material.color.set(st || gy ? 0x9aa2ac : du ? 0xffb08a : 0xffffff); c.material.opacity = st || gy ? 0.95 : (i % 3 === 0 ? 0.75 : 0); });
      } };
  });
}
