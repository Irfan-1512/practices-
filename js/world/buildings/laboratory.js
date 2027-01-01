
window.createLaboratory = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusLaboratory";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd9dcd6,
      roughness: 0.85
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xf0f0e9,
      roughness: 0.8
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x79b4c0,
      roughness: 0.2,
      metalness: 0.2
    }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x344c53,
      roughness: 0.25,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x35413d,
      roughness: 0.75
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x777e77,
      roughness: 0.9
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x92704d,
      roughness: 0.85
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

  const floorHeight = 4.3;
  const floors = 3;
  const totalHeight = floorHeight * floors;

  const width = 32;
  const depth = 21;

  // ---------- MAIN STRUCTURE ----------

  addBox(
    "LaboratoryMainStructure",
    0, 0, 0,
    width, totalHeight, depth,
    materials.concrete
  );

  // ---------- FRONT GLASS FACADE ----------

  for (let floor = 0; floor < floors; floor++) {
    const floorY = floor * floorHeight;

    // Large glass panel
    addBox(
      "LaboratoryGlassPanel",
      0, floorY + 0.55, 10.62,
      27, 3.1, 0.16,
      materials.glass
    );

    // Vertical divisions
    for (let x = -12; x <= 12; x += 4) {
      addBox(
        "GlassFacadeFrame",
        x, floorY + 0.5, 10.76,
        0.15, 3.2, 0.15,
        materials.dark
      );
    }

    // Floor bands
    if (floor > 0) {
      addBox(
        "LaboratoryFloorBand",
        0, floorY - 0.15, 0,
        32.5, 0.3, 21.5,
        materials.white
      );
    }
  }

  // ---------- SIDE WINDOWS ----------

  for (let floor = 0; floor < floors; floor++) {
    const y = floor * floorHeight + 0.7;

    for (const side of [-1, 1]) {
      addBox(
        "LaboratorySideWindow",
        side * 16.08, y, 0,
        0.16, 3, 12,
        materials.glass
      );
    }
  }

  // ---------- STRUCTURAL COLUMNS ----------

  for (const x of [-15, 15]) {
    addBox(
      "LaboratoryFrontColumn",
      x, 0, 10.8,
      0.8, totalHeight, 0.8,
      materials.white
    );
  }

  // ---------- ROOF ----------

  addBox(
    "LaboratoryRoof",
    0, totalHeight, 0,
    33, 0.8, 22,
    materials.roof
  );

  // Raised rooftop section
  addBox(
    "LaboratoryRoofFeature",
    0, totalHeight + 0.8, -2,
    12, 1.2, 8,
    materials.concrete
  );

  // ---------- MAIN ENTRANCE ----------

  addBox(
    "LaboratoryEntranceFrame",
    0, 0, 10.8,
    9, 4.3, 0.5,
    materials.dark
  );

  addBox(
    "LaboratoryEntranceGlass",
    0, 0.25, 11.1,
    7.5, 3.7, 0.15,
    materials.darkGlass
  );

  // Entrance canopy
  addBox(
    "LaboratoryEntranceCanopy",
    0, 4.3, 12,
    13, 0.5, 4,
    materials.dark
  );

  // Entrance supports
  for (const x of [-5.5, 5.5]) {
    addBox(
      "LaboratoryCanopyColumn",
      x, 0, 13.4,
      0.55, 4.3, 0.55,
      materials.white
    );
  }

  // Entrance steps
  for (let i = 0; i < 4; i++) {
    addBox(
      "LaboratoryEntranceStep",
      0, i * 0.2, 13 + i * 0.75,
      11, 0.2, 1.5,
      materials.path
    );
  }

  // ---------- SIDE SERVICE ENTRANCE ----------

  addBox(
    "LaboratoryServiceDoor",
    16.15, 0, -6,
    0.18, 3.2, 3,
    materials.darkGlass
  );

  // ---------- LABORATORY EXTERIOR DETAILS ----------

  // Ground-floor concrete base
  addBox(
    "LaboratoryGroundBase",
    0, 0, 0,
    32.3, 0.5, 21.3,
    materials.white
  );

  // ---------- FRONT LANDSCAPING ----------

  function addTree(x, z, scale = 1) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.25 * scale,
        0.35 * scale,
        2.3 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.set(x, 1.15 * scale, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.5 * scale, 12, 10
      ),
      materials.green
    );

    crown.position.set(x, 3.1 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  function addBush(x, z, scale = 1) {
    const bush = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.8 * scale, 10, 8
      ),
      materials.green
    );

    bush.position.set(x, 0.55 * scale, z);
    group.add(bush);
  }

  addTree(-22, 17, 1);
  addTree(22, 17, 1);
  addTree(-23, -13, 0.9);
  addTree(23, -13, 0.9);

  for (const x of [-13, -7, 7, 13]) {
    addBush(x, 15, 0.9);
  }

  // ---------- FRONT WALKWAY ----------

  addBox(
    "LaboratoryFrontWalkway",
    0, 0.03, 19,
    27, 0.15, 5,
    materials.path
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
