(function () {
  "use strict";

  const THREE = window.THREE;

  if (!THREE) {
    console.error("Three.js failed to load.");
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bc4de);
  scene.fog = new THREE.Fog(0x9bc4de, 540, 1300);

  const camera = new THREE.PerspectiveCamera(
    48,
    window.innerWidth / window.innerHeight,
    0.1,
    2400
  );

  // Isometric-style overview framing the highway, main gate, lake, and ring building
  camera.position.set(205, 170, 235);
  camera.lookAt(0, 0, -5);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.86;

  document.body.appendChild(renderer.domElement);

  // Crisp sunlit contrast matching the reference aerial lighting
  scene.add(new THREE.HemisphereLight(0xdceeff, 0x22361b, 0.42));

  const sunlight = new THREE.DirectionalLight(0xffe6b3, 1.35);
  sunlight.position.set(-160, 185, 125);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  sunlight.shadow.camera.left = -250;
  sunlight.shadow.camera.right = 250;
  sunlight.shadow.camera.top = 250;
  sunlight.shadow.camera.bottom = -250;
  sunlight.shadow.camera.near = 20;
  sunlight.shadow.camera.far = 620;
  sunlight.shadow.bias = -0.0004;
  scene.add(sunlight);

  const loading = document.getElementById("loading");
  const loaded = [];
  const failed = [];

  function addPart(name, factory, options = {}) {
    if (typeof factory !== "function") {
      failed.push(name + ": module function missing");
      console.error("Missing module:", name);
      return null;
    }

    try {
      const result = factory(scene, options);

      if (result) {
        loaded.push(name);
        console.info("Loaded:", name);
      } else {
        failed.push(name + ": returned no object");
      }

      return result;
    } catch (error) {
      failed.push(name + ": " + error.message);
      console.error("Failed:", name, error);
      return null;
    }
  }

  function groundHeight() {
    return 0;
  }

  function addAt(name, factory, x, z, extra = {}) {
    return addPart(name, factory, {
      x,
      y: groundHeight(x, z),
      z,
      ...extra
    });
  }

  // ==========================================
  // 1. CONTINUOUS FLAT GROUND (RICHER GREEN)
  // ==========================================

  const flatGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1800, 1800),
    new THREE.MeshStandardMaterial({
      color: 0x436231,
      roughness: 0.96,
      metalness: 0.0
    })
  );
  flatGround.rotation.x = -Math.PI / 2;
  flatGround.position.y = -0.15;
  flatGround.receiveShadow = true;
  scene.add(flatGround);

  window.campusTerrain = {
    mesh: flatGround,
    getHeightAt: groundHeight
  };

  // ==========================================
  // 2. OUTER HIGHWAY, CANAL, BRIDGES & ROADS
  // ==========================================

  const roadMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.92 });
  const laneMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e0, roughness: 0.85 });
  const bridgeMat = new THREE.MeshStandardMaterial({ color: 0xb8bdb8, roughness: 0.88 });
  const canalMat = new THREE.MeshStandardMaterial({
    color: 0x5ab7d6,
    roughness: 0.22,
    metalness: 0.08
  });

  function addRoadStrip(x, z, w, d, y = 0.015) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), roadMat);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  function addWaterStrip(x, z, w, d, y = -0.02) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), canalMat);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  function addBridgeSlab(x, z, w, d) {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), bridgeMat);
    deck.position.set(x, 0.08, z);
    deck.castShadow = true;
    deck.receiveShadow = true;
    scene.add(deck);
    return deck;
  }

  // Main multi-lane highway along the front (+Z)
  addRoadStrip(0, 206, 950, 24, 0.02);
  const divider = new THREE.Mesh(new THREE.BoxGeometry(950, 0.05, 1.0), laneMat);
  divider.position.set(0, 0.04, 206);
  scene.add(divider);

  // Outer perimeter roads pushed out to clear expanded fence
  addRoadStrip(-194, 0, 14, 430, 0.015);
  addRoadStrip(194, 0, 14, 430, 0.015);
  addRoadStrip(0, -194, 402, 14, 0.015);

  // Blue canal running beside the front highway & sides
  addWaterStrip(0, 184, 368, 8, -0.02);
  addWaterStrip(-182, 0, 7, 368, -0.02);
  addWaterStrip(182, 0, 7, 368, -0.02);

  // Internal campus ring road (clear of track and blue courts)
  addRoadStrip(0, 152, 326, 8, 0.015);
  addRoadStrip(0, -156, 326, 8, 0.015);
  addRoadStrip(-156, 0, 8, 316, 0.015);
  addRoadStrip(160, 0, 8, 316, 0.015);

  // Main entrance avenue connecting highway to campus + bridge over front canal
  addRoadStrip(0, 174, 16, 62, 0.02);
  addBridgeSlab(0, 184, 20, 12);

  // ==========================================
  // 3. CAMPUS PERIMETER (EXPANDED TO 175)
  // ==========================================

  addPart(
    "Campus Boundary and Main Entrance",
    window.createCampusBoundary,
    { halfSize: 175 }
  );

  // ==========================================
