// Cenário "mercurio": Vila Girassol, a cidade sobre trilhos em Mercúrio (longo "recomeçar em Mercúrio"). Chão cinza em y=0, céu preto com estrelas.
//  - TRILHOS ao longo de x (trilhos em z=±1,2; dormentes a cada 1,5 m). A cidade anda pra −x (foge do amanhecer, que vem de +x).
//    A CIDADE fica parada no mundo (x de MER_CITY.x0 a x1); quem anda é o chão: p.dist = metros andados (chão, crateras, trilhos, pedras e penhasco andam +x).
//  - CIDADE: 5 módulos em MER_MODS (centro x de cada módulo; plataforma 13 x 6, piso do deck y=2,0; casco cilíndrico deitado r=2,2 com janelas, y≈4,4).
//    Mastro solar no módulo do meio (x=0), 36 m, com asas de painel (p.panel 0..1 = brilho do sol batendo nos painéis).
//    Frente da cidade (cabine do Seu Belmiro) em x≈−36,5. Pilha de trilhos reserva atrás, em MER_PILE (44, 0, 4), p.pile = quantos (0..8).
//  - PENHASCO (rupes) em z≈−34 (lado −z), altura ~26 m, ao longo de x. Pedras que caem: p.rocks 0..1 (do alto do penhasco até os trilhos em MER_BREAK).
//    p.broken 0..1 = trilho torto/quebrado em MER_BREAK (coordenada do CHÃO; posição no mundo = MER_BREAK + p.dist), p.fixed 0..1 = trilho novo no lugar.
//  - AMANHECER: p.dawn = x da linha do Sol no chão (no mundo; default 2000 = longe). Do lado x>dawn o chão fica claro e quente. p.glow 0..1 brilho no horizonte (+x),
//    p.peaks 0..1 picos lá longe (+x) já pegando sol, p.sun 0..1 disco do Sol (3x maior) nascendo no horizonte +x.
//  - p.carry = [[x,y,z,ry], ...] trilhos de 6 m carregados (até 6), p.rover = {x,z,ry,lights}, p.power 0..1, p.alarm 0..1, p.earth (pontinho azul + Vênus), p.ice (vagão-tanque de gelo atrás).
//  - p.more = mais 2 cidades na frente, nos mesmos trilhos (x −105 e −210) (final).
import * as T from 'three';
export const MER_MODS = [-30, -15, 0, 15, 30];
export const MER_CITY = { x0: -37, x1: 37, deck: 2.0 };
export const MER_PILE = [44, 0, 4];
export const MER_BREAK = -62;
export const MER_CLIFF = -34;
export function mercurioEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('mercurio', (g) => {
    const R = rng(3636), PI = Math.PI; const skyM = sky(g, 2400); skyM.userData.set(0x000000, 0x0a0c12);
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 14, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    // ===== estrelas, Terra, Vênus =====
    { const n = 1600, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = R() * 2 - 1, th = R() * PI * 2, r = 2000; const s = Math.sqrt(1 - u * u); a.set([Math.cos(th) * s * r, Math.abs(u) * r * 0.95 + 20, Math.sin(th) * s * r], i * 3); }
      const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(a, 3)); g.add(new T.Points(ge, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false }))); }
    const earth = new T.Mesh(new T.SphereGeometry(5, 12, 10), basic(0x6ab8ff, { fog: false })); earth.position.set(-900, 420, -1300); g.add(earth);
    const venus = new T.Mesh(new T.SphereGeometry(7, 12, 10), basic(0xfff4d8, { fog: false })); venus.position.set(-1200, 300, 900); g.add(venus);
    // ===== brilho do amanhecer e Sol (lado +x) =====
    const glowT = cvs(512, 256, (x, w, h) => { const q = x.createRadialGradient(w / 2, h, 10, w / 2, h, w / 2); q.addColorStop(0, 'rgba(255,240,200,1)'); q.addColorStop(0.25, 'rgba(255,190,110,.65)'); q.addColorStop(0.6, 'rgba(255,120,60,.18)'); q.addColorStop(1, 'rgba(255,100,40,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const glowM = new T.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }); const glow = new T.Mesh(new T.PlaneGeometry(2600, 900), glowM); glow.position.set(1500, 300, 0); glow.rotation.y = -PI / 2; g.add(glow);
    const sunM = new T.MeshBasicMaterial({ color: 0xfffbea, fog: false }); const sun = new T.Mesh(new T.CircleGeometry(120, 40), sunM); sun.position.set(1700, -40, 0); sun.rotation.y = -PI / 2; g.add(sun);
    const halo = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshBasicMaterial({ map: cvs(256, 256, (x, w, h) => { const q = x.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2); q.addColorStop(0, 'rgba(255,250,230,1)'); q.addColorStop(0.3, 'rgba(255,230,170,.5)'); q.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); halo.position.set(1690, -40, 0); halo.rotation.y = -PI / 2; g.add(halo);
    // montanhas distantes (anel), com "picos de sol" no lado +x
    const peaksLit = [];
    for (let i = 0; i < 46; i++) { const a = (i / 46) * PI * 2 + R() * 0.05, r = 900 + R() * 200, h = 30 + R() * 70; const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const m = new T.Mesh(new T.ConeGeometry(70 + R() * 80, h, 6), lam(0x3a3a40)); m.position.set(x, h / 2 - 4, z); g.add(m);
      if (x > 400) { const tip = new T.Mesh(new T.ConeGeometry(0.3 * (70 + 40), h * 0.32, 6), basic(0xffe2a8, { fog: false })); tip.position.set(x, h - 4 - h * 0.16, z); g.add(tip); peaksLit.push(tip); } }
    // ===== CHÃO que anda (terreno) =====
    const W = new T.Group(); g.add(W);
    const gt = cvs(512, 512, (x, w, h) => { x.fillStyle = '#7a7672'; x.fillRect(0, 0, w, h); const r2 = rng(9); for (let i = 0; i < 2600; i++) { const v = 90 + r2() * 70 | 0; x.fillStyle = `rgba(${v},${v - 4},${v - 8},.5)`; const s = 1 + r2() * 4; x.fillRect(r2() * w, r2() * h, s, s); }
      for (let i = 0; i < 30; i++) { const cx = r2() * w, cy = r2() * h, rr = 4 + r2() * 18; x.strokeStyle = 'rgba(160,156,150,.6)'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); x.fillStyle = 'rgba(60,58,56,.5)'; x.beginPath(); x.arc(cx + 1, cy + 1, rr * 0.8, 0, 7); x.fill(); } });
    gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set(90, 90);
    const groundM = new T.MeshLambertMaterial({ map: gt }); const ground = new T.Mesh(new T.PlaneGeometry(3000, 3000), groundM); ground.rotation.x = -PI / 2; W.add(ground);
    // crateras
    const rimM = lam(0x8a8680), pitM = lam(0x55524e);
    for (let i = 0; i < 90; i++) { const x = (R() - 0.5) * 1400, z = (R() - 0.5) * 900; if (Math.abs(z) < 9 || (z < -26 && z > -60)) continue; const r = 2 + R() * (R() < 0.15 ? 26 : 8);
      const rim = new T.Mesh(new T.TorusGeometry(r, r * 0.16, 6, 28), rimM); rim.rotation.x = -PI / 2; rim.scale.z = 0.5; rim.position.set(x, 0.05, z); W.add(rim);
      const pit = new T.Mesh(new T.CircleGeometry(r * 0.95, 24), pitM); pit.rotation.x = -PI / 2; pit.position.set(x, 0.03, z); W.add(pit); }
    for (let i = 0; i < 260; i++) { const x = (R() - 0.5) * 900, z = (R() - 0.5) * 300; if (Math.abs(z) < 4) continue; const m = new T.Mesh(new T.DodecahedronGeometry(0.15 + R() * 0.6, 0), lam(R() < 0.5 ? 0x6a6662 : 0x8a8680)); m.position.set(x, 0.1, z); m.rotation.set(R() * 3, R() * 3, 0); m.scale.y = 0.6; W.add(m); }
    // trilhos e dormentes (de x=−700 a 700)
    const railM = lam(0x9aa0a8), sleeperM = lam(0x5a4a3a);
    for (const z of [-1.2, 1.2]) { const a = box(W, 1400, 0.22, 0.18, railM, 0, 0.42, z); a.userData.rail = 1; }
    { const n = 930; const im = new T.InstancedMesh(new T.BoxGeometry(0.35, 0.18, 3.4), sleeperM, n); const M = new T.Matrix4(); for (let i = 0; i < n; i++) { M.makeTranslation(-697 + i * 1.5, 0.22, 0); im.setMatrixAt(i, M); } W.add(im);
      const bal = new T.Mesh(new T.BoxGeometry(1400, 0.16, 4.2), lam(0x6a6460)); bal.position.set(0, 0.08, 0); W.add(bal); }
    // trilho quebrado (pedaço solto em MER_BREAK) + trilho novo
    const brk = new T.Group(); brk.position.set(MER_BREAK, 0, 0); W.add(brk); const brkR = [];
    for (const z of [-1.2, 1.2]) { const s = box(brk, 6, 0.22, 0.18, railM, 0, 0.42, z); brkR.push(s); }
    const gapCover = box(brk, 6.1, 0.24, 0.26, lam(0x6a6460), 0, 0.3, 0); gapCover.visible = false;
    const fixG = new T.Group(); brk.add(fixG); for (const z of [-1.2, 1.2]) box(fixG, 6, 0.24, 0.2, lam(0xd8e0ea), 0, 0.44, z);
    // pedras que caem
    const rocks = []; for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.DodecahedronGeometry(0.7 + R() * 1.4, 0), lam(i % 2 ? 0x6a6560 : 0x7e7a74)); W.add(m); rocks.push({ m, x: MER_BREAK + (R() - 0.5) * 7, z: -1 + R() * 3.5 - (i % 3 === 0 ? 3 : 0), d: R() * 0.35, sp: R() }); }
    // PENHASCO (rupes) em z≈−34, frente virada pra +z
    { const cg = new T.PlaneGeometry(1400, 1, 280, 12); const a = cg.attributes.position; const r3 = rng(77); for (let i = 0; i < a.count; i++) { const x = a.getX(i), v = a.getY(i) + 0.5; const y = v * 26; const z = MER_CLIFF - v * 9 - Math.abs(Math.sin(x * 0.09) * 2.2) - (v > 0.05 && v < 0.95 ? r3() * 1.4 : 0); a.setXYZ(i, x, y, z); }
      cg.computeVertexNormals(); const cl = new T.Mesh(cg, new T.MeshLambertMaterial({ color: 0x6e6a66, side: T.DoubleSide })); W.add(cl);
      const top = new T.Mesh(new T.PlaneGeometry(1400, 300), lam(0x66625e)); top.rotation.x = -PI / 2; top.position.set(0, 26, MER_CLIFF - 9 - 150); W.add(top); }
    // vagão-tanque de gelo (atrás)
    const tank = new T.Group(); g.add(tank); tank.position.set(52, 0, 0); box(tank, 10, 0.5, 4.4, 0x3a3e46, 0, 1.4, 0); { const c2 = cyl(tank, 1.8, 1.8, 9, 0xdfe8f0, 0, 3.4, 0, 18, [0, 0, PI / 2]); } for (const x of [-3.5, 3.5]) for (const z of [-1.2, 1.2]) cyl(tank, 0.6, 0.6, 0.3, 0x222222, x, 0.62, z, 14, [PI / 2, 0, 0]);
    // ===== CIDADE (parada no mundo) =====
    const city = new T.Group(); g.add(city);
    const hullM = lam(0xdcd6cc), deckM = lam(0x4a4e56), winM = basic(0xffd27a), redM = basic(0x501010), stripeM = lam(0xe8a020);
    const wheels = [], reds = [];
    MER_MODS.forEach((cx, k) => { const m = new T.Group(); m.position.x = cx; city.add(m);
      box(m, 13, 0.6, 6, deckM, 0, 1.7, 0); box(m, 13.02, 0.18, 6.02, stripeM, 0, 1.45, 0);
      for (const bx of [-4.5, 4.5]) { box(m, 3.2, 0.7, 3.0, 0x2a2c30, bx, 1.05, 0); for (const wx of [-0.9, 0.9]) for (const z of [-1.2, 1.2]) { const w = cyl(m, 0.55, 0.55, 0.22, 0x1a1a1a, bx + wx, 0.55, z, 16, [PI / 2, 0, 0]); const sp = box(m, 0.9, 0.12, 0.24, 0x888888, 0, 0, 0); w.add(sp); sp.position.set(0, 0, 0); sp.rotation.set(-PI / 2, 0, 0); wheels.push(w); } }
      const hull = cyl(m, 2.2, 2.2, 11.6, hullM, 0, 4.3, 0, 22, [0, 0, PI / 2]);
      for (const sx of [-5.8, 5.8]) cyl(m, 2.25, 2.25, 0.3, 0xb8b2a8, sx, 4.3, 0, 22, [0, 0, PI / 2]);
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const w = box(m, 1.2, 0.7, 0.1, winM, -4.6 + i * 2.3, 4.6, s * 2.15); w.rotation.x = s * 0.18; }
      const rd = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), redM.clone()); rd.position.set(0, 6.6, 0); m.add(rd); reds.push(rd);
      box(m, 2.4, 0.3, 2.4, 0xb8b2a8, 0, 6.55, 0);
      if (k < MER_MODS.length - 1) { cyl(city, 0.9, 0.9, 2.4, 0x8a8a90, cx + 7.5, 4.3, 0, 12, [0, 0, PI / 2]); }
      // corrimão do deck
      for (const s of [-1, 1]) box(m, 13, 0.06, 0.06, 0xcccccc, 0, 2.95, s * 2.95); for (let i = 0; i <= 6; i++) for (const s of [-1, 1]) box(m, 0.06, 0.95, 0.06, 0xcccccc, -6.4 + i * 2.13, 2.48, s * 2.95);
    });
    // cabine da frente
    { const f = new T.Group(); f.position.x = -36.5; city.add(f); box(f, 2.6, 2.6, 4.6, 0xe8a020, 0, 3.3, 0); box(f, 0.1, 1.2, 3.8, basic(0x9fd4ff), -1.32, 3.8, 0); for (const z of [-1.6, 1.6]) box(f, 0.12, 0.4, 0.6, basic(0xfff4c2), -1.33, 2.4, z);
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96; const x = cv.getContext('2d'); x.fillStyle = '#e8a020'; x.fillRect(0, 0, 512, 96); x.fillStyle = '#2b2d42'; x.font = '900 60px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('VILA GIRASSOL', 256, 70);
      const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; for (const s of [-1, 1]) { const pl = new T.Mesh(new T.PlaneGeometry(2.4, 0.45), new T.MeshBasicMaterial({ map: tx })); pl.position.set(0, 4.25, s * 2.32); pl.rotation.y = s > 0 ? 0 : PI; f.add(pl); } }
    const headL = new T.SpotLight(0xfff2d0, 0, 120, 0.5, 0.5, 1.0); headL.position.set(-38, 2.6, 0); headL.target.position.set(-90, 0, 0); city.add(headL, headL.target);
    // mastro solar
    const mast = new T.Group(); city.add(mast); cyl(mast, 0.35, 0.6, 36, 0xb8b2a8, 0, 24, 0, 10); const panelM = new T.MeshLambertMaterial({ color: 0x1a2a5a, emissive: 0x000000 });
    for (const s of [-1, 1]) { const w = box(mast, 0.2, 6, 16, panelM, s * 0.4, 40, 0); w.rotation.y = 0.25 * s; box(mast, 0.3, 0.3, 17, 0x888888, 0, 40, 0); }
    const beacon = new T.Mesh(new T.SphereGeometry(0.4, 10, 8), basic(0xff4040)); beacon.position.y = 43.5; mast.add(beacon);
    const cityL = new T.PointLight(0xffd8a0, 30, 40, 1.2); cityL.position.set(0, 9, 8); city.add(cityL); const cityL2 = new T.PointLight(0xffd8a0, 20, 30, 1.2); cityL2.position.set(-28, 7, 7); city.add(cityL2); const cityL3 = new T.PointLight(0xffd8a0, 20, 30, 1.2); cityL3.position.set(28, 7, -7); city.add(cityL3);
    // pilha de trilhos reserva
    const pile = []; for (let i = 0; i < 8; i++) { const r = box(g, 6, 0.24, 0.22, railM, MER_PILE[0], 0.15 + Math.floor(i / 4) * 0.26, MER_PILE[2] - 0.5 + (i % 4) * 0.35); pile.push(r); }
    // trilhos carregados
    const carry = []; for (let i = 0; i < 6; i++) { const r = box(g, 6, 0.22, 0.2, lam(0xd8e0ea), 0, -50, 0); carry.push(r); }
    // rover
    const rover = new T.Group(); g.add(rover); box(rover, 3.4, 0.9, 2.0, 0xe8e2d6, 0, 1.0, 0); box(rover, 1.6, 0.8, 1.8, basic(0x9fd4ff), 0.4, 1.8, 0); box(rover, 1.7, 0.1, 1.9, 0xe8a020, 0.4, 2.25, 0);
    const rw = []; for (const x of [-1.2, 1.2]) for (const z of [-1.1, 1.1]) { const w = cyl(rover, 0.48, 0.48, 0.35, 0x1a1a1a, x, 0.48, z, 14, [PI / 2, 0, 0]); rw.push(w); }
    const rL = new T.SpotLight(0xfff2d0, 0, 50, 0.6, 0.5, 1); rL.position.set(1.8, 1.2, 0); rL.target.position.set(10, 0, 0); rover.add(rL, rL.target);
    // segunda cidade (final)
    const city2 = new T.Group(); g.add(city2); for (const x of [-105, -210]) { const q = city.clone(); q.position.x = x; city2.add(q); }
    // ===== zona de sol no chão =====
    const sunlitM = new T.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.85, depthWrite: false }); const sunlit = new T.Mesh(new T.PlaneGeometry(3000, 3000), sunlitM); sunlit.rotation.x = -PI / 2; g.add(sunlit);
    const edgeM = new T.MeshBasicMaterial({ map: cvs(256, 8, (x, w, h) => { const q = x.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(255,170,80,0)'); q.addColorStop(0.7, 'rgba(255,190,110,.75)'); q.addColorStop(1, 'rgba(255,240,200,.95)'); x.fillStyle = q; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false }); const edge = new T.Mesh(new T.PlaneGeometry(16, 3000), edgeM); edge.rotation.x = -PI / 2; g.add(edge);
    const cliffLit = new T.Mesh(new T.PlaneGeometry(3000, 40), new T.MeshBasicMaterial({ color: 0xffe8c0, transparent: true, opacity: 0.6, depthWrite: false, side: T.DoubleSide })); cliffLit.position.set(0, 14, MER_CLIFF + 1.5); g.add(cliffLit);
    return { bg: 0x000000, fog: null, hemi: [0x8a96c0, 0x2a2c34, 0.75], sun: [0xa8b8ff, 0.45, [-60, 80, 50]], far: 4200,
      apply(p, t) {
        const dist = p.dist || 0; W.position.x = dist;
        wheels.forEach(w => w.rotation.y = -dist / 0.55); rw.forEach(w => w.rotation.y = -(p.rover?.spin || 0));
        const dw = p.dawn ?? 2000; const lit = dw < 1400;
        sunlit.visible = edge.visible = lit; sunlit.position.set(dw + 1500, 0.06, 0); edge.position.set(dw - 7, 0.07, 0);
        cliffLit.visible = lit && dw < 700; cliffLit.scale.x = 1; cliffLit.position.x = dw + 1500;
        const gl = p.glow ?? (dw < 1400 ? 1 : 0.25); glowM.opacity = gl; glow.visible = gl > 0.01;
        const sn = p.sun || 0; sun.visible = halo.visible = sn > 0.01; sun.position.y = -120 + sn * 140; halo.position.y = sun.position.y; halo.material.opacity = sn;
        const pk = p.peaks ?? (lit ? 1 : 0); peaksLit.forEach(m => m.visible = pk > 0.01);
        // luz: noite azulada; com sol perto, luz quente rasante de +x
        const warm = clamp01(1 - (dw - 40) / 300) * (lit ? 1 : 0);
        this.sun = warm > 0.05 ? [0xffd8a0, 0.45 + warm * 1.1, [400, 30, 40]] : [0xa8b8ff, 0.45, [-60, 80, 50]];
        this.hemi = [0x8a96c0, 0x2a2c34, 0.75 + warm * 0.3];
        const pw = p.power ?? 1, al = p.alarm || 0; winM.color.set(pw > 0.5 ? 0xffd27a : 0x2a2e38); cityL.intensity = 30 * pw; cityL2.intensity = cityL3.intensity = 20 * pw;
        reds.forEach((r, i) => r.material.color.set(al > 0 && Math.sin(t * 10 + i) > 0 ? 0xff2020 : 0x501010)); beacon.material.color.set(Math.sin(t * 3) > 0.6 ? 0xff4040 : 0x501010);
        headL.intensity = (p.head ?? 1) * pw * 60; const pn = p.panel ?? 0; panelM.emissive.setRGB(pn * 0.9, pn * 0.7, pn * 0.3);
        earth.visible = venus.visible = p.earth !== false; tank.visible = !!p.ice;
        const np = p.pile ?? 8; pile.forEach((r, i) => r.visible = i < np);
        const CR = p.carry || []; carry.forEach((r, i) => { const q = CR[i]; r.visible = !!q; if (q) { r.position.set(q[0], q[1], q[2]); r.rotation.set(0, q[3] || 0, q[4] || 0); } });
        const rv = p.rover; rover.visible = !!rv; if (rv) { rover.position.set(rv.x, 0, rv.z); rover.rotation.y = rv.ry || 0; rL.intensity = rv.lights ? 40 : 0; }
        city2.visible = !!p.more;
        // pedras e trilho quebrado
        const rk = p.rocks || 0, bk = p.broken || 0, fx = p.fixed || 0;
        rocks.forEach(o => { const k = clamp01((rk - o.d) / 0.6); o.m.visible = rk > 0.001 && fx < 0.5; const kk = k * k; o.m.position.set(o.x, lerp(28, 0.6 + o.sp * 0.5, kk) + (k > 0 && k < 1 ? 0 : 0), lerp(MER_CLIFF + 2, o.z, k)); o.m.rotation.set(k * 6 + o.sp, k * 4, 0); });
        brkR.forEach((s, i) => { s.visible = fx < 0.5; s.position.y = 0.42 + bk * (i ? 0.9 : 0.4); s.position.z = (i ? 1.2 : -1.2) + bk * (i ? 1.8 : -0.6); s.rotation.set(bk * (i ? 0.5 : -0.3), bk * (i ? 0.35 : -0.25), bk * (i ? -0.25 : 0.2)); });
        fixG.visible = fx > 0.01; fixG.position.y = (1 - clamp01(fx)) * 1.2;
      } };
    function clamp01(x) { return Math.max(0, Math.min(1, x)); }
    function lerp(a, b, k) { return a + (b - a) * k; }
  });
}
