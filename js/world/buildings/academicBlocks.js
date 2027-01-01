
window.createAcademicBlocks = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "AcademicBlocks";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd6d8d2,
      roughness: 0.85
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xeeeeE7,
      roughness: 0.8
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x78aeba,
      roughness: 0.2,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x35413e,
      roughness: 0.75
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x777f78,
      roughness: 0.9
    }),
    path: new THREE.MeshStandardMaterial({
      color: 0xb9b5a5,
      roughness: 1
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x92704d,
      roughness: 0.85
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

  // ---------- BUILDING CONFIGURATION ----------

  const floorHeight = 4.2;
  const floors = 3;
  const buildingHeight = floorHeight * floors;

  const buildingPositions = [
    { x: -27, z: 0 },
    { x: 0, z: 0 },
    { x: 27, z: 0 }
  ];

  // ---------- CREATE ACADEMIC BUILDING ----------

  function createBuilding(index, x, z) {
    const building = new THREE.Group();
    building.name = `AcademicBuilding${index}`;

    group.add(building);

    function localBox(name, bx, by, bz, w, h, d, material) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
      );

      mesh.name = name;
      mesh.position.set(bx, by + h / 2, bz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      building.add(mesh);
      return mesh;
    }

    // Main structure
    localBox(
      "AcademicMainStructure",
      0, 0, 0,
      22, buildingHeight, 15,
      materials.concrete
    );

    // Front glass windows
    for (let floor = 0; floor < floors; floor++) {
      const y = floor * floorHeight + 1.1;

      for (let i = 0; i < 4; i++) {
        const wx = -8 + i * 5.3;

        localBox(
          "ClassroomWindow",
          wx, y, 7.58,
          3.8, 2.1, 0.16,
          materials.glass
        );

        // Window dividers
        localBox(
          "WindowDivider",
          wx, y, 7.72,
          0.1, 2.1, 0.1,
          materials.dark
        );
      }
    }

    // Floor divider bands
    for (let floor = 1; floor < floors; floor++) {
      localBox(
        "FloorDivider",
        0, floor * floorHeight - 0.1, 0,
        22.5, 0.2, 15.5,
        materials.dark
      );
    }

    // Side windows
    for (let floor = 0; floor < floors; floor++) {
      const y = floor * floorHeight + 1.1;

      for (const side of [-1, 1]) {
        localBox(
          "SideClassroomWindow",
          side * 11.08, y, 0,
          0.15, 2.1, 5,
          materials.glass
        );
      }
    }

    // Roof
    localBox(
      "AcademicRoof",
      0, buildingHeight, 0,
      23, 0.65, 16,
      materials.roof
    );

    // Front balconies and corridor slabs
    for (let floor = 1; floor < floors; floor++) {
      localBox(
        "FrontBalcony",
        0, floor * floorHeight - 0.25, 8.4,
        21, 0.35, 2,
        materials.white
      );

      // Balcony railing
      localBox(
        "BalconyRailing",
        0, floor * floorHeight + 0.1, 9.35,
        21, 0.9, 0.12,
        materials.glass
      );
    }

    // Main entrance canopy
    localBox(
      "AcademicEntranceCanopy",
      0, 3.4, 9.5,
      9, 0.45, 3,
      materials.dark
    );

    // Entrance columns
    for (const cx of [-4, 4]) {
      localBox(
        "AcademicEntranceColumn",
        cx, 0, 10.5,
        0.55, 3.5, 0.55,
        materials.white
      );
    }

    // Entrance steps
    for (let i = 0; i < 3; i++) {
      localBox(
        "AcademicEntranceStep",
        0, i * 0.2, 10.5 + i * 0.7,
        10, 0.2, 1.4,
        materials.path
      );
    }

    building.position.set(x, 0, z);
  }

  // Create all three buildings
  buildingPositions.forEach((position, index) => {
    createBuilding(
      index + 1,
      position.x,
      position.z
    );
  });

  // ---------- ELEVATED CONNECTING BRIDGES ----------

  function createBridge(x1, x2, z, name) {
    const centerX = (x1 + x2) / 2;
    const length = Math.abs(x2 - x1) - 22;

    const bridge = new THREE.Group();
    bridge.name = name;

    // Bridge floor
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.45, 4),
      materials.path
    );

    deck.position.y = 5.2;
    deck.castShadow = true;
    deck.receiveShadow = true;
    bridge.add(deck);

    // Glass side walls
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(length, 2.1, 0.15),
        materials.glass
      );

      wall.position.set(0, 6.45, side * 1.95);
      bridge.add(wall);

      // Top railing
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(length, 0.12, 0.2),
        materials.dark
      );

      rail.position.set(0, 7.55, side * 1.95);
      bridge.add(rail);
    }

    // Bridge roof
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(length, 0.25, 4.5),
      materials.roof
    );

    roof.position.y = 7.65;
    bridge.add(roof);

    bridge.position.x = centerX;
    bridge.position.z = z;

    group.add(bridge);
  }

  createBridge(-27, 0, 0, "LeftAcademicSkybridge");
  createBridge(0, 27, 0, "RightAcademicSkybridge");

  // ---------- COURTYARD ----------

  addBox(
    "AcademicCentralCourtyard",
    0, 0.02, 19,
    42, 0.15, 10,
    materials.path
  );

  // Courtyard planters
  for (const x of [-16, -8, 8, 16]) {
    const planter = new THREE.Mesh(
      new THREE.CylinderGeometry(2, 2, 0.7, 16),
      materials.concrete
    );

    planter.position.set(x, 0.4, 19);
    group.add(planter);

    const plant = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 12, 10),
      materials.green
    );

    plant.position.set(x, 1.3, 19);
    plant.castShadow = true;
    group.add(plant);
  }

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

  addTree(-42, 20, 1);
  addTree(42, 20, 1);
  addTree(-42, -15, 1);
  addTree(42, -15, 1);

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
