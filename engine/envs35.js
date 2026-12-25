// Cenário "fiorde": Vila Cascata num fiorde da Noruega (longo "recomeçar nos fiordes"). Água do fiorde em y=0 (z<0, corredor ao longo de x).
//  - MARGEM DA VILA (z>0): chão em FIO_H(x,z) (praia ~0,6 em z=0, sobe pra +z; MORRO DA IGREJA em FIO_HILL (−24,·,34), topo ~16 m; serra atrás z>70).
//    Casas de madeira com telhado de grama: FIO_LOW (beira d'água, as que a onda leva) e FIO_HIGH (lá no alto, vila nova do final; p.more).
//    Cada casa: [x, z, ry, cor]. Porta pra +z local (ry vira a casa). Cais em FIO_PIER (x=4, z 0..−7) com barcos (p.boats). Varal de bacalhau em FIO_RACK.
//    Igrejinha de madeira (stavkirke) no topo do morro, sino na torre (p.bell 0..1 balança). TRILHA do morro = FIO_TRAIL (lista de [x,z]; y = FIO_H).
//    Cachoeira grande atrás da vila (x≈34, z≈72) com riacho até o fiorde; casinha da turbina (p.power).
//  - MARGEM DE LÁ (z≈−90): paredão de pedra de ~140 m. PEDRA DO CORVO = bloco em FIO_ROCK (12, 92, −84) com p.crack 0..1 (rachadura atrás),
//    p.fall 0..1 (bloco escorrega/gira pra dentro d'água), p.splash 0..1 (coluna de água no impacto), p.sensors 'ok'|'alarm' (postes com luz).
//    Cachoeira "Sete Irmãs" no paredão (x≈−70).
//  - ONDA: p.wave = {z, h} crista atravessando o fiorde (de z≈−75 até ~+30), p.flood = nível da água subindo na margem (0..6).
//    p.wreck 0..1 = casas de baixo, cais e barcos destruídos (somem/viram destroços); p.debris = destroços boiando.
//  - Clima: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'gray', p.rain, p.bolt (0..1 flash), p.snow 0..1, p.stars, p.aurora, p.lamp (janelas), p.power 0..1, p.smoke.
//  - CABRAS: p.goats = [[x, z, ry, walk, cor?], ...] (até 30; y automático = FIO_H). A primeira é a Brigadeiro (marrom) se cor não vier.
//  - INTERIOR (casa da Marta) em FIO_IN (300,0,0): sala de madeira x ±3, z ±3 (câmera |x|<2,8, z<2,8), janela no fundo (z=−3) com o fiorde, mesa em (0,·,−1,2), fogão (2,2,·,−2,2).
import * as T from 'three';
export const FIO_HILL = [-24, 34];
export const FIO_LOW = [[-12, 9, 0.1, 0xb8322a], [-4, 7, -0.05, 0xe8dcc0], [4, 9, 0.08, 0xd89a2a], [12, 8, -0.1, 0xb8322a], [-8, 15, 0.2, 0xd89a2a], [8, 15, -0.15, 0xe8dcc0], [18, 13, -0.3, 0x6a7a8a]];
export const FIO_HIGH = [[-34, 30, 0.6, 0xb8322a], [-30, 44, 1.2, 0xe8dcc0], [-16, 44, -0.8, 0xd89a2a], [-12, 32, -0.9, 0xb8322a], [-36, 22, 0.3, 0x6a7a8a], [-20, 22, 0.0, 0xe8dcc0]];
export const FIO_PIER = [4, 0];
export const FIO_RACK = [-20, 6];
export const FIO_ROCK = [12, 92, -90];
export const FIO_IN = [300, 0, 0];
export const FIO_TRAIL = [[-10, 13], [-14, 15], [-19, 15.5], [-23, 17], [-19, 21], [-15, 24], [-18, 27.5], [-23, 29], [-24, 33]];
export const FIO_H = (x, z) => { if (z < -1) return -3; const base = 0.6 + Math.max(0, z) * 0.035 + Math.max(0, z - 55) ** 1.6 * 0.12;
  const dx = x - FIO_HILL[0], dz = z - FIO_HILL[1]; const hill = 16 * Math.exp(-(dx * dx + dz * dz) / (2 * 11 * 11));
  const beach = z < 2 ? (z + 1) / 3 * 0.6 : 0.6; return Math.min(base, base - 0.6 + beach) + hill; };
