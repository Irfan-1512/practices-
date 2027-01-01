// Campus road network.

window.createCampusRoads = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusRoads";

  const materials = {
    asphalt: new THREE.MeshStandardMaterial({
      color: 0x454b4b,
      roughness: 1
    }),
    path: new THREE.MeshStandardMaterial({
      color: 0xbfc1b8,
      roughness: 1
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xf2f0e8
    }),
    yellow: new THREE.MeshStandardMaterial({
      color: 0xe4c45b
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    darkGreen: new THREE.MeshStandardMaterial({
      color: 0x315c32
    }),
    metal: new THREE.MeshStandardMaterial({
      color: 0x555e5b,
      metalness: 0.4,
      roughness: 0.7
    }),
    lamp: new THREE.MeshStandardMaterial({
      color: 0xffe5a8,
      emissive: 0xffd27a,
      emissiveIntensity: 0.5
    }),
    blue: new THREE.MeshStandardMaterial({
      color: 0x3989ad
    })
  };

  function addBox(name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.receiveShadow = true;
    group.add(mesh);

    return mesh;
  }

  // ---------- MAIN ROAD ----------

  // Main north-south road
  addBox(
    "MainCampusRoad",
    0, 0, 0,
    12, 0.12, 180,
    materials.asphalt
  );

  // Main east-west road
  addBox(
    "CrossCampusRoad",
    0, 0, 0,
    180, 0.12, 12,
    materials.asphalt
  );

  // ---------- ROAD MARKINGS ----------

  // Main road centre line
  for (let z = -85; z <= 85; z += 8) {
    addBox(
      "MainRoadCentreMarking",
      0, 0.07, z,
      0.15, 0.025, 4,
      materials.yellow
    );
  }

  // Cross road centre line
  for (let x = -85; x <= 85; x += 8) {
    addBox(
      "CrossRoadCentreMarking",
      x, 0.07, 0,
      4, 0.025, 0.15,
      materials.yellow
    );
  }

  // Road edge markings
  for (const side of [-1, 1]) {
    addBox(
      "MainRoadEdgeMarking",
      side * 5.5, 0.07, 0,
      0.12, 0.025, 180,
      materials.white
    );

    addBox(
      "CrossRoadEdgeMarking",
      0, 0.07, side * 5.5,
      180, 0.025, 0.12,
      materials.white
    );
  }

  // ---------- SECONDARY ROADS ----------

  function addRoad(name, x, z, width, length, rotation = 0) {
    const road = addBox(
      name,
      x, 0, z,
      width, 0.12, length,
      materials.asphalt
    );

    road.rotation.y = rotation;
    return road;
  }

  addRoad("WestCampusRoad", -55, 0, 8, 130);
  addRoad("EastCampusRoad", 55, 0, 8, 130);

  addRoad("NorthCampusRoad", 0, -55, 8, 110, Math.PI / 2);
  addRoad("SouthCampusRoad", 0, 55, 8, 110, Math.PI / 2);

  // ---------- PEDESTRIAN FOOTPATHS ----------

  function addFootpath(x, z, width, length, rotation = 0) {
    const path = addBox(
      "PedestrianFootpath",
      x, 0.14, z,
      width, 0.18, length,
      materials.path
    );

    path.rotation.y = rotation;
  }

  // Main road footpaths
  addFootpath(-8, 0, 3, 180);
  addFootpath(8, 0, 3, 180);

  // Cross road footpaths
  addFootpath(0, -8, 180, 3, Math.PI / 2);
  addFootpath(0, 8, 180, 3, Math.PI / 2);

  // Secondary road footpaths
  addFootpath(-61, 0, 2.5, 130);
  addFootpath(61, 0, 2.5, 130);

  // ---------- BICYCLE LANES ----------

  addBox(
    "MainBicycleLaneLeft",
    -10.5, 0.14, 0,
    2, 0.1, 180,
    materials.blue
  );

  addBox(
    "MainBicycleLaneRight",
    10.5, 0.14, 0,
    2, 0.1, 180,
    materials.blue
  );

  // Bicycle lane separators
  for (const x of [-9.5, 9.5]) {
    addBox(
      "BicycleLaneDivider",
      x, 0.2, 0,
      0.08, 0.04, 180,
      materials.white
    );
  }

  // ---------- ZEBRA CROSSINGS ----------

  function addZebraCrossing(x, z, horizontal = false) {
    for (let i = 0; i < 8; i++) {
      if (horizontal) {
        addBox(
          "ZebraCrossingStripe",
          x + i * 1.3 - 4.55,
          0.08,
          z,
          0.7,
          0.025,
          4,
          materials.white
        );
      } else {
        addBox(
          "ZebraCrossingStripe",
          x,
          0.08,
          z + i * 1.3 - 4.55,
          4,
          0.025,
          0.7,
          materials.white
        );
      }
    }
  }

  addZebraCrossing(0, -13);
  addZebraCrossing(0, 13);
  addZebraCrossing(-13, 0, true);
  addZebraCrossing(13, 0, true);

  // ---------- LANDSCAPED ROAD DIVIDERS ----------

  addBox(
    "MainRoadGreenDivider",
    0, 0.15, 0,
    1.2, 0.35, 180,
    materials.green
  );

  // Divider shrubs
  for (let z = -80; z <= 80; z += 15) {
    const shrub = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 10, 8),
      materials.darkGreen
    );

    shrub.position.set(0, 1, z);
    group.add(shrub);
  }

  // ---------- STREETLIGHTS ----------

  function addStreetlight(x, z) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, 7, 8),
      materials.metal
    );

    pole.position.set(x, 3.5, z);
    group.add(pole);

    const arm = addBox(
      "StreetlightArm",
      x + 0.7, 6.7, z,
      1.5, 0.12, 0.12,
      materials.metal
    );

    const light = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 10, 8),
      materials.lamp
    );

    light.position.set(x + 1.4, 6.6, z);
    group.add(light);
  }

  for (let z = -75; z <= 75; z += 25) {
    addStreetlight(-12, z);
    addStreetlight(12, z);
  }

  for (let x = -75; x <= 75; x += 25) {
    addStreetlight(x, -12);
    addStreetlight(x, 12);
  }

  // ---------- DIRECTIONAL SIGNBOARDS ----------

  function addSignboard(x, z, rotation = 0) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 3, 8),
      materials.metal
    );

    post.position.set(x, 1.5, z);
    group.add(post);

    const board = addBox(
      "CampusDirectionalSignboard",
      x, 2.4, z,
      3.5, 1, 0.15,
      materials.green
    );

    board.rotation.y = rotation;
  }

  addSignboard(-14, -20);
  addSignboard(14, 20);
  addSignboard(-65, 20);
  addSignboard(65, -20);

  // ---------- EMERGENCY ACCESS ----------

  addBox(
    "EmergencyAccessRoad",
    0, 0, 92,
    150, 0.12, 7,
    materials.asphalt
  );

  addBox(
    "EmergencyRoadEdge",
    0, 0.08, 95.5,
    150, 0.025, 0.12,
    materials.white
  );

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
