// Cenário "alpes": Vila Edelvais num vale dos Alpes (longo "recomeçar nos Alpes").
//  - VALE: chão plano y≈0 de z −18 até +60 (sobe devagar depois), encosta íngreme da montanha em −z (z<−18, ~37°), picos nevados atrás (z −260..−320).
//    Altura em ALP_H(x,z). FLORESTA de pinheiros na encosta (z −20..−95) MENOS no CORREDOR (faixa sem árvores em x≈ALP_CX ±6, uma calha rasa).
//    Pé do corredor (zona de parada da avalanche) = ALP_RUN (x 18, z −16..0). Casas (chalés) em ALP_HOUSES [x, z, ry, cor] (porta pra +z local).
//    IGREJA DE PEDRA em ALP_CHURCH (−16,·,4), porta pra +z em ALP_DOOR (−15,1,·,10), torre atrás com o sino virado pra vila (p.bell 0..1; sino em ≈(−16,9, 11,7, −2,1)). Riacho em x≈−34 com rodinha d'água (p.power 0..1).
//    Poste/varal: postes de luz na rua central (z=8). Placa da regra em ALP_SIGN (p.sign texto curto; canvas).
//  - Clima: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'summer' (summer = verde, sem neve no vale), p.snow 0..1 (neve no chão), p.snowfall 0..1, p.wind 0..1,
//    p.lamp (janelas), p.stars, p.smoke.
//  - AVALANCHE: p.crack 0..1 (linha de fratura no topo do corredor, z≈−120), p.aval 0..1 (frente desce o corredor: z de −125 até −4; nuvem de pó),
//    p.debris 0..1 (monte de neve dura no pé do corredor), p.probes [[x,z,fundo]] varas de sonda fincadas, p.hole [x,z,r] buraco cavado,
//    p.plant 0..1 (pinheirinhos plantados no corredor, final).
//  - VACAS com sino: p.cows [[x,z,ry,walk]] (até 12; y automático).
//  - CACHORRA (São Bernardo filhote): p.dog {x,y?,z,ry,walk,run,dig,bark,s}; y automático = ALP_H se não vier.
//  - INTERIOR DA IGREJA em ALP_IN (300,0,0): nave de pedra x ±4, z ±6 (câmera |x|<3,6, z<5,6), bancos em z −2..3, altar em z −5, velas (luz quente).
import * as T from 'three';
export const ALP_CX = 18;
export const ALP_RUN = [18, -8];
export const ALP_CHURCH = [-16, 4];
export const ALP_SIGN = [13, 8];
export const ALP_DOOR = [-15.1, 10];
export const ALP_IN = [300, 0, 0];
export const ALP_HOUSES = [[-6, -2, 0.05, 0xa0623a], [3, -4, -0.1, 0x8a5030], [-24, -6, 0.3, 0xb07a4a], [-30, 10, 0.5, 0x8a5030], [8, 16, PI_(1), 0xa0623a], [-4, 18, PI_(1) + 0.1, 0xb07a4a], [16, 22, PI_(1) - 0.2, 0x8a5030], [-14, 22, PI_(1) - 0.1, 0xa0623a], [26, 6, -0.6, 0xb07a4a]];
function PI_(k) { return Math.PI * k; }
export const ALP_H = (x, z) => { let y = 0; if (z < -18) { const d = -18 - z; y = d * 0.75 + Math.sin(x * 0.07) * 2.2 * Math.min(1, d / 20) - 1.6 * Math.exp(-(((x - ALP_CX) / 6) ** 2)) * Math.min(1, d / 6); }
  if (z > 60) y += (z - 60) * 0.35; const ax = Math.abs(x); if (ax > 70) y += (ax - 70) * 0.6; return y; };
