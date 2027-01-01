// Garden pergolas and shaded seating.

window.createCampusPergolas = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusPergolas";

  const wood = new THREE.MeshStandardMaterial({ color: 0x896746 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x46504c });

  function addBox(name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.castShadow = true;
    group.add(mesh);
  }

  function addPergola(x, z, scale = 1) {
    const width = 10 * scale;
    const depth = 7 * scale;
    const height = 3.8 * scale;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(
          "PergolaPost",
          x + sx * width / 2,
          0,
          z + sz * depth / 2,
          0.35 * scale,
          height,
          0.35 * scale,
          dark
        );
      }
    }

    addBox(
      "PergolaTopBeam",
      x, height,
      z,
      width + 0.5 * scale,
      0.3 * scale,
      depth + 0.5 * scale,
      wood
    );

    for (let i = -4; i <= 4; i++) {
      addBox(
        "PergolaRoofSlat",
        x + i * scale,
        height + 0.35 * scale,
        z,
        0.18 * scale,
        0.15 * scale,
        depth,
        wood
      );
    }

    addBox(
      "PergolaBench",
      x,
      0.5 * scale,
      z,
      width * 0.65,
      0.4 * scale,
      0.9 * scale,
      wood
    );
  }

  const positions = options.positions || [
    [-15, 0, 1],
    [15, 0, 1]
  ];

  positions.forEach(([x, z, scale]) => addPergola(x, z, scale));

  group.position.set(options.x ?? 0, options.y ?? 0, options.z ?? 0);
  scene.add(group);

  return {
    group,
    setPosition(x, y, z) {
      group.position.set(x, y, z);
    },
    dispose() {
      scene.remove(group);
      group.traverse(o => {
        if (o.isMesh) o.geometry.dispose();
      });
      wood.dispose();
      dark.dispose();
    }
  };
};
