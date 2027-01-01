// Campus sculptures.

window.createCampusSculptures = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusSculptures";

  const stone = new THREE.MeshStandardMaterial({
    color: 0x858b84,
    roughness: 0.65,
    metalness: 0.25
  });

  const dark = new THREE.MeshStandardMaterial({
    color: 0x45504a,
    metalness: 0.65,
    roughness: 0.35
  });

  function addSculpture(x, z, type = 0) {
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.3, 1.2, 24),
      stone
    );
    pedestal.position.set(x, 0.6, z);
    group.add(pedestal);

    let sculpture;

    if (type === 0) {
      sculpture = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1, 0.3, 100, 12),
        dark
      );
    } else if (type === 1) {
      sculpture = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.5, 0),
        dark
      );
    } else {
      sculpture = new THREE.Mesh(
        new THREE.TorusGeometry(1.2, 0.25, 16, 48),
        dark
      );
    }

    sculpture.position.set(x, 2.3, z);
    sculpture.castShadow = true;
    group.add(sculpture);
  }

  const positions = options.positions || [
    [-15, 0, 0],
    [0, 15, 1],
    [15, 0, 2]
  ];

  positions.forEach(([x, z, type]) => addSculpture(x, z, type));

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
      dark.dispose();
    }
  };
};
