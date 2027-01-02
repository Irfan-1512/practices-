// Props and landmarks from the reference sheets. Positions are pixels on the campus picture.
window.addDetails = function ({ THREE, P, add, line, area, noLine, C, controls }) {
  const WOOD = "#9a6a40", DARK = "#454b50", STONE = "#cfcac0", WHITE = "#f1f1ed", ROOF = "#858b91",
        GLASS = "#7fa6bd", HEDGE = "#4f7d36", WATER = C("lake-water"), ROAD = C("road");
  const box = (w, h, d, c, x, y, z, ry) => add(new THREE.BoxGeometry(w, h, d), c, x, y, z, ry);
  const cyl = (r1, r2, h, c, x, y, z, n = 12) => add(new THREE.CylinderGeometry(r1, r2, h, n), c, x, y, z);

  // group-local placement: at([px,py], angle) returns a builder in local units
  function at(px, ry = 0, s = 1.6) {
    const o = P(px), cos = Math.cos(ry), sin = Math.sin(ry);
    const pos = (x, z) => [o.x + (x * cos + z * sin) * s, o.z + (z * cos - x * sin) * s];
    return {
      b(w, h, d, c, x, y, z) { const [a, b] = pos(x, z); return box(w * s, h * s, d * s, c, a, y * s, b, ry); },
      c(r1, r2, h, c, x, y, z, n) { const [a, b] = pos(x, z); return cyl(r1 * s, r2 * s, h * s, c, a, y * s, b, n); }
    };
  }
  const along = (a, b, n, fn) => { for (let i = 0; i <= n; i++) fn([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], i); };
  const angle = (a, b) => { const d = P(b).sub(P(a)); return -Math.atan2(d.z, d.x); };

  // ---- street objects ----
  const lamp = (p) => { const g = at(p); g.c(0.15, 0.25, 6, DARK, 0, 3, 0, 6); g.b(1, 0.7, 1, "#ffe9a8", 0, 6.3, 0); g.b(1.3, 0.2, 1.3, DARK, 0, 6.8, 0); };
  const bench = (p, r) => { const g = at(p, r); g.b(3, 0.2, 1, WOOD, 0, 0.9, 0); g.b(3, 0.9, 0.2, WOOD, 0, 1.6, -0.5); g.b(0.2, 0.9, 1, DARK, -1.3, 0.45, 0); g.b(0.2, 0.9, 1, DARK, 1.3, 0.45, 0); };
  const bin = (p) => { const g = at(p); g.b(0.9, 1.4, 0.9, "#3f6a4a", 0, 0.7, 0); g.b(1.1, 0.3, 1.1, DARK, 0, 1.55, 0); };
  const pergola = (p, r) => { const g = at(p, r); [-2.5, 2.5].forEach((x) => [-1.8, 1.8].forEach((z) => g.b(0.3, 3.5, 0.3, WOOD, x, 1.75, z))); for (let x = -3; x <= 3; x += 1) g.b(0.25, 0.25, 4.8, WOOD, x, 3.7, 0); };
  const axis = angle([440, 330], [620, 495]);
  [[[450, 322], [628, 478]], [[424, 345], [590, 506]]].forEach(([a, b], side) => {
    along(a, b, 8, lamp);
    along([a[0] + 12, a[1] + 11], [b[0] - 12, b[1] - 11], 5, (p, i) => (i % 3 === 2 ? pergola : bench)(p, axis + side * Math.PI));
    along([a[0] + 24, a[1] + 22], [b[0] - 24, b[1] - 22], 3, bin);
  });

  // ---- entrance plaza: fountain, flags, signboard, water station, sculpture ----
  const f = at([590, 482], 0, 2.2);
  f.c(3.6, 3.8, 1, STONE, 0, 0.5, 0, 24); f.c(3.1, 3.1, 0.2, WATER, 0, 1.05, 0, 24); f.c(0.4, 0.6, 2.4, STONE, 0, 2, 0); f.c(1.4, 0.5, 0.5, STONE, 0, 3.3, 0); f.c(0.05, 0.35, 1.8, "#d6f2ff", 0, 4.4, 0);
  ["#3563b0", "#c9463d", "#3563b0"].forEach((col, i) => { const g = at([606 + i * 7, 476 + i * 5]); g.c(0.12, 0.12, 8, STONE, 0, 4, 0, 6); g.b(2, 1.2, 0.1, col, 1.1, 7.2, 0); });
  const sg = at([578, 500], axis); sg.c(0.2, 0.2, 5, DARK, 0, 2.5, 0); [3.2, 4, 4.8].forEach((y, i) => sg.b(2.2, 0.6, 0.15, DARK, i % 2 ? -1 : 1, y, 0));
  const ws = at([610, 494], axis); ws.b(1.2, 3, 1, STONE, 0, 1.5, 0); ws.b(3, 0.4, 1, ROOF, 0, 1.6, 0);
  const sc = at([450, 338], 0, 2.4); sc.b(2.4, 1.6, 2.4, STONE, 0, 0.8, 0);
  const knot = add(new THREE.TorusKnotGeometry(2.6, 0.5, 48, 6), "#aeb6bd", P([450, 338]).x, 9, P([450, 338]).z); knot.scale.y = 1.4;

  // ---- main gate, boundary, road details ----
  const gr = angle([600, 478], [650, 520]);
  const gate = at([622, 494], gr + Math.PI / 2, 2);
  [-6, 6].forEach((x) => { gate.b(3.5, 3.5, 3.5, "#b7684a", x, 1.75, 0); gate.b(4.2, 0.5, 4.2, STONE, x, 3.75, 0); });
  gate.b(7, 0.25, 0.25, "#d9483b", 0, 1.8, 1);
  [[[365, 643], [600, 516]], [[662, 482], [945, 330]]].forEach(([a, b]) => {
    line([a, b], 0.6, DARK, 3);
    noLine.push([a, b, 8]);
    along(a, b, 30, (p) => at(p).b(0.6, 2.6, 0.6, "#7a655c", 0, 1.3, 0));
  });
  const main = [[355, 670], [560, 560], [760, 450], [950, 350], [1080, 285]];
  for (let i = 0; i < main.length - 1; i++) {
    const a = main[i], b = main[i + 1], r = angle(a, b);
    along(a, b, 16, (p) => [-7, 7].forEach((z) => at(p, r, 1).b(4, 0.1, 0.5, WHITE, 0, 0.9, z)));
    along(a, b, 5, (p) => { lamp([p[0] - 11, p[1] - 19]); lamp([p[0] + 11, p[1] + 19]); });
    [-14.5, 14.5].forEach((z) => { const len = P(a).distanceTo(P(b)), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; at(m, r, 1).b(len, 1, 1, STONE, 0, 0.5, z); });
  }
  for (let z = -12; z <= 12; z += 4) at([650, 510], angle([560, 560], [760, 450]), 1).b(8, 0.1, 2, WHITE, 0, 0.95, z);

  // ---- lake bridges and deck ----
  [[[285, 274], [293, 325]], [[414, 180], [462, 184]]].forEach(([a, b]) => {
    line([a, b], 7, WOOD, 2);
    const r = angle(a, b);
    along(a, b, 8, (p) => [-3.3, 3.3].forEach((z) => at(p, r, 1).b(0.5, 2.5, 0.5, DARK, 0, 3.2, z)));
  });
  line([[340, 352], [345, 322]], 5, WOOD, 1.2);

  // ---- gardens and greenhouse ----
  [[300, 240], [236, 252]].forEach((p, n) => {
    noLine.push([p, [p[0] + 1, p[1]], 30]);
    const g = at(p);
    g.c(11, 11, 0.3, C("path"), 0, 0.3, 0, 32);
    ["#d96a7e", "#e7b53e", "#8d6bc0", "#f1f1ed"].forEach((col, i) => { const x = i < 2 ? -4.5 : 4.5, z = i % 2 ? 4.5 : -4.5; g.b(5, 0.8, 5, HEDGE, x, 0.7, z); g.b(3.8, 0.5, 3.8, col, x, 1.3, z); });
    if (n === 0) { g.b(5, 3, 4, GLASS, 0, 1.9, -10); g.b(5.4, 0.4, 4.4, WHITE, 0, 3.6, -10); }
    else { g.c(2.2, 2.4, 0.8, STONE, 0, 0.8, 0); g.c(1.8, 1.8, 0.2, WATER, 0, 1.3, 0); }
  });

  // ---- courts and parking ----
  area([[808, 278], [838, 265], [866, 287], [836, 301]], "#3f79b5", 0.8);
  line([[823, 271], [851, 294]], 0.6, WHITE, 1.2);
  area([[612, 578], [690, 536], [730, 572], [652, 618]], ROAD, 0.8);
  const pr = angle([612, 578], [690, 536]);
  [[[630, 580], [694, 546]], [[652, 603], [716, 569]]].forEach(([a, b]) => along(a, b, 6, (p, i) => {
    const g = at(p, pr, 1.4);
    g.b(2.2, 1, 4.2, [WHITE, "#3d6fb3", DARK, "#b8463d"][i % 4], 0, 1.4, 0); g.b(2, 0.8, 2.2, GLASS, 0, 2.3, 0);
  }));

  // ---- building details ----
  // barrel roofs on the sports arena
  [[[108, 255], [150, 274], 20, 18], [[168, 225], [212, 243], 26, 24]].forEach(([a, b, r, y]) => {
    const u = P(a), v = P(b), d = v.clone().sub(u);
    const g = new THREE.CylinderGeometry(r / 2, r / 2, d.length(), 20, 1, false, 0, Math.PI);
    g.rotateZ(Math.PI / 2);
    add(g, ROOF, (u.x + v.x) / 2, y, (u.z + v.z) / 2, -Math.atan2(d.z, d.x)).scale.y = 0.6;
  });
  // teardrop buildings: curved ring with glass floors
  [[[265, 378], [238, 358]], [[632, 296], [600, 272]]].forEach(([p, q]) => {
    noLine.push([q, [2 * p[0] - q[0], 2 * p[1] - q[1]], 24]);
    const o = P(p), r = angle(q, p);
    const layer = (h, y, col, g = 0) => {
      const s = new THREE.Shape(); s.absellipse(0, 0, 26 + g, 16 + g, 0, Math.PI * 2, false, 0);
      const hole = new THREE.Path(); hole.absellipse(4, 0, 13 - g, 6 - g, 0, Math.PI * 2, true, 0); s.holes.push(hole);
      const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 32 });
      geo.rotateX(-Math.PI / 2);
      add(geo, col, o.x, y, o.z, r);
    };
    layer(13, 0, C("tan")); [3, 7].forEach((y) => layer(2, y, GLASS, 0.4)); layer(1, 13, "#e3c99c", 0.8);
  });
  // ring building columns
  const c = P([363, 147]);
  for (let i = 0; i < 28; i++) { const t = i / 28 * Math.PI * 2; cyl(0.9, 0.9, 20, WHITE, c.x + Math.cos(t) * 32, 10, c.z + Math.sin(t) * 32, 6); }
  // library and landmark entrance columns
  [[[345, 292], [372, 312]], [[604, 52], [636, 64]]].forEach(([a, b]) => {
    along(a, b, 7, (p) => at(p, 0, 1).c(1.2, 1.2, 20, WHITE, 0, 10, 0, 8));
    line([a, b], 5, WHITE, 20.5);
  });
  // laboratory chimneys
  [[580, 55], [588, 59], [596, 63]].forEach((p) => { const g = at(p, 0, 1); g.c(1.6, 1.6, 14, STONE, 0, 15, 0); g.c(2, 2, 1, DARK, 0, 22, 0); });
  // hostel / western courtyard pitched roofs
  [[[135, 352], [195, 328]], [[133, 383], [195, 357]], [[148, 410], [222, 380]], [[165, 437], [228, 410]]].forEach(([a, b]) => {
    const u = P(a), v = P(b), d = v.clone().sub(u);
    const g = new THREE.CylinderGeometry(9, 9, d.length() + 2, 3);
    g.rotateZ(Math.PI / 2); g.rotateX(-Math.PI / 2);
    add(g, ROOF, (u.x + v.x) / 2, 17.5, (u.z + v.z) / 2, -Math.atan2(d.z, d.x)).scale.y = 0.6;
  });
  // cafeteria terrace tables
  [[355, 560], [368, 553], [381, 546]].forEach((p) => { const g = at(p); g.b(2.5, 0.3, 1.5, WOOD, 0, 1.2, 0); g.b(2.5, 0.2, 0.5, WOOD, 0, 0.7, 1.3); g.b(2.5, 0.2, 0.5, WOOD, 0, 0.7, -1.3); });

  // double-click any spot to fly closer
  controls.domElement.addEventListener("dblclick", (e) => {
    const camera = controls.object, ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(e.clientX / window.innerWidth * 2 - 1, 1 - e.clientY / window.innerHeight * 2), camera);
    const hit = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
    if (!hit) return;
    const offset = camera.position.clone().sub(controls.target).setLength(110);
    controls.target.copy(hit);
    camera.position.copy(hit).add(offset);
    controls.update();
  });
};
