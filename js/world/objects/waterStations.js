
window.createCampusWaterStations = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusWaterStations";

  const concrete = new THREE.MeshStandardMaterial({ color: 0xd5d8d2 });
  const blue = new THREE.MeshStandardMaterial({
    color: 0x6baec2,
    metalness: 0.25,
    roughness: 0.3
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x46504c });

  function addStation(x, z) {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 2.2, 1.2),
      concrete
    );

    body.position.set(x, 1.1, z);
    group.add(body);

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.2, 1.4),
      dark
    );

    top.position.set(x, 2.2, z);
    group.add(top);

    const dispenser = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.5, 0.15),
      blue
    );

    dispenser.position.set(x, 1.6, z + 0.65);
    group.add(dispenser);

    const tap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8),
      dark
    );

    tap.rotation.x = Math.PI / 2;
    tap.position.set(x, 1.45, z + 0.8);
    group.add(tap);
  }

  const positions = options.positions || [
    [-15, 0],
    [15, 0]
  ];

  positions.forEach(([x, z]) => addStation(x, z));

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
      concrete.dispose();
      blue.dispose();
      dark.dispose();
    }
  };
};
