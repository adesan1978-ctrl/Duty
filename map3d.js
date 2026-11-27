/* แผนที่จุดเข้างาน 3 มิติ (Three.js r128)
   วางเส้นทางตามแผนผังเส้นทางรถไฟฟ้าสายสีชมพูของ NBM (ไม่ใช่สัดส่วนจริง)
   ตำแหน่ง DEPOT เป็นตำแหน่งโดยประมาณ */
(function () {
  'use strict';
  let S = null; // state ของฉากที่เปิดอยู่
  const NAMES = ['ศูนย์ราชการนนทบุรี','แคราย','สนามบินน้ำ','สามัคคี','กรมชลประทาน','แยกปากเกร็ด','เลี่ยงเมืองปากเกร็ด','แจ้งวัฒนะ-ปากเกร็ด 28','ศรีรัช','เมืองทองธานี','แจ้งวัฒนะ 14','ศูนย์ราชการเฉลิมพระเกียรติ','โทรคมนาคมแห่งชาติ','หลักสี่','ราชภัฏพระนคร','วัดพระศรีมหาธาตุ','รามอินทรา 3','ลาดปลาเค้า','รามอินทรา กม.4','มัยลาภ','วัชรพล','รามอินทรา กม.6','คู้บอน','รามอินทรา กม.9','วงแหวนรามอินทรา','นพรัตน์','บางชัน','เศรษฐบุตรบำเพ็ญ','ตลาดมีนบุรี','มีนบุรี'];
  const SPUR = [['MT01','อิมแพ็ค เมืองทองธานี'],['MT02','ทะเลสาบเมืองทองธานี']];
  const XFER = {0:[0x6B3FA0,'สายสีม่วง'], 13:[0xC8102E,'สายสีแดง'], 15:[0x4CA04C,'BTS สายสีเขียว'], 29:[0xE87722,'สายสีส้ม']};
  function stationName(code){ if (/^PK\d\d$/.test(code)) return NAMES[+code.slice(2) - 1] || ''; const m = SPUR.find(x => x[0] === code); return m ? m[1] : ''; }

  const CREW = {
    PK10: { idx: 9, title: 'PK10', note: 'จุดเข้างาน PK10 (Main Line และ Spur Line)' },
    PK16: { idx: 15, title: 'PK16', note: 'จุดเข้างาน PK16' },
    PK30: { idx: 29, title: 'PK30', note: 'จุดเข้างาน PK30' },
    DEPOT: { idx: -1, title: 'DEPOT', note: 'ศูนย์ซ่อมบำรุง (DEPOT)' }
  };

  function css(name, fb) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fb;
  }

  function label(THREE, text, sub, color, scale, fixed) {
    const c = document.createElement('canvas'), x = c.getContext('2d');
    const F = "'Mali', 'IBM Plex Sans Thai', Tahoma, sans-serif";
    x.font = `700 46px ${F}`; const w1 = x.measureText(text).width;
    x.font = `500 30px ${F}`; const w2 = sub ? x.measureText(sub).width : 0;
    const W = Math.ceil(Math.max(w1, w2) + 56), H = sub ? 124 : 80;
    c.width = W; c.height = H + 18;
    x.fillStyle = color || '#B0296F';
    const r = 26; x.beginPath(); x.moveTo(r, 0); x.lineTo(W - r, 0); x.quadraticCurveTo(W, 0, W, r); x.lineTo(W, H - r); x.quadraticCurveTo(W, H, W - r, H);
    x.lineTo(W / 2 + 14, H); x.lineTo(W / 2, H + 16); x.lineTo(W / 2 - 14, H); x.lineTo(r, H); x.quadraticCurveTo(0, H, 0, H - r); x.lineTo(0, r); x.quadraticCurveTo(0, 0, r, 0); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center';
    x.font = `700 46px ${F}`; x.fillText(text, W / 2, sub ? 54 : 56);
    if (sub) { x.font = `500 30px ${F}`; x.globalAlpha = .9; x.fillText(sub, W / 2, 98); }
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    const s = scale || 0.022; sp.scale.set(c.width * s, c.height * s, 1); sp.renderOrder = 10;
    if (fixed) { sp.material.sizeAttenuation = false; sp.scale.set(c.width * fixed, c.height * fixed, 1); sp.renderOrder = 20; }
    sp.center.set(0.5, 0);
    return sp;
  }

  function open(host, opt) {
    close();
    const THREE = window.THREE;
    const dark = !!opt.dark;
    const W = host.clientWidth, H = host.clientHeight;
    const scene = new THREE.Scene();
    const bg = new THREE.Color(dark ? '#2A2140' : '#FDEEF5');
    const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256;
    { const g = sky.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
      if (dark) { gr.addColorStop(0, '#1B1530'); gr.addColorStop(.55, '#2A2140'); gr.addColorStop(1, '#2A2140'); }
      else { gr.addColorStop(0, '#BFE3FA'); gr.addColorStop(.5, '#FDEEF5'); gr.addColorStop(1, '#FDEEF5'); }
      g.fillStyle = gr; g.fillRect(0, 0, 4, 256); }
    scene.background = new THREE.CanvasTexture(sky); scene.fog = new THREE.Fog(bg, 120, 280);
    const camera = new THREE.PerspectiveCamera(42, W / H, 0.5, 1200);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(dark ? 0x9a8fc0 : 0xffffff, dark ? 0x2a2233 : 0xf3d6e4, dark ? .7 : .62));
    const sun = new THREE.DirectionalLight(0xfff4ea, dark ? .7 : .85);
    sun.position.set(-30, 60, 25); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); const sc = sun.shadow.camera; sc.left = -130; sc.right = 130; sc.top = 100; sc.bottom = -100; sc.far = 300;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    // พื้นดิน
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ color: dark ? 0x26203A : 0xD3EEDF, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    // แนวเส้นทางตามแผนผังเส้นทาง: แนวบน PK01 ถึง PK07 ลงใต้ PK08 ถึง PK25 แล้วไปทางตะวันตก PK26 ถึง PK30
    const Y = 6, stationPos = [];
    for (let k = 0; k < 7; k++) stationPos.push(new THREE.Vector3(-56 + k * 9.5, Y, -50));          // PK01-PK07
    for (let k = 0; k < 17; k++) stationPos.push(new THREE.Vector3(12, Y, -40 + k * 5.6));          // PK08-PK24
    stationPos.push(new THREE.Vector3(9, Y, 56));                                                    // PK25
    for (let k = 0; k < 5; k++) stationPos.push(new THREE.Vector3(-1 - k * 11, Y, 60));            // PK26-PK30
    const curve = new THREE.CatmullRomCurve3(stationPos.map(v => v.clone()), false, 'centripetal');
    const stationU = stationPos.map(v => { let best = 0, bd = 1e9; for (let j = 0; j <= 3000; j++) { const d = curve.getPointAt(j / 3000).distanceToSquared(v); if (d < bd) { bd = d; best = j / 3000; } } return best; });
    const CENTER = new THREE.Vector3(-12, 4, 5);

    // ถนนใต้แนวรถไฟ
    const roadMat = new THREE.MeshStandardMaterial({ color: dark ? 0x3A3150 : 0xFFF6EC, roughness: 1 });
    const N = 420, seg = new THREE.Matrix4();
    function beamAlong(c, n, y0, color, w, h, withPillars, road) {
      const beamMat = new THREE.MeshStandardMaterial({ color, roughness: .55, metalness: .05 });
      const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), beamMat, n);
      beams.castShadow = true; beams.receiveShadow = true;
      const pil = withPillars ? new THREE.InstancedMesh(new THREE.CylinderGeometry(.42, .55, 1, 10), new THREE.MeshStandardMaterial({ color: dark ? 0x8d7d99 : 0xF7D3E1, roughness: .8 }), Math.ceil(n / 6) + 1) : null;
      const rd = road ? new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), roadMat, n) : null;
      let pc = 0; const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i < n; i++) {
        const a = c.getPointAt(i / n), b = c.getPointAt((i + 1) / n), mid = a.clone().add(b).multiplyScalar(.5);
        const len = a.distanceTo(b) + .02, ang = Math.atan2(b.x - a.x, b.z - a.z);
        q.setFromAxisAngle(up, ang);
        const dy = (b.y - a.y), pitch = Math.atan2(dy, Math.hypot(b.x - a.x, b.z - a.z));
        const q2 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -pitch);
        const qq = q.clone().multiply(q2);
        seg.compose(mid, qq, new THREE.Vector3(w, h, len)); beams.setMatrixAt(i, seg);
        if (rd) { seg.compose(new THREE.Vector3(mid.x, .02, mid.z), q, new THREE.Vector3(4.5, .04, len)); rd.setMatrixAt(i, seg); }
        if (pil && i % 6 === 0 && mid.y > 1.2) { const hh = mid.y - h / 2; seg.compose(new THREE.Vector3(mid.x, hh / 2, mid.z), new THREE.Quaternion(), new THREE.Vector3(1, hh, 1)); pil.setMatrixAt(pc++, seg); }
      }
      if (pil) { pil.count = pc; pil.castShadow = true; scene.add(pil); }
      if (rd) { rd.receiveShadow = true; scene.add(rd); }
      scene.add(beams);
      return beams;
    }
    beamAlong(curve, N, Y, dark ? 0xd8cce2 : 0xFFFFFF, .9, 1.1, true, true);

    // Spur Line แยกจาก PK10 ไปทางตะวันออก MT01 MT02
    const p10 = stationPos[9];
    const spurPos = [new THREE.Vector3(p10.x + 12, Y, p10.z), new THREE.Vector3(p10.x + 24, Y, p10.z)];
    const spur = new THREE.CatmullRomCurve3([new THREE.Vector3(p10.x + .8, Y, p10.z + .6), new THREE.Vector3(p10.x + 5, Y, p10.z + .4), spurPos[0].clone(), spurPos[1].clone()]);
    beamAlong(spur, 60, Y, dark ? 0xd8cce2 : 0xFFFFFF, .9, 1.1, true, true);
    const spurLbl = label(THREE, 'Spur Line', null, '#5E9CCB', .016); spurLbl.position.copy(spurPos[1]).add(new THREE.Vector3(5, 1.5, 0)); scene.add(spurLbl);

    // DEPOT ใกล้ PK30 พร้อมทางเชื่อมลาดลง
    const p30 = stationPos[29];
    const depotC = new THREE.Vector3(p30.x + 2, 0, p30.z + 17);
    const link = new THREE.CatmullRomCurve3([p30.clone(), new THREE.Vector3(p30.x + 4, Y - .5, p30.z + 4), new THREE.Vector3(p30.x + 5, 3, p30.z + 9), new THREE.Vector3(depotC.x, 1.2, depotC.z - 5)]);
    beamAlong(link, 50, Y, dark ? 0xd8cce2 : 0xFFFFFF, .9, 1.1, true, false);
    const depot = new THREE.Group();
    const dmat = new THREE.MeshStandardMaterial({ color: dark ? 0x6e6381 : 0xEFE8FB, roughness: .7 });
    const shed = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 10), dmat); shed.position.set(0, 1.6, 2); shed.castShadow = shed.receiveShadow = true; depot.add(shed);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(16.6, .4, 10.6), new THREE.MeshStandardMaterial({ color: dark ? 0x8b7a99 : 0xB9A7F0, roughness: .6 }));
    const band = new THREE.Mesh(new THREE.BoxGeometry(16.7, .5, 1.2), new THREE.MeshStandardMaterial({ color: 0xF06CA2 })); band.position.set(0, 3.0, -3); depot.add(band); roof.position.set(0, 3.4, 2); roof.castShadow = true; depot.add(roof);
    for (let k = -3; k <= 3; k++) { const tr = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, 12), new THREE.MeshStandardMaterial({ color: dark ? 0xbfb2c9 : 0xD8CCE8 })); tr.position.set(k * 2.1, .25, -6); tr.castShadow = true; depot.add(tr); }
    depot.position.copy(depotC); depot.userData.crew = 'DEPOT'; scene.add(depot);
    CREW.DEPOT.pos = depotC.clone().add(new THREE.Vector3(0, 3.6, 2));

    // อาคารเมืองแบบกล่อง (สุ่มแบบเดิมทุกครั้ง)
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const city = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .85 }), 260);
    let ci = 0; const tmp = new THREE.Vector3();
    const PAL = dark ? [0x433758, 0x3B3560, 0x4A3A5C, 0x34445A, 0x3D4A48] : [0xFFD1E1, 0xD9CCFA, 0xBFE0F8, 0xFFE8A8, 0xC9EFDC, 0xFFD9C7, 0xFFFFFF];
    for (let n = 0; n < 1500 && ci < 260; n++) {
      tmp.set(-110 + rnd() * 190, 0, -90 + rnd() * 190);
      let near = false; for (let j = 0; j <= 300 && !near; j++) { const c = curve.getPointAt(j / 300); if ((c.x - tmp.x) ** 2 + (c.z - tmp.z) ** 2 < 42) near = true; }
      if (near || tmp.distanceTo(depotC) < 16 || tmp.distanceTo(spur.getPointAt(.5)) < 12) continue;
      const h = 1.5 + rnd() * rnd() * 14, s1 = 2 + rnd() * 3, s2 = 2 + rnd() * 3;
      seg.compose(new THREE.Vector3(tmp.x, h / 2, tmp.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * .4), new THREE.Vector3(s1, h, s2));
      city.setMatrixAt(ci, seg); city.setColorAt(ci++, new THREE.Color(PAL[Math.floor(rnd() * PAL.length)]));
    }
    city.count = ci; city.castShadow = city.receiveShadow = true; scene.add(city);
    // ต้นไม้ทรงกลมน่ารัก
    const trees = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9 }), 180);
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.18, .24, 1, 6), new THREE.MeshStandardMaterial({ color: dark ? 0x6b5560 : 0xC9A08A }), 180);
    const TP = dark ? [0x3E6B58, 0x4C7A62, 0x5A6E8A] : [0x9FDDC2, 0x7FCFAB, 0xB7E6C9, 0xFFC9DC];
    let ti = 0;
    for (let n = 0; n < 2500 && ti < 180; n++) {
      tmp.set(-110 + rnd() * 190, 0, -90 + rnd() * 190);
      let near = false; for (let j = 0; j <= 200 && !near; j++) { const c = curve.getPointAt(j / 200); if ((c.x - tmp.x) ** 2 + (c.z - tmp.z) ** 2 < 20) near = true; }
      if (near || tmp.distanceTo(depotC) < 13) continue;
      const r = .8 + rnd() * .7, th = 1 + rnd() * .6;
      seg.compose(new THREE.Vector3(tmp.x, th + r * .8, tmp.z), new THREE.Quaternion(), new THREE.Vector3(r, r * 1.15, r)); trees.setMatrixAt(ti, seg); trees.setColorAt(ti, new THREE.Color(TP[Math.floor(rnd() * TP.length)]));
      seg.compose(new THREE.Vector3(tmp.x, th / 2, tmp.z), new THREE.Quaternion(), new THREE.Vector3(1, th, 1)); trunks.setMatrixAt(ti++, seg);
    }
    trees.count = trunks.count = ti; trees.castShadow = true; scene.add(trees); scene.add(trunks);
    // เมฆลอย
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: dark ? 0x6E6390 : 0xffffff, roughness: 1, transparent: true, opacity: dark ? .5 : .95 });
    for (let k = 0; k < 8; k++) {
      const cg = new THREE.Group(), base = 2.2 + rnd() * 1.6;
      [[0, 0, 0, 1], [1.4, -.2, .2, .75], [-1.4, -.3, -.1, .7], [.5, .5, -.4, .65]].forEach(([x, y, z, k2]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(base * k2, 14, 10), cloudMat); m.position.set(x * base, y * base, z * base); cg.add(m); });
      cg.scale.set(1.3, .8, 1); cg.position.set(-120 + rnd() * 220, 58 + rnd() * 14, -90 + rnd() * 180); scene.add(cg); clouds.push(cg);
    }

    // สถานี
    const stMat = new THREE.MeshStandardMaterial({ color: dark ? 0xc9bad6 : 0xFFFFFF, roughness: .6 });
    const stRoof = new THREE.MeshStandardMaterial({ color: 0xF48FB8, roughness: .5 });
    const spRoof = new THREE.MeshStandardMaterial({ color: 0x8CC8F2, roughness: .5 });
    const picks = [];
    function station(p, ang, code, roofMat, idx) {
      const g = new THREE.Group(); g.position.copy(p); g.rotation.y = ang;
      const plat = new THREE.Mesh(new THREE.BoxGeometry(3.4, .45, 2.6), stMat); plat.position.y = -.9; plat.castShadow = plat.receiveShadow = true; g.add(plat);
      const rf = new THREE.Mesh(new THREE.BoxGeometry(3.6, .22, 2.8), roofMat); rf.position.y = 1.8; rf.castShadow = true; g.add(rf);
      [-1.5, 1.5].forEach(x => [-1.1, 1.1].forEach(z => { const c = new THREE.Mesh(new THREE.BoxGeometry(.18, 2.6, .18), stMat); c.position.set(x, .5, z); g.add(c); }));
      if (XFER[idx]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, .22, 10, 28), new THREE.MeshStandardMaterial({ color: XFER[idx][0], roughness: .4 })); ring.rotation.x = Math.PI / 2; ring.position.y = 2.25; g.add(ring); }
      g.userData.code = code; if (CREW[code]) g.userData.crew = code;
      scene.add(g); picks.push(g);
      return g;
    }
    stationPos.forEach((p, i) => {
      const a = stationPos[Math.max(i - 1, 0)], b = stationPos[Math.min(i + 1, 29)], ang = Math.atan2(b.x - a.x, b.z - a.z);
      const code = 'PK' + String(i + 1).padStart(2, '0');
      station(p, ang, code, stRoof, i);
      if ((CREW[code] || XFER[i] || i === 6 || i === 24) && code !== opt.target) {
        const l = label(THREE, code, CREW[code] || XFER[i] ? NAMES[i] : null, CREW[code] ? '#D94C86' : (dark ? '#6A5C82' : '#A99BB3'), CREW[code] ? .019 : .014);
        l.position.copy(p).add(new THREE.Vector3(0, 2.5, 0)); scene.add(l);
      }
    });
    spurPos.forEach((p, k) => { station(p, Math.PI / 2, SPUR[k][0], spRoof, -1); const l = label(THREE, SPUR[k][0], null, dark ? '#6A5C82' : '#7DB6DE', .013); l.position.copy(p).add(new THREE.Vector3(0, 2.5, 0)); scene.add(l); });
    picks.push(depot);
    CREW.PK10.pos = stationPos[9].clone(); CREW.PK16.pos = stationPos[15].clone(); CREW.PK30.pos = stationPos[29].clone();
    if (opt.target !== 'DEPOT') { const dl = label(THREE, 'DEPOT', null, '#D94C86', .02); dl.position.copy(CREW.DEPOT.pos).add(new THREE.Vector3(0, 1.2, 0)); scene.add(dl); }

    // ขบวนรถวิ่งตลอด
    function makeTrain() {
      const tg = new THREE.Group(), cars = [];
      const body = new THREE.MeshStandardMaterial({ color: 0xF06CA2, roughness: .35, metalness: .05 });
      const stripe = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: .4 });
      const glass = new THREE.MeshStandardMaterial({ color: 0x3B2F4A, roughness: .2, metalness: .3 });
      for (let k = 0; k < 4; k++) {
        const car = new THREE.Group();
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 3.1), body); b.position.y = 1.15; b.castShadow = true; car.add(b);
        const s = new THREE.Mesh(new THREE.BoxGeometry(1.54, .22, 3.12), stripe); s.position.y = .78; car.add(s);
        const w = new THREE.Mesh(new THREE.BoxGeometry(1.56, .42, 2.7), glass); w.position.y = 1.35; car.add(w);
        const sk = new THREE.Mesh(new THREE.BoxGeometry(1.3, .6, 2.9), new THREE.MeshStandardMaterial({ color: 0xD94C86, roughness: .5 })); sk.position.y = .2; car.add(sk);
        tg.add(car); cars.push(car);
      }
      scene.add(tg); return cars;
    }
    const trainA = makeTrain(), trainB = makeTrain();
    const carGap = 3.3 / curve.getLength();

    // จุดเข้างานของฉัน: ยกสถานีให้นูนขึ้น เปลี่ยนเป็นสีทอง มีลำแสง และหรี่สีสถานีอื่นลง
    let pin = null, ring = null, hero = null, beamCol = null, lift = 2.2;
    const tgt = opt.target && CREW[opt.target] ? CREW[opt.target] : null;
    const GOLD = 0xF06CA2, MINT = 0x9FDDC2;
    if (tgt) {
      stRoof.color.set(dark ? 0x9c6d86 : 0xF7C6D9);   // สถานีอื่นจางลง
      const gold = new THREE.MeshStandardMaterial({ color: GOLD, roughness: .35, metalness: .05, emissive: 0x8a1f4f, emissiveIntensity: .25 });
      const mintM = new THREE.MeshStandardMaterial({ color: MINT, roughness: .5, emissive: 0x2a7a5a, emissiveIntensity: .15 });
      hero = opt.target === 'DEPOT' ? depot : picks.find(g => g.userData.code === opt.target);
      if (hero) {
        hero.traverse(o => { if (o.isMesh && (o.material === stRoof || o.material.color.getHex() === 0xb9a7f0 || o.material.color.getHex() === 0x8b7a99)) o.material = gold; });
        if (opt.target === 'DEPOT') { hero.scale.set(1.12, 1.35, 1.12); lift = 3.2; }
        else {
          hero.scale.set(1.6, 1.6, 1.6); hero.position.y += 1.2; lift = 5.2;
          // ฐานทองรอบสถานี
          const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, .35, 3.4), mintM); base.position.y = -1.25; hero.add(base);
        }
        hero.userData.baseScale = hero.scale.clone();
      }
      // ลำแสงสีทองจากพื้นขึ้นฟ้า มองเห็นได้จากมุมไกล
      beamCol = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.2, 80, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xF06CA2, transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false }));
      beamCol.position.set(tgt.pos.x, 40, tgt.pos.z); scene.add(beamCol);
      const glow = new THREE.PointLight(0xFFD1E1, 1.1, 26, 2); glow.position.copy(tgt.pos).add(new THREE.Vector3(0, 6, 0)); scene.add(glow);
      pin = new THREE.Group();
      if (opt.mascot) {
        // น้องชมพูยืนรอที่จุดเข้างาน หันหน้าเข้าหากล้องเสมอ
        const img = new Image(), mt = new THREE.Texture(img);
        img.onload = () => { mt.needsUpdate = true; };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(opt.mascot.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/class="[^"]*"/, ''));
        const ms = new THREE.Sprite(new THREE.SpriteMaterial({ map: mt, transparent: true, depthTest: false }));
        ms.center.set(.5, 0); ms.scale.set(5.2, 5.2, 1); ms.renderOrder = 15; pin.add(ms);
      } else {
        const head = new THREE.Mesh(new THREE.SphereGeometry(1.25, 28, 20), gold); head.position.y = 2.7; pin.add(head);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(.85, 2.2, 24), gold); tip.rotation.x = Math.PI; tip.position.y = 1.1; pin.add(tip);
      }
      pin.position.copy(tgt.pos).add(new THREE.Vector3(0, lift, 0)); scene.add(pin);
      ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.9, 48), new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: .7, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(tgt.pos.x, .08, tgt.pos.z); scene.add(ring);
      const tl = label(THREE, 'จุดเข้างานของฉัน ' + tgt.title, opt.sub || null, '#D94C86', .026, .00042); tl.position.copy(pin.position).add(new THREE.Vector3(0, opt.mascot ? 6.4 : 4.4, 0)); scene.add(tl);
    }

    // กล้องและการควบคุม
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .08; controls.maxPolarAngle = 1.38; controls.minDistance = 10; controls.maxDistance = 420;
    controls.target.copy(CENTER); camera.position.set(-60, 130, 150);
    let fly = null;
    function flyTo(target, dist, polar, azim) {
      const t = target.clone(); const d = dist || 28, a = polar == null ? .95 : polar;
      const az = azim != null ? azim : Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
      const pos = new THREE.Vector3(t.x + Math.sin(az) * Math.sin(a) * d, t.y + Math.cos(a) * d, t.z + Math.cos(az) * Math.sin(a) * d);
      fly = { t0: performance.now(), dur: 1100, fromP: camera.position.clone(), toP: pos, fromT: controls.target.clone(), toT: t };
    }
    const views = {
      me: () => tgt ? flyTo(tgt.pos.clone().add(new THREE.Vector3(0, 4, 0)), tgt === CREW.DEPOT ? 50 : 40, .95) : views.all(),
      all: () => flyTo(CENTER, 150 / Math.min(1, camera.aspect * 1.25), .62, 0),
      top: () => flyTo(CENTER, 175 / Math.min(1, camera.aspect * 1.2), .02, 0),
      go: code => CREW[code] && flyTo(CREW[code].pos, code === 'DEPOT' ? 46 : 34, .95)
    };

    // แตะเพื่อดูข้อมูล
    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(); let down = null;
    const onDown = e => { down = [e.clientX, e.clientY]; if (intro) { intro = null; views.me(); } };
    const onUp = e => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; down = null;
      const r = renderer.domElement.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(picks, true)[0]; if (!hit) return;
      let o = hit.object; while (o && !o.userData.code && !o.userData.crew) o = o.parent;
      if (!o) return;
      const key = o.userData.crew || o.userData.code;
      if (opt.onPick) opt.onPick(key, !!o.userData.crew);
      if (o.userData.crew) views.go(o.userData.crew);
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);

    const onResize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
    window.addEventListener('resize', onResize);

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let intro = null;
    if (tgt && tgt.idx >= 0 && !reduce) {
      const u1 = stationU[tgt.idx] + carGap * 1.5, u0 = Math.max(stationU[Math.max(tgt.idx - 6, 0)] - carGap, 0);
      intro = { t0: performance.now() + 500, dur: 5200, u0, u1 };
    }
    const camOff = new THREE.Vector3(-19, 24, 9);
    let raf = 0, t0 = performance.now(), ta = tgt && tgt.idx >= 0 ? (stationU[tgt.idx] + .97) % 1 : .2, tb = tgt && tgt.idx >= 0 ? (stationU[tgt.idx] + .05) % 1 : .6;
    function placeTrain(cars, t, dir) {
      cars.forEach((car, k) => {
        let u = t - dir * k * carGap; u = ((u % 1) + 1) % 1;
        const p = curve.getPointAt(u), tn = curve.getTangentAt(u);
        car.position.set(p.x, p.y + .55, p.z); car.rotation.y = Math.atan2(tn.x, tn.z) + (dir < 0 ? Math.PI : 0);
      });
    }
    function tick(now) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - t0) / 1000, .05); t0 = now;
      if (intro) {
        const f = Math.max(0, Math.min((now - intro.t0) / intro.dur, 1)), e = 1 - Math.pow(1 - f, 3);
        ta = intro.u0 + (intro.u1 - intro.u0) * e;
        const fp = curve.getPointAt(Math.min(Math.max(ta - carGap * 1.5, 0), 1));
        const kf = 1 - Math.pow(.75, dt * 60); controls.target.lerp(fp, kf); camera.position.lerp(fp.clone().add(camOff), kf * .8);
        if (f >= 1) { intro = null; views.me(); if (opt.onArrive) opt.onArrive(); }
      } else if (!reduce) { ta = (ta + dt * .012) % 1; }
      if (!reduce) tb = (tb - dt * .012 + 1) % 1;
      if (!reduce) clouds.forEach((c, k) => { c.position.x += dt * (.6 + k * .08); if (c.position.x > 110) c.position.x = -130; });
      placeTrain(trainA, ta, 1); placeTrain(trainB, tb, -1);
      if (pin && !reduce) {
        const s = Math.sin(now / 380); pin.position.y = tgt.pos.y + lift + s * .5;
        const f = (now / 1500) % 1, k = 1 + f * 2.2; ring.scale.set(k, k, k); ring.material.opacity = .75 * (1 - f);
        if (hero) { const b = hero.userData.baseScale, z = 1 + Math.sin(now / 520) * .045; hero.scale.set(b.x * z, b.y * z, b.z * z); }
        if (beamCol) beamCol.material.opacity = .16 + (Math.sin(now / 600) + 1) * .06;
      }
      if (fly) {
        const f = Math.min((now - fly.t0) / fly.dur, 1), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
        camera.position.lerpVectors(fly.fromP, fly.toP, e); controls.target.lerpVectors(fly.fromT, fly.toT, e);
        if (f >= 1) fly = null;
      }
      const cd = camera.position.distanceTo(controls.target); scene.fog.near = cd * .9; scene.fog.far = cd + 180;
      controls.update(); renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(tick);
    if (intro) { const p0 = curve.getPointAt(intro.u0); controls.target.copy(p0); camera.position.copy(p0.clone().add(camOff).multiplyScalar(1).add(new THREE.Vector3(-20, 30, 10))); }
    else setTimeout(() => views.me(), 350);

    S = { renderer, scene, controls, raf: () => raf, onResize, host, views };
    S.stop = () => cancelAnimationFrame(raf);
    return views;
  }

  function close() {
    if (!S) return;
    S.stop(); window.removeEventListener('resize', S.onResize);
    S.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
    S.controls.dispose(); S.renderer.dispose(); if (S.renderer.domElement.parentNode) S.renderer.domElement.remove();
    S = null;
  }

  window.DutyMap3D = { open, close, stationName };
})();
