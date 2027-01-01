// Campus and garden lighting.

window.createCampusLighting = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusLighting";

  const materials = {
    pole: new THREE.MeshStandardMaterial({
      color: 0x414b48,
      metalness: 0.5,
      roughness: 0.6
    }),
    warmLight: new THREE.MeshStandardMaterial({
      color: 0xffe1a1,
      emissive: 0xffc66e,
      emissiveIntensity: 1.2
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0xffe9ba,
      emissive: 0xffd58a,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.9
    }),
    stone: new THREE.MeshStandardMaterial({
      color: 0x777e78,
      roughness: 0.9
    })
  };

  function addBox(name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );

    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    group.add(mesh);
    return mesh;
  }

  // ---------- ROAD STREETLIGHTS ----------

  function addStreetlight(x, z, height = 8) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, height, 10),
      materials.pole
    );

    pole.position.set(x, height / 2, z);
    group.add(pole);

    addBox(
      "StreetlightArm",
      x + 0.7, height - 0.8, z,
      1.5, 0.12, 0.12,
      materials.pole
    );

    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 12, 10),
      materials.glass
    );

    lamp.position.set(x + 1.4, height - 0.9, z);
    group.add(lamp);

    const light = new THREE.PointLight(0xffd69a, 1.5, 22, 2);
    light.position.copy(lamp.position);
    group.add(light);
  }

  for (let z = -85; z <= 85; z += 25) {
    addStreetlight(-14, z);
    addStreetlight(14, z);
  }

  for (let x = -85; x <= 85; x += 25) {
    addStreetlight(x, -14);
    addStreetlight(x, 14);
  }

  // ---------- GARDEN BOLLARD LIGHTS ----------

  function addBollard(x, z) {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 1.1, 12),
      materials.pole
    );

    base.position.set(x, 0.55, z);
    group.add(base);

    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.18, 12),
      materials.glass
    );

    top.position.set(x, 1.15, z);
    group.add(top);

    const light = new THREE.PointLight(0xffd99d, 0.45, 7, 2);
    light.position.set(x, 1.4, z);
    group.add(light);
  }

  // Central pedestrian paths
  for (let z = -65; z <= 65; z += 12) {
    addBollard(-12, z);
    addBollard(12, z);
  }

  for (let x = -65; x <= 65; x += 12) {
    addBollard(x, -12);
    addBollard(x, 12);
  }

  // ---------- BUILDING FACADE LIGHTS ----------

  function addFacadeLights(x, z, width, floors = 3) {
    for (let floor = 0; floor < floors; floor++) {
      for (let position = -width / 2; position <= width / 2; position += 8) {
        const light = new THREE.PointLight(
          0xffd7a0,
          0.6,
          10,
          2
        );

        light.position.set(
          x + position,
          floor * 4 + 3,
          z
        );

        group.add(light);
      }
    }
  }

  // Suggested facade-light positions.
  // Adjust these to match the final building layout.
  addFacadeLights(-55, -35, 25, 3);
  addFacadeLights(45, -35, 25, 3);
  addFacadeLights(-45, 35, 25, 4);
  addFacadeLights(45, 35, 25, 4);

  // ---------- LAKE SURROUNDING LIGHTS ----------

  function addLakeLight(x, z) {
    const bollard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 1, 10),
      materials.pole
    );

    bollard.position.set(x, 0.5, z);
    group.add(bollard);

    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 12, 10),
      materials.glass
    );

    lamp.position.set(x, 1.1, z);
    group.add(lamp);

    const light = new THREE.PointLight(
      0x9edcf0,
      0.65,
      9,
      2
    );

    light.position.set(x, 1.3, z);
    group.add(light);
  }

  const lakePositions = [
    [-40, -15], [-35, 15],
    [40, -15], [35, 15],
    [-20, -30], [20, -30],
    [-20, 30], [20, 30]
  ];

  lakePositions.forEach(([x, z]) => addLakeLight(x, z));

  // ---------- MAIN ENTRANCE LIGHTING ----------

  function addEntranceLight(x, z) {
    const light = new THREE.PointLight(
      0xffd69a,
      2,
      25,
      2
    );

    light.position.set(x, 7, z);
    group.add(light);

    const fixture = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 12, 10),
      materials.glass
    );

    fixture.position.copy(light.position);
    group.add(fixture);
  }

  addEntranceLight(-10, 100);
  addEntranceLight(10, 100);
  addEntranceLight(0, 100);

  // ---------- PARKING LIGHTS ----------

  for (let x = -35; x <= 35; x += 20) {
    for (let z of [-20, 20]) {
      addStreetlight(x, z, 6);
    }
  }

  // ---------- PERIMETER LIGHTS ----------

  for (let position = -100; position <= 100; position += 35) {
    addStreetlight(position, -110, 5);
    addStreetlight(position, 110, 5);
    addStreetlight(-110, position, 5);
    addStreetlight(110, position, 5);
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
        if (object.isMesh) object.geometry.dispose();
      });

      Object.values(materials).forEach(material => {
        material.dispose();
      });
    }
  };
};