export function alpesEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('alpes', (g) => {
    const R = rng(3939), PI = Math.PI, skyM = sky(g, 2600); g.userData.H = ALP_H;
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    // ===== terreno =====
    const grassT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#6a9a44'; x.fillRect(0, 0, w, h); const r2 = rng(5); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${70 + r2() * 50},${120 + r2() * 50},${40 + r2() * 30},.6)`; x.fillRect(r2() * w, r2() * h, 3, 3); } for (let i = 0; i < 60; i++) { x.fillStyle = ['#ffffff', '#f2d23a', '#c070d0'][i % 3]; x.fillRect(r2() * w, r2() * h, 3, 3); } });
    grassT.wrapS = grassT.wrapT = T.RepeatWrapping; grassT.repeat.set(40, 40);
    const snowT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#f2f5f9'; x.fillRect(0, 0, w, h); const r2 = rng(6); for (let i = 0; i < 500; i++) { const v = 220 + r2() * 30; x.fillStyle = `rgba(${v - 10},${v},${255},.5)`; x.fillRect(r2() * w, r2() * h, 4, 2); } });
    snowT.wrapS = snowT.wrapT = T.RepeatWrapping; snowT.repeat.set(40, 40);
    const landM = new T.MeshLambertMaterial({ map: grassT, vertexColors: true }); const landG = new T.PlaneGeometry(400, 260, 200, 170); landG.rotateX(-PI / 2); landG.translate(0, 0, -50);
    const cols = new Float32Array(landG.attributes.position.count * 3);
    { const a = landG.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, ALP_H(x, z)); } landG.computeVertexNormals(); }
    landG.setAttribute('color', new T.BufferAttribute(cols, 3)); const land = new T.Mesh(landG, landM); g.add(land);
    const paintLand = (snow) => { const a = landG.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = a.getY(i); const rock = z < -100 ? Math.min(1, (-100 - z) / 30) * 0.5 : 0; const c = new T.Color(1, 1, 1);
        if (!snow) { const hi = Math.min(1, Math.max(0, (y - 50) / 25)); c.lerp(new T.Color(0.62, 0.62, 0.62), Math.max(rock, hi * 0.8)); if (y > 70) c.set(0.95, 0.97, 1); } else c.lerp(new T.Color(0.85, 0.88, 0.92), rock * 0.6);
        cols.set([c.r, c.g, c.b], i * 3); } landG.attributes.color.needsUpdate = true; };
    // picos ao fundo
    const peaks = new T.Group(); g.add(peaks); const rockM = lam(0x7a7c84), capM = lam(0xf4f7fb);
    for (let i = 0; i < 14; i++) { const h = 150 + R() * 130, r = 90 + R() * 60; const x = -650 + i * 100 + (R() - 0.5) * 40, z = -300 - R() * 80; const m = new T.Mesh(new T.ConeGeometry(r, h, 5 + (i % 3)), rockM); m.position.set(x, h / 2 + 40, z); m.rotation.y = R() * 3; peaks.add(m);
      const cap = new T.Mesh(new T.ConeGeometry(r * 0.42, h * 0.42, 5 + (i % 3)), capM); cap.position.set(x, 40 + h - h * 0.21 + 0.5, z); cap.rotation.y = m.rotation.y; peaks.add(cap); }
    { const h = 330, m = new T.Mesh(new T.ConeGeometry(110, h, 4), rockM); m.position.set(60, h / 2 + 40, -360); m.rotation.y = 0.5; m.scale.set(1, 1, 0.8); peaks.add(m); const cap = new T.Mesh(new T.ConeGeometry(48, 145, 4), capM); cap.position.set(60, 40 + h - 72, -360); cap.rotation.y = 0.5; cap.scale.set(1, 1, 0.8); peaks.add(cap); }
    // ===== floresta (instanciada) =====
    const NT = 1500; const treeG = new T.ConeGeometry(1.6, 6, 7); treeG.translate(0, 4, 0); const trunkG = new T.CylinderGeometry(0.22, 0.28, 1.4, 6); trunkG.translate(0, 0.7, 0);
    const treeM = lam(0x2f5a3a), trunkM = lam(0x5a3a22); const trees = new T.InstancedMesh(treeG, treeM, NT), trunks = new T.InstancedMesh(trunkG, trunkM, NT);
    const capTG = new T.ConeGeometry(1.15, 2.6, 7); capTG.translate(0, 6.0, 0); const treeCaps = new T.InstancedMesh(capTG, lam(0xf6f8fb), NT);
    { const d = new T.Object3D(); let n = 0; for (let k = 0; k < 6000 && n < NT; k++) { const x = -120 + R() * 240, z = -18 - R() * 82; if (Math.abs(x - ALP_CX) < 7.5 + R() * 2) continue; if (z > -24 && x > -40 && x < 40 && R() < 0.6) continue; const s = 0.8 + R() * 0.6;
        d.position.set(x, ALP_H(x, z) - 0.2, z); d.rotation.y = R() * 6; d.scale.set(s, s * (0.9 + R() * 0.4), s); d.updateMatrix(); trees.setMatrixAt(n, d.matrix); trunks.setMatrixAt(n, d.matrix); treeCaps.setMatrixAt(n, d.matrix); n++; }
      for (const [x, z] of [[-40, 30], [-46, 40], [36, 34], [44, 26], [-52, 14], [50, 12], [-36, 48], [30, 50]]) { if (n >= NT) break; d.position.set(x, ALP_H(x, z), z); d.scale.setScalar(1.1); d.updateMatrix(); trees.setMatrixAt(n, d.matrix); trunks.setMatrixAt(n, d.matrix); treeCaps.setMatrixAt(n, d.matrix); n++; }
      trees.count = trunks.count = treeCaps.count = n; }
    g.add(trees, trunks, treeCaps);
    // pedras no alto da encosta
    { const rM = new T.MeshLambertMaterial({ color: 0x5a5e66, flatShading: true }); for (let i = 0; i < 70; i++) { const x = -110 + R() * 220, z = -100 - R() * 75; if (Math.abs(x - ALP_CX) < 9) continue; const s = 1.5 + R() * 4; const m = new T.Mesh(new T.IcosahedronGeometry(s, 0), rM); m.position.set(x, ALP_H(x, z) - s * 0.3, z); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.6; g.add(m); } }
    // pinheirinhos no corredor (final)
    const sprouts = []; for (let i = 0; i < 70; i++) { const x = ALP_CX + (R() - 0.5) * 11, z = -20 - R() * 80; const q = new T.Group(); q.position.set(x, ALP_H(x, z), z); const c = new T.Mesh(new T.ConeGeometry(0.5, 1.4, 6), lam(0x3a7a44)); c.position.y = 0.8; q.add(c); q.userData.th = R(); q.visible = false; g.add(q); sprouts.push(q); }
    // ===== chalés =====
    const woodT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#9a6034'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(60,30,10,.6)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 16); x.lineTo(w, i * 16); x.stroke(); } });
    const winM = new T.MeshBasicMaterial({ color: 0xffd27a }); const roofSnowM = lam(0xf4f7fb), roofM = lam(0x5a3a2a); const stoneM = lam(0xb8b4ac);
    const mkHouse = (col) => { const h = new T.Group(); const bw = 6, bd = 5, bh = 3.0; box(h, bw, 1.2, bd, stoneM, 0, 0.6, 0); const wm = new T.MeshLambertMaterial({ map: woodT, color: col | 0x404040 }); box(h, bw, bh - 1.2, bd, wm, 0, 1.2 + (bh - 1.2) / 2, 0);
      const roof = new T.Group(); roof.position.y = bh; h.add(roof); const rs = [];
      for (const s of [-1, 1]) { const r = box(roof, bw + 1.6, 0.3, bd / 2 / Math.cos(0.55) + 0.9, roofM, 0, 0.75, s * (bd / 4 + 0.15), [s * 0.55, 0, 0]); const sn = box(roof, bw + 1.6, 0.25, bd / 2 / Math.cos(0.55) + 0.9, roofSnowM, 0, 0.95, s * (bd / 4 + 0.15) - s * 0.05, [s * 0.55, 0, 0]); rs.push(sn); }
      const gab = new T.Shape(); gab.moveTo(-bd / 2, 0); gab.lineTo(0, 1.75); gab.lineTo(bd / 2, 0); gab.lineTo(-bd / 2, 0); const gg = new T.ShapeGeometry(gab); for (const s of [-1, 1]) { const m = new T.Mesh(gg, wm); m.rotation.y = PI / 2 * s; m.position.set(s * bw / 2, bh, 0); h.add(m); }
      box(h, 1.0, 1.9, 0.12, 0x4a2a16, 0, 0.95, bd / 2 + 0.04); const wins = [];
      for (const x of [-1.8, 1.8]) { box(h, 1.1, 1.0, 0.1, 0xffffff, x, 1.9, bd / 2 + 0.03); wins.push(box(h, 0.9, 0.8, 0.12, winM, x, 1.9, bd / 2 + 0.05)); for (const s of [-1, 1]) box(h, 0.4, 1.0, 0.08, 0x2a6a3a, x + s * 0.78, 1.9, bd / 2 + 0.06); box(h, 1.1, 0.25, 0.4, 0xc03030, x, 1.3, bd / 2 + 0.2); }
      box(h, bw + 0.4, 0.15, 1.2, 0x6a4020, 0, 3.0, bd / 2 + 0.6); // varandinha
      box(h, 0.6, 1.4, 0.6, 0x8a8a8a, 1.8, bh + 1.4, -0.8); h.userData = { rs, wins, chim: new T.Vector3(1.8, bh + 2.2, -0.8) }; return h; };
    const houses = ALP_HOUSES.map(([x, z, ry, col]) => { const h = mkHouse(col); h.position.set(x, ALP_H(x, z), z); h.rotation.y = ry; g.add(h); return h; });
    // ===== igreja de pedra =====
    const church = new T.Group(); church.position.set(ALP_CHURCH[0], 0, ALP_CHURCH[1]); church.rotation.y = PI + 0.15; g.add(church);
    const stT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#c8c2b6'; x.fillRect(0, 0, w, h); const r2 = rng(9); x.strokeStyle = 'rgba(90,85,75,.6)'; x.lineWidth = 2; for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { x.strokeRect(k * 32 + (r % 2) * 16, r * 16, 32, 16); } for (let i = 0; i < 80; i++) { x.fillStyle = `rgba(${150 + r2() * 40},${145 + r2() * 40},${135 + r2() * 40},.5)`; x.fillRect(r2() * w, r2() * h, 10, 6); } });
    const chM = new T.MeshLambertMaterial({ map: stT }); box(church, 8, 6, 12, chM, 0, 3, 0);
    const chRoof = []; for (const s of [-1, 1]) chRoof.push(box(church, 4.9, 0.3, 13, roofM, s * 2.2, 7.2, 0, [0, 0, -s * 0.62]));
    const chRoofS = []; for (const s of [-1, 1]) chRoofS.push(box(church, 4.9, 0.2, 13, roofSnowM, s * 2.2, 7.42, 0, [0, 0, -s * 0.62]));
    { const gab = new T.Shape(); gab.moveTo(-4, 0); gab.lineTo(0, 2.9); gab.lineTo(4, 0); gab.lineTo(-4, 0); const m = new T.Mesh(new T.ShapeGeometry(gab), chM); m.position.set(0, 6, 6.01); church.add(m); const m2 = m.clone(); m2.position.z = -6.01; m2.rotation.y = PI; church.add(m2); }
    const tower = new T.Group(); tower.position.set(0, 0, 7.6); church.add(tower); box(tower, 3.4, 13, 3.4, chM, 0, 6.5, 0); const spire = new T.Mesh(new T.ConeGeometry(2.6, 6, 4), roofM); spire.rotation.y = PI / 4; spire.position.y = 16; tower.add(spire);
    box(tower, 1.6, 2.0, 0.2, 0x1a1a1a, 0, 11, -1.65); const bell = new T.Group(); bell.position.set(0, 11.7, -1.4); tower.add(bell); { const b = new T.Mesh(new T.CylinderGeometry(0.3, 0.65, 0.9, 12, 1, true), new T.MeshLambertMaterial({ color: 0xd8a830, side: T.DoubleSide })); b.position.y = -0.5; bell.add(b); }
    cyl(tower, 0.05, 0.05, 1.4, 0xd8a830, 0, 19.6, 0, 6); box(tower, 0.8, 0.08, 0.08, 0xd8a830, 0, 19.8, 0);
    box(church, 1.8, 3.0, 0.2, 0x3a2216, 0, 1.5, -6.05); const chWin = []; for (const z of [-3, 0, 3]) for (const s of [-1, 1]) chWin.push(box(church, 0.12, 1.6, 0.8, winM, s * 4.02, 3.6, z));
    // ===== riacho + rodinha d'água =====
    const creekM = new T.MeshLambertMaterial({ color: 0x5a9ab8 }); for (let z = -20; z < 70; z += 5) { const m = new T.Mesh(new T.PlaneGeometry(3, 5.4), creekM); m.rotation.x = -PI / 2; m.position.set(-36 + Math.sin(z * 0.08) * 3, 0.06, z); g.add(m); }
    const wheel = new T.Group(); wheel.position.set(-33.5, 1.6, 0); g.add(wheel); const wheelR = new T.Group(); wheel.add(wheelR); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; box(wheelR, 0.2, 0.7, 1.2, 0x6a4020, 0, Math.sin(a) * 1.5, Math.cos(a) * 1.5, [a, 0, 0]); } cyl(wheelR, 1.5, 1.5, 0.15, 0x5a3a1c, 0, 0, 0, 16, [0, 0, PI / 2]);
    box(g, 3, 3, 3, new T.MeshLambertMaterial({ map: woodT }), -31, 1.5, 0); const wheelL = box(g, 0.8, 0.7, 0.08, winM, -31, 1.8, 1.55);
    // postes de luz + placa
    const poles = []; for (const x of [-12, -2, 8, 18]) { const q = new T.Group(); q.position.set(x, 0, 8); g.add(q); cyl(q, 0.07, 0.09, 3.4, 0x333333, 0, 1.7, 0, 6); const l = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), basic(0xffe9a8)); l.position.y = 3.5; q.add(l); const L = new T.PointLight(0xffd9a0, 0, 16, 1.3); L.position.y = 3.2; q.add(L); q.userData = { l, L }; poles.push(q); }
    const signC = document.createElement('canvas'); signC.width = 512; signC.height = 256; const signX = signC.getContext('2d'); const signTex = new T.CanvasTexture(signC); signTex.colorSpace = T.SRGBColorSpace;
    const sign = new T.Group(); sign.position.set(ALP_SIGN[0], 0, ALP_SIGN[1]); g.add(sign); for (const s of [-1, 1]) cyl(sign, 0.07, 0.07, 2.4, 0x5a3a1c, s * 1.1, 1.2, 0, 6); const signP = new T.Mesh(new T.PlaneGeometry(2.6, 1.3), new T.MeshLambertMaterial({ map: signTex })); signP.position.set(0, 1.9, 0.05); sign.add(signP); box(sign, 2.7, 1.4, 0.06, 0x5a3a1c, 0, 1.9, 0);
    let signTxt = null; const drawSign = (txt) => { if (txt === signTxt) return; signTxt = txt; signX.fillStyle = '#f2e6c8'; signX.fillRect(0, 0, 512, 256); signX.fillStyle = '#7a2a1a'; signX.textAlign = 'center'; const L = String(txt || '').split('|'); signX.font = '900 36px Inter, sans-serif'; L.forEach((l, i) => signX.fillText(l, 256, 128 - (L.length - 1) * 30 + i * 60 + 18)); signTex.needsUpdate = true; };
    // ===== avalanche =====
    const AV = new T.Group(); g.add(AV); const avM = new T.MeshLambertMaterial({ color: 0xf4f7fb }); const tongueG = new T.PlaneGeometry(13, 1, 10, 60); const tongue = new T.Mesh(tongueG, avM); AV.add(tongue); const tg0 = tongueG.attributes.position.array.slice();
    const cloud = []; for (let i = 0; i < 90; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xf6f8fb })); AV.add(s); cloud.push([s, R(), R(), R()]); }
    const crack = box(g, 16, 1.2, 1.4, basic(0x1a2232), ALP_CX, ALP_H(ALP_CX, -120) + 0.6, -120);
    const debrisG = new T.Group(); g.add(debrisG); const chunks = []; for (let i = 0; i < 70; i++) { const s = 0.4 + R() * 1.1; const m = new T.Mesh(new T.IcosahedronGeometry(s, 0), new T.MeshLambertMaterial({ color: 0xeef2f6, flatShading: true })); const x = ALP_CX + (R() - 0.5) * 16, z = -20 + R() * 20; m.position.set(x, 0, z); m.rotation.set(R() * 3, R() * 3, R() * 3); m.userData.p = [x, z, s]; debrisG.add(m); chunks.push(m); }
    const moundG = new T.SphereGeometry(1, 24, 10, 0, PI * 2, 0, PI / 2); const mound = new T.Mesh(moundG, new T.MeshLambertMaterial({ color: 0xeef2f7 })); mound.position.set(ALP_CX, -0.1, -9); g.add(mound);
    const probes = []; for (let i = 0; i < 24; i++) { const m = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 2.6, 5), lam(i % 2 ? 0xd62828 : 0xf2c200)); m.visible = false; g.add(m); probes.push(m); }
    const hole = new T.Mesh(new T.CircleGeometry(1, 20), lam(0x9aa8bc)); hole.rotation.x = -PI / 2; g.add(hole); const holeRim = []; for (let i = 0; i < 10; i++) { const m = new T.Mesh(new T.SphereGeometry(0.5, 8, 6), lam(0xf2f5f8)); m.scale.y = 0.5; g.add(m); holeRim.push(m); }
    // ===== vacas =====
    const cows = []; for (let i = 0; i < 12; i++) { const q = new T.Group(); const fur = lam(i % 3 === 2 ? 0x3a2a20 : 0x8a5a32); const wh = lam(0xf2efe8); box(q, 0.75, 0.7, 1.5, fur, 0, 1.0, 0); box(q, 0.77, 0.4, 0.6, wh, 0, 1.05, 0.2);
      const hd = new T.Group(); hd.position.set(0, 1.25, 0.85); q.add(hd); box(hd, 0.45, 0.45, 0.55, wh, 0, 0, 0.1); for (const s of [-1, 1]) { const hn = new T.Mesh(new T.ConeGeometry(0.05, 0.25, 5), lam(0xe8e0c8)); hn.position.set(s * 0.22, 0.25, 0); hn.rotation.z = -s * 0.7; hd.add(hn); const e = new T.Mesh(new T.SphereGeometry(0.04, 6, 4), basic(0x111111)); e.position.set(s * 0.2, 0.08, 0.3); hd.add(e); }
      const cb = new T.Mesh(new T.CylinderGeometry(0.09, 0.15, 0.22, 8), lam(0xd8a830)); cb.position.set(0, -0.38, 0.05); hd.add(cb);
      const legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = new T.Group(); lg.position.set(sx * 0.25, 0.68, sz * 0.55); q.add(lg); const l = new T.Mesh(new T.BoxGeometry(0.14, 0.68, 0.14), fur); l.position.y = -0.34; lg.add(l); legs.push(lg); }
      q.userData = { legs, hd }; q.visible = false; g.add(q); cows.push(q); }
    // ===== cachorra (São Bernardo filhote) =====
    const dog = new T.Group(); g.add(dog); const dBr = lam(0xa0522d), dWh = lam(0xf6f2ea); const dBody = box(dog, 0.36, 0.32, 0.62, dBr, 0, 0.42, 0); box(dog, 0.37, 0.2, 0.5, dWh, 0, 0.34, 0.03);
    const dHead = new T.Group(); dHead.position.set(0, 0.62, 0.36); dog.add(dHead); box(dHead, 0.32, 0.3, 0.3, dBr, 0, 0, 0); box(dHead, 0.2, 0.16, 0.16, dWh, 0, -0.06, 0.2); box(dHead, 0.08, 0.06, 0.04, 0x111111, 0, -0.02, 0.29); box(dHead, 0.06, 0.28, 0.06, dWh, 0, 0.05, 0.15);
    for (const s of [-1, 1]) { box(dHead, 0.08, 0.2, 0.14, 0x6a3418, s * 0.18, -0.04, -0.02); const e = new T.Mesh(new T.SphereGeometry(0.035, 8, 6), basic(0x111111)); e.position.set(s * 0.08, 0.05, 0.155); dHead.add(e); }
    const dMouth = box(dHead, 0.12, 0.04, 0.1, 0x8a2a2a, 0, -0.15, 0.2);
    const dTail = new T.Group(); dTail.position.set(0, 0.52, -0.31); dog.add(dTail); box(dTail, 0.07, 0.07, 0.3, dBr, 0, 0.05, -0.12, [0.5, 0, 0]);
    const dLegs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = new T.Group(); lg.position.set(sx * 0.11, 0.3, sz * 0.22); dog.add(lg); box(lg, 0.1, 0.3, 0.1, dWh, 0, -0.15, 0); dLegs.push(lg); }
    // ===== interior da igreja =====
    const inG = new T.Group(); inG.position.set(...ALP_IN); g.add(inG); { const fl = new T.Mesh(new T.PlaneGeometry(8.4, 12.4), lam(0x8a7a6a)); fl.rotation.x = -PI / 2; fl.position.y = 0.01; inG.add(fl); const wM = new T.MeshLambertMaterial({ map: stT, side: T.DoubleSide });
      box(inG, 0.3, 6, 12.4, wM, -4.2, 3, 0); box(inG, 0.3, 6, 12.4, wM, 4.2, 3, 0); box(inG, 8.4, 6, 0.3, wM, 0, 3, -6.2); box(inG, 8.4, 6, 0.3, wM, 0, 3, 6.2); box(inG, 8.4, 0.2, 12.4, 0x5a3a2a, 0, 6, 0);
      for (let z = -2; z <= 3; z += 1.25) for (const s of [-1, 1]) { box(inG, 2.8, 0.12, 0.5, 0x7a4a26, s * 2.0, 0.5, z); box(inG, 2.8, 0.6, 0.08, 0x7a4a26, s * 2.0, 0.8, z - 0.24); }
      box(inG, 2.4, 1.0, 1.0, 0xe8e0d0, 0, 0.5, -5.0); box(inG, 0.12, 1.4, 0.12, 0xd8a830, 0, 2.0, -5.6); box(inG, 0.7, 0.12, 0.12, 0xd8a830, 0, 2.4, -5.6);
      for (const s of [-1, 1]) for (const z of [-3, 0, 3]) { const w = new T.Mesh(new T.PlaneGeometry(0.8, 1.6), new T.MeshBasicMaterial({ color: 0x2a3a5a })); w.position.set(s * 4.03, 3.6, z); w.rotation.y = -s * PI / 2; inG.add(w); }
      for (const x of [-0.8, -0.4, 0.4, 0.8]) { cyl(inG, 0.04, 0.04, 0.3, 0xf6f2e6, x, 1.15, -5.0, 6); const f = new T.Mesh(new T.SphereGeometry(0.05, 6, 4), basic(0xffc040)); f.position.set(x, 1.35, -5.0); inG.add(f); } }
    const candleL = new T.PointLight(0xffb060, 10, 14, 1.2); candleL.position.set(0, 2.2, -4.2); inG.add(candleL); const inLamp = new T.PointLight(0xffd8a0, 10, 16, 1.2); inLamp.position.set(0, 5, 1); inG.add(inLamp);
    // ===== neve caindo / estrelas / fumaça =====
    const NS = 2600, sp = new Float32Array(NS * 3), ss = []; for (let i = 0; i < NS; i++) ss.push([(R() - 0.5) * 120, R() * 40, (R() - 0.5) * 120, R()]);
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const snowP = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0.9 })); snowP.frustumCulled = false; g.add(snowP);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2000; stp[i * 3 + 1] = Math.sin(e) * 2000; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2000; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const smoke = []; for (let i = 0; i < 27; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.4 })); s.visible = false; g.add(s); smoke.push(s); }
    let snowState = null;
    return { bg: 0xc8d8e4, fog: [0xc8d8e4, 260, 1600], hemi: [0xeef4ff, 0x6a7a5a, 1.0], sun: [0xfff0dc, 0.9, [60, 90, 60]], far: 3200,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', st = tod === 'storm', su = tod === 'summer';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : st ? 0x5a6474 : 0x3a7ad0, hor = ni ? 0x141e38 : du ? 0xf0a070 : da ? 0xf8c8a8 : st ? 0x9aa4b0 : 0xd8e6f0;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? (p.snowfall ? [0x2a3456, 60, 420] : [0x141e38, 200, 1500]) : st ? [0xa4aeba, 25, 200] : [hor, 260, 1600];
        this.hemi = ni ? [0x8a9ec8, 0x3a4260, 0.85] : st ? [0xc8d0dc, 0x6a7080, 0.85] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : [0xf0f6ff, 0x7a8a6a, 1.0];
        this.sun = ni ? [0x9ab4ff, 0.25, [-30, 60, 40]] : st ? [0xd8e0ea, 0.25, [40, 60, 40]] : du ? [0xff9a50, 0.8, [-120, 30, 40]] : da ? [0xffb880, 0.8, [120, 25, 60]] : [0xfff4e0, 0.95, [60, 90, 60]];
        const sn = p.snow ?? (su ? 0 : 1); const snw = sn > 0.5; if (snowState !== snw) { snowState = snw; landM.map = snw ? snowT : grassT; landM.needsUpdate = true; paintLand(snw); }
        houses.forEach(h => h.userData.rs.forEach(r => r.visible = snw)); chRoofS.forEach(r => r.visible = snw); treeCaps.visible = snw; treeM.color.set(snw ? 0x2a4a34 : 0x2f5a3a);
        // luzes
        const lp = p.lamp ?? (ni || st || du ? 1 : 0); const pw = p.power ?? 1; winM.color.set(lp * pw > 0.05 ? 0xffd27a : 0x3a4450); wheelL.material = winM;
        poles.forEach(q => { const on = pw > 0.5 && lp > 0.05 && (ni || st || du); q.userData.l.material.color.set(on ? 0xffe9a8 : 0x555555); q.userData.L.intensity = on ? 10 : 0; });
        wheelR.rotation.x = pw > 0.5 ? -t * 1.6 : 0;
        const bl = p.bell || 0; bell.rotation.x = Math.sin(t * 7) * 0.7 * bl;
        drawSign(p.sign || 'NINGUÉM CONSTRÓI|NO CORREDOR'); sign.visible = p.sign !== false;
        // avalanche
        const ck = p.crack || 0; crack.visible = ck > 0.01; crack.scale.set(Math.max(0.05, ck), 1, 1);
        const av = p.aval || 0; AV.visible = av > 0.001 && av < 1.2;
        if (AV.visible) { const zf = -125 + Math.min(1, av) * 121; const a = tongueG.attributes.position; for (let i = 0; i < a.count; i++) { const x = tg0[i * 3], v = tg0[i * 3 + 1] + 0.5; const z = -125 + (zf + 125) * v; const xx = ALP_CX + x * (0.7 + 0.3 * v); a.setXYZ(i, xx, ALP_H(xx, z) + 0.6 + Math.sin(z * 0.4 + t * 9 + x) * 0.25 + (v > 0.92 ? (1 - v) * 15 : 1.2), z); } a.needsUpdate = true; tongueG.computeVertexNormals();
          const fade = av > 1 ? Math.max(0, 1 - (av - 1) / 0.2) : 1; cloud.forEach(([s, r1, r2, r3]) => { const back = r1 * 45; const z = Math.min(zf, -125 + back + 5) - back * 0.15; const zz = zf - back; if (zz < -128) { s.visible = false; return; } s.visible = true; const x = ALP_CX + (r2 - 0.5) * 16 * (1 + r1);
            s.position.set(x, ALP_H(x, zz) + 2 + r3 * 10 * (0.5 + r1) + Math.sin(t * 3 + r2 * 9) * 0.6, zz); s.scale.setScalar((7 + r3 * 12) * (0.6 + r1 * 0.8)); s.material.opacity = 0.85 * fade * (1 - r1 * 0.5); }); }
        const db = p.debris || 0; debrisG.visible = mound.visible = db > 0.01; mound.scale.set(9 * Math.max(0.05, db), 2.4 * db, 11 * Math.max(0.05, db)); chunks.forEach((m, i) => { const [x, z, s] = m.userData.p; const dx = (x - ALP_CX) / 9, dz = (z + 9) / 11; const r = dx * dx + dz * dz; m.visible = db > 0.01 && r < 1; m.position.y = Math.sqrt(Math.max(0, 1 - r)) * 2.4 * db - s * 0.3; });
        const PR = p.probes || []; probes.forEach((m, i) => { const q = PR[i]; m.visible = !!q; if (!q) return; const [x, z, d] = q; const base = db > 0.01 ? Math.sqrt(Math.max(0, 1 - ((x - ALP_CX) / 9) ** 2 - ((z + 9) / 11) ** 2)) * 2.4 * db : 0; m.position.set(x, base + 1.3 - (d || 0), z); m.rotation.z = 0.05 * Math.sin(i * 3); });
        const H = p.hole; hole.visible = !!H; holeRim.forEach(m => m.visible = !!H); if (H) { const [x, z, r] = H; const base = db > 0.01 ? Math.sqrt(Math.max(0, 1 - ((x - ALP_CX) / 9) ** 2 - ((z + 9) / 11) ** 2)) * 2.4 * db : 0; hole.position.set(x, base + 0.03, z); hole.scale.setScalar(r || 0.8); holeRim.forEach((m, i) => { const a = i / 10 * PI * 2; m.position.set(x + Math.cos(a) * (r || 0.8) * 1.25, base + 0.1, z + Math.sin(a) * (r || 0.8) * 1.25); }); }
        sprouts.forEach(q => { q.visible = (p.plant || 0) > q.userData.th; });
        // vacas
        const CW = p.cows || []; cows.forEach((q, i) => { const C = CW[i]; q.visible = !!C; if (!C) return; const [x, z, ry, wk] = C; q.position.set(x, ALP_H(x, z), z); q.rotation.y = ry || 0; q.userData.legs.forEach((lg, k) => lg.rotation.x = wk ? Math.sin(t * 6 + i + (k === 0 || k === 3 ? 0 : PI)) * 0.5 : 0); q.userData.hd.rotation.x = wk ? 0 : Math.sin(t * 0.7 + i) * 0.25 + 0.35; });
        // cachorra
        const D = p.dog; dog.visible = !!D; if (D) { const s = D.s ?? 1; dog.scale.setScalar(s); dog.position.set(D.x, D.y ?? ALP_H(D.x, D.z), D.z); dog.rotation.y = D.ry || 0; const sp2 = D.run ? 16 : D.walk ? 9 : 0;
          dLegs.forEach((lg, k) => lg.rotation.x = sp2 ? Math.sin(t * sp2 + (k === 0 || k === 3 ? 0 : PI)) * (D.run ? 0.9 : 0.5) : (D.dig && k < 2 ? -0.6 + Math.sin(t * 22 + k * PI) * 0.7 : 0));
          dog.rotation.x = D.dig ? 0.35 : 0; dHead.rotation.x = D.dig ? 0.5 : D.bark ? -0.4 + Math.sin(t * 14) * 0.15 : Math.sin(t * 2) * 0.05; dMouth.scale.y = D.bark ? 1 + (Math.sin(t * 14) > 0 ? 2 : 0) : 1; dTail.rotation.y = Math.sin(t * (D.bark || D.dig ? 14 : 7)) * 0.6; dBody.position.y = 0.42 + (sp2 ? Math.abs(Math.sin(t * sp2)) * 0.04 : 0); }
        // neve caindo
        const sf = p.snowfall ?? (st ? 1 : 0); snowP.visible = sf > 0.01; snowP.material.opacity = 0.9 * Math.min(1, sf * 1.3); const wd = p.wind ?? (st ? 1 : 0.15);
        if (sf > 0.01) { for (let i = 0; i < NS; i++) { const s = ss[i]; const y = ((s[1] - t * (2.0 + wd * 2) - s[3] * 30) % 40 + 40) % 40; sp[i * 3] = s[0] + Math.sin(t * 0.8 + s[3] * 9) * 0.8 + (40 - y) * (0.1 + wd * 0.7); sp[i * 3 + 1] = y; sp[i * 3 + 2] = s[2]; } sg.attributes.position.needsUpdate = true; const a2 = p.snowAt || [0, 0, 0]; snowP.position.set(a2[0] - wd * 14, a2.length > 2 ? a2[1] : 0, a2[a2.length - 1]); }
        stars.visible = (ni && !sf) || !!p.stars;
        const sm = p.smoke ?? (st ? 0 : 0.5); houses.forEach((h, i) => { for (let j = 0; j < 3; j++) { const s = smoke[i * 3 + j]; if (!s) continue; if (sm <= 0) { s.visible = false; continue; } const k = ((t * 0.15 + j / 3 + i * 0.27) % 1); const v = h.userData.chim.clone().applyMatrix4(h.matrixWorld); s.visible = true; s.position.set(v.x + k * 1.2, v.y + k * 3.5, v.z); s.scale.setScalar(0.6 + k * 2.2); s.material.opacity = 0.45 * sm * (1 - k); s.material.color.set(ni ? 0x8a94b0 : 0xdddddd); } });
        candleL.intensity = 10 + Math.sin(t * 9) * 1.2;
      } };
  });
}
