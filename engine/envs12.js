// Cenário "volcano": vila na Islândia (longo "na Islândia"), entre o campo de lava e o mar.
//  - CHÃO: vila plana em y=0 (x -45..45, z -100..24). Para +z a margem desce até o MAR (superfície y=-0,6 a partir de z≈26; fundo desce depois).
//    Para −z, depois de z=-100, morros e montanhas nevadas; para |x|>45 morros. Use g.userData.H(x,z).
//  - RUA principal ao longo de z (x -4..4, z -6..24), CASAS coloridas de telhado inclinado em VOLC_HOUSES (x, z, ry) dos dois lados.
//  - ESTUFAS geotérmicas: 3 túneis de vidro em x = -14, -4, 6 (8 m em x, 3,6 em z), centro z=-12 (vão de z -13,8 a -10,2). p.plant 0..1 plantas (com bananeiras), brilham à noite.
//  - PISCINA natural quente em (-24, 0, 16) (raio 3,5) com vapor; FUMAROLAS (vapor saindo do chão) em (-30,-34), (22,-46), (34,-14), (-38,-60).
//  - USINA geotérmica em (30, 0, -30) com cano prateado até a vila (z=-6). p.power 0..1 janelas acesas + vapor da usina.
//  - PORTO: píer em x=12, z 24..46, deck y=0,4; 2 barcos de pesca em (16, *, 32) e (16, *, 41) (popa pra +z).
//  - FENDA (p.erupt 0..1): rachadura em z=-95, x -30..14, com cortina de fontes de lava (altura até ~30 m) e fumaça; luz laranja na noite.
//  - LAVA (p.lava 0..1): rio de lava saindo da fenda, centro x=-6, ~28 m de largura; a frente vai de z=-92 (0) até z=-19 (1). p.cool 0..1 = a frente esfria (preta) e solta vapor.
//  - MANGUEIRAS (p.hoses 0..1): 4 mangueiras pretas saindo dos barcos, subindo o píer e a rua (x -1,5..1,5) até a frente da lava (pontas em z=-15, x -16,-9,-2,5).
//    p.spray 0..1 = jatos d'água das pontas até a lava + nuvem de vapor.
//  - p.tod 'day'|'polar' (inverno, luz baixa)|'dusk'|'night'|'storm', p.snow 0..1 neve no chão, p.snowfall 0..1 neve caindo, p.aurora, p.stars, p.wind 0..1 (neve de lado).
//  - p.ash 0..1 céu escuro de cinza, p.more = mais casas (anos depois), p.pipes = canos ligando a lava fria às casas (final).
// Câmera: fique fora das casas (>3 m do centro) e das estufas; dentro da rua (x -3..3) é livre.
export const VOLC_HOUSES = [[-9, 2, Math.PI / 2], [-9, 11, Math.PI / 2], [9, 3, -Math.PI / 2], [9, 12, -Math.PI / 2], [-17, 5, Math.PI / 2], [18, 7, -Math.PI / 2], [-6, 21, 0.3], [-14, -1, Math.PI / 2]];
export const VOLC_MORE = [[-17, 14, Math.PI / 2], [18, 16, -Math.PI / 2], [-25, 3, Math.PI / 2], [26, 1, -Math.PI / 2], [-25, -8, Math.PI / 2]];
export const GREENHOUSES = [-14, -4, 6];
export function volcanoEnvs(U) {
  const { THREE, B, Cy, Sp, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const H = (x, z) => {
    let h = 0; const ax = Math.abs(x);
    if (z > 24) { const u = z - 24; h -= u < 6 ? u * 0.3 : 1.8 + (u - 6) * 0.25; }
    if (ax > 45) { const w = ax - 45; h += w * w * 0.012 + w * 0.15; }
    if (z < -100) { const u = -100 - z; h += u < 40 ? u * u * 0.004 : 6.4 + (u - 40) * 0.6; }
    const plat = (ax < 42 && z > -98 && z < 22) ? 0.05 : 1;
    h += (Math.sin(x * 0.11) * Math.cos(z * 0.09) + Math.sin(x * 0.04 + z * 0.06)) * 0.9 * plat;
    return h;
  };
  mkEnv('volcano', (g) => {
    const R = rng(1212); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(700, 700, 240, 240); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const cMoss = new T.Color(0x6a8a4a), cRock = new T.Color(0x3a3836), cSand = new T.Color(0x2a2826), cSnow = new T.Color(0xf2f6fa), cRoad = new T.Color(0x55524e);
    const baseC = [];
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); const y = H(x, z); tp.setY(i, y); let c;
      const n = (Math.sin(x * 0.7) * Math.cos(z * 0.6) + Math.sin(x * 0.23 - z * 0.31) + 2) * 0.25;
      if (z > 23) c = cSand.clone();
      else if (Math.abs(x) < 4 && z > -6) c = cRoad.clone();
      else if (y > 14) c = cRock.clone().lerp(cSnow, clamp((y - 14) / 10));
      else c = cMoss.clone().lerp(cRock, n * 0.9);
      baseC.push(c); tc[i * 3] = c.r; tc[i * 3 + 1] = c.g; tc[i * 3 + 2] = c.b; }
    TG.computeVertexNormals(); const ground = new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })); g.add(ground);
    // ===== MAR =====
    const WG = new T.PlaneGeometry(700, 320, 140, 64); WG.rotateX(-Math.PI / 2); const wb = WG.attributes.position.array.slice();
    const seaM = new T.MeshPhongMaterial({ color: 0x24506a, emissive: 0x061420, specular: 0xaaccee, shininess: 60, transparent: true, opacity: 0.95 }); const sea = new T.Mesh(WG, seaM); sea.position.set(0, -0.6, 186); g.add(sea);
    // ===== PEDRAS soltas e musgo =====
    const rk = []; for (let i = 0; i < 400; i++) { const x = (R() - 0.5) * 110, z = -92 + R() * 112; if (Math.abs(x) < 26 && z > -24 && z < 26) continue; rk.push([x, z, 0.3 + R() * 1.1]); }
    const dm = new T.Object3D(); const rockM = lam(0x2e2c2a); rk.slice(0, 90).forEach(([x, z, sz]) => { const m = new T.Mesh(new T.DodecahedronGeometry(sz, 0), rockM); m.position.set(x, H(x, z) + sz * 0.15, z); m.scale.y = 0.55; m.rotation.y = x; g.add(m); });
    // ===== CASAS =====
    const HC = [0xd23c2a, 0xf2f0e6, 0x2f6fb5, 0xf2c230, 0x3a9a5a, 0x1f2a3a, 0xc7672a]; const RC = [0x1f2a3a, 0xd23c2a, 0x2a2a2a, 0x2f6f4f];
    const winM = [];
    const mkHouse = (k) => { const h = new T.Group(); g.add(h);
      B(h, 5, 3.2, 4.4, HC[k % HC.length], 0, 1.6, 0); for (const s of [-1, 1]) { const r = B(h, 5.4, 0.14, 3.0, RC[k % RC.length], 0, 3.95, s * 1.12); r.rotation.x = s * 0.72; }
      const gab = new T.Mesh(new T.CylinderGeometry(0, 2.45, 1.75, 3, 1), lam(HC[k % HC.length])); gab.rotation.set(0, 0, Math.PI / 2); gab.scale.set(1, 1, 1); // empena (não usada)
      for (const sx of [-2.49, 2.49]) { const tri = new T.Shape(); tri.moveTo(-2.2, 0); tri.lineTo(2.2, 0); tri.lineTo(0, 1.75); tri.lineTo(-2.2, 0); const m = new T.Mesh(new T.ShapeGeometry(tri), lam(HC[k % HC.length], { side: T.DoubleSide })); m.position.set(sx, 3.2, 0); m.rotation.y = Math.PI / 2; h.add(m); }
      B(h, 0.08, 1.9, 0.95, 0x5a3a22, 2.52, 0.95, 0.9); // porta (+x local)
      for (const dz of [-1.0]) { const w = B(h, 0.08, 0.8, 0.9, 0x2a3440, 2.52, 1.6, dz, { basic: true }); winM.push(w); }
      for (const dx of [-1.3, 1.3]) { const w = B(h, 0.9, 0.8, 0.08, 0x2a3440, dx, 1.7, 2.22, { basic: true }); winM.push(w); const w2 = B(h, 0.9, 0.8, 0.08, 0x2a3440, dx, 1.7, -2.22, { basic: true }); winM.push(w2); }
      Cy(h, 0.2, 0.2, 1.2, 0x8a8a8a, -1.5, 4.3, 0.6); return h; };
    const houses = VOLC_HOUSES.map(([x, z, ry], k) => { const h = mkHouse(k); h.position.set(x, H(x, z) - 0.05, z); h.rotation.y = ry; return h; });
    const more = VOLC_MORE.map(([x, z, ry], k) => { const h = mkHouse(k + 3); h.position.set(x, H(x, z) - 0.05, z); h.rotation.y = ry; return h; });
    // ===== ESTUFAS =====
    const glassM = new T.MeshPhongMaterial({ color: 0xcfe8f0, transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false, shininess: 90, emissive: 0x000000 });
    const plants = []; const ghGlow = [];
    GREENHOUSES.forEach((gx, gi) => { const gh = new T.Group(); gh.position.set(gx, H(gx, -12), -12); g.add(gh);
      const tun = new T.Mesh(new T.CylinderGeometry(1.8, 1.8, 8, 20, 1, true, -Math.PI / 2, Math.PI), glassM); tun.rotation.z = Math.PI / 2; tun.position.y = 0.4; gh.add(tun);
      for (const sx of [-4, 4]) { const cap = new T.Mesh(new T.CircleGeometry(1.8, 20, 0, Math.PI), glassM); cap.position.set(sx, 0.4, 0); cap.rotation.y = Math.PI / 2; gh.add(cap); }
      for (let i = 0; i <= 4; i++) { const ring = new T.Mesh(new T.TorusGeometry(1.8, 0.04, 6, 20, Math.PI), lam(0xdddddd)); ring.position.set(-4 + i * 2, 0.4, 0); ring.rotation.y = Math.PI / 2; gh.add(ring); }
      B(gh, 7.6, 0.25, 2.8, 0x4a3426, 0, 0.12, 0);
      const glow = new T.Mesh(new T.BoxGeometry(7.4, 0.05, 2.6), new T.MeshBasicMaterial({ color: 0xff9ad8, transparent: true, opacity: 0, depthWrite: false })); glow.position.y = 2.05; gh.add(glow); ghGlow.push(glow);
      for (let i = 0; i < 12; i++) { const p = new T.Group(); p.position.set(-3.3 + (i % 6) * 1.3, 0.25, i < 6 ? -0.6 : 0.6); gh.add(p);
        if ((i + gi) % 5 === 0) { Cy(p, 0.08, 0.1, 1.3, 0x7a8a4a, 0, 0.65, 0); for (let j = 0; j < 5; j++) { const l = B(p, 0.25, 0.04, 1.1, 0x4aa040, 0, 1.3, 0); l.geometry.translate(0, 0, 0.5); l.rotation.set(-0.5, j * 1.25, 0); } Sp(p, 0.12, 0xf2d23a, 0.15, 1.0, 0, { seg: 6 }).scale.set(1, 1.8, 1); }
        else { for (let j = 0; j < 3; j++) Sp(p, 0.22, 0x3f9a3a, Math.cos(j * 2) * 0.15, 0.35 + j * 0.12, Math.sin(j * 2) * 0.15, { seg: 6 }); Sp(p, 0.08, 0xd62828, 0.15, 0.4, 0.15, { seg: 6 }); }
        plants.push(p); } });
    // ===== PISCINA QUENTE + FUMAROLAS =====
    const pool = new T.Mesh(new T.CircleGeometry(3.5, 28), new T.MeshPhongMaterial({ color: 0x7ad6e0, emissive: 0x1a4a50, shininess: 80 })); pool.rotation.x = -Math.PI / 2; pool.position.set(-24, H(-24, 16) + 0.06, 16); g.add(pool);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const s = Sp(g, 0.5 + R() * 0.3, 0x3a3836, -24 + Math.cos(a) * 3.7, H(-24, 16) + 0.1, 16 + Math.sin(a) * 3.7, { seg: 6 }); s.scale.y = 0.5; }
    const VENTS = [[-24, 16, 0.6], [-30, -34, 1], [22, -46, 1], [34, -14, 0.8], [-38, -60, 1.2], [30, -30, 2.2]];
    const steamT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const puffM = new T.SpriteMaterial({ map: steamT, color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false });
    const mudM = new T.MeshPhongMaterial({ color: 0x8aa8b0, emissive: 0x1a2a30, shininess: 60 }); VENTS.slice(1, 5).forEach(([x, z, s]) => { const m = new T.Mesh(new T.CircleGeometry(1.4 * s, 16), mudM); m.rotation.x = -Math.PI / 2; m.position.set(x, H(x, z) + 0.05, z); g.add(m); const r = new T.Mesh(new T.RingGeometry(1.4 * s, 2.0 * s, 16), lam(0xc8b070)); r.rotation.x = -Math.PI / 2; r.position.set(x, H(x, z) + 0.04, z); g.add(r); });
    const puffs = []; VENTS.forEach(([x, z, s], vi) => { for (let i = 0; i < 8; i++) { const sp = new T.Sprite(puffM.clone()); g.add(sp); puffs.push({ sp, x, z, y0: H(x, z) + (vi === 5 ? 9 : 0), s, ph: i / 8, vi }); } });
    // ===== USINA =====
    const pl = new T.Group(); pl.position.set(30, H(30, -30), -30); g.add(pl); B(pl, 10, 5, 7, 0xd8d8d8, 0, 2.5, 0); B(pl, 10.4, 0.3, 7.4, 0x2f6fb5, 0, 5.1, 0); Cy(pl, 0.5, 0.6, 9, 0xbbbbbb, 3, 4.5, 2);
    const plW = []; for (let i = 0; i < 4; i++) plW.push(B(pl, 1.2, 0.8, 0.08, 0x2a3440, -3.6 + i * 2.2, 3, 3.52, { basic: true }));
    const pipePts = [[30, -26.5], [30, -18], [18, -10], [5, -6]]; for (let i = 0; i < pipePts.length - 1; i++) { const [x0, z0] = pipePts[i], [x1, z1] = pipePts[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); for (const o of [-0.35, 0.35]) { const c = Cy(g, 0.18, 0.18, L, 0xc8ccd0, (x0 + x1) / 2 + o, 0.9, (z0 + z1) / 2); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.order = 'YXZ'; c.rotation.y = Math.atan2(x1 - x0, z1 - z0); }
      for (let k = 0; k <= L; k += 4) { const u = k / L; B(g, 1.2, 0.9, 0.12, 0x777777, lerp(x0, x1, u), 0.45, lerp(z0, z1, u)); } }
    // ===== PORTO =====
    const pier = new T.Group(); g.add(pier); B(pier, 3, 0.25, 22, 0x6a5a4a, 12, 0.4, 35); for (let z = 25; z < 46; z += 3) for (const sx of [-1.4, 1.4]) Cy(pier, 0.15, 0.15, 5, 0x3a3028, 12 + sx, -2, z);
    const mkBoat = (col) => { const b = new T.Group(); g.add(b); B(b, 3.0, 1.4, 8, col, 0, 0.2, 0); const bow = new T.Mesh(new T.ConeGeometry(1.5, 2.6, 4), lam(col)); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, 0.66); bow.position.set(0, 0.2, -5.3); b.add(bow);
      B(b, 3.05, 0.2, 8.1, 0xf2f2ea, 0, 0.95, 0); B(b, 2.2, 1.8, 2.6, 0xf2f2ea, 0, 1.95, 1.2); B(b, 2.25, 0.5, 2.65, 0x2a3440, 0, 2.4, 1.2); Cy(b, 0.06, 0.06, 4, 0x555555, 0, 3.6, -1.2); B(b, 0.6, 0.6, 0.6, 0xf2c230, 0.8, 1.35, 3.2); return b; };
    const boats = [mkBoat(0xc8322a), mkBoat(0x2f5fa5)];
    // ===== MONTANHAS NEVADAS / VULCÃO AO FUNDO =====
    const cone = new T.Mesh(new T.ConeGeometry(70, 60, 24, 1, true), lam(0x3a3836)); cone.position.set(-80, 18, -230); g.add(cone); const cap = new T.Mesh(new T.ConeGeometry(28, 24, 24, 1, true), lam(0xf2f6fa)); cap.position.set(-80, 36.2, -230); g.add(cap);
    // ===== FENDA + FONTES DE LAVA =====
    const FZ = -95, FX0 = -30, FX1 = 14;
    const crack = new T.Mesh(new T.BoxGeometry(FX1 - FX0, 0.4, 1.4), new T.MeshBasicMaterial({ color: 0xff6a10 })); crack.position.set((FX0 + FX1) / 2, H(-8, FZ) + 0.1, FZ); g.add(crack);
    const rim = []; for (let i = 0; i < 16; i++) { const x = FX0 + (i + 0.5) * (FX1 - FX0) / 16; const c = new T.Mesh(new T.ConeGeometry(2.2 + R(), 2.5 + R() * 2, 7, 1, true), lam(0x2a1a14)); c.position.set(x, H(x, FZ) + 1, FZ + (R() - 0.5) * 1.5); g.add(c); rim.push(c); }
    const NF = 1400; const fpos = new Float32Array(NF * 3); const fseed = []; for (let i = 0; i < NF; i++) fseed.push([FX0 + R() * (FX1 - FX0), R(), R(), R()]);
    const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(fpos, 3)); const fount = new T.Points(fg, new T.PointsMaterial({ color: 0xffa030, size: 0.9, transparent: true, opacity: 0.95, depthWrite: false, blending: T.AdditiveBlending })); fount.frustumCulled = false; g.add(fount);
    const smokeM = new T.SpriteMaterial({ map: steamT, color: 0x3a3634, transparent: true, opacity: 0.6, depthWrite: false }); const smoke = []; for (let i = 0; i < 26; i++) { const sp = new T.Sprite(smokeM.clone()); g.add(sp); smoke.push({ sp, x: FX0 + R() * (FX1 - FX0), ph: R() }); }
    const fLight = new T.PointLight(0xff6a20, 0, 260, 1.2); fLight.position.set(-8, 20, -80); g.add(fLight);
    // ===== LAVA =====
    const lavaT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#1e1410'; x.fillRect(0, 0, w, h); const Rl = rng(77); x.strokeStyle = '#ff7a18'; x.lineCap = 'round';
      for (let i = 0; i < 70; i++) { x.lineWidth = 1 + Rl() * 4; x.beginPath(); let px = Rl() * w, py = Rl() * h; x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (Rl() - 0.5) * 50; py += (Rl() - 0.5) * 50; x.lineTo(px, py); } x.stroke(); }
      x.fillStyle = 'rgba(255,200,60,.5)'; for (let i = 0; i < 40; i++) x.fillRect(Rl() * w, Rl() * h, 3, 3); });
    lavaT.wrapS = lavaT.wrapT = T.RepeatWrapping; lavaT.repeat.set(4, 10);
    const LCX = -6, LW = 28, LZ0 = -93, LZ1 = -12; const LG = new T.PlaneGeometry(LW + 8, LZ1 - LZ0, 40, 90); LG.rotateX(-Math.PI / 2); const lb = LG.attributes.position.array.slice();
    const lavaM = new T.MeshBasicMaterial({ map: lavaT, color: 0xffffff }); const lava = new T.Mesh(LG, lavaM); lava.position.set(LCX, 0, (LZ0 + LZ1) / 2); g.add(lava);
    const lcol = new Float32Array(LG.attributes.position.count * 3); LG.setAttribute('color', new T.BufferAttribute(lcol, 3)); lavaM.vertexColors = true;
    const frontM = new T.MeshBasicMaterial({ color: 0xff8a20 }); const front = []; for (let i = 0; i < 18; i++) { const m = new T.Mesh(new T.SphereGeometry(1, 10, 8), frontM); g.add(m); front.push(m); }
    const lwob = (x) => Math.sin(x * 0.45) * 1.6 + Math.sin(x * 1.3 + 1) * 0.7;
    const lhalf = (z) => LW / 2 - 2 + Math.sin(z * 0.15) * 1.8 + Math.sin(z * 0.41) * 0.9;
    // ===== MANGUEIRAS =====
    const ENDS = [-16, -9, -2, 5];
    const hosePath = (k) => { const ex = ENDS[k]; const o = -1.5 + k; const pts = [[16 + o * 0.3, 1.8, 34], [13 + o * 0.25, 0.6, 30], [12 + o * 0.25, 0.6, 25], [o, 0.15, 20], [o, 0.15, -4], [lerp(o, ex, 0.5), 0.15, -9.5], [ex, 0.15, -15]];
      return new T.CatmullRomCurve3(pts.map(([x, y, z]) => new T.Vector3(x, y + (y < 0.5 ? H(x, z) : 0), z)), false, 'catmullrom', 0.2); };
    const hoses = [0, 1, 2, 3].map(k => { const m = new T.Mesh(new T.TubeGeometry(hosePath(k), 200, 0.11, 6, false), lam(0x151515)); g.add(m); return m; });
    const NS = 900; const spos = new Float32Array(NS * 3); const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(spos, 3)); const spray = new T.Points(sg, new T.PointsMaterial({ color: 0xcfeaff, size: 0.35, transparent: true, opacity: 0.85, depthWrite: false })); spray.frustumCulled = false; g.add(spray);
    const vapM = new T.SpriteMaterial({ map: steamT, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false }); const vap = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(vapM.clone()); g.add(sp); vap.push({ sp, x: LCX + (R() - 0.5) * 26, ph: R() }); }
    // canos do final (lava fria -> casas)
    const fin = new T.Group(); g.add(fin); for (const [x, z] of [[-9, 2], [9, 3], [-9, 11], [-14, -1]]) { const c = Cy(fin, 0.12, 0.12, Math.abs(z + 19) + 1, 0xc8ccd0, x + 2.6 * Math.sign(x) * 0, 0.35, (z - 19) / 2); c.rotation.x = Math.PI / 2; }
    // ===== NEVE / ESTRELAS / AURORA / CINZA =====
    const NFL = 2400; const flp = new Float32Array(NFL * 3); const fls = []; for (let i = 0; i < NFL; i++) fls.push([R() * 140 - 70, R() * 40, R() * 140 - 70, R()]);
    const flg = new T.BufferGeometry(); flg.setAttribute('position', new T.BufferAttribute(flp, 3)); const flakes = new T.Points(flg, new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9 })); flakes.frustumCulled = false; g.add(flakes);
    const stp = new Float32Array(1200 * 3); for (let i = 0; i < 1200; i++) { const a = R() * Math.PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const aurT = cvs(256, 128, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); const g2 = x.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.2, 'rgba(0,0,0,0)'); g2.addColorStop(0.8, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g2; x.fillRect(0, 0, w, h); });
    const aur = new T.Group(); g.add(aur); for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.PlaneGeometry(260, 90), new T.MeshBasicMaterial({ map: aurT, color: i % 3 === 2 ? 0xa060ff : i % 2 ? 0x3affa0 : 0x5affd0, transparent: true, opacity: 0.25, depthWrite: false, fog: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.position.set(-180 + i * 60, 110 + i * 8, -260 + i * 20); m.rotation.y = 0.35 - i * 0.1; aur.add(m); }
    g.userData.houses = houses; g.userData.boats = boats;

    return { bg: 0xb8c8d4, fog: [0xc8d4dc, 90, 600], hemi: [0xffffff, 0x4a4a44, 1.0], sun: [0xfff2e0, 1.0, [60, 70, 40]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', po = tod === 'polar'; const ash = p.ash || 0;
        let topc = st ? 0x4a5258 : ni ? 0x040818 : du ? 0x34306a : po ? 0x5a6a9a : 0x4a8ad0, hor = st ? 0x8a949a : ni ? 0x101a36 : du ? 0xff9a6a : po ? 0xf0b48a : 0xd8e6ee;
        const cT = new T.Color(topc).lerp(new T.Color(0x1a1412), ash * 0.8), cH = new T.Color(hor).lerp(new T.Color(ni ? 0x3a1a10 : 0x6a5a50), ash * 0.7); skyM.userData.set(cT.getHex(), cH.getHex()); this.bg = cH.getHex();
        const wind = p.wind || 0;
        this.fog = st ? [0x8a949a, 18 - wind * 6, 200 - wind * 120] : ni ? [cH.getHex(), 80, 560] : du ? [0xd8a08a, 90, 560] : po ? [0xd8b8a8, 80, 520] : [0xc8d4dc, 90, 600];
        this.hemi = st ? [0xc8d0d8, 0x40444a, 0.75] : ni ? [0x7a90d8, 0x101830, 0.45] : du ? [0xffd0b0, 0x3a3050, 0.85] : po ? [0xffd8c0, 0x4a4a5a, 0.8] : [0xffffff, 0x4a4a44, 1.0];
        this.sun = st ? [0xc8d4dc, 0.3, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xffa060, 0.8, [80, 20, 60]] : po ? [0xffb880, 0.7, [90, 12, 40]] : [0xfff2e0, 1.0, [60, 70, 40]];
        // neve no chão
        const sn = p.snow || 0; if (ground.userData.sn !== sn) { ground.userData.sn = sn; const ca = TG.attributes.color; for (let i = 0; i < baseC.length; i++) { const c = baseC[i].clone(); const z = tp.getZ(i); if (z < 23.5) c.lerp(cSnow, sn * (0.55 + 0.45 * ((i * 7) % 10) / 10)); ca.setXYZ(i, c.r, c.g, c.b); } ca.needsUpdate = true; }
        // mar
        const wa = WG.attributes.position.array; const amp = st ? 0.35 : 0.12; for (let i = 0; i < wa.length; i += 3) wa[i + 1] = Math.sin(wb[i] * 0.2 + t * 1.3) * amp + Math.cos(wb[i + 2] * 0.3 + t * 0.9) * amp * 0.7; WG.attributes.position.needsUpdate = true; WG.computeVertexNormals();
        seaM.color.set(ni ? 0x0c1a2a : 0x24506a);
        boats.forEach((b, i) => { b.position.set(16, -0.4 + Math.sin(t * 1.1 + i * 2) * 0.08, i ? 41 : 32); b.rotation.set(Math.sin(t * 0.8 + i) * 0.03, 0, Math.cos(t * 0.7 + i) * 0.04); });
        // energia
        const pw = p.power ?? (ni || du || po || st ? 1 : 0); const lit = pw > 0.5 && (ni || du || po || st);
        winM.forEach((w, i) => w.material.color.set(lit ? (i % 3 ? 0xffd98a : 0xffc070) : 0x2a3440)); plW.forEach(w => w.material.color.set(lit ? 0xffe0a0 : 0x2a3440));
        ghGlow.forEach(m => m.material.opacity = lit ? 0.55 : 0); glassM.emissive.set(lit ? 0x4a2a3a : 0x000000);
        more.forEach(h => h.visible = !!p.more); fin.visible = !!p.pipes;
        const plv = p.plant ?? 1; plants.forEach((q, i) => { const s = clamp(plv * 1.3 - (i % 6) * 0.05); q.visible = s > 0.03; q.scale.setScalar(Math.max(0.01, s)); });
        // vapor das fumarolas e usina
        puffs.forEach((q) => { const on = q.vi === 5 ? (p.power ?? 1) > 0.3 : true; q.sp.visible = on; if (!on) return; const k = (t * 0.25 + q.ph) % 1; const sz = (2 + k * 6) * q.s; q.sp.scale.set(sz, sz, 1); q.sp.position.set(q.x + k * 3 * (1 + wind * 3), q.y0 + 0.5 + k * 9 * q.s, q.z); q.sp.material.opacity = 0.6 * Math.sin(k * Math.PI) * (ni ? 0.5 : 1); });
        // fenda
        const er = p.erupt || 0; crack.visible = er > 0; rim.forEach(c => c.visible = er > 0); fount.visible = er > 0.02; fLight.intensity = er * (ni || du ? 3.2 : 1.2);
        if (er > 0.02) { for (let i = 0; i < NF; i++) { const [x, a, b, c] = fseed[i]; const per = 1.4 + b * 1.2; const k = ((t + a * per) % per) / per; const v = (18 + c * 22) * er; const y = v * 2 * k * (1 - k) * 2; fpos[i * 3] = x + (c - 0.5) * 6 * k; fpos[i * 3 + 1] = H(x, FZ) + y; fpos[i * 3 + 2] = FZ + (b - 0.5) * 5 * k; } fg.attributes.position.needsUpdate = true; }
        smoke.forEach((q) => { q.sp.visible = er > 0.02; if (!q.sp.visible) return; const k = (t * 0.05 + q.ph) % 1; const sz = 18 + k * 50; q.sp.scale.set(sz, sz, 1); q.sp.position.set(q.x + k * 40, 25 + k * 90, FZ - 10 - k * 30); q.sp.material.opacity = 0.65 * Math.sin(k * Math.PI) * er; q.sp.material.color.set(ni ? 0x5a3020 : 0x4a4644); });
        // lava
        const lv = p.lava || 0; const cool = p.cool || 0; lava.visible = lv > 0.005; front.forEach(m => m.visible = lv > 0.005);
        if (lv > 0.005) { const zF = lerp(-92, -19, lv); const la = LG.attributes.position.array; const ca = LG.attributes.color.array;
          for (let i = 0; i < la.length; i += 3) { const lx = lb[i], lz = lb[i + 2]; const wx = LCX + lx; let wz = (LZ0 + LZ1) / 2 + lz; const zf = zF + lwob(wx) * 0.8; if (wz > zf) wz = zf; const hw = lhalf(wz); const inside = Math.abs(lx) < hw && wz > LZ0 + 0.5;
            la[i] = lx; la[i + 2] = wz - (LZ0 + LZ1) / 2; la[i + 1] = inside ? H(wx, wz) + 0.35 + Math.sin(lx * 1.3 + wz * 0.7) * 0.1 : H(wx, wz) - 1.5;
            const near = clamp(1 - (zf - wz) / 10); const hot = (0.75 + 0.25 * Math.sin(t * 2 + lx + wz)) * (1 - cool * near) * (ni || du ? 1 : 0.8); const c0 = 0.25 + hot * 0.75; ca[i] = c0; ca[i + 1] = 0.2 + hot * 0.65; ca[i + 2] = 0.2 + hot * 0.5; }
          LG.attributes.position.needsUpdate = true; LG.attributes.color.needsUpdate = true; LG.computeVertexNormals(); lavaT.offset.y = -t * 0.01 * (1 - cool);
          front.forEach((m, i) => { const x = LCX - (LW / 2 - 3) + i * (LW - 6) / 17; const z = zF + lwob(x) * 0.8; m.position.set(x, H(x, z) + 0.4, z - 0.3); m.scale.set(1.5, 0.9, 1.2); }); frontM.color.set(new T.Color(0xff8a20).lerp(new T.Color(0x1a1412), cool)); }
        // mangueiras e jatos
        const hk = p.hoses || 0; hoses.forEach((m, i) => { m.visible = hk > 0.01; const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(n * clamp(hk * 1.1 - i * 0.03) / 6) * 6); });
        const sk = p.spray || 0; spray.visible = sk > 0.01; vap.forEach(q => q.sp.visible = sk > 0.01 || cool > 0.3);
        if (sk > 0.01) { const zF = lerp(-92, -19, lv); for (let i = 0; i < NS; i++) { const e = i % 4; const k = ((t * 0.9 + i * 0.6180339) % 1); const x0 = ENDS[e], z0 = -15; const x1 = x0 + ((i * 13) % 7 - 3) * 0.5, z1 = zF + 1.5; spos[i * 3] = lerp(x0, x1, k); spos[i * 3 + 1] = 1.2 + Math.sin(k * Math.PI) * 5 * sk; spos[i * 3 + 2] = lerp(z0, z1, k); } sg.attributes.position.needsUpdate = true; }
        if (sk > 0.01 || cool > 0.3) { const zF = lerp(-92, -19, lv); const vk = Math.max(sk, cool * 0.6); vap.forEach((q) => { const k = (t * 0.12 + q.ph) % 1; const sz = 5 + k * 16; q.sp.scale.set(sz, sz, 1); q.sp.position.set(q.x + k * 6, 1 + k * 26, zF - 1 - k * 4); q.sp.material.opacity = 0.75 * Math.sin(k * Math.PI) * vk; }); }
        // neve caindo
        const sf = st ? Math.max(p.snowfall ?? 1, wind) : (p.snowfall || 0); flakes.visible = sf > 0.01; flakes.material.opacity = 0.9 * Math.min(1, sf * 1.4);
        if (sf > 0.01) { for (let i = 0; i < NFL; i++) { const s = fls[i]; const y = ((s[1] - t * (3 + wind * 4) - s[3] * 40) % 40 + 40) % 40; fpos; flp[i * 3] = ((s[0] + t * wind * 18 + 70) % 140 + 140) % 140 - 70; flp[i * 3 + 1] = y; flp[i * 3 + 2] = s[2]; } flg.attributes.position.needsUpdate = true; }
        stars.visible = (ni && !st) || !!p.stars; aur.visible = !!p.aurora; aur.children.forEach((m, i) => { m.material.opacity = 0.2 + 0.12 * Math.sin(t * 0.8 + i); m.position.y = 110 + i * 8 + Math.sin(t * 0.5 + i) * 6; });
      } };
  });
}
