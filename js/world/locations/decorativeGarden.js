// Decorative garden.

window.createDecorativeGarden = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "DecorativeGarden";

  const materials = {
    grass: new THREE.MeshStandardMaterial({ color: 0x527f3c }),
    path: new THREE.MeshStandardMaterial({ color: 0xc3c0b2 }),
    stone: new THREE.MeshStandardMaterial({ color: 0x92958e }),
    water: new THREE.MeshStandardMaterial({
      color: 0x56a9bd,
      metalness: 0.2,
      roughness: 0.25
    }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xd5d7ce }),
    wood: new THREE.MeshStandardMaterial({ color: 0x896746 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x35413d }),
    green: new THREE.MeshStandardMaterial({ color: 0x315c32 }),
    flowerRed: new THREE.MeshStandardMaterial({ color: 0xc94e54 }),
    flowerYellow: new THREE.MeshStandardMaterial({ color: 0xe5bd48 }),
    flowerPurple: new THREE.MeshStandardMaterial({ color: 0x9871b5 })
  };

  function addBox(name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    return mesh;
  }

  function addCylinder(name, x, y, z, radius, height, material) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 32),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + height / 2, z);
    mesh.castShadow = true;
    group.add(mesh);

    return mesh;
  }

  function addTree(x, z) {
    addCylinder(
      "GardenTreeTrunk",
      x, 0, z,
      0.25, 2.5,
      materials.wood
    );

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 12, 10),
      materials.green
    );

    crown.position.set(x, 3.3, z);
    group.add(crown);
  }

  // Main garden ground
  addBox(
    "DecorativeGardenGround",
    0, -0.1, 0,
    65, 0.2, 65,
    materials.grass
  );

  // Cross-shaped stone paths
  addBox(
    "GardenMainPath",
    0, 0.02, 0,
    5, 0.12, 60,
    materials.path
  );

  addBox(
    "GardenCrossPath",
    0, 0.03, 0,
    60, 0.12, 5,
    materials.path
  );

  // ---------- CENTRAL FOUNTAIN ----------

  addCylinder(
    "FountainOuterBase",
    0, 0.1, 0,
    7, 0.6,
    materials.stone
  );

  addCylinder(
    "FountainWater",
    0, 0.72, 0,
    6.2, 0.12,
    materials.water
  );

  addCylinder(
    "FountainCentralColumn",
    0, 0.8, 0,
    0.8, 2,
    materials.concrete
  );

  addCylinder(
    "FountainTopBowl",
    0, 2.7, 0,
    2, 0.25,
    materials.stone
  );

  addCylinder(
    "FountainTopWater",
    0, 2.98, 0,
    1.6, 0.08,
    materials.water
  );

  // ---------- FLOWERBEDS ----------

  const flowerPositions = [
    [-17, -17], [17, -17],
    [-17, 17], [17, 17],
    [-26, 0], [26, 0],
    [0, -26], [0, 26]
  ];

  flowerPositions.forEach(([x, z], index) => {
    const bed = new THREE.Mesh(
      new THREE.CylinderGeometry(4, 4, 0.3, 32),
      materials.soil || materials.wood
    );

    bed.position.set(x, 0.15, z);
    group.add(bed);

    const flowerMaterial = [
      materials.flowerRed,
      materials.flowerYellow,
      materials.flowerPurple
    ][index % 3];

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;

      const flower = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 8, 8),
        flowerMaterial
      );

      flower.position.set(
        x + Math.cos(angle) * 2.5,
        0.9,
        z + Math.sin(angle) * 2.5
      );

      group.add(flower);
    }
  });

  // ---------- SCULPTURES ----------

  function addSculpture(x, z) {
    addCylinder(
      "SculpturePedestal",
      x, 0, z,
      0.9, 1.2,
      materials.stone
    );

    const sculpture = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.8, 0.22, 80, 12),
      materials.dark
    );

    sculpture.position.set(x, 2.3, z);
    sculpture.castShadow = true;
    group.add(sculpture);
  }

  addSculpture(-23, -23);
  addSculpture(23, 23);

  // ---------- PERGOLA ----------

  const pergolaX = 0;
  const pergolaZ = -36;

  for (const x of [-6, 6]) {
    for (const z of [-4, 4]) {
      addBox(
        "PergolaPost",
        pergolaX + x, 0, pergolaZ + z,
        0.35, 4, 0.35,
        materials.wood
      );
    }
  }

  addBox(
    "PergolaRoofBeam",
    pergolaX, 4, pergolaZ,
    13, 0.35, 9,
    materials.wood
  );

  for (let x = -5; x <= 5; x += 2) {
    addBox(
      "PergolaRoofSlat",
      x, 4.4, pergolaZ,
      0.2, 0.15, 9,
      materials.wood
    );
  }

  // Pergola seating
  addBox(
    "PergolaBench",
    0, 0.5, pergolaZ,
    8, 0.5, 1.2,
    materials.dark
  );

  // ---------- GARDEN BENCHES ----------

  for (const [x, z] of [
    [-25, 14], [25, -14],
    [-14, -25], [14, 25]
  ]) {
    addBox(
      "GardenBench",
      x, 0.5, z,
      4, 0.35, 1,
      materials.wood
    );
  }

  // ---------- GARDEN LIGHTS ----------

  for (const [x, z] of [
    [-12, 0], [12, 0],
    [0, -12], [0, 12],
    [-25, -25], [25, 25]
  ]) {
    addCylinder(
      "GardenLightPole",
      x, 0, z,
      0.12, 2.5,
      materials.dark
    );

    addCylinder(
      "GardenLightTop",
      x, 2.5, z,
      0.35, 0.2,
      materials.white
    );
  }

  // ---------- TREES ----------

  [
    [-29, -29], [29, -29],
    [-29, 29], [29, 29],
    [-30, 0], [30, 0]
  ].forEach(([x, z]) => addTree(x, z));

  // ---------- POSITION ----------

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
        if (object.isMesh) object.geometry.dispose();
      });

      Object.values(materials).forEach(m => m.dispose());
    }
  };
};
