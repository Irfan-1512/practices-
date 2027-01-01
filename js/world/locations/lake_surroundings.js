
window.createLakeSurroundings = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "LakeSurroundings";

  // =====================================
  // MATERIALS
  // =====================================

  const pathMaterial = new THREE.MeshStandardMaterial({
    color: 0xd5d1c4,
    roughness: 0.9
  });

  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0xb9b8ad,
    roughness: 0.9
  });

  const whiteMaterial = new THREE.MeshStandardMaterial({
    color: 0xf0f1ed,
    roughness: 0.55
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x806047,
    roughness: 0.85
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x555e62,
    metalness: 0.65,
    roughness: 0.35
  });

  const grassMaterial = new THREE.MeshStandardMaterial({
    color: 0x628d49,
    roughness: 1
  });

  // =====================================
  // HELPER: ADD OBJECT
  // =====================================

  function addMesh(geometry, material, name, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);

    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    group.add(mesh);
    return mesh;
  }

  // =====================================
  // HELPER: FLAT CURVED WALKING PATH
  // =====================================

  function addPath(name, points, width = 3) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, 1.28, z))
    );

    const divisions = 80;
    const left = [];
    const right = [];

    for (let i = 0; i <= divisions; i++) {
      const t = i / divisions;
      const point = curve.getPoint(t);
      const tangent = curve.getTangent(t).normalize();

      const nx = -tangent.z;
      const nz = tangent.x;

      left.push([
        point.x + nx * width / 2,
        point.z + nz * width / 2
      ]);

      right.push([
        point.x - nx * width / 2,
        point.z - nz * width / 2
      ]);
    }

    const shape = new THREE.Shape();

    shape.moveTo(left[0][0], left[0][1]);

    for (const p of left.slice(1)) {
      shape.lineTo(p[0], p[1]);
    }

    for (const p of right.reverse()) {
      shape.lineTo(p[0], p[1]);
    }

    shape.closePath();

    const geometry = new THREE.ShapeGeometry(shape, 12);

    const path = addMesh(
      geometry,
      pathMaterial,
      name,
      0,
      0,
      0
    );

    path.rotation.x = -Math.PI / 2;
    path.position.y = 1.28;
  }

  // =====================================
  // HELPER: BRIDGE RAILINGS
  // =====================================

  function addRail(length, side, material, height = 1.2) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.14, 0.14),
      material
    );

    rail.position.set(0, height, side);
    group.add(rail);

    // Supporting posts
    const count = Math.max(3, Math.floor(length / 2));

    for (let i = 0; i <= count; i++) {
      const x = -length / 2 + (length * i) / count;

      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, height, 0.14),
        material
      );

      post.position.set(x, height / 2, side);
      group.add(post);
    }
  }

  // =====================================
  // HELPER: PEDESTRIAN BRIDGE
  // =====================================

  function addBridge(config) {
    const {
      name,
      x,
      z,
      length,
      width,
      angle,
      material,
      railMaterial = metalMaterial,
      deckHeight = 2.0,
      curved = false
    } = config;

    const bridge = new THREE.Group();
    bridge.name = name;

    // Main bridge deck
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.55, width),
      material
    );

    deck.position.y = deckHeight;
    deck.castShadow = true;
    deck.receiveShadow = true;

    bridge.add(deck);

    // Optional raised central section
    if (curved) {
      const arch = new THREE.Mesh(
        new THREE.BoxGeometry(length * 0.55, 0.35, width),
        material
      );

      arch.position.y = deckHeight + 0.32;
      bridge.add(arch);
    }

    // Railings
    for (const side of [-width / 2, width / 2]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(length, 0.14, 0.14),
        railMaterial
      );

      rail.position.set(0, deckHeight + 1.05, side);
      bridge.add(rail);

      const postCount = Math.max(4, Math.floor(length / 3));

      for (let i = 0; i <= postCount; i++) {
        const px = -length / 2 + (length * i) / postCount;

        const post = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 1.05, 0.14),
          railMaterial
        );

        post.position.set(px, deckHeight + 0.525, side);
        bridge.add(post);
      }
    }

    bridge.position.set(x, 0, z);
    bridge.rotation.y = angle;

    bridge.traverse(object => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    group.add(bridge);
  }

  // =====================================
  // FIVE PEDESTRIAN BRIDGES
  // =====================================

  // 1. North channel - minimal white bridge
  addBridge({
    name: "NorthWhiteBridge",
    x: -23,
    z: 43,
    length: 19,
    width: 3.5,
    angle: 0.46,
    material: whiteMaterial,
    railMaterial: whiteMaterial
  });

  // 2. West channel - natural stone bridge
  addBridge({
    name: "WestStoneBridge",
    x: -54,
    z: 11,
    length: 18,
    width: 4,
    angle: Math.PI / 2,
    material: stoneMaterial,
    railMaterial: stoneMaterial
  });

  // 3. East channel - modern concrete bridge
  addBridge({
    name: "EastConcreteBridge",
    x: 55,
    z: -2,
    length: 18,
    width: 4,
    angle: Math.PI / 2,
    material: pathMaterial
  });

  // 4. South channel - curved pedestrian bridge
  addBridge({
    name: "SouthCurvedBridge",
    x: 0,
    z: -43,
    length: 18,
    width: 4,
    angle: 0,
    material: whiteMaterial,
    curved: true
  });

  // 5. Main lake - wider architectural bridge
  addBridge({
    name: "MainLakeBridge",
    x: 0,
    z: 0,
    length: 49,
    width: 5,
    angle: 0,
    material: whiteMaterial,
    railMaterial: metalMaterial,
    deckHeight: 2.3
  });

  // =====================================
  // CURVED WALKING PATHS
  // =====================================

  addPath("NorthLakeWalk", [
    [-47, 5],
    [-39, 25],
    [-25, 35],
    [-8, 39],
    [12, 36],
    [30, 24],
    [42, 9]
  ], 3.5);

  addPath("SouthLakeWalk", [
    [-38, -10],
    [-29, -29],
    [-12, -36],
    [8, -35],
    [28, -24],
    [40, -8]
  ], 3.5);

  addPath("WestLakeWalk", [
    [-36, 18],
    [-49, 24],
    [-63, 22],
    [-76, 14]
  ], 3);

  addPath("EastLakeWalk", [
    [35, 14],
    [48, 19],
    [62, 16],
    [76, 8]
  ], 3);

  // =====================================
  // GRASS BANK ACCENTS
  // =====================================

  function addGrassPatch(x, z, sx, sz) {
    const patch = addMesh(
      new THREE.BoxGeometry(sx, 0.18, sz),
      grassMaterial,
      "LakeGrassBank",
      x,
      1.05,
      z
    );

    patch.receiveShadow = true;
  }

  addGrassPatch(-43, 29, 13, 7);
  addGrassPatch(36, 28, 13, 7);
  addGrassPatch(-49, -28, 12, 7);
  addGrassPatch(48, -25, 12, 7);

  // =====================================
  // BENCHES
  // =====================================

  function addBench(x, z, rotation = 0) {
    const bench = new THREE.Group();

    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.18, 0.8),
      woodMaterial
    );

    seat.position.y = 0.8;
    bench.add(seat);

    const back = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 1, 0.15),
      woodMaterial
    );

    back.position.set(0, 1.3, -0.32);
    bench.add(back);

    for (const px of [-1, 1]) {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.8, 0.14),
        metalMaterial
      );

      leg.position.set(px, 0.4, 0);
      bench.add(leg);
    }

    bench.position.set(x, 1.3, z);
    bench.rotation.y = rotation;

    group.add(bench);
  }

  addBench(-39, 29, 0.3);
  addBench(39, 29, -0.3);
  addBench(-48, -29, 0.5);
  addBench(49, -25, -0.5);
  addBench(65, 12, Math.PI / 2);
  addBench(-68, 15, -Math.PI / 2);

  // =====================================
  // LOW LANDSCAPE STONE EDGES
  // =====================================

  function addStoneEdge(x, z, sx, sz) {
    addMesh(
      new THREE.BoxGeometry(sx, 0.35, sz),
      stoneMaterial,
      "LakeLandscapeStone",
      x,
      1.12,
      z
    );
  }

  addStoneEdge(-43, 35, 8, 0.5);
  addStoneEdge(43, 34, 8, 0.5);
  addStoneEdge(-52, -34, 8, 0.5);
  addStoneEdge(53, -29, 8, 0.5);

  // =====================================
  // POSITION AND RETURN
  // =====================================

  group.position.set(
    options.x ?? -15,
    options.y ?? 0,
    options.z ?? -15
  );

  scene.add(group);

  return {
    group,

    setPosition(x, y, z) {
      group.position.set(x, y, z);
    },

    dispose() {
      scene.remove(group);

      group.traverse(object => {
        if (object.isMesh) {
          object.geometry.dispose();
        }
      });

      pathMaterial.dispose();
      stoneMaterial.dispose();
      whiteMaterial.dispose();
      woodMaterial.dispose();
      metalMaterial.dispose();
      grassMaterial.dispose();
    }
  };
};
