
window.createTeardropBuilding = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "WesternTeardropBuilding";

  // =====================================
  // MATERIALS
  // =====================================

  const materials = {
    tan: new THREE.MeshStandardMaterial({
      color: 0xc69d70,
      roughness: 0.82
    }),

    lightTan: new THREE.MeshStandardMaterial({
      color: 0xe0c49d,
      roughness: 0.8
    }),

    glass: new THREE.MeshStandardMaterial({
      color: 0x78b9c8,
      roughness: 0.2,
      metalness: 0.25,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide
    }),

    roof: new THREE.MeshStandardMaterial({
      color: 0x63834b,
      roughness: 1,
      side: THREE.DoubleSide
    }),

    garden: new THREE.MeshStandardMaterial({
      color: 0x628d49,
      roughness: 1
    }),

    path: new THREE.MeshStandardMaterial({
      color: 0xd6d0c2,
      roughness: 0.9
    }),

    dark: new THREE.MeshStandardMaterial({
      color: 0x4c5759,
      roughness: 0.7
    }),

    wood: new THREE.MeshStandardMaterial({
      color: 0x75513a,
      roughness: 1
    }),

    leaves: new THREE.MeshStandardMaterial({
      color: 0x438044,
      roughness: 1
    })
  };

  // =====================================
  // DIMENSIONS
  // =====================================

  const buildingHeight = 8;
  const baseY = 1.3;

  // =====================================
  // TEARDROP OUTLINE
  // =====================================

  function createTeardropShape(scale = 1) {
    const shape = new THREE.Shape();

    shape.moveTo(0, -19 * scale);

    shape.bezierCurveTo(
      -12 * scale, -12 * scale,
      -17 * scale, 0,
      -14 * scale, 10 * scale
    );

    shape.bezierCurveTo(
      -11 * scale, 21 * scale,
      8 * scale, 23 * scale,
      15 * scale, 11 * scale
    );

    shape.bezierCurveTo(
      21 * scale, 1 * scale,
      12 * scale, -13 * scale,
      0, -19 * scale
    );

    return shape;
  }

  // =====================================
  // COURTYARD OUTLINE
  // =====================================

  function createCourtyardPath() {
    const path = new THREE.Path();

    path.absellipse(
      0, 2,
      6.2, 7.5,
      0,
      Math.PI * 2,
      false,
      0
    );

    return path;
  }

  // =====================================
  // MAIN BUILDING SHELL
  // =====================================

  const outerShape = createTeardropShape();
  outerShape.holes.push(createCourtyardPath());

  const buildingGeometry = new THREE.ExtrudeGeometry(
    outerShape,
    {
      depth: buildingHeight,
      bevelEnabled: false,
      curveSegments: 64
    }
  );

  // Extrusion starts at local y=0 and extends upward
  // after rotation.
  buildingGeometry.rotateX(-Math.PI / 2);

  const building = new THREE.Mesh(
    buildingGeometry,
    materials.tan
  );

  building.name = "TeardropMainBuilding";
  building.position.y = baseY;
  building.castShadow = true;
  building.receiveShadow = true;

  group.add(building);

  // =====================================
  // ROOFTOP TERRACE
  // =====================================

  const roofShape = createTeardropShape();
  roofShape.holes.push(createCourtyardPath());

  const roofGeometry = new THREE.ShapeGeometry(
    roofShape,
    64
  );

  roofGeometry.rotateX(-Math.PI / 2);

  const roof = new THREE.Mesh(
    roofGeometry,
    materials.roof
  );

  roof.name = "TeardropGreenRoof";
  roof.position.y = baseY + buildingHeight + 0.05;
  roof.receiveShadow = true;

  group.add(roof);

  // =====================================
  // CURVED GLASS FACADE
  // =====================================

  function getOutlinePoints() {
    const curve = createTeardropShape();

    return curve.getPoints(128);
  }

  function addGlassFacade() {
    const points = getOutlinePoints();

    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      const b = points[(i + 1) % points.length];

      const dx = b.x - a.x;
      const dz = b.y - a.y;

      const length = Math.sqrt(dx * dx + dz * dz);
      const angle = Math.atan2(dz, dx);

      if (length < 0.01) continue;

      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(
          length,
          5.3,
          0.12
        ),
        materials.glass
      );

      panel.position.set(
        (a.x + b.x) / 2,
        baseY + 3.9,
        (a.y + b.y) / 2
      );

      panel.rotation.y = -angle;
      panel.castShadow = false;

      group.add(panel);
    }
  }

  addGlassFacade();

  // =====================================
  // ROOF BORDER
  // =====================================

  function addRoofBorder() {
    const points = getOutlinePoints();

    const borderPoints = points.map(point => {
      return new THREE.Vector3(
        point.x,
        baseY + buildingHeight + 0.15,
        point.y
      );
    });

    const curve = new THREE.CatmullRomCurve3(
      borderPoints,
      true
    );

    const geometry = new THREE.TubeGeometry(
      curve,
      160,
      0.22,
      8,
      true
    );

    const border = new THREE.Mesh(
      geometry,
      materials.lightTan
    );

    border.name = "TeardropRoofBorder";
    group.add(border);
  }

  addRoofBorder();

  // =====================================
  // COURTYARD GARDEN
  // =====================================

  const courtyard = new THREE.Mesh(
    new THREE.ShapeGeometry(
      (() => {
        const shape = new THREE.Shape();
        shape.absellipse(
          0, 2,
          5.8, 7.1,
          0,
          Math.PI * 2,
          false,
          0
        );
        return shape;
      })(),
      48
    ),
    materials.garden
  );

  courtyard.name = "TeardropCourtyardGarden";
  courtyard.rotation.x = -Math.PI / 2;
  courtyard.position.y = baseY + 0.04;

  group.add(courtyard);

  // Courtyard walking ring
  const path = new THREE.Mesh(
    new THREE.RingGeometry(
      3.2,
      4.1,
      48
    ),
    materials.path
  );

  path.rotation.x = -Math.PI / 2;
  path.position.set(
    0,
    baseY + 0.12,
    2
  );

  group.add(path);

  // =====================================
  // COURTYARD TREES
  // =====================================

  function addTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.17 * scale,
        0.25 * scale,
        2 * scale,
        8
      ),
      materials.wood
    );

    trunk.position.y = scale;
    tree.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(
        1.2 * scale,
        10,
        8
      ),
      materials.leaves
    );

    crown.position.y = 2.6 * scale;
    tree.add(crown);

    tree.position.set(
      x,
      baseY,
      z
    );

    group.add(tree);
  }

  addTree(0, 2, 0.75);
  addTree(-4, 3, 0.45);
  addTree(4, 1, 0.45);

  // =====================================
  // MAIN ENTRANCE
  // =====================================

  function addEntrance() {
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(9, 0.3, 5),
      materials.path
    );

    platform.name = "TeardropEntrancePlatform";
    platform.position.set(
      0,
      baseY + 0.15,
      20.5
    );

    group.add(platform);

    // Entrance canopy
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.4, 3),
      materials.dark
    );

    canopy.position.set(
      0,
      baseY + 6.5,
      17
    );

    group.add(canopy);

    // Entrance columns
    for (const x of [-3.5, 3.5]) {
      const column = new THREE.Mesh(
        new THREE.BoxGeometry(
          0.35,
          3.5,
          0.35
        ),
        materials.lightTan
      );

      column.position.set(
        x,
        baseY + 1.75,
        17
      );

      group.add(column);
    }

    // Steps
    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(
          8 - i * 0.5,
          0.2,
          1
        ),
        materials.lightTan
      );

      step.position.set(
        0,
        baseY + 0.1 + i * 0.16,
        23 + i
      );

      group.add(step);
    }
  }

  addEntrance();

  // =====================================
  // ROOFTOP SERVICE STRUCTURE
  // =====================================

  const rooftopBlock = new THREE.Mesh(
    new THREE.BoxGeometry(
      5,
      1,
      4
    ),
    materials.lightTan
  );

  rooftopBlock.name = "TeardropRooftopServiceBlock";

  rooftopBlock.position.set(
    0,
    baseY + buildingHeight + 0.55,
    -8
  );

  group.add(rooftopBlock);

  // =====================================
  // POSITION
  // =====================================

  group.position.set(
    options.x ?? -53,
    options.y ?? 0,
    options.z ?? 48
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
