// Modern glass student hostels.

window.createHostels = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusHostels";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd9ded8,
      roughness: 0.85
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xf1f0e8,
      roughness: 0.8
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x79b5c5,
      roughness: 0.2,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x35413d,
      roughness: 0.8
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x68766a,
      roughness: 0.9
    }),
    ground: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    path: new THREE.MeshStandardMaterial({
      color: 0xbabbb2,
      roughness: 1
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x8b6848,
      roughness: 0.9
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

  // ---------- HOSTEL WINGS ----------

  const floors = 4;
  const floorHeight = 3.5;
  const buildingHeight = floors * floorHeight;

  function createWing(name, centerX) {
    const width = 25;
    const depth = 17;

    // Main building
    addBox(
      name + "Structure",
      centerX, 0, 0,
      width, buildingHeight, depth,
      materials.concrete
    );

    // Floor separation bands
    for (let floor = 1; floor < floors; floor++) {
      addBox(
        name + "FloorBand",
        centerX, floor * floorHeight - 0.12, 0,
        width + 0.5, 0.24, depth + 0.5,
        materials.white
      );
    }

    // Front glass windows
    for (let floor = 0; floor < floors; floor++) {
      for (let x = -10; x <= 10; x += 5) {
        addBox(
          name + "Window",
          centerX + x,
          floor * floorHeight + 0.8,
          8.6,
          3.2, 1.8, 0.12,
          materials.glass
        );
      }
    }

    // Rear windows
    for (let floor = 0; floor < floors; floor++) {
      for (let x = -10; x <= 10; x += 5) {
        addBox(
          name + "RearWindow",
          centerX + x,
          floor * floorHeight + 0.8,
          -8.6,
          3.2, 1.8, 0.12,
          materials.glass
        );
      }
    }

    // Side windows
    for (let floor = 0; floor < floors; floor++) {
      for (const side of [-1, 1]) {
        addBox(
          name + "SideWindow",
          centerX + side * 12.6,
          floor * floorHeight + 0.9,
          0,
          0.12, 1.8, 4,
          materials.glass
        );
      }
    }

    // Roof
    addBox(
      name + "Roof",
      centerX, buildingHeight, 0,
      width + 1, 0.8, depth + 1,
      materials.roof
    );

    // Front balconies
    for (let floor = 0; floor < floors; floor++) {
      addBox(
        name + "Balcony",
        centerX,
        floor * floorHeight + 0.15,
        9.4,
        22, 0.25, 2.2,
        materials.dark
      );

      addBox(
        name + "BalconyRail",
        centerX,
        floor * floorHeight + 1.15,
        10.45,
        22, 0.12, 0.12,
        materials.white
      );
    }

    // Entrance platform
    addBox(
      name + "EntrancePlatform",
      centerX, 0, 10.5,
      9, 0.35, 4,
      materials.white
    );
  }

  // Left and right wings
  createWing("HostelLeftWing", -17);
  createWing("HostelRightWing", 17);

  // ---------- CENTRAL RECEPTION ----------

  addBox(
    "HostelCentralReception",
    0, 0, 0,
    12, 11, 15,
    materials.white
  );

  // Glass entrance facade
  addBox(
    "HostelReceptionGlass",
    0, 1, 7.6,
    9, 7, 0.15,
    materials.glass
  );

  // Reception roof
  addBox(
    "HostelReceptionRoof",
    0, 11, 0,
    14, 0.8, 17,
    materials.dark
  );

  // Main entrance canopy
  addBox(
    "HostelEntranceCanopy",
    0, 8, 11,
    16, 0.5, 5,
    materials.roof
  );

  // Entrance columns
  for (const x of [-6, 6]) {
    addBox(
      "HostelEntranceColumn",
      x, 0, 11,
      0.7, 8, 0.7,
      materials.white
    );
  }

  // Entrance steps
  for (let i = 0; i < 4; i++) {
    addBox(
      "HostelEntranceStep",
      0, i * 0.2, 13 + i * 0.8,
      12, 0.2, 1.5,
      materials.path
    );
  }

  // ---------- COMMON LOUNGE ----------

  addBox(
    "HostelCommonLounge",
    0, 0.2, -12,
    24, 0.3, 8,
    materials.wood
  );

  // Lounge seating
  for (const x of [-7, 0, 7]) {
    addBox(
      "LoungeSeat",
      x, 0.5, -12,
      3, 0.6, 1.2,
      materials.dark
    );
  }

  // ---------- STUDY / RECREATION AREA ----------

  addBox(
    "HostelStudyPavilion",
    0, 0, -23,
    19, 4, 9,
    materials.concrete
  );

  addBox(
    "HostelStudyGlass",
    0, 0.5, -18.45,
    15, 2.8, 0.12,
    materials.glass
  );

  addBox(
    "HostelStudyRoof",
    0, 4, -23,
    20, 0.5, 10,
    materials.roof
  );

  // Study tables
  for (const x of [-5, 5]) {
    addBox(
      "StudyTable",
      x, 0.8, -23,
      4, 0.2, 1.5,
      materials.wood
    );
  }

  // ---------- WALKWAYS ----------

  addBox(
    "HostelFrontWalkway",
    0, 0.05, 18,
    65, 0.15, 5,
    materials.path
  );

  addBox(
    "HostelCentralPath",
    0, 0.06, 24,
    7, 0.15, 12,
    materials.path
  );

  // ---------- LANDSCAPING ----------

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.2 * scale,
        0.3 * scale,
        2 * scale,
        8
      ),
      materials.dark
    );

    trunk.position.set(x, scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.4 * scale,
        12,
        10
      ),
      materials.ground
    );

    crown.position.set(x, 2.6 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  addTree(-32, 20);
  addTree(32, 20);
  addTree(-32, -20);
  addTree(32, -20);
  addTree(-15, 27, 0.8);
  addTree(15, 27, 0.8);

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
