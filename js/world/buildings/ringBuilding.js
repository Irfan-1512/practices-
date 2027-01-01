
window.createRingBuilding = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CircularRingBuilding";

  // =====================================
  // MATERIALS
  // =====================================

  const whiteMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8e9e5,
    roughness: 0.75
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x78b9c8,
    roughness: 0.2,
    metalness: 0.3,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide
  });

  const roofMaterial = new THREE.MeshStandardMaterial({
    color: 0x527d43,
    roughness: 1
  });

  const concreteMaterial = new THREE.MeshStandardMaterial({
    color: 0xbfc3c0,
    roughness: 0.85
  });

  const pathMaterial = new THREE.MeshStandardMaterial({
    color: 0xd6d1c5,
    roughness: 0.9
  });

  const treeTrunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x75523a,
    roughness: 1
  });

  const treeLeafMaterial = new THREE.MeshStandardMaterial({
    color: 0x438044,
    roughness: 1
  });

  // =====================================
  // DIMENSIONS
  // =====================================

  const outerRadius = 19;
  const innerRadius = 9;
  const buildingHeight = 9;
  const baseY = 1.3;

  const segments = 128;

  // =====================================
  // HELPER: ANNULAR CYLINDER
  // =====================================

  function createRingGeometry(
    outer,
    inner,
    height,
    radialSegments = segments
  ) {
    const shape = new THREE.Shape();

    shape.absarc(
      0,
      0,
      outer,
      0,
      Math.PI * 2,
      false
    );

    const hole = new THREE.Path();

    hole.absarc(
      0,
      0,
      inner,
      0,
      Math.PI * 2,
      true
    );

    shape.holes.push(hole);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: false,
      curveSegments: radialSegments
    });

    geometry.rotateX(-Math.PI / 2);

    return geometry;
  }

  // =====================================
  // MAIN BUILDING BODY
  // =====================================

  const body = new THREE.Mesh(
    createRingGeometry(
      outerRadius,
      innerRadius,
      buildingHeight
    ),
    whiteMaterial
  );

  body.name = "RingBuildingMainStructure";

  // Extrusion extends downward after rotation.
  body.position.y = baseY + buildingHeight;

  body.castShadow = true;
  body.receiveShadow = true;

  group.add(body);

  // =====================================
  // GLASS EXTERIOR BAND
  // =====================================

  const glassBand = new THREE.Mesh(
    createRingGeometry(
      outerRadius + 0.04,
      outerRadius - 0.16,
      5.8
    ),
    glassMaterial
  );

  glassBand.name = "RingBuildingGlassFacade";

  // Extrusion starts at its top after rotation.
  glassBand.position.y = baseY + 6.8;

  group.add(glassBand);

  // =====================================
  // GLASS COURTYARD FACING BAND
  // =====================================

  const innerGlass = new THREE.Mesh(
    createRingGeometry(
      innerRadius + 0.16,
      innerRadius - 0.04,
      5.8
    ),
    glassMaterial
  );

  innerGlass.name = "RingBuildingInnerGlassFacade";
  innerGlass.position.y = baseY + 6.8;

  group.add(innerGlass);

  // =====================================
  // ROOFTOP GREEN RING
  // =====================================

  const roof = new THREE.Mesh(
    createRingGeometry(
      outerRadius + 0.6,
      innerRadius - 0.6,
      0.8
    ),
    roofMaterial
  );

  roof.name = "RingBuildingGreenRoof";

  roof.position.y = baseY + buildingHeight + 0.8;

  roof.castShadow = true;
  roof.receiveShadow = true;

  group.add(roof);

  // =====================================
  // ROOF EDGE
  // =====================================

  const roofEdge = new THREE.Mesh(
    new THREE.TorusGeometry(
      outerRadius + 0.4,
      0.25,
      8,
      128
    ),
    concreteMaterial
  );

  roofEdge.name = "RingBuildingRoofEdge";
  roofEdge.rotation.x = Math.PI / 2;

  roofEdge.position.y =
    baseY + buildingHeight + 1.05;

  group.add(roofEdge);

  // =====================================
  // ENTRANCE OPENING
  // =====================================

  // Entrance faces positive Z.
  // The facade is divided into two sections
  // to leave a real opening.

  const entranceWidth = 5;

  const entranceStartAngle = Math.asin(
    entranceWidth / 2 / outerRadius
  );

  const entranceEndAngle = Math.PI -
    entranceStartAngle;

  const entranceGap = 0.28;

  const entranceLeft = new THREE.Mesh(
    createRingGeometry(
      outerRadius + 0.05,
      outerRadius - 0.18,
      buildingHeight,
      segments
    ),
    whiteMaterial
  );

  // Use the full body as the primary structure.
  // The entrance canopy visually marks the opening.
  // No extra solid geometry is placed across the doorway.

  // =====================================
  // ENTRANCE PLATFORM
  // =====================================

  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.35, 5),
    concreteMaterial
  );

  entrance.name = "RingBuildingEntrance";

  entrance.position.set(
    0,
    baseY + 0.15,
    outerRadius + 2
  );

  entrance.receiveShadow = true;
  group.add(entrance);

  // Entrance canopy
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.35, 2.5),
    whiteMaterial
  );

  canopy.name = "RingBuildingEntranceCanopy";
  canopy.position.set(
    0,
    baseY + 5.5,
    outerRadius + 0.8
  );

  canopy.castShadow = true;
  group.add(canopy);

  // =====================================
  // ENTRANCE STEPS
  // =====================================

  for (let i = 0; i < 3; i++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(
        9 - i * 0.5,
        0.2,
        1
      ),
      pathMaterial
    );

    step.name = `RingEntranceStep${i + 1}`;

    step.position.set(
      0,
      baseY + 0.3 - i * 0.16,
      outerRadius + 4 + i
    );

    group.add(step);
  }

  // =====================================
  // CENTRAL COURTYARD
  // =====================================

  const courtyard = new THREE.Mesh(
    new THREE.CircleGeometry(
      innerRadius - 0.2,
      96
    ),
    roofMaterial
  );

  courtyard.name = "RingBuildingCourtyard";
  courtyard.rotation.x = -Math.PI / 2;
  courtyard.position.y = baseY + 0.08;

  courtyard.receiveShadow = true;
  group.add(courtyard);

  // =====================================
  // CIRCULAR WALKING PATH
  // =====================================

  const courtyardPath = new THREE.Mesh(
    new THREE.RingGeometry(
      3.5,
      5.5,
      96
    ),
    pathMaterial
  );

  courtyardPath.name = "RingBuildingCourtyardPath";
  courtyardPath.rotation.x = -Math.PI / 2;
  courtyardPath.position.y = baseY + 0.15;

  courtyardPath.receiveShadow = true;
  group.add(courtyardPath);

  // =====================================
  // COURTYARD TREES
  // =====================================

  function addTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.18 * scale,
        0.25 * scale,
        2 * scale,
        8
      ),
      treeTrunkMaterial
    );

    trunk.position.y = scale;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.25 * scale,
        12,
        10
      ),
      treeLeafMaterial
    );

    crown.position.y = 2.8 * scale;
    tree.add(crown);

    tree.position.set(x, baseY, z);
    group.add(tree);
  }

  // Keep the center relatively open.
  addTree(-5.7, 0, 0.55);
  addTree(5.7, 0, 0.55);

  // =====================================
  // EXTERIOR VERTICAL DETAILS
  // =====================================

  for (let i = 0; i < 32; i++) {
    const angle = (i / 32) * Math.PI * 2;

    const x = Math.cos(angle) * (outerRadius + 0.18);
    const z = Math.sin(angle) * (outerRadius + 0.18);

    const column = new THREE.Mesh(
      new THREE.BoxGeometry(
        0.28,
        7,
        0.28
      ),
      whiteMaterial
    );

    column.name = `RingBuildingColumn${i + 1}`;

    column.position.set(
      x,
      baseY + 4.5,
      z
    );

    column.lookAt(
      x * 2,
      baseY + 4.5,
      z * 2
    );

    column.castShadow = true;
    group.add(column);
  }

  // =====================================
  // POSITION
  // =====================================

  group.position.set(
    options.x ?? -65,
    options.y ?? 0,
    options.z ?? -47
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

      [
        whiteMaterial,
        glassMaterial,
        roofMaterial,
        concreteMaterial,
        pathMaterial,
        treeTrunkMaterial,
        treeLeafMaterial
      ].forEach(material => material.dispose());
    }
  };
};
