
window.createCampusLake = function (scene, options = {}) {
  const group = new THREE.Group();
  group.name = "CampusLake";

  // =====================================
  // LAKE MATERIALS
  // =====================================

  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x35b9cb,
    roughness: 0.22,
    metalness: 0.18,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide
  });

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xc6c7b8,
    roughness: 0.9
  });

  // =====================================
  // HELPER: CREATE CLOSED CURVED SHAPE
  // =====================================

  function createLakeShape() {
    const shape = new THREE.Shape();

    shape.moveTo(-35, -8);

    shape.bezierCurveTo(
      -38, -22,
      -22, -28,
      -8, -27
    );

    shape.bezierCurveTo(
      8, -29,
      22, -22,
      32, -12
    );

    shape.bezierCurveTo(
      42, -2,
      37, 14,
      25, 22
    );

    shape.bezierCurveTo(
      12, 31,
      -7, 29,
      -20, 22
    );

    shape.bezierCurveTo(
      -35, 16,
      -43, 5,
      -35, -8
    );

    return shape;
  }

  // =====================================
  // MAIN LAKE
  // =====================================

  const lakeShape = createLakeShape();

  const lakeGeometry = new THREE.ShapeGeometry(
    lakeShape,
    48
  );

  const lake = new THREE.Mesh(
    lakeGeometry,
    waterMaterial
  );

  lake.name = "MainTurquoiseLake";
  lake.rotation.x = -Math.PI / 2;
  lake.position.y = 1.1;
  lake.receiveShadow = true;

  group.add(lake);

  // =====================================
  // CONNECTING CHANNELS
  // =====================================

  function addChannel(name, points, width) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, 1.1, z))
    );

    const geometry = new THREE.TubeGeometry(
      curve,
      48,
      width / 2,
      12,
      false
    );

    // Use a flat horizontal channel surface.
    geometry.dispose();

    const channelShape = new THREE.Shape();

    const first = points[0];
    channelShape.moveTo(first[0] - width / 2, first[1]);

    // Create a clean polygonal channel footprint.
    const left = [];
    const right = [];

    for (let i = 0; i < points.length; i++) {
      const previous = points[Math.max(0, i - 1)];
      const next = points[Math.min(points.length - 1, i + 1)];

      const dx = next[0] - previous[0];
      const dz = next[1] - previous[1];

      const length = Math.sqrt(dx * dx + dz * dz) || 1;

      const nx = -dz / length;
      const nz = dx / length;

      left.push([
        points[i][0] + nx * width / 2,
        points[i][1] + nz * width / 2
      ]);

      right.push([
        points[i][0] - nx * width / 2,
        points[i][1] - nz * width / 2
      ]);
    }

    channelShape.moveTo(left[0][0], left[0][1]);

    for (let i = 1; i < left.length; i++) {
      channelShape.lineTo(left[i][0], left[i][1]);
    }

    for (let i = right.length - 1; i >= 0; i--) {
      channelShape.lineTo(right[i][0], right[i][1]);
    }

    channelShape.closePath();

    const channelGeometry = new THREE.ShapeGeometry(
      channelShape,
      24
    );

    const channel = new THREE.Mesh(
      channelGeometry,
      waterMaterial
    );

    channel.name = name;
    channel.rotation.x = -Math.PI / 2;
    channel.position.y = 1.11;
    channel.receiveShadow = true;

    group.add(channel);
  }

  // North channel
  addChannel(
    "NorthLakeChannel",
    [
      [-12, -22],
      [-18, -34],
      [-25, -46],
      [-31, -60]
    ],
    12
  );

  // West channel
  addChannel(
    "WestLakeChannel",
    [
      [-34, -4],
      [-45, -6],
      [-57, -12],
      [-70, -18]
    ],
    12
  );

  // East channel
  addChannel(
    "EastLakeChannel",
    [
      [31, 5],
      [43, 5],
      [55, 2],
      [69, -2]
    ],
    12
  );

  // South channel
  addChannel(
    "SouthLakeChannel",
    [
      [-4, 24],
      [-3, 35],
      [1, 45],
      [5, 55]
    ],
    12
  );

  // =====================================
  // SHORELINE EDGE
  // =====================================

  const shorelinePoints = lakeShape.getPoints(100).map(
    point => new THREE.Vector3(point.x, 1.08, point.y)
  );

  const shorelineCurve = new THREE.CatmullRomCurve3(
    shorelinePoints,
    true
  );

  const shorelineGeometry = new THREE.TubeGeometry(
    shorelineCurve,
    160,
    0.28,
    8,
    true
  );

  const shoreline = new THREE.Mesh(
    shorelineGeometry,
    edgeMaterial
  );

  shoreline.name = "LakeStoneShoreline";
  group.add(shoreline);

  // =====================================
  // POSITION
  // =====================================

  group.position.set(
    options.x ?? -15,
    options.y ?? 0,
    options.z ?? -15
  );

  scene.add(group);

  // =====================================
  // RETURN CONTROLS
  // =====================================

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

      waterMaterial.dispose();
      edgeMaterial.dispose();
    }
  };
};
