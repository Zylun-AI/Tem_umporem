// Cenário "lencois": vila de pescadores na beira dos Lençóis Maranhenses (longo "nos Lençóis Maranhenses").
//  - CHÃO: vila numa restinga plana (y≈0,4) na origem; use LEN_H(x,z) ou g.userData.H. Praça livre x −7..7, z −4..9. Fogueira em (0,·,2) {fire}.
//  - DUNAS brancas atrás da vila (z < −20, sobem até ~14 m; longe ficam maiores). Entre elas, LAGOAS (só em z < −22): p.lag 0..1 nível
//    (0 = seca, fundo de areia úmida; 1 = cheias). LEN_LVL(lag) = y da água. Lagoa grande perto da vila: fundo em LEN_LAGOA=(−6,−40).
//  - PRAIA em +z (areia desce de z≈44 até o mar); MAR em z > ~56 com ondas (p.waves: 0,25 calmo … 1,6 tempestade). LEN_WAVE(x,z,t,A) = altura da onda.
//  - CASAS de taipa com teto de palha em LEN_HOUSES (porta virada pro centro). p.more = mais casas (LEN_MORE). p.lamp 0..1 janelas acesas.
//    p.moved = a casa 0 foi desmontada (some). DUNA ANDANDO: p.creep 0..1 (morro de areia que vem de z=−34 e cobre a casa 0 em (−13,−9)).
//  - FAROL (35 m) em LEN_FAROL=(24,·,34): torre branca com faixas vermelhas, galeria em y=GAL (LEN_GAL ≈ base+33), lanterna de vidro com lente.
//    p.lamp2 0..1 chama acesa na lente; p.beam 0..1 fachos de luz; p.rot ângulo dos fachos (rad); p.climb 0..1 luz subindo pelas janelinhas da torre.
//    Porta da torre virada pra −x. Galeria: anel r 1,6..2,7 em volta do centro do farol (personagens em r≈2,1, y=LEN_GAL).
//  - JANGADA: p.boat = {x, z, ry, sail 0..1, A (onda)}; deck em y = onda + 0,35 (LEN_BOATY). Frente da jangada: ry=0 aponta +z.
//  - Cajueiros e buritis espalhados. p.tod 'day'|'dawn'|'dusk'|'night'|'storm'; p.rain 0..1; p.stars; p.dry 0..1 (restinga amarelada).
// Câmera: fora das casas (>3 m do centro), longe do farol (>3,5 m do eixo, exceto na galeria), dos buritis (>1 m).
export const LEN_HOUSES = [[-13, -9], [-12, 4], [-5, 13], [6, 13], [13, 4], [12, -9]];
export const LEN_MORE = [[-21, -2], [21, -3], [-18, 13], [18, 14], [-5, 22], [7, 22], [0, -16], [-24, 8]];
export const LEN_FAROL = [24, 34];
export const LEN_LAGOA = [-6, -40];
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
export const LEN_LVL = (a) => -1.6 + 2.4 * a;
export const LEN_H = (x, z) => {
  // restinga da vila
  let h = 0.4 + (Math.sin(x * 0.21) * Math.cos(z * 0.17)) * 0.06;
  // dunas
  const u = x * 0.055 + Math.sin(z * 0.033) * 1.6 + Math.sin(x * 0.011) * 1.4, v = z * 0.05 + Math.sin(x * 0.029) * 1.2;
  let d = Math.sin(u) * Math.cos(v); d = d > 0 ? Math.pow(d, 0.8) : -Math.pow(-d, 1.3);
  const big = 1 + cl((-z - 80) / 160) * 1.6;
  const dune = 5.2 * big + 7.8 * big * d;
  // lagoa grande perto da vila
  const dl = Math.hypot((x - LEN_LAGOA[0]) / 1.6, z - LEN_LAGOA[1]); const lag = -1.5 + 0.1 * dl;
  let dz = dune; if (dl < 14) dz = lp(Math.min(dune, lag), dune, ss(cl((dl - 8) / 6)));
  const k = ss(cl((-z - 20) / 18)); h = lp(h, dz, k);
  // praia e mar
  if (z > 44) h = lp(h, -2.5, ss(cl((z - 44) / 22)));
  return h;
};
export const LEN_WAVE = (x, z, t, A = 0.3) => (Math.sin(x * 0.11 + t * 1.3) * 0.5 + Math.cos(z * 0.13 + t * 1.05) * 0.6 + Math.sin((x + z) * 0.05 + t * 0.7) * 0.4) * A;
export const LEN_GAL = 33 + 0.4;
export const LEN_BOATY = (x, z, t, A) => -0.25 + LEN_WAVE(x, z, t, A) + 0.35;
export function lencoisEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE; const H = LEN_H;
  mkEnv('lencois', (g) => {
    const R = rng(1818); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    // ===== TERRENO =====
    const mkGround = (size, seg, cx, cz) => { const G = new T.PlaneGeometry(size, size, seg, seg); G.rotateX(-Math.PI / 2); G.translate(cx, 0, cz); const p = G.attributes.position; G.setAttribute('color', new T.BufferAttribute(new Float32Array(p.count * 3), 3));
      const info = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const y = H(x, z); p.setY(i, y); const vil = z > -24 && z < 46 && Math.hypot(x * 0.8, z - 8) < 44;
        info.push([x, z, y, vil ? (Math.hypot(x, z - 2) < 8 ? 1 : 3) : 0, (Math.sin(x * 0.9) * Math.cos(z * 0.8) + Math.sin(x * 0.31 - z * 0.27) + 2) * 0.25]); }
      G.computeVertexNormals(); const m = new T.Mesh(G, new T.MeshLambertMaterial({ vertexColors: true })); g.add(m); return { m, G, info }; };
    const grounds = [mkGround(240, 240, 0, -40), mkGround(1400, 200, 0, -200)]; grounds[1].m.position.y = -0.25;
    // ===== ÁGUA DAS LAGOAS (só atrás da vila) =====
    const lagM = new T.MeshPhongMaterial({ color: 0x29b6c8, emissive: 0x06303a, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.88 });
    const lagW = new T.Mesh(new T.PlaneGeometry(1400, 1200), lagM); lagW.rotation.x = -Math.PI / 2; lagW.position.set(0, -1, -22 - 600); g.add(lagW);
    // ===== MAR =====
    const SG = new T.PlaneGeometry(1400, 700, 140, 70); SG.rotateX(-Math.PI / 2); SG.translate(0, 0, 54 + 350); const seaBase = SG.attributes.position.array.slice();
    const seaM = new T.MeshPhongMaterial({ color: 0x1f7fae, emissive: 0x062030, specular: 0xaaccdd, shininess: 50, flatShading: true });
    const sea = new T.Mesh(SG, seaM); g.add(sea);
    const foam = new T.Mesh(new T.PlaneGeometry(1400, 3), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); foam.rotation.x = -Math.PI / 2; g.add(foam);
    // ===== VEGETAÇÃO =====
    const trunkM = lam(0x6a5444), cajM = lam(0x3f7a34), palmLeafM = new T.MeshLambertMaterial({ color: 0x5a8a3a, side: T.DoubleSide });
    const buritis = [];
    const buriti = (x, z, s) => { const p = new T.Group(); p.position.set(x, H(x, z) - 0.1, z); g.add(p); const tr = new T.Mesh(new T.CylinderGeometry(0.2 * s, 0.28 * s, 9 * s, 7), trunkM); tr.position.y = 4.5 * s; p.add(tr);
      for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; const f = new T.Mesh(new T.CircleGeometry(1.5 * s, 10, -0.9, 1.8), palmLeafM); f.position.set(Math.cos(a) * 1.0 * s, 9 * s + 0.1, Math.sin(a) * 1.0 * s); f.rotation.order = 'YXZ'; f.rotation.y = -a + Math.PI / 2; f.rotation.x = -0.35 - (i % 3) * 0.15; p.add(f); }
      buritis.push(p); return p; };
    const caju = (x, z, s) => { const t = new T.Group(); t.position.set(x, H(x, z), z); g.add(t); const tr = new T.Mesh(new T.CylinderGeometry(0.2 * s, 0.32 * s, 1.6 * s, 6), trunkM); tr.position.y = 0.8 * s; tr.rotation.z = 0.25; t.add(tr);
      for (const [dx, dy, dz, r] of [[0, 2.0, 0, 1.9], [1.5, 1.7, 0.5, 1.4], [-1.4, 1.8, -0.4, 1.5], [0.3, 2.3, -1.2, 1.3]]) { const c = new T.Mesh(new T.SphereGeometry(r * s, 9, 7), cajM); c.position.set(dx * s, dy * s, dz * s); c.scale.y = 0.65; t.add(c); } return t; };
    const avoid = (x, z) => LEN_HOUSES.concat(LEN_MORE).some(([hx, hz]) => Math.hypot(x - hx, z - hz) < 4.6) || Math.hypot(x, z - 2) < 9 || Math.hypot(x - LEN_FAROL[0], z - LEN_FAROL[1]) < 7;
    for (const [x, z, s] of [[-30, -6, 1.0], [-27, 18, 0.9], [29, 8, 1.1], [-9, 30, 1.0], [10, 31, 0.95], [-36, 28, 1.0], [34, -12, 0.9], [16, -18, 1.0], [-26, -18, 1.0]]) if (!avoid(x, z)) caju(x, z, s);
    for (let i = 0; i < 26; i++) { const a = R() * 6.283, r = 16 + R() * 26; const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.75 + 6; if (avoid(x, z) || z < -18 || z > 40) continue; buriti(x, z, 0.85 + R() * 0.35); }
    // buritis na beira da lagoa grande
    for (let i = 0; i < 8; i++) { const a = 0.4 + i * 0.32; buriti(LEN_LAGOA[0] + Math.cos(a) * 24, LEN_LAGOA[1] + Math.sin(a) * 15 + 2, 0.9 + R() * 0.3); }
    // capim da restinga
    const tufts = []; for (let i = 0; i < 1400; i++) { const a = R() * Math.PI * 2, r = 7 + Math.pow(R(), 0.7) * 38; const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.8 + 8; if (z < -20 || z > 42 || avoid(x, z)) continue; tufts.push([x, z, 0.35 + R() * 0.5]); }
    const tuftG = new T.ConeGeometry(0.3, 1, 5); tuftG.translate(0, 0.5, 0); const tuftM = new T.MeshLambertMaterial({ color: 0x8aa040 });
    const tuftI = new T.InstancedMesh(tuftG, tuftM, tufts.length); tuftI.frustumCulled = false; g.add(tuftI);
    tufts.forEach(([x, z, s], i) => { dm.position.set(x, H(x, z), z); dm.scale.set(s, s * (0.8 + (i % 5) * 0.12), s); dm.rotation.set(0, i, 0); dm.updateMatrix(); tuftI.setMatrixAt(i, dm.matrix); });
    // ===== CASAS DE TAIPA COM PALHA =====
    const wallM = lam(0xd9b98a), wallD = lam(0xb8946a), palhaM = lam(0xc9a55a), woodD = lam(0x6a4a2a);
    const mkHouse = (x, z) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = Math.atan2(-x, -z + 2); g.add(h);
      const wall = new T.Mesh(new T.BoxGeometry(4.4, 2.4, 3.6), wallM); wall.position.y = 1.2; h.add(wall); const base = new T.Mesh(new T.BoxGeometry(4.5, 0.3, 3.7), wallD); base.position.y = 0.15; h.add(base);
      const door = new T.Mesh(new T.BoxGeometry(0.95, 1.85, 0.08), woodD); door.position.set(-0.8, 0.95, 1.82); h.add(door);
      const win = new T.Mesh(new T.BoxGeometry(0.9, 0.7, 0.08), lam(0x2a1a10)); win.position.set(1.1, 1.4, 1.82); h.add(win); h.userData.win = win;
      const rf = new T.Mesh(new T.CylinderGeometry(0.01, 3.4, 2.2, 4, 1), palhaM); rf.rotation.y = Math.PI / 4; rf.scale.set(1.0, 1, 1.25); rf.position.set(0, 3.45, 0); h.add(rf);
      return h; };
    const houses = LEN_HOUSES.map(([x, z]) => mkHouse(x, z)); const more = LEN_MORE.map(([x, z]) => mkHouse(x, z));
    // varal de redes de pesca perto da praia
    const nets = new T.Group(); nets.position.set(-8, H(-8, 36), 36); g.add(nets); for (const x of [-3, 0, 3]) { const p = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 2.2, 5), woodD); p.position.set(x, 1.1, 0); nets.add(p); }
    const netT = cvs(128, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(60,50,30,.9)'; x.lineWidth = 2; for (let i = 0; i < w; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 10, h); x.stroke(); x.beginPath(); x.moveTo(i + 10, 0); x.lineTo(i, h); x.stroke(); } });
    const net = new T.Mesh(new T.PlaneGeometry(6, 1.4), new T.MeshBasicMaterial({ map: netT, transparent: true, side: T.DoubleSide })); net.position.set(0, 1.4, 0); nets.add(net);
    // ===== DUNA ANDANDO =====
    const creepM = lam(0xf2ead8); const creep = new T.Mesh(new T.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), creepM); creep.scale.set(14, 7, 11); g.add(creep);
    // ===== FOGUEIRA =====
    const fire = new T.Group(); fire.position.set(0, H(0, 2), 2); g.add(fire); for (let i = 0; i < 5; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.1, 6), lam(0x4a2a18)); l.rotation.set(Math.PI / 2, i * 1.25, 0.35); l.position.y = 0.12; fire.add(l); }
    const flame = new T.Mesh(new T.ConeGeometry(0.4, 1.1, 8), new T.MeshBasicMaterial({ color: 0xffa030 })); flame.position.y = 0.6; fire.add(flame); const fLight = new T.PointLight(0xff9a40, 0, 30, 1.4); fLight.position.y = 1.5; fire.add(fLight);
    // ===== FAROL =====
    const [FX, FZ] = LEN_FAROL; const fy = H(FX, FZ); const far = new T.Group(); far.position.set(FX, fy, FZ); g.add(far);
    const bandT = cvs(64, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#c8302a' : '#f6f2ea'; x.fillRect(0, i * h / 8, w, h / 8 + 1); } });
    const tower = new T.Mesh(new T.CylinderGeometry(1.45, 2.3, 33, 20, 1, true), new T.MeshLambertMaterial({ map: bandT })); tower.position.y = 16.5; far.add(tower);
    const plat = new T.Mesh(new T.CylinderGeometry(2.8, 2.8, 0.35, 24), lam(0x5a5a5a)); plat.position.y = 33.2; far.add(plat);
    for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; const r = new T.Mesh(new T.BoxGeometry(0.06, 1.0, 0.06), lam(0x2a2a2a)); r.position.set(Math.cos(a) * 2.7, 33.9, Math.sin(a) * 2.7); far.add(r); }
    const rail = new T.Mesh(new T.TorusGeometry(2.7, 0.05, 6, 40), lam(0x2a2a2a)); rail.rotation.x = Math.PI / 2; rail.position.y = 34.4; far.add(rail);
    const glassM = new T.MeshPhongMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.25, shininess: 100, side: T.DoubleSide, depthWrite: false });
    const lant = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 2.4, 16, 1, true), glassM); lant.position.y = 34.6; far.add(lant);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; const m = new T.Mesh(new T.BoxGeometry(0.07, 2.4, 0.07), lam(0x3a3a3a)); m.position.set(Math.cos(a) * 1.25, 34.6, Math.sin(a) * 1.25); far.add(m); }
    const cap = new T.Mesh(new T.ConeGeometry(1.55, 1.4, 16), lam(0xc8302a)); cap.position.y = 36.5; far.add(cap); const ball = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), lam(0x2a2a2a)); ball.position.y = 37.3; far.add(ball);
    // lente de Fresnel (anéis de vidro)
    const lens = new T.Group(); lens.position.y = 34.5; far.add(lens); const ringM = new T.MeshPhongMaterial({ color: 0xd8f0ff, emissive: 0x203040, transparent: true, opacity: 0.7, shininess: 120 });
    for (let i = 0; i < 7; i++) { const r = new T.Mesh(new T.TorusGeometry(0.62 - Math.abs(i - 3) * 0.06, 0.07, 6, 24), ringM); r.position.y = (i - 3) * 0.19; r.rotation.x = Math.PI / 2; lens.add(r); }
    const bull = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 1.4, 12), new T.MeshPhongMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.35 })); lens.add(bull);
    const lampFlame = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), new T.MeshBasicMaterial({ color: 0xffd27a })); lampFlame.scale.y = 1.6; lens.add(lampFlame);
    const lampLight = new T.PointLight(0xffd090, 0, 18, 1.5); lens.add(lampLight);
    const glowT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.3, 'rgba(255,240,190,.6)'); gr.addColorStop(1, 'rgba(255,230,160,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const glow = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); glow.position.y = 34.5; far.add(glow);
    const beamG = new T.ConeGeometry(9, 160, 20, 1, true); beamG.translate(0, -80, 0); beamG.rotateZ(Math.PI / 2);
    const beamM = new T.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: 0.18, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false });
    const beams = new T.Group(); beams.position.y = 34.5; far.add(beams); for (const a of [0, Math.PI]) { const b = new T.Mesh(beamG, beamM); b.rotation.y = a; beams.add(b); }
    // porta e janelinhas da torre (luz subindo)
    const fdoor = new T.Mesh(new T.BoxGeometry(0.1, 2.2, 1.2), woodD); fdoor.position.set(-2.25, 1.1, 0); far.add(fdoor);
    const wins = []; for (let i = 0; i < 6; i++) { const y = 4 + i * 5; const r = lp(2.3, 1.45, y / 33) + 0.02; const w = new T.Mesh(new T.BoxGeometry(0.1, 0.8, 0.5), new T.MeshBasicMaterial({ color: 0x1a1a22 })); w.position.set(-r * Math.cos(0.15 * i), y, r * Math.sin(0.15 * i)); w.rotation.y = -0.15 * i; far.add(w); wins.push([w, y]); }
    // ===== JANGADA =====
    const boat = new T.Group(); g.add(boat); const logM = lam(0xa07a4a);
    for (let i = 0; i < 6; i++) { const l = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 5.6, 8), logM); l.rotation.x = Math.PI / 2; l.position.set(-1.0 + i * 0.4, 0.1, 0); boat.add(l); }
    const bench = new T.Mesh(new T.BoxGeometry(1.8, 0.08, 0.5), woodD); bench.position.set(0, 0.55, -1.6); boat.add(bench); for (const sx of [-0.7, 0.7]) { const lg = new T.Mesh(new T.BoxGeometry(0.08, 0.4, 0.08), woodD); lg.position.set(sx, 0.35, -1.6); boat.add(lg); }
    const mast = new T.Mesh(new T.CylinderGeometry(0.07, 0.09, 6.2, 6), woodD); mast.position.set(0, 3.3, 1.2); boat.add(mast);
    const sailG = new T.BufferGeometry(); sailG.setFromPoints([new T.Vector3(0, 0.8, 0), new T.Vector3(0, 6.2, 0), new T.Vector3(0, 0.9, -3.4)]); sailG.computeVertexNormals();
    const sail = new T.Mesh(sailG, new T.MeshLambertMaterial({ color: 0xf2ead8, side: T.DoubleSide })); sail.position.set(0, 0.1, 1.2); boat.add(sail);
    const leme = new T.Mesh(new T.BoxGeometry(0.08, 1.0, 0.8), woodD); leme.position.set(0, -0.1, -3.0); boat.add(leme);
    // ===== NUVENS / CHUVA / ESTRELAS =====
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const clouds = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 260; sp.position.set(Math.cos(a) * r, 70 + R() * 50, Math.sin(a) * r); const s = 60 + R() * 70; sp.scale.set(s * 1.8, s * 0.6, 1); g.add(sp); clouds.push(sp); }
    const NR = 3000; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1500 * 3); for (let i = 0; i < 1500; i++) { const a = R() * Math.PI * 2, e = 0.08 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cSand = new T.Color(0xf4efe2), cWet = new T.Color(0xcdbf9c), cBed = new T.Color(0x8fd2c8), cRest = new T.Color(0x9aa85a), cDry = new T.Color(0xc8b880), cPlaza = new T.Color(0xe2d2a8), cBeach = new T.Color(0xeadfc4);
    g.userData.houses = houses; g.userData.boat = boat; g.userData.farol = far;

    return { bg: 0xd8ecf8, fog: [0xd8ecf8, 160, 700], hemi: [0xffffff, 0xb0a080, 1.05], sun: [0xfff4e0, 1.1, [60, 80, 30]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const top = st ? 0x2a3038 : ni ? 0x050a1e : du ? 0x3a2a6a : da ? 0x6a5a9a : 0x2a7ed6, hor = st ? 0x4a5058 : ni ? 0x141a3a : du ? 0xff8a3a : da ? 0xffb070 : 0xd8ecf8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x40464e, 30, 220] : ni ? [0x141a3a, 90, 650] : du ? [0xe8905a, 140, 700] : da ? [0xf0b080, 130, 700] : [0xd8ecf8, 160, 700];
        this.hemi = st ? [0x9aa4b0, 0x2a2a28, 0.6] : ni ? [0x6a80c8, 0x101828, 0.45] : du ? [0xffc090, 0x4a3050, 0.9] : da ? [0xffd0a8, 0x5a4050, 0.9] : [0xffffff, 0xb0a080, 1.05];
        this.sun = st ? [0xc8d0d8, 0.2, [20, 60, -40]] : ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xff9a50, 0.95, [-90, 18, 40]] : da ? [0xffb070, 0.85, [90, 15, 40]] : [0xfff4e0, 1.0, [60, 80, 30]];
        const lw = LEN_LVL(p.lag ?? 1), dry = p.dry || 0;
        const key = [lw.toFixed(2), dry.toFixed(2)].join('|');
        if (g.userData.key !== key) { g.userData.key = key;
          for (const gr of grounds) { const ca = gr.G.attributes.color; gr.info.forEach(([x, z, y, k, n], i) => { let c;
            if (k === 1) c = cPlaza.clone(); else if (k === 3) c = cRest.clone().lerp(cDry, dry).lerp(cSand, ss(cl((Math.hypot(x * 0.8, z - 8) - 30) / 14)));
            else if (z > 40) c = cBeach.clone(); else if (z < -20 && y < lw + 0.05) c = cBed.clone(); else if (z < -20 && y < LEN_LVL(1) + 0.1) c = cWet.clone().lerp(cSand, cl((y - lw) / 1.5)); else c = cSand.clone();
            c.multiplyScalar(0.92 + n * 0.12); ca.setXYZ(i, c.r, c.g, c.b); }); ca.needsUpdate = true; }
          tuftM.color.set(0x8aa040).lerp(new T.Color(0xc8b070), dry); }
        lagW.position.y = lw; lagW.visible = (p.lag ?? 1) > 0.02;
        lagM.color.set(st || ni ? 0x1a4a6a : 0x29b6c8);
        // mar
        const A = p.waves ?? 0.25; const a = SG.attributes.position.array; for (let i = 0; i < a.length; i += 3) a[i + 1] = -0.25 + LEN_WAVE(seaBase[i], seaBase[i + 2], t, A) * cl((seaBase[i + 2] - 50) / 25);
        SG.attributes.position.needsUpdate = true; SG.computeVertexNormals(); seaM.color.set(st ? 0x1f3a4a : ni ? 0x0e2a46 : 0x1f7fae);
        foam.position.set(0, 0.02 + Math.sin(t * 1.2) * 0.1, 58 + Math.sin(t * 0.9) * 1.2); foam.material.opacity = st ? 0.9 : 0.6;
        // casas
        more.forEach(h => h.visible = !!p.more); houses[0].visible = !p.moved;
        [...houses, ...more].forEach(h => h.userData.win.material.color.set(ni || st || p.lamp ? 0xffd07a : 0x2a1a10));
        const cr = p.creep || 0; creep.visible = cr > 0.01; creep.position.set(-14, H(-14, -9) - 1.5, lp(-34, -12, cr)); creep.scale.set(10, lp(5, 6.5, cr), 8);
        const fi = p.fire || 0; fire.visible = fi > 0; flame.scale.set(1, (0.8 + 0.25 * Math.sin(t * 13)) * fi, 1); fLight.intensity = fi * (ni || du ? 6 : 1.5) * (0.85 + 0.15 * Math.sin(t * 11));
        // farol
        const l2 = p.lamp2 || 0; lampFlame.visible = l2 > 0.01; lampFlame.scale.set(l2, 1.6 * l2 * (0.9 + 0.1 * Math.sin(t * 17)), l2); lampLight.intensity = l2 * 5;
        const bm = p.beam || 0; beams.visible = bm > 0.01; beams.rotation.y = p.rot || 0; beamM.opacity = 0.2 * bm * (st ? 1.3 : 1);
        glow.visible = l2 > 0.01 || bm > 0.01; const gs = 2 + 10 * bm * (0.6 + 0.4 * Math.abs(Math.cos(p.rot || 0))); glow.scale.set(gs, gs, 1); glow.material.opacity = Math.max(l2 * 0.6, bm);
        const cb = p.climb; wins.forEach(([w, y]) => w.material.color.set(cb !== undefined && Math.abs(y - (2 + cb * 31)) < 3 ? 0xffc870 : 0x1a1a22));
        // jangada
        const Bt = p.boat; boat.visible = !!Bt; if (Bt) { const Aw = Bt.A ?? A; const by = LEN_BOATY(Bt.x, Bt.z, t, Aw) - 0.35; const dx = LEN_WAVE(Bt.x + 1, Bt.z, t, Aw) - LEN_WAVE(Bt.x - 1, Bt.z, t, Aw), dz = LEN_WAVE(Bt.x, Bt.z + 2.5, t, Aw) - LEN_WAVE(Bt.x, Bt.z - 2.5, t, Aw);
          boat.position.set(Bt.x, Bt.beach ? H(Bt.x, Bt.z) + 0.1 : by, Bt.z); boat.rotation.set(Bt.beach ? 0 : -dz * 0.2, Bt.ry || 0, Bt.beach ? 0.05 : dx * 0.45); sail.visible = (Bt.sail ?? 1) > 0.05; sail.scale.set(1, Bt.sail ?? 1, Bt.sail ?? 1); }
        clouds.forEach((c, i) => { c.material.color.set(st ? 0x3a3e46 : ni ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st ? 0.95 : (i % 3 === 0 ? 0.7 : 0); });
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0]; rp[i * 3 + 1] = y + (p.rainAt ? p.rainAt[2] || 0 : 0); rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; rain.position.set(p.rainAt ? p.rainAt[0] : 0, 0, p.rainAt ? p.rainAt[1] : 0); }
        stars.visible = (ni && !st) || !!p.stars;
      } };
  });
}
