// Green hedge campus boundary and fencing.

window.createCampusBoundary = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusBoundary";

  const materials = {
    hedge: new THREE.MeshStandardMaterial({
      color: 0x315f32,
      roughness: 1
    }),
    hedgeLight: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: 0xc4c8c0,
      roughness: 0.9
    }),
    metal: new THREE.MeshStandardMaterial({
      color: 0x46504c,
      metalness: 0.5,
      roughness: 0.6
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x82bac6,
      roughness: 0.2
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x303936
    }),
    lamp: new THREE.MeshStandardMaterial({
      color: 0xffe5a8,
      emissive: 0xffd27a,
      emissiveIntensity: 0.5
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

  // Campus boundary dimensions
  const halfSize = options.halfSize ?? 115;
  const fenceHeight = 2.5;
  const hedgeHeight = 1.8;

  // ---------- PERIMETER HEDGE ----------

  function addHedgeRow(start, end, fixed, horizontal) {
    const length = Math.abs(end - start);
    const count = Math.ceil(length / 4);

    for (let i = 0; i < count; i++) {
      const position = start + (end - start) * (i / count);

      if (horizontal) {
        addBox(
          "PerimeterHedge",
          position, 0, fixed,
          4.2, hedgeHeight, 2,
          materials.hedge
        );
      } else {
        addBox(
          "PerimeterHedge",
          fixed, 0, position,
          2, hedgeHeight, 4.2,
          materials.hedge
        );
      }
    }
  }

  // Leave a central opening on the front side for the main entrance.
  const gateWidth = 22;
  const frontZ = halfSize;

  addHedgeRow(
    -halfSize,
    -gateWidth / 2,
    frontZ,
    true
  );

  addHedgeRow(
    gateWidth / 2,
    halfSize,
    frontZ,
    true
  );

  addHedgeRow(
    -halfSize,
    halfSize,
    -halfSize,
    true
  );

  addHedgeRow(
    -halfSize,
    halfSize,
    -halfSize,
    false
  );

  addHedgeRow(
    -halfSize,
    halfSize,
    halfSize,
    false
  );

  // ---------- SECURITY FENCE ----------

  function addFencePost(x, z) {
    addBox(
      "SecurityFencePost",
      x, 0, z,
      0.16, fenceHeight, 0.16,
      materials.metal
    );
  }

  function addFencePanel(x, z, horizontal) {
    const width = 4;

    addBox(
      "SecurityFencePanel",
      x, 0.2, z,
      horizontal ? width : 0.12,
      fenceHeight,
      horizontal ? 0.12 : width,
      materials.metal
    );
  }

  function addFenceSide(start, end, fixed, horizontal, skipGate = false) {
    for (let position = start; position <= end; position += 4) {
      if (
        skipGate &&
        Math.abs(position) < gateWidth / 2 + 2
      ) {
        continue;
      }

      if (horizontal) {
        addFencePost(position, fixed);
        addFencePanel(position + 2, fixed, true);
      } else {
        addFencePost(fixed, position);
        addFencePanel(fixed, position + 2, false);
      }
    }
  }

  // Front fence with entrance gap
  addFenceSide(
    -halfSize,
    halfSize,
    frontZ - 1.2,
    true,
    true
  );

  // Remaining three sides
  addFenceSide(-halfSize, halfSize, -halfSize, true);
  addFenceSide(-halfSize, halfSize, -halfSize, false);
  addFenceSide(-halfSize, halfSize, halfSize, false);

  // ---------- SECURITY GATE ----------

  // Gate pillars
  for (const x of [-gateWidth / 2, gateWidth / 2]) {
    addBox(
      "MainSecurityGatePillar",
      x, 0, frontZ,
      1.2, 4, 1.2,
      materials.concrete
    );
  }

  // Gate frame
  addBox(
    "MainSecurityGateTop",
    0, 3.5, frontZ,
    gateWidth, 0.5, 1,
    materials.metal
  );

  // Gate panels
  for (const side of [-1, 1]) {
    addBox(
      "MainSecurityGatePanel",
      side * 5, 0.2, frontZ,
      9, 2.6, 0.25,
      materials.metal
    );
  }

  // ---------- SECURITY CABIN ----------

  function createSecurityCabin(x, z) {
    addBox(
      "BoundarySecurityCabin",
      x, 0, z,
      7, 3.5, 6,
      materials.concrete
    );

    addBox(
      "BoundaryCabinWindow",
      x, 1, z + 3.05,
      5, 1.5, 0.12,
      materials.glass
    );

    addBox(
      "BoundaryCabinRoof",
      x, 3.5, z,
      8, 0.4, 7,
      materials.dark
    );
  }

  createSecurityCabin(-16, frontZ - 9);
  createSecurityCabin(16, frontZ - 9);

  // ---------- MAINTENANCE GATES ----------

  function createMaintenanceGate(x, z) {
    addBox(
      "MaintenanceGatePillar",
      x - 3, 0, z,
      0.8, 3, 0.8,
      materials.concrete
    );

    addBox(
      "MaintenanceGatePillar",
      x + 3, 0, z,
      0.8, 3, 0.8,
      materials.concrete
    );

    addBox(
      "MaintenanceGatePanel",
      x, 0.2, z,
      5.5, 2.2, 0.2,
      materials.metal
    );
  }

  createMaintenanceGate(-halfSize, 0);
  createMaintenanceGate(halfSize, 0);

  // ---------- CCTV CAMERA PROPS ----------

  function addCamera(x, z, direction = 1) {
    addBox(
      "CCTVMount",
      x, 3.2, z,
      0.15, 0.15, 0.8,
      materials.metal
    );

    const camera = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.35, 0.4),
      materials.dark
    );

    camera.name = "CCTVCamera";
    camera.position.set(x, 3.5, z + direction * 0.4);
    camera.rotation.y = direction === 1 ? 0 : Math.PI;
    group.add(camera);
  }

  for (const x of [-90, -45, 0, 45, 90]) {
    addCamera(x, frontZ - 2, -1);
    addCamera(x, -halfSize + 2, 1);
  }

  // ---------- PERIMETER LIGHTING ----------

  function addBoundaryLight(x, z) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.17, 5, 8),
      materials.metal
    );

    pole.position.set(x, 2.5, z);
    group.add(pole);

    const light = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 10, 8),
      materials.lamp
    );

    light.position.set(x, 5.1, z);
    group.add(light);
  }

  for (let position = -100; position <= 100; position += 25) {
    addBoundaryLight(position, frontZ - 4);
    addBoundaryLight(position, -halfSize + 4);
    addBoundaryLight(-halfSize + 4, position);
    addBoundaryLight(halfSize - 4, position);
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
