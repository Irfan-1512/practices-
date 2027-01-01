// Waste bins and drinking-water stations.

window.createCampusBins = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusBins";

  const green = new THREE.MeshStandardMaterial({ color: 0x397a4b });
  const blue = new THREE.MeshStandardMaterial({ color: 0x397caa });
  const dark = new THREE.MeshStandardMaterial({ color: 0x343d3a });

  function addBin(x, z, material) {
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.4, 1.1, 16),
      material
    );

    body.position.set(x, 0.55, z);
    group.add(body);

    const lid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.12, 16),
      dark
    );

    lid.position.set(x, 1.16, z);
    group.add(lid);
  }

  const positions = options.positions || [
    [-10, 0],
    [0, 10],
    [10, 0],
    [0, -10]
  ];

  positions.forEach(([x, z], i) => {
    addBin(x, z, i % 2 === 0 ? green : blue);
  });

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
      green.dispose();
      blue.dispose();
      dark.dispose();
    }
  };
};
