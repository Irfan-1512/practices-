// Decorative fountains and water features.

window.createCampusFountains = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusFountains";

  const stone = new THREE.MeshStandardMaterial({ color: 0x92958e });
  const water = new THREE.MeshStandardMaterial({
    color: 0x5ab5cc,
    roughness: 0.2,
    metalness: 0.2
  });

  function addCylinder(name, x, y, z, radius, height, material) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 40),
      material
    );
    mesh.name = name;
    mesh.position.set(x, y + height / 2, z);
    mesh.castShadow = true;
    group.add(mesh);
  }

  function addFountain(x, z, scale = 1) {
    addCylinder("FountainBase", x, 0, z, 5 * scale, 0.6 * scale, stone);
    addCylinder("FountainWater", x, 0.62 * scale, z, 4.4 * scale, 0.12 * scale, water);
    addCylinder("FountainColumn", x, 0.74 * scale, z, 0.55 * scale, 2 * scale, stone);
    addCylinder("FountainBowl", x, 2.7 * scale, z, 1.8 * scale, 0.25 * scale, stone);
    addCylinder("FountainTopWater", x, 2.95 * scale, z, 1.4 * scale, 0.08 * scale, water);
  }

  const positions = options.positions || [
    [0, 0, 1],
    [20, 20, 0.7]
  ];

  positions.forEach(([x, z, scale]) => addFountain(x, z, scale));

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
      stone.dispose();
      water.dispose();
    }
  };
};
