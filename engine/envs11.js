// Cenário "jungle": vila ribeirinha na Floresta Amazônica (longo "na Amazônia").
//  - CHÃO: a clareira sobe devagar do rio pra mata: y = 0,08·(z−1) para z>=1 (máx. 2,4 em z≥31) (clareira x -32..32, z 1..30). Barranco desce pro rio entre z=1 e z=-14 (y = -(1-z)*0,45),
//    leito do rio em y≈-6,8 de z=-14 até z=-75; a outra margem sobe de z=-75 a z=-91 (floresta densa do outro lado, z<-92).
//    Use g.userData.H(x,z) para a altura do chão.
//  - RIO: superfície em y = p.water (padrão -2,6 = vazante normal; 0,8 = cheia normal, cobre o pé das palafitas; 2,4 = cheia recorde, a água entra nas casas
//    e no galpão). Água barrenta; p.flow = correnteza (padrão 1).
//  - PALAFITAS em JUNGLE_HOUSES (x, z, ry): piso em y=1,6, casa 4,4 (x) × 3,6 (z), varanda virada pro rio (−z), passarela de trás descendo até o chão em z≈+3,5.
//    Câmera: fique a >3 m do centro das casas, ou dentro da varanda só com yaw cuidadoso.
//  - TRAPICHE (píer) em x=21, de z=1 até z=-12, deck y=0,25; RÉGUA de nível na ponta (21,8, *, -12,3), marcas de -4 a +3.
//  - GALPÃO DA FARINHA em (-17, *, 7) sobre base de pedra: piso em y=1,8 (7×5, frente aberta virada pro rio, escadinha em z≈4), sacos dentro. p.sacks 0..1 sacos no galpão.
//  - SUMAÚMA gigante em (-27, 0, 15): tronco até y≈44, copa larga y 44..52, sapopemas (raízes-tábua) até r≈4. Câmera fora de r=5.
//  - ROÇA de mandioca x 8..24, z 12..24 (p.plant 0..1). AÇAIZEIROS na borda da clareira.
//  - JANGADA (p.raft 0..1 visível; p.raftSacks 0..1): toras de açacu em (-17, *, 1) (6×4 m), boia na água (y = max(chão, água)).
//  - FLUTUANTES (p.float 0..3 = quantas casas flutuantes): no rio em x −6, 4, 14, z −20, presas por cordas na sumaúma se p.ropes.
//  - CANOAS: 2 no rio perto do trapiche (boiam). p.canoes=false esconde.
//  - TRILHA na mata: corredor sem árvores x −4..4, z 30..95 (chão y≈0 com leve ondulação) — use pras cenas dentro da floresta.
//  - p.tod 'day'|'dawn'|'dusk'|'night'|'storm', p.rain 0..1 (padrão 1 na tempestade), p.mist 0..1 neblina, p.power 0..1 janelas acesas (noite), p.stars.
//  - p.gray 0..1 deixa a floresta cinza/doente (flashback da praga não usa: use 'farm' {dead}).
export const JUNGLE_HOUSES = [[-8, -3.5, 0], [-1, -4, 0.05], [6, -3.6, -0.05], [13, -3.2, 0.1]];
export function jungleEnvs(U) {
  const { THREE, B, Cy, Sp, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE;
  const H = (x, z) => {
    let y;
    if (z >= 1) y = Math.min((z - 1) * 0.08, 2.4); else if (z > -14) y = -(1 - z) * 0.45; else if (z > -75) y = -6.75; else if (z > -91) y = -6.75 + (-75 - z) * 0.42; else y = 0;
    if (z > 1 && (Math.abs(x) > 34 || z > 32)) y += (Math.sin(x * 0.21) * Math.cos(z * 0.17)) * 0.4;
    return y;
  };
  mkEnv('jungle', (g) => {
    const R = rng(1111); const skyM = sky(g); g.userData.H = H;
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(600, 600, 300, 300); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const cGrass = new T.Color(0x6f8a34), cDirt = new T.Color(0x9a7a4a), cFloor = new T.Color(0x3a5426), cMud = new T.Color(0xa8743e), cBed = new T.Color(0x5a3c22);
    for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); const y = H(x, z); tp.setY(i, y); let c;
      const n = (Math.sin(x * 0.9) * Math.cos(z * 0.7) + 1) * 0.5;
      if (z < 1 && z > -91) c = y < -6 ? cBed.clone() : cMud.clone().lerp(cBed, clamp(-y / 7));
      else if (Math.abs(x) < 32 && z >= 1 && z < 30) c = cGrass.clone().lerp(cDirt, (Math.abs(x - 2) < 1.6 || (z < 6) ? 0.75 : 0.15) + n * 0.15);
      else c = cFloor.clone().lerp(cGrass, n * 0.3);
      tc[i * 3] = c.r; tc[i * 3 + 1] = c.g; tc[i * 3 + 2] = c.b; }
    TG.computeVertexNormals(); g.add(new T.Mesh(TG, new T.MeshLambertMaterial({ vertexColors: true })));
    // ===== RIO =====
    const WG = new T.PlaneGeometry(600, 300, 120, 60); WG.rotateX(-Math.PI / 2); const wb = WG.attributes.position.array.slice();
    const wtex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#7a7a7a'; x.fillRect(0, 0, 256, 256); const Rw = rng(5); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${0.15 + Rw() * 0.25})`; x.fillRect(Rw() * 256, Rw() * 256, 20 + Rw() * 60, 2 + Rw() * 2); } const tx = new T.CanvasTexture(c); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(40, 20); return tx; })();
    const waterM = new T.MeshPhongMaterial({ color: 0x6e5232, map: wtex, emissive: 0x1a1208, specular: 0x9aaabb, shininess: 70, transparent: true, opacity: 0.96 }); const water = new T.Mesh(WG, waterM); water.position.set(0, -2.6, -110); g.add(water);
    // ===== FLORESTA (instanciada) =====
    const pts = []; let tries = 0; while (pts.length < 1100 && tries < 30000) { tries++; const x = (R() - 0.5) * 420, z = -230 + R() * 420;
      const far = z < -93; const near = z > -1 && (Math.abs(x) > 34 || z > 31); if (!(far || near)) continue; if (Math.hypot(x + 27, z - 15) < 16) continue; if (Math.abs(x) < 4.5 && z > 28 && z < 95) continue; pts.push([x, z, 0.7 + R() * 0.8, R()]); }
    const trunkI = new T.InstancedMesh(new T.CylinderGeometry(0.35, 0.55, 1, 7), lam(0x5a4632), pts.length); const canI = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), lam(0xffffff), pts.length * 2);
    const dm = new T.Object3D(); const gcol = [0x2f6a2a, 0x3f7f30, 0x285a24, 0x4a8a34, 0x36722c, 0x55913a]; const cc = new T.Color(); const canBase = [];
    pts.forEach(([x, z, s, k], i) => { const h = (9 + k * 12) * s; const y0 = H(x, z); dm.position.set(x, y0 + h / 2, z); dm.scale.set(s * 1.2, h, s * 1.2); dm.rotation.set(0, 0, 0); dm.updateMatrix(); trunkI.setMatrixAt(i, dm.matrix);
      for (let j = 0; j < 2; j++) { const r = (6.5 + k * 5) * s * (j ? 0.8 : 1); dm.position.set(x + (j ? (k - 0.5) * 3 : 0), y0 + h + (j ? r * 0.5 : 0), z + (j ? (0.5 - k) * 3 : 0)); dm.scale.set(r, r * 0.62, r); dm.rotation.set(0, k * 6, 0); dm.updateMatrix(); canI.setMatrixAt(i * 2 + j, dm.matrix);
        cc.set(gcol[(i + j * 3) % gcol.length]); canI.setColorAt(i * 2 + j, cc); canBase.push(cc.clone()); } });
    g.add(trunkI, canI);
    // sub-bosque (arbustos)
    const bush = []; tries = 0; while (bush.length < 1400 && tries < 30000) { tries++; const x = (R() - 0.5) * 300, z = -200 + R() * 330; const far = z < -92; const near = z > 0 && (Math.abs(x) > 33 || z > 30.5); if (!(far || near)) continue; if (Math.hypot(x + 27, z - 15) < 6) continue; if (Math.abs(x) < 6 && z > 28 && z < 95) continue; bush.push([x, z, 1.5 + R() * 2.5, R()]); }
    const bushI = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), lam(0xffffff), bush.length); bush.forEach(([x, z, r, k], i) => { dm.position.set(x, H(x, z) + r * 0.5, z); dm.scale.set(r, r * 0.8, r); dm.rotation.set(0, k * 6, 0); dm.updateMatrix(); bushI.setMatrixAt(i, dm.matrix); cc.set([0x2a5a22, 0x3a7a2c, 0x4a8a30, 0x335f26][i % 4]); bushI.setColorAt(i, cc); }); g.add(bushI);
    // açaizeiros na borda da clareira
    const palm = (x, z, h) => { const p = new T.Group(); p.position.set(x, H(x, z), z); g.add(p); Cy(p, 0.09, 0.13, h, 0x7a6a50, 0, h / 2, 0, { seg: 6 }); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const f = new T.Mesh(new T.BoxGeometry(0.25, 0.04, 2.6), lam(0x3f8a34)); f.geometry.translate(0, 0, 1.3); f.position.set(0, h, 0); f.rotation.set(0.5 + (i % 2) * 0.25, a, 0); p.add(f); }
      for (let i = 0; i < 3; i++) { const b = Sp(p, 0.22, 0x3a1a3a, Math.cos(i * 2) * 0.25, h - 0.6, Math.sin(i * 2) * 0.25, { seg: 7 }); b.scale.set(1, 1.6, 1); } return p; };
    for (const [x, z, h] of [[-32, 3, 9], [-30, 9, 11], [30, 4, 10], [33, 12, 8], [-4, 27, 10], [5, 29, 12], [27, 27, 9], [-14, 28, 11], [24, 2, 8.5], [-22, 0.5, 9.5], [16, 28, 10.5], [-33, 22, 10]]) palm(x, z, h);
    // ===== SUMAÚMA =====
    const sum = new T.Group(); sum.position.set(-27, H(-27, 15), 15); g.add(sum); Cy(sum, 1.2, 2.1, 44, 0x9a9080, 0, 22, 0, { seg: 12 });
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + 0.3; const fin = new T.Mesh(new T.BoxGeometry(0.35, 5, 3.4), lam(0x857a6a)); fin.geometry.translate(0, 2.5, 1.7); fin.position.set(Math.sin(a) * 1.2, 0, Math.cos(a) * 1.2); fin.rotation.y = a; fin.scale.set(1, 1, 1); sum.add(fin);
      const sh = new T.Mesh(new T.BoxGeometry(0.34, 3.6, 2.2), lam(0x857a6a)); sh.position.set(Math.sin(a) * 3.8, 1.2, Math.cos(a) * 3.8); sh.rotation.set(0, a, 0); sum.add(sh); }
    for (const [a, l, y] of [[0.4, 12, 38], [2.3, 14, 40], [4.2, 13, 37], [5.4, 11, 41]]) { const br = new T.Mesh(new T.CylinderGeometry(0.35, 0.6, l, 7), lam(0x8a8070)); br.position.set(Math.sin(a) * l * 0.42, y + 2.5, Math.cos(a) * l * 0.42); br.rotation.set(Math.cos(a) * 1.0, 0, -Math.sin(a) * 1.0); sum.add(br); }
    for (const [x, y, z, r] of [[0, 48, 0, 15], [10, 46, -3, 10], [-10, 46.5, 3, 10.5], [2, 47, 11, 9.5], [-3, 46, -11, 9.5]]) { const m = Sp(sum, 1, 0x3c7a30, x, y, z, { seg: 12 }); m.scale.set(r, r * 0.35, r); }
    // ===== CASAS (palafitas) =====
    const HC = [0x4aa3c8, 0xe8c547, 0x6fbf73, 0xe07a5f, 0xc77dba, 0x58b0a0]; const winM = [];
    const mkHouse = (par, k, stilt = true) => { const h = new T.Group(); par.add(h); const fy = 1.6;
      B(h, 5.2, 0.22, 4.8, 0x7a5a3a, 0, fy - 0.11, -0.4);
      if (stilt) for (const sx of [-2.3, 0, 2.3]) for (const sz of [-2.6, -0.4, 1.8]) Cy(h, 0.09, 0.11, 6, 0x5a4030, sx, fy - 3.1, sz, { seg: 6 });
      B(h, 4.4, 2.4, 3.6, HC[k % HC.length], 0, fy + 1.2, 0); B(h, 4.5, 0.18, 3.7, 0xf2f2ea, 0, fy + 0.09, 0);
      B(h, 0.9, 1.8, 0.08, 0x6a4020, -0.9, fy + 0.9, -1.82); const w = B(h, 0.9, 0.7, 0.08, 0x2a3440, 1.0, fy + 1.4, -1.82, { basic: true }); winM.push(w); B(h, 1.05, 0.08, 0.1, 0xf2f2ea, 1.0, fy + 1.0, -1.84);
      for (const s of [-1, 1]) { const r = B(h, 5.0, 0.1, 2.5, 0x9aa4ac, 0, fy + 3.0, s * 1.0); r.rotation.x = s * 0.5; }
      B(h, 0.06, 1.0, 0.06, 0x7a5a3a, -2.5, fy + 0.5, -2.75); B(h, 0.06, 1.0, 0.06, 0x7a5a3a, 2.5, fy + 0.5, -2.75); B(h, 5.0, 0.06, 0.06, 0x7a5a3a, 0, fy + 0.95, -2.75);
      return h; };
    const houses = JUNGLE_HOUSES.map(([x, z, ry], k) => { const h = mkHouse(g, k); h.position.set(x, 0, z); h.rotation.y = ry;
      // passarela de trás até o chão
      const pw = new T.Mesh(new T.BoxGeometry(1.1, 0.1, 5.2), lam(0x8a6a42)); pw.position.set(0.8, 0.8, 4.2); pw.rotation.x = Math.atan2(1.6, 5.2) * 0.55; h.add(pw); return h; });
    // casas no chão (fundo da clareira)
    for (const [x, z, k] of [[-6, 14, 4], [3, 17, 5], [-14, 20, 2], [26, 16, 1]]) { const h = mkHouse(g, k, false); h.position.set(x, H(x, z) - 1.0, z); h.rotation.y = Math.PI + (R() - 0.5) * 0.3; B(h, 5.2, 1.0, 4.8, 0x6a4a30, 0, 0.5, -0.4); }
    // ===== TRAPICHE + RÉGUA =====
    const pier = new T.Group(); g.add(pier); B(pier, 2.0, 0.15, 13.5, 0x8a6a42, 21, 0.25, -5.6); for (let z = 0.5; z > -12.5; z -= 2.2) for (const sx of [-0.9, 0.9]) Cy(pier, 0.1, 0.12, 8, 0x5a4030, 21 + sx, -3.7, z, { seg: 6 });
    const rul = new T.Group(); rul.position.set(21.95, 0, -12.3); g.add(rul); B(rul, 0.3, 7.4, 0.1, 0xffffff, 0, -0.5, 0); for (let i = 0; i <= 14; i++) B(rul, i % 2 ? 0.32 : 0.5, 0.07, 0.12, i % 4 === 0 ? 0xd62828 : 0x111111, 0.05, -4 + i * 0.5, 0.02);
    // ===== GALPÃO DA FARINHA =====
    const gal = new T.Group(); gal.position.set(-17, 1.6, 7); g.add(gal); B(gal, 7.2, 2.2, 5.2, 0x8a7a66, 0, -1.1, 0); for (let i = 0; i < 4; i++) B(gal, 1.4, 0.2, 0.5, 0x7a6a56, 0, -0.2 - i * 0.4, -2.85 - i * 0.45); B(gal, 7, 0.2, 5, 0x6a5a48, 0, 0.1, 0); B(gal, 7, 3.2, 0.2, 0xc9a46a, 0, 1.6, 2.4); B(gal, 0.2, 3.2, 5, 0xc9a46a, -3.4, 1.6, 0); B(gal, 0.2, 3.2, 5, 0xc9a46a, 3.4, 1.6, 0);
    const gr = B(gal, 7.6, 0.12, 5.8, 0x9aa4ac, 0, 3.4, 0); gr.rotation.x = -0.12;
    const sacks = []; for (let i = 0; i < 24; i++) { const s = new T.Mesh(new T.BoxGeometry(0.8, 0.5, 0.55), lam(i % 5 ? 0xeee6d2 : 0xdcd2b8)); s.position.set(-2.6 + (i % 7) * 0.85, 0.45 + Math.floor(i / 14) * 0.5, 1.6 - Math.floor((i % 14) / 7) * 0.65); s.rotation.y = (R() - 0.5) * 0.3; gal.add(s); sacks.push(s); }
    // placa
    { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const x = cv.getContext('2d'); x.fillStyle = '#7a4a2a'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#ffe9a8'; x.font = '900 40px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('FARINHA', 128, 46);
      const m = new T.Mesh(new T.PlaneGeometry(2.4, 0.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) })); m.position.set(0, 3.0, -2.55); m.rotation.y = Math.PI; gal.add(m); const m2 = m.clone(); m2.position.z = -2.45; m2.rotation.y = 0; gal.add(m2); }
    // ===== ROÇA =====
    const crops = []; for (let i = 0; i < 70; i++) { const x = 8 + (i % 10) * 1.7, z = 12 + Math.floor(i / 10) * 1.8; const c = new T.Group(); c.position.set(x, H(x, z), z); g.add(c); Cy(c, 0.03, 0.04, 1.2, 0x8a3a3a, 0, 0.6, 0, { seg: 5 }); for (let j = 0; j < 4; j++) { const l = Sp(c, 0.3, 0x3f9a3a, Math.cos(j * 1.6) * 0.25, 1.1 + j * 0.08, Math.sin(j * 1.6) * 0.25, { seg: 6 }); l.scale.set(1, 0.35, 1); } crops.push(c); }
    // ===== JANGADA =====
    const raft = new T.Group(); g.add(raft); for (let i = 0; i < 9; i++) { const l = Cy(raft, 0.24, 0.24, 6.2, 0xa88a5a, 0, 0, -2 + i * 0.5, { seg: 8 }); l.rotation.z = Math.PI / 2; } for (const x of [-2.5, 0, 2.5]) B(raft, 0.3, 0.1, 4.6, 0x7a5a3a, x, 0.26, 0.0);
    B(raft, 6.0, 0.08, 4.4, 0xb89a68, 0, 0.32, 0); const rsacks = []; for (let i = 0; i < 20; i++) { const s = B(raft, 0.8, 0.5, 0.55, 0xeee6d2, -2.4 + (i % 5) * 1.2, 0.62 + Math.floor(i / 10) * 0.5, -1.4 + Math.floor((i % 10) / 5) * 1.1 + (i >= 10 ? 0.3 : 0)); rsacks.push(s); }
    // ===== FLUTUANTES =====
    const flo = [[-6, -20, 0.05], [4, -21, -0.05], [14, -20, 0.08]].map(([x, z, ry], k) => { const g2 = new T.Group(); g.add(g2); for (let i = 0; i < 10; i++) { const l = Cy(g2, 0.26, 0.26, 6.0, 0xa88a5a, 0, -1.25, -2.4 + i * 0.53, { seg: 8 }); l.rotation.z = Math.PI / 2; }
      const h = mkHouse(g2, k + 2, false); h.position.y = -2.37; return [g2, x, z, ry]; });
    // cordas
    const ropeG = new T.BufferGeometry(); const ropeP = new Float32Array(8 * 6); ropeG.setAttribute('position', new T.BufferAttribute(ropeP, 3)); const ropes = new T.LineSegments(ropeG, new T.LineBasicMaterial({ color: 0xe8d8a8 })); ropes.frustumCulled = false; g.add(ropes);
    // ===== CANOAS =====
    const mkCanoe = (col) => { const c = new T.Group(); g.add(c); B(c, 0.9, 0.32, 3.4, col, 0, 0, 0); for (const sz of [-1, 1]) { const e = new T.Mesh(new T.ConeGeometry(0.5, 1.2, 4), lam(col)); e.rotation.set(sz * Math.PI / 2, 0, 0); e.scale.set(0.9, 1, 0.32 / 0.5 * 0.7); e.rotation.order = 'XYZ'; e.position.set(0, 0, sz * 2.3); c.add(e); }
      B(c, 0.8, 0.06, 0.25, 0x6a4a2a, 0, 0.17, 0.6); B(c, 0.8, 0.06, 0.25, 0x6a4a2a, 0, 0.17, -0.9); return c; };
    const canoes = [mkCanoe(0x2a6aa8), mkCanoe(0xc84a3a)];
    // ===== CHUVA =====
    const NR = 2600; const rp = new Float32Array(NR * 6); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 120 - 60, R() * 30, R() * 120 - 70, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.LineSegments(rg, new T.LineBasicMaterial({ color: 0xc8d4e0, transparent: true, opacity: 0.55 })); rain.frustumCulled = false; g.add(rain);
    // estrelas
    const stp = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { const a = R() * Math.PI * 2, e = 0.15 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 500; stp[i * 3 + 1] = Math.sin(e) * 500; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 500; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); g.add(stars);
    g.userData.sumauma = [-27, 0, 15]; g.userData.raft = raft; g.userData.flo = flo;

    return { bg: 0xa8cce0, fog: [0xc8dce0, 90, 520], hemi: [0xffffff, 0x5a6a3a, 1.0], sun: [0xfff2d8, 1.0, [50, 80, 40]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn';
        const topc = st ? 0x3a4248 : ni ? 0x040818 : du ? 0x3a3a7a : da ? 0x5a7ab8 : 0x3a86d0, hor = st ? 0x6a747a : ni ? 0x121c3a : du ? 0xff9a5a : da ? 0xffc8a0 : 0xd8ecf0; skyM.userData.set(topc, hor);
        const mist = p.mist || 0; this.bg = hor;
        this.fog = st ? [0x5a646a, 25, 220] : ni ? [0x0c1430, 60, 500] : du ? [0xd8987a, 90, 520] : da ? [0xe8c8b0, 40 - mist * 25, 380 - mist * 250] : [0xc8dce0, 90 - mist * 60, 520 - mist * 380];
        this.hemi = st ? [0xb8c4cc, 0x3a4038, 0.7] : ni ? [0x7a90d8, 0x101830, 0.5] : du ? [0xffd0b0, 0x3a3050, 0.9] : da ? [0xffe0c8, 0x4a5040, 0.95] : [0xffffff, 0x5a6a3a, 1.0];
        this.sun = st ? [0xc8d4dc, 0.3, [20, 60, -40]] : ni ? [0x9ab4ff, 0.3, [-30, 60, 20]] : du ? [0xffa060, 0.85, [80, 25, 60]] : da ? [0xffc890, 0.8, [-80, 25, -30]] : [0xfff2d8, 1.0, [50, 80, 40]];
        stars.visible = ni && p.stars !== false;
        // água
        const wy = p.water ?? -2.6; water.position.y = wy; const wa = WG.attributes.position.array; const fl = p.flow ?? 1; const amp = st ? 0.18 : 0.06;
        for (let i = 0; i < wa.length; i += 3) wa[i + 1] = Math.sin(wb[i] * 0.35 + t * 1.6 * fl) * amp + Math.cos(wb[i + 2] * 0.5 + t * 1.1) * amp * 0.6;
        WG.attributes.position.needsUpdate = true; WG.computeVertexNormals(); waterM.color.set(st || ni ? 0x5a4a38 : 0x9a7448); wtex.offset.x = t * 0.02 * fl;
        // floresta cinza
        const gk = p.gray || 0; if (canI.userData.gk !== gk) { canI.userData.gk = gk; const gy2 = new T.Color(0x7a7a72); for (let i = 0; i < canBase.length; i++) { cc.copy(canBase[i]).lerp(gy2, gk); canI.setColorAt(i, cc); } canI.instanceColor.needsUpdate = true; }
        // janelas
        const pw = p.power ?? (ni || st ? 1 : 0); winM.forEach((w, i) => w.material.color.set(pw > 0.5 && (ni || du || st || da) ? (i % 3 ? 0xffd98a : 0xffc070) : 0x2a3440));
        // galpão
        const sk = p.sacks ?? 1; sacks.forEach((s, i) => s.visible = i < sk * sacks.length);
        // roça
        const pl = p.plant ?? 1; crops.forEach((c, i) => { const s = clamp(pl * 1.3 - (i % 7) * 0.05); c.visible = s > 0.03; c.scale.setScalar(Math.max(0.01, s)); });
        // jangada
        const rk = p.raft || 0; raft.visible = rk > 0; const rx = -17, rz = 1.2; const rgy = H(rx, rz); const ry = Math.max(rgy + 0.25, wy + 0.05); raft.position.set(rx + (p.raftX || 0), ry + (wy > rgy ? Math.sin(t * 1.3) * 0.05 : 0), rz + (p.raftZ || 0)); raft.rotation.z = wy > rgy ? Math.sin(t * 0.9) * 0.02 : 0;
        const rsk = p.raftSacks || 0; rsacks.forEach((s, i) => s.visible = i < rsk * rsacks.length);
        // flutuantes
        const nf = p.float || 0; flo.forEach(([g2, x, z, r0], i) => { g2.visible = i < nf; g2.position.set(x, wy + 1.15 + Math.sin(t * 1.1 + i) * 0.04, z); g2.rotation.set(Math.sin(t * 0.8 + i) * 0.012, r0, Math.cos(t * 0.7 + i) * 0.012); });
        // cordas (sumaúma -> jangada/flutuantes)
        let n = 0; const S = [-27 + 2.0, 1.6, 15 - 1.2]; const push = (a, b) => { ropeP.set([...a, ...b], n * 6); n++; };
        if (p.ropes) { if (rk > 0) { push(S, [raft.position.x - 2.8, raft.position.y + 0.3, raft.position.z + 1.8]); push([S[0] + 0.5, 1.2, S[2] - 1], [raft.position.x + 2.8, raft.position.y + 0.3, raft.position.z + 1.8]); }
          flo.forEach(([g2], i) => { if (g2.visible) push([S[0] + 1, 2.2 + i * 0.4, S[2] - 1.5], [g2.position.x - 2.5, g2.position.y - 0.9, g2.position.z + 2.4]); }); }
        ropeG.setDrawRange(0, n * 2); ropeG.attributes.position.needsUpdate = true; ropes.visible = n > 0;
        // canoas
        const cv = p.canoes !== false; canoes.forEach((c, i) => { c.visible = cv; c.position.set(i ? 17.5 : 24.5, wy + 0.12 + Math.sin(t * 1.5 + i * 2) * 0.04, i ? -8 : -5); c.rotation.set(Math.sin(t + i) * 0.03, i ? 0.4 : -0.2, 0); });
        // chuva
        const rn = p.rain ?? (st ? 1 : 0); rain.visible = rn > 0; if (rn > 0) { const nn = Math.floor(NR * rn); for (let i = 0; i < NR; i++) { const s = rs[i]; const o = i * 6; if (i >= nn) { rp.fill(0, o, o + 6); continue; } const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30 - 2; const x = s[0] + y * 0.12, z = s[2]; rp[o] = x; rp[o + 1] = y; rp[o + 2] = z; rp[o + 3] = x - 0.08; rp[o + 4] = y + 0.9; rp[o + 5] = z; } rg.attributes.position.needsUpdate = true; }
      } };
  });
}
