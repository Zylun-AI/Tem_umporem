// Cenário "savanna": vila numa savana no leste da África (longo "na savana africana").
//  - CHÃO quase plano (y≈0) com morrinhos longe; use g.userData.H(x,z). Kilimanjaro (cone nevado) bem longe em −z.
//  - VILA: praça livre na origem (x −7..7, z −5..9); BAOBÁ gigante em (0,0,−10) (tronco r≈1,9, copa ~9 m).
//    Cabanas redondas (parede de barro + teto de palha) em SAV_HUTS (raio 2,1; porta virada pro centro). Fogueira em (0,0,2) {fire}.
//    Cupinzeiro alto em (−8,0,11). p.chim = "chaminés de vento" de barro ao lado das cabanas.
//  - BOMA (p.boma): cerca de galhos de espinho, círculo de raio 22 em volta de (0,−4), entrada aberta em +z (|x|<4).
//  - ROÇA de sorgo x 25..39, z −14..6 (fora da boma). p.plant 0..1 cresce, p.dead 0..1 seca/marrom.
//  - RIO: leito em z=−45 (largura ~12, fundo y≈−1,2), corre ao longo de x. p.river 0..1 nível da água (0 = só areia rachada).
//    Buraco dos elefantes em DIG=(4,−45): p.dig 0..1 (buraco + água brotando). Cacimbas da vila em SAV_CAC: p.holes 0..3.
//  - ELEFANTES: p.ele = {x, z, ry, walk, dig 0..1, drink 0..1, n} manada (matriarca na posição; outras atrás em −z local; filhote ao lado).
//    Frente do elefante: ry=0 olha +z. A matriarca tem ~3,2 m de altura.
//  - GIRAFAS: p.gir = [[x,z,ry], ...] (≈5 m de altura). GNUS: p.gnus 0..1 manada ao longe (x 40..170, z −10..130), andando em +x.
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm', p.rain 0..1, p.dry 0..1 (capim marrom, terra rachada), p.green 0..1 (depois da chuva),
//    p.eyes (olhos de leão brilhando fora da boma, à noite), p.leaves 0..1 (folhas do baobá; padrão 1−dry), p.more (mais cabanas, anos depois), p.stars.
// Câmera: fique fora das cabanas (>2,6 m do centro), do tronco do baobá (>3 m) e dos elefantes (>4 m).
export const SAV_HUTS = [[-12, -2], [-11, -12], [-5, -18], [6, -18], [11, -12], [12, -2], [-12.5, 7.5], [12.5, 7.5]];
export const SAV_MORE = [[-19, -6], [19, -6], [-17, -16], [17, -16], [0, -22]];
export const SAV_CAC = [[-6, -45.5], [-13, -44.5], [-20, -45.5]];
export const SAV_DIG = [4, -45];
export function savannaEnvs(U) {
  const { THREE, B, Cy, Sp, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const RZ = -45, RW = 6;
  const H = (x, z) => {
    let h = (Math.sin(x * 0.021) * Math.cos(z * 0.017) + Math.sin(x * 0.009 + z * 0.012)) * 1.4;
    const d = Math.hypot(x, z + 4); h *= clamp((d - 30) / 60);                       // vila plana
    const r = Math.abs(z - RZ); if (r < RW + 3) { const k = clamp((RW + 3 - r) / 3); h = lerp(h, -1.2, k * k * (3 - 2 * k)); }
    const far = Math.hypot(x, z) - 230; if (far > 0) h += far * far * 0.00032;
    return h;
  };
  mkEnv('savanna', (g) => {
    const R = rng(1313); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(800, 800, 220, 220); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const kind = []; const noise = [];
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, H(x, z)); const r = Math.abs(z - RZ); kind.push(r < RW ? 2 : (Math.hypot(x, z + 4) < 9 ? 1 : 0)); noise.push((Math.sin(x * 0.8) * Math.cos(z * 0.7) + Math.sin(x * 0.27 - z * 0.33) + 2) * 0.25); }
    TG.computeVertexNormals(); const ground = new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })); g.add(ground);
    const crackT = cvs(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const Rc = rng(5); x.strokeStyle = 'rgba(70,45,20,.85)'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { let px = Rc() * w, py = Rc() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (Rc() - 0.5) * 70; py += (Rc() - 0.5) * 70; x.lineTo(px, py); } x.stroke(); } });
    crackT.wrapS = crackT.wrapT = T.RepeatWrapping; crackT.repeat.set(40, 2);
    const crack = new T.Mesh(new T.PlaneGeometry(400, RW * 2 - 1), new T.MeshBasicMaterial({ map: crackT, transparent: true, depthWrite: false })); crack.rotation.x = -Math.PI / 2; crack.position.set(0, -1.13, RZ); g.add(crack);
    const waterM = new T.MeshPhongMaterial({ color: 0x4a7a9a, emissive: 0x0a1a24, specular: 0x99aabb, shininess: 50, transparent: true, opacity: 0.92 });
    const water = new T.Mesh(new T.PlaneGeometry(400, RW * 2 + 4), waterM); water.rotation.x = -Math.PI / 2; water.position.set(0, -1, RZ); g.add(water);
    // ===== CAPIM (tufos) =====
    const tufts = []; for (let i = 0; i < 2600; i++) { const a = R() * Math.PI * 2, r = 8 + Math.pow(R(), 0.7) * 150; const x = Math.cos(a) * r, z = Math.sin(a) * r - 4; if (Math.abs(z - RZ) < RW + 1) continue; if (Math.hypot(x, z + 4) < 24 && !(Math.abs(x) < 3 && z > 18)) continue; if (x > 23 && x < 41 && z > -16 && z < 8) continue; tufts.push([x, z, 0.5 + R() * 0.8]); }
    const tuftG = new T.ConeGeometry(0.35, 1, 5); tuftG.translate(0, 0.5, 0); const tuftM = new T.MeshLambertMaterial({ color: 0xc9a64a });
    const tuftI = new T.InstancedMesh(tuftG, tuftM, tufts.length); const dm = new T.Object3D(); tufts.forEach(([x, z, s], i) => { dm.position.set(x, H(x, z), z); dm.scale.set(s, s * (0.8 + (i % 5) * 0.12), s); dm.rotation.set(0, i, 0); dm.updateMatrix(); tuftI.setMatrixAt(i, dm.matrix); }); g.add(tuftI);
    // ===== ACÁCIAS (copa achatada) =====
    const acaM = lam(0x6a8a3a), acaT = lam(0x4a3426); const acas = [];
    const acacia = (x, z, s) => { const a = new T.Group(); a.position.set(x, H(x, z), z); g.add(a); const tr = new T.Mesh(new T.CylinderGeometry(0.18 * s, 0.3 * s, 4 * s, 7), acaT); tr.position.y = 2 * s; tr.rotation.z = 0.12; a.add(tr);
      for (const [dx, dz] of [[-1, 0.4], [1.1, -0.3], [0, -1]]) { const b = new T.Mesh(new T.CylinderGeometry(0.08 * s, 0.12 * s, 2 * s, 5), acaT); b.position.set(dx * 0.8 * s, 3.9 * s, dz * 0.8 * s); b.rotation.set(dz * 0.7, 0, -dx * 0.7); a.add(b); }
      const cr = new T.Mesh(new T.SphereGeometry(3 * s, 12, 6), acaM); cr.scale.set(1, 0.22, 0.9); cr.position.y = 4.9 * s; a.add(cr); acas.push(cr); return a; };
    for (let i = 0; i < 60; i++) { const a = R() * Math.PI * 2, r = 30 + R() * 160; const x = Math.cos(a) * r, z = Math.sin(a) * r - 4; if (Math.abs(z - RZ) < RW + 4) continue; if (x > 20 && x < 44 && z > -18 && z < 10) continue; acacia(x, z, 0.8 + R() * 0.6); }
    acacia(16, -38, 1.1); acacia(-30, -36, 1.2); acacia(-26, 22, 1.0);
    // ===== KILIMANJARO =====
    const kil = new T.Mesh(new T.ConeGeometry(160, 95, 28, 1, true), lam(0x6a6a7a)); kil.position.set(-120, 30, -470); g.add(kil); const kc = new T.Mesh(new T.ConeGeometry(52, 30, 28, 1, true), lam(0xf4f6fa)); kc.position.set(-120, 63, -470); g.add(kc);
    // ===== BAOBÁ =====
    const bao = new T.Group(); bao.position.set(0, 0, -10); g.add(bao); const barkM = lam(0x9a8476);
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new T.Vector2(1.9 - 0.5 * Math.sin(u * Math.PI * 0.9) + (u < 0.1 ? 0.3 * (0.1 - u) * 10 : 0) - u * 0.4, u * 7)); }
    const trunk = new T.Mesh(new T.LatheGeometry(pts, 18), barkM); bao.add(trunk);
    const leaves = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const br = new T.Mesh(new T.CylinderGeometry(0.18, 0.4, 3.4, 7), barkM); br.position.set(Math.cos(a) * 1.3, 8.0, Math.sin(a) * 1.3); br.rotation.set(Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8); bao.add(br);
      for (let k = 0; k < 2; k++) { const l = new T.Mesh(new T.SphereGeometry(1.3, 8, 6), lam(0x5a8a3a)); l.position.set(Math.cos(a) * (2.7 + k * 0.6), 9.2 + k * 0.3, Math.sin(a) * (2.7 + k * 0.6)); l.scale.y = 0.5; bao.add(l); leaves.push(l); } }
    const fruits = []; for (let i = 0; i < 8; i++) { const a = i * 0.8; const f = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), lam(0x8a7a5a)); f.scale.y = 1.7; f.position.set(Math.cos(a) * 2.2, 8.2, Math.sin(a) * 2.2); bao.add(f); fruits.push(f); }
    // ===== CABANAS =====
    const mudM = lam(0xa86a3a), thM = lam(0xc9a55a), doorM = lam(0x2a1a10);
    const mkHut = (x, z) => { const h = new T.Group(); h.position.set(x, 0, z); h.rotation.y = Math.atan2(-x, -z); g.add(h);
      const w = new T.Mesh(new T.CylinderGeometry(2.1, 2.1, 2.1, 18), mudM); w.position.y = 1.05; h.add(w); const rf = new T.Mesh(new T.ConeGeometry(2.8, 2.3, 18), thM); rf.position.y = 3.2; h.add(rf);
      const d = new T.Mesh(new T.BoxGeometry(0.9, 1.6, 0.1), doorM); d.position.set(0, 0.8, 2.08); h.add(d);
      const ch = new T.Mesh(new T.CylinderGeometry(0.25, 0.55, 4.6, 8), lam(0x8a5a32)); ch.position.set(-1.9, 2.3, -1.4); h.add(ch); h.userData.ch = ch; return h; };
    const huts = SAV_HUTS.map(([x, z]) => mkHut(x, z)); const more = SAV_MORE.map(([x, z]) => mkHut(x, z));
    // cupinzeiro
    const term = new T.Group(); term.position.set(-8, 0, 11); g.add(term); const tm = new T.Mesh(new T.ConeGeometry(1.3, 5.2, 9), lam(0xb0703a)); tm.position.y = 2.6; term.add(tm); for (const [dx, hh] of [[0.9, 3], [-0.8, 2.2], [0.2, 3.6]]) { const s = new T.Mesh(new T.ConeGeometry(0.45, hh, 7), lam(0xa8663a)); s.position.set(dx, hh / 2, 0.5); term.add(s); }
    // fogueira
    const fire = new T.Group(); fire.position.set(0, 0, 2); g.add(fire); for (let i = 0; i < 5; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.1, 6), lam(0x4a2a18)); l.rotation.set(Math.PI / 2, i * 1.25, 0.35); l.position.y = 0.12; fire.add(l); }
    const flame = new T.Mesh(new T.ConeGeometry(0.4, 1.1, 8), new T.MeshBasicMaterial({ color: 0xffa030 })); flame.position.y = 0.6; fire.add(flame); const fl2 = new T.Mesh(new T.ConeGeometry(0.22, 0.7, 8), new T.MeshBasicMaterial({ color: 0xfff0a0 })); fl2.position.y = 0.45; fire.add(fl2);
    const fLight = new T.PointLight(0xff9a40, 0, 30, 1.4); fLight.position.y = 1.5; fire.add(fLight);
    // ===== BOMA =====
    const boma = new T.Group(); g.add(boma); const thornM = lam(0x6a5a46);
    const twigG = new T.CylinderGeometry(0.025, 0.05, 1.7, 4); twigG.translate(0, 0.85, 0); const NT = 150 * 7; const twigI = new T.InstancedMesh(twigG, thornM, NT); let ti = 0;
    for (let i = 0; i < 150; i++) { const a = i / 150 * Math.PI * 2; const x = Math.sin(a) * 22, z = -4 + Math.cos(a) * 22; if (z > 10 && Math.abs(x) < 4) continue; const b = new T.Mesh(new T.DodecahedronGeometry(0.55, 0), thornM); b.position.set(x, 0.35, z); b.scale.set(1.3, 0.7, 0.8); b.rotation.set(i, i * 2, 0); boma.add(b);
      for (let k = 0; k < 7; k++) { dm.position.set(x + (R() - 0.5) * 0.8, 0.1, z + (R() - 0.5) * 0.8); dm.rotation.set((R() - 0.5) * 1.6, R() * 6, (R() - 0.5) * 1.6); dm.scale.setScalar(0.7 + R() * 0.6); dm.updateMatrix(); twigI.setMatrixAt(ti++, dm.matrix); } }
    twigI.count = ti; boma.add(twigI);
    // ===== ROÇA DE SORGO =====
    const NSO = 420; const soG = new T.CylinderGeometry(0.03, 0.04, 2.0, 4); soG.translate(0, 1, 0); const soM = lam(0x7aa040); const soI = new T.InstancedMesh(soG, soM, NSO);
    const heG = new T.SphereGeometry(0.08, 6, 5); heG.scale(1, 2.2, 1); const heM = lam(0x9a4a2a); const heI = new T.InstancedMesh(heG, heM, NSO); const soP = [];
    for (let i = 0; i < NSO; i++) { const row = i % 14, k = Math.floor(i / 14); soP.push([25 + row * 1.0 + (k % 2) * 0.3, -14 + k * 0.68, R()]); } g.add(soI); g.add(heI);
    const fieldDirt = new T.Mesh(new T.PlaneGeometry(15, 21), lam(0x8a5a32)); fieldDirt.rotation.x = -Math.PI / 2; fieldDirt.position.set(32, 0.02, -4); g.add(fieldDirt);
    // ===== BURACOS (elefante + cacimbas) =====
    const holeM = lam(0x6a4a2a); const holeW = new T.MeshPhongMaterial({ color: 0x7a8a7a, emissive: 0x1a2a2a, shininess: 80 });
    const mkHole = ([x, z], r) => { const h = new T.Group(); h.position.set(x, -1.12, z); g.add(h); const d = new T.Mesh(new T.CircleGeometry(r, 18), holeM); d.rotation.x = -Math.PI / 2; h.add(d);
      const rim = new T.Mesh(new T.TorusGeometry(r, 0.25, 6, 18), lam(0xc8a874)); rim.rotation.x = -Math.PI / 2; rim.scale.z = 0.5; h.add(rim);
      const w = new T.Mesh(new T.CircleGeometry(r * 0.8, 18), holeW); w.rotation.x = -Math.PI / 2; w.position.y = 0.03; h.add(w); h.userData.w = w; return h; };
    const digH = mkHole(SAV_DIG, 1.4); const cacs = SAV_CAC.map(p => mkHole(p, 0.9));
    // ===== ELEFANTES =====
    const eleM = lam(0x8a8580), eleD = lam(0x6a6560), tuskM = lam(0xf2ead8);
    const mkEle = (s) => { const e = new T.Group(); g.add(e); const b = new T.Group(); b.scale.setScalar(s); e.add(b);
      const body = new T.Mesh(new T.SphereGeometry(1, 16, 12), eleM); body.scale.set(1.25, 1.1, 1.75); body.position.y = 2.25; b.add(body);
      const head = new T.Group(); head.position.set(0, 2.7, 1.75); b.add(head); const hm = new T.Mesh(new T.SphereGeometry(0.8, 14, 10), eleM); hm.scale.set(0.95, 1.05, 0.9); head.add(hm);
      for (const sx of [-1, 1]) { const ear = new T.Mesh(new T.CircleGeometry(0.95, 14), new T.MeshLambertMaterial({ color: 0x7a7570, side: T.DoubleSide })); ear.scale.set(0.8, 1.05, 1); ear.position.set(sx * 0.75, 0.05, -0.15); ear.rotation.y = sx * 1.25; head.add(ear); head.userData['ear' + sx] = ear;
        const tk = new T.Mesh(new T.ConeGeometry(0.08, 0.8, 6), tuskM); tk.position.set(sx * 0.32, -0.55, 0.55); tk.rotation.x = 2.0; head.add(tk); }
      for (const sx of [-1, 1]) { const eye = new T.Mesh(new T.SphereGeometry(0.07, 6, 5), lam(0x111111)); eye.position.set(sx * 0.48, 0.2, 0.55); head.add(eye); }
      const trunk = []; let par = head; for (let i = 0; i < 6; i++) { const sg = new T.Group(); sg.position.set(0, i === 0 ? -0.15 : -0.36, i === 0 ? 0.7 : 0); par.add(sg); const m = new T.Mesh(new T.CylinderGeometry(0.17 - i * 0.017, 0.2 - i * 0.017, 0.4, 8), eleM); m.position.y = -0.18; sg.add(m); trunk.push(sg); par = sg; }
      const legs = []; for (const [lx, lz] of [[-0.6, 1.0], [0.6, 1.0], [-0.6, -1.0], [0.6, -1.0]]) { const lg = new T.Group(); lg.position.set(lx, 2.0, lz); b.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.36, 0.33, 2.0, 10), eleD); m.position.y = -1.0; lg.add(m); legs.push(lg); }
      const tail = new T.Mesh(new T.CylinderGeometry(0.03, 0.05, 1.0, 5), eleD); tail.position.set(0, 2.2, -1.85); tail.rotation.x = 0.35; b.add(tail);
      e.userData = { b, head, trunk, legs }; return e; };
    const ELE_OFF = [[0, 0, 1], [-3.4, -4.2, 0.92], [3.0, -5.0, 0.95], [-0.8, -8.8, 0.9], [2.4, -11.4, 0.85], [1.9, 0.6, 0.48]];
    const eles = ELE_OFF.map(([, , s]) => mkEle(s));
    const poseEle = (e, t, walk, dig, drink, ph) => { const U = e.userData; const w = walk ? Math.sin(t * 3.2 + ph) : 0;
      U.legs.forEach((lg, i) => { lg.rotation.x = w * 0.35 * (i === 0 || i === 3 ? 1 : -1); });
      U.legs[0].rotation.x += dig * (0.45 + 0.35 * Math.sin(t * 7));                            // pata da frente cavando
      U.b.position.y = walk ? Math.abs(w) * 0.05 : 0; U.head.rotation.x = 0.2 * dig + 0.25 * drink + (walk ? 0.03 * w : 0.04 * Math.sin(t * 0.8 + ph));
      const ear = 1.25 + 0.15 * Math.sin(t * 1.6 + ph); U.head.userData['ear-1'].rotation.y = -ear; U.head.userData['ear1'].rotation.y = ear;
      U.trunk.forEach((sg, i) => { const base = 0.12 + 0.05 * Math.sin(t * 1.3 + ph + i * 0.6); sg.rotation.x = drink > 0 ? lerp(base, i < 3 ? 0.18 : -0.05, drink) + (drink > 0.5 && i > 3 ? 0.4 * Math.sin(t * 2) * (i - 3) * 0.3 : 0) : base + dig * (i === 5 ? 0.3 * Math.sin(t * 5) : 0.06); }); };
    // ===== GIRAFAS =====
    const girT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#e8b85a'; x.fillRect(0, 0, w, h); const Rg = rng(3); x.fillStyle = '#8a4a1a'; for (let i = 0; i < 26; i++) { x.beginPath(); const cx = Rg() * w, cy = Rg() * h; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const r = 8 + Rg() * 6; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.fill(); } });
    const girM = new T.MeshLambertMaterial({ map: girT });
    const mkGir = () => { const gg = new T.Group(); g.add(gg); const body = new T.Mesh(new T.SphereGeometry(0.75, 12, 8), girM); body.scale.set(0.75, 0.75, 1.45); body.position.y = 2.6; gg.add(body);
      const legs = []; for (const [lx, lz] of [[-0.3, 0.75], [0.3, 0.75], [-0.3, -0.75], [0.3, -0.75]]) { const lg = new T.Group(); lg.position.set(lx, 2.4, lz); gg.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.08, 0.07, 2.4, 6), girM); m.position.y = -1.2; lg.add(m); legs.push(lg); }
      const neck = new T.Group(); neck.position.set(0, 2.9, 0.9); neck.rotation.x = 0.45; gg.add(neck); const nm = new T.Mesh(new T.CylinderGeometry(0.15, 0.3, 2.2, 8), girM); nm.position.y = 1.1; neck.add(nm);
      const hd = new T.Mesh(new T.BoxGeometry(0.3, 0.3, 0.7), girM); hd.position.set(0, 2.3, 0.15); neck.add(hd); for (const sx of [-0.1, 0.1]) { const o = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.3, 5), lam(0x5a3a1a)); o.position.set(sx, 2.55, -0.05); neck.add(o); }
      gg.userData = { legs, neck }; return gg; };
    const girs = [mkGir(), mkGir()];
    // ===== GNUS (manada ao longe) =====
    const NG = 600; const gnB = new T.InstancedMesh(new T.BoxGeometry(0.6, 0.7, 1.6), lam(0x5a524a), NG); const gnH = new T.InstancedMesh(new T.BoxGeometry(0.3, 0.6, 0.35), lam(0x2a2624), NG); const gnL = new T.InstancedMesh(new T.BoxGeometry(0.3, 0.9, 0.14), lam(0x2a2624), NG); const gnL2 = new T.InstancedMesh(new T.BoxGeometry(0.3, 0.9, 0.14), lam(0x2a2624), NG);
    const gnP = []; for (let i = 0; i < NG; i++) gnP.push([40 + R() * 140, -10 + R() * 140, R()]); g.add(gnB); g.add(gnH); g.add(gnL); g.add(gnL2); [gnB, gnH, gnL, gnL2].forEach(m => m.frustumCulled = false);
    // ===== OLHOS DE LEÃO =====
    const eyes = new T.Group(); g.add(eyes); for (let i = 0; i < 7; i++) { const a = -1.0 + i * 0.32; for (const s of [-0.13, 0.13]) { const e = new T.Mesh(new T.SphereGeometry(0.06, 6, 5), new T.MeshBasicMaterial({ color: 0xffe066 })); const r = 25 + (i % 3) * 1.5; e.position.set(Math.sin(a) * r + s * Math.cos(a), 0.85 + (i % 2) * 0.1, -4 + Math.cos(a) * r - s * Math.sin(a)); eyes.add(e); } }
    // ===== NUVENS / CHUVA / ESTRELAS =====
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const clouds = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 260; sp.position.set(Math.cos(a) * r, 70 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1200 * 3); for (let i = 0; i < 1200; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cGr = new T.Color(0xc9a64a), cDry = new T.Color(0xa8865a), cGreen = new T.Color(0x6a9a3a), cSand = new T.Color(0xd8c08a), cPlaza = new T.Color(0xb88a5a);
    g.userData.huts = huts; g.userData.eles = eles;

    return { bg: 0xe8d8b0, fog: [0xdcd4bc, 140, 520], hemi: [0xfff4e0, 0x8a6a3a, 1.05], sun: [0xfff0d0, 1.1, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const top = st ? 0x3a4048 : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : 0x3a7ad0, hor = st ? 0x6a6a70 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : 0xf0e0b8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x6a6a70, 40, 260] : ni ? [0x141a3a, 80, 600] : du ? [0xe8905a, 120, 650] : da ? [0xf0b080, 110, 650] : [0xdcd4bc, 140, 520];
        this.hemi = st ? [0xb8c0c8, 0x3a3428, 0.75] : ni ? [0x6a80c8, 0x101828, 0.45] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xfff4e0, 0x8a6a3a, 1.05];
        this.sun = st ? [0xc8d0d8, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xff9a50, 0.95, [-90, 18, -40]] : da ? [0xffb070, 0.85, [90, 15, -40]] : [0xfff0d0, 1.1, [60, 80, 30]];
        const dry = p.dry || 0, gr = p.green || 0;
        const key = dry.toFixed(2) + '|' + gr.toFixed(2); if (ground.userData.key !== key) { ground.userData.key = key; const ca = TG.attributes.color;
          for (let i = 0; i < kind.length; i++) { let c; if (kind[i] === 2) c = cSand.clone().lerp(new T.Color(0xb89a6a), dry * 0.4); else if (kind[i] === 1) c = cPlaza.clone(); else c = cGr.clone().lerp(cDry, dry).lerp(cGreen, gr * 0.85).multiplyScalar(0.88 + noise[i] * 0.24); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; tuftM.color.copy(cGr.clone().lerp(new T.Color(0x9a7a4a), dry).lerp(new T.Color(0x5a9a30), gr)); acas.forEach(m => m.material.color.copy(new T.Color(0x6a8a3a).lerp(new T.Color(0x8a7a4a), dry * 0.7).lerp(new T.Color(0x4a9a30), gr))); }
        const riv = p.river || 0; water.visible = riv > 0.01; water.position.y = lerp(-1.15, -0.35, riv); crack.visible = riv < 0.3; crack.material.opacity = dry;
        const lv = p.leaves ?? (1 - dry); leaves.forEach(l => { l.visible = lv > 0.05; l.scale.set(lv, 0.5 * lv, lv); }); fruits.forEach(f => f.visible = lv > 0.3);
        more.forEach(h => h.visible = !!p.more); [...huts, ...more].forEach(h => h.userData.ch.visible = !!p.chim);
        const fi = p.fire || 0; fire.visible = fi > 0; flame.scale.set(1, (0.8 + 0.25 * Math.sin(t * 13)) * fi, 1); fl2.scale.set(1, (0.8 + 0.3 * Math.sin(t * 17 + 1)) * fi, 1); fLight.intensity = fi * (ni || du ? 6 : 1.5) * (0.85 + 0.15 * Math.sin(t * 11));
        boma.visible = !!p.boma;
        // sorgo
        const pl = p.plant ?? 1, de = p.dead || 0; soM.color.copy(new T.Color(0x7aa040).lerp(new T.Color(0x9a7a4a), de)); heM.color.copy(new T.Color(0xa8402a).lerp(new T.Color(0x6a5a3a), de));
        for (let i = 0; i < NSO; i++) { const [x, z, r] = soP[i]; const s = clamp(pl * 1.25 - r * 0.25); const tilt = de * (0.5 + r * 0.6) + Math.sin(t * 1.5 + x) * 0.04 * (1 - de); dm.position.set(x, 0, z); dm.rotation.set(tilt, r * 6, 0); dm.scale.set(1, Math.max(0.01, s), 1); dm.updateMatrix(); soI.setMatrixAt(i, dm.matrix);
          dm.position.set(x + Math.sin(tilt) * 0 , 2 * s * Math.cos(tilt), z + 2 * s * Math.sin(tilt)); dm.scale.setScalar(Math.max(0.01, s * (s > 0.7 ? 1 : 0.01))); dm.updateMatrix(); heI.setMatrixAt(i, dm.matrix); }
        soI.instanceMatrix.needsUpdate = true; heI.instanceMatrix.needsUpdate = true;
        // buracos
        const dg = p.dig || 0; digH.visible = dg > 0.02; digH.scale.setScalar(0.4 + 0.6 * dg); digH.userData.w.visible = dg > 0.55; digH.userData.w.scale.setScalar(clamp((dg - 0.55) / 0.45) + 0.01);
        const nh = p.holes || 0; cacs.forEach((h, i) => { const k = clamp(nh - i); h.visible = k > 0.02; h.scale.setScalar(0.4 + 0.6 * k); h.userData.w.visible = k > 0.6; });
        // elefantes
        const E = p.ele; eles.forEach((e, i) => { const n = E ? (E.n ?? 6) : 0; e.visible = !!E && i < n; if (!e.visible) return; const [ox, oz] = ELE_OFF[i]; const ry = E.ry || 0; const c = Math.cos(ry), s = Math.sin(ry);
          const x = E.x + ox * c + oz * s, z = E.z - ox * s + oz * c; e.position.set(x, H(x, z), z); e.rotation.y = ry + (i ? Math.sin(i * 3.1) * 0.15 : 0);
          poseEle(e, t, !!E.walk, i === 0 ? (E.dig || 0) : 0, i === 0 || i === 5 ? (E.drink || 0) : (E.drink ? 0 : 0), i * 1.7); });
        // girafas
        const Gi = p.gir || []; girs.forEach((gg, i) => { const q = Gi[i]; gg.visible = !!q; if (!q) return; gg.position.set(q[0], H(q[0], q[1]), q[1]); gg.rotation.y = q[2] || 0; gg.userData.neck.rotation.x = 0.4 + 0.06 * Math.sin(t * 0.7 + i); gg.userData.legs.forEach((lg, k) => lg.rotation.x = q[3] ? Math.sin(t * 2.2 + i) * 0.3 * (k % 2 ? 1 : -1) : 0); });
        // gnus
        const gn = p.gnus || 0; [gnB, gnH, gnL, gnL2].forEach(m => m.visible = gn > 0.01);
        if (gn > 0.01) { for (let i = 0; i < NG; i++) { const [x0, z0, r] = gnP[i]; const on = r < gn; const x = 40 + ((x0 - 40 + t * (2.5 + r)) % 140), z = z0; const y = H(x, z); const bob = Math.abs(Math.sin(t * 6 + i)) * 0.08;
            const sc = on ? 1 : 0.001; dm.rotation.set(0, Math.PI / 2, 0); dm.scale.setScalar(sc); dm.position.set(x, y + 1.25 + bob, z); dm.updateMatrix(); gnB.setMatrixAt(i, dm.matrix);
            dm.rotation.set(0, Math.PI / 2, -0.5); dm.position.set(x + 0.9, y + 1.3 + bob, z); dm.updateMatrix(); gnH.setMatrixAt(i, dm.matrix); dm.rotation.set(0, 0, 0); dm.position.set(x + 0.6, y + 0.45, z); dm.updateMatrix(); gnL.setMatrixAt(i, dm.matrix); dm.position.set(x - 0.6, y + 0.45, z); dm.updateMatrix(); gnL2.setMatrixAt(i, dm.matrix); }
          [gnB, gnH, gnL, gnL2].forEach(m => m.instanceMatrix.needsUpdate = true); }
        eyes.visible = !!p.eyes; eyes.children.forEach((e, i) => e.visible = Math.sin(t * 0.9 + Math.floor(i / 2) * 1.7) > -0.85);
        // nuvens e chuva
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x4a4e56 : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : (i % 3 === 0 ? 0.7 : 0) * (1 - dry * 0.8); c.position.x += 0; });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, 0, p.rainAt ? p.rainAt[1] : -4); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
