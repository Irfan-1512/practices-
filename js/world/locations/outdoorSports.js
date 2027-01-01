// Outdoor multi-sport grounds.

window.createOutdoorSports = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "OutdoorSportsComplex";

  const materials = {
    grass: new THREE.MeshStandardMaterial({
      color: 0x477c3b,
      roughness: 1
    }),
    track: new THREE.MeshStandardMaterial({
      color: 0x9b5546,
      roughness: 1
    }),
    white: new THREE.MeshStandardMaterial({
      color: 0xffffff
    }),
    court: new THREE.MeshStandardMaterial({
      color: 0x397d9c,
      roughness: 0.9
    }),
    dark: new THREE.MeshStandardMaterial({
      color: 0x343d3a
    }),
    metal: new THREE.MeshStandardMaterial({
      color: 0x747d7c,
      metalness: 0.5,
      roughness: 0.6
    }),
    green: new THREE.MeshStandardMaterial({
      color: 0x527f3c,
      roughness: 1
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

  // ---------- FOOTBALL GROUND ----------

  addBox(
    "FootballGround",
    0, 0, 0,
    72, 0.15, 46,
    materials.grass
  );

  // Football field markings
  addBox("FootballFrontLine", 0, 0.09, 23, 72, 0.04, 0.15, materials.white);
  addBox("FootballBackLine", 0, 0.09, -23, 72, 0.04, 0.15, materials.white);
  addBox("FootballLeftLine", -36, 0.09, 0, 0.15, 0.04, 46, materials.white);
  addBox("FootballRightLine", 36, 0.09, 0, 0.15, 0.04, 46, materials.white);
  addBox("FootballCentreLine", 0, 0.09, 0, 0.15, 0.04, 46, materials.white);

  // Centre circle
  const circle = new THREE.Mesh(
    new THREE.RingGeometry(7.2, 7.4, 48),
    materials.white
  );

  circle.rotation.x = -Math.PI / 2;
  circle.position.y = 0.1;
  group.add(circle);

  // ---------- RUNNING TRACK ----------

  const track = new THREE.Mesh(
    new THREE.RingGeometry(40, 48, 96),
    materials.track
  );

  track.rotation.x = -Math.PI / 2;
  track.position.y = 0.02;
  track.scale.set(1.25, 0.9, 1);
  group.add(track);

  // ---------- BASKETBALL COURT ----------

  addBox(
    "OutdoorBasketballCourt",
    65, 0.05, 0,
    30, 0.12, 18,
    materials.court
  );

  // Basketball court boundaries
  addBox("BasketballFrontLine", 65, 0.13, 9, 30, 0.04, 0.12, materials.white);
  addBox("BasketballBackLine", 65, 0.13, -9, 30, 0.04, 0.12, materials.white);
  addBox("BasketballSideLine", 50, 0.13, 0, 0.12, 0.04, 18, materials.white);
  addBox("BasketballSideLine", 80, 0.13, 0, 0.12, 0.04, 18, materials.white);

  // Basketball hoops
  function addBasketballHoop(x, z) {
    addBox(
      "BasketballHoopPost",
      x, 0, z,
      0.2, 3.2, 0.2,
      materials.dark
    );

    addBox(
      "BasketballBackboard",
      x, 3, z - 0.6,
      1.8, 1.1, 0.15,
      materials.white
    );

    addBox(
      "BasketballRim",
      x, 2.5, z - 1,
      0.9, 0.08, 0.08,
      materials.metal
    );
  }

  addBasketballHoop(65, -8);
  addBasketballHoop(65, 8);

  // ---------- VOLLEYBALL COURT ----------

  addBox(
    "VolleyballCourt",
    65, 0.05, 35,
    24, 0.12, 14,
    materials.court
  );

  // Net supports
  for (const x of [53, 77]) {
    addBox(
      "VolleyballNetPost",
      x, 0, 35,
      0.18, 2.6, 0.18,
      materials.dark
    );
  }

  addBox(
    "VolleyballNet",
    65, 1.1, 35,
    24, 1.1, 0.1,
    materials.white
  );

  // ---------- GOALS ----------

  function addGoal(z) {
    addBox(
      "FootballGoalPost",
      0, 0, z,
      8, 2.8, 0.18,
      materials.white
    );
  }

  addGoal(-24);
  addGoal(24);

  // ---------- FLOODLIGHT TOWERS ----------

  function addFloodlight(x, z) {
    addBox(
      "FloodlightPole",
      x, 0, z,
      0.3, 16, 0.3,
      materials.metal
    );

    addBox(
      "FloodlightPanel",
      x, 15.5, z,
      2, 0.5, 0.5,
      materials.white
    );
  }

  addFloodlight(-45, -30);
  addFloodlight(45, -30);
  addFloodlight(-45, 30);
  addFloodlight(45, 30);

  // ---------- SPECTATOR SEATING ----------

  for (let row = 0; row < 4; row++) {
    addBox(
      "OutdoorSpectatorBench",
      -48 - row * 0.8,
      row * 0.55,
      0,
      5,
      0.45,
      22,
      materials.dark
    );
  }

  // ---------- LANDSCAPING ----------

  function addTree(x, z) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.35, 2.2, 8),
      materials.dark
    );

    trunk.position.set(x, 1.1, z);
    group.add(trunk);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 12, 10),
      materials.green
    );

    crown.position.set(x, 3, z);
    group.add(crown);
  }

  addTree(-55, -45);
  addTree(-55, 45);
  addTree(90, -45);
  addTree(90, 45);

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