// ==========================================
  // 4. CENTRAL LAKE & CONTINUOUS WINDING STREAM
  // ==========================================

  addAt("Campus Lake", window.createCampusLake, -12, -32, { y: 0.08 });
  addAt("Lake Surroundings and Bridges", window.createLakeSurroundings, -12, -32, { y: 0.1 });

  function addContinuousStream(points, width, y, mat) {
    const curve = new THREE.CatmullRomCurve3(points);
    const segments = 120;
    const sampled = curve.getPoints(segments);
    const positions = [];
    const indices = [];

    for (let i = 0; i <= segments; i++) {
      const p = sampled[i];
      const t = curve.getTangent(i / segments).normalize();
      const nx = -t.z;
      const nz = t.x;
      const half = (typeof width === "function" ? width(i / segments) : width) * 0.5;

      positions.push(p.x + nx * half, y, p.z + nz * half);
      positions.push(p.x - nx * half, y, p.z - nz * half);

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  const streamWaterMat = new THREE.MeshStandardMaterial({
    color: 0x5ab7d6,
    roughness: 0.22,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // Routed cleanly in the open channel west of Landmark/Library/Admin to the front canal
  const mainStreamPoints = [
    new THREE.Vector3(-12, 0, -32),
    new THREE.Vector3(-28, 0, -14),
    new THREE.Vector3(-38, 0, 8),
    new THREE.Vector3(-42, 0, 34),
    new THREE.Vector3(-40, 0, 62),
    new THREE.Vector3(-38, 0, 96),
    new THREE.Vector3(-34, 0, 140),
    new THREE.Vector3(-32, 0, 184)
  ];

  // Single water layer at y = 0.12 (no second bank mesh underneath to Z-fight)
  addContinuousStream(
    mainStreamPoints,
    (u) => (u < 0.2 ? 12.0 : 7.0),
    0.12,
    streamWaterMat
  );

  // Clean tributary from the west canal into the lake
  const westStreamPoints = [
    new THREE.Vector3(-182, 0, -24),
    new THREE.Vector3(-140, 0, -20),
    new THREE.Vector3(-88, 0, -18),
    new THREE.Vector3(-46, 0, -24),
    new THREE.Vector3(-16, 0, -32)
  ];

  addContinuousStream(westStreamPoints, 6.5, 0.12, streamWaterMat);

  // ==========================================
  // 5. GREEN AXIS (ISOLATED RECT POOLS HIDDEN)
  // ==========================================

  const greenAxis = addPart("Organic Green Axis", window.createGreenAxis, {
    x: 0,
    y: 0.03,
    z: 8
  });

  const greenAxisRoot =
    greenAxis && greenAxis.isObject3D
      ? greenAxis
      : greenAxis && greenAxis.group;

  if (greenAxisRoot && typeof greenAxisRoot.traverse === "function") {
    const tempBox = new THREE.Box3();
    const tempSize = new THREE.Vector3();

    greenAxisRoot.traverse((child) => {
      if (!child.isMesh || !child.material || !child.material.color) return;
      if (!child.geometry) return;

      const c = child.material.color;
      // Match soft cyan/blue water colors
      const isWaterBlue = c.b > c.r * 1.08 && c.b >= c.g * 0.88;
      if (!isWaterBlue) return;

      child.geometry.computeBoundingBox();
      tempBox.copy(child.geometry.boundingBox);
      tempBox.getSize(tempSize);

      // Hide flat rectangular pool slabs/borders (ignore circular fountain)
      const isFlat = tempSize.y < 2.0;
      const isPoolSized = Math.max(tempSize.x, tempSize.z) > 4 && Math.max(tempSize.x, tempSize.z) < 40;
      const isNotCylinder = child.geometry.type !== "CylinderGeometry" && child.geometry.type !== "CircleGeometry";

      if (isFlat && isPoolSized && isNotCylinder) {
        child.visible = false;
      }
    });
  }

  // ==========================================
  // 6. CORE LANDMARKS
  // ==========================================

  addAt("Circular Ring Building", window.createRingBuilding, -42, -92, { rotation: 0 });
  addAt("Campus Landmark", window.createLandmark, -16, 16, { rotation: 0 });
  addAt("Indoor Sports Arena", window.createIndoorSportsArena, -108, -32, { rotation: 0 });
  addAt("Western Courtyard Buildings", window.createWesternCourtyardBuildings, -112, 42, { rotation: 0 });
  addAt("Teardrop Building", window.createTeardropBuilding, -66, 48, { rotation: 0 });

  // ==========================================
  // 7. ACADEMIC & ADMIN CLUSTERS
  // ==========================================

  addAt("Academic Blocks", window.createAcademicBlocks, 6, -92);
  addAt("Administration Block", window.createAdminBlock, 46, -42);
  addAt("Library", window.createCampusLibrary, 56, 18);
  addAt("Laboratory", window.createLaboratory, -18, 102);

  // ==========================================
  // 8. EAST / RIGHT SIDE (ZERO FENCE CLIPPING)
  // ==========================================

  addAt("Cafeteria", window.createCafeteria, 98, 42);
  addAt("Student Hostels", window.createHostels, 88, 96);
  // Pulled inward so the running track and side blue courts sit cleanly inside the east fence
  addAt("Outdoor Sports Grounds", window.createOutdoorSports, 76, -98);

  // ==========================================
  // 9. GARDENS & PARKING
  // ==========================================

  addAt("Botanical Garden", window.createBotanicalGarden, 108, -12, { y: 0.04 });
  addAt("Decorative Garden", window.createDecorativeGarden, 44, 62, { y: 0.04 });
  addAt("Campus Parking", window.createCampusParking, -74, 104, { y: 0.08 });

  // ==========================================
  // 10. LUSH TREE CLUSTERS & ROAD LINING
  // ==========================================

  const treeSpots = [];
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  const exclusions = [
    { x: -12, z: -32, r: 34 },  // Lake
    { x: -42, z: -92, r: 28 },  // Ring building
    { x: -16, z: 16, r: 24 },   // Landmark
    { x: -108, z: -32, r: 30 }, // Indoor arena
    { x: -112, z: 42, r: 32 },  // Western courtyard
    { x: -66, z: 48, r: 22 },   // Teardrop
    { x: 6, z: -92, r: 28 },    // Academic blocks
    { x: 46, z: -42, r: 26 },   // Admin block
    { x: 56, z: 18, r: 24 },    // Library
    { x: -18, z: 102, r: 22 },  // Lab
    { x: 98, z: 42, r: 22 },    // Cafeteria
    { x: 88, z: 96, r: 30 },    // Hostels
    { x: 76, z: -98, r: 62 },   // Outdoor sports track + side blue courts
    { x: -74, z: 104, r: 34 }   // Parking
  ];

  function isClear(x, z) {
    if (Math.abs(z - 206) < 16) return false;
    if (Math.abs(x) < 14 && z > 130) return false;
    if (Math.abs(x) > 176 && Math.abs(x) < 200) return false;
    for (let i = 0; i < exclusions.length; i++) {
      const e = exclusions[i];
      const dx = x - e.x;
      const dz = z - e.z;
      if (dx * dx + dz * dz < e.r * e.r) return false;
    }
    return true;
  }

  // Ordered avenue trees flanking the main front highway
  for (let x = -220; x <= 220; x += 22) {
    if (Math.abs(x) > 18) {
      treeSpots.push({ x: x + (rand() - 0.5) * 3, z: 192, s: 0.9 + rand() * 0.25 });
      treeSpots.push({ x: x + (rand() - 0.5) * 3, z: 222, s: 0.95 + rand() * 0.3 });
    }
  }

  // Dense perimeter forest framing all four sides outside the roads
  for (let i = 0; i < 240; i++) {
    const side = Math.floor(rand() * 4);
    let x = 0, z = 0;
    if (side === 0) { x = -208 - rand() * 95; z = -230 + rand() * 425; }
    else if (side === 1) { x = 208 + rand() * 95; z = -230 + rand() * 425; }
    else if (side === 2) { x = -290 + rand() * 580; z = -208 - rand() * 95; }
    else { x = -290 + rand() * 580; z = 230 + rand() * 65; }
    treeSpots.push({ x, z, s: 1.0 + rand() * 0.95 });
  }

  // Internal campus trees filling open lawns
  for (let i = 0; i < 170; i++) {
    const x = -162 + rand() * 324;
    const z = -162 + rand() * 300;
    if (isClear(x, z)) {
      treeSpots.push({ x, z, s: 0.78 + rand() * 0.65 });
    }
  }

  const trunkGeo = new THREE.CylinderGeometry(0.45, 0.65, 3.2, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.95 });
  const canopyGeo = new THREE.DodecahedronGeometry(3.2, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ roughness: 0.88 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeSpots.length);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeSpots.length);
  canopies.castShadow = true;
  canopies.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const palette = [0x3d6e35, 0x4c7f3a, 0x5a8d3f, 0x355e2e, 0x6c9a45];
  const color = new THREE.Color();

  treeSpots.forEach((t, i) => {
    dummy.position.set(t.x, 1.6 * t.s, t.z);
    dummy.scale.set(t.s, t.s, t.s);
    dummy.rotation.y = rand() * Math.PI * 2;
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(t.x, 4.4 * t.s, t.z);
    dummy.scale.set(t.s * (0.9 + rand() * 0.25), t.s * (0.85 + rand() * 0.3), t.s * (0.9 + rand() * 0.25));
    dummy.updateMatrix();
    canopies.setMatrixAt(i, dummy.matrix);

    color.setHex(palette[Math.floor(rand() * palette.length)]);
    canopies.setColorAt(i, color);
  });

  scene.add(trunks);
  scene.add(canopies);

  // ==========================================
  // 11. CAMPUS OBJECTS
  // ==========================================

  addPart("Benches", window.createCampusBenches, {
    positions: [
      [-38, 28],
      [38, 28],
      [-45, -35],
      [48, -28]
    ]
  });

  addPart("Waste Bins", window.createCampusBins, {
    positions: [
      [-34, 24],
      [34, 24],
      [-48, -24],
      [48, -22]
    ]
  });

  addPart("Fountains", window.createCampusFountains, {
    positions: [
      [56, -18, 1],
      [44, 62, 0.7]
    ]
  });

  addPart("Pergolas", window.createCampusPergolas, {
    positions: [
      [-36, 42, 1],
      [58, 46, 1],
      [44, -32, 1]
    ]
  });

  addPart("Campus Sculptures", window.createCampusSculptures, {
    positions: [
      [-26, 38, 0],
      [26, 38, 1],
      [38, -42, 2]
    ]
  });

  addPart("Directional Signboards", window.createCampusSignboards, {
    positions: [
      [-14, 124],
      [14, 124],
      [-112, 10],
      [112, 10]
    ]
  });

  addPart("Drinking Water Stations", window.createCampusWaterStations, {
    positions: [
      [-40, 34],
      [56, 36],
      [40, -34]
    ]
  });

  // ==========================================
  // 12. DEVELOPMENT STATUS
  // ==========================================

  window.campusScene = scene;
  window.campusCamera = camera;
  window.campusRenderer = renderer;
  window.campusParts = loaded;
  window.campusFailedParts = failed;

  if (loading) {
    loading.style.display = "none";
  }

  console.info("--------------------------------");
  console.info("CAMPUS ASSEMBLY FINISHED");
  console.info("Loaded:", loaded.length);
  console.info("Failed:", failed.length);
  console.info("Failed modules:", failed);
  console.info("--------------------------------");

  // ==========================================
  // SPECTATOR MODE
  // ==========================================

  const spectator = {
    enabled: false,
    keys: Object.create(null),
    speed: 45,
    sensitivity: 0.002
  };

  const spectatorClock = new THREE.Clock();

  const spectatorStyle = document.createElement("style");
  spectatorStyle.textContent = `
    #spectator-hud {
      position: fixed;
      left: 18px;
      bottom: 18px;
      z-index: 9999;
      padding: 12px 16px;
      color: white;
      background: rgba(10, 18, 14, 0.82);
      border: 1px solid rgba(150, 220, 170, 0.35);
      border-radius: 8px;
      font: 13px/1.7 Arial, sans-serif;
      pointer-events: none;
      display: none;
    }
    #spectator-hud strong {
      color: #9beaaf;
      font-size: 14px;
    }
  `;
  document.head.appendChild(spectatorStyle);

  const spectatorHud = document.createElement("div");
  spectatorHud.id = "spectator-hud";
  spectatorHud.innerHTML = `
    <strong>SPECTATOR MODE</strong><br>
    WASD: Move | Mouse: Look<br>
    Q/E: Down/Up | Shift: Fast<br>
    V: Exit | Esc: Release mouse
  `;
  document.body.appendChild(spectatorHud);

  function requestSpectatorPointerLock() {
    if (
      spectator.enabled &&
      document.pointerLockElement !== renderer.domElement
    ) {
      renderer.domElement.requestPointerLock();
    }
  }

  function toggleSpectator() {
    spectator.enabled = !spectator.enabled;
    spectator.keys = Object.create(null);
    spectatorHud.style.display = spectator.enabled ? "block" : "none";

    if (spectator.enabled) {
      requestSpectatorPointerLock();
    } else if (document.pointerLockElement === renderer.domElement) {
      document.exitPointerLock();
    }
  }

  window.addEventListener("keydown", (event) => {
    if (event.code === "KeyV" && !event.repeat) {
      toggleSpectator();
      return;
    }

    if (spectator.enabled) {
      spectator.keys[event.code] = true;

      if (
        ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)
      ) {
        event.preventDefault();
      }
    }
  });

  window.addEventListener("keyup", (event) => {
    spectator.keys[event.code] = false;
  });

  window.addEventListener("blur", () => {
    spectator.keys = Object.create(null);
  });

  renderer.domElement.addEventListener("click", () => {
    requestSpectatorPointerLock();
  });

  document.addEventListener("mousemove", (event) => {
    if (
      !spectator.enabled ||
      document.pointerLockElement !== renderer.domElement
    ) {
      return;
    }

    camera.rotation.y -= event.movementX * spectator.sensitivity;
    camera.rotation.x -= event.movementY * spectator.sensitivity;

    camera.rotation.x = THREE.MathUtils.clamp(
      camera.rotation.x,
      -Math.PI / 2 + 0.01,
      Math.PI / 2 - 0.01
    );
  });

  function updateSpectator(delta) {
    if (!spectator.enabled) return;

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;

    if (forward.lengthSq() > 0) {
      forward.normalize();
    }

    const right = new THREE.Vector3()
      .crossVectors(forward, new THREE.Vector3(0, 1, 0))
      .normalize();

    const movement = new THREE.Vector3();

    if (spectator.keys.KeyW) movement.add(forward);
    if (spectator.keys.KeyS) movement.sub(forward);
    if (spectator.keys.KeyD) movement.add(right);
    if (spectator.keys.KeyA) movement.sub(right);

    if (spectator.keys.KeyE || spectator.keys.Space) {
      movement.y += 1;
    }

    if (spectator.keys.KeyQ || spectator.keys.ControlLeft) {
      movement.y -= 1;
    }

    if (movement.lengthSq() > 0) {
      movement.normalize();

      const speed =
        spectator.speed *
        (spectator.keys.ShiftLeft || spectator.keys.ShiftRight ? 3 : 1);

      camera.position.addScaledVector(movement, speed * delta);
    }
  }

  // ==========================================
  // 13. RESIZE AND RENDER
  // ==========================================

  window.addEventListener("resize", function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });

  function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(spectatorClock.getDelta(), 0.05);
    updateSpectator(delta);

    renderer.render(scene, camera);
  }

  animate();
})();