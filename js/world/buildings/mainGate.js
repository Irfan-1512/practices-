
window.createMainGate = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "MainCampusEntrance";

  // =====================================
  // MATERIALS
  // =====================================

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd5d5ca,
      roughness: 0.85
    }),

    white: new THREE.MeshStandardMaterial({
      color: 0xf1f0df,
      roughness: 0.8
    }),

    dark: new THREE.MeshStandardMaterial({
      color: 0x343d3a,
      roughness: 0.7
    }),

    glass: new THREE.MeshStandardMaterial({
      color: 0x8bb9bd,
      roughness: 0.25,
      metalness: 0.15,
      transparent: true,
      opacity: 0.8
    }),

    road: new THREE.MeshStandardMaterial({
      color: 0x454a49,
      roughness: 1
    }),

    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),

    light: new THREE.MeshStandardMaterial({
      color: 0xffe3a3,
      emissive: 0xffd27a,
      emissiveIntensity: 0.5
    }),

    wood: new THREE.MeshStandardMaterial({
      color: 0x8b6845,
      roughness: 0.8
    }),

    paving: new THREE.MeshStandardMaterial({
      color: 0xc9c7bb,
      roughness: 0.9
    })
  };

  // =====================================
  // HELPER FUNCTIONS
  // =====================================

  function addBox(
    name, x, y, z,
    w, h, d,
    material
  ) {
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

  function addCylinder(
    name, x, y, z,
    radius, height,
    material
  ) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(
        radius,
        radius,
        height,
        16
      ),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + height / 2, z);
    mesh.castShadow = true;

    group.add(mesh);
    return mesh;
  }

  // =====================================
  // MAIN APPROACH ROAD
  // =====================================

  addBox(
    "MainEntranceRoad",
    0, -0.12, -15,
    28, 0.2, 48,
    materials.road
  );

  // Two lane center markings
  for (let z = -36; z < 8; z += 6) {
    addBox(
      "RoadCenterMarking",
      0, 0, z,
      0.18, 0.025, 2.8,
      materials.white
    );
  }

  // Outer road boundaries
  addBox(
    "LeftRoadEdge",
    -13.5, 0, -15,
    0.18, 0.025, 45,
    materials.white
  );

  addBox(
    "RightRoadEdge",
    13.5, 0, -15,
    0.18, 0.025, 45,
    materials.white
  );

  // =====================================
  // MAIN GATE STRUCTURE
  // =====================================

  // Left architectural support
  addBox(
    "LeftGateSupport",
    -14, 0, 0,
    3, 9, 3,
    materials.concrete
  );

  // Right architectural support
  addBox(
    "RightGateSupport",
    14, 0, 0,
    3, 9, 3,
    materials.concrete
  );

  // Support accent panels
  addBox(
    "LeftSupportAccent",
    -14, 1, 1.56,
    2.1, 6.5, 0.12,
    materials.white
  );

  addBox(
    "RightSupportAccent",
    14, 1, 1.56,
    2.1, 6.5, 0.12,
    materials.white
  );

  // =====================================
  // OVERHEAD ARCHITECTURAL BEAM
  // =====================================

  addBox(
    "MainGatewayBeam",
    0, 8, 0,
    31, 2, 4,
    materials.white
  );

  // Dark underside
  addBox(
    "GatewayBeamUnderside",
    0, 7.85, 1.9,
    25, 0.22, 0.25,
    materials.dark
  );

  // Green accent
  addBox(
    "GatewayGreenAccent",
    0, 9.85, 0,
    31, 0.2, 4,
    materials.green
  );

  // =====================================
  // CAMPUS SIGNBOARD
  // =====================================

  addBox(
    "CampusSignBackground",
    0, 8.4, 2.04,
    20, 1.15, 0.18,
    materials.dark
  );

  addBox(
    "CampusSignInnerPanel",
    0, 8.52, 2.15,
    19, 0.85, 0.06,
    materials.concrete
  );

  // Decorative sign strips
  addBox(
    "SignAccentLeft",
    -9.2, 8.55, 2.2,
    0.12, 0.7, 0.08,
    materials.green
  );

  addBox(
    "SignAccentRight",
    9.2, 8.55, 2.2,
    0.12, 0.7, 0.08,
    materials.green
  );

  // =====================================
  // SECURITY CABINS
  // =====================================

  function createSecurityCabin(name, x) {
    const cabin = new THREE.Group();
    cabin.name = name;

    // Base
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(6, 0.45, 5),
      materials.dark
    );

    base.position.y = 0.225;
    cabin.add(base);

    // Four walls, leaving the front mostly glazed
    addCabinWall(
      cabin, "RearWall",
      0, 0.45, -2.35,
      6, 3.2, 0.3,
      materials.concrete
    );

    addCabinWall(
      cabin, "LeftWall",
      -2.85, 0.45, 0,
      0.3, 3.2, 5,
      materials.concrete
    );

    addCabinWall(
      cabin, "RightWall",
      2.85, 0.45, 0,
      0.3, 3.2, 5,
      materials.concrete
    );

    // Front glass panels
    addCabinWall(
      cabin, "FrontGlass",
      0, 0.65, 2.35,
      5.4, 2.7, 0.12,
      materials.glass
    );

    // Roof
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.35, 5.5),
      materials.dark
    );

    roof.position.y = 3.85;
    cabin.add(roof);

    cabin.position.set(x, 0, -1);
    group.add(cabin);
  }

  function addCabinWall(
    parent, name,
    x, y, z,
    w, h, d,
    material
  ) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);
  }

  createSecurityCabin("LeftSecurityCabin", -21);
  createSecurityCabin("RightSecurityCabin", 21);

  // =====================================
  // ENTRY / EXIT BARRIER POSTS
  // =====================================

  function addBarrier(x, z) {
    addCylinder(
      "BarrierPost",
      x, 0, z,
      0.32, 1.1,
      materials.dark
    );

    // Barrier arm
    const arm = addBox(
      "BarrierArm",
      x + (x < 0 ? 2.4 : -2.4),
      1.1, z,
      4.8, 0.15, 0.18,
      materials.white
    );

    arm.rotation.z = 0;

    // Red/white visual bands are intentionally omitted
    // to preserve the campus architectural palette.
  }

  addBarrier(-10, -2);
  addBarrier(10, 2);

  // =====================================
  // PEDESTRIAN ENTRANCE
  // =====================================

  addBox(
    "PedestrianEntrancePlatform",
    -24, 0, 0,
    7, 0.25, 10,
    materials.paving
  );

  // Pedestrian gate pillars
  addBox(
    "PedestrianGateLeft",
    -27, 0, 0,
    0.5, 3.5, 0.5,
    materials.dark
  );

  addBox(
    "PedestrianGateRight",
    -21, 0, 0,
    0.5, 3.5, 0.5,
    materials.dark
  );

  addBox(
    "PedestrianGateTop",
    -24, 3.5, 0,
    6.5, 0.3, 0.6,
    materials.green
  );

  // Pedestrian approach paving
  addBox(
    "PedestrianApproachPath",
    -24, 0.02, -12,
    5, 0.12, 14,
    materials.paving
  );

  // =====================================
  // BOUNDARY WALLS
  // =====================================

  addBox(
    "LeftBoundaryWall",
    -33, 0, 0,
    0.8, 2.2, 48,
    materials.concrete
  );

  addBox(
    "RightBoundaryWall",
    33, 0, 0,
    0.8, 2.2, 48,
    materials.concrete
  );

  // Front boundary sections
  addBox(
    "LeftFrontBoundary",
    -29, 0, 25,
    8, 1.2, 0.8,
    materials.concrete
  );

  addBox(
    "RightFrontBoundary",
    29, 0, 25,
    8, 1.2, 0.8,
    materials.concrete
  );

  // =====================================
  // VISITOR DROP-OFF AREA
  // =====================================

  addBox(
    "VisitorDropOff",
    -23, -0.05, -17,
    10, 0.15, 15,
    materials.paving
  );

  // Drop-off parking separators
  for (let z = -22; z <= -12; z += 5) {
    addBox(
      "DropOffMarking",
      -23, 0.04, z,
      8, 0.025, 0.12,
      materials.white
    );
  }

  // =====================================
  // LANDSCAPING
  // =====================================

  function addTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.25 * scale,
        0.35 * scale,
        2.2 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.y = 1.1 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.5 * scale,
        12,
        10
      ),
      materials.green
    );

    crown.position.y = 3 * scale;
    crown.castShadow = true;
    tree.add(crown);

    tree.position.set(x, 0, z);
    group.add(tree);
  }

  function addBush(x, z, scale = 1) {
    const bush = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.75 * scale,
        10,
        8
      ),
      materials.green
    );

    bush.position.set(
      x,
      0.55 * scale,
      z
    );

    bush.castShadow = true;
    group.add(bush);
  }

  // Boundary trees
  addTree(-30, -18, 1.1);
  addTree(-30, 15, 1.1);
  addTree(30, -18, 1.1);
  addTree(30, 15, 1.1);

  // Landscape beds near entrance
  addBush(-18, -9, 1);
  addBush(-27, -9, 1.1);
  addBush(18, -9, 1);
  addBush(27, -9, 1.1);

  addBush(-18, 12, 0.9);
  addBush(18, 12, 0.9);

  // =====================================
  // STREET LIGHTS
  // =====================================

  function addStreetLight(x, z) {
    addCylinder(
      "StreetLightPole",
      x, 0, z,
      0.12, 5,
      materials.dark
    );

    addBox(
      "StreetLightHead",
      x, 5, z,
      0.8, 0.2, 0.5,
      materials.light
    );
  }

  addStreetLight(-17, -14);
  addStreetLight(17, -14);
  addStreetLight(-30, 20);
  addStreetLight(30, 20);

  // =====================================
  // POSITION
  // =====================================

  group.position.set(
    options.x ?? 0,
    options.y ?? 0,
    options.z ?? 0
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
