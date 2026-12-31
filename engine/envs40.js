// Cenário "rapanui": Vila Moai numa baía da Ilha de Páscoa (longo "recomeçar na Ilha de Páscoa").
//  - TERRENO: vila plana y=1,2 (RAP_Y0) de z −20 até +20; praia de z 20 a 30 (nível do mar y=0 em z≈30); fundo do mar desce depois (z 60 → y≈−3,6).
//    Altura em RAP_H(x,z). Atrás da vila (−z) o chão sobe devagar até o MORRO DO VIGIA (topo em RAP_TOP (−10,·,−60), ~22 m acima), com bandeira no topo.
//    Vulcão Rano Raraku ao fundo (80,·,−210) com cabeças de moai na encosta.
//  - AHU (plataforma) em z 17..19,5, topo y=RAP_AHU_Y; 15 MOAIS em RAP_MOAI (x −21..21), de COSTAS pro mar, olhando pra vila (−z).
//    p.fall 0..1 (todos caem pra frente/terra adentro e são arrastados até ~6 m), p.lift [[i, k]] = cai/levanta só o moai i (k 0 = em pé, 1 = caído),
//    p.ropes [[[x,y,z],[x,y,z]], ...] cordas (até 12), p.pukao (chapéu vermelho em alguns, padrão true).
//  - VILA: casas-barco de palha (hare paenga) em RAP_LOW (perto da praia, z 6..12) e RAP_HIGH (no pé/encosta do morro; p.high 0/1), porta pra +z local.
//    JARDINS DE PEDRA (manavai = círculos de pedra + pedras espalhadas com batata-doce) em x −34..−14, z −14..6 (p.gardens 0..1).
//    Sino da praia em RAP_BELL (13,·,15) (p.bell 0..1 balança); placa da regra em RAP_SIGN (4,·,15) (p.sign 'LINHA|LINHA').
//    Barcos: p.boats [[x,z,ry,float?]] (até 6; float = boia no nível do mar). Coqueiros perto da praia.
//  - MAR: p.recede 0..1 (o nível cai até −3,8: aparecem coral, pedras e poças até z≈62), p.wave {z, h} parede de água vindo de +z pra −z,
//    p.flood 0..1 (o nível sobe até ~4,6: cobre a vila, não o morro), p.wreck 0..1 (casas de baixo derrubadas + tábuas boiando), p.waves (marola).
//  - GALINHA: p.hen {x,y?,z,ry,walk,peck,flap,s}; p.egg [x,y,z]. Clima: p.tod 'day'|'dawn'|'dusk'|'night'|'gray', p.lamp, p.stars.
import * as T from 'three';
export const RAP_Y0 = 1.2;
export const RAP_AHU_Y = 2.2;
export const RAP_TOP = [-10, -60];
export const RAP_BELL = [13, 15];
export const RAP_SIGN = [4, 15];
export const RAP_HEN = [-6, -6];
export const RAP_MOAI = Array.from({ length: 15 }, (_, i) => [-21 + i * 3, 18.6]);
export const RAP_LOW = [[-14, 8, 0.1], [-6, 8.5, -0.05], [10, 7, 0.08], [18, 6, -0.15], [-22, 4, 0.2], [26, 3, -0.3]];
export const RAP_HIGH = [[-22, -34, 0.2], [2, -32, -0.15], [-14, -40, 0.1], [10, -40, -0.3]];
const hill = (x, z) => 22 * Math.exp(-(((x + 10) ** 2) + ((z + 60) ** 2)) / (2 * 22 * 22));
export const RAP_H = (x, z) => {
  let y = RAP_Y0;
  if (z > 20) y = RAP_Y0 - (z - 20) * 0.12;
  if (z > 70) y = RAP_Y0 - 50 * 0.12 - (z - 70) * 0.03;
  if (z < -20) y += (-20 - z) * 0.06;
  y += hill(x, z) * (z < 10 ? 1 : 0);
  { const d = Math.hypot(x - 80, z + 210); if (d < 130) y += 70 * Math.max(0, 1 - d / 130) ** 1.2 - (d < 25 ? (25 - d) * 0.9 : 0); }
  const ax = Math.abs(x); if (ax > 90 && z < 20) y += (ax - 90) * 0.15;
  return y;
};
export function rapanuiEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('rapanui', (g) => {
    const R = rng(4040), PI = Math.PI, skyM = sky(g, 2600); g.userData.H = RAP_H;
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    // ===== terreno =====
    const grassT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); const r2 = rng(5); for (let i = 0; i < 1400; i++) { const v = 0.82 + r2() * 0.18; x.fillStyle = `rgba(${200 * v | 0},${210 * v | 0},${170 * v | 0},.5)`; x.fillRect(r2() * w, r2() * h, 3, 3); } });
    grassT.wrapS = grassT.wrapT = T.RepeatWrapping; grassT.repeat.set(60, 60);
    const landM = new T.MeshLambertMaterial({ map: grassT, vertexColors: true }); const landG = new T.PlaneGeometry(560, 520, 240, 220); landG.rotateX(-PI / 2); landG.translate(0, 0, -60);
    const cols = new Float32Array(landG.attributes.position.count * 3);
    { const a = landG.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), y = RAP_H(x, z); a.setY(i, y);
        const c = new T.Color(0.55, 0.68, 0.3); if (z > 19) c.set(0.93, 0.84, 0.62); if (z > 29) c.set(0.62, 0.56, 0.44); if (z > 33) c.set(0.38, 0.36, 0.33);
        if (z < 19 && z > 15) c.lerp(new T.Color(0.93, 0.84, 0.62), (z - 15) / 4); if (y > 8) c.lerp(new T.Color(0.6, 0.62, 0.32), Math.min(1, (y - 8) / 12) * 0.6);
        if (Math.hypot(x - 80, z + 210) < 60) c.lerp(new T.Color(0.55, 0.45, 0.35), 0.5); cols.set([c.r, c.g, c.b], i * 3); } landG.computeVertexNormals(); }
    landG.setAttribute('color', new T.BufferAttribute(cols, 3)); g.add(new T.Mesh(landG, landM));
    // pedras pretas (basalto) na beira e no fundo raso; poças de coral
    const rockM = new T.MeshLambertMaterial({ color: 0x3a3836, flatShading: true }), coralM = [lam(0xe07a6a), lam(0xd9b44a), lam(0xb06ad0), lam(0x5ab0a0)];
    for (let i = 0; i < 160; i++) { const x = -90 + R() * 180, z = 27 + R() * 38; if ((z < 34 && Math.abs(x) < 30) || (Math.abs(x - 3) < 8 && z < 54)) continue; const s = 0.3 + R() * (z > 34 ? 1.4 : 0.8); const m = new T.Mesh(new T.IcosahedronGeometry(s, 0), rockM); m.position.set(x, RAP_H(x, z) + s * 0.2, z); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.6; g.add(m); }
    for (let i = 0; i < 140; i++) { const x = -70 + R() * 140, z = 34 + R() * 28; if (Math.abs(x - 3) < 6 && z < 52) continue; const s = 0.25 + R() * 0.5; const m = new T.Mesh(new T.IcosahedronGeometry(s, 1), coralM[i % 4]); m.position.set(x, RAP_H(x, z) + s * 0.3, z); m.scale.y = 0.7; g.add(m); }
    const poolM = new T.MeshLambertMaterial({ color: 0x3a8ab0, transparent: true, opacity: 0.85 }); const pools = []; for (let i = 0; i < 22; i++) { const x = -50 + R() * 100, z = 36 + R() * 24; const m = new T.Mesh(new T.CircleGeometry(0.8 + R() * 1.6, 14), poolM); m.rotation.x = -PI / 2; m.position.set(x, RAP_H(x, z) + 0.06, z); g.add(m); pools.push(m); }
    // ===== moais =====
    const tuffM = new T.MeshLambertMaterial({ color: 0x6e6658, flatShading: true }), tuffD = lam(0x4a443a), pukM = lam(0xa0432a), eyeM = lam(0x3a342c);
    const mkMoai = (s, puk) => { const root = new T.Group(); const m = new T.Group(); root.add(m); m.scale.setScalar(s);
      // frente do moai = −z local
      box(m, 1.9, 2.6, 1.2, tuffM, 0, 1.3, 0); box(m, 1.6, 0.5, 1.0, tuffM, 0, 2.75, 0.05);                         // tronco + ombros
      for (const sx of [-1, 1]) { box(m, 0.22, 1.9, 0.5, tuffD, sx * 0.97, 1.4, -0.25); box(m, 0.55, 0.16, 0.22, tuffD, sx * 0.5, 0.55, -0.62); } // braços e mãos na barriga
      const hd = new T.Group(); hd.position.set(0, 3.0, 0); m.add(hd);
      box(hd, 1.5, 2.5, 1.25, tuffM, 0, 1.25, 0.05); box(hd, 1.6, 0.34, 0.5, tuffM, 0, 1.9, -0.45);                 // cabeça + testa larga
      box(hd, 1.6, 0.55, 0.3, tuffM, 0, 0.1, -0.5);                                                                // queixo
      for (const sx of [-1, 1]) { box(hd, 0.34, 0.4, 0.22, eyeM, sx * 0.36, 1.55, -0.6); box(hd, 0.18, 1.6, 0.45, tuffD, sx * 0.84, 1.15, 0.05); }  // olhos fundos + orelhas compridas
      const nose = new T.Mesh(new T.BoxGeometry(0.42, 1.1, 0.45), tuffM); nose.position.set(0, 1.05, -0.78); nose.rotation.x = -0.12; hd.add(nose);
      box(hd, 0.9, 0.12, 0.15, tuffD, 0, 0.45, -0.66);                                                               // boca fina
      if (puk) cyl(hd, 0.75, 0.8, 0.8, pukM, 0, 2.9, 0.05, 14);
      root.userData = { m }; return root; };
    const ahu = new T.Group(); g.add(ahu); { const sT = cvs(128, 64, (x, w, h) => { x.fillStyle = '#6a6458'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(30,28,24,.7)'; x.lineWidth = 2; for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) x.strokeRect(k * 32 + (r % 2) * 16, r * 16, 32, 16); }); sT.wrapS = T.RepeatWrapping; sT.repeat.set(12, 1);
      box(ahu, 48, RAP_AHU_Y - 0.9, 3.4, new T.MeshLambertMaterial({ map: sT }), 0, 0.9 + (RAP_AHU_Y - 0.9) / 2, 18.6); box(ahu, 50, 0.4, 6, 0x6a6458, 0, 1.0, 19.2); }
    const moais = RAP_MOAI.map(([x, z], i) => { const s = 0.85 + ((i * 37) % 10) / 40; const q = mkMoai(s, i % 4 === 1); q.position.set(x, RAP_AHU_Y, z); g.add(q); q.userData.base = [x, z]; return q; });
    // cabeças no Rano Raraku
    for (let i = 0; i < 14; i++) { const a = -2.2 + i * 0.23, d = 70 + (i % 3) * 14; const x = 80 + Math.cos(a) * d, z = -210 + Math.sin(a) * d * -1; if (z < -200) continue; const q = mkMoai(1.3 + (i % 3) * 0.2, false); q.position.set(x, RAP_H(x, z) - 3.6, z); q.rotation.y = Math.atan2(x - 80, z + 210) + PI; g.add(q); }
    // moai "andando" (réplica): p.walker {x,z,ry,rock (−1..1 = inclinação pros lados), s}
    const walker = mkMoai(1, false); g.add(walker);
    // galinheiro de pedra (hare moa) em RAP_HEN, porta pra +z
    { const q = new T.Group(); q.position.set(RAP_HEN[0], RAP_H(...RAP_HEN), RAP_HEN[1]); g.add(q); const sm = new T.MeshLambertMaterial({ color: 0x5a5650, flatShading: true });
      for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { if (r < 2 && i === 3) continue; const m = new T.Mesh(new T.IcosahedronGeometry(0.34, 0), sm); m.position.set(-1.5 + i * 0.5, 0.25 + r * 0.42, 0.75); m.scale.set(1, 0.75, 0.8); q.add(m); const m2 = m.clone(); m2.position.z = -0.75; q.add(m2); }
      for (const sx of [-1, 1]) for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(0.34, 0), sm); m.position.set(sx * 1.6, 0.25 + r * 0.42, -0.5 + i * 0.5); m.scale.set(0.8, 0.75, 1); q.add(m); }
      box(q, 3.6, 0.3, 2.0, sm, 0, 1.85, 0); box(q, 0.5, 0.75, 0.2, basic(0x14100c), 0, 0.38, 0.8); }
    // ===== casas-barco (hare paenga) =====
    const thT = cvs(128, 64, (x, w, h) => { x.fillStyle = '#b8964a'; x.fillRect(0, 0, w, h); const r2 = rng(8); for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${110 + r2() * 60},${80 + r2() * 40},${30},.55)`; x.lineWidth = 1.5; const px = r2() * w, py = r2() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 3, py + 10); x.stroke(); } });
    const thM = new T.MeshLambertMaterial({ map: thT }); const curbM = lam(0x8a8478); const doorM = basic(0x1a120a); const winM = new T.MeshBasicMaterial({ color: 0xffd27a });
    const mkHouse = () => { const h = new T.Group(); const dome = new T.Mesh(new T.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), thM); dome.scale.set(1.5, 2.0, 4.6); dome.rotation.y = PI / 2; h.add(dome);
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; box(h, 0.55, 0.3, 0.4, curbM, Math.cos(a) * 4.7, 0.15, Math.sin(a) * 1.6, [0, -a, 0]); }
      box(h, 0.8, 0.9, 0.3, doorM, 0, 0.45, 1.42); const lamp = box(h, 0.5, 0.35, 0.05, winM, 0, 0.55, 1.58); lamp.visible = false;
      const rocks = new T.Group(); h.add(rocks); for (let i = 0; i < 9; i++) box(rocks, 0.7, 0.25, 0.4, thM, (R() - 0.5) * 8, 0.12, (R() - 0.5) * 3, [0, R() * 3, R() * 0.4]); rocks.visible = false;
      h.userData = { dome, lamp, rocks }; return h; };
    const low = RAP_LOW.map(([x, z, ry]) => { const h = mkHouse(); h.position.set(x, RAP_H(x, z), z); h.rotation.y = ry; g.add(h); return h; });
    const high = RAP_HIGH.map(([x, z, ry]) => { const h = mkHouse(); h.position.set(x, RAP_H(x, z) - 0.1, z); h.rotation.y = ry; g.add(h); return h; });
    // ===== jardins de pedra (manavai) =====
    const gard = new T.Group(); g.add(gard); const leafM = lam(0x3f8a3a), mulM = new T.MeshLambertMaterial({ color: 0x4a4440, flatShading: true }); const gPlants = [];
    for (const [cx, cz, r] of [[-30, -14, 2.2], [-24, -4, 1.8], [-18, -16, 2.0], [-33, -3, 1.6]]) { for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; const m = new T.Mesh(new T.IcosahedronGeometry(0.42, 0), mulM); { const xx = cx + Math.cos(a) * r, zz = cz + Math.sin(a) * r; m.position.set(xx, RAP_H(xx, zz) + 0.2, zz); } m.scale.y = 1.2; gard.add(m); }
      for (let i = 0; i < 6; i++) { const q = new T.Mesh(new T.IcosahedronGeometry(0.35, 0), leafM); { const xx = cx + (R() - 0.5) * r, zz = cz + (R() - 0.5) * r; q.position.set(xx, RAP_H(xx, zz) + 0.2, zz); } q.scale.set(1.2, 0.8, 1.2); q.userData.th = R(); gard.add(q); gPlants.push(q); } }
    for (let i = 0; i < 150; i++) { const x = -36 + R() * 24, z = -22 + R() * 22; const m = new T.Mesh(new T.IcosahedronGeometry(0.18 + R() * 0.22, 0), mulM); m.position.set(x, RAP_H(x, z) + 0.06, z); m.scale.y = 0.6; gard.add(m);
      if (i % 3 === 0) { const q = new T.Mesh(new T.IcosahedronGeometry(0.25, 0), leafM); q.position.set(x + 0.3, RAP_H(x + 0.3, z) + 0.12, z); q.scale.set(1.3, 0.6, 1.3); q.userData.th = R(); gard.add(q); gPlants.push(q); } }
    // ===== coqueiros =====
    const palms = []; for (const [x, z] of [[-34, 19], [-38, 15], [30, 18], [35, 14], [-44, 10], [40, 9]]) { const q = new T.Group(); q.position.set(x, RAP_H(x, z), z); g.add(q); const tr = cyl(q, 0.18, 0.26, 7, 0x8a6a44, 0.6, 3.5, 0, 7, [0, 0, -0.12]);
      for (let k = 0; k < 7; k++) { const a = k / 7 * PI * 2; const piv = new T.Group(); piv.position.set(1.4, 6.9, 0); piv.rotation.order = 'YXZ'; piv.rotation.y = a; piv.rotation.x = 0.9; q.add(piv); const f = new T.Mesh(new T.PlaneGeometry(0.8, 3.4), new T.MeshLambertMaterial({ color: 0x3f8a3a, side: T.DoubleSide })); f.rotation.x = PI / 2; f.position.z = 1.7; piv.add(f); } palms.push(q); }
    // ===== sino, placa, bandeira no morro =====
    const bellG = new T.Group(); bellG.position.set(RAP_BELL[0], RAP_H(...RAP_BELL), RAP_BELL[1]); g.add(bellG);
    for (const s of [-1, 1]) cyl(bellG, 0.08, 0.1, 3.0, 0x5a3a1c, s * 0.8, 1.5, 0, 6); box(bellG, 2.0, 0.16, 0.16, 0x5a3a1c, 0, 3.0, 0);
    const bell = new T.Group(); bell.position.set(0, 2.92, 0); bellG.add(bell); { const b = new T.Mesh(new T.CylinderGeometry(0.22, 0.45, 0.6, 12, 1, true), new T.MeshLambertMaterial({ color: 0xd8a830, side: T.DoubleSide })); b.position.y = -0.35; bell.add(b); }
    const signC = document.createElement('canvas'); signC.width = 512; signC.height = 256; const signX = signC.getContext('2d'); const signTex = new T.CanvasTexture(signC); signTex.colorSpace = T.SRGBColorSpace;
    const sign = new T.Group(); sign.position.set(RAP_SIGN[0], RAP_H(...RAP_SIGN), RAP_SIGN[1]); g.add(sign); for (const s of [-1, 1]) cyl(sign, 0.07, 0.07, 2.4, 0x5a3a1c, s * 1.1, 1.2, 0, 6); const signP = new T.Mesh(new T.PlaneGeometry(2.6, 1.3), new T.MeshLambertMaterial({ map: signTex })); signP.position.set(0, 1.9, -0.05); signP.rotation.y = PI; sign.add(signP); box(sign, 2.7, 1.4, 0.06, 0x5a3a1c, 0, 1.9, 0);
    let signTxt = null; const drawSign = (txt) => { if (txt === signTxt) return; signTxt = txt; signX.fillStyle = '#f2e6c8'; signX.fillRect(0, 0, 512, 256); signX.fillStyle = '#7a2a1a'; signX.textAlign = 'center'; const L = String(txt || '').split('|'); const fs = L.length > 2 ? 32 : 36, sp = L.length > 2 ? 48 : 56; signX.font = `900 ${fs}px Inter, sans-serif`; L.forEach((l, i) => signX.fillText(l, 256, 128 - (L.length - 1) * sp / 2 + i * sp + 12)); signTex.needsUpdate = true; };
    { const [x, z] = RAP_TOP; const y = RAP_H(x, z); const fx = x - 7, fz = z - 6, fy = RAP_H(fx, fz); cyl(g, 0.08, 0.08, 5, 0x5a3a1c, fx, fy + 2.5, fz, 6); const fl = new T.Mesh(new T.PlaneGeometry(1.8, 1.1), new T.MeshLambertMaterial({ color: 0xf2c200, side: T.DoubleSide })); fl.position.set(fx + 0.9, fy + 4.4, fz); g.add(fl); g.userData.flag = fl;
      for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(0.5 - i * 0.05, 0), rockM); m.position.set(fx, fy + 0.3 + i * 0.5, fz); g.add(m); } }
    // ===== barcos =====
    const boats = []; for (let i = 0; i < 6; i++) { const q = new T.Group(); const hc = [0x2e6fb5, 0xd62828, 0xf2c200, 0x2a9d8f][i % 4];
      box(q, 1.3, 0.55, 3.4, hc, 0, 0.45, 0); box(q, 1.1, 0.12, 3.2, 0x8a6a44, 0, 0.62, 0); const bow = new T.Mesh(new T.ConeGeometry(0.66, 1.1, 4), lam(hc)); bow.rotation.set(PI / 2, PI / 4, 0); bow.scale.set(1, 1, 0.42); bow.position.set(0, 0.45, 2.25); q.add(bow);
      box(q, 1.2, 0.1, 0.4, 0x5a3a1c, 0, 0.75, 0.5); box(q, 1.2, 0.1, 0.4, 0x5a3a1c, 0, 0.75, -0.9); q.visible = false; g.add(q); boats.push(q); }
    // ===== mar =====
    const seaG = new T.PlaneGeometry(2400, 2000, 160, 120); seaG.rotateX(-PI / 2); seaG.translate(0, 0, 700); const sea0 = seaG.attributes.position.array.slice();
    const seaM = new T.MeshPhongMaterial({ color: 0x2a86b8, shininess: 60, transparent: true, opacity: 0.92, specular: 0x88aacc }); const sea = new T.Mesh(seaG, seaM); g.add(sea);
    const foamM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }); const foam = new T.Mesh(new T.PlaneGeometry(400, 1.2), foamM); foam.rotation.x = -PI / 2; g.add(foam);
    // parede de água (tsunami)
    const WN = 80, WV = 16; const waveG = new T.PlaneGeometry(1, 1, WN, WV); const waveM = new T.MeshPhongMaterial({ color: 0x24709c, shininess: 40, side: T.DoubleSide, vertexColors: true }); const wave = new T.Mesh(waveG, waveM); wave.frustumCulled = false; g.add(wave);
    const wcol = new Float32Array(waveG.attributes.position.count * 3); waveG.setAttribute('color', new T.BufferAttribute(wcol, 3));
    const spray = []; for (let i = 0; i < 70; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, color: 0xf2f8fb })); s.visible = false; g.add(s); spray.push([s, R(), R()]); }
    // destroços boiando
    const planks = []; for (let i = 0; i < 40; i++) { const m = box(g, 1.6 + R() * 1.4, 0.12, 0.3, [0x8a6a44, 0xb8964a, 0x5a3a1c][i % 3], 0, 0, 0, [0, R() * 3, 0]); m.userData.p = [-30 + R() * 60, -4 + R() * 26, R()]; m.visible = false; planks.push(m); }
    // ===== cordas =====
    const ropeM = lam(0xc8a86a); const ropes = []; for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 1, 5), ropeM); m.visible = false; g.add(m); ropes.push(m); }
    const setRope = (m, a, b) => { const A = new T.Vector3(...a), B = new T.Vector3(...b); const d = B.clone().sub(A); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); m.visible = true; };
    // ===== galinha =====
    const hen = new T.Group(); g.add(hen); const hB = lam(0xc8742a), hW = lam(0xf2e6d0);
    const hBody = new T.Mesh(new T.SphereGeometry(0.2, 12, 8), hB); hBody.scale.set(0.9, 0.85, 1.25); hBody.position.y = 0.32; hen.add(hBody);
    const hTail = box(hen, 0.12, 0.2, 0.08, 0x3a2a1a, 0, 0.45, -0.24, [-0.5, 0, 0]);
    const hHead = new T.Group(); hHead.position.set(0, 0.5, 0.18); hen.add(hHead); { const hh = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), hB); hHead.add(hh); box(hHead, 0.03, 0.08, 0.1, 0xd62828, 0, 0.09, 0.0); box(hHead, 0.04, 0.03, 0.07, 0xf2a020, 0, -0.01, 0.1); box(hHead, 0.025, 0.05, 0.03, 0xd62828, 0, -0.07, 0.07);
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.018, 6, 4), basic(0x111111)); e.position.set(s * 0.065, 0.02, 0.05); hHead.add(e); } }
    const hWings = []; for (const s of [-1, 1]) { const w = new T.Group(); w.position.set(s * 0.17, 0.36, 0); hen.add(w); box(w, 0.04, 0.16, 0.28, 0xa85a20, s * 0.02, -0.03, 0); hWings.push(w); }
    const hLegs = []; for (const s of [-1, 1]) { const lg = new T.Group(); lg.position.set(s * 0.07, 0.17, 0.02); hen.add(lg); box(lg, 0.025, 0.17, 0.025, 0xf2a020, 0, -0.085, 0); box(lg, 0.06, 0.015, 0.08, 0xf2a020, 0, -0.17, 0.03); hLegs.push(lg); }
    const egg = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), lam(0xf8f2e6)); egg.scale.y = 1.3; g.add(egg);
    // ===== estrelas =====
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.12 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2000; stp[i * 3 + 1] = Math.sin(e) * 2000; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2000; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const glowL = new T.PointLight(0xffc070, 0, 30, 1.4); g.add(glowL);
    return { bg: 0xcfe6f2, fog: [0xcfe6f2, 300, 1800], hemi: [0xf0f6ff, 0x8a8a6a, 1.0], sun: [0xfff2dc, 0.95, [60, 90, 80]], far: 3200,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', gr = tod === 'gray';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : gr ? 0x6a7280 : 0x2f78d0, hor = ni ? 0x141e38 : du ? 0xf0a070 : da ? 0xf8c8a8 : gr ? 0xb0b6bc : 0xd8ecf6;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x141e38, 200, 1500] : gr ? [0xb0b6bc, 120, 900] : [hor, 300, 1800];
        this.hemi = ni ? [0x8a9ec8, 0x3a4260, 0.8] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : gr ? [0xd0d4da, 0x707468, 0.95] : [0xf0f6ff, 0x8a8a6a, 1.0];
        this.sun = ni ? [0x9ab4ff, 0.25, [-30, 60, 40]] : du ? [0xff9a50, 0.8, [-120, 30, 60]] : da ? [0xffb880, 0.8, [120, 25, 80]] : gr ? [0xe0e4ea, 0.4, [40, 80, 60]] : [0xfff4e0, 0.95, [60, 90, 80]];
        // mar
        const rec = p.recede || 0, fl = p.flood || 0; const lvl = -3.8 * rec + 4.6 * fl; const wv = p.waves ?? 0.25;
        { const a = seaG.attributes.position; for (let i = 0; i < a.count; i++) { const x = sea0[i * 3], z = sea0[i * 3 + 2]; a.setY(i, lvl + Math.sin(x * 0.07 + t * 1.3) * 0.12 * wv * 2 + Math.sin(z * 0.11 - t * 1.7) * 0.15 * wv * 2); } a.needsUpdate = true; seaG.computeVertexNormals(); }
        seaM.color.set(ni ? 0x0c2a44 : du ? 0x3a6a8a : gr ? 0x4a7488 : fl > 0.02 ? 0x5a7a6a : 0x2a86b8);
        const shoreZ = 20 + (RAP_Y0 - lvl) / 0.12; foam.visible = lvl < RAP_Y0 - 0.1 && !p.wave; foam.position.set(0, lvl + 0.05, Math.min(shoreZ, 69) + Math.sin(t * 1.2) * 0.4); foamM.opacity = 0.5 + 0.3 * Math.sin(t * 2);
        pools.forEach(m => m.visible = rec > 0.3);
        // tsunami
        const W = p.wave; wave.visible = !!W; spray.forEach(([s]) => s.visible = false);
        if (W) { const a = waveG.attributes.position; const h = W.h ?? 10; for (let j = 0; j <= WV; j++) for (let i = 0; i <= WN; i++) { const k = j * (WN + 1) + i; const x = -240 + i / WN * 480, v = j / WV; let z, y;
            if (v < 0.7) { const u = v / 0.7; z = W.z + 4 * h * (1 - u); y = lvl + h * Math.sin(u * PI / 2) ** 1.5; } else { const u = (v - 0.7) / 0.3; z = W.z - Math.sin(u * PI) * h * 0.25; y = lvl + h * (1 - u * u) + Math.sin(u * PI) * h * 0.15; }
            y += Math.sin(x * 0.08 + t * 2) * 0.4; a.setXYZ(k, x, y, z + Math.sin(x * 0.05) * 2); const c = new T.Color(0x1e5f88).lerp(new T.Color(0xe8f4f8), Math.max(0, (v - 0.6) / 0.4)); wcol.set([c.r, c.g, c.b], k * 3); }
          a.needsUpdate = true; waveG.attributes.color.needsUpdate = true; waveG.computeVertexNormals();
          spray.forEach(([s, r1, r2], i) => { s.visible = true; const x = -200 + r1 * 400; s.position.set(x, lvl + h * (0.9 + r2 * 0.4) + Math.sin(t * 3 + i) * 0.5, W.z - h * 0.1 + r2 * 3 + Math.sin(x * 0.05) * 2); s.scale.setScalar(h * (0.5 + r2 * 0.6)); s.material.opacity = 0.75; }); }
        // moais
        const FA = p.fall || 0; const L = {}; (p.lift || []).forEach(([i, k]) => L[i] = k);
        moais.forEach((q, i) => { const k = L[i] ?? Math.min(1, Math.max(0, FA * 1.6 - (i % 5) * 0.12)); const [x, z] = q.userData.base; const dz = (L[i] !== undefined ? 0 : 1) * k * (5 + (i % 3) * 1.5);
          q.position.set(x, k > 0 ? lerp(RAP_AHU_Y, RAP_Y0 + 0.2, Math.min(1, k * 1.4)) : RAP_AHU_Y, z - dz); q.userData.m.rotation.x = -k * 1.42; q.userData.m.position.y = k * 0.5; });
        const WK = p.walker; walker.visible = !!WK; if (WK) { walker.scale.setScalar(WK.s ?? 0.55); walker.position.set(WK.x, RAP_H(WK.x, WK.z), WK.z); walker.rotation.set(0, WK.ry || 0, 0); walker.userData.m.rotation.z = (WK.rock || 0) * 0.14; walker.userData.m.rotation.y = (WK.rock || 0) * 0.12; }
        // vila
        const wr = p.wreck || 0; low.forEach((h, i) => { h.visible = p.hideLow !== true; h.userData.dome.visible = wr < 0.5; h.userData.rocks.visible = wr >= 0.5; });
        const hi = p.high ?? 0; high.forEach(h => h.visible = hi > 0.5);
        const lp = p.lamp ?? (ni || du ? 1 : 0); [...low, ...high].forEach(h => h.userData.lamp.visible = lp > 0.05 && wr < 0.5);
        const gd = p.gardens ?? 1; gard.visible = gd > 0.01; gPlants.forEach(q => q.visible = gd > q.userData.th * 0.9);
        planks.forEach((m, i) => { const [x, z, r] = m.userData.p; m.visible = wr > 0.3 && fl > 0.05; m.position.set(x + Math.sin(t * 0.5 + i) * 0.5, lvl + 0.08, z + Math.cos(t * 0.4 + i) * 0.5); });
        drawSign(p.sign || 'O MAR RECUOU?|CORRE PRO MORRO!'); sign.visible = p.sign !== false;
        bell.rotation.z = Math.sin(t * 8) * 0.8 * (p.bell || 0);
        g.userData.flag.rotation.y = Math.sin(t * 2) * 0.3;
        // barcos
        const BT = p.boats || []; boats.forEach((q, i) => { const B = BT[i]; q.visible = !!B; if (!B) return; const [x, z, ry, fl2] = B; const gy = RAP_H(x, z); const y = fl2 ? Math.max(gy, lvl) + Math.sin(t * 1.5 + i) * 0.08 : gy; q.position.set(x, y - 0.25, z); q.rotation.set(fl2 ? Math.sin(t * 1.2 + i) * 0.06 : 0, ry || 0, fl2 ? Math.sin(t * 1.5 + i) * 0.08 : 0.06); });
        // cordas
        const RP = p.ropes || []; ropes.forEach((m, i) => { if (RP[i]) setRope(m, RP[i][0], RP[i][1]); else m.visible = false; });
        // galinha
        const Hn = p.hen; hen.visible = !!Hn; if (Hn) { const s = Hn.s ?? 1; hen.scale.setScalar(s); hen.position.set(Hn.x, Hn.y ?? RAP_H(Hn.x, Hn.z), Hn.z); hen.rotation.y = Hn.ry || 0; const sp2 = Hn.run ? 22 : Hn.walk ? 12 : 0;
          hLegs.forEach((lg, k) => lg.rotation.x = sp2 ? Math.sin(t * sp2 + k * PI) * 0.7 : 0); hBody.position.y = 0.32 + (sp2 ? Math.abs(Math.sin(t * sp2)) * 0.03 : 0);
          hHead.rotation.x = Hn.peck ? (Math.sin(t * 9) > 0.3 ? 1.0 : 0.1) : Math.sin(t * 3) * 0.1; hHead.position.z = 0.18 + (sp2 ? Math.sin(t * sp2) * 0.03 : 0);
          hWings.forEach((w, k) => w.rotation.z = (Hn.flap ? Math.abs(Math.sin(t * 20)) * 1.1 : 0) * (k ? -1 : 1)); }
        const E = p.egg; egg.visible = !!E; if (E) egg.position.set(E[0], (E[1] ?? RAP_H(E[0], E[2])) + 0.07, E[2]);
        stars.visible = ni || !!p.stars; glowL.intensity = 0;
      } };
  });
}
function lerp(a, b, t) { return a + (b - a) * t; }
