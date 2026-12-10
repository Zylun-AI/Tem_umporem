// Cenário "taiga": vila de casas de tronco em estacas na beira de um rio enorme da Sibéria (longo "na Sibéria").
//  - CHÃO: platô da vila y≈0 em z −34..8; barranco desce de z=8 (y 0) até z=16 (y −3,4) = leito do rio. Rio corre ao longo de x (pra +x), largura z 16..92.
//    Margem de lá z>92 (sobe, floresta). CURVA DO URSO: uma ponta de terra da margem de lá entra no rio em x 56..92 (z>50) → o rio fica estreito (z 16..50) ali.
//    MORRO (lugar alto): centro TAI_HILL (−46,·,−44), topo y≈11, clareira no topo. Altura: TAI_H(x,z) (também em c.ENV.taiga.g.userData.H).
//  - VILA: rua de neve ao longo de x em z≈−4. Casas em TAI_HOUSES ([x,z,ry], porta pra +z se ry=0, pra −z se ry=PI); em estacas: assoalho em y=0,9, casa 6 x 3 x 5.
//    Galpão (curral do Floco) TAI_SHED (16,·,−16), porta pra +z. Escadinha de 3 degraus na frente de cada porta.
//  - RIO: p.ice 0..1 gelo inteiro (y −2,5, dá pra andar). p.water = altura da água (padrão −2,6; 0 = chão da vila; 0,9 = assoalho das casas).
//    p.floes 0..1 blocos de gelo descendo o rio (pra +x), p.speed (m/s, padrão 2,5). p.jam 0..1 barragem de gelo empilhada na Curva do Urso (x 58..74);
//    p.burst 0..1 a barragem estourando (blocos descem e somem). p.ash 0..1 faixas pretas de cinza no gelo da curva (x 52..86, z 18..48).
//    p.hole buraco de pesca no gelo em TAI_HOLE (−8,·,26).
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'polar' (meio-dia azul do inverno)|'frost' (neblina de gelo, −50)|'storm' (nevasca)|'summer' (= day com tudo verde)
//    p.snow 0..1 (padrão 1; 0 = verão), p.green (folhas dos lariços: 0 pelado, 1 verde), p.gold lariços amarelos (outono), p.snowfall, p.wind,
//    p.aurora, p.stars, p.lamp janelas acesas, p.smoke fumaça nas chaminés, p.more casas extras, p.garden canteiros da horta (verão),
//    p.deer {x,z,n,r,ry,walk,s} renas; p.sled {x,z,ry} trenó; p.lights n lanternas subindo o morro (lista de [x,z]).
// Câmera: na vila y>1,5; não entre nas casas; no rio, com gelo, y > −1; com água fique acima de p.water+0,5.
export const TAI_HOUSES = [[-30, -12, 0], [-18, -12, 0], [-6, -12, 0], [6, -12, 0], [28, -12, 0], [-24, 2, 0], [-12, 2, 0], [0, 2, 0], [12, 2, 0], [24, 2, 0]];
export const TAI_MORE = [[-36, 2, 0], [36, 2, 0], [40, -12, 0], [-42, -12, 0]];
export const TAI_SHED = [16, -16];
export const TAI_HILL = [-46, -44];
export const TAI_HOLE = [-8, 26];
export const TAI_CURVE = [66, 33];
const ss = (k) => k * k * (3 - 2 * k);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a, b, t) => a + (b - a) * t;
const spit = (x, z) => { const k = ss(cl((x - 56) / 10)) * ss(cl((92 - x) / 10)); return z > lp(92, 50, k); };
export const TAI_H = (x, z) => {
  let h = Math.sin(x * 0.13) * Math.cos(z * 0.11) * 0.18;
  const bed = -3.4;
  if (z > 8) h = lp(h, bed, ss(cl((z - 8) / 8)));
  const far = z > 92 || spit(x, z);
  if (far) { const zz = z > 92 ? z - 92 : 6; h = lp(bed, 1.5 + Math.min(zz, 40) * 0.25, ss(cl(zz / 7))); if (z <= 92) h = lp(bed, 1.2, ss(cl((z - lp(92, 50, ss(cl((x - 56) / 10)) * ss(cl((92 - x) / 10)))) / 5))); }
  const dh = Math.hypot(x - TAI_HILL[0], (z - TAI_HILL[1]) * 0.8); if (dh < 34 && z < 6) h += 11 * ss(cl((34 - dh) / 24));
  if (z < -34) h += (-34 - z) * 0.08;
  return h;
};
export function taigaEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky } = U;
  const T = THREE; const H = TAI_H;
  const merge = (list) => { const P = [], N = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return G; };
  mkEnv('taiga', (g) => {
    const R = rng(2222); const skyM = sky(g); g.userData.H = H;
    const dm = new T.Object3D();
    // ===== TERRENO =====
    const cSnow = new T.Color(0xf2f6fa), cSnow2 = new T.Color(0xdce6f0), cGrass = new T.Color(0x6a8a3a), cMud = new T.Color(0x6a5a44), cRoad = new T.Color(0xcfd6de), cBank = new T.Color(0x8a7a66);
    const G0 = new T.PlaneGeometry(420, 300, 200, 150); G0.rotateX(-Math.PI / 2); G0.translate(0, 0, 20); const pos = G0.attributes.position; const col = new Float32Array(pos.count * 3); const info = [];
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); const y = H(x, z); pos.setY(i, y); const n = 0.9 + (Math.sin(x * 1.7) * Math.cos(z * 1.3) + 1) * 0.05;
      let kind = 0; if (Math.abs(z + 4) < 2.2 && Math.abs(x) < 50) kind = 1; else if (z > 8 && y < -0.6) kind = 2; info.push([i, x, z, y, n, kind]); }
    G0.setAttribute('color', new T.BufferAttribute(col, 3)); G0.computeVertexNormals(); const ground = new T.Mesh(G0, new T.MeshLambertMaterial({ vertexColors: true })); g.add(ground);
    const farG = new T.Mesh(new T.PlaneGeometry(1600, 1600), lam(0xe8eef4)); farG.rotation.x = -Math.PI / 2; farG.position.y = -4; g.add(farG);
    const paint = (snow, mud) => { for (const [i, x, z, y, n, kind] of info) { let c = cGrass.clone().lerp(cSnow, snow); if (snow > 0.5 && (Math.sin(x * 0.4 + z * 0.3) > 0.6)) c.lerp(cSnow2, 0.5);
        if (kind === 1) c = c.clone().lerp(snow > 0.5 ? cRoad : cMud, 0.7); if (kind === 2) c = cBank.clone().lerp(cSnow, snow * 0.7);
        if (mud > 0 && z > -14 && z < 16 && x > -50 && x < 50 && y < 0.6) c.lerp(new T.Color(0x5a5044), mud * 0.75);
        c.multiplyScalar(n); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; } G0.attributes.color.needsUpdate = true; farG.material.color.set(cGrass.clone().lerp(cSnow, snow).multiplyScalar(0.92)); };
    // ===== RIO: água, gelo, blocos, barragem, cinza =====
    const waterM = new T.MeshPhongMaterial({ color: 0x3a5a6a, emissive: 0x08141a, specular: 0x8899aa, shininess: 50, transparent: true, opacity: 0.94 });
    const water = new T.Mesh(new T.PlaneGeometry(900, 140), waterM); water.rotation.x = -Math.PI / 2; water.position.set(0, -2.6, 54); g.add(water);
    const iceT = cvs(512, 512, (x, w, h) => { x.fillStyle = '#e8f0f6'; x.fillRect(0, 0, w, h); const r = rng(7); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${150 + r() * 60},${190 + r() * 40},${215 + r() * 30},${0.12 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * w, r() * h, 10 + r() * 60, 4 + r() * 18, r() * 3, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(120,150,175,0.5)'; x.lineWidth = 1.5; for (let i = 0; i < 30; i++) { x.beginPath(); let px = r() * w, py = r() * h; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 80; py += (r() - 0.5) * 80; x.lineTo(px, py); } x.stroke(); } });
    iceT.wrapS = iceT.wrapT = T.RepeatWrapping; iceT.repeat.set(20, 3);
    const iceM = new T.MeshLambertMaterial({ map: iceT }); const ice = new T.Mesh(new T.PlaneGeometry(900, 140), iceM); ice.rotation.x = -Math.PI / 2; ice.position.set(0, -2.5, 54); g.add(ice);
    const hole = new T.Mesh(new T.CircleGeometry(0.55, 18), new T.MeshBasicMaterial({ color: 0x102030 })); hole.rotation.x = -Math.PI / 2; hole.position.set(TAI_HOLE[0], -2.47, TAI_HOLE[1]); g.add(hole);
    const holeRim = new T.Mesh(new T.TorusGeometry(0.6, 0.12, 6, 18), lam(0xffffff)); holeRim.rotation.x = -Math.PI / 2; holeRim.position.set(TAI_HOLE[0], -2.45, TAI_HOLE[1]); g.add(holeRim);
    const ashT = cvs(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rng(9); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(30,28,26,${0.25 + r() * 0.5})`; x.beginPath(); x.arc(r() * w, h * 0.5 + (r() - 0.5) * h * (0.3 + r() * 0.7), 2 + r() * 6, 0, 7); x.fill(); } });
    const ashM = new T.MeshBasicMaterial({ map: ashT, transparent: true, opacity: 0, depthWrite: false }); const ashes = [];
    for (let k = 0; k < 9; k++) { const m = new T.Mesh(new T.PlaneGeometry(36, 2.6), ashM); m.rotation.x = -Math.PI / 2; m.position.set(69 + Math.sin(k) * 2, -2.47, 19.5 + k * 3.3); g.add(m); ashes.push(m); }
    // blocos de gelo soltos (descendo o rio)
    const NF = 260; const floeG = new T.BoxGeometry(1, 0.5, 1); const floeM = new T.MeshLambertMaterial({ color: 0xe6eef4 }); const floes = new T.InstancedMesh(floeG, floeM, NF); floes.frustumCulled = false; g.add(floes);
    const fs = []; for (let i = 0; i < NF; i++) fs.push({ x: R() * 400 - 200, z: 19 + R() * 70, s: 1.2 + R() * 3.2, sz: 1 + R() * 2.6, r: R() * 6, v: 0.8 + R() * 0.4, ph: R() * 6 });
    // barragem de gelo (Curva do Urso)
    const NJ = 170; const jam = new T.InstancedMesh(new T.BoxGeometry(1, 0.6, 1), new T.MeshLambertMaterial({ color: 0xdce8f0 }), NJ); jam.frustumCulled = false; g.add(jam);
    const js = []; for (let i = 0; i < NJ; i++) { const z = 17 + R() * 33; const x = 58 + R() * 16; js.push({ x, z, s: 1.5 + R() * 2.8, sz: 1 + R() * 2.2, rx: (R() - 0.5) * 1.6, rz: (R() - 0.5) * 1.4, ry: R() * 6, k: R(), h: R() }); }
    // ===== ÁRVORES (abeto escuro + lariço) =====
    const spruceG = merge([new T.ConeGeometry(1.9, 3.2, 7).translate(0, 2.6, 0), new T.ConeGeometry(1.45, 2.8, 7).translate(0, 4.4, 0), new T.ConeGeometry(0.95, 2.4, 7).translate(0, 6.0, 0)]);
    const capG = merge([new T.ConeGeometry(1.0, 1.0, 7).translate(0, 4.75, 0), new T.ConeGeometry(0.62, 0.9, 7).translate(0, 6.6, 0), new T.ConeGeometry(1.3, 0.8, 7).translate(0, 3.1, 0)]);
    const trunkG = new T.CylinderGeometry(0.16, 0.26, 7.6, 6).translate(0, 3.8, 0);
    const larchG = merge([new T.ConeGeometry(1.6, 4.6, 6).translate(0, 4.4, 0), new T.ConeGeometry(1.0, 2.6, 6).translate(0, 6.6, 0)]);
    const branchG = merge([0, 1, 2, 3, 4, 5].map(k => new T.CylinderGeometry(0.03, 0.05, 2.2, 4).rotateZ(1.2).translate(0.9, 3 + k * 0.7, 0).rotateY(k * 1.9)));
    const spr = [], lar = [];
    const vil = (x, z) => x > -52 && x < 52 && z > -24 && z < 8;
    const free = (x, z) => { if (vil(x, z)) return false; if (z > 9 && z < 93 && !spit(x, z)) return false; if (spit(x, z) && z < 54) return false; const dh = Math.hypot(x - TAI_HILL[0], z - TAI_HILL[1]); if (dh < 8) return false; if (Math.abs(x - 24) < 3 && z < -20 && z > -60) return false; return true; };
    for (let i = 0; i < 30000 && spr.length + lar.length < 2600; i++) { const x = (R() - 0.5) * 400, z = -120 + R() * 280; if (!free(x, z)) continue; const it = [x, z, 0.75 + R() * 0.7, R() * 6]; (R() < 0.42 ? lar : spr).push(it); }
    const put = (im, list, k = 1, dy = 0) => { list.forEach(([x, z, s, r], i) => { dm.position.set(x, H(x, z) - 0.2 + dy, z); dm.scale.setScalar(s * k + 1e-4); dm.rotation.set(0, r, 0); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; };
    const inst = (geo, mat, list) => { const im = new T.InstancedMesh(geo, mat, Math.max(1, list.length)); im.frustumCulled = false; g.add(im); put(im, list); return im; };
    const sprM = lam(0x24452e), capM = lam(0xf4f8fb), trM = lam(0x4a3a2c), larM = lam(0x6a9a3a);
    inst(spruceG, sprM, spr); const caps = inst(capG, capM, spr); inst(trunkG, trM, spr); inst(trunkG, trM, lar); inst(branchG, trM, lar); const larIm = inst(larchG, larM, lar); const larCaps = inst(capG, capM, lar);
    // ===== CASAS DE TRONCO =====
    const logT = cvs(128, 128, (x, w, h) => { for (let i = 0; i < 8; i++) { const gr = x.createLinearGradient(0, i * 16, 0, i * 16 + 16); gr.addColorStop(0, '#8a5a34'); gr.addColorStop(0.5, '#a8743f'); gr.addColorStop(1, '#5a3a20'); x.fillStyle = gr; x.fillRect(0, i * 16, w, 16); } });
    logT.wrapS = logT.wrapT = T.RepeatWrapping;
    const winMs = []; const smokes = []; const roofMs = [];
    const puffT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const trimCols = [0x2a6ab0, 0x2a8a5a, 0xc0392b, 0x2a6ab0, 0xe0a020];
    const mkHouse = ([x, z, ry], i, shed) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = ry; g.add(h); const W = shed ? 5 : 6, D = shed ? 4 : 5, F = shed ? 0.25 : 0.9;
      if (!shed) for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) { const s = new T.Mesh(new T.CylinderGeometry(0.14, 0.16, F + 0.4, 6), lam(0x5a4a3a)); s.position.set(sx * (W / 2 - 0.3), (F - 0.4) / 2, sz * (D / 2 - 0.3)); h.add(s); }
      const lt = logT.clone(); lt.needsUpdate = true; lt.repeat.set(W / 2, 3); const wm = new T.MeshLambertMaterial({ map: lt });
      const w = new T.Mesh(new T.BoxGeometry(W, 2.8, D), wm); w.position.y = F + 1.4; h.add(w);
      const fl = new T.Mesh(new T.BoxGeometry(W + 0.2, 0.18, D + 0.2), lam(0x5a3a20)); fl.position.y = F; h.add(fl);
      const rm = lam(0x3a4a5a); roofMs.push(rm); for (const sx of [-1, 1]) { const r = new T.Mesh(new T.BoxGeometry(W / 2 + 0.7, 0.16, D + 0.8), rm); r.position.set(sx * (W / 4 + 0.1), F + 3.6, 0); r.rotation.z = -sx * 0.62; h.add(r); }
      const gab = new T.Mesh(new T.CylinderGeometry(0.01, W / 2 * 1.02, 1.0, 3, 1), wm); gab.rotation.set(Math.PI / 2, 0, 0); gab.scale.set(1, D * 0.98, 1.05); gab.position.y = F + 3.25; h.add(gab); gab.visible = false;
      for (const sz of [-1, 1]) { const tri = new T.Shape(); tri.moveTo(-W / 2, 0); tri.lineTo(W / 2, 0); tri.lineTo(0, 1.25); tri.lineTo(-W / 2, 0); const tg = new T.Mesh(new T.ShapeGeometry(tri), wm); tg.position.set(0, F + 2.8, sz * D / 2 * 1.001); if (sz < 0) tg.rotation.y = Math.PI; h.add(tg); }
      const tc = trimCols[i % trimCols.length];
      const door = new T.Mesh(new T.BoxGeometry(1.0, 2.0, 0.08), lam(tc)); door.position.set(shed ? 0 : -1.4, F + 1.0, D / 2 + 0.04); h.add(door);
      if (shed) { door.scale.set(2.2, 1.1, 1); door.position.y = F + 1.1; }
      if (!shed) { for (let k = 0; k < 3; k++) { const st = new T.Mesh(new T.BoxGeometry(1.2, 0.12, 0.4), lam(0x6a4a2a)); st.position.set(-1.4, F - 0.3 * (k + 1) + 0.05, D / 2 + 0.25 + k * 0.38); h.add(st); }
        const win = new T.MeshBasicMaterial({ color: 0x2a3a4a }); winMs.push(win); const wv = new T.Mesh(new T.BoxGeometry(1.1, 0.9, 0.08), win); wv.position.set(1.2, F + 1.6, D / 2 + 0.03); h.add(wv);
        const fr = new T.Mesh(new T.BoxGeometry(1.4, 1.2, 0.05), lam(tc)); fr.position.set(1.2, F + 1.6, D / 2 + 0.01); h.add(fr);
        const ch = new T.Mesh(new T.BoxGeometry(0.6, 1.6, 0.6), lam(0x9a8a7a)); ch.position.set(0.6, F + 4.0, -0.6); h.add(ch);
        const sp = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xdddddd, transparent: true, opacity: 0, depthWrite: false })); sp.scale.set(2.4, 2.4, 1); h.add(sp); smokes.push(sp); }
      return h; };
    const houses = TAI_HOUSES.map((q, i) => mkHouse(q, i)); const more = TAI_MORE.map((q, i) => mkHouse(q, i + 3)); mkHouse([TAI_SHED[0], TAI_SHED[1], 0], 4, true);
    // cerquinha + pilha de lenha atrás das casas
    for (const [x, z] of [[-24, -17], [-0, -17], [-12, -17]]) { for (let k = 0; k < 4; k++) { const lg = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 2.6, 7), lam(0x8a6a4a)); lg.rotation.z = Math.PI / 2; lg.position.set(x, H(x, z) + 0.25 + k * 0.42, z + (k % 2) * 0.2); g.add(lg); } }
    // horta (verão)
    const garden = new T.Group(); g.add(garden); for (let k = 0; k < 6; k++) { const x = -20 + k * 7, z = -20; const b = new T.Mesh(new T.BoxGeometry(5, 0.35, 2.2), lam(0x5a3a22)); b.position.set(x, H(x, z) + 0.18, z); garden.add(b);
      for (let j = 0; j < 5; j++) { const pl = new T.Mesh(new T.IcosahedronGeometry(0.4, 0), lam(0x4aa03a)); pl.position.set(x - 2 + j, H(x, z) + 0.55, z); garden.add(pl); } }
    // clareira do morro: mastro com bandeira
    const [hx, hz] = TAI_HILL; const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 6, 6), lam(0x777777)); pole.position.set(hx + 3, H(hx + 3, hz) + 3, hz); g.add(pole);
    const flag = new T.Mesh(new T.PlaneGeometry(1.8, 1.1), new T.MeshLambertMaterial({ color: 0xd62828, side: T.DoubleSide })); flag.position.set(hx + 3.9, H(hx + 3, hz) + 5.4, hz); g.add(flag);
    // ===== RENAS =====
    const mkDeer = () => { const d = new T.Group(); const fur = lam(0x8a7a66), lt = lam(0xe8e0d0), dk = lam(0x3a3028);
      const body = new T.Mesh(new T.CapsuleGeometry(0.32, 0.9, 4, 8), fur); body.rotation.x = Math.PI / 2; body.position.y = 1.05; d.add(body);
      const belly = new T.Mesh(new T.CapsuleGeometry(0.26, 0.7, 4, 8), lt); belly.rotation.x = Math.PI / 2; belly.position.set(0, 0.95, 0.05); d.add(belly);
      const neck = new T.Mesh(new T.CylinderGeometry(0.15, 0.22, 0.65, 7), lt); neck.position.set(0, 1.45, 0.62); neck.rotation.x = 0.6; d.add(neck);
      const head = new T.Mesh(new T.BoxGeometry(0.26, 0.26, 0.5), fur); head.position.set(0, 1.75, 0.9); d.add(head);
      const nose = new T.Mesh(new T.SphereGeometry(0.07, 6, 4), dk); nose.position.set(0, 1.72, 1.16); d.add(nose);
      for (const sx of [-1, 1]) { const eye = new T.Mesh(new T.SphereGeometry(0.035, 5, 4), new T.MeshBasicMaterial({ color: 0x111111 })); eye.position.set(sx * 0.13, 1.82, 0.98); d.add(eye);
        const ant = new T.Group(); ant.position.set(sx * 0.1, 1.9, 0.8); d.add(ant); const a1 = new T.Mesh(new T.CylinderGeometry(0.025, 0.035, 0.7, 4), lam(0xd8c8a8)); a1.position.set(sx * 0.12, 0.3, -0.1); a1.rotation.z = -sx * 0.4; a1.rotation.x = -0.3; ant.add(a1);
        const a2 = new T.Mesh(new T.CylinderGeometry(0.02, 0.03, 0.4, 4), lam(0xd8c8a8)); a2.position.set(sx * 0.3, 0.55, 0.05); a2.rotation.x = 0.6; ant.add(a2); const a3 = a2.clone(); a3.position.set(sx * 0.34, 0.65, -0.3); a3.rotation.x = -0.5; ant.add(a3); d.userData.ant = (d.userData.ant || []).concat(ant); }
      const tail = new T.Mesh(new T.SphereGeometry(0.1, 6, 4), lt); tail.position.set(0, 1.15, -0.72); d.add(tail);
      const legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const pv = new T.Group(); pv.position.set(sx * 0.17, 0.95, sz * 0.45); d.add(pv); const lg = new T.Mesh(new T.CylinderGeometry(0.06, 0.05, 0.95, 5), fur); lg.position.y = -0.47; pv.add(lg); const hf = new T.Mesh(new T.BoxGeometry(0.12, 0.08, 0.14), dk); hf.position.y = -0.92; pv.add(hf); legs.push(pv); }
      d.userData.legs = legs; g.add(d); return d; };
    const deer = []; for (let i = 0; i < 9; i++) deer.push(mkDeer());
    // ===== TRENÓ =====
    const sled = new T.Group(); g.add(sled); { const wd = lam(0x8a5a34); const bed = new T.Mesh(new T.BoxGeometry(1.0, 0.12, 2.0), wd); bed.position.y = 0.45; sled.add(bed);
      for (const sx of [-1, 1]) { const run = new T.Mesh(new T.BoxGeometry(0.08, 0.08, 2.4), lam(0x3a2a1a)); run.position.set(sx * 0.45, 0.06, 0.1); sled.add(run); const tip = new T.Mesh(new T.BoxGeometry(0.08, 0.08, 0.5), lam(0x3a2a1a)); tip.position.set(sx * 0.45, 0.22, 1.4); tip.rotation.x = -0.8; sled.add(tip);
        for (const z of [-0.7, 0.7]) { const p = new T.Mesh(new T.BoxGeometry(0.06, 0.4, 0.06), wd); p.position.set(sx * 0.42, 0.25, z); sled.add(p); } }
      const load = new T.Mesh(new T.BoxGeometry(0.8, 0.4, 1.2), lam(0x5a6a7a)); load.position.y = 0.7; sled.add(load); }
    // ===== LANTERNAS (subida do morro) =====
    const lightM = new T.MeshBasicMaterial({ color: 0xffd27a }); const lights = []; for (let i = 0; i < 40; i++) { const m = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), lightM); g.add(m); lights.push(m); }
    const glowT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 1, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,140,0.9)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const glows = lights.map(() => { const s = new T.Sprite(new T.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.set(1.6, 1.6, 1); g.add(s); return s; });
    // ===== NEVE CAINDO / ESTRELAS / AURORA / NUVENS =====
    const NS = 3500; const sp = new Float32Array(NS * 3); const ssd = []; for (let i = 0; i < NS; i++) ssd.push([R() * 120 - 60, R() * 30, R() * 120 - 60, R()]);
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const snowP = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0.9 })); snowP.frustumCulled = false; g.add(snowP);
    const stp = new Float32Array(1800 * 3); for (let i = 0; i < 1800; i++) { const a = R() * Math.PI * 2, e = 0.08 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); g.add(stars);
    const au = cvs(512, 256, (x, w, h) => { const gr = x.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(90,255,170,0.0)'); gr.addColorStop(0.3, 'rgba(90,255,170,0.7)'); gr.addColorStop(0.7, 'rgba(120,200,255,0.25)'); gr.addColorStop(1, 'rgba(160,90,255,0.0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const aur = []; for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.PlaneGeometry(520, 150, 50, 1), new T.MeshBasicMaterial({ map: au, transparent: true, opacity: 0.6, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); m.position.set(-120 + i * 80, 150 + i * 18, 330 + i * 30); m.rotation.y = Math.PI; g.add(m); aur.push(m); }
    const clouds = []; for (let i = 0; i < 30; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 160 + R() * 240; s.position.set(Math.cos(a) * r, 80 + R() * 50, Math.sin(a) * r); const k = 60 + R() * 60; s.scale.set(k * 1.8, k * 0.5, 1); g.add(s); clouds.push(s); }
    g.userData.houses = houses;
    return { bg: 0xdfe9f2, fog: [0xdfe9f2, 120, 620], hemi: [0xffffff, 0x9aa8b8, 1.0], sun: [0xfff0dc, 0.9, [60, 40, 80]],
      apply(p, t) {
        const tod = p.tod || 'day'; const su = tod === 'summer', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', po = tod === 'polar', fr = tod === 'frost', st = tod === 'storm';
        const top = st ? 0x4a5462 : ni ? 0x040818 : po ? 0x1a2a5a : fr ? 0xb8c4d0 : du ? 0x3a3a7a : da ? 0x5a6aa8 : su ? 0x3a86d8 : 0x5a96d8;
        const hor = st ? 0x9aa4b0 : ni ? 0x101a3a : po ? 0x6a7aa8 : fr ? 0xe8eef4 : du ? 0xff9a6a : da ? 0xffc0a0 : su ? 0xd8ecf8 : 0xe8f0f6;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0xb8c2cc, 10, 120] : fr ? [0xe8eef4, 12, 140] : ni ? [0x101a3a, 90, 560] : po ? [0x6a7aa8, 70, 480] : du ? [0xe8a080, 120, 620] : da ? [0xf0c0a8, 120, 620] : [hor, 140, 650];
        this.hemi = st ? [0xdde4ee, 0x7a8494, 0.95] : ni ? [0x7088d0, 0x182030, 0.55] : po ? [0x8aa0e0, 0x3a4060, 0.75] : fr ? [0xffffff, 0xaab4c0, 0.95] : du ? [0xffc8a8, 0x5a4a6a, 0.9] : da ? [0xffd8c0, 0x6a5a7a, 0.9] : [0xffffff, 0x9aa8b8, 1.0];
        this.sun = st ? [0xd8e0e8, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 40]] : po ? [0xa8b8ff, 0.3, [80, 10, 120]] : fr ? [0xfff4e8, 0.4, [60, 20, 80]] : du ? [0xff9a60, 0.9, [-90, 14, 60]] : da ? [0xffb080, 0.8, [90, 12, 60]] : [0xfff0dc, 0.95, [60, 50, 80]];
        const snow = p.snow ?? (su ? 0 : 1), mud = p.mud || 0, green = p.green ?? (su ? 1 : 0), gold = p.gold || 0;
        const key = [snow, mud].map(v => (+v).toFixed(2)).join('|'); if (g.userData.key !== key) { g.userData.key = key; paint(snow, mud); put(caps, spr, snow > 0.5 ? 1 : 0); }
        larM.color.set(new T.Color(0x7aa84a).lerp(new T.Color(0xe8b030), gold)); put(larIm, lar, Math.max(green, gold) > 0.05 ? 1 : 0); put(larCaps, lar, snow > 0.5 && green < 0.05 ? 0.7 : 0, 0);
        roofMs.forEach(m => m.color.set(snow > 0.5 ? 0xeef2f6 : 0x3a4a5a)); garden.visible = !!p.garden;
        // rio
        const iceV = p.ice ?? 1; const wy = p.water ?? -2.6; water.position.y = wy; ice.visible = iceV > 0.5; iceM.color.set(new T.Color(0xffffff).lerp(new T.Color(0x9ab0c0), cl(1 - iceV) * 2));
        waterM.color.set(p.muddy ? 0x5a5040 : 0x3a5a6a); hole.visible = holeRim.visible = !!p.hole && iceV > 0.5;
        ashM.opacity = (p.ash || 0) * (iceV > 0.5 ? 1 : 0.6) * 0.95; ashes.forEach((m, k) => { m.visible = (p.ash || 0) > k / 9 * 0.99; m.position.y = iceV > 0.5 ? -2.47 : wy + 0.3; });
        const fv = p.floes || 0, spd = p.speed ?? 2.5; const jv = p.jam || 0, bv = p.burst || 0;
        fs.forEach((f, i) => { let x = ((f.x + t * spd * f.v + 200) % 400 + 400) % 400 - 200; let on = i / NF < fv; if (jv > 0.05 && bv < 0.5 && x > 50) { x = 50 - ((i * 7.3) % 30) * jv; }
          if (spit(x, f.z) || (x > 50 && x < 96 && f.z > 50)) on = false; const s = on ? 1 : 0;
          dm.position.set(x, wy + 0.05 + Math.sin(t * 1.3 + f.ph) * 0.04, f.z); dm.rotation.set(Math.sin(t + f.ph) * 0.04, f.r + t * 0.03 * (f.v - 1), 0); dm.scale.set(f.s * s + 1e-4, (0.4 + f.s * 0.1) * s + 1e-4, f.sz * s + 1e-4); dm.updateMatrix(); floes.setMatrixAt(i, dm.matrix); });
        floes.instanceMatrix.needsUpdate = true;
        js.forEach((b, i) => { const on = jv > b.k * 0.95; const k = on ? ss(cl((jv - b.k * 0.95) / 0.2)) : 0; const go = ss(cl(bv * 1.4 - b.h * 0.4));
          const y = wy - 0.2 + b.h * 3.2 * jv * (1 - go) + (1 - k) * -2; const x = b.x + go * (30 + b.h * 60) ; dm.position.set(x, y - go * 2.5, b.z); dm.rotation.set(b.rx * (1 - go * 0.6), b.ry, b.rz); const s = k * (1 - ss(cl(bv * 1.2 - 0.6)) * 0.0);
          dm.scale.set(b.s * s + 1e-4, (0.6 + b.s * 0.2) * s + 1e-4, b.sz * s + 1e-4); dm.updateMatrix(); jam.setMatrixAt(i, dm.matrix); });
        jam.instanceMatrix.needsUpdate = true; jam.visible = jv > 0.01 && bv < 0.999;
        // renas
        const D = p.deer; deer.forEach((d, i) => { const n = D ? (D.n ?? 1) : 0; d.visible = i < n; if (!d.visible) return; const r = D.r ?? 4; const a = i * 2.39, rr = i === 0 ? 0 : Math.sqrt(i / Math.max(1, n)) * r;
          const ry = (D.ry ?? 0) + (i ? Math.sin(i * 3.1) * 0.6 : 0); const x = D.x + Math.cos(a) * rr, z = D.z + Math.sin(a) * rr; d.position.set(x, D.y ?? H(x, z), z); d.rotation.y = ry; d.scale.setScalar(i === 0 ? (D.s ?? 1) : 0.9 + (i % 3) * 0.08);
          d.userData.ant.forEach(an => an.visible = !D.calf || i > 0); const wk = D.walk ? 1 : 0; d.userData.legs.forEach((l, k) => l.rotation.x = Math.sin(t * 6 + (k % 2 ? 0 : Math.PI) + (k > 1 ? Math.PI : 0) + i) * 0.45 * wk); });
        // trenó
        sled.visible = !!p.sled; if (p.sled) { const S = p.sled; sled.position.set(S.x, (S.y ?? H(S.x, S.z)), S.z); sled.rotation.y = S.ry || 0; }
        // lanternas
        const L = p.lights || []; lights.forEach((m, i) => { const q = L[i]; m.visible = glows[i].visible = !!q; if (!q) return; const y = (q[2] ?? H(q[0], q[1]) + 1.2); m.position.set(q[0], y, q[1]); glows[i].position.set(q[0], y, q[1]); });
        // casas / fumaça / janelas
        more.forEach(h => h.visible = !!p.more);
        winMs.forEach(m => m.color.set(ni || po || st || p.lamp ? 0xffc86a : 0x2a3a4a));
        smokes.forEach((s, i) => { s.material.opacity = p.smoke ? (fr ? 0.75 : 0.55) : 0; s.position.set(0.6 - ((t * 0.3 + i * 0.2) % 2) * (p.wind ? 1.5 : 0.1), 5.6 + ((t * 0.6 + i * 0.3) % 2.0), -0.6); s.scale.setScalar(2 + ((t * 0.6 + i * 0.3) % 2.0)); });
        // céu
        const sf = st ? Math.max(p.snowfall ?? 1, 0) : (p.snowfall || 0); snowP.visible = sf > 0.01; snowP.material.opacity = 0.9 * Math.min(1, sf * 1.3);
        if (sf > 0.01) { const sa = p.snowAt || [0, 0, 0]; const wv = (p.wind || (st ? 1 : 0)) * 9; for (let i = 0; i < NS; i++) { const q = ssd[i]; const y = ((q[1] - t * (2.2 + wv * 0.3) - q[3] * 30) % 30 + 30) % 30; sp[i * 3] = ((q[0] + t * wv + Math.sin(t + i) * 0.4) % 120 + 180) % 120 - 60; sp[i * 3 + 1] = y + (sa[2] || 0); sp[i * 3 + 2] = q[2]; } sg.attributes.position.needsUpdate = true; snowP.position.set(sa[0], 0, sa[1]); }
        stars.visible = ni || po || !!p.stars;
        const av = p.aurora || 0; aur.forEach((m, i) => { m.visible = av > 0; if (!m.visible) return; const a = m.geometry.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k); a.setZ(k, Math.sin(x * 0.02 + t * 0.5 + i) * 24); } a.needsUpdate = true; m.material.opacity = av * (0.45 + 0.2 * Math.sin(t * 0.8 + i)); });
        clouds.forEach((c, i) => { c.material.color.set(ni || po ? 0x1a2036 : du ? 0xffb08a : 0xffffff); c.material.opacity = st || fr ? 0 : (i % 3 === 0 ? 0.6 : 0); });
      } };
  });
}
