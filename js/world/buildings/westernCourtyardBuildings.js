
window.createWesternCourtyardBuildings = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "WesternCourtyardBuildings";

  // =====================================
  // MATERIALS
  // =====================================

  const materials = {
    beige: new THREE.MeshStandardMaterial({
      color: 0xd2bd99,
      roughness: 0.85
    }),

    lightBeige: new THREE.MeshStandardMaterial({
      color: 0xe4d5b9,
      roughness: 0.8
    }),

    glass: new THREE.MeshStandardMaterial({
      color: 0x79b6c4,
      roughness: 0.2,
      metalness: 0.25,
      transparent: true,
      opacity: 0.75
    }),

    dark: new THREE.MeshStandardMaterial({
      color: 0x53595a,
      roughness: 0.75
    }),

    roof: new THREE.MeshStandardMaterial({
      color: 0xb9ad98,
      roughness: 0.9
    }),

    greenRoof: new THREE.MeshStandardMaterial({
      color: 0x628d49,
      roughness: 1
    }),

    grass: new THREE.MeshStandardMaterial({
      color: 0x628d49,
      roughness: 1
    }),

    path: new THREE.MeshStandardMaterial({
      color: 0xd4cdbf,
      roughness: 0.9
    }),

    wood: new THREE.MeshStandardMaterial({
      color: 0x755039,
      roughness: 1
    }),

    leaves: new THREE.MeshStandardMaterial({
      color: 0x427d40,
      roughness: 1
    })
  };

  // =====================================
  // HELPER: ADD BOX
  // =====================================

  function addBox(parent, name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);
    return mesh;
  }

  // =====================================
  // COURTYARD TREE
  // =====================================

  function addTree(parent, x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.15 * scale,
        0.22 * scale,
        2 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.y = scale;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.1 * scale,
        10,
        8
      ),
      materials.leaves
    );

    crown.position.y = 2.5 * scale;
    tree.add(crown);

    tree.position.set(x, 0.1, z);
    parent.add(tree);
  }

  // =====================================
  // CREATE COURTYARD BUILDING
  // =====================================

  function createCourtyardBuilding(config) {
    const {
      name,
      x,
      z,
      width,
      depth,
      height
    } = config;

    const building = new THREE.Group();
    building.name = name;

    const wall = 2.5;

    const courtyardWidth = width * 0.36;
    const courtyardDepth = depth * 0.40;

    const wingWidth = (width - courtyardWidth) / 2;
    const endDepth = (depth - courtyardDepth) / 2;

    const floorHeight = height / 2;

    // -------------------------------------
    // LEFT WING
    // -------------------------------------

    addBox(
      building,
      "LeftCourtyardWing",
      -(courtyardWidth / 2 + wingWidth / 2),
      0,
      0,
      wingWidth,
      height,
      depth,
      materials.beige
    );

    // -------------------------------------
    // RIGHT WING
    // -------------------------------------

    addBox(
      building,
      "RightCourtyardWing",
      courtyardWidth / 2 + wingWidth / 2,
      0,
      0,
      wingWidth,
      height,
      depth,
      materials.beige
    );

    // -------------------------------------
    // FRONT WING
    // -------------------------------------

    addBox(
      building,
      "FrontCourtyardWing",
      0,
      0,
      courtyardDepth / 2 + endDepth / 2,
      courtyardWidth,
      height,
      endDepth,
      materials.lightBeige
    );

    // -------------------------------------
    // REAR WING
    // -------------------------------------

    addBox(
      building,
      "RearCourtyardWing",
      0,
      0,
      -(courtyardDepth / 2 + endDepth / 2),
      courtyardWidth,
      height,
      endDepth,
      materials.beige
    );

    // =====================================
    // ROOFTOP SECTIONS
    // =====================================

    const roofThickness = 0.45;
    const roofY = height;

    // Left rooftop
    addBox(
      building,
      "LeftRoofSection",
      -(courtyardWidth / 2 + wingWidth / 2),
      roofY,
      0,
      wingWidth + 0.5,
      roofThickness,
      depth + 0.5,
      materials.greenRoof
    );

    // Right rooftop
    addBox(
      building,
      "RightRoofSection",
      courtyardWidth / 2 + wingWidth / 2,
      roofY,
      0,
      wingWidth + 0.5,
      roofThickness,
      depth + 0.5,
      materials.greenRoof
    );

    // Front rooftop
    addBox(
      building,
      "FrontRoofSection",
      0,
      roofY,
      courtyardDepth / 2 + endDepth / 2,
      courtyardWidth + 0.5,
      roofThickness,
      endDepth + 0.5,
      materials.roof
    );

    // Rear rooftop
    addBox(
      building,
      "RearRoofSection",
      0,
      roofY,
      -(courtyardDepth / 2 + endDepth / 2),
      courtyardWidth + 0.5,
      roofThickness,
      endDepth + 0.5,
      materials.roof
    );

    // =====================================
    // COURTYARD GARDEN
    // =====================================

    const garden = new THREE.Mesh(
      new THREE.PlaneGeometry(
        courtyardWidth - 0.4,
        courtyardDepth - 0.4
      ),
      materials.grass
    );

    garden.name = "CourtyardGarden";
    garden.rotation.x = -Math.PI / 2;
    garden.position.y = 0.12;
    building.add(garden);

    // Courtyard pathway
    addBox(
      building,
      "CourtyardWalkingPath",
      0,
      0.15,
      0,
      2,
      0.12,
      courtyardDepth - 0.6,
      materials.path
    );

    // Small courtyard tree
    addTree(
      building,
      0,
      courtyardDepth * 0.25,
      0.65
    );

    // =====================================
    // FRONT ENTRANCE
    // =====================================

    const entranceWidth = courtyardWidth * 0.65;

    const entrance = new THREE.Mesh(
      new THREE.BoxGeometry(
        entranceWidth,
        height * 0.65,
        0.15
      ),
      materials.glass
    );

    entrance.name = "GlassEntrance";
    entrance.position.set(
      0,
      height * 0.43,
      depth / 2 + 0.08
    );

    building.add(entrance);

    // Entrance canopy
    addBox(
      building,
      "EntranceCanopy",
      0,
      height * 0.85,
      depth / 2 + 1,
      entranceWidth + 2,
      0.3,
      2.2,
      materials.dark
    );

    // =====================================
    // EXTERIOR WINDOWS
    // =====================================

    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const window = new THREE.Mesh(
          new THREE.BoxGeometry(
            0.12,
            2.1,
            2.2
          ),
          materials.glass
        );

        window.position.set(
          side * (width / 2 + 0.04),
          height * 0.55,
          -depth * 0.38 + i * depth * 0.19
        );

        building.add(window);
      }
    }

    // Front-facing windows on wings
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(
        new THREE.BoxGeometry(
          2.5,
          2.1,
          0.12
        ),
        materials.glass
      );

      window.position.set(
        side * (width * 0.36),
        height * 0.55,
        depth / 2 + 0.05
      );

      building.add(window);
    }

    // =====================================
    // ROOFTOP EQUIPMENT
    // =====================================

    addBox(
      building,
      "RooftopEquipment",
      0,
      height + roofThickness,
      -depth * 0.30,
      width * 0.22,
      0.9,
      depth * 0.12,
      materials.dark
    );

    // =====================================
    // SHADOWS
    // =====================================

    building.traverse(object => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    building.position.set(x, 1.3, z);
    group.add(building);
  }

  // =====================================
  // FOUR PARALLEL BUILDINGS
  // =====================================

  const buildings = [
    {
      name: "WesternCourtyardBuilding1",
      x: 0,
      z: 0,
      width: 27,
      depth: 18,
      height: 8
    },
    {
      name: "WesternCourtyardBuilding2",
      x: 0,
      z: -25,
      width: 27,
      depth: 18,
      height: 8
    },
    {
      name: "WesternCourtyardBuilding3",
      x: 0,
      z: -50,
      width: 27,
      depth: 18,
      height: 9
    },
    {
      name: "WesternCourtyardBuilding4",
      x: 0,
      z: -75,
      width: 27,
      depth: 18,
      height: 8
    }
  ];

  buildings.forEach(createCourtyardBuilding);

  // =====================================
  // WALKWAYS BETWEEN BUILDINGS
  // =====================================

  const walkwayLength = 7;
  const walkwayWidth = 5;

  for (let i = 0; i < 3; i++) {
    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(
        walkwayWidth,
        0.15,
        walkwayLength
      ),
      materials.path
    );

    walkway.name = `WesternInterBuildingPath${i + 1}`;

    walkway.position.set(
      0,
      1.43,
      -12.5 - i * 25
    );

    group.add(walkway);
  }

  // =====================================
  // OUTER LANDSCAPING
  // =====================================

  for (const z of [5, -20, -45, -70, -85]) {
    addTree(group, -17, z, 0.8);
    addTree(group, 17, z, 0.8);
  }

  // =====================================
  // POSITION
  // =====================================

  group.position.set(
    options.x ?? -91,
    options.y ?? 0,
    options.z ?? 18
  );

  group.rotation.y = options.rotation ?? 0;

  scene.add(group);

  // =====================================
  // RETURN API
  // =====================================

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
