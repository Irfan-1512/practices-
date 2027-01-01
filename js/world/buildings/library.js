
window.createCampusLibrary = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusLibrary";

  const materials = {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xd9dbd5,
      roughness: 0.85
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x75aeba,
      roughness: 0.2,
      metalness: 0.2
    }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x344e55,
      roughness: 0.25,
      metalness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x39433f,
      roughness: 0.8
    }),
    roof: new THREE.MeshStandardMaterial({
      color: 0x777f78,
      roughness: 0.9
    }),
    wood: new THREE.MeshStandardMaterial({
      color: 0x987451,
      roughness: 0.85
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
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

  const floors = 3;
  const floorHeight = 4.5;
  const totalHeight = floors * floorHeight;

  // Rear solid building section
  addBox(
    "LibraryRearStructure",
    0, 0, -8,
    38, totalHeight, 12,
    materials.concrete
  );

  // ---------- CURVED FRONT FACADE ----------

  const radius = 19;
  const arcStart = Math.PI * 0.08;
  const arcEnd = Math.PI * 0.92;

  function makeCurvedFacade(y, height, radiusOffset, material) {
    const points = [];

    for (let i = 0; i <= 48; i++) {
      const angle =
        arcStart + (arcEnd - arcStart) * i / 48;

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radiusOffset,
          y,
          Math.sin(angle) * radiusOffset
        )
      );
    }

    const curve = new THREE.CatmullRomCurve3(points);

    const geometry = new THREE.TubeGeometry(
      curve,
      64,
      0.13,
      8,
      false
    );

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = height / 2;
    group.add(mesh);
  }

  // Curved facade glass panels
  for (let floor = 0; floor < floors; floor++) {
    const y = floor * floorHeight + 0.45;

    const shape = new THREE.Shape();

    shape.moveTo(
      Math.cos(arcStart) * radius,
      Math.sin(arcStart) * radius
    );

    for (let i = 1; i <= 48; i++) {
      const angle =
        arcStart + (arcEnd - arcStart) * i / 48;

      shape.lineTo(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
      );
    }

    shape.lineTo(
      Math.cos(arcEnd) * radius,
      Math.sin(arcEnd) * radius
    );

    const geometry = new THREE.BufferGeometry();
    const vertices = [];

    for (let i = 0; i < 48; i++) {
      const a1 = arcStart + (arcEnd - arcStart) * i / 48;
      const a2 = arcStart + (arcEnd - arcStart) * (i + 1) / 48;

      const x1 = Math.cos(a1) * radius;
      const z1 = Math.sin(a1) * radius;
      const x2 = Math.cos(a2) * radius;
      const z2 = Math.sin(a2) * radius;

      const bottom = y;
      const top = y + floorHeight - 0.7;

      vertices.push(
        x1, bottom, z1,
        x2, bottom, z2,
        x2, top, z2,

        x1, bottom, z1,
        x2, top, z2,
        x1, top, z1
      );
    }

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.computeVertexNormals();

    const glass = new THREE.Mesh(
      geometry,
      materials.glass
    );

    glass.name = "CurvedLibraryGlass";
    glass.material.side = THREE.DoubleSide;
    group.add(glass);
  }

  // ---------- CURVED FLOOR BANDS ----------

  for (let floor = 1; floor < floors; floor++) {
    const points = [];

    for (let i = 0; i <= 48; i++) {
      const angle =
        arcStart + (arcEnd - arcStart) * i / 48;

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          floor * floorHeight,
          Math.sin(angle) * radius
        )
      );
    }

    const curve = new THREE.CatmullRomCurve3(points);

    const band = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 64, 0.28, 8, false),
      materials.dark
    );

    group.add(band);
  }

  // ---------- VERTICAL GLASS SUPPORTS ----------

  for (let i = 0; i <= 16; i++) {
    const angle =
      arcStart + (arcEnd - arcStart) * i / 16;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    addBox(
      "LibraryFacadeSupport",
      x, 0, z,
      0.18, totalHeight, 0.18,
      materials.dark
    );
  }

  // ---------- ROOF ----------

  const roofShape = new THREE.Shape();

  roofShape.moveTo(
    Math.cos(arcStart) * (radius + 1),
    Math.sin(arcStart) * (radius + 1)
  );

  for (let i = 1; i <= 48; i++) {
    const angle =
      arcStart + (arcEnd - arcStart) * i / 48;

    roofShape.lineTo(
      Math.cos(angle) * (radius + 1),
      Math.sin(angle) * (radius + 1)
    );
  }

  roofShape.lineTo(
    18, -8
  );

  roofShape.lineTo(
    -18, -8
  );

  roofShape.closePath();

  const roofGeometry = new THREE.ShapeGeometry(roofShape);
  const roof = new THREE.Mesh(roofGeometry, materials.roof);

  roof.rotation.x = -Math.PI / 2;
  roof.position.y = totalHeight;
  roof.receiveShadow = true;
  group.add(roof);

  // ---------- MAIN ENTRANCE ----------

  addBox(
    "LibraryEntranceFrame",
    0, 0, 11,
    10, 5, 0.5,
    materials.dark
  );

  addBox(
    "LibraryEntranceGlass",
    0, 0.3, 11.3,
    8, 4.2, 0.12,
    materials.darkGlass
  );

  addBox(
    "LibraryEntranceCanopy",
    0, 5, 12,
    13, 0.5, 5,
    materials.wood
  );

  // Entrance steps
  for (let i = 0; i < 4; i++) {
    addBox(
      "LibraryEntranceStep",
      0,
      i * 0.22,
      13 + i * 0.8,
      12,
      0.22,
      1.6,
      materials.path
    );
  }

  // ---------- OUTDOOR READING AREA ----------

  addBox(
    "OutdoorReadingPlatform",
    0, 0.05, 23,
    25, 0.25, 9,
    materials.path
  );

  // Seating benches
  for (const x of [-8, 0, 8]) {
    addBox(
      "LibraryOutdoorBench",
      x, 0.7, 23,
      3, 0.3, 0.9,
      materials.wood
    );

    addBox(
      "LibraryBenchLeg",
      x - 1.1, 0.25, 23,
      0.18, 0.9, 0.7,
      materials.dark
    );

    addBox(
      "LibraryBenchLeg",
      x + 1.1, 0.25, 23,
      0.18, 0.9, 0.7,
      materials.dark
    );
  }

  // ---------- LANDSCAPING ----------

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
        1.6 * scale, 12, 10
      ),
      materials.green
    );

    crown.position.set(x, 3.2 * scale, z);
    crown.castShadow = true;
    group.add(crown);
  }

  for (const x of [-28, -22, 22, 28]) {
    addTree(x, 20, 0.9);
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
