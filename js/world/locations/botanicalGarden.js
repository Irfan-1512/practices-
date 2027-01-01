// Botanical garden.

window.createBotanicalGarden = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "BotanicalGarden";

  const materials = {
    grass: new THREE.MeshStandardMaterial({ color: 0x527f3c }),
    darkGreen: new THREE.MeshStandardMaterial({ color: 0x315c32 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x67964a }),
    soil: new THREE.MeshStandardMaterial({ color: 0x79583b }),
    path: new THREE.MeshStandardMaterial({ color: 0xbab8a9 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x8fcbd2,
      transparent: true,
      opacity: 0.45,
      roughness: 0.2
    }),
    metal: new THREE.MeshStandardMaterial({ color: 0x46534d }),
    wood: new THREE.MeshStandardMaterial({ color: 0x896746 }),
    white: new THREE.MeshStandardMaterial({ color: 0xe8e8dc })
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

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.2 * scale,
        0.3 * scale,
        2.5 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.set(x, 1.25 * scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(1.5 * scale, 12, 10),
      materials.darkGreen
    );

    crown.position.set(x, 3.2 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  // Garden ground
  addBox(
    "BotanicalGardenGround",
    0, -0.1, 0,
    90, 0.2, 75,
    materials.grass
  );

  // Main walking paths
  addBox(
    "MainGardenPath",
    0, 0.02, 0,
    5, 0.12, 65,
    materials.path
  );

  addBox(
    "CrossGardenPath",
    0, 0.03, 0,
    75, 0.12, 4,
    materials.path
  );

  // Smaller garden paths
  addBox(
    "LeftGardenPath",
    -23, 0.03, 0,
    3, 0.12, 42,
    materials.path
  );

  addBox(
    "RightGardenPath",
    23, 0.03, 0,
    3, 0.12, 42,
    materials.path
  );

  // Plant collection beds
  const beds = [
    [-14, -13], [14, -13],
    [-14, 13], [14, 13],
    [-32, -13], [32, -13],
    [-32, 13], [32, 13]
  ];

  beds.forEach(([x, z], index) => {
    addBox(
      "PlantCollectionBed_" + index,
      x, 0.05, z,
      11, 0.25, 8,
      materials.soil
    );

    for (let i = 0; i < 5; i++) {
      const plant = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 8, 8),
        i % 2 === 0 ? materials.leaf : materials.darkGreen
      );

      plant.scale.y = 1.5;
      plant.position.set(
        x - 4 + i * 2,
        0.9,
        z
      );

      group.add(plant);
    }
  });

  // ---------- GREENHOUSE ----------

  const greenhouseX = 0;
  const greenhouseZ = -43;

  addBox(
    "GreenhouseFloor",
    greenhouseX, 0.05, greenhouseZ,
    25, 0.3, 13,
    materials.path
  );

  // Glass walls
  addBox(
    "GreenhouseFrontGlass",
    greenhouseX, 0.4, greenhouseZ + 6.4,
    24, 5, 0.15,
    materials.glass
  );

  addBox(
    "GreenhouseBackGlass",
    greenhouseX, 0.4, greenhouseZ - 6.4,
    24, 5, 0.15,
    materials.glass
  );

  addBox(
    "GreenhouseLeftGlass",
    greenhouseX - 12, 0.4, greenhouseZ,
    0.15, 5, 13,
    materials.glass
  );

  addBox(
    "GreenhouseRightGlass",
    greenhouseX + 12, 0.4, greenhouseZ,
    0.15, 5, 13,
    materials.glass
  );

  // Greenhouse roof
  addBox(
    "GreenhouseRoof",
    greenhouseX, 5.5, greenhouseZ,
    25, 0.3, 14,
    materials.glass
  );

  // Greenhouse supports
  for (let x = -10; x <= 10; x += 5) {
    addBox(
      "GreenhouseSupport",
      x, 0.4, greenhouseZ,
      0.15, 5, 0.15,
      materials.metal
    );
  }

  // Greenhouse planting tables
  for (const x of [-7, 0, 7]) {
    addBox(
      "GreenhousePlantTable",
      x, 1, greenhouseZ,
      3, 0.3, 5,
      materials.wood
    );
  }

  // ---------- SEATING ----------

  for (const [x, z] of [[-35, 0], [35, 0], [0, 25]]) {
    addBox(
      "BotanicalGardenBench",
      x, 0.5, z,
      4, 0.35, 1,
      materials.wood
    );

    addBox(
      "BotanicalBenchBack",
      x, 0.9, z - 0.4,
      4, 0.8, 0.2,
      materials.wood
    );
  }

  // ---------- TREES ----------

  [
    [-40, -28], [-40, 28],
    [40, -28], [40, 28],
    [-34, -43], [34, -43],
    [-34, 43], [34, 43]
  ].forEach(([x, z]) => addTree(x, z));

  // Educational signboards
  for (const x of [-18, 18]) {
    addBox(
      "GardenSignPost",
      x, 0, 30,
      0.18, 2, 0.18,
      materials.metal
    );

    addBox(
      "GardenSignboard",
      x, 1.5, 30,
      2, 1, 0.2,
      materials.wood
    );
  }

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
