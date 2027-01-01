// Open campus parking.

window.createCampusParking = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusParking";

  const materials = {
    asphalt: new THREE.MeshStandardMaterial({ color: 0x555b59 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xc3c4ba }),
    white: new THREE.MeshStandardMaterial({ color: 0xf4f1e8 }),
    yellow: new THREE.MeshStandardMaterial({ color: 0xe4c45b }),
    green: new THREE.MeshStandardMaterial({ color: 0x527f3c }),
    darkGreen: new THREE.MeshStandardMaterial({ color: 0x315c32 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x626c69 }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x82b9c5,
      roughness: 0.2
    }),
    roof: new THREE.MeshStandardMaterial({ color: 0x737d76 }),
    vehicle: new THREE.MeshStandardMaterial({ color: 0x8c9896 })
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

  // ---------- PARKING GROUND ----------

  addBox(
    "ParkingGround",
    0, 0, 0,
    85, 0.15, 65,
    materials.asphalt
  );

  // Main driving lane
  addBox(
    "ParkingDrivingLane",
    0, 0.09, 0,
    85, 0.04, 8,
    materials.asphalt
  );

  // ---------- CAR PARKING ----------

  function addCarBay(x, z) {
    addBox(
      "CarParkingBay",
      x, 0.1, z,
      5, 0.035, 8,
      materials.white
    );
  }

  // Two rows of car parking
  for (let i = 0; i < 10; i++) {
    const x = -34 + i * 7.5;

    addCarBay(x, -15);
    addCarBay(x, 15);
  }

  // ---------- TWO-WHEELER PARKING ----------

  addBox(
    "TwoWheelerParkingArea",
    0, 0.1, 28,
    40, 0.05, 12,
    materials.concrete
  );

  for (let i = 0; i < 15; i++) {
    const x = -18 + i * 2.5;

    addBox(
      "TwoWheelerParkingBay",
      x, 0.16, 28,
      0.08, 0.025, 4.5,
      materials.white
    );
  }

  // ---------- BICYCLE PARKING ----------

  addBox(
    "BicycleParkingFloor",
    -31, 0.1, 28,
    18, 0.08, 12,
    materials.concrete
  );

  for (let i = 0; i < 7; i++) {
    const x = -38 + i * 2.2;

    const stand = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.08, 8, 16, Math.PI),
      materials.metal
    );

    stand.position.set(x, 0.9, 28);
    stand.rotation.z = Math.PI;
    group.add(stand);
  }

  // ---------- VISITOR PARKING ----------

  addBox(
    "VisitorParkingArea",
    0, 0.1, -28,
    55, 0.05, 10,
    materials.concrete
  );

  for (let i = 0; i < 7; i++) {
    const x = -24 + i * 8;

    addBox(
      "VisitorParkingBay",
      x, 0.16, -28,
      0.08, 0.025, 8,
      materials.white
    );
  }

  // ---------- TREE SHADE ----------

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.2 * scale,
        0.3 * scale,
        2.5 * scale,
        8
      ),
      materials.metal
    );

    trunk.position.set(x, 1.25 * scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.7 * scale,
        12,
        10
      ),
      materials.darkGreen
    );

    crown.position.set(x, 3.4 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  for (const x of [-40, -20, 0, 20, 40]) {
    addTree(x, -23);
    addTree(x, 23);
  }

  // ---------- SECURITY CABIN ----------

  addBox(
    "ParkingSecurityCabin",
    43, 0, -27,
    8, 3.5, 7,
    materials.concrete
  );

  addBox(
    "SecurityCabinWindow",
    43, 1, -23.4,
    5, 1.5, 0.15,
    materials.glass
  );

  addBox(
    "SecurityCabinRoof",
    43, 3.5, -27,
    9, 0.4, 8,
    materials.roof
  );

  // ---------- ENTRY AND EXIT ----------

  addBox(
    "ParkingEntryLane",
    43, 0, 0,
    8, 0.12, 18,
    materials.asphalt
  );

  addBox(
    "ParkingExitLane",
    34, 0, 0,
    5, 0.12, 18,
    materials.asphalt
  );

  // Barrier poles
  for (const z of [-6, 6]) {
    addBox(
      "ParkingBarrierPole",
      43, 0, z,
      0.25, 2.5, 0.25,
      materials.metal
    );

    addBox(
      "ParkingBarrierArm",
      43, 2.3, z,
      6, 0.15, 0.15,
      materials.white
    );
  }

  // ---------- PEDESTRIAN WALKWAY ----------

  addBox(
    "ParkingPedestrianPath",
    0, 0.18, 38,
    75, 0.15, 3,
    materials.concrete
  );

  // ---------- PARKING LIGHTS ----------

  function addParkingLight(x, z) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, 6, 8),
      materials.metal
    );

    pole.position.set(x, 3, z);
    group.add(pole);

    addBox(
      "ParkingLightFixture",
      x, 6, z,
      1, 0.2, 0.7,
      materials.white
    );
  }

  for (const x of [-35, -10, 15, 38]) {
    addParkingLight(x, -5);
    addParkingLight(x, 20);
  }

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
