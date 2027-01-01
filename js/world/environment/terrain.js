
window.createCampusTerrain = function (scene) {
  const THREE = window.THREE;

  const geometry = new THREE.PlaneGeometry(240, 240, 160, 160);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.attributes.position;

  function hill(x, z, cx, cz, radius, height) {
    const dx = x - cx;
    const dz = z - cz;

    return height * Math.exp(
      -(dx * dx + dz * dz) / (radius * radius)
    );
  }

  function getHeightAt(x, z) {
    return 2 * (
      hill(x, z, -55, -35, 65, 8) +
      hill(x, z, 50, 35, 70, 7) +
      hill(x, z, 10, -75, 55, 5) +
      Math.sin(x * 0.018) * Math.cos(z * 0.018) * 0.35
    );
  }

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);

    positions.setY(i, getHeightAt(x, z));
  }

  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: 0x527f3c,
    roughness: 1,
    metalness: 0,
    side: THREE.DoubleSide
  });

  const ground = new THREE.Mesh(geometry, material);

  ground.name = "CampusGround";
  ground.receiveShadow = true;

  scene.add(ground);

  return {
    ground,
    getHeightAt,

    dispose() {
      scene.remove(ground);
      geometry.dispose();
      material.dispose();
    }
  };
};
