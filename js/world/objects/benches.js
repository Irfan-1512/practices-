// Campus benches.

window.createCampusBenches = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusBenches";

  const wood = new THREE.MeshStandardMaterial({ color: 0x896746 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x46504c });

  function addBox(name, x, y, z, w, h, d, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material
    );
    mesh.name = name;
    mesh.position.set(x, y + h / 2, z);
    mesh.castShadow = true;
    group.add(mesh);
  }

  function addBench(x, z) {
    // Seat
    addBox("BenchSeat", x, 0.55, z, 3, 0.18, 0.9, wood);

    // Backrest
    addBox("BenchBack", x, 0.75, z - 0.4, 3, 0.85, 0.15, wood);

    // Legs
    for (const side of [-1, 1]) {
      addBox("BenchLeg", x + side * 1.15, 0, z, 0.15, 0.55, 0.75, metal);
    }
  }

  const positions = options.positions || [
    [-10, 0],
    [10, 0],
    [0, 10],
    [0, -10]
  ];

  positions.forEach(([x, z]) => addBench(x, z));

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
      group.traverse(o => {
        if (o.isMesh) o.geometry.dispose();
      });
      wood.dispose();
      metal.dispose();
    }
  };
};
