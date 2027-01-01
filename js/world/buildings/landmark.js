
window.createLandmark = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "MainCampusLandmark";

  // =====================================
  // MATERIALS
  // =====================================

  const whiteMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8e9e5,
    roughness: 0.75
  });

  const concreteMaterial = new THREE.MeshStandardMaterial({
    color: 0xc7c9c5,
    roughness: 0.9
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x76b9c9,
    roughness: 0.2,
    metalness: 0.35,
    transparent: true,
    opacity: 0.78
  });

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x35434a,
    roughness: 0.65
  });

  const roofMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2f2ed,
    roughness: 0.8
  });

  const courtyardMaterial = new THREE.MeshStandardMaterial({
    color: 0x67934e,
    roughness: 1
  });

  const pathMaterial = new THREE.MeshStandardMaterial({
    color: 0xd0cbbf,
    roughness: 0.9
  });

  // =====================================
  // HELPER: ADD BOX
  // =====================================

  function addBox(name, x, y, z, width, height, depth, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    group.add(mesh);
    return mesh;
  }

  // =====================================
  // BUILDING DIMENSIONS
  // =====================================

  const buildingWidth = 40;
  const buildingDepth = 30;
  const buildingHeight = 10;
  const wallThickness = 2.5;

  const wingWidth = 12;
  const wingDepth = 30;

  const baseY = 1.3;

  // =====================================
  // LEFT WING
  // =====================================

  addBox(
    "LandmarkLeftWing",
    -14,
    baseY + buildingHeight / 2,
    0,
    wingWidth,
    buildingHeight,
    wingDepth,
    whiteMaterial
  );

  // =====================================
  // RIGHT WING
  // =====================================

  addBox(
    "LandmarkRightWing",
    14,
    baseY + buildingHeight / 2,
    0,
    wingWidth,
    buildingHeight,
    wingDepth,
    whiteMaterial
  );

  // =====================================
  // REAR CONNECTING SECTION
  // =====================================

  addBox(
    "LandmarkRearSection",
    0,
    baseY + buildingHeight / 2,
    -13.75,
    16,
    buildingHeight,
    wallThickness,
    whiteMaterial
  );

  // =====================================
  // FRONT CONNECTING FEATURE
  // =====================================

  addBox(
    "LandmarkFrontEntranceBeam",
    0,
    baseY + buildingHeight - 0.6,
    13.2,
    16,
    1.2,
    2.2,
    whiteMaterial
  );

  // =====================================
  // ROOFTOP
  // =====================================

  addBox(
    "LandmarkLeftRoof",
    -14,
    baseY + buildingHeight + 0.35,
    0,
    wingWidth + 0.6,
    0.7,
    wingDepth + 0.6,
    roofMaterial
  );

  addBox(
    "LandmarkRightRoof",
    14,
    baseY + buildingHeight + 0.35,
    0,
    wingWidth + 0.6,
    0.7,
    wingDepth + 0.6,
    roofMaterial
  );

  addBox(
    "LandmarkRearRoof",
    0,
    baseY + buildingHeight + 0.35,
    -13.75,
    16,
    0.7,
    wallThickness + 0.6,
    roofMaterial
  );

  // =====================================
  // GLASS FRONT FACADES
  // =====================================

  for (const side of [-1, 1]) {
    addBox(
      side < 0 ? "LeftGlassFacade" : "RightGlassFacade",
      side * 14,
      baseY + 3.5,
      15.05,
      7.5,
      6.8,
      0.15,
      glassMaterial
    );
  }

  // =====================================
  // VERTICAL FACADE DETAILS
  // =====================================

  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      addBox(
        "FacadeVerticalColumn",
        side * 14,
        baseY + 4,
        -9 + i * 5,
        0.35,
        8,
        0.35,
        concreteMaterial
      );
    }
  }

  // =====================================
  // COURTYARD GROUND
  // =====================================

  addBox(
    "LandmarkCourtyardGround",
    0,
    baseY + 0.05,
    0,
    14,
    0.15,
    22,
    courtyardMaterial
  );

  // Central courtyard pathway
  addBox(
    "CourtyardPath",
    0,
    baseY + 0.15,
    0,
    3.5,
    0.12,
    18,
    pathMaterial
  );

  // =====================================
  // COURTYARD REFLECTING POOL
  // =====================================

  const poolMaterial = new THREE.MeshStandardMaterial({
    color: 0x42b8ca,
    roughness: 0.2,
    metalness: 0.15
  });

  addBox(
    "CourtyardReflectingPool",
    0,
    baseY + 0.2,
    -5,
    5,
    0.12,
    3,
    poolMaterial
  );

  // =====================================
  // FRONT ENTRANCE STEPS
  // =====================================

  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(
        13 - i * 0.5,
        0.25,
        1.2
      ),
      concreteMaterial
    );

    step.position.set(
      0,
      baseY + 0.12 + i * 0.22,
      17 + i * 1.0
    );

    step.castShadow = true;
    group.add(step);
  }

  // =====================================
  // ENTRANCE CANOPY
  // =====================================

  addBox(
    "LandmarkEntranceCanopy",
    0,
    baseY + 6.5,
    15.8,
    10,
    0.45,
    3.5,
    darkMaterial
  );

  // =====================================
  // ROOFTOP STRUCTURES
  // =====================================

  addBox(
    "LandmarkRoofUtilityBlock",
    14,
    baseY + buildingHeight + 1.3,
    -5,
    4,
    1.2,
    5,
    concreteMaterial
  );

  // =====================================
  // COURTYARD LANDSCAPE TREES
  // =====================================

  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x75543c,
    roughness: 1
  });

  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x438044,
    roughness: 1
  });

  function addCourtyardTree(x, z) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 2, 8),
      trunkMaterial
    );

    trunk.position.y = 1;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(1.3, 10, 8),
      leafMaterial
    );

    crown.position.y = 2.8;
    tree.add(crown);

    tree.position.set(x, baseY, z);
    group.add(tree);
  }

  addCourtyardTree(-4.5, -7);
  addCourtyardTree(4.5, -7);
  addCourtyardTree(-4.5, 7);
  addCourtyardTree(4.5, 7);

  // =====================================
  // POSITION AND CLEANUP
  // =====================================

  group.position.set(
    options.x ?? 0,
    options.y ?? 0,
    options.z ?? 27
  );

  group.rotation.y = options.rotation ?? 0;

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

      [
        whiteMaterial,
        concreteMaterial,
        glassMaterial,
        darkMaterial,
        roofMaterial,
        courtyardMaterial,
        pathMaterial,
        poolMaterial,
        trunkMaterial,
        leafMaterial
      ].forEach(material => material.dispose());
    }
  };
};