export function fiordeEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('fiorde', (g) => {
    const R = rng(3535), PI = Math.PI, skyM = sky(g, 2600); g.userData.H = FIO_H;
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    // ===== água do fiorde =====
    const waterM = new T.MeshLambertMaterial({ color: 0x1f5a6a, transparent: true, opacity: 0.94 }); const water = new T.Mesh(new T.PlaneGeometry(1400, 260, 140, 26), waterM); water.rotation.x = -PI / 2; water.position.set(0, 0, -40); g.add(water);
    const wpos = water.geometry.attributes.position, w0 = wpos.array.slice();
    // ===== margem da vila (terreno) =====
    const grassT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#5a8a3a'; x.fillRect(0, 0, w, h); const r2 = rng(5); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${60 + r2() * 50},${110 + r2() * 50},${40 + r2() * 30},.6)`; x.fillRect(r2() * w, r2() * h, 3, 3); } }); grassT.wrapS = grassT.wrapT = T.RepeatWrapping; grassT.repeat.set(30, 14);
    const landM = new T.MeshLambertMaterial({ map: grassT }); const landG = new T.PlaneGeometry(500, 140, 200, 90); landG.rotateX(-PI / 2); landG.translate(0, 0, 68);
    { const a = landG.attributes.position; const cols = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); const y = FIO_H(x, z); a.setY(i, y); const rock = Math.min(1, Math.max(0, (y - 22) / 25)), sand = z < 2.5 ? 1 : 0; const c = new T.Color(1, 1, 1).lerp(new T.Color(0.62, 0.62, 0.6), rock); if (sand) c.set(0.85, 0.8, 0.68); cols.set([c.r, c.g, c.b], i * 3); } landG.setAttribute('color', new T.BufferAttribute(cols, 3)); landG.computeVertexNormals(); }
    landM.vertexColors = true; const land = new T.Mesh(landG, landM); g.add(land);
    // ===== paredão do outro lado =====
    const rockT = cvs(512, 512, (x, w, h) => { x.fillStyle = '#6a7068'; x.fillRect(0, 0, w, h); const r2 = rng(7); for (let i = 0; i < 500; i++) { const v = 80 + r2() * 60; x.fillStyle = `rgba(${v},${v + 6},${v},.5)`; x.fillRect(r2() * w, r2() * h, 10 + r2() * 50, 3 + r2() * 14); } for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(60,100,50,${0.3 + r2() * 0.4})`; x.beginPath(); x.arc(r2() * w, r2() * h, 4 + r2() * 14, 0, 7); x.fill(); } x.strokeStyle = 'rgba(30,34,32,.5)'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { x.beginPath(); const xx = r2() * w; x.moveTo(xx, 0); x.lineTo(xx + (r2() - 0.5) * 60, h); x.stroke(); } });
    rockT.wrapS = rockT.wrapT = T.RepeatWrapping; rockT.repeat.set(10, 2); const wallG = new T.PlaneGeometry(1400, 200, 220, 40); { const a = wallG.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i) + 100; const n = Math.sin(x * 0.05) * 5 + Math.sin(x * 0.13 + y * 0.07) * 3 + Math.sin(x * 0.31) * 1.5; const top = 120 + Math.sin(x * 0.012) * 25 + Math.sin(x * 0.037) * 12; const yy = Math.min(y, top); a.setXYZ(i, x, yy - 4, -(n + (yy / 140) * 14 + (y > top ? (y - top) * 0.6 : 0))); } wallG.computeVertexNormals(); }
    const wall = new T.Mesh(wallG, new T.MeshLambertMaterial({ map: rockT })); wall.position.set(0, 0, -86); g.add(wall);
    // neve no topo do paredão e das serras
    for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.ConeGeometry(60 + R() * 40, 60 + R() * 40, 6), lam(0xe8eef4)); m.position.set(-600 + i * 110, 130, -160 - R() * 40); g.add(m); }
    for (let i = 0; i < 10; i++) { const m = new T.Mesh(new T.ConeGeometry(50 + R() * 40, 70 + R() * 50, 6), lam(i % 2 ? 0x7a8278 : 0x6a7268)); m.position.set(-450 + i * 100, 50, 150 + R() * 30); g.add(m); const s = new T.Mesh(new T.ConeGeometry(22, 22, 6), lam(0xf0f4f8)); s.position.set(m.position.x, m.position.y + m.geometry.parameters.height / 2 - 9, m.position.z); g.add(s); }
    // ===== Pedra do Corvo =====
    const slab = new T.Group(); g.add(slab); { const geo = new T.IcosahedronGeometry(1, 2); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); const n = 1 + 0.12 * Math.sin(x * 7 + y * 5) + 0.08 * Math.sin(z * 9 - x * 4); a.setXYZ(i, x * 24 * n, y * 18 * n, z * 8 * n); } geo.computeVertexNormals(); const m = new T.Mesh(geo, new T.MeshLambertMaterial({ map: rockT, color: 0xc8c0b4, flatShading: true })); slab.add(m); }
    const crack = box(g, 44, 1.2, 1, basic(0x0a0a0a), FIO_ROCK[0], FIO_ROCK[1] + 16.5, FIO_ROCK[2] + 1);
    const crack2 = box(g, 1.2, 26, 1, basic(0x0a0a0a), FIO_ROCK[0] - 24, FIO_ROCK[1] + 1, FIO_ROCK[2] + 4);
    const sensors = []; for (let i = 0; i < 3; i++) { const q = new T.Group(); q.position.set(FIO_ROCK[0] - 12 + i * 12, FIO_ROCK[1] + 17.5, FIO_ROCK[2] + 1); slab.add(q); cyl(q, 0.1, 0.1, 1.6, 0xdddddd, 0, 0.8, 0, 6); box(q, 0.5, 0.35, 0.35, 0xe8e8e8, 0, 1.7, 0); const l = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), basic(0x30ff60)); l.position.y = 2.0; q.add(l); q.userData.l = l; sensors.push(q); }
    sensors.forEach(q => q.position.sub(new T.Vector3(...FIO_ROCK)));
    const splash = new T.Group(); splash.position.set(FIO_ROCK[0], 0, -70); g.add(splash); const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    const spl = []; for (let i = 0; i < 26; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xf0f6f8 })); splash.add(s); spl.push([s, R(), R(), R()]); }
    // ===== cachoeiras =====
    const fallT = cvs(64, 256, (x, w, h) => { x.fillStyle = 'rgba(230,244,250,.85)'; x.fillRect(0, 0, w, h); const r2 = rng(11); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(${170 + r2() * 60},${210 + r2() * 40},${230},.8)`; x.fillRect(r2() * w, r2() * h, 2 + r2() * 4, 20 + r2() * 50); } }); fallT.wrapS = fallT.wrapT = T.RepeatWrapping;
    const fallM = new T.MeshBasicMaterial({ map: fallT, transparent: true, opacity: 0.9, depthWrite: false, side: T.DoubleSide });
    const fx = 34, fz = 72; const fB = FIO_H(fx, fz - 2); const bigFall = new T.Mesh(new T.PlaneGeometry(6, 50), fallM); bigFall.position.set(fx, fB + 24, fz); g.add(bigFall); { const cl = new T.Mesh(new T.BoxGeometry(40, 60, 8, 8, 8, 1), new T.MeshLambertMaterial({ map: rockT })); const a = cl.geometry.attributes.position; for (let i = 0; i < a.count; i++) if (a.getZ(i) < 0) a.setZ(i, a.getZ(i) + Math.sin(a.getX(i) * 0.5 + a.getY(i) * 0.3) * 1.5); cl.geometry.computeVertexNormals(); cl.position.set(fx, fB + 26, fz + 4.2); g.add(cl); }
    const foam = []; for (let i = 0; i < 6; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.6 })); s.position.set(fx + (i - 2.5) * 1.6, fB + 1.2, fz - 1.5); s.scale.setScalar(5); g.add(s); foam.push(s); }
    // riacho da cachoeira até o fiorde
    const creekM = new T.MeshLambertMaterial({ color: 0x4a8aa0 }); for (let z = 2; z < 68; z += 4) { const x = fx - (68 - z) * 0.18; const m = new T.Mesh(new T.PlaneGeometry(3.2, 4.4), creekM); m.rotation.x = -PI / 2; m.position.set(x, FIO_H(x, z) + 0.06, z); m.rotation.z = 0.18; g.add(m); }
    const turb = new T.Group(); turb.position.set(fx - 7, FIO_H(fx - 7, 60), 60); g.add(turb); box(turb, 4, 3, 4, 0xe8dcc0, 0, 1.5, 0); box(turb, 4.4, 0.4, 4.4, 0x4a6a3a, 0, 3.2, 0); const turbL = box(turb, 0.9, 0.9, 0.05, basic(0xffd060), 0, 1.6, 2.03);
    // ===== casas =====
    const sod = cvs(128, 128, (x, w, h) => { x.fillStyle = '#5a8a3a'; x.fillRect(0, 0, w, h); const r2 = rng(13); for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${70 + r2() * 40},${120 + r2() * 50},${40},.7)`; x.fillRect(r2() * w, r2() * h, 2, 6); } });
    const sodM = new T.MeshLambertMaterial({ map: sod }), snowRoofM = lam(0xf2f6fa); const winM = new T.MeshBasicMaterial({ color: 0xffd27a });
    const mkHouse = (col) => { const h = new T.Group(); const bw = 5, bd = 4, bh = 2.8; box(h, bw, bh, bd, col, 0, bh / 2, 0); for (const s of [-1, 1]) { box(h, bw + 0.1, 0.12, bd + 0.1, 0xffffff, 0, s > 0 ? bh : 0.06, 0); }
      const roof = new T.Group(); roof.position.y = bh; h.add(roof); const rs = []; for (const s of [-1, 1]) { const r = box(roof, bw + 0.8, 0.35, bd / 2 / Math.cos(0.6) + 0.5, sodM, 0, 0.62, s * bd / 4 + s * 0.05, [s * 0.6, 0, 0]); rs.push(r); }
      const gab = new T.Shape(); gab.moveTo(-bd / 2, 0); gab.lineTo(0, 1.4); gab.lineTo(bd / 2, 0); gab.lineTo(-bd / 2, 0); const gg = new T.ShapeGeometry(gab); for (const s of [-1, 1]) { const m = new T.Mesh(gg, lam(col)); m.rotation.y = PI / 2 * s; m.position.set(s * bw / 2, bh, 0); h.add(m); }
      box(h, 0.9, 1.8, 0.1, 0x5a3a22, 0, 0.9, bd / 2 + 0.03); const wins = []; for (const x of [-1.6, 1.6]) { box(h, 1.0, 0.9, 0.08, 0xffffff, x, 1.7, bd / 2 + 0.02); const w = box(h, 0.8, 0.7, 0.1, winM, x, 1.7, bd / 2 + 0.04); wins.push(w); }
      box(h, 0.5, 1.2, 0.5, 0x8a8a8a, 1.6, bh + 1.2, -0.6); h.userData = { rs, wins, chim: new T.Vector3(1.6, bh + 2, -0.6) }; return h; };
    const placeH = (L) => L.map(([x, z, ry, col]) => { const h = mkHouse(col); h.position.set(x, FIO_H(x, z) - 0.15, z); h.rotation.y = ry; g.add(h); return h; });
    const low = placeH(FIO_LOW), high = placeH(FIO_HIGH);
    // ===== cais + barcos =====
    const pier = new T.Group(); pier.position.set(FIO_PIER[0], 0, 0); g.add(pier); box(pier, 2.6, 0.25, 9, 0x8a6a48, 0, 0.75, -3); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) cyl(pier, 0.14, 0.14, 3, 0x5a4030, s * 1.2, -0.85, -6.8 + i * 2.2, 6);
    const mkBoat = (col) => { const b = new T.Group(); box(b, 1.8, 0.7, 5, col, 0, 0.35, 0); box(b, 1.4, 0.2, 4.6, 0xe8dcc0, 0, 0.62, 0); box(b, 1.27, 0.7, 1.27, col, 0, 0.35, 2.5, [0, PI / 4, 0]); cyl(b, 0.06, 0.06, 3.2, 0xe8e8e8, 0, 2.2, -0.3, 6); return b; };
    const boats = [[0.6, -5, 0.05, 0x2a5a9a], [7.4, -4.2, -0.1, 0xd8a020], [-6, -9, 0.6, 0xb8322a]].map(([x, z, ry, cc]) => { const b = mkBoat(cc); b.position.set(x, 0, z); b.rotation.y = ry; b.userData.p0 = [x, z, ry]; g.add(b); return b; });
    // ===== varal de bacalhau (hjell) =====
    const rack = new T.Group(); rack.position.set(FIO_RACK[0], FIO_H(...FIO_RACK), FIO_RACK[1]); rack.rotation.y = 0.2; g.add(rack); for (const s of [-1, 1]) for (const d of [-1, 1]) cyl(rack, 0.08, 0.1, 3.2, 0x6a5038, s * 3, 1.6, d * 0.7, 6, [d * 0.15, 0, 0]); cyl(rack, 0.06, 0.06, 6.6, 0x6a5038, 0, 3.0, 0, 6, [0, 0, PI / 2]);
    const fishM = lam(0xd8c8a0); for (let i = 0; i < 14; i++) { const f = new T.Mesh(new T.ConeGeometry(0.16, 1.1, 5), fishM); f.position.set(-2.8 + i * 0.43, 2.4, (i % 2 ? 0.12 : -0.12)); f.rotation.x = PI; f.scale.z = 0.4; rack.add(f); }
    // ===== igrejinha de madeira (stavkirke) =====
    const church = new T.Group(); const chX = FIO_HILL[0], chZ = FIO_HILL[1]; church.position.set(chX, FIO_H(chX, chZ) - 0.3, chZ); church.rotation.y = 0.5; g.add(church); const wd = 0x4a2c1a, wd2 = 0x3a2214;
    box(church, 6, 4, 9, wd, 0, 2, 0); for (let k = 0; k < 3; k++) { const r = new T.Mesh(new T.ConeGeometry(5.4 - k * 1.5, 2.4, 4), lam(wd2)); r.rotation.y = PI / 4; r.position.y = 4.8 + k * 2.2; r.scale.z = 1.4 - k * 0.2; church.add(r); }
    const tower = new T.Group(); tower.position.set(0, 10.5, 0); church.add(tower); box(tower, 2, 2.2, 2, wd, 0, 0, 0); const spire = new T.Mesh(new T.ConeGeometry(1.5, 4, 4), lam(wd2)); spire.rotation.y = PI / 4; spire.position.y = 3; tower.add(spire);
    const bell = new T.Group(); bell.position.set(0, 0.6, 1.02); tower.add(bell); { const b = new T.Mesh(new T.CylinderGeometry(0.25, 0.55, 0.8, 12, 1, true), new T.MeshLambertMaterial({ color: 0xd8a830, side: T.DoubleSide })); b.position.y = -0.5; bell.add(b); }
    const goatBell = new T.Mesh(new T.CylinderGeometry(0.12, 0.2, 0.3, 10), lam(0xd8a830)); goatBell.position.set(0.9, 0.2, 1.05); tower.add(goatBell);
    box(church, 1.4, 2.4, 0.1, 0x2a160c, 0, 1.2, 4.52); for (const s of [-1, 1]) { const dr = new T.Mesh(new T.TorusGeometry(0.5, 0.1, 6, 12, PI), lam(0xd8a830)); dr.position.set(0, 3.2, 4.52); church.add(dr); }
    // ===== trilha do morro =====
    const trailM = lam(0x8a6a48); for (let i = 0; i < FIO_TRAIL.length - 1; i++) { const [x0, z0] = FIO_TRAIL[i], [x1, z1] = FIO_TRAIL[i + 1]; const n = 8; for (let k = 0; k < n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n; const m = new T.Mesh(new T.CircleGeometry(0.9, 8), trailM); m.rotation.x = -PI / 2; m.position.set(x, FIO_H(x, z) + 0.05, z); g.add(m); } }
    // postes de luz
    const poles = []; for (const [x, z] of [[-8, 4], [0, 4], [8, 4], [-14, 19], [-20, 26]]) { const q = new T.Group(); q.position.set(x, FIO_H(x, z), z); g.add(q); cyl(q, 0.07, 0.09, 3.6, 0x333333, 0, 1.8, 0, 6); const l = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), basic(0xffe9a8)); l.position.y = 3.7; q.add(l); const L = new T.PointLight(0xffd9a0, 0, 14, 1.3); L.position.y = 3.4; q.add(L); q.userData = { l, L }; poles.push(q); }
    // ===== cabras =====
    const goats = []; for (let i = 0; i < 30; i++) { const q = new T.Group(); const c0 = i === 0 ? 0x8a5a32 : [0xf0ece4, 0xe0d8c8, 0x5a4a3a, 0xf4f0e8][i % 4]; const fur = lam(c0); const b = new T.Mesh(new T.BoxGeometry(0.42, 0.42, 0.85), fur); b.position.y = 0.72; q.add(b);
      const hd = new T.Group(); hd.position.set(0, 1.0, 0.5); q.add(hd); box(hd, 0.26, 0.3, 0.38, fur, 0, 0, 0.08); for (const s of [-1, 1]) { const hn = new T.Mesh(new T.ConeGeometry(0.04, 0.3, 5), lam(0x4a4030)); hn.position.set(s * 0.08, 0.24, -0.05); hn.rotation.x = -0.6; hd.add(hn); const e = new T.Mesh(new T.SphereGeometry(0.035, 6, 4), basic(0x111111)); e.position.set(s * 0.12, 0.05, 0.16); hd.add(e); }
      box(hd, 0.08, 0.14, 0.06, lam(0xe8e0d0), 0, -0.2, 0.2); const gb = new T.Mesh(new T.CylinderGeometry(0.05, 0.08, 0.1, 8), lam(0xd8a830)); gb.position.set(0, -0.2, 0.0); hd.add(gb);
      const legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = new T.Group(); lg.position.set(sx * 0.14, 0.52, sz * 0.32); q.add(lg); const l = new T.Mesh(new T.BoxGeometry(0.08, 0.52, 0.08), fur); l.position.y = -0.26; lg.add(l); legs.push(lg); }
      q.userData = { legs, fur }; q.visible = false; g.add(q); goats.push(q); }
    // ===== onda + inundação + destroços =====
    const waveM = new T.MeshLambertMaterial({ color: 0x4a9aaa, transparent: true, opacity: 0.97, side: T.DoubleSide }); const waveG = new T.PlaneGeometry(700, 1, 140, 12); const wave = new T.Mesh(waveG, waveM); g.add(wave); const wv0 = waveG.attributes.position.array.slice();
    const crest = []; for (let i = 0; i < 140; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xffffff, opacity: 0.85 })); g.add(s); crest.push(s); }
    const floodM = new T.MeshLambertMaterial({ color: 0x3a6a6a, transparent: true, opacity: 0.88 }); const flood = new T.Mesh(new T.PlaneGeometry(500, 40), floodM); flood.rotation.x = -PI / 2; flood.position.set(0, 0, 14); g.add(flood);
    const debris = []; for (let i = 0; i < 40; i++) { const m = box(g, 0.6 + R() * 2.2, 0.15, 0.25 + R() * 0.4, [0x8a6a48, 0xb8322a, 0x5a8a3a, 0xe8dcc0][i % 4], (R() - 0.5) * 60, 0, -R() * 30 + 6, [0, R() * 6, 0]); m.userData.ph = R() * 6; debris.push(m); }
    // ===== interior (casa da Marta) =====
    const inG = new T.Group(); inG.position.set(...FIO_IN); g.add(inG); { const pl = cvs(256, 256, (x, w, h) => { x.fillStyle = '#b07a4a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a4f2a'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } }); pl.wrapS = pl.wrapT = T.RepeatWrapping; pl.repeat.set(2, 2);
      const wm = new T.MeshLambertMaterial({ map: pl }); const fl = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), wm); fl.rotation.x = -PI / 2; fl.position.y = 0.01; inG.add(fl); box(inG, 6.4, 0.1, 6.4, 0xc89a6a, 0, 3.2, 0);
      box(inG, 0.15, 3.2, 6.4, 0xc0905a, -3.2, 1.6, 0); box(inG, 0.15, 3.2, 6.4, 0xc0905a, 3.2, 1.6, 0); box(inG, 6.4, 3.2, 0.15, 0xc0905a, 0, 1.6, 3.2);
      box(inG, 2.2, 3.2, 0.15, 0xc0905a, -2.1, 1.6, -3.2); box(inG, 2.2, 3.2, 0.15, 0xc0905a, 2.1, 1.6, -3.2); box(inG, 2.0, 0.9, 0.15, 0xc0905a, 0, 0.45, -3.2); box(inG, 2.0, 0.6, 0.15, 0xc0905a, 0, 2.9, -3.2);
      box(inG, 2.6, 0.08, 1.2, 0x7a4a26, 0, 0.82, -1.2); for (const a of [-1.15, 1.15]) for (const b of [-0.5, 0.5]) box(inG, 0.08, 0.8, 0.08, 0x5a3a1c, a, 0.4, -1.2 + b);
      box(inG, 0.9, 1.0, 0.8, 0x2a2a2a, 2.3, 0.5, -2.3); cyl(inG, 0.12, 0.12, 2.3, 0x2a2a2a, 2.3, 2.1, -2.5, 8); }
    const winIn = new T.Mesh(new T.PlaneGeometry(2.0, 1.7), new T.MeshBasicMaterial({ color: 0x5a7a9a })); winIn.position.set(0, 1.75, -3.3); inG.add(winIn); const stoveL = new T.PointLight(0xffa050, 4, 6, 1.2); stoveL.position.set(2.0, 1.0, -1.8); inG.add(stoveL); const lampIn = new T.PointLight(0xffe0b0, 8, 10, 1.2); lampIn.position.set(0, 2.9, 0); inG.add(lampIn);
    // ===== chuva / estrelas / aurora / fumaça =====
    const NR = 1800; const rp = new Float32Array(NR * 6); const rs = []; for (let i = 0; i < NR; i++) rs.push([(R() - 0.5) * 90, R() * 40, (R() - 0.5) * 90]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.LineSegments(rg, new T.LineBasicMaterial({ color: 0xc8d8e8, transparent: true, opacity: 0.55 })); rain.frustumCulled = false; g.add(rain);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2000; stp[i * 3 + 1] = Math.sin(e) * 2000; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2000; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const aurT = cvs(512, 128, (x, w, h) => { for (let i = 0; i < w; i++) { const k = 0.5 + 0.5 * Math.sin(i * 0.05) * Math.sin(i * 0.013); const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(120,80,220,0)'); q.addColorStop(0.5, `rgba(80,255,160,${0.55 * k})`); q.addColorStop(1, 'rgba(80,255,160,0)'); x.fillStyle = q; x.fillRect(i, 0, 1, h); } });
    const aur = new T.Mesh(new T.PlaneGeometry(2200, 380), new T.MeshBasicMaterial({ map: aurT, transparent: true, depthWrite: false, fog: false, side: T.DoubleSide })); aur.position.set(0, 1500, -1300); aur.rotation.x = 0.5; g.add(aur);
    const smoke = []; for (let i = 0; i < 39; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.4 })); s.visible = false; g.add(s); smoke.push(s); }
    const boltL = new T.DirectionalLight(0xdde8ff, 0); boltL.position.set(30, 80, 40); g.add(boltL);
    return { bg: 0xc8d8e4, fog: [0xc8d8e4, 220, 1500], hemi: [0xeef4ff, 0x6a7a5a, 1.0], sun: [0xfff0dc, 0.9, [60, 80, 40]], far: 3200,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', st = tod === 'storm', gr = tod === 'gray';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : st ? 0x1a2230 : gr ? 0x8a94a4 : 0x3a7ad0, hor = ni ? 0x101a34 : du ? 0xf0a070 : da ? 0xf8c8a8 : st ? 0x3a4450 : gr ? 0xb8c0c8 : 0xd0e0ec;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x101a34, 200, 1500] : st ? [0x3a4450, 60, 520] : [hor, 220, 1500];
        this.hemi = ni ? [0x5a6ea8, 0x1a2238, 0.5] : st ? [0x8a98a8, 0x3a4048, 0.6] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : gr ? [0xd8dce4, 0x7a8070, 0.95] : [0xf0f6ff, 0x7a8a6a, 1.0];
        this.sun = ni ? [0x9ab4ff, 0.22, [-30, 60, 20]] : st ? [0xb8c8d8, 0.2, [40, 60, 20]] : du ? [0xff9a50, 0.8, [-120, 25, 30]] : da ? [0xffb880, 0.8, [120, 20, 40]] : [0xfff4e0, 0.95, [60, 80, 40]];
        waterM.color.set(ni ? 0x0c2230 : st ? 0x1a3a44 : 0x1f5a6a);
        const sn = p.snow || 0; const snw = sn > 0.5; if (landM.userData.snw !== snw) { landM.userData.snw = snw; landM.map = snw ? null : grassT; landM.color.set(snw ? 0xeef2f6 : 0xffffff); landM.needsUpdate = true; } [...low, ...high].forEach(h => h.userData.rs.forEach(r => r.material = sn > 0.5 ? snowRoofM : sodM));
        // ondulação do fiorde
        const wa = 0.12 + (st ? 0.5 : 0) + (p.waves || 0); for (let i = 0; i < wpos.count; i++) { const x = w0[i * 3], y = w0[i * 3 + 1]; wpos.setZ(i, Math.sin(x * 0.08 + t * 1.3) * wa * 0.6 + Math.sin(y * 0.11 - t * 1.1 + x * 0.03) * wa); } wpos.needsUpdate = true;
        // pedra
        const fa = p.fall || 0, ck = p.crack || 0; const fe = fa * fa; slab.position.set(FIO_ROCK[0], FIO_ROCK[1] - fe * 100, FIO_ROCK[2] + fe * 16); slab.rotation.x = fe * 0.9; slab.visible = fa < 0.97;
        crack.visible = crack2.visible = ck > 0.01 && fa < 0.05; crack.scale.set(Math.max(0.05, ck), 0.4 + ck * 1.6, 1); crack2.scale.set(0.4 + ck * 1.6, Math.max(0.05, ck), 1);
        const al = p.sensors === 'alarm'; sensors.forEach((q, i) => { q.visible = !!p.sensors; q.userData.l.material.color.set(al ? (Math.sin(t * 12 + i) > 0 ? 0xff2020 : 0x501010) : (Math.sin(t * 2 + i) > 0 ? 0x30ff60 : 0x104010)); });
        const sp = p.splash || 0; splash.visible = sp > 0.01; spl.forEach(([s, a, b, c]) => { const k = sp; s.position.set((a - 0.5) * 50 * (0.4 + k), 8 + b * 70 * k, (c - 0.5) * 16); s.scale.setScalar((10 + b * 22) * (0.5 + k)); s.material.opacity = 0.9 * Math.min(1, (1 - Math.max(0, k - 0.7) / 0.3)) ; });
        // cachoeiras
        fallT.offset.y = -t * 1.4; fallM.color.set(ni || st ? 0x6a7a8a : 0xffffff);
        foam.forEach((s, i) => { s.scale.setScalar(4 + Math.sin(t * 3 + i) * 0.8); });
        // casas, luzes
        const pw = p.power ?? 1, lp = (p.lamp ?? (ni || st || du ? 1 : 0)) * pw; winM.color.set(lp > 0.05 ? 0xffd27a : 0x3a4450); turbL.material.color.set(pw > 0.5 ? 0xffd060 : 0x222222);
        poles.forEach(q => { const on = pw > 0.5 && (ni || st || du); q.userData.l.material.color.set(on ? 0xffe9a8 : 0x555555); q.userData.L.intensity = on ? 9 : 0; });
        const wr = p.wreck || 0; low.forEach((h, i) => { h.visible = wr < 0.98 && !p.hideLow; h.rotation.z = wr * (i % 2 ? 0.5 : -0.4); h.position.y = FIO_H(FIO_LOW[i][0], FIO_LOW[i][1]) - 0.15 - wr * 2; });
        high.forEach(h => h.visible = !!p.more); pier.visible = wr < 0.5; rack.visible = wr < 0.5;
        const bo = p.boats ?? true; boats.forEach((b, i) => { b.visible = !!bo && wr < 0.5; const [x, z, ry] = b.userData.p0; b.position.set(x, Math.sin(t * 1.4 + i) * 0.08 + (st ? Math.sin(t * 2.2 + i) * 0.25 : 0), z); b.rotation.z = Math.sin(t * 1.1 + i) * (st ? 0.12 : 0.03); });
        debris.forEach((m, i) => { m.visible = !!p.debris && i < 40; m.position.y = (p.flood || 0) + 0.05 + Math.sin(t * 1.5 + m.userData.ph) * 0.06; });
        // onda
        const W = p.wave; wave.visible = !!W; crest.forEach(s => s.visible = false);
        if (W) { const a = waveG.attributes.position; const H = W.h ?? 12; for (let i = 0; i < a.count; i++) { const x = wv0[i * 3], v = wv0[i * 3 + 1] + 0.5; const ang = v * PI; const hh = H * (0.85 + 0.15 * Math.sin(x * 0.05 + t)); a.setXYZ(i, x, Math.sin(ang) * hh, -Math.cos(ang) * hh * 0.9 + (v > 0.8 ? -(v - 0.8) * hh * 1.5 : 0)); } a.needsUpdate = true; waveG.computeVertexNormals(); wave.position.set(0, 0, W.z);
          crest.forEach((s, i) => { s.visible = true; const x = -175 + i * 2.5 + Math.sin(i * 7.1) * 1.2; s.position.set(x, H * 0.95 + Math.sin(t * 4 + i) * 0.4, W.z - H * 0.15); s.scale.setScalar(H * 0.22 + 1.5); }); }
        const fl = p.flood || 0; flood.visible = fl > 0.02; flood.position.y = fl;
        // tempo
        const rn = p.rain ?? (st ? 1 : 0); rain.visible = rn > 0.01; rain.material.opacity = 0.38 * rn; if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - i * 0.37) % 40 + 40) % 40; const x = s[0] + y * 0.25; rp.set([x, y, s[2], x + 0.2, y + 0.9, s[2]], i * 6); } rg.attributes.position.needsUpdate = true; const ra = p.rainAt || [0, 10]; rain.position.set(ra[0], ra.length > 2 ? ra[1] : 0, ra[ra.length - 1]); }
        boltL.intensity = (p.bolt || 0) * 1.8;
        stars.visible = (ni && !st) || !!p.stars; aur.visible = !!p.aurora; if (aur.visible) aur.material.opacity = 0.7 + 0.3 * Math.sin(t * 0.7);
        const sm = p.smoke ?? (lp > 0.05 || ni || du ? 0.5 : 0.25); [...low, ...high].forEach((h, i) => { for (let j = 0; j < 3; j++) { const s = smoke[i * 3 + j]; if (!s) continue; if (!h.visible || sm <= 0 || st) { s.visible = false; continue; } const k = ((t * 0.15 + j / 3 + i * 0.27) % 1); const v = h.userData.chim.clone().applyMatrix4(h.matrixWorld); s.visible = true; s.position.set(v.x + k * 1.2, v.y + k * 3.5, v.z); s.scale.setScalar(0.6 + k * 2.2); s.material.opacity = 0.45 * sm * (1 - k); s.material.color.set(ni ? 0x8a94b0 : 0xdddddd); } });
        // cabras
        const GL = p.goats || []; goats.forEach((q, i) => { const G = GL[i]; q.visible = !!G; if (!G) return; const [x, z, ry, wk, cc] = G; q.position.set(x, FIO_H(x, z), z); q.rotation.y = ry || 0; if (cc !== undefined) q.userData.fur.color.set(cc); q.userData.legs.forEach((lg, k) => lg.rotation.x = wk ? Math.sin(t * 10 * wk + i + (k === 0 || k === 3 ? 0 : PI)) * 0.6 : 0); q.children[1].rotation.x = wk ? -0.1 : Math.sin(t * 0.8 + i) * 0.3 + 0.2; });
        // interior
        winIn.material.color.set(ni || st ? 0x10182a : 0x8ab0c8); lampIn.intensity = pw > 0.5 ? 8 : 0; stoveL.intensity = 4 + Math.sin(t * 9) * 0.6;
        goatBell.visible = !!p.goatBell; const bl = p.bell || 0; bell.rotation.x = Math.sin(t * 7) * 0.7 * bl;
      } };
  });
}
