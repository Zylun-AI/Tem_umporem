// Cenário "geiser": vale de gêiseres em Yellowstone (longo "em cima de um supervulcão"). Chão plano y=0 (neve), montanhas no horizonte (r 700..1100).
//  - VILA VAPOR: cabanas de tronco em GEI_HOUSES [x,z,ry] (porta = +z local, viradas pro centro (0,22)); a 1ª é a do Gael. p.lamp 0..1 (janelas acesas),
//    fumacinha de vapor saindo dos canos (p.steam). Placa na entrada GEI_SIGN (frente +z): "NUNCA SAIA DA PASSARELA"; p.sign2 = ganha a 2ª linha "A TERRA AVISA. ESCUTA ELA."
//    Horta quente em GEI_GARDEN: p.garden 0..1. Cozinha nova (longe das fontes) em GEI_KITCHEN2: p.kitchen2.
//  - PASSARELAS de madeira (tampo y=0,3; personagem anda em y=0,3): segmentos GEI_WALK [x1,z1,x2,z2]. p.broken = some o trecho perto da Panela (depois da explosão).
//  - BACIA TERMAL (chão claro de geiserita com canais laranja): PANELA (fonte onde se cozinha) em GEI_PANELA r=2,6 (com cabaninha "COZINHA" ao lado),
//    CHALEIRA (fontezinha que começa a esguichar) em GEI_CHALEIRA: p.spout 0..1 (altura do esguicho até ~9 m; pulsa). PRISMA (fonte grande colorida) em GEI_PRISMA r=9.
//    RELÓGIO (gêiser com cone) em GEI_RELOGIO: p.erupt 0..1 (coluna até ~40 m).
//    p.steam 0..1 vapor geral (padrão 1). p.boil 0..1 = Panela borbulhando forte/chiando. p.hot 0..1 = chão em volta da Panela fumegando (rachaduras com vapor).
//    p.crack = {x, z, k 0..1} rachadura no chão (casquinha fina). p.blast = segundos desde a explosão (centro GEI_BLAST): coluna de vapor/lama + pedras voando.
//    p.crater = depois: cratera de lama fumegando no lugar da Panela/Chaleira, pedras e lama espalhadas.
//  - BISÕES: p.bison = {x, z, r (raio, padrão 10), n 0..1 (até 60), ry, walk, eat 0..1}. Prado dos bisões perto de (30,0).
//  - CORVO (Carvão): p.raven = {x, y, z, ry, fly 0..1 (bate asa), s, item (apito brilhando no bico)}.
//  - TEMPO: p.tod 'day'|'dim' (sol fraco do Inverno Sem Fim)|'dawn'|'dusk'|'night', p.snowfall 0..1, p.stars, p.snow (chão: 1 = neve; 0 = verão verde).
// Câmera: fora das cabanas (>3 m do centro) e acima da água (y>0,5 perto das fontes).
import * as T from 'three';
export const GEI_HOUSES = [[-11, 16, 0.9], [-13, 27, 1.9], [-6, 34, 2.8], [6, 34, -2.8], [13, 27, -1.9], [11, 16, -0.9]];
export const GEI_SIGN = [2.4, 0, 8.5];
export const GEI_GARDEN = [-20, 4];
export const GEI_KITCHEN2 = [17, 8];
export const GEI_WALK = [[0, 9, 0, -14], [0, -14, -10, -17.5], [0, -14, 10, -26], [10, -26, 22, -28], [-10, -17.5, -14, -35]];
export const GEI_PANELA = [-6.5, -23];
export const GEI_CHALEIRA = [-3, -20.5];
export const GEI_BLAST = [-5, -21.5];
export const GEI_PRISMA = [15, -36];
export const GEI_RELOGIO = [-15, -41];
export const GEI_H = () => 0;
export function geiserEnvs({ cvs, mkEnv, rng, sky, clamp, lerp, lam }) {
  mkEnv('geiser', (g) => {
    const R = rng(3333), PI = Math.PI, skyM = sky(g, 2200); g.userData.H = GEI_H; const dm = new T.Object3D();
    const mm = c => (c && c.isMaterial) ? c : lam(c);
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const basic = c => new T.MeshBasicMaterial({ color: c });
    // ===== CHÃO =====
    const snowM = new T.MeshLambertMaterial({ color: 0xf2f5fa }); const ground = new T.Mesh(new T.PlaneGeometry(3000, 3000), snowM); ground.rotation.x = -PI / 2; g.add(ground);
    // bacia termal (geiserita + canais laranja dos micróbios), plano 90x70 centrado em (0,-30)
    const BX = 0, BZ = -29, BW = 96, BH = 76; const toU = (x, z) => [(x - BX + BW / 2) / BW * 1024, (z - BZ + BH / 2) / BH * 1024 * BH / BW];
    const basinT = cvs(1024, Math.round(1024 * BH / BW), (x, w, h) => { const q = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.52); q.addColorStop(0, '#e9e2d4'); q.addColorStop(0.75, '#ddd6c6'); q.addColorStop(1, 'rgba(242,245,250,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h);
      const r2 = rng(77); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${150 + r2() * 60},${140 + r2() * 50},${120 + r2() * 40},.18)`; x.beginPath(); x.arc(r2() * w, r2() * h, 2 + r2() * 9, 0, 7); x.fill(); }
      const chan = (pts, wd) => { for (const [c, k] of [['rgba(200,90,30,.55)', 1], ['rgba(230,150,40,.6)', 0.6], ['rgba(120,140,60,.45)', 0.3]]) { x.strokeStyle = c; x.lineWidth = wd * k * 2.4; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([px, pz], i) => { const [u, v] = toU(px, pz); i ? x.lineTo(u, v) : x.moveTo(u, v); }); x.stroke(); } };
      chan([[15, -36], [22, -30], [30, -26], [40, -20]], 22); chan([[15, -36], [8, -44], [2, -55]], 16); chan([[-6.5, -23], [-9, -28], [-13, -32], [-20, -30]], 10); chan([[-15, -41], [-22, -46], [-30, -50]], 12);
      for (const [px, pz, rr] of [[15, -36, 15], [-6.5, -23, 5], [-15, -41, 7]]) { const [u, v] = toU(px, pz); const rad = rr / BW * 1024; const q2 = x.createRadialGradient(u, v, rad * 0.5, u, v, rad); q2.addColorStop(0, 'rgba(230,140,40,.7)'); q2.addColorStop(0.6, 'rgba(200,100,40,.45)'); q2.addColorStop(1, 'rgba(200,100,40,0)'); x.fillStyle = q2; x.beginPath(); x.arc(u, v, rad, 0, 7); x.fill(); } });
    const basin = new T.Mesh(new T.PlaneGeometry(BW, BH), new T.MeshLambertMaterial({ map: basinT, transparent: true, depthWrite: false })); basin.rotation.x = -PI / 2; basin.renderOrder = 1; basin.position.set(BX, 0.02, BZ); g.add(basin);
    // fontes coloridas (anéis)
    const springT = (cols) => cvs(512, 512, (x, w, h) => { const q = x.createRadialGradient(256, 256, 0, 256, 256, 256); cols.forEach(([s, c]) => q.addColorStop(s, c)); x.fillStyle = q; x.beginPath(); x.arc(256, 256, 255, 0, 7); x.fill(); });
    const mkSpring = (x, z, r, cols) => { const m = new T.Mesh(new T.CircleGeometry(r, 48), new T.MeshBasicMaterial({ map: springT(cols), transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(x, 0.04, z); m.renderOrder = 2; g.add(m); return m; };
    const prisma = mkSpring(GEI_PRISMA[0], GEI_PRISMA[1], 9, [[0, '#0a4fa8'], [0.35, '#1f86c8'], [0.55, '#5ac8c8'], [0.66, '#a8d860'], [0.74, '#f0d040'], [0.84, '#f08a20'], [0.94, '#c0501e'], [1, 'rgba(180,80,30,0)']]);
    const panela = mkSpring(GEI_PANELA[0], GEI_PANELA[1], 2.6, [[0, '#1a6ab8'], [0.5, '#3aa8d0'], [0.72, '#88d0a8'], [0.84, '#e8c850'], [0.95, '#d07a30'], [1, 'rgba(200,120,50,0)']]);
    const panRim = new T.Mesh(new T.TorusGeometry(2.4, 0.18, 6, 32), lam(0xd8d0bc)); panRim.rotation.x = PI / 2; panRim.position.set(GEI_PANELA[0], 0.05, GEI_PANELA[1]); g.add(panRim);
    const chal = mkSpring(GEI_CHALEIRA[0], GEI_CHALEIRA[1], 0.9, [[0, '#2a6aa0'], [0.55, '#5ab0c8'], [0.8, '#e8d070'], [1, 'rgba(220,150,60,0)']]);
    { const m = new T.Mesh(new T.CylinderGeometry(0.5, 1.2, 0.45, 14, 1, true), lam(0xd8ccb0)); m.position.set(GEI_CHALEIRA[0], 0.2, GEI_CHALEIRA[1]); g.add(m); }
    // cone do gêiser Relógio
    { const m = new T.Mesh(new T.CylinderGeometry(0.9, 4.2, 1.6, 18), lam(0xd6cdb8)); m.position.set(GEI_RELOGIO[0], 0.8, GEI_RELOGIO[1]); g.add(m); const h = new T.Mesh(new T.CircleGeometry(0.75, 14), basic(0x3a5a6a)); h.rotation.x = -PI / 2; h.position.set(GEI_RELOGIO[0], 1.61, GEI_RELOGIO[1]); g.add(h); }
    // ===== VAPOR (sprites) =====
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.45, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    const mkPuffs = (n) => { const a = []; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.5 })); s.visible = false; g.add(s); a.push(s); } return a; };
    // emissores fixos: [x, z, raio, altura, força, nº]
    const EMIT = [[...GEI_PRISMA, 7, 14, 1.4, 10], [...GEI_PANELA, 2, 7, 1, 6], [...GEI_CHALEIRA, 0.6, 4, 0.6, 3], [...GEI_RELOGIO, 1, 6, 0.8, 4], [24, -42, 1, 5, 0.7, 3], [-24, -26, 1, 5, 0.7, 3], [6, -50, 1.5, 6, 0.8, 3], [-10, -52, 1, 5, 0.6, 3], [30, -30, 1, 4, 0.6, 3]];
    const emit = EMIT.map(e => ({ e, s: mkPuffs(e[5]) }));
    // vapor dos canos das casas
    const chim = mkPuffs(GEI_HOUSES.length * 3);
    // ===== JATOS (gêiser / esguicho / explosão) =====
    const dropT = cvs(64, 64, (x) => { const q = x.createRadialGradient(32, 32, 2, 32, 32, 30); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); });
    const mkJet = (x0, y0, z0, w0, nd, np) => { const G = new T.Group(); G.position.set(x0, y0, z0); g.add(G);
      const col = new T.Mesh(new T.CylinderGeometry(w0 * 0.6, w0, 1, 14, 1, true), new T.MeshLambertMaterial({ color: 0xf4f8ff, emissive: 0x506070, transparent: true, opacity: 0.85, depthWrite: false })); col.position.y = 0.5; G.add(col);
      const dp = new Float32Array(nd * 3); const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3)); const drops = new T.Points(dg, new T.PointsMaterial({ map: dropT, color: 0xffffff, size: w0 * 0.5, transparent: true, depthWrite: false })); drops.frustumCulled = false; G.add(drops);
      const ds = []; for (let i = 0; i < nd; i++) ds.push([R() * PI * 2, R(), R()]);
      const pf = []; for (let i = 0; i < np; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.7 })); G.add(s); pf.push(s); }
      return { G, upd(h, t, tint = 0xffffff) { G.visible = h > 0.05; if (!G.visible) return; const pul = 1 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23); col.scale.set(1, h * pul, 1); col.position.y = h * pul / 2; col.material.color.set(tint);
        for (let i = 0; i < nd; i++) { const [a, r0, ph] = ds[i]; const tt = (t * 0.9 + ph) % 1; const v = Math.sqrt(2 * 9.8 * h) * (0.7 + r0 * 0.35); const tau = tt * 2 * v / 9.8; const y = v * tau - 4.9 * tau * tau; const sp = (0.5 + r0 * 1.2) * w0 * tau * 1.4; dp[i * 3] = Math.cos(a) * sp; dp[i * 3 + 1] = Math.max(0, y); dp[i * 3 + 2] = Math.sin(a) * sp; } dg.attributes.position.needsUpdate = true; drops.material.color.set(tint);
        pf.forEach((s, i) => { const k = ((t * 0.25 + i / pf.length) % 1); s.position.set(Math.sin(i * 2.3 + t * 0.3) * w0 * (1 + k * 3), h * (0.55 + k * 0.8), Math.cos(i * 1.7) * w0 * (1 + k * 2)); const sc = w0 * (2.5 + k * 6) * (0.6 + h / 40); s.scale.set(sc, sc, 1); s.material.opacity = 0.75 * (1 - k); s.material.color.set(tint); }); } };
    };
    const geyser = mkJet(GEI_RELOGIO[0], 1.6, GEI_RELOGIO[1], 0.9, 260, 12);
    const spout = mkJet(GEI_CHALEIRA[0], 0.4, GEI_CHALEIRA[1], 0.28, 120, 6);
    // explosão: coluna escura + pedras balísticas
    const blastG = new T.Group(); blastG.position.set(GEI_BLAST[0], 0, GEI_BLAST[1]); g.add(blastG);
    const bpf = []; for (let i = 0; i < 40; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false })); blastG.add(s); bpf.push([s, R(), R(), R()]); }
    const NRk = 70; const rockI = new T.InstancedMesh(new T.DodecahedronGeometry(1, 0), lam(0xffffff), NRk); rockI.frustumCulled = false; g.add(rockI); const rk = []; { const cc = new T.Color(); for (let i = 0; i < NRk; i++) { const a = R() * PI * 2, up = 9 + R() * 22, out = 2 + R() * 9, s = 0.12 + Math.pow(R(), 3) * 0.9; rk.push([a, up, out, s, R()]); cc.set([0x6a5e52, 0x8a7c6a, 0x4a4036, 0x7a6a58][i % 4]); rockI.setColorAt(i, cc); } }
    const mud = []; for (let i = 0; i < 26; i++) { const a = R() * PI * 2, r = 4 + R() * 9; const m = new T.Mesh(new T.CircleGeometry(0.5 + R() * 1.3, 10), new T.MeshBasicMaterial({ color: 0x5a4a3c, transparent: true, opacity: 0.85, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(GEI_BLAST[0] + Math.cos(a) * r, 0.05, GEI_BLAST[1] + Math.sin(a) * r); m.renderOrder = 4; m.scale.y = 0.6 + R() * 0.6; g.add(m); mud.push(m); }
    const crater = new T.Group(); crater.position.set(GEI_BLAST[0], 0, GEI_BLAST[1]); g.add(crater);
    { const m = new T.Mesh(new T.CircleGeometry(5.2, 30), basic(0x6a6050)); m.rotation.x = -PI / 2; m.position.y = 0.06; crater.add(m); const w = new T.Mesh(new T.CircleGeometry(3.6, 26), basic(0x8a8a80)); w.rotation.x = -PI / 2; w.position.y = 0.07; crater.add(w);
      for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; const r = new T.Mesh(new T.DodecahedronGeometry(0.4 + R() * 0.6, 0), lam([0x6a5e52, 0x8a7c6a][i % 2])); r.position.set(Math.cos(a) * 5.4, 0.15, Math.sin(a) * 5.4); r.scale.y = 0.6; crater.add(r); } }
    // rachadura (casquinha fina)
    const crackT = cvs(256, 256, (x, w, h) => { x.strokeStyle = '#2a2018'; x.lineCap = 'round'; const r2 = rng(5); const br = (px, py, a, l, wd) => { if (l < 6 || wd < 0.6) return; const nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l; x.lineWidth = wd; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); br(nx, ny, a + (r2() - 0.5) * 0.9, l * 0.75, wd * 0.75); if (r2() < 0.5) br(nx, ny, a + (r2() - 0.5) * 2.2, l * 0.55, wd * 0.6); };
      for (let i = 0; i < 6; i++) br(128, 128, i / 6 * PI * 2 + r2(), 34, 7); x.fillStyle = '#2a2018'; x.beginPath(); x.arc(128, 128, 9, 0, 7); x.fill(); });
    const crack = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: crackT, transparent: true, depthWrite: false })); crack.rotation.x = -PI / 2; crack.position.y = 0.06; crack.renderOrder = 4; g.add(crack); const crackP = mkPuffs(3);
    const hotP = mkPuffs(8); const hotSpots = [[-4.4, -19.2], [-7.8, -19.6], [-2.2, -22.8], [-8.8, -24.6], [-5.2, -26], [-1.8, -18.8], [-6, -18.4], [-3.6, -24.6]];
    // ===== PASSARELAS =====
    const plankT = cvs(128, 256, (x, w, h) => { x.fillStyle = '#9a6a3e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#8a5c34' : '#a2734a'; x.fillRect(0, i * 32, w, 30); x.fillStyle = '#5a3a1e'; x.fillRect(0, i * 32 + 30, w, 2); } });
    const walks = GEI_WALK.map(([x1, z1, x2, z2], wi) => { const G = new T.Group(); g.add(G); const L = Math.hypot(x2 - x1, z2 - z1), a = Math.atan2(x2 - x1, z2 - z1); G.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); G.rotation.y = a;
      const tx = plankT.clone(); tx.needsUpdate = true; tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(1, L / 2); const top = new T.Mesh(new T.BoxGeometry(1.7, 0.08, L + 0.8), [lam(0x8a5c34), lam(0x8a5c34), new T.MeshLambertMaterial({ map: tx }), lam(0x8a5c34), lam(0x8a5c34), lam(0x8a5c34)]); top.position.y = 0.26; G.add(top);
      for (let s = -L / 2; s <= L / 2 + 0.01; s += 2.4) for (const sx of [-0.75, 0.75]) box(G, 0.12, 0.26, 0.12, 0x5a3a1e, sx, 0.11, s);
      return { G, L }; });
    // trecho quebrado (perto da explosão): na W2
    const brokenW = new T.Group(); g.add(brokenW); { for (let i = 0; i < 7; i++) { const m = box(brokenW, 1.6, 0.07, 0.3, 0x6a4a2a, -4.5 + (i % 3) * 0.6 + R() * 0.6, 0.08 + R() * 0.15, -15 + i * 0.4 - R(), [R() * 0.5, R() * 2, R() * 0.4]); } }
    const W2 = walks[1]; const hole = new T.Mesh(new T.CircleGeometry(2.2, 18), basic(0x4a3e32)); hole.rotation.x = -PI / 2; hole.position.set(-4.4, 0.31, -16.4); g.add(hole);
    // cabaninha da cozinha ao lado da Panela
    const kitchen = new T.Group(); kitchen.position.set(-10.5, 0, -22.5); kitchen.rotation.y = PI / 2; g.add(kitchen);
    const logT = cvs(256, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { const q = x.createLinearGradient(0, i * 32, 0, i * 32 + 32); q.addColorStop(0, '#8a5a34'); q.addColorStop(0.5, '#a8744a'); q.addColorStop(1, '#5a3a20'); x.fillStyle = q; x.fillRect(0, i * 32, w, 32); } x.fillStyle = 'rgba(60,35,15,.4)'; for (let i = 0; i < 30; i++) x.fillRect((i * 53) % w, (i * 37) % h, 14, 2); });
    logT.wrapS = logT.wrapT = T.RepeatWrapping; const logM = new T.MeshLambertMaterial({ map: logT });
    const roofM = lam(0x4a3a30), snowRoofM = lam(0xf4f6fa);
    const signTex = (txt, bg = '#6a4424') => cvs(512, 128, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2412'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#ffe9b0'; x.font = '900 60px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 3); });
    const cabin = (p, w, d, hh) => { const walls = new T.Mesh(new T.BoxGeometry(w, hh, d), logM); walls.position.y = hh / 2; p.add(walls); for (const s of [-1, 1]) { const r = box(p, w / 2 + 0.7, 0.18, d + 0.8, roofM, s * w / 4, hh + w * 0.2, 0, [0, 0, -s * 0.62]); const sn = box(p, w / 2 + 0.7, 0.08, d + 0.8, snowRoofM, s * (w / 4 + 0.04), hh + w * 0.2 + 0.12, 0, [0, 0, -s * 0.62]); sn.userData.snow = 1; }
      for (const s of [-1, 1]) { const tri = new T.Mesh(new T.CylinderGeometry(0.01, w / 2 * 1.02, w * 0.36, 3, 1), logM); } return walls; };
    cabin(kitchen, 3.2, 3, 2.3); box(kitchen, 1.0, 1.8, 0.08, 0x4a2a14, 0, 0.9, 1.52); { const s = new T.Mesh(new T.PlaneGeometry(1.8, 0.45), new T.MeshBasicMaterial({ map: signTex('COZINHA') })); s.position.set(0, 2.05, 1.54); kitchen.add(s); }
    const kitchen2 = new T.Group(); kitchen2.position.set(GEI_KITCHEN2[0], 0, GEI_KITCHEN2[1]); kitchen2.rotation.y = -PI / 2; g.add(kitchen2); cabin(kitchen2, 3.4, 3.2, 2.4); box(kitchen2, 1.0, 1.8, 0.08, 0x4a2a14, 0, 0.9, 1.62); { const s = new T.Mesh(new T.PlaneGeometry(2.4, 0.5), new T.MeshBasicMaterial({ map: signTex('COZINHA NOVA') })); s.position.set(0, 2.1, 1.64); kitchen2.add(s); }
    // ===== VILA =====
    const houses = GEI_HOUSES.map(([x, z, ry], i) => { const h = new T.Group(); h.position.set(x, 0, z); h.rotation.y = ry; g.add(h); cabin(h, 4.4, 4.0, 2.5);
      // empena
      for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(-2.2, 0); sh.lineTo(2.2, 0); sh.lineTo(0, 1.5); sh.lineTo(-2.2, 0); const m = new T.Mesh(new T.ShapeGeometry(sh), logM); m.position.set(0, 2.5, s * 2.0); if (s < 0) m.rotation.y = PI; h.add(m); }
      const door = box(h, 1.0, 1.9, 0.08, 0x4a2a14, 0, 0.95, 2.03); const wins = []; for (const sx of [-1.3, 1.3]) { const w = box(h, 0.8, 0.7, 0.06, 0x203040, sx, 1.45, 2.03); w.material = basic(0x203040); wins.push(w); box(h, 0.9, 0.08, 0.1, 0x3a2412, sx, 1.85, 2.05); }
      const pipe = cyl(h, 0.12, 0.12, 1.4, 0xb06a3a, 1.4, 3.6, -0.8); cyl(h, 0.16, 0.16, 0.1, 0x8a5030, 1.4, 4.3, -0.8);
      const L = new T.PointLight(0xffb060, 0, 9, 1.4); L.position.set(0, 2.0, 3.2); h.add(L);
      h.userData = { wins, L, pipeTop: [1.4, 4.4, -0.8] }; return h; });
    // canos de água quente da bacia até a vila (no chão, ao lado da passarela)
    { const pts = [[1.4, -14], [1.4, 9], [1.4, 14]]; for (let i = 0; i < pts.length - 1; i++) { const [x1, z1] = pts[i], [x2, z2] = pts[i + 1]; const L = Math.hypot(x2 - x1, z2 - z1); const m = cyl(g, 0.1, 0.1, L, 0xb06a3a, (x1 + x2) / 2, 0.15, (z1 + z2) / 2, 8, [PI / 2, 0, 0]); } }
    // placa da entrada
    const sign = new T.Group(); sign.position.set(...GEI_SIGN); g.add(sign); for (const sx of [-1.25, 1.25]) cyl(sign, 0.08, 0.08, 2.6, 0x5a3a1e, sx, 1.3, 0);
    const s1T = cvs(1024, 380, (x, w, h) => { x.fillStyle = '#6a4424'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2412'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#ffe9b0'; x.font = '900 92px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NUNCA SAIA', w / 2, 120); x.fillText('DA PASSARELA', w / 2, 250); });
    const s2T = cvs(1024, 380, (x, w, h) => { x.fillStyle = '#6a4424'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2412'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#ffe9b0'; x.font = '900 64px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NUNCA SAIA DA PASSARELA', w / 2, 120); x.fillStyle = '#ffd040'; x.font = '900 62px Inter'; x.fillText('A TERRA AVISA. ESCUTA ELA.', w / 2, 260); });
    const signM = new T.Mesh(new T.PlaneGeometry(2.8, 1.04), new T.MeshBasicMaterial({ map: s1T })); signM.position.set(0, 2.05, 0.09); sign.add(signM); box(sign, 2.9, 1.12, 0.12, 0x3a2412, 0, 2.05, 0);
    // horta quente
    const garden = new T.Group(); garden.position.set(GEI_GARDEN[0], 0, GEI_GARDEN[1]); g.add(garden); const gPl = []; { const pt = new T.Mesh(new T.PlaneGeometry(9, 8), lam(0x5a4030)); pt.rotation.x = -PI / 2; pt.position.y = 0.03; garden.add(pt); }
    for (let i = 0; i < 3; i++) { const z = (i - 1) * 2.4; box(garden, 6.4, 0.35, 1.4, 0x3a2a1e, 0, 0.17, z); for (let j = 0; j < 9; j++) { const s = new T.Mesh(new T.SphereGeometry(0.28, 7, 5), lam([0x4a9a3a, 0x6aaa2a, 0x3a8a4a][i])); s.position.set(-2.8 + j * 0.7, 0.45, z); garden.add(s); gPl.push(s); } }
    const gardenP = mkPuffs(4);
    // ===== PINHEIROS =====
    const trees = []; for (let i = 0; i < 900 && trees.length < 520; i++) { const a = R() * PI * 2, r = 45 + Math.pow(R(), 0.8) * 230; const x = Math.cos(a) * r, z = Math.sin(a) * r + 5; if (x > 10 && x < 60 && z > -15 && z < 20) continue; if (Math.hypot(x - BX, z - BZ) < 52) continue; trees.push([x, z, 7 + R() * 9]); }
    for (let i = 0; i < 40; i++) { const a = R() * PI * 2, r = 22 + R() * 14; const x = Math.cos(a) * r, z = 22 + Math.sin(a) * r; if (Math.abs(x) < 4 && z < 22) continue; if (x > 8 && z < 20) continue; trees.push([x, z, 6 + R() * 6]); }
    const trI = new T.InstancedMesh(new T.CylinderGeometry(0.12, 0.2, 1, 6), lam(0x5a3a24), trees.length); const crG = new T.ConeGeometry(1, 1, 7); crG.translate(0, 0.5, 0); const crI = new T.InstancedMesh(crG, lam(0x2a5a3a), trees.length * 2); const csI = new T.InstancedMesh(crG, lam(0xf2f5fa), trees.length);
    trees.forEach(([x, z, h], i) => { dm.position.set(x, h * 0.5, z); dm.rotation.set(0, i, 0); dm.scale.set(1, h, 1); dm.updateMatrix(); trI.setMatrixAt(i, dm.matrix); dm.position.set(x, h * 0.3, z); dm.scale.set(h * 0.17, h * 0.55, h * 0.17); dm.updateMatrix(); crI.setMatrixAt(i * 2, dm.matrix); dm.position.set(x, h * 0.6, z); dm.scale.set(h * 0.12, h * 0.45, h * 0.12); dm.updateMatrix(); crI.setMatrixAt(i * 2 + 1, dm.matrix);
      dm.position.set(x, h * 0.78, z); dm.scale.set(h * 0.07, h * 0.25, h * 0.07); dm.updateMatrix(); csI.setMatrixAt(i, dm.matrix); }); g.add(trI, crI, csI);
    // ===== MONTANHAS + LAGO =====
    const mts = new T.Group(); g.add(mts); for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2 + R() * 0.1, r = 900 + R() * 400; const h = 90 + R() * 220, w = h * (1.1 + R() * 0.8); const m = new T.Mesh(new T.ConeGeometry(w, h, 7), lam([0x5a6a7a, 0x6a7080, 0x4a5a6a][i % 3])); m.position.set(Math.cos(a) * r, h / 2 - 2, Math.sin(a) * r); m.rotation.y = R() * 3; mts.add(m);
      const s = new T.Mesh(new T.ConeGeometry(w * 0.42, h * 0.42, 7), lam(0xf4f6fa)); s.position.set(m.position.x, h - h * 0.21 - 2, m.position.z); s.rotation.y = m.rotation.y; mts.add(s); }
    const lake = new T.Mesh(new T.CircleGeometry(160, 40), new T.MeshLambertMaterial({ color: 0xc8d8e8 })); lake.rotation.x = -PI / 2; lake.position.set(-260, 0.03, 60); lake.scale.y = 0.6; g.add(lake);
    // ===== BISÕES =====
    const NB = 60; const bb = []; for (let i = 0; i < NB; i++) { const a = R() * PI * 2, r = Math.sqrt(R()); bb.push([Math.cos(a) * r, Math.sin(a) * r, R(), R()]); }
    const bodyI = new T.InstancedMesh(new T.BoxGeometry(1.0, 1.05, 2.1), lam(0x4a3020), NB), humpI = new T.InstancedMesh(new T.BoxGeometry(1.1, 0.7, 1.1), lam(0x5a3a22), NB), headI = new T.InstancedMesh(new T.BoxGeometry(0.7, 0.8, 0.75), lam(0x2a1a10), NB);
    const hornI = new T.InstancedMesh(new T.BoxGeometry(0.95, 0.09, 0.09), lam(0x1a1410), NB), legI = new T.InstancedMesh((() => { const q = new T.BoxGeometry(0.72, 0.8, 0.2); q.translate(0, -0.4, 0); return q; })(), lam(0x2a1a10), NB * 2);
    const bisonParts = [bodyI, humpI, headI, hornI, legI]; bisonParts.forEach(m => { m.frustumCulled = false; g.add(m); });
    // ===== CORVO =====
    const raven = new T.Group(); g.add(raven); const rvM = lam(0x14141c); { const b = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), rvM); b.scale.set(0.85, 0.8, 1.5); b.position.y = 0.32; raven.add(b); const hd = new T.Mesh(new T.SphereGeometry(0.1, 10, 8), rvM); hd.position.set(0, 0.46, 0.2); raven.add(hd);
      const bk = new T.Mesh(new T.ConeGeometry(0.04, 0.16, 6), lam(0x2a2a30)); bk.rotation.x = PI / 2; bk.position.set(0, 0.44, 0.33); raven.add(bk); const tl = new T.Mesh(new T.BoxGeometry(0.14, 0.03, 0.22), rvM); tl.position.set(0, 0.3, -0.3); tl.rotation.x = 0.3; raven.add(tl);
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.022, 6, 5), basic(0xffffff)); e.position.set(s * 0.065, 0.49, 0.26); raven.add(e); const pp = new T.Mesh(new T.SphereGeometry(0.012, 5, 4), basic(0x000000)); pp.position.set(s * 0.075, 0.49, 0.28); raven.add(pp); }
      for (const s of [-1, 1]) for (const z of [-0.02, 0.06]) { const l = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.18, 4), lam(0x2a2a30)); l.position.set(s * 0.05, 0.1, z); raven.add(l); } }
    const wings = [-1, 1].map(s => { const p = new T.Group(); p.position.set(s * 0.1, 0.38, 0); raven.add(p); const w = new T.Mesh(new T.BoxGeometry(0.34, 0.03, 0.2), rvM); w.position.x = s * 0.17; p.add(w); return p; });
    const item = new T.Group(); item.position.set(0, 0.42, 0.42); raven.add(item); { const m = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.14, 8), new T.MeshLambertMaterial({ color: 0xd0d8e0, emissive: 0x404850 })); m.rotation.z = PI / 2; item.add(m); const r = new T.Mesh(new T.TorusGeometry(0.035, 0.008, 5, 10), lam(0xd0d8e0)); r.position.x = -0.09; item.add(r); }
    // ===== NEVE CAINDO / ESTRELAS =====
    const NS = 2200; const sp = new Float32Array(NS * 3); const ss = []; for (let i = 0; i < NS; i++) ss.push([(R() - 0.5) * 80, R() * 30, (R() - 0.5) * 80, R()]);
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const snowP = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9 })); snowP.frustumCulled = false; g.add(snowP);
    const stp = new Float32Array(1200 * 3); for (let i = 0; i < 1200; i++) { const a = R() * PI * 2, e = 0.03 + R() * 1.4; stp[i * 3] = Math.cos(a) * Math.cos(e) * 1400; stp[i * 3 + 1] = Math.sin(e) * 1400; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 1400; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const sunD = new T.Mesh(new T.CircleGeometry(30, 32), new T.MeshBasicMaterial({ color: 0xfff4d8, fog: false, transparent: true, opacity: 0.6 })); sunD.position.set(-500, 380, -900); sunD.lookAt(0, 0, 0); g.add(sunD);

    const puff = (s, x, y, z, sc, op, tint) => { s.visible = true; s.position.set(x, y, z); s.scale.set(sc, sc, 1); s.material.opacity = op; s.material.color.set(tint); };
    return { bg: 0xc8d4e2, fog: [0xc8d4e2, 250, 1300], hemi: [0xe8f0ff, 0xb0b8c4, 1.0], sun: [0xfff0dc, 0.8, [-40, 60, -50]], far: 2600,
      apply(p, t) {
        const tod = p.tod || 'dim'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', dim = tod === 'dim';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : dim ? 0x6a7890 : 0x3a7ad0, hor = ni ? 0x101a34 : du ? 0xf0a070 : da ? 0xf8c8a8 : dim ? 0xc8ccd0 : 0xd8e6f4;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x101a34, 200, 1300] : du ? [0xd8a088, 250, 1300] : dim ? [0xc8ccd0, 160, 1100] : [hor, 250, 1300];
        this.hemi = ni ? [0x5a6ea8, 0x1a2238, 0.55] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : dim ? [0xdfe4ec, 0xa8acb4, 0.95] : [0xf0f6ff, 0xc0c8d0, 1.05];
        this.sun = ni ? [0x9ab4ff, 0.25, [-30, 60, 20]] : du ? [0xff9a50, 0.8, [-90, 18, -20]] : da ? [0xffb880, 0.8, [90, 16, -40]] : dim ? [0xffe8c8, 0.45, [-40, 50, -60]] : [0xfff4e0, 0.95, [-40, 70, -50]];
        sunD.visible = !ni; sunD.material.color.set(dim ? 0xf0e8d8 : du ? 0xff9a50 : 0xfff8e0); sunD.material.opacity = dim ? 0.45 : 0.9;
        const sn = p.snow ?? 1; snowM.color.set(new T.Color(0x6a8a4a).lerp(new T.Color(ni ? 0xb8c4d8 : 0xf2f5fa), sn)); csI.visible = sn > 0.5; g.traverse(o => { if (o.userData && o.userData.snow) o.visible = sn > 0.5; });
        const lp = p.lamp ?? (ni || du ? 1 : 0); houses.forEach(h => { h.userData.wins.forEach(w => w.material.color.set(lp > 0 ? 0xffd98a : 0x203040)); h.userData.L.intensity = lp * 2.2; });
        const stm = p.steam ?? 1, tint = ni ? 0xa8b4d0 : du ? 0xffd8c0 : 0xffffff;
        emit.forEach(({ e, s }, ei) => { const [x, z, r, hh, f] = e; const boost = ei === 1 ? 1 + (p.boil || 0) * 0.5 : 1; s.forEach((sp, i) => { const k = ((t * 0.12 * (0.8 + f * 0.3) + i / s.length) % 1); const a = i * 2.4; if (stm <= 0) { sp.visible = false; return; }
          if (p.crater && (ei === 1 || ei === 2)) { sp.visible = false; return; }
          puff(sp, x + Math.cos(a) * r * 0.5 + k * 2 + Math.sin(t * 0.5 + i) * 0.5, 0.4 + k * hh * boost, z + Math.sin(a) * r * 0.5, (r * 0.6 + 1.0 + k * hh * 0.6) * f * Math.min(boost, 1.25), 0.42 * stm * (1 - k) * Math.min(1, k * 6), tint); }); });
        houses.forEach((h, i) => { for (let j = 0; j < 3; j++) { const sp2 = chim[i * 3 + j]; if (stm <= 0) { sp2.visible = false; continue; } const k = ((t * 0.2 + j / 3) % 1); const v = new T.Vector3(...h.userData.pipeTop).applyMatrix4(h.matrixWorld); puff(sp2, v.x + k * 1.2, v.y + k * 3, v.z, 0.8 + k * 2.4, 0.5 * stm * (1 - k), tint); } });
        const gd = p.garden ?? 1; gPl.forEach((s, j) => { s.visible = gd > 0.05; s.scale.setScalar(Math.max(0.01, gd * (0.7 + (j % 3) * 0.2))); }); gardenP.forEach((s, i) => { const k = ((t * 0.15 + i / 4) % 1); if (stm <= 0) { s.visible = false; return; } puff(s, GEI_GARDEN[0] - 3 + i * 2, 0.3 + k * 2, GEI_GARDEN[1] + Math.sin(i * 3) * 2, 1 + k * 2, 0.3 * (1 - k), tint); });
        kitchen2.visible = !!p.kitchen2; signM.material.map = p.sign2 ? s2T : s1T;
        geyser.upd((p.erupt || 0) * 40, t, tint); spout.upd(p.crater ? 0 : (p.spout || 0) * 9 * (0.75 + 0.25 * Math.sin(t * 4)), t, tint);
        // água das fontes chiando
        const bo = p.boil || 0; panela.scale.setScalar(1 + bo * 0.04 * Math.sin(t * 30)); panela.visible = chal.visible = panRim.visible = !p.crater; kitchen.visible = !p.crater;
        const ho = p.hot || 0; hotP.forEach((s, i) => { if (ho <= 0 || p.crater) { s.visible = false; return; } const k = ((t * 0.5 + i * 0.37) % 1); const [x, z] = hotSpots[i]; puff(s, x, 0.1 + k * 2.5, z, 0.4 + k * 1.4, 0.45 * ho * (1 - k), tint); });
        const ck = p.crack; crack.visible = !!ck && !p.crater; crackP.forEach(s => s.visible = false); if (ck) { crack.position.set(ck.x, 0.06, ck.z); crack.scale.setScalar(0.3 + 0.7 * (ck.k ?? 1)); crack.material.opacity = Math.min(1, (ck.k ?? 1) * 1.5); crackP.forEach((s, i) => { const k = ((t * 0.6 + i / 3) % 1); puff(s, ck.x + Math.sin(i * 2) * 0.3, 0.1 + k * 1.2, ck.z, 0.25 + k * 0.8, 0.5 * (ck.k ?? 1) * (1 - k), tint); }); }
        // explosão
        const bl = p.blast; blastG.visible = bl !== undefined && bl >= 0; rockI.visible = blastG.visible || !!p.crater;
        if (blastG.visible) { bpf.forEach(([s, a, b, c], i) => { const age = bl - a * 0.6; if (age < 0) { s.visible = false; return; } s.visible = true; const hgt = Math.min(age * 30, 40 + b * 50) * (0.4 + c * 0.6); s.position.set((b - 0.5) * 6 * (1 + age * 0.3), hgt, (c - 0.5) * 6 * (1 + age * 0.3)); const sc = 5 + age * 4 + b * 6; s.scale.set(sc, sc, 1); s.material.opacity = Math.max(0, 0.9 - age * 0.06) * (bl > 10 ? Math.max(0, 1 - (bl - 10) / 6) : 1); s.material.color.set(i % 3 ? new T.Color(0xd8d0c4) : new T.Color(0x8a7a68)); }); }
        if (rockI.visible) { const tau0 = p.crater ? 99 : bl; rk.forEach(([a, up, out, s, ph], i) => { const tland = 2 * up / 9.8; const tt = Math.min(Math.max(0, tau0 - ph * 0.3), tland); const y = up * tt - 4.9 * tt * tt; const r = 1 + out * tt; dm.position.set(GEI_BLAST[0] + Math.cos(a) * r, Math.max(s * 0.4, y), GEI_BLAST[1] + Math.sin(a) * r); dm.rotation.set(tt * 3 + i, tt * 2, 0); dm.scale.set(s, s * 0.75, s); dm.updateMatrix(); rockI.setMatrixAt(i, dm.matrix); }); rockI.instanceMatrix.needsUpdate = true; }
        crater.visible = !!p.crater; mud.forEach(m => m.visible = !!p.crater || (bl !== undefined && bl > 1.5));
        const brk = !!p.broken; brokenW.visible = brk; hole.visible = brk;
        // bisões
        const BI = p.bison; const nb = BI ? Math.round((BI.n ?? 1) * NB) : 0; bisonParts.forEach(m => m.count = m === legI ? nb * 2 : nb);
        if (BI && nb > 0) { const r0 = BI.r ?? 10, ry0 = BI.ry ?? 0, walk = !!BI.walk, eat = BI.eat ?? 0.6; const cr = Math.cos(ry0), sr = Math.sin(ry0);
          for (let i = 0; i < nb; i++) { const [ux, uz, ph, rr] = bb[i]; const lx = ux * r0, lz = uz * r0; const x = BI.x + lx * cr + lz * sr + (walk ? Math.sin(ry0) * t * 0.8 : 0), z = BI.z - lx * sr + lz * cr + (walk ? Math.cos(ry0) * t * 0.8 : 0); const ry = walk ? ry0 + (ph - 0.5) * 0.5 : ph * 6.28; const sc = 0.85 + rr * 0.35; const cy = Math.cos(ry), sy = Math.sin(ry);
            const bob = walk ? Math.abs(Math.sin(t * 5 + i)) * 0.05 : 0; dm.rotation.set(0, ry, 0); dm.scale.setScalar(sc); dm.position.set(x, (1.3 + bob) * sc, z); dm.updateMatrix(); bodyI.setMatrixAt(i, dm.matrix);
            dm.position.set(x + sy * 0.55 * sc, (1.95 + bob) * sc, z + cy * 0.55 * sc); dm.updateMatrix(); humpI.setMatrixAt(i, dm.matrix);
            const hd = walk ? 0.3 : eat * (0.7 + 0.3 * Math.sin(t * 1.1 + i * 3)); dm.rotation.set(hd * 0.8, ry, 0); dm.position.set(x + sy * 1.35 * sc, (1.35 - hd * 0.75 + bob) * sc, z + cy * 1.35 * sc); dm.updateMatrix(); headI.setMatrixAt(i, dm.matrix);
            dm.position.set(x + sy * 1.3 * sc, (1.72 - hd * 0.75 + bob) * sc, z + cy * 1.3 * sc); dm.updateMatrix(); hornI.setMatrixAt(i, dm.matrix);
            for (let k = 0; k < 2; k++) { const off = k ? -0.7 : 0.7; const sw = walk ? Math.sin(t * 5 + i + k * PI) * 0.4 : 0; dm.rotation.set(sw, ry, 0); dm.position.set(x + sy * off * sc, 0.8 * sc, z + cy * off * sc); dm.updateMatrix(); legI.setMatrixAt(i * 2 + k, dm.matrix); } }
          bisonParts.forEach(m => m.instanceMatrix.needsUpdate = true); }
        // corvo
        const RV = p.raven; raven.visible = !!RV; if (RV) { raven.position.set(RV.x, RV.y ?? 0, RV.z); raven.rotation.y = RV.ry || 0; raven.scale.setScalar((RV.s ?? 1) * 1.05); const fl = RV.fly || 0; const f = fl ? Math.sin(t * 22) * 0.9 : 0.05; wings[0].rotation.z = f; wings[1].rotation.z = -f; raven.children[0].rotation.x = fl ? -0.2 : 0; item.visible = !!RV.item; raven.position.y += fl ? Math.sin(t * 6) * 0.05 : 0; }
        // neve caindo
        const sf = p.snowfall || 0; snowP.visible = sf > 0.01; snowP.material.opacity = 0.9 * Math.min(1, sf * 1.4);
        if (sf > 0.01) { for (let i = 0; i < NS; i++) { const s = ss[i]; const y = ((s[1] - t * 2.2 - s[3] * 30) % 30 + 30) % 30; sp[i * 3] = s[0] + Math.sin(t * 0.8 + s[3] * 9) * 0.8 + (30 - y) * 0.15; sp[i * 3 + 1] = y; sp[i * 3 + 2] = s[2]; } sg.attributes.position.needsUpdate = true; const at = p.snowAt || [0, 0]; snowP.position.set(at[0], 0, at[1]); }
        stars.visible = ni || !!p.stars;
      } };
  });
}
