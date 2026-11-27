/* รถไฟฟ้าโมโนเรลสายสีชมพู 3 มิติ (Three.js r128)
   สัดส่วนตัวรถตามคู่มือ PK-VATC Hardwares (PK RST 10000): 4 ตู้ A1-C1-D1-B1
   รูปทรงเป็นแบบจำลองอย่างง่ายเพื่อการเรียนรู้ ไม่ใช่แบบทางวิศวกรรม */
(function () {
  'use strict';
  let S = null;
  const PARTS = {
    beam:  {t:'คานทางวิ่ง (Guideway Beam)', d:'รถคร่อมคานแบบ Straddle-beam คานกว้าง 0.690 m ส่วนใหญ่เป็นคานคอนกรีต บางจุดเป็นเหล็ก', r:'คู่มือ VATC หน้า 5-15 และ 39'},
    car:   {s:'ตู้โดยสาร', t:'ตู้โดยสาร 4 ตู้ A1 C1 D1 B1', d:'ตัวถังอะลูมิเนียมรีดขึ้นรูป ตู้ A1 และ B1 ยาว 12.490 m ตู้ C1 และ D1 ยาว 10.891 m ทั้งขบวนยาว 50.474 m กว้าง 3.142 m (ปิดประตู)', r:'คู่มือ VATC หน้า 34-39'},
    door:  {t:'ประตูข้าง', d:'ตู้ละ 2 ประตูต่อข้าง ประตูกว้าง 1.600 m สูง 1.930 m พื้นธรณีสูงจากหลังคาน 0.450 m (AW0)', r:'คู่มือ VATC หน้า 34-39'},
    load:  {t:'ยางโหลด (Load Wheel)', d:'โบกี้ละ 2 เส้น Michelin 305/70 R22.5 X Metro เติมไนโตรเจน 11.5 bar มีเซนเซอร์วัดแรงดันและอุณหภูมิทุกล้อ', r:'คู่มือ VATC หน้า 56-61'},
    guide: {t:'ยางนำทาง (Guide Wheel)', d:'โบกี้ละ 6 เส้น ข้างละ 3 เส้น Michelin 6.00 R9 XPM C TL ไนโตรเจน 10 bar นำรถด้านข้างและคุมการเอียง', r:'คู่มือ VATC หน้า 56-61'},
    bogie: {t:'โบกี้ (Bogie)', d:'แบบยางคู่ เพลาเดียว คร่อมคาน มอเตอร์แม่เหล็กถาวรในดุมล้อ ต่อเกียร์แพลนเนตารี มีดิสก์เบรกแบบคาลิปเปอร์', r:'คู่มือ VATC หน้า 56-61 (PK RST 10019)'},
    shoe:  {t:'ขารับไฟ (Collector Shoe)', d:'รับไฟ 750 V DC จากรางตัวนำ 2 เส้น (Positive และ Negative) ที่ติดตามข้างคาน', r:'คู่มือ VATC หน้า 56-61'},
    los:   {t:'LOS Antenna', d:'เสาอากาศสัญญาณ 5.8 GHz บนหลังคาตู้ปลายทั้งสองด้าน รับส่งข้อมูล CBTC กับข้างทาง ต้องไม่มีสิ่งกีดขวางในแนวสายตา', r:'คู่มือ VATC หน้า 85-174'},
    hp:    {t:'Hostling Panel', d:'อยู่ในตู้ A1 และ B1 ขบวนละ 2 ชุด ล็อกด้วยกุญแจ ใช้ขับเองเมื่อมีเหตุขัดข้องหรือฉุกเฉิน การเปิดต้องได้รับอนุญาตจาก OCC', r:'คู่มือ VATC หน้า 62-82'},
    vatc:  {t:'VATC Rack', d:'ขบวนละ 2 ชุด VATC_A ที่ตู้ A1 และ VATC_B ที่ตู้ B1 ตู้ C1 และ D1 ไม่มีอุปกรณ์ VATC', r:'คู่มือ VATC หน้า 85-174'},
    npr:   {s:'NPR', t:'NPR และ Speed Sensor', d:'อยู่ใต้พื้นตู้ปลาย NPR อ่านป้าย Norming point ข้างทางเพื่อแก้ค่าตำแหน่ง Speed Sensor วัดความเร็ว ทิศทาง และระยะทาง', r:'คู่มือ VATC หน้า 85-174'},
    coup:  {s:'Coupler', t:'End Coupler และ Nose Cone', d:'มี End Coupler ที่ตู้ปลายทั้งสองด้าน ใช้พ่วงรถเมื่อต้องช่วยเหลือขบวน ความเร็วขณะช่วยเหลือ (coupling) 5 km/h', r:'คู่มือ VATC หน้า 8 และ 34-49'}
  };
  // ความยาวตัวถังตามคู่มือ (m)
  const CARS = [['A1', 12.49], ['C1', 10.891], ['D1', 10.891], ['B1', 12.49]], GAP = 0.954, W = 3.142, FLOOR = 0.45, ROOF = 3.019, BOGIE = 4.56;

  function open(host, opt) {
    close();
    const THREE = window.THREE;
    const wv = host.clientWidth || 360, hv = host.clientHeight || 420;
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(wv, hv);
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xFFEFF5, 90, 220);
    const cam = new THREE.PerspectiveCamera(42, wv / hv, .1, 400), K = wv / hv < 1 ? Math.min(2.2, 1.15 / (wv / hv)) : 1, HOME = [new THREE.Vector3(-19, 1.6, 0), new THREE.Vector3(-46, 7.5, 17)]; cam.position.copy(HOME[1]);
    const controls = new THREE.OrbitControls(cam, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .08; controls.target.copy(HOME[0]); controls.maxDistance = 140; controls.minDistance = 4; controls.maxPolarAngle = Math.PI * .62;
    scene.add(new THREE.HemisphereLight(0xFFFFFF, 0xF3D6E2, .85));
    const sun = new THREE.DirectionalLight(0xFFFFFF, .75); sun.position.set(-20, 30, 18); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {left:-40, right:40, top:20, bottom:-20}); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; scene.add(sun);
    const M = c => new THREE.MeshStandardMaterial({color:c, roughness:.55, metalness:.05});
    const mat = {body:M(0xFBF7FA), pink:M(0xE0307F), pink2:M(0xF48FB8), win:new THREE.MeshStandardMaterial({color:0x2B3550, roughness:.2, metalness:.3}), door:M(0xEDE6EC), beam:M(0xC9C3C8), pier:M(0xB8B1B7), tyre:M(0x2A2A2E), rim:M(0x9AA3B5), steel:M(0x6E7682), gold:M(0xF5C842), rail:M(0xE8B53C), ground:M(0xF6E7EE), hot:new THREE.MeshBasicMaterial({color:0xFFD23F})};
    const add = (g, m, x, y, z, par) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; (par || scene).add(o); return o; };
    // พื้นและคาน
    const gr = add(new THREE.PlaneGeometry(400, 400), mat.ground, 0, -9, 0); gr.rotation.x = -Math.PI / 2; gr.castShadow = false;
    const beamLen = 90; add(new THREE.BoxGeometry(beamLen, 1.5, .69), mat.beam, -6, -.75, 0);
    for (let x = -48; x <= 36; x += 30) { add(new THREE.CylinderGeometry(.7, .8, 7.5, 16), mat.pier, x, -5.25, 0); add(new THREE.BoxGeometry(1.6, .6, 2.4), mat.pier, x, -1.7, 0); }
    // รางตัวนำ 2 เส้นข้างคาน (Positive / Negative)
    [-.55, -.85].forEach(y => add(new THREE.BoxGeometry(beamLen, .07, .06), mat.rail, -6, y, .38));
    const total = CARS.reduce((a, c) => a + c[1], 0) + GAP * 3;
    const train = new THREE.Group(); scene.add(train);
    const cars = [], bogies = [], hots = [];
    let x0 = -total / 2;
    CARS.forEach(([nm, L], k) => {
      const cg = new THREE.Group(), end = k === 0 || k === 3, cx = x0 + L / 2; cg.position.x = cx; cg.userData.base = cx; train.add(cg);
      // ตัวถัง
      const bodyH = ROOF - FLOOR + .1;
      add(new THREE.BoxGeometry(L - (end ? 1.6 : .1), bodyH, W), mat.body, end ? (k === 0 ? .8 : -.8) : 0, FLOOR + bodyH / 2 - .1, 0, cg);
      add(new THREE.BoxGeometry(L - (end ? 1.6 : .1), .3, W + .02), mat.pink, end ? (k === 0 ? .8 : -.8) : 0, FLOOR + .35, 0, cg);
      add(new THREE.BoxGeometry(L - (end ? 1.6 : .1), .55, W + .03), mat.win, end ? (k === 0 ? .8 : -.8) : 0, FLOOR + 1.55, 0, cg);
      // กระโปรงข้างคร่อมคาน
      [-1, 1].forEach(s => add(new THREE.BoxGeometry(L - (end ? 2 : .4), 1.35, .55), mat.pink2, end ? (k === 0 ? .9 : -.9) : 0, -.2, s * (W / 2 - .3), cg));
      // ประตู 2 บานต่อข้าง
      [-L / 4, L / 4].forEach(dx => [-1, 1].forEach(s => { const d = add(new THREE.BoxGeometry(1.6, 1.93, .06), mat.door, dx + (end ? (k === 0 ? .4 : -.4) : 0), FLOOR + .965, s * (W / 2 + .02), cg); d.userData.part = 'door'; add(new THREE.BoxGeometry(.04, 1.93, .07), mat.steel, dx + (end ? (k === 0 ? .4 : -.4) : 0), FLOOR + .965, s * (W / 2 + .03), cg); }));
      // หัวรถทรงโค้ง (Nose Cone)
      if (end) {
        const s = k === 0 ? -1 : 1, nose = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat.body);
        nose.scale.set(1.9, bodyH * .95, W / 2); nose.rotation.z = -s * Math.PI / 2; nose.position.set(s * (L / 2 - 1.6), FLOOR + bodyH / 2 - .1, 0); nose.castShadow = true; cg.add(nose);
        const glass = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.6), mat.win);
        glass.scale.set(1.92, bodyH * .7, W / 2 * .86); glass.rotation.z = -s * Math.PI / 2; glass.position.set(s * (L / 2 - 1.58), FLOOR + bodyH / 2 + .35, 0); cg.add(glass);
        add(new THREE.BoxGeometry(.6, .35, .5), mat.steel, s * (L / 2 + .25), FLOOR + .2, 0, cg); // End Coupler
        const ant = add(new THREE.BoxGeometry(.5, .35, .12), mat.gold, s * (L / 2 - 2.6), ROOF + .17, 0, cg); // LOS Antenna
        hots.push({k:'los', o:ant, off:[0, .5, 0]}, {k:'coup', o:cg, off:[s * (L / 2 + .6), FLOOR + .3, 0]}, {k:'hp', o:cg, off:[s * (L / 2 - 2.2), FLOOR + 1.2, 0], only:k === 0}, {k:'vatc', o:cg, off:[s * (L / 2 - 3.4), FLOOR + 1.6, -.6], only:k === 0}, {k:'npr', o:cg, off:[s * (L / 2 - 3.6), -.9, W / 2 - .2], only:k === 0});
      }
      // โบกี้ 2 ชุดต่อตู้
      [-BOGIE, BOGIE].forEach((bx, j) => {
        const bg = new THREE.Group(); bg.position.set(bx + (end ? (k === 0 ? .4 : -.4) : 0), 0, 0); bg.userData.y0 = 0; cg.add(bg); bogies.push(bg);
        add(new THREE.BoxGeometry(1.4, .3, 2.2), mat.steel, 0, .2, 0, bg);
        [-1, 1].forEach(s => { const t = add(new THREE.CylinderGeometry(.5, .5, .32, 24), mat.tyre, 0, .55, s * .55, bg); t.rotation.x = Math.PI / 2; const r = add(new THREE.CylinderGeometry(.27, .27, .34, 16), mat.rim, 0, .55, s * .55, bg); r.rotation.x = Math.PI / 2; });
        [-1, 1].forEach(s => { [[-.5, -.35], [.5, -.35], [0, -1.15]].forEach(([gx, gy]) => { add(new THREE.CylinderGeometry(.3, .3, .2, 20), mat.tyre, gx, gy, s * .48, bg); add(new THREE.CylinderGeometry(.15, .15, .22, 12), mat.rim, gx, gy, s * .48, bg); }); add(new THREE.BoxGeometry(1.5, .12, .14), mat.steel, 0, -.75, s * .6, bg); });
        const shoe = add(new THREE.BoxGeometry(.5, .22, .14), mat.gold, .75, -.7, .48, bg);
        if (k === 0 && j === 1) hots.push({k:'load', o:bg, off:[0, .6, .9]}, {k:'guide', o:bg, off:[-.5, -1.15, .7]}, {k:'shoe', o:shoe, off:[0, 0, .2]}, {k:'bogie', o:bg, off:[0, .2, -1.3]});
      });
      if (k === 1) hots.push({k:'car', o:cg, off:[0, ROOF + .6, 0]}, {k:'door', o:cg, off:[-L / 4, FLOOR + 1.2, W / 2 + .1]});
      cars.push(cg); x0 += L + GAP;
    });
    hots.push({k:'beam', o:scene, off:[16, -.75, .5]});
    // ป้ายจุดอธิบาย
    const tags = document.createElement('div'); tags.className = 't3tags'; host.appendChild(tags);
    const H = hots.filter(h => h.only !== false).map(h => { const b = document.createElement('button'); b.type = 'button'; b.className = 't3tag'; b.textContent = PARTS[h.k].s || PARTS[h.k].t.split(' (')[0]; b.onclick = () => { if (opt && opt.onPart) opt.onPart(h.k, PARTS[h.k]); focusOn(h); tags.querySelectorAll('.t3tag').forEach(x => x.classList.toggle('on', x === b)); }; tags.appendChild(b); return Object.assign(h, {b}); });
    const v = new THREE.Vector3();
    let explode = 0, explodeTo = 0, fly = null, raf = 0, last = performance.now();
    function focusOn(h) { const p = h.o.localToWorld(new THREE.Vector3(...h.off)); fly = {t0:performance.now(), from:[controls.target.clone(), cam.position.clone()], to:[p, p.clone().add(new THREE.Vector3(5, 3, 9))]}; }
    function frame(now) {
      raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now;
      explode += (explodeTo - explode) * Math.min(1, dt * 5);
      cars.forEach((c, k) => { c.position.x = c.userData.base + (k - 1.5) * explode * 3; c.children.forEach(o => { if (o.isGroup) o.position.y = -explode * 2.4; else o.position.y = (o.userData.y0 == null ? (o.userData.y0 = o.position.y) : o.userData.y0) + explode * 2.2; }); });
      if (fly) { const f = Math.min(1, (now - fly.t0) / 900), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; controls.target.lerpVectors(fly.from[0], fly.to[0], e); cam.position.lerpVectors(fly.from[1], fly.to[1], e); if (f >= 1) fly = null; }
      controls.update(); renderer.render(scene, cam);
      const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
      H.forEach(x => { const p = x.o.localToWorld(v.set(...x.off)); p.project(cam); const dd = x.o.localToWorld(new THREE.Vector3(...x.off)).distanceTo(cam.position), vis = p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05 && dd < (['hp', 'vatc', 'npr'].includes(x.k) ? 17 : 34); x.b.style.display = vis ? '' : 'none'; if (vis) x.b.style.transform = `translate(${((p.x + 1) / 2 * w).toFixed(0)}px,${((1 - p.y) / 2 * h).toFixed(0)}px) translate(-50%,-50%)`; });
    }
    raf = requestAnimationFrame(frame);
    const onResize = () => { const a = host.clientWidth, b = host.clientHeight; if (!a || !b) return; renderer.setSize(a, b); cam.aspect = a / b; cam.updateProjectionMatrix(); };
    window.addEventListener('resize', onResize);
    S = {renderer, scene, controls, onResize, tags, stop:() => cancelAnimationFrame(raf),
      view(k) { if (k === 'explode') { explodeTo = explodeTo ? 0 : 1; return explodeTo; } if (k === 'all') fly = {t0:performance.now(), from:[controls.target.clone(), cam.position.clone()], to:[HOME[0].clone(), HOME[1].clone()]}; if (k === 'side') fly = {t0:performance.now(), from:[controls.target.clone(), cam.position.clone()], to:[new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 2, 44 * K)]}; if (k === 'bogie') focusOn(H.find(h => h.k === 'bogie')); return explodeTo; }};
    return S;
  }
  function close() {
    if (!S) return;
    S.stop(); window.removeEventListener('resize', S.onResize);
    S.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); });
    S.controls.dispose(); S.renderer.dispose(); if (S.renderer.domElement.parentNode) S.renderer.domElement.remove(); if (S.tags) S.tags.remove();
    S = null;
  }
  window.DutyTrain3D = {open, close, view:k => S ? S.view(k) : 0, PARTS};
})();
