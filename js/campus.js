// Campus traced from the reference image. All [x, y] values are pixels on that 1029x628 picture.
(function () {
  "use strict";
  const label = document.getElementById("loading");
  if (!window.THREE || !THREE.OrbitControls) { label.textContent = "Could not load Three.js. Check your internet and reload."; return; }

  const css = getComputedStyle(document.documentElement);
  const C = (name) => css.getPropertyValue("--" + name).trim();
  const lin = (c) => new THREE.Color(c).convertSRGBToLinear();

  const W = 1029, H = 628, FOV = 34, DIST = 700, PITCH = 35 * Math.PI / 180;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbdd2dc);
  scene.fog = new THREE.Fog(lin("#bdd2dc"), 850, 1900);

  const camera = new THREE.PerspectiveCamera(FOV, W / H, 1, 4000);
  camera.position.set(0, Math.sin(PITCH) * DIST, Math.cos(PITCH) * DIST);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  // picture pixel -> point on the ground
  const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ref = camera.clone();
  function P([px, py]) {
    ray.setFromCamera(new THREE.Vector2(px / W * 2 - 1, 1 - py / H * 2), ref);
    return ray.ray.intersectPlane(ground, new THREE.Vector3());
  }

  const mats = {};
  const M = (c) => mats[c] || (mats[c] = new THREE.MeshStandardMaterial({ color: lin(c), roughness: 0.85, side: THREE.DoubleSide, envMapIntensity: 0.4 }));
  function add(geo, color, x, y, z, ry = 0) {
    const m = new THREE.Mesh(geo, M(color));
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    return m;
  }

  // Tree-free areas, stored in picture pixels
  const noPoly = [], noLine = [];

  function shape(points) {
    return new THREE.Shape(points.map((p) => { const v = P(p); return new THREE.Vector2(v.x, -v.z); }));
  }
  function extrude(s, h, color, y) {
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 48 });
    g.rotateX(-Math.PI / 2);
    return add(g, color, 0, y, 0);
  }
  function area(points, color, y = 0.1, h = 0.2) { noPoly.push(points); extrude(shape(points), h, color, y); }

  // flat strip (road, canal, path)
  function line(points, width, color, y) {
    for (let i = 0; i < points.length - 1; i++) {
      const a = P(points[i]), b = P(points[i + 1]), d = b.clone().sub(a);
      add(new THREE.BoxGeometry(d.length() + width * 0.6, 0.3, width), color,
        (a.x + b.x) / 2, y + i * 0.002, (a.z + b.z) / 2, -Math.atan2(d.z, d.x));
      noLine.push([points[i], points[i + 1], width * 0.75 + 3]);
    }
  }

  const GREEN = C("block-roof"), WHITE = C("hall-roof"), CREAM = C("block-wall"), TAN = C("tan"), GLASS = C("glass");

  // one building wing: start, end, depth, height, roof colour, wall colour
  function wing(x1, y1, x2, y2, depth = 16, h = 13, roof = GREEN, wall = CREAM) {
    const a = P([x1, y1]), b = P([x2, y2]), d = b.clone().sub(a);
    const len = d.length(), ry = -Math.atan2(d.z, d.x), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
    add(new THREE.BoxGeometry(len, h, depth), wall, x, h / 2, z, ry);
    for (let y = 3; y < h - 1; y += 3.5) add(new THREE.BoxGeometry(len + 0.5, 1.4, depth + 0.5), 0x4f6674, x, y, z, ry);
    add(new THREE.BoxGeometry(len + 1.5, 1, depth + 1.5), WHITE, x, h + 0.5, z, ry);
    add(new THREE.BoxGeometry(Math.max(len - 4, 2), 0.6, depth - 4), roof, x, h + 1.2, z, ry);
    noLine.push([[x1, y1], [x2, y2], depth * 0.75 + 5]);
  }

  // ---- ground, water, roads ----
  add(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), C("ground"), 0, -0.3, 0);

  const WATER = C("lake-water"), ROAD = C("road"), PATH = C("path"), LAWN = C("lawn");
  area([[258,152],[300,140],[322,175],[375,196],[420,182],[425,140],[452,138],[450,190],[478,225],[535,240],[575,252],[560,268],[505,262],[462,250],[455,268],[480,295],[440,310],[400,332],[345,335],[300,318],[262,298],[215,300],[150,312],[95,340],[85,325],[140,297],[215,282],[275,280],[320,262],[365,232],[365,212],[318,196],[285,178]], WATER, 0.1);
  area([[0,120],[60,115],[110,140],[50,165],[0,160]], WATER);

  line([[550,265],[640,238],[720,205],[800,160],[860,125]], 12, WATER, 0.3);
  line([[30,275],[100,370],[190,510],[270,628],[300,680]], 11, WATER, 0.3);
  line([[330,640],[470,560],[640,460],[800,385],[920,315]], 10, WATER, 0.3);
  line([[355,670],[560,560],[760,450],[950,350],[1080,285]], 28, ROAD, 0.5);
  line([[355,670],[560,560],[760,450],[950,350],[1080,285]], 1.2, WHITE, 0.75);
  line([[0,215],[110,190],[180,140],[195,90],[150,50],[80,55],[40,100],[0,110]], 11, C("flyover"), 1);
  line([[0,250],[130,200],[240,105],[300,50],[380,0]], 13, C("flyover"), 1.1);
  line([[540,0],[640,50],[760,130],[880,215],[1040,310]], 10, ROAD, 0.4);
  line([[10,260],[120,420],[240,600]], 8, ROAD, 0.4);
  line([[740,628],[800,540],[900,500],[1040,600]], 12, ROAD, 0.4);

  // ---- central green axis and entrance ----
  area([[418,328],[462,312],[640,470],[585,512]], PATH, 0.2);
  area([[432,338],[458,328],[522,385],[495,398]], LAWN, 0.5);
  area([[505,405],[530,392],[580,438],[555,455]], LAWN, 0.5);
  area([[572,480],[604,463],[632,490],[600,504]], LAWN, 0.5);
  area([[432,332],[445,328],[455,345],[442,350]], WATER, 0.9);
  line([[640,505],[600,470]], 14, PATH, 0.9);
  [[[300,215],[345,205],[370,228],[300,265],[255,262]], [[440,165],[470,170],[520,225],[490,230],[455,200]]]
    .forEach((p) => area(p, LAWN, 0.4));

  // ---- landmark library (white, centre) ----
  area([[305,300],[420,260],[470,295],[360,345]], LAWN, 0.5);
  [[330,262,365,305,26,30],[362,303,435,275,28,34],[432,278,402,236,24,32],[345,256,395,238,16,26]]
    .forEach((b) => wing(...b, C("library-roof"), C("library-glass")));

  // ---- ring building ----
  const c = P([363,147]);
  function ringAt(r1, r2, h, y, color) {
    const s = new THREE.Shape(); s.absarc(c.x, -c.z, r1, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); hole.absarc(c.x, -c.z, r2, 0, Math.PI * 2, true); s.holes.push(hole);
    extrude(s, h, color, y);
  }
  ringAt(38, 18, 1, 0.5, C("ring-base")); ringAt(30, 17, 18, 1, C("ring-glass"));
  for (let y = 5; y < 19; y += 4) ringAt(31, 16, 1, y, C("ring-trim"));
  ringAt(32, 16, 3, 19, C("ring-trim"));
  noLine.push([[345,150],[385,150],45]);

  // ---- sports halls ----
  area([[55,265],[100,245],[165,290],[110,310]], GREEN, 5, 5);
  area([[92,258],[140,238],[178,265],[128,284]], WHITE, 0, 18);
  area([[150,232],[205,214],[232,245],[180,268]], WHITE, 0, 24);
  area([[690,340],[800,290],[840,310],[735,368]], WHITE, 0, 15);
  area([[722,335],[755,320],[778,335],[745,352]], TAN, 15, 2);

  // ---- main courtyard blocks beside the axis: [x1,y1,x2,y2] ----
  [[482,315,540,365],[482,315,530,297],[530,297,612,345],[540,365,612,340],[555,368,590,400],[590,400,655,385],[612,345,655,385]]
    .forEach((b) => wing(...b, 18, 15));
  wing(522,320,585,355,16,22,WHITE,WHITE); wing(548,308,600,338,14,22,WHITE,WHITE);
  [[338,380,385,430],[338,380,405,350],[405,350,428,378],[385,430,455,398],[412,440,445,478],[445,478,497,440],[462,410,497,440]]
    .forEach((b) => wing(...b, 18, 15));
  wing(370,378,425,425,16,22,WHITE,WHITE); wing(370,378,405,362,14,22,WHITE,WHITE);

  // ---- left and front blocks ----
  [[135,352,195,328],[133,383,195,357],[148,410,222,380],[165,437,228,410],[205,465,265,440],[265,440,297,478],[297,478,352,452]]
    .forEach((b) => wing(...b, 15, 14));
  wing(292,535,305,550,30,62,WHITE,GLASS); wing(330,550,365,535,24,8,GREEN,TAN);

  // ---- right courtyard group and curved tan building ----
  [[640,250,682,272],[682,272,712,258],[690,240,732,222],[732,222,766,238],[684,296,738,275],[756,265,802,248],[772,240,802,255],[645,268,678,288]]
    .forEach((b) => wing(...b, 14, 14, WHITE));
  // ---- north blocks ----
  [[472,175,492,196],[492,196,560,180],[472,175,525,160],[525,160,560,180],[555,208,575,226],[575,226,612,212],[555,208,590,197],
   [633,192,655,207],[655,207,675,197],[425,97,440,112],[440,112,495,95],[462,130,485,145],[485,145,542,127],[425,60,445,75],[445,75,478,66]]
    .forEach((b) => wing(...b, 15, 12));
  [[515,70,540,82],[545,62,570,74],[575,52,600,64]].forEach((b) => wing(...b, 16, 8, WHITE, WHITE));
  wing(605,40,640,50,20,34);

  // ---- residential towers ----
  [[620,100],[650,120],[683,90],[683,140],[715,115],[715,160],[733,92],[765,110],[768,140],[800,130],[720,140],[800,200],[830,188],[865,170],[858,220],[905,195],[940,190]]
    .forEach(([x,y]) => wing(x - 9, y + 4, x + 9, y - 3, 13, 48, WHITE, C("tower-wall")));
  wing(962,218,980,222,16,58,WHITE,TAN);

  // ---- running field ----
  area([[848,258],[955,225],[1012,268],[905,310]], C("field-grass"), 0.4);
  const f = P([945,265]);
  [[1.9, C("field-track"), 0.8], [1.5, C("field-grass"), 1]].forEach(([s, col, y]) => {
    const m = add(new THREE.CylinderGeometry(20, 20, 0.4, 48), col, f.x, y, f.z, 0.45);
    m.scale.set(s, 1, s * 0.6);
  });

  // ---- outside the road ----
  [[730,540,765,565],[765,565,775,590],[762,530,820,522],[820,522,880,528],[880,528,895,575],[890,440,915,420],[935,410,965,390],[960,440,1000,415],[950,485,990,462],[985,500,1025,485],[990,385,1020,370]]
    .forEach((b) => wing(...b, 17, 14, C("outer-roof"), GLASS));

  // ---- light, renderer, controls ----
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x52603c, 0.7);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe8c0, 1.5);
  sun.position.set(-300, 400, 220);
  sun.castShadow = true;
  const size = window.innerWidth < 800 ? 2048 : 4096;
  sun.shadow.mapSize.set(size, size);
  Object.assign(sun.shadow.camera, { left: -600, right: 600, top: 600, bottom: -600, far: 1400 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  document.body.appendChild(renderer.domElement);

  // CC0 sky from Poly Haven. If it fails to load, the plain sky and lights stay.
  if (THREE.RGBELoader) {
    new THREE.RGBELoader().setDataType(THREE.UnsignedByteType).load(
      "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_48d_partly_cloudy_puresky_1k.hdr",
      (hdr) => {
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromEquirectangular(hdr).texture;
        hdr.mapping = THREE.EquirectangularReflectionMapping;
        scene.background = hdr;
        hemi.intensity = 0.25;
        pmrem.dispose();
      });
  }

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.maxPolarAngle = 1.45;
  controls.minDistance = 60;
  controls.maxDistance = 1100;
  controls.listenToKeyEvents(window); // arrow keys pan
  controls.minDistance = 30;

  if (window.addDetails) window.addDetails({ THREE, P, add, line, area, noLine, C, controls });

  // ---- trees ----
  function inPoly([x, y], p) {
    let inside = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [ax, ay] = p[i], [bx, by] = p[j];
      if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
    }
    return inside;
  }
  function near([x, y], [[ax, ay], [bx, by], r]) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(x - ax - t * dx, y - ay - t * dy) < r;
  }
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = [];
  for (let i = 0; i < 40000 && spots.length < 14000; i++) {
    const p = [-350 + rand() * 1730, -45 + rand() * 850];
    if (!noPoly.some((a) => inPoly(p, a)) && !noLine.some((l) => near(p, l))) spots.push(P(p));
  }
  const leaves = [1, 2, 3, 4, 5].map((n) => lin(C("leaf-" + n)));
  const dummy = new THREE.Object3D();
  function instanced(geo, color, list, y, colored) {
    const m = new THREE.InstancedMesh(geo, M(color), list.length);
    list.forEach(([s, k], i) => {
      dummy.position.set(s.x, y * k, s.z); dummy.scale.setScalar(k); dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      if (colored) m.setColorAt(i, leaves[i % leaves.length]);
    });
    m.castShadow = true;
    scene.add(m);
  }
  const all = spots.map((s) => [s, 0.6 + rand() * 0.45]);
  instanced(new THREE.CylinderGeometry(0.5, 0.7, 3, 5), "#6b4a32", all, 1.5);
  const tall = new THREE.IcosahedronGeometry(2.4, 0).scale(1, 1.7, 1);
  instanced(new THREE.IcosahedronGeometry(3.2, 0), "#ffffff", all.filter((_, i) => i % 3 === 0), 4.8, true);
  instanced(new THREE.ConeGeometry(2.8, 7.5, 7), "#ffffff", all.filter((_, i) => i % 3 === 1), 5.8, true);
  instanced(tall, "#ffffff", all.filter((_, i) => i % 3 === 2), 6, true);


  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    const t = Math.tan(FOV * Math.PI / 360) * Math.max(1, (W / H) / camera.aspect);
    camera.fov = 2 * Math.atan(t) * 180 / Math.PI;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", resize);
  resize();
  label.style.display = "none";
  renderer.setAnimationLoop(() => renderer.render(scene, camera));
})();
