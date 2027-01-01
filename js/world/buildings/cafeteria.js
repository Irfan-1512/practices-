// Two-floor green pavilion cafeteria.

window.createCafeteria = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusCafeteria";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd8d9d1,
      roughness: 0.85
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xf0eee5,
      roughness: 0.8
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x79b5c0,
      roughness: 0.2,
      metalness: 0.2
    }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x354e53,
      roughness: 0.25,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x35413c,
      roughness: 0.8
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x98714b,
      roughness: 0.85
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x747c70,
      roughness: 0.9
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    path: new THREE.MeshStandardMaterial({
      color: 0xbab6a6,
      roughness: 1
    })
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

  // ---------- BUILDING DIMENSIONS ----------

  const floorHeight = 4.5;
  const width = 30;
  const depth = 22;

  // ---------- GROUND FLOOR ----------

  addBox(
    "CafeteriaGroundStructure",
    0, 0, 0,
    width, floorHeight, depth,
    materials.concrete
  );

  // Front glass facade
  addBox(
    "GroundFloorGlassFacade",
    0, 0.5, 11.08,
    25, 3.5, 0.16,
    materials.glass
  );

  // Front window frames
  for (let x = -12; x <= 12; x += 4) {
    addBox(
      "GroundFloorWindowFrame",
      x, 0.5, 11.22,
      0.15, 3.5, 0.15,
      materials.dark
    );
  }

  // Side windows
  for (const side of [-1, 1]) {
    addBox(
      "CafeteriaSideGlass",
      side * 15.08, 0.5, 0,
      0.16, 3.5, 16,
      materials.glass
    );
  }

  // ---------- UPPER FLOOR ----------

  addBox(
    "CafeteriaUpperStructure",
    0, floorHeight, 0,
    width, floorHeight, depth,
    materials.white
  );

  // Upper floor glass facade
  addBox(
    "UpperFloorGlassFacade",
    0, floorHeight + 0.5, 11.08,
    25, 3.5, 0.16,
    materials.glass
  );

  for (let x = -12; x <= 12; x += 4) {
    addBox(
      "UpperWindowFrame",
      x, floorHeight + 0.5, 11.22,
      0.15, 3.5, 0.15,
      materials.dark
    );
  }

  // ---------- FLOOR SEPARATION ----------

  addBox(
    "CafeteriaFloorBand",
    0, floorHeight - 0.15, 0,
    30.5, 0.3, 22.5,
    materials.dark
  );

  // ---------- ROOF ----------

  addBox(
    "CafeteriaRoof",
    0, floorHeight * 2, 0,
    31, 0.6, 23,
    materials.roof
  );

  // ---------- GREEN ROOF ----------

  addBox(
    "GreenRoofGardenBase",
    0, floorHeight * 2 + 0.6, -3,
    24, 0.25, 10,
    materials.green
  );

  // Roof garden planters
  for (const x of [-9, -3, 3, 9]) {
    const planter = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.6, 2),
      materials.concrete
    );

    planter.position.set(
      x,
      floorHeight * 2 + 1,
      -3
    );

    group.add(planter);

    const plant = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 10, 8),
      materials.green
    );

    plant.position.set(
      x,
      floorHeight * 2 + 1.8,
      -3
    );

    group.add(plant);
  }

  // ---------- MAIN ENTRANCE ----------

  addBox(
    "CafeteriaEntranceFrame",
    0, 0, 11.25,
    8, 4.2, 0.35,
    materials.dark
  );

  addBox(
    "CafeteriaEntranceGlass",
    0, 0.3, 11.5,
    6.5, 3.5, 0.12,
    materials.darkGlass
  );

  addBox(
    "CafeteriaEntranceCanopy",
    0, 4.5, 13,
    13, 0.45, 4,
    materials.wood
  );

  // Entrance columns
  for (const x of [-5.5, 5.5]) {
    addBox(
      "CafeteriaEntranceColumn",
      x, 0, 14.2,
      0.55, 4.5, 0.55,
      materials.white
    );
  }

  // Steps
  for (let i = 0; i < 3; i++) {
    addBox(
      "CafeteriaEntranceStep",
      0, i * 0.2, 13 + i * 0.8,
      11, 0.2, 1.6,
      materials.path
    );
  }

  // ---------- OUTDOOR TERRACE ----------

  addBox(
    "CafeteriaOutdoorTerrace",
    0, 4.55, 19,
    27, 0.3, 9,
    materials.path
  );

  // Terrace railing
  addBox(
    "TerraceFrontRailing",
    0, 4.85, 23.2,
    27, 0.9, 0.15,
    materials.glass
  );

  for (const x of [-13.4, 13.4]) {
    addBox(
      "TerraceSideRailing",
      x, 4.85, 19,
      0.15, 0.9, 8.5,
      materials.glass
    );
  }

  // ---------- TERRACE TABLES ----------

  function addTable(x, z) {
    addBox(
      "DiningTable",
      x, 5.3, z,
      2.2, 0.18, 1.4,
      materials.wood
    );

    for (const dx of [-0.8, 0.8]) {
      for (const dz of [-0.45, 0.45]) {
        addBox(
          "DiningTableLeg",
          x + dx, 4.85, z + dz,
          0.12, 0.45, 0.12,
          materials.dark
        );
      }
    }

    // Benches
    for (const side of [-1, 1]) {
      addBox(
        "TerraceBench",
        x, 4.95, z + side * 1.25,
        2, 0.2, 0.5,
        materials.wood
      );
    }
  }

  addTable(-8, 19);
  addTable(0, 19);
  addTable(8, 19);

  // ---------- WOODEN PERGOLA ----------

  const pergolaZ = 20.5;

  for (const x of [-12, -4, 4, 12]) {
    addBox(
      "PergolaPost",
      x, 4.9, pergolaZ,
      0.3, 3, 0.3,
      materials.wood
    );
  }

  for (let x = -12; x < 12; x += 2) {
    addBox(
      "PergolaRoofBeam",
      x, 7.8, pergolaZ,
      0.18, 0.2, 4,
      materials.wood
    );
  }

  // ---------- GROUND FLOOR FOOD COUNTER ----------

  addBox(
    "FoodCounter",
    -8, 0.1, 6,
    8, 1.2, 2,
    materials.wood
  );

  addBox(
    "FoodCounterTop",
    -8, 1.3, 6,
    8.3, 0.2, 2.2,
    materials.dark
  );

  // ---------- LANDSCAPING ----------

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.25 * scale,
        0.35 * scale,
        2.2 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.set(x, 1.1 * scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.5 * scale, 12, 10
      ),
      materials.green
    );

    crown.position.set(x, 3 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  addTree(-22, 15, 1);
  addTree(22, 15, 1);
  addTree(-22, -13, 0.9);
  addTree(22, -13, 0.9);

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
        if (object.isMesh) {
          object.geometry.dispose();
        }
      });

      Object.values(materials).forEach(material => {
        material.dispose();
      });
    }
  };
};
