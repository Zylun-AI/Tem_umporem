// Cenário "tepui": topo do Monte Roraima (longo "no Monte Roraima").
//  - PLATÔ (y≈0) = mesa de pedra escura com contorno irregular, centro em (0,−110), ~360 x 300 m. A borda SUL fica perto da vila:
//    TEP_EDGEZ(x) = z da borda sul (≈40 em x=0). Fora do platô o chão cai ~200 m até o vale verde (y=−200): paredão nu de 0 a ~−90 e encosta de mata (talude) até o vale.
//    TEP_IN(x,z) = está no platô? Altura no topo: TEP_H(x,z) (pequenas ondulações; poças rebaixadas).
//  - VILA NEBLINA em volta da origem: casinhas de pedra com teto de lona em TEP_HUTS [x,z,ry] (porta = +z local, virada pro centro; a 1ª é a do Ravi).
//    Fogueira no centro (0,0,0): p.fire 0..1. GRUTA (posto de saúde) em TEP_GRUTA, boca virada pra +z. HORTA em TEP_HORTA (3 canteiros; p.soil 0..1 terra, p.plant 0..1),
//    pilha de sacos de terra ao lado (p.sacks 0..1). p.lamp 0..1 janelas/lampiões acesos. p.more = mais casas (anos depois).
//  - POÇAS naturais ("jacuzzis") em TEP_POOLS [x,z,r] (água limpinha, y≈−0,15).
//  - LABIRINTO de pedras (pilares pretos, 2–8 m) a oeste: x −85..−28, z −25..36. O Ravi se perde em TEP_LOST (−50,5;·;28,8), a ~10 m da borda, ao lado do último montinho.
//    MONTINHOS de pedra (cairns) em TEP_CAIRNS (da vila até o labirinto): p.cairns 0..1 quantos aparecem; p.allCairns = montinhos espalhados pelo platô todo.
//  - PLANTAS CARNÍVORAS (jarros verdes de borda vermelha) espalhadas; touceira grande em TEP_HELI.
//  - SAPINHO preto: p.toad = {x, y, z, ry, ball 0..1 (vira bolinha), roll (ângulo de rolar), s (escala, padrão 3)}.
//  - RAMPA: trilha em diagonal no paredão sul, de (160,−200) até a borda em x≈−42 (TEP_RAMP(s) → [x,y,z], s 0..1). Gente subindo: minis em TEP_RAMP(s).
//  - CORDA: p.rope = [[x,y,z], ...] (linha que pende entre os pontos).
//  - TEMPO: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'purple', p.mist 0..1 (neblina: 1 = só ~6 m de visão), p.rain 0..1, p.rainAt [x,z], p.bolt [x,z] raio,
//    p.falls 0..1 cachoeiras descendo o paredão sul, p.sea 0..1 mar de nuvens abaixo da borda, p.swarm 0..1 enxame escuro no vale, p.stars.
//  - VALE: savana e mata a y=−200; outro tepui (vizinho) a oeste em TEP_KUK.
// Câmera: fora das casas (>2,5 m do centro de cada uma) e fora dos pilares (no labirinto, fique nos corredores perto dos montinhos/TEP_LOST).
export const TEP_C = [0, -110], TEP_A = [175, 150];
const nzE = (a) => 0.045 * Math.sin(5 * a) + 0.03 * Math.sin(11 * a + 1) + 0.015 * Math.sin(23 * a + 2);
export const TEP_IN = (x, z) => { const u = x / TEP_A[0], v = (z - TEP_C[1]) / TEP_A[1]; const a = Math.atan2(v, u); return Math.hypot(u, v) < 1 + nzE(a); };
export const TEP_EDGEZ = (x) => { let lo = TEP_C[1], hi = 260; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (TEP_IN(x, m)) lo = m; else hi = m; } return lo; };
export const TEP_POOLS = [[12, 20, 3.2], [18, 25, 2.2], [-16, 8, 2.6], [30, -6, 3.5], [-24, -30, 3.0], [40, 18, 2.8]];
export const TEP_HUTS = [[-10, 7, 2.1], [-12, -3, 1.55], [-6, -11, 0.6], [6, -11, -0.6], [12, -3, -1.55], [10, 8, -2.2]];
export const TEP_MORE = [[-20, 16, 2.4], [20, -16, -0.7], [-20, -16, 0.8], [22, 12, -2.0]];
export const TEP_GRUTA = [-2, -26];
export const TEP_HORTA = [20, -4];
export const TEP_HELI = [5, 13];
export const TEP_LOST = [-50.5, 28.8];
export const TEP_KUK = [-560, -120];
export const TEP_CAIRNS = [[-12, 16], [-18, 19], [-24, 22], [-30, 24], [-36, 25], [-42, 26.5], [-48.5, 27.2]];
export const TEP_RAMP = (s) => { const x = 160 - 202 * s; return [x, -200 + 200 * s, TEP_EDGEZ(x) + 4.5]; };
export const TEP_H = (x, z) => {
  if (!TEP_IN(x, z)) return -202;
  const sm = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  let h = (Math.sin(x * 0.31) * Math.cos(z * 0.27) * 0.25 + Math.sin(x * 0.07 + z * 0.05) * 0.5 + Math.cos(x * 0.045 - z * 0.06) * 0.4);
  h *= 0.25 + 0.75 * sm((Math.hypot(x, z) - 16) / 14);
  for (const [px, pz, r] of TEP_POOLS) { const d = Math.hypot(x - px, z - pz); if (d < r + 0.8) h = Math.min(h, -0.7 * sm((r + 0.8 - d) / 1.2)); }
  return h;
};
export function tepuiEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE; const H = TEP_H;
  mkEnv('tepui', (g) => {
    const R = rng(2525); const skyM = sky(g, 880); g.userData.H = H;
    const box = (gg, w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : lam(col)); m.position.set(x, y, z); gg.add(m); return m; };
    // ===== PLATÔ + PAREDÃO (uma malha só; fora do platô os vértices caem pro vale) =====
    const TG = new T.PlaneGeometry(400, 340, 200, 170); TG.rotateX(-Math.PI / 2); TG.translate(0, 0, -110); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const cTop = new T.Color(0x5a524c), cMoss = new T.Color(0x5a6a40), cSand = new T.Color(0x9a7a6a), cCliff = new T.Color(0x56504a), cStain = new T.Color(0x2a2422), cOr = new T.Color(0x8a5a3a);
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); const y = H(x, z); tp.setY(i, y); let c;
      if (y < -190) { const st = Math.sin(x * 0.9) * Math.sin(x * 0.23 + z * 0.3); c = cCliff.clone().lerp(st > 0.3 ? cStain : cOr, Math.abs(st) * 0.6); }
      else { const n = Math.sin(x * 0.6) * Math.cos(z * 0.5) + Math.sin(x * 0.13 - z * 0.21); c = cTop.clone().lerp(cMoss, clamp(n * 0.4)).lerp(cSand, clamp(-n * 0.25 - 0.05)); c.multiplyScalar(0.85 + 0.25 * ((Math.sin(x * 3.1) * Math.cos(z * 2.7) + 1) / 2)); }
      tc[i * 3] = c.r; tc[i * 3 + 1] = c.g; tc[i * 3 + 2] = c.b; }
    TG.computeVertexNormals(); g.add(new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })));
    // ===== VALE =====
    const vale = new T.Mesh(new T.PlaneGeometry(2400, 2400), lam(0x6a8a3a)); vale.rotation.x = -Math.PI / 2; vale.position.y = -200; g.add(vale);
    const trees = []; for (let i = 0; i < 1600; i++) { const a = R() * Math.PI * 2, r = 200 + R() * 700; const x = Math.cos(a) * r, z = -110 + Math.sin(a) * r; if (TEP_IN(x, z) || Math.hypot(x - TEP_KUK[0], z - TEP_KUK[1]) < 150) continue; if (Math.sin(x * 0.01) + Math.cos(z * 0.013) < 0.2) continue; trees.push([x, z, 6 + R() * 8]); }
    const trG = new T.SphereGeometry(1, 7, 5); const trI = new T.InstancedMesh(trG, lam(0x2f5a26), trees.length); const dm = new T.Object3D();
    trees.forEach(([x, z, s], i) => { dm.position.set(x, -200 + s * 0.5, z); dm.scale.set(s, s * 0.8, s); dm.rotation.set(0, 0, 0); dm.updateMatrix(); trI.setMatrixAt(i, dm.matrix); }); g.add(trI);
    // encosta de mata na base do paredão (talude): o paredão fica à mostra de y=0 até ~−90
    { const sk = new T.Mesh(new T.CylinderGeometry(168, 470, 112, 48, 1, true), lam(0x3f6a2e)); sk.scale.z = 150 / 175; sk.position.set(0, -146, -110); g.add(sk);
      const sk2 = new T.Mesh(new T.CylinderGeometry(70, 190, 70, 32, 1, true), lam(0x3f6a2e)); sk2.position.set(TEP_KUK[0], -165, TEP_KUK[1]); g.add(sk2); }
    // tepui vizinho
    { const sh = new T.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; const r = 130 * (1 + 0.08 * Math.sin(5 * a) + 0.04 * Math.sin(13 * a)); const px = Math.cos(a) * r, pz = Math.sin(a) * r * 0.8; i ? sh.lineTo(px, pz) : sh.moveTo(px, pz); }
      const kg = new T.ExtrudeGeometry(sh, { depth: 185, bevelEnabled: false }); kg.rotateX(-Math.PI / 2); const k = new T.Mesh(kg, lam(0x4a4640)); k.position.set(TEP_KUK[0], -200, TEP_KUK[1]); g.add(k); }
    // ===== PILARES DE PEDRA =====
    const keep = (x, z) => { if (!TEP_IN(x, z) || TEP_EDGEZ(x) - z < 4) return false; if (Math.hypot(x, z) < 27) return false; for (const [px, pz, r] of TEP_POOLS) if (Math.hypot(x - px, z - pz) < r + 3) return false;
      for (const [cx, cz] of TEP_CAIRNS) if (Math.hypot(x - cx, z - cz) < 4.5) return false; if (Math.hypot(x - TEP_LOST[0], z - TEP_LOST[1]) < 6) return false; if (x < -28 && x > -60 && z > TEP_LOST[1] + 2) return false;
      if (Math.hypot(x - TEP_GRUTA[0], z - TEP_GRUTA[1]) < 9 || Math.hypot(x - TEP_HORTA[0], z - TEP_HORTA[1]) < 9) return false; if (Math.abs(x + 96) < 4 && z > -40) return false; return true; };
    const pil = []; const tryP = (x, z, big) => { if (!keep(x, z)) return; const w = (big ? 2.2 : 1.6) + R() * (big ? 3 : 2.5); const h = (big ? 3 : 1.5) + R() * (big ? 5 : 4); pil.push([x, z, w, h, R() * Math.PI]); };
    for (let i = 0; i < 900; i++) tryP((R() - 0.5) * 360, -260 + R() * 300, false);
    for (let i = 0; i < 380; i++) tryP(-85 + R() * 57, -25 + R() * 62, true);
    const rockCols = [0x3a3634, 0x46403a, 0x524a42, 0x302c2a]; const nB = pil.length * 3; const pI = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), lam(0xffffff), nB); const cc = new T.Color(); let k = 0;
    pil.forEach(([x, z, w, h, ry], i) => { const y0 = H(x, z) - 0.2; const L = [[w, h * 0.55, 0], [w * 1.25, h * 0.3, h * 0.55], [w * 0.9, h * 0.18, h * 0.85]];
      L.forEach(([ww, hh, yy], j) => { dm.position.set(x + (j ? (R() - 0.5) * 0.4 : 0), y0 + yy + hh / 2, z); dm.rotation.set(0, ry + j * 0.3, 0); dm.scale.set(ww, hh, ww * (0.7 + R() * 0.5)); dm.updateMatrix(); pI.setMatrixAt(k, dm.matrix); cc.set(rockCols[(i + j) % 4]); if (j === 2 && i % 3 === 0) cc.set(0x4a5a3a); pI.setColorAt(k, cc); k++; }); });
    g.add(pI);
    // ===== POÇAS =====
    const waterM = new T.MeshPhongMaterial({ color: 0x6a9aa0, shininess: 90, transparent: true, opacity: 0.78 });
    TEP_POOLS.forEach(([x, z, r]) => { const w = new T.Mesh(new T.CircleGeometry(r + 0.3, 24), waterM); w.rotation.x = -Math.PI / 2; w.position.set(x, -0.18, z); g.add(w); });
    // ===== PLANTAS (arbustinhos + carnívoras) =====
    const shrubs = []; for (let i = 0; i < 1400; i++) { const x = (R() - 0.5) * 340, z = -250 + R() * 290; if (!TEP_IN(x, z) || TEP_EDGEZ(x) - z < 2 || Math.hypot(x, z) < 6) continue; shrubs.push([x, z, 0.3 + R() * 0.6]); }
    const shI = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), lam(0x4a6a32), shrubs.length); shrubs.forEach(([x, z, s], i) => { dm.position.set(x, H(x, z) + s * 0.4, z); dm.rotation.set(0, i, 0); dm.scale.set(s, s * 0.7, s); dm.updateMatrix(); shI.setMatrixAt(i, dm.matrix); }); g.add(shI);
    const jarG = new T.CylinderGeometry(0.07, 0.035, 0.45, 7, 1, true); jarG.translate(0, 0.225, 0); const rimG = new T.TorusGeometry(0.07, 0.018, 5, 10); rimG.rotateX(Math.PI / 2); rimG.translate(0, 0.45, 0);
    const jars = []; const clump = (x, z, n, s) => { for (let j = 0; j < n; j++) { const a = j * 2.4, r = 0.12 + (j % 4) * 0.08; jars.push([x + Math.cos(a) * r * s, z + Math.sin(a) * r * s, s * (0.7 + (j % 3) * 0.2), (j % 5 - 2) * 0.12]); } };
    for (let i = 0; i < 260; i++) { const x = (R() - 0.5) * 300, z = -230 + R() * 260; if (!TEP_IN(x, z) || TEP_EDGEZ(x) - z < 2 || Math.hypot(x, z) < 8) continue; clump(x, z, 5 + Math.floor(R() * 5), 1 + R() * 0.6); }
    clump(TEP_HELI[0], TEP_HELI[1], 14, 2.2); clump(TEP_HELI[0] + 1.4, TEP_HELI[1] - 0.6, 8, 1.8);
    const jarI = new T.InstancedMesh(jarG, new T.MeshLambertMaterial({ color: 0x8ab04a, side: T.DoubleSide }), jars.length), rimI = new T.InstancedMesh(rimG, lam(0xc0302a), jars.length);
    jars.forEach(([x, z, s, tl], i) => { dm.position.set(x, H(x, z), z); dm.rotation.set(tl, i * 1.3, tl * 0.7); dm.scale.setScalar(s); dm.updateMatrix(); jarI.setMatrixAt(i, dm.matrix); rimI.setMatrixAt(i, dm.matrix); }); g.add(jarI, rimI);
    // ===== VILA =====
    const stoneT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#3a3634'; x.fillRect(0, 0, w, h); const r2 = rng(7); for (let row = 0; row < 8; row++) for (let j = 0; j < 5; j++) { const v = 90 + Math.floor(r2() * 50); x.fillStyle = `rgb(${v},${v - 6},${v - 12})`; x.fillRect(j * 26 + (row % 2) * 13 - 6, row * 16 + 1, 24, 14); } });
    const stoneM = new T.MeshLambertMaterial({ map: stoneT });
    const lonaCols = [0x2a6ad6, 0xe07a2a, 0x2a9a6a, 0x2a6ad6, 0xd6a02a, 0x8a3ab0, 0xe07a2a, 0x2a9a6a, 0x2a6ad6, 0xd6402a];
    const mkHut = ([x, z, ry], i) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = ry; g.add(h);
      const W = (w, d, px, pz) => { const m = new T.Mesh(new T.BoxGeometry(w, 2.1, d), stoneM); m.position.set(px, 1.05, pz); h.add(m); };
      W(4.2, 0.4, 0, -1.8); W(0.4, 3.6, -1.9, 0); W(0.4, 3.6, 1.9, 0); W(1.5, 0.4, -1.35, 1.8); W(1.5, 0.4, 1.35, 1.8);
      box(h, 1.2, 0.5, 0.4, 0x3a3634, 0, 1.85, 1.8); box(h, 1.1, 1.6, 0.1, 0x101010, 0, 0.8, 1.62);
      const roof = new T.Mesh(new T.BoxGeometry(4.8, 0.08, 4.4), lam(lonaCols[i % lonaCols.length])); roof.position.set(0, 2.45, 0); roof.rotation.x = -0.18; h.add(roof);
      for (const s of [-1, 1]) box(h, 0.06, 0.45, 0.06, 0x6a4a2a, s * 2.0, 2.2, -1.9);
      const win = box(h, 0.6, 0.45, 0.06, 0x202830, 1.9 + 0.21, 1.3, 0, true); win.rotation.y = Math.PI / 2;
      const L = new T.PointLight(0xffb060, 0, 7, 1.4); L.position.set(0, 2.9, 2.6); h.add(L); const lamp = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), new T.MeshBasicMaterial({ color: 0x3a3020 })); lamp.position.set(0.9, 2.0, 2.05); h.add(lamp);
      h.userData = { win, L, lamp }; return h; };
    const huts = TEP_HUTS.map(mkHut), more = TEP_MORE.map((q, i) => mkHut(q, i + 6));
    // fogueira
    const pit = new T.Group(); g.add(pit); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; box(pit, 0.4, 0.28, 0.3, 0x4a4440, Math.cos(a) * 0.9, 0.14, Math.sin(a) * 0.9).rotation.y = -a; }
    for (let i = 0; i < 3; i++) { const l = box(pit, 0.12, 0.12, 1.1, 0x5a3a22, 0, 0.12, 0); l.rotation.y = i * 1.05; }
    const flames = []; for (let i = 0; i < 4; i++) { const f = new T.Mesh(new T.ConeGeometry(0.22 - i * 0.03, 0.9 - i * 0.1, 7), new T.MeshBasicMaterial({ color: i % 2 ? 0xffc040 : 0xff6a20 })); f.position.set((i % 2 - 0.5) * 0.2, 0.55, (i > 1 ? 0.12 : -0.1)); pit.add(f); flames.push(f); }
    const fireL = new T.PointLight(0xff9a40, 0, 18, 1.3); fireL.position.set(0, 1.4, 0); g.add(fireL);
    // gruta (posto de saúde)
    { const G = new T.Group(); G.position.set(TEP_GRUTA[0], H(...TEP_GRUTA), TEP_GRUTA[1]); g.add(G);
      box(G, 12, 4.6, 7, 0x2e2a28, 0, 2.3, -3.6); box(G, 3.2, 3.0, 4, 0x2e2a28, -4.6, 1.5, 0.2); box(G, 3.2, 3.0, 4, 0x2e2a28, 4.6, 1.5, 0.2); box(G, 12.4, 1.8, 5, 0x34302c, 0, 3.9, 0.6);
      box(G, 6, 3.0, 0.3, 0x0e0c0c, 0, 1.5, -0.2, true); box(G, 1.8, 0.4, 0.8, 0xf2f2f2, 1.4, 0.45, 1.2); box(G, 1.8, 0.4, 0.8, 0xf2f2f2, -1.4, 0.45, 1.2);
      const fl = cvs(64, 64, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#d62828'; x.fillRect(26, 10, 12, 44); x.fillRect(10, 26, 44, 12); });
      box(G, 0.08, 3.2, 0.08, 0x6a4a2a, 3.4, 4.2, 2.6); const f = new T.Mesh(new T.PlaneGeometry(1.1, 0.8), new T.MeshBasicMaterial({ map: fl, side: T.DoubleSide })); f.position.set(3.95, 5.3, 2.6); G.add(f); }
    // horta
    const beds = []; { const G = new T.Group(); G.position.set(TEP_HORTA[0], H(...TEP_HORTA), TEP_HORTA[1]); g.add(G);
      for (let i = 0; i < 3; i++) { const z = (i - 1) * 2.4; box(G, 4.4, 0.45, 0.15, 0x6a4a2a, 0, 0.22, z - 0.85); box(G, 4.4, 0.45, 0.15, 0x6a4a2a, 0, 0.22, z + 0.85); box(G, 0.15, 0.45, 1.85, 0x6a4a2a, -2.2, 0.22, z); box(G, 0.15, 0.45, 1.85, 0x6a4a2a, 2.2, 0.22, z);
        const soil = box(G, 4.2, 0.36, 1.6, 0x4a3020, 0, 0.18, z); const pl = []; for (let j = 0; j < 7; j++) { const s = new T.Mesh(new T.SphereGeometry(0.22, 7, 5), lam(0x3a9a3a)); s.position.set(-1.8 + j * 0.6, 0.42, z + (j % 2 - 0.5) * 0.5); G.add(s); pl.push(s); } beds.push({ soil, pl }); }
      const sacks = []; for (let i = 0; i < 8; i++) { const s = box(G, 0.7, 0.35, 0.5, 0xd8c8a0, -3.6 - (i % 3) * 0.1, 0.18 + Math.floor(i / 3) * 0.33, -2 + (i % 3) * 0.55); s.rotation.y = i * 0.3; sacks.push(s); } G.userData.sacks = sacks; beds.G = G; }
    // montinhos de pedra
    const mkCairn = (x, z) => { const c = new T.Group(); c.position.set(x, H(x, z), z); g.add(c); const s = [0.55, 0.45, 0.36, 0.28, 0.2]; let y = 0; s.forEach((r, i) => { const m = new T.Mesh(new T.DodecahedronGeometry(r, 0), lam(i % 2 ? 0x5a544e : 0x46403a)); m.scale.y = 0.6; m.position.y = y + r * 0.6; m.rotation.y = i; c.add(m); y += r * 1.1; }); return c; };
    const cairns = TEP_CAIRNS.map(([x, z]) => mkCairn(x, z));
    const extraC = []; for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 220, z = -200 + R() * 230; if (!TEP_IN(x, z) || Math.hypot(x, z) < 20 || TEP_EDGEZ(x) - z < 5) continue; extraC.push(mkCairn(x, z)); }
    // ===== SAPINHO =====
    const toad = new T.Group(); g.add(toad); const tM = lam(0x141414), tB = lam(0xd8c060);
    const tb = new T.Mesh(new T.SphereGeometry(0.03, 12, 9), tM); tb.scale.set(1, 0.75, 1.25); tb.position.y = 0.03; toad.add(tb);
    const th = new T.Mesh(new T.SphereGeometry(0.021, 10, 8), tM); th.position.set(0, 0.04, 0.033); toad.add(th);
    const eyes = []; for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.008, 8, 6), new T.MeshBasicMaterial({ color: 0xf2d060 })); e.position.set(s * 0.013, 0.054, 0.042); toad.add(e); eyes.push(e); const p = new T.Mesh(new T.SphereGeometry(0.004, 6, 4), new T.MeshBasicMaterial({ color: 0x000000 })); p.position.set(s * 0.014, 0.056, 0.049); toad.add(p); eyes.push(p); }
    const legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const l = new T.Mesh(new T.CylinderGeometry(0.006, 0.006, 0.04, 6), tM); l.position.set(sx * 0.03, 0.012, sz * 0.022); l.rotation.z = sx * 1.1; toad.add(l); legs.push(l); }
    const belly = new T.Mesh(new T.SphereGeometry(0.02, 8, 6), tB); belly.scale.set(1, 0.4, 1.2); belly.position.y = 0.012; toad.add(belly);
    // ===== RAMPA =====
    const ramp = new T.Group(); g.add(ramp); for (let i = 0; i < 40; i++) { const s0 = i / 40, s1 = (i + 1) / 40; const a = TEP_RAMP(s0), b = TEP_RAMP(s1); const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const len = Math.hypot(dx, dy, dz);
      const m = box(ramp, len + 0.6, 3.0, 7, 0x4a4a3a, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 1.5, (a[2] + b[2]) / 2); m.rotation.z = Math.atan2(dy, dx);
      for (let j = 0; j < 3; j++) { const s = new T.Mesh(new T.IcosahedronGeometry(1.2 + (j % 2) * 0.6, 0), lam(0x3a6a2a)); s.position.set(a[0] + dx * j / 3, a[1] + dy * j / 3 + 0.6, a[2] + 2.8); ramp.add(s); } }
    { const a = TEP_RAMP(1); box(ramp, 8, 2, 8, 0x4a4640, a[0] + 2, -1, a[2] - 2); }
    // ===== CORDA =====
    const ropeG = new T.BufferGeometry(); const rope = new T.Line(ropeG, new T.LineBasicMaterial({ color: 0xffd21f })); rope.frustumCulled = false; g.add(rope);
    // ===== CACHOEIRAS =====
    const fallT = cvs(64, 256, (x, w, h) => { const r2 = rng(3); x.fillStyle = 'rgba(255,255,255,0)'; x.clearRect(0, 0, w, h); for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(255,255,255,${0.3 + r2() * 0.5})`; x.fillRect(r2() * w, r2() * h, 2 + r2() * 5, 20 + r2() * 60); } });
    fallT.wrapT = T.RepeatWrapping; const falls = []; for (const fx of [-110, -70, -20, 30, 75, 120]) { const fz = TEP_EDGEZ(fx); const m = new T.Mesh(new T.PlaneGeometry(10, 200), new T.MeshBasicMaterial({ map: fallT, transparent: true, depthWrite: false, side: T.DoubleSide })); m.position.set(fx, -100, fz + 2.5); g.add(m); falls.push(m); }
    // ===== NUVENS (mar de nuvens + nuvens em volta) =====
    const cloudT = cvs(128, 128, (x, w, h) => { const gr = x.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const sea = []; for (let i = 0; i < 90; i++) { const a = R() * Math.PI * 2, r = 120 + R() * 600; const x = Math.cos(a) * r, z = -110 + Math.sin(a) * r * 0.9; if (TEP_IN(x, z)) continue; const s = new T.Sprite(new T.SpriteMaterial({ map: cloudT, transparent: true, opacity: 0.9, depthWrite: false, fog: false })); s.position.set(x, -40 - R() * 35, z); const k = 120 + R() * 120; s.scale.set(k * 1.6, k * 0.5, 1); g.add(s); sea.push(s); }
    const high = []; for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, r = 250 + R() * 400; const s = new T.Sprite(new T.SpriteMaterial({ map: cloudT, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); s.position.set(Math.cos(a) * r, 60 + R() * 80, -110 + Math.sin(a) * r); const k = 90 + R() * 90; s.scale.set(k * 1.8, k * 0.5, 1); g.add(s); high.push(s); }
    // ===== ENXAME =====
    const NS = 1500; const swp = new Float32Array(NS * 3); const sws = []; for (let i = 0; i < NS; i++) sws.push([R(), R(), R(), R()]);
    const swG = new T.BufferGeometry(); swG.setAttribute('position', new T.BufferAttribute(swp, 3)); const swarm = new T.Points(swG, new T.PointsMaterial({ color: 0x14100c, size: 3, sizeAttenuation: false, transparent: true })); swarm.frustumCulled = false; g.add(swarm);
    // ===== CHUVA, RAIO, ESTRELAS =====
    const NR = 2600; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([(R() - 0.5) * 70, R() * 30, (R() - 0.5) * 70, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const boltG = new T.BufferGeometry(); const boltL = new T.Line(boltG, new T.LineBasicMaterial({ color: 0xffffff, fog: false })); g.add(boltL); const boltLight = new T.PointLight(0xdde6ff, 0, 400, 1); g.add(boltLight);
    const stp = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 800; stp[i * 3 + 1] = Math.sin(e) * 800; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 800; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);

    return { bg: 0xd8e8f8, fog: [0xd8e4ee, 300, 1300], hemi: [0xf4f8ff, 0x6a6a5a, 1.0], sun: [0xfff2dd, 1.1, [70, 80, 60]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', pu = tod === 'purple';
        const top = st ? 0x22262e : ni ? 0x040818 : du ? 0x2a2a6a : da ? 0x5a6aa8 : pu ? 0x3a2a5a : 0x2a6ad8, hor = st ? 0x4a505a : ni ? 0x101a38 : du ? 0xff9a5a : da ? 0xffc8a0 : pu ? 0x8a6a9a : 0xd8e8f8;
        skyM.userData.set(top, hor); this.bg = hor;
        let fog = st ? [0x4a505a, 40, 420] : ni ? [0x101a38, 120, 900] : du ? [0xe8a07a, 250, 1200] : da ? [0xf0c0a0, 250, 1200] : pu ? [0x8a7a9a, 80, 700] : [0xd8e4ee, 300, 1300];
        const mi = p.mist || 0; if (mi > 0) { const mc = st ? 0x8a909a : ni ? 0x3a4050 : 0xc8ccd0; fog = [mc, lerp(fog[1], 0.5, mi), lerp(fog[2], 7, Math.pow(mi, 0.6))]; this.bg = mi > 0.5 ? mc : hor; }
        this.fog = fog;
        this.hemi = st ? [0xa0aac0, 0x4a4a50, 1.15] : ni ? [0x5a70b8, 0x101828, 0.55] : du ? [0xffc8a0, 0x4a3a50, 0.9] : da ? [0xffd8b8, 0x5a4a60, 0.95] : pu ? [0xc0a8d8, 0x3a3048, 0.8] : [0xf4f8ff, 0x6a6a5a, 1.0];
        this.sun = st ? [0x9aa8c8, 0.3, [20, 60, -40]] : ni ? [0x9ab4ff, 0.35, [-30, 60, 20]] : du ? [0xff9a50, 0.9, [-90, 16, 20]] : da ? [0xffb880, 0.9, [90, 14, 40]] : pu ? [0xd8b0ff, 0.45, [-40, 40, 30]] : [0xfff2dd, 1.1, [70, 80, 60]];
        const lp = p.lamp ?? (ni || st ? 1 : 0); [...huts, ...more].forEach(h => { h.userData.win.material.color.set(lp > 0 ? 0xffd98a : 0x202830); h.userData.L.intensity = lp * 1.6; h.userData.lamp.material.color.set(lp > 0 ? 0xffe0a0 : 0x3a3020); }); more.forEach(h => h.visible = !!p.more);
        const fi = p.fire ?? 1; flames.forEach((f, i) => { f.visible = fi > 0; f.scale.set(1, Math.max(0.01, fi * (0.8 + 0.3 * Math.sin(t * 13 + i * 2))), 1); }); fireL.intensity = fi * (3 + 0.6 * Math.sin(t * 11)) * (ni || st || du ? 1.4 : 0.5);
        const so = p.soil ?? 1, pl = p.plant ?? 0.7; beds.forEach((b, i) => { const on = so * 3 > i + 0.01; b.soil.visible = on; b.pl.forEach((s, j) => { s.visible = on && pl > 0.05; s.scale.setScalar(Math.max(0.01, pl * (0.7 + (j % 3) * 0.2))); }); });
        const sk = p.sacks ?? 0.5; beds.G.userData.sacks.forEach((s, i) => s.visible = i < sk * 8);
        const ca = p.cairns ?? 1; cairns.forEach((c, i) => c.visible = i < ca * cairns.length); extraC.forEach(c => c.visible = !!p.allCairns);
        const td = p.toad; toad.visible = !!td; if (td) { const b = td.ball || 0; toad.position.set(td.x, td.y ?? H(td.x, td.z), td.z); toad.rotation.set(0, td.ry || 0, 0); toad.scale.setScalar(td.s ?? 3);
          tb.scale.set(1, lerp(0.75, 1, b), lerp(1.25, 1, b)); th.position.set(0, lerp(0.04, 0.035, b), lerp(0.033, 0.012, b)); legs.forEach(l => l.visible = b < 0.6); eyes.forEach(e => e.visible = b < 0.8); belly.visible = b < 0.5; if (td.roll) { toad.rotation.x = td.roll; toad.position.y += 0.03 * (td.s ?? 3); tb.position.y = 0; } else tb.position.y = 0.03; }
        const rpts = p.rope; rope.visible = !!rpts; if (rpts) { const pts = []; for (let i = 0; i < rpts.length - 1; i++) { const a = rpts[i], b = rpts[i + 1]; const n = 10; for (let j = 0; j <= n; j++) { const u = j / n; pts.push(new T.Vector3(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.06 * Math.hypot(b[0] - a[0], b[2] - a[2]), lerp(a[2], b[2], u))); } } ropeG.setFromPoints(pts); }
        const fa = p.falls || 0; falls.forEach((f, i) => { f.visible = fa > 0.01; f.material.opacity = fa; f.material.map.offset.y = (t * 0.6 + i * 0.3) % 1; f.scale.x = 0.5 + fa * 0.8; });
        const se = p.sea ?? 0.35; sea.forEach((s, i) => { s.visible = i < se * sea.length; s.material.color.set(st ? 0x6a707a : du ? 0xffd0b8 : da ? 0xfff0e6 : ni ? 0x3a4258 : pu ? 0xb8a0c8 : 0xffffff); s.material.opacity = (p.mist || 0) > 0.3 ? 0 : 0.9; s.position.x += Math.sin(t * 0.05 + i) * 0.02; });
        high.forEach(s => { s.visible = !ni || st; s.material.color.set(st ? 0x3a3e46 : du ? 0xffb08a : pu ? 0x9a80b0 : 0xffffff); s.material.opacity = st || pu ? 0.95 : 0.7; });
        const sw = p.swarm || 0; swarm.visible = sw > 0.01; if (sw > 0.01) { const n = Math.floor(NS * sw); for (let i = 0; i < NS; i++) { const s = sws[i]; if (i >= n) { swp[i * 3 + 1] = -9999; continue; } const a = s[0] * 6.28 + t * (0.3 + s[3] * 0.4); const r = 40 + s[1] * 140 + Math.sin(t + i) * 8;
          swp[i * 3] = Math.cos(a) * r; swp[i * 3 + 1] = -190 + s[2] * 70 + Math.sin(t * 2 + i) * 6; swp[i * 3 + 2] = 300 + Math.sin(a) * r * 0.6; } swG.attributes.position.needsUpdate = true; }
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0] + (30 - y) * 0.25; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; const ra = p.rainAt || [0, 0]; rain.position.set(ra[0], 0, ra[1]); }
        const bo = p.bolt; boltL.visible = !!bo; boltLight.intensity = 0; if (bo) { const pts = []; let x = bo[0] + 6, y = 110, z = bo[1] - 4; const Rb = rng(Math.floor(t * 12) + 3); const gy = Math.max(0, H(bo[0], bo[1])); while (y > gy) { pts.push(new T.Vector3(x, y, z)); y -= 6 + Rb() * 6; x += (Rb() - 0.5) * 7 - 0.4; z += (Rb() - 0.5) * 4 + 0.3; } pts.push(new T.Vector3(bo[0], gy, bo[1])); boltG.setFromPoints(pts); boltLight.intensity = 8; boltLight.position.set(bo[0], 30, bo[1]); }
        stars.visible = (ni && !st && mi < 0.3) || !!p.stars;
      } };
  });
}
