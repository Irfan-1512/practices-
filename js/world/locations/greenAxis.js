
window.createGreenAxis = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CentralGreenAxis";

  // =====================================
  // MATERIALS
  // =====================================

  const grassMaterial = new THREE.MeshStandardMaterial({
    color: 0x61934a,
    roughness: 1
  });

  const darkGrassMaterial = new THREE.MeshStandardMaterial({
    color: 0x426e37,
    roughness: 1
  });

  const pathMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8d2c4,
    roughness: 0.9
  });

  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x58c6ce,
    roughness: 0.25,
    metalness: 0.12,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x805b3d,
    roughness: 0.85
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x525b5c,
    metalness: 0.55,
    roughness: 0.4
  });

  const flowerColors = [
    0xe5b6a1,
    0xf0d16e,
    0xd8a5c9,
    0xffffff
  ];

  // =====================================
  // HELPER: ADD MESH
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
  // HELPER: CREATE CURVED LANDSCAPE STRIP
  // =====================================

  function addStrip(name, points, width, material, height = 1.2) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, height, z))
    );

    const left = [];
    const right = [];
    const divisions = 100;

    for (let i = 0; i <= divisions; i++) {
      const point = curve.getPoint(i / divisions);
      const tangent = curve.getTangent(i / divisions).normalize();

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

    for (const point of left.slice(1)) {
      shape.lineTo(point[0], point[1]);
    }

    for (const point of right.reverse()) {
      shape.lineTo(point[0], point[1]);
    }

    shape.closePath();

    const mesh = addMesh(
      new THREE.ShapeGeometry(shape, 12),
      material,
      name,
      0,
      0,
      0
    );

    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = height;
    return mesh;
  }

  // =====================================
  // MAIN ORGANIC GRASS SPINE
  // =====================================

  const axisPoints = [
    [28, 105],
    [23, 88],
    [13, 72],
    [7, 55],
    [10, 38],
    [2, 22],
    [-8, 8],
    [-13, -5]
  ];

  addStrip(
    "MainOrganicGreenSpine",
    axisPoints,
    24,
    grassMaterial,
    1.15
  );

  // Secondary grass islands
  addStrip(
    "WesternGreenIsland",
    [
      [2, 78],
      [-8, 67],
      [-12, 53],
      [-7, 41]
    ],
    10,
    darkGrassMaterial,
    1.18
  );

  addStrip(
    "EasternGreenIsland",
    [
      [25, 76],
      [32, 62],
      [28, 48],
      [18, 38]
    ],
    9,
    darkGrassMaterial,
    1.18
  );

  // =====================================
  // MAIN CURVED WALKING PATH
  // =====================================

  addStrip(
    "MainAxisWalkingPath",
    axisPoints,
    4.5,
    pathMaterial,
    1.35
  );

  // Side walking paths
  addStrip(
    "WestAxisWalkingPath",
    [
      [14, 91],
      [5, 77],
      [-1, 63],
      [-2, 48],
      [-11, 34]
    ],
    2.5,
    pathMaterial,
    1.36
  );

  addStrip(
    "EastAxisWalkingPath",
    [
      [36, 87],
      [34, 72],
      [38, 59],
      [29, 43],
      [18, 31]
    ],
    2.5,
    pathMaterial,
    1.36
  );

  // =====================================
  // REFLECTING POOLS
  // =====================================

  function addPool(x, z, width, depth, rotation = 0) {
    const pool = new THREE.Group();

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(width + 1, 0.35, depth + 1),
      metalMaterial
    );

    base.position.y = 1.25;
    pool.add(base);

    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(width, depth),
      waterMaterial
    );

    water.rotation.x = -Math.PI / 2;
    water.position.y = 1.47;
    pool.add(water);

    pool.position.set(x, 0, z);
    pool.rotation.y = rotation;

    group.add(pool);
  }

  addPool(12, 72, 7, 15, 0.3);
  addPool(-4, 39, 6, 12, -0.4);
  addPool(18, 10, 6, 11, 0.2);

  // =====================================
  // TREES
  // =====================================

  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x715039,
    roughness: 1
  });

  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x397b40,
    roughness: 1
  });

  const lightLeafMaterial = new THREE.MeshStandardMaterial({
    color: 0x60994b,
    roughness: 1
  });

  function addTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.22 * scale,
        0.32 * scale,
        2.4 * scale,
        8
      ),
      trunkMaterial
    );

    trunk.position.y = 1.2 * scale;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(1.45 * scale, 10, 8),
      leafMaterial
    );

    crown.position.y = 3 * scale;
    crown.scale.set(1, 0.9, 1);
    tree.add(crown);

    const upperCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.95 * scale, 9, 7),
      lightLeafMaterial
    );

    upperCrown.position.set(0.35 * scale, 3.8 * scale, 0);
    tree.add(upperCrown);

    tree.position.set(x, 1.2, z);

    tree.traverse(object => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    group.add(tree);
  }

  const treePositions = [
    [7, 98, 1.1],
    [45, 92, 1],
    [2, 85, 0.9],
    [43, 80, 1.1],
    [-3, 72, 0.9],
    [47, 68, 1],
    [-8, 61, 1.1],
    [42, 57, 0.9],
    [-7, 49, 1],
    [37, 45, 1.1],
    [-18, 36, 0.9],
    [34, 32, 1],
    [-22, 22, 1.1],
    [29, 22, 0.9],
    [-25, 8, 1],
    [27, 5, 1.1]
  ];

  treePositions.forEach(([x, z, scale]) => {
    addTree(x, z, scale);
  });

  // =====================================
  // FLOWER BEDS
  // =====================================

  function addFlowerBed(x, z, radius, color) {
    const flowerMaterial = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.9
    });

    const bed = addMesh(
      new THREE.CylinderGeometry(radius, radius, 0.18, 20),
      darkGrassMaterial,
      "FlowerBed",
      x,
      1.3,
      z
    );

    bed.receiveShadow = true;

    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2;

      const flower = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 7, 6),
        flowerMaterial
      );

      flower.position.set(
        x + Math.cos(angle) * radius * 0.65,
        1.65,
        z + Math.sin(angle) * radius * 0.65
      );

      flower.scale.y = 0.55;
      group.add(flower);
    }
  }

  addFlowerBed(5, 90, 2.5, flowerColors[0]);
  addFlowerBed(39, 72, 2.2, flowerColors[1]);
  addFlowerBed(-8, 51, 2.5, flowerColors[2]);
  addFlowerBed(30, 35, 2.2, flowerColors[3]);
  addFlowerBed(-17, 17, 2.4, flowerColors[1]);

  // =====================================
  // SHADED SEATING PERGOLAS
  // =====================================

  function addPergola(x, z, rotation = 0) {
    const pergola = new THREE.Group();

    const postPositions = [
      [-2, -1.5],
      [2, -1.5],
      [-2, 1.5],
      [2, 1.5]
    ];

    postPositions.forEach(([px, pz]) => {
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 3, 0.18),
        woodMaterial
      );

      post.position.set(px, 1.5, pz);
      pergola.add(post);
    });

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.2, 3.5),
      woodMaterial
    );

    roof.position.y = 3;
    pergola.add(roof);

    for (let i = -2; i <= 2; i++) {
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.12, 3.5),
        woodMaterial
      );

      beam.position.set(i * 0.8, 3.15, 0);
      pergola.add(beam);
    }

    pergola.position.set(x, 1.2, z);
    pergola.rotation.y = rotation;

    group.add(pergola);
  }

  addPergola(42, 48, 0.3);
  addPergola(-27, 53, -0.3);
  addPergola(23, 17, 0.5);

  // =====================================
  // POSITION AND CLEANUP
  // =====================================

  group.position.set(
    options.x ?? 0,
    options.y ?? 0,
    options.z ?? 0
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

      const materials = [
        grassMaterial,
        darkGrassMaterial,
        pathMaterial,
        waterMaterial,
        woodMaterial,
        metalMaterial,
        trunkMaterial,
        leafMaterial,
        lightLeafMaterial
      ];

      materials.forEach(material => material.dispose());
    }
  };
};
