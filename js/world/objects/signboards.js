// Directional and information signboards.

window.createCampusSignboards = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusSignboards";

  const green = new THREE.MeshStandardMaterial({ color: 0x315f32 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f0e8 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x555e5b });

  function addSign(x, z) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 2.8, 8),
      metal
    );

    post.position.set(x, 1.4, z);
    group.add(post);

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 1.4, 0.2),
      green
    );

    board.position.set(x, 2.6, z);
    group.add(board);

    // Blank panel for later text labels
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(4.1, 1.05, 0.04),
      white
    );

    panel.position.set(x, 2.6, z + 0.12);
    group.add(panel);
  }

  const positions = options.positions || [
    [-15, 0],
    [0, 15],
    [15, 0]
  ];

  positions.forEach(([x, z]) => addSign(x, z));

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
      white.dispose();
      metal.dispose();
    }
  };
};
