
window.createAdminBlock = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "AdministrationBlock";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd8d9d2,
      roughness: 0.85
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xf0eee5,
      roughness: 0.8
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x719da9,
      roughness: 0.2,
      metalness: 0.25
    }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x354c52,
      roughness: 0.25,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x343d3a,
      roughness: 0.7
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x777e79,
      roughness: 0.9
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    })
  };

  function box(name, x, y, z, w, h, d, material) {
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

  function addWindow(x, y, z, w, h, material = materials.glass) {
    box(
      "AdministrationWindow",
      x, y, z, w, h, 0.18,
      material
    );

    // Window frame
    box(
      "WindowFrame",
      x - w / 2, y, z + 0.11,
      0.12, h, 0.12,
      materials.dark
    );

    box(
      "WindowFrame",
      x + w / 2, y, z + 0.11,
      0.12, h, 0.12,
      materials.dark
    );
  }

  // ---------- MAIN BUILDING DIMENSIONS ----------

  const floorHeight = 4.2;
  const floors = 3;
  const totalHeight = floorHeight * floors;

  // ---------- CENTRAL SECTION ----------

  box(
    "CentralBuilding",
    0, 0, 0,
    24, totalHeight, 13,
    materials.concrete
  );

  // Central glass entrance facade
  box(
    "CentralGlassFacade",
    0, 0.5, 6.58,
    13, 11.5, 0.18,
    materials.glass
  );

  // Central vertical facade divisions
  for (let x = -5; x <= 5; x += 2.5) {
    box(
      "CentralFacadeFrame",
      x, 0.5, 6.72,
      0.12, 11.5, 0.12,
      materials.dark
    );
  }

  // ---------- LEFT AND RIGHT WINGS ----------

  for (const side of [-1, 1]) {
    const wingX = side * 20;

    box(
      "AdministrationWing",
      wingX, 0, 0,
      18, totalHeight, 13,
      materials.white
    );

    // Floor divider bands
    for (let floor = 1; floor < floors; floor++) {
      box(
        "WingFloorBand",
        wingX, floor * floorHeight - 0.12, 0,
        18.5, 0.24, 13.3,
        materials.dark
      );
    }

    // Front windows on all floors
    for (let floor = 0; floor < floors; floor++) {
      const y = floor * floorHeight + 1.25;

      for (let i = 0; i < 3; i++) {
        const x = wingX + (i - 1) * 5;

        addWindow(
          x, y, 6.58,
          3.1, 2.3
        );
      }
    }

    // Rear windows
    for (let floor = 0; floor < floors; floor++) {
      const y = floor * floorHeight + 1.25;

      for (let i = 0; i < 3; i++) {
        const x = wingX + (i - 1) * 5;

        box(
          "RearWingWindow",
          x, y, -6.58,
          3.1, 2.3, 0.18,
          materials.glass
        );
      }
    }

    // Wing roof extensions
    box(
      "WingRoof",
      wingX, totalHeight, 0,
      19, 0.65, 14.5,
      materials.roof
    );
  }

  // ---------- CENTRAL ROOF ----------

  box(
    "CentralRoof",
    0, totalHeight, 0,
    25, 0.8, 15,
    materials.roof
  );

  // Raised central roof feature
  box(
    "RoofFeature",
    0, totalHeight + 0.8, -1,
    8, 0.7, 5,
    materials.white
  );

  // ---------- CENTRAL ENTRANCE ----------

  // Entrance canopy
  box(
    "EntranceCanopy",
    0, 10.5, 10,
    16, 0.8, 6,
    materials.dark
  );

  // Canopy supporting columns
  for (const x of [-6.5, 6.5]) {
    box(
      "CanopyColumn",
      x, 0, 11.8,
      0.65, 10.5, 0.65,
      materials.white
    );
  }

  // Entrance steps
  for (let i = 0; i < 5; i++) {
    box(
      "EntranceStair",
      0, i * 0.25, 11 + i * 0.75,
      15, 0.25, 1.5,
      materials.concrete
    );
  }

  // Entrance platform
  box(
    "EntrancePlatform",
    0, 1.25, 14.5,
    17, 0.5, 3,
    materials.white
  );

  // ---------- CENTRAL GLASS LOBBY ----------

  box(
    "LobbyGlass",
    0, 0.5, 6.75,
    9, 3.5, 0.15,
    materials.darkGlass
  );

  // ---------- SYMMETRICAL FRONT COLUMNS ----------

  for (const x of [-11, 11]) {
    box(
      "FrontSupportColumn",
      x, 0, 7.2,
      0.8, 12.6, 0.8,
      materials.white
    );
  }

  // ---------- FRONT LANDSCAPING ----------

  function addBush(x, z, scale = 1) {
    const bush = new THREE.Mesh(
      new THREE.SphereGeometry(
        1 * scale, 12, 10
      ),
      materials.green
    );

    bush.position.set(x, 0.65 * scale, z);
    bush.castShadow = true;
    group.add(bush);
  }

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.3 * scale,
        0.4 * scale,
        2.5 * scale,
        8
      ),
      materials.dark
    );

    trunk.position.set(x, 1.25 * scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.8 * scale, 12, 10
      ),
      materials.green
    );

    crown.position.set(x, 3.4 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  for (const side of [-1, 1]) {
    addTree(side * 32, 15, 1.2);
    addTree(side * 27, 20, 0.9);

    addBush(side * 14, 17, 1);
    addBush(side * 19, 17, 0.9);
    addBush(side * 24, 13, 1.1);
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
