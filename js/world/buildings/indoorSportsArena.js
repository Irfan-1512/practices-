
window.createIndoorSportsArena = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "WesternIndoorSportsArena";

  // =====================================
  // MATERIALS
  // =====================================

  const silverMaterial = new THREE.MeshStandardMaterial({
    color: 0xaeb8bd,
    metalness: 0.65,
    roughness: 0.38
  });

  const lightSilverMaterial = new THREE.MeshStandardMaterial({
    color: 0xd2d7d8,
    metalness: 0.45,
    roughness: 0.42
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x75b8c8,
    metalness: 0.25,
    roughness: 0.2,
    transparent: true,
    opacity: 0.78
  });

  const concreteMaterial = new THREE.MeshStandardMaterial({
    color: 0xc5c7c2,
    roughness: 0.9
  });

  const greenRoofMaterial = new THREE.MeshStandardMaterial({
    color: 0x5c8747,
    roughness: 1
  });

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x39464b,
    roughness: 0.7
  });

  // =====================================
  // HELPER: ADD MESH
  // =====================================

  function addMesh(geometry, material, name, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);

    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    group.add(mesh);
    return mesh;
  }

  // =====================================
  // HELPER: CURVED ROOF
  // =====================================

  function createCurvedRoof(width, length, height, segments = 32) {
    const shape = new THREE.Shape();

    shape.moveTo(-width / 2, 0);

    shape.quadraticCurveTo(
      -width / 2,
      height,
      0,
      height
    );

    shape.quadraticCurveTo(
      width / 2,
      height,
      width / 2,
      0
    );

    shape.lineTo(-width / 2, 0);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: length,
      bevelEnabled: false,
      curveSegments: segments
    });


    return geometry;
  }

  // =====================================
  // HELPER: SPORTS HALL
  // =====================================

  function createSportsHall(name, x, z, width, length) {
    const hall = new THREE.Group();
    hall.name = name;

    // Main lower wall structure
    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(width, 8, length),
      concreteMaterial
    );

    walls.position.y = 4;
    walls.castShadow = true;
    walls.receiveShadow = true;
    hall.add(walls);

    // Curved metallic roof
    const roof = new THREE.Mesh(
      createCurvedRoof(width + 1, length + 1, 7),
      silverMaterial
    );

    roof.position.set(
      0,
      8,
      -(length + 1) / 2
    );

    roof.castShadow = true;
    hall.add(roof);

    // Front glass entrance
    const entrance = new THREE.Mesh(
      new THREE.BoxGeometry(width * 0.65, 5, 0.2),
      glassMaterial
    );

    entrance.position.set(
      0,
      3.5,
      length / 2 + 0.12
    );

    hall.add(entrance);

    // Dark entrance frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(width * 0.72, 0.25, 0.3),
      darkMaterial
    );

    frame.position.set(
      0,
      6.2,
      length / 2 + 0.25
    );

    hall.add(frame);

    // Roof side strips
    for (let i = 0; i < 5; i++) {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.12, length),
        lightSilverMaterial
      );

      strip.position.set(
        -width / 2 + (width * i) / 4,
        14.8,
        0
      );

      hall.add(strip);
    }

    hall.position.set(x, 1.3, z);
    group.add(hall);
  }

  // =====================================
  // TWO SPORTS HALLS
  // =====================================

  createSportsHall(
    "WesternSportsHall",
    -19,
    0,
    22,
    30
  );

  createSportsHall(
    "EasternSportsHall",
    19,
    0,
    22,
    30
  );

  // =====================================
  // CENTRAL CONNECTING BLOCK
  // =====================================

  addMesh(
    new THREE.BoxGeometry(18, 6, 22),
    concreteMaterial,
    "SportsArenaCentralConnector",
    0,
    4.3,
    0
  );

  // Glass front of connector
  addMesh(
    new THREE.BoxGeometry(16, 4.5, 0.25),
    glassMaterial,
    "SportsArenaConnectorGlass",
    0,
    3.8,
    11.2
  );

  // Green rooftop terrace
  addMesh(
    new THREE.BoxGeometry(19, 0.8, 23),
    greenRoofMaterial,
    "SportsArenaGreenRoof",
    0,
    7.7,
    0
  );

  // Rooftop edge
  addMesh(
    new THREE.BoxGeometry(19.5, 0.25, 0.35),
    concreteMaterial,
    "SportsArenaRoofFrontEdge",
    0,
    8.15,
    11.5
  );

  // =====================================
  // ENTRANCE STEPS
  // =====================================

  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(
        13 - i * 0.7,
        0.25,
        1.1
      ),
      concreteMaterial
    );

    step.position.set(
      0,
      0.35 + i * 0.2,
      14 + i * 1.1
    );

    group.add(step);
  }

  // =====================================
  // ENTRANCE PLAZA
  // =====================================

  addMesh(
    new THREE.BoxGeometry(27, 0.2, 9),
    concreteMaterial,
    "SportsArenaEntrancePlaza",
    0,
    0.12,
    22
  );

  // =====================================
  // SIDE SERVICE BLOCKS
  // =====================================

  addMesh(
    new THREE.BoxGeometry(5, 3.5, 9),
    darkMaterial,
    "SportsArenaWestServiceBlock",
    -34,
    3.05,
    -9
  );

  addMesh(
    new THREE.BoxGeometry(5, 3.5, 9),
    darkMaterial,
    "SportsArenaEastServiceBlock",
    34,
    3.05,
    -9
  );

  // =====================================
  // POSITION AND CLEANUP
  // =====================================

  group.position.set(
    options.x ?? -82,
    options.y ?? 0,
    options.z ?? -18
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
        silverMaterial,
        lightSilverMaterial,
        glassMaterial,
        concreteMaterial,
        greenRoofMaterial,
        darkMaterial
      ].forEach(material => material.dispose());
    }
  };
};
