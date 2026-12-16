import * as THREE from 'three';

const INK_COLOR = 0x17222d;
const edgeMat = new THREE.LineBasicMaterial({
  color: INK_COLOR,
  transparent: true,
  opacity: 0.75,
});

// Crisp 3-step toon gradient for cel-shaded aesthetic
let cachedGradientMap = null;
export function getToonGradient() {
  if (cachedGradientMap) return cachedGradientMap;
  const colors = new Uint8Array([145, 210, 255]);
  const tex = new THREE.DataTexture(colors, 3, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  cachedGradientMap = tex;
  return tex;
}

export function toonMat(hex, extra = {}) {
  return new THREE.MeshToonMaterial({
    color: hex,
    gradientMap: getToonGradient(),
    ...extra,
  });
}

export function addOutline(mesh, thresholdAngle = 24) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const line = new THREE.LineSegments(edges, edgeMat);
  mesh.add(line);
  return mesh;
}

function makeBox(w, h, d, color, outline = true) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, toonMat(color));
  if (outline) addOutline(mesh, 20);
  return mesh;
}

function makeCyl(rt, rb, h, seg, color, outline = true) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, seg);
  const mesh = new THREE.Mesh(geo, toonMat(color));
  if (outline) addOutline(mesh, 28);
  return mesh;
}

function createTree(x, y, z, leafColor = 0x4b9448, scale = 1) {
  const g = new THREE.Group();
  const trunk = makeCyl(0.22 * scale, 0.34 * scale, 1.8 * scale, 7, 0x7a5138, false);
  trunk.position.y = 0.9 * scale;
  g.add(trunk);

  const canopy = new THREE.Group();
  const c1 = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.25 * scale, 0),
    toonMat(leafColor)
  );
  c1.position.y = 2.35 * scale;
  addOutline(c1, 32);
  canopy.add(c1);

  const c2 = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.9 * scale, 0),
    toonMat(leafColor)
  );
  c2.position.set(0.65 * scale, 2.0 * scale, 0.35 * scale);
  addOutline(c2, 32);
  canopy.add(c2);

  canopy.userData.isSwayer = true;
  g.add(canopy);
  g.position.set(x, y, z);
  return g;
}

function createLamp(x, y, z) {
  const g = new THREE.Group();
  const post = makeCyl(0.06, 0.08, 2.0, 6, 0x24303a, false);
  post.position.y = 1.0;
  g.add(post);

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe484 })
  );
  bulb.position.y = 2.1;
  g.add(bulb);
  g.position.set(x, y, z);
  return g;
}

function createDock(x, z, rotY = 0, length = 4.6) {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const px = i % 2 === 0 ? -0.75 : 0.75;
    const pz = i < 2 ? 0.9 : length - 0.5;
    const pil = makeCyl(0.11, 0.11, 1.5, 6, 0x6e472b, true);
    pil.position.set(px, 0.3, pz);
    g.add(pil);
  }
  const plankCount = Math.floor(length / 0.55);
  for (let p = 0; p < plankCount; p++) {
    const plank = makeBox(1.85, 0.14, 0.46, 0x9b6b43, true);
    plank.position.set(0, 0.65, 0.35 + p * 0.55);
    g.add(plank);
  }
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function createBeachAndTerraces(radius = 8.5, hillColor = 0x69b35c, tiers = 3) {
  const g = new THREE.Group();

  // Outer turquoise shallow lagoon glow
  const lagoonGeo = new THREE.CylinderGeometry(radius * 1.42, radius * 1.48, 0.1, 36);
  const lagoonMat = new THREE.MeshBasicMaterial({
    color: 0x63cad6,
    transparent: true,
    opacity: 0.48,
  });
  const lagoon = new THREE.Mesh(lagoonGeo, lagoonMat);
  lagoon.position.y = 0.03;
  g.add(lagoon);

  // Two pulsing concentric white contour foam rings
  for (let r = 0; r < 2; r++) {
    const inner = radius * (1.14 + r * 0.16);
    const foamGeo = new THREE.RingGeometry(inner, inner + 0.35, 40);
    foamGeo.rotateX(-Math.PI / 2);
    const foam = new THREE.Mesh(
      foamGeo,
      new THREE.MeshBasicMaterial({
        color: 0xeaf9fe,
        transparent: true,
        opacity: r === 0 ? 0.85 : 0.52,
      })
    );
    foam.position.y = 0.07 + r * 0.01;
    foam.userData.isFoamRing = true;
    foam.userData.phase = r * 1.6;
    g.add(foam);
  }

  // Sandy beach shelf
  const sand = makeCyl(radius * 0.96, radius * 1.06, 0.9, 28, 0xead6b2, true);
  sand.position.y = 0.35;
  g.add(sand);

  // Stepped lush hill terraces
  let topY = 0.8;
  let currentR = radius * 0.78;
  for (let i = 0; i < tiers; i++) {
    const tierH = 0.82;
    const shadeOffset = i === 0 ? 0 : i === 1 ? 0x080a08 : 0x101410;
    const cyl = makeCyl(currentR * 0.9, currentR, tierH, 24, hillColor + shadeOffset, true);
    cyl.position.y = topY + tierH * 0.5;
    g.add(cyl);
    topY += tierH;
    currentR *= 0.84;
  }

  return { group: g, topY, topRadius: currentR };
}

/**
 * Giant 3D Yellow Wooden Pencil (Pencilhop-style landmark roof prop)
 */
function createGiantPencil(length = 6.2) {
  const g = new THREE.Group();
  const body = makeCyl(0.48, 0.48, length, 6, 0xf6c945, true);
  body.rotation.z = Math.PI / 2;
  g.add(body);

  const ferrule = makeCyl(0.5, 0.5, 0.55, 8, 0xcad4dc, true);
  ferrule.rotation.z = Math.PI / 2;
  ferrule.position.x = length * 0.5 + 0.25;
  g.add(ferrule);

  const eraser = makeCyl(0.47, 0.47, 0.65, 8, 0xe87b8b, true);
  eraser.rotation.z = Math.PI / 2;
  eraser.position.x = length * 0.5 + 0.82;
  g.add(eraser);

  const woodCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.48, 1.1, 6),
    toonMat(0xebd2b0)
  );
  woodCone.rotation.z = Math.PI / 2;
  woodCone.position.x = -length * 0.5 - 0.55;
  addOutline(woodCone, 26);
  g.add(woodCone);

  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.42, 6),
    toonMat(0x1e2832)
  );
  tip.rotation.z = Math.PI / 2;
  tip.position.x = -length * 0.5 - 0.95;
  g.add(tip);

  return g;
}

/**
 * [00] Hero Island: Makerfern-inspired terraced green island with 2-story cottage, pier & smoke puffs
 */
function buildHeroCottageIsland() {
  const { group, topY } = createBeachAndTerraces(9.8, 0x67b35b, 3);

  for (let s = 0; s < 6; s++) {
    const step = makeBox(1.7, 0.25, 0.7, 0xd4ccb8, true);
    step.position.set(0.3, topY - s * 0.42, 4.9 + s * 0.65);
    group.add(step);
  }

  group.add(createDock(1.2, 8.2, 0.15, 4.8));

  const rowboat = makeBox(1.8, 0.45, 0.95, 0xc9d2d6, true);
  rowboat.position.set(-4.8, 0.62, 6.2);
  rowboat.rotation.y = 0.4;
  rowboat.userData.isBobber = true;
  group.add(rowboat);

  for (let f = -3; f <= 3; f++) {
    if (f === 0) continue;
    const post = makeBox(0.14, 0.65, 0.14, 0xf2ede0, true);
    post.position.set(f * 1.15, topY + 0.32, 3.8 - Math.abs(f) * 0.2);
    group.add(post);
  }

  const base = makeBox(5.8, 3.3, 4.4, 0xf2ead7, true);
  base.position.set(0, topY + 1.65, -0.4);
  group.add(base);

  const roofGeo = new THREE.ConeGeometry(4.4, 2.6, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, toonMat(0x234c3a));
  addOutline(roof, 24);
  roof.scale.set(1.08, 1, 0.85);
  roof.position.set(0, topY + 4.55, -0.4);
  group.add(roof);

  const dormer = makeBox(1.6, 1.3, 1.6, 0xf2ead7, true);
  dormer.position.set(0, topY + 3.6, 1.4);
  group.add(dormer);

  const chimney = makeBox(0.7, 2.2, 0.7, 0x9b4733, true);
  chimney.position.set(2.0, topY + 4.7, -0.8);
  group.add(chimney);

  // Rising animated cozy chimney smoke puffs
  for (let p = 0; p < 3; p++) {
    const puff = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.32 + p * 0.08, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })
    );
    puff.position.set(2.0, topY + 6.1 + p * 0.85, -0.8);
    puff.userData.isPuff = true;
    puff.userData.baseY = topY + 6.0;
    puff.userData.phase = p * 2.1;
    group.add(puff);
  }

  const door = makeBox(1.05, 1.9, 0.16, 0xb84b2e, true);
  door.position.set(0, topY + 0.95, 1.85);
  group.add(door);

  [
    [-1.7, topY + 1.9, 1.85],
    [1.7, topY + 1.9, 1.85],
    [0, topY + 3.65, 2.22],
  ].forEach(([wx, wy, wz]) => {
    const win = makeBox(0.85, 0.85, 0.14, 0xffe082, true);
    win.position.set(wx, wy, wz);
    group.add(win);
  });

  group.add(createTree(-3.9, topY, -1.5, 0x458b45, 1.15));
  group.add(createTree(3.8, topY - 0.6, 1.6, 0x55a152, 0.95));
  group.add(createLamp(-2.5, topY, 3.2));
  group.add(createLamp(2.8, topY - 0.8, 4.3));
  return group;
}

/**
 * [01] Festify: Vibrant red workshop + orbiting colorful party lanterns & spinning spotlight cones
 */
function buildRedWorkshopIsland() {
  const { group, topY } = createBeachAndTerraces(8.2, 0x73bc64, 2);

  const hall = makeBox(4.4, 3.4, 3.8, 0xd44b33, true);
  hall.position.set(-0.3, topY + 1.7, -0.2);
  group.add(hall);

  const roofTrim = makeBox(4.7, 0.35, 4.1, 0x202c36, true);
  roofTrim.position.set(-0.3, topY + 3.55, -0.2);
  group.add(roofTrim);

  [-1.2, 0.7].forEach((sx) => {
    const stack = makeCyl(0.28, 0.34, 1.9, 8, 0x23303a, true);
    stack.position.set(sx, topY + 4.5, -0.7);
    group.add(stack);
  });

  const marquee = makeBox(2.4, 1.2, 0.18, 0xffd76a, true);
  marquee.position.set(-0.3, topY + 1.8, 1.72);
  group.add(marquee);

  // Orbiting 3D festival balloons & rotating light star overhead
  const orbitRing = new THREE.Group();
  orbitRing.position.set(-0.2, topY + 5.1, 0);
  orbitRing.userData.isRotator = true;
  const balloonColors = [0xff6b8b, 0xffe066, 0x52d6e8, 0xff9f43, 0xb88cff];
  balloonColors.forEach((col, i) => {
    const a = (i / balloonColors.length) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 10), toonMat(col));
    b.position.set(Math.cos(a) * 2.8, Math.sin(a * 2) * 0.4, Math.sin(a) * 2.8);
    addOutline(b, 28);
    orbitRing.add(b);
  });
  group.add(orbitRing);

  const pole = makeCyl(0.08, 0.08, 1.8, 6, 0x3b4852, false);
  pole.position.set(2.9, topY + 0.9, 1.4);
  group.add(pole);

  const umb = new THREE.Mesh(
    new THREE.ConeGeometry(1.45, 0.7, 8),
    toonMat(0xe5533d)
  );
  addOutline(umb, 26);
  umb.position.set(2.9, topY + 1.9, 1.4);
  umb.userData.isRotator = true;
  group.add(umb);

  group.add(createTree(-3.2, topY, 1.2, 0x4e964b, 0.9));
  group.add(createDock(0.5, 6.2, -0.1, 3.8));
  return group;
}

/**
 * [02] Narayana Schools: Grand school campus with Giant Yellow Pencil on roof & cherry blossoms
 */
function buildSchoolCampusIsland() {
  const { group, topY } = createBeachAndTerraces(9.0, 0xeeb7c2, 2);

  const mainHall = makeBox(5.8, 2.7, 3.6, 0xf4ede0, true);
  mainHall.position.set(0, topY + 1.35, -0.4);
  group.add(mainHall);

  const roof = makeBox(6.2, 0.48, 3.9, 0xd44b33, true);
  roof.position.set(0, topY + 2.95, -0.4);
  group.add(roof);

  // Giant 3D Yellow Pencil crowning the roof (Pencilhop showcase tribute!)
  const giantPencil = createGiantPencil(6.0);
  giantPencil.position.set(0, topY + 3.85, -0.4);
  giantPencil.rotation.y = 0.14;
  giantPencil.userData.isBobber = true;
  group.add(giantPencil);

  // Colorful crayon-style bollards along front plaza
  const crayonCols = [0xe85a4f, 0xf6c945, 0x45b39d, 0x5dade2, 0xaf7ac5];
  crayonCols.forEach((col, i) => {
    const c = makeCyl(0.18, 0.22, 0.95, 6, col, true);
    c.position.set(-2.2 + i * 1.1, topY + 0.48, 2.5);
    group.add(c);
  });

  // Rotating school globe stand on right lawn
  const globeStand = makeCyl(0.14, 0.28, 0.9, 8, 0x22303a, true);
  globeStand.position.set(3.4, topY + 0.45, 1.5);
  group.add(globeStand);

  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 12, 12),
    toonMat(0x47b5d6)
  );
  addOutline(globe, 28);
  globe.position.set(3.4, topY + 1.55, 1.5);
  globe.userData.isRotator = true;
  group.add(globe);

  group.add(createTree(-3.8, topY, 0.8, 0xf2a7bb, 1.1));
  group.add(createTree(3.9, topY, -1.3, 0xf4b9c8, 1.0));
  group.add(createDock(-0.4, 7.2, 0.1, 4.2));
  return group;
}

/**
 * [03] 4 Portals Migration: Twin hubs linked by red bridge + orbiting React-style rings
 */
function buildBridgePortalsIsland() {
  const { group, topY } = createBeachAndTerraces(8.4, 0x82be74, 2);

  [-2.5, 2.5].forEach((px, idx) => {
    const b = makeBox(2.2, 2.5 + idx * 0.4, 2.2, idx === 0 ? 0x226b68 : 0xf4ede0, true);
    b.position.set(px, topY + (2.5 + idx * 0.4) * 0.5, -0.3);
    group.add(b);

    const glass = makeBox(1.5, 1.1, 0.15, 0x89dce8, true);
    glass.position.set(px, topY + 1.4, 0.82);
    group.add(glass);
  });

  const bridgeDeck = makeBox(3.4, 0.25, 1.2, 0xc4552d, true);
  bridgeDeck.position.set(0, topY + 1.3, -0.3);
  group.add(bridgeDeck);

  [-0.9, 0.9].forEach((bx) => {
    const arch = makeBox(0.24, 1.6, 0.24, 0xc4552d, true);
    arch.position.set(bx, topY + 2.1, -0.8);
    group.add(arch);
  });

  // Spinning React-style orbital atom rings floating over the bridge
  const atomGroup = new THREE.Group();
  atomGroup.position.set(0, topY + 3.8, -0.3);
  atomGroup.userData.isRotator = true;
  [0, Math.PI / 3, -Math.PI / 3].forEach((ang) => {
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.08, 8, 28),
      toonMat(0x52d6e8)
    );
    torus.rotation.x = Math.PI / 3;
    torus.rotation.y = ang;
    atomGroup.add(torus);
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 10), toonMat(0x52d6e8));
  atomGroup.add(core);
  group.add(atomGroup);

  group.add(createLamp(0, topY, 2.4));
  group.add(createTree(-3.4, topY, -2.0, 0x4f984d, 0.95));
  return group;
}

/**
 * [04] Live Class: Modern 3D Live Classroom & Streaming Studio Pavilion
 */
function buildLiveClassroomIsland() {
  const { group, topY } = createBeachAndTerraces(8.4, 0x6fb76c, 2);

  // Studio classroom hall base
  const hall = makeBox(5.2, 2.5, 3.6, 0xf4ede0, true);
  hall.position.set(0, topY + 1.25, -0.4);
  group.add(hall);

  const roof = makeBox(5.5, 0.35, 3.9, 0x226b68, true);
  roof.position.set(0, topY + 2.65, -0.4);
  group.add(roof);

  // Giant 3D Smartboard / Live Classroom Display Screen on studio roof
  const boardFrame = makeBox(4.4, 2.6, 0.35, 0x1b2733, true);
  boardFrame.position.set(0, topY + 4.15, -0.4);
  group.add(boardFrame);

  const screen = makeBox(3.9, 2.1, 0.12, 0x4cc3d9, true);
  screen.position.set(0, topY + 4.15, -0.18);
  group.add(screen);

  // Slide chart/video bars rendered on classroom screen
  const teacherCard = makeBox(1.25, 1.45, 0.14, 0xffe082, true);
  teacherCard.position.set(-1.1, topY + 4.15, -0.1);
  group.add(teacherCard);

  [0.55, 1.05, 1.55].forEach((bx, idx) => {
    const line = makeBox(1.75, 0.24, 0.14, idx === 0 ? 0xfbf8f1 : 0xd6f4f9, false);
    line.position.set(0.8, topY + 4.65 - idx * 0.5, -0.1);
    group.add(line);
  });

  // Glowing coral LIVE broadcast badge + pulsing signal ring
  const liveDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  liveDot.position.set(1.8, topY + 5.75, -0.2);
  liveDot.userData.isBobber = true;
  group.add(liveDot);

  // Broadcast dish / camera rig beside screen
  const camRig = new THREE.Group();
  camRig.position.set(-2.3, topY + 3.2, 0.8);
  camRig.userData.isRotator = true;
  const tripod = makeCyl(0.12, 0.22, 0.9, 6, 0x24303a, true);
  const camBody = makeBox(0.75, 0.5, 0.9, 0xd44b33, true);
  camBody.position.y = 0.6;
  const lens = makeCyl(0.2, 0.24, 0.45, 8, 0x62d9e6, true);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, 0.6, 0.55);
  camRig.add(tripod, camBody, lens);
  group.add(camRig);

  // Tiered front lecture courtyard seats
  for (let row = 0; row < 2; row++) {
    const bench = makeBox(3.4, 0.35, 0.6, row === 0 ? 0xc4552d : 0x226b68, true);
    bench.position.set(0, topY + 0.18 + row * 0.25, 2.3 - row * 0.75);
    group.add(bench);
  }

  group.add(createTree(-3.5, topY, 1.0, 0x4b9448, 0.95));
  group.add(createTree(3.5, topY, -1.0, 0x5ca457, 0.9));
  group.add(createDock(0.4, 6.4, 0, 3.8));
  return group;
}

/**
 * [05] Shikshayatan: Warm studio with orbiting 3D enquiry intake envelopes/cards
 */
function buildStudioIsland() {
  const { group, topY } = createBeachAndTerraces(7.8, 0x8dbd69, 2);

  const brick = makeBox(4.3, 3.1, 3.5, 0xa8553e, true);
  brick.position.set(0, topY + 1.55, -0.3);
  group.add(brick);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    toonMat(0x226b68)
  );
  addOutline(dome, 26);
  dome.position.set(0, topY + 3.1, -0.3);
  group.add(dome);

  // Orbiting 3D letter/card envelopes hovering around the dome
  const cardOrbit = new THREE.Group();
  cardOrbit.position.set(0, topY + 4.3, -0.3);
  cardOrbit.userData.isRotator = true;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const env = makeBox(1.1, 0.72, 0.12, i % 2 === 0 ? 0xfbf8f1 : 0xffe082, true);
    env.position.set(Math.cos(a) * 2.9, Math.sin(a) * 0.25, Math.sin(a) * 2.9);
    env.lookAt(0, 0, 0);
    cardOrbit.add(env);
  }
  group.add(cardOrbit);

  group.add(createTree(-3.0, topY, 1.0, 0xd87c42, 1.05));
  group.add(createTree(3.0, topY, -1.2, 0xe0964a, 0.95));
  group.add(createLamp(2.4, topY, 2.1));
  return group;
}

/**
 * [06] Malicious URL CNN: Sleek Navy AI Lab + Rotating Radar Dish + Scanning Halo
 */
function buildRadarIsland() {
  const { group, topY } = createBeachAndTerraces(7.8, 0x76b188, 2);

  const lab = makeBox(4.0, 2.6, 3.4, 0x20313d, true);
  lab.position.set(0, topY + 1.3, -0.3);
  group.add(lab);

  const glowingStrip = makeBox(3.4, 0.45, 0.16, 0x62d9e6, true);
  glowingStrip.position.set(0, topY + 1.6, 1.42);
  group.add(glowingStrip);

  const radarPivot = new THREE.Group();
  radarPivot.position.set(0, topY + 3.1, -0.3);
  radarPivot.userData.isRotator = true;

  const mast = makeCyl(0.25, 0.35, 1.2, 8, 0xd8dfd8, true);
  radarPivot.add(mast);

  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 0.3, 0.7, 14),
    toonMat(0xf4ede0)
  );
  dish.rotation.x = Math.PI / 3;
  dish.position.set(0, 0.9, 0.3);
  addOutline(dish, 24);
  radarPivot.add(dish);

  // Orbiting glowing scanner ring
  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.06, 6, 32),
    new THREE.MeshBasicMaterial({ color: 0x62d9e6 })
  );
  scanRing.rotation.x = Math.PI / 2.3;
  scanRing.position.y = 0.8;
  radarPivot.add(scanRing);

  group.add(radarPivot);
  group.add(createTree(-2.9, topY, 1.1, 0x4b8e64, 0.9));
  return group;
}

/**
 * [07] Blockchain Voting: Golden Vault Bastion + 3 Orbiting Chain Crystals
 */
function buildVaultIsland() {
  const { group, topY } = createBeachAndTerraces(7.8, 0x78b28c, 2);

  const vault = makeBox(3.8, 2.7, 3.6, 0x2a3b44, true);
  vault.position.set(0, topY + 1.35, -0.2);
  group.add(vault);

  const goldDoor = makeCyl(0.95, 0.95, 0.25, 16, 0xe4b247, true);
  goldDoor.rotation.x = Math.PI / 2;
  goldDoor.position.set(0, topY + 1.35, 1.68);
  group.add(goldDoor);

  const chainOrbit = new THREE.Group();
  chainOrbit.position.set(0, topY + 3.9, -0.2);
  chainOrbit.userData.isRotator = true;

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const cube = makeBox(0.9, 0.9, 0.9, i === 0 ? 0x58ccd4 : 0xf5c445, true);
    cube.position.set(Math.cos(a) * 1.9, Math.sin(a) * 0.3, Math.sin(a) * 1.9);
    cube.rotation.set(0.5, 0.7, 0.2);
    chainOrbit.add(cube);
  }
  group.add(chainOrbit);

  group.add(createTree(3.0, topY, 1.0, 0x4c935b, 0.95));
  return group;
}

/**
 * [08] GTET Work & Experience Harbor + Spinning Wind Turbine
 */
function buildExperienceHarborIsland() {
  const { group, topY } = createBeachAndTerraces(8.6, 0x73b868, 2);

  const officeA = makeBox(3.4, 3.8, 3.0, 0xf2e9d8, true);
  officeA.position.set(-1.3, topY + 1.9, -0.5);
  group.add(officeA);

  const officeB = makeBox(2.8, 2.7, 2.6, 0x226b68, true);
  officeB.position.set(2.0, topY + 1.35, 0.1);
  group.add(officeB);

  const roofA = makeBox(3.7, 0.35, 3.3, 0xc4552d, true);
  roofA.position.set(-1.3, topY + 3.95, -0.5);
  group.add(roofA);

  // Rooftop spinning radar/turbine propeller
  const hub = new THREE.Group();
  hub.position.set(2.0, topY + 3.6, 0.1);
  hub.userData.isZSpinner = true;
  for (let b = 0; b < 3; b++) {
    const blade = makeBox(0.24, 1.4, 0.08, 0xfbf8f1, true);
    const pivot = new THREE.Group();
    pivot.rotation.z = (b / 3) * Math.PI * 2;
    blade.position.y = 0.7;
    pivot.add(blade);
    hub.add(pivot);
  }
  const pole = makeCyl(0.12, 0.14, 1.0, 6, 0x20313d, false);
  pole.position.set(2.0, topY + 3.1, 0.1);
  group.add(pole);
  group.add(hub);

  group.add(createTree(-3.4, topY, 1.4, 0x489147, 1.0));
  group.add(createDock(0.2, 6.9, 0.05, 4.2));
  return group;
}

/**
 * [09] Skills Workshop Plaza + Orbiting Colored Skill Gems
 */
function buildSkillsGuildIsland() {
  const { group, topY } = createBeachAndTerraces(8.4, 0x79bd6c, 2);

  const gazebo = makeCyl(2.4, 2.4, 2.4, 6, 0xf4ede0, true);
  gazebo.position.set(0, topY + 1.2, -0.3);
  group.add(gazebo);

  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(2.8, 1.7, 6),
    toonMat(0x226b68)
  );
  addOutline(cone, 25);
  cone.position.set(0, topY + 3.25, -0.3);
  group.add(cone);

  const gemOrbit = new THREE.Group();
  gemOrbit.position.set(0, topY + 2.6, -0.3);
  gemOrbit.userData.isRotator = true;

  const pillarCols = [0x38bdf8, 0x1e293b, 0xfacc15, 0x226b68, 0xea580c, 0x0ea5e9];
  pillarCols.forEach((c, i) => {
    const ang = (i / pillarCols.length) * Math.PI * 2;
    const pil = makeBox(0.65, 1.4, 0.65, c, true);
    pil.position.set(Math.cos(ang) * 3.8, -1.6, Math.sin(ang) * 3.2);
    group.add(pil);

    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      toonMat(c)
    );
    addOutline(gem, 24);
    gem.position.set(Math.cos(ang) * 3.8, 1.1, Math.sin(ang) * 3.2);
    gemOrbit.add(gem);
  });
  group.add(gemOrbit);
  return group;
}

/**
 * [10] Education & Connect (#house): Pink Blossom Marble Temple + Floating Rotating Grad Cap
 */
function buildClassicalTempleIsland() {
  const { group, topY } = createBeachAndTerraces(9.4, 0xe8b5c2, 3);

  const podium = makeBox(6.4, 0.7, 4.6, 0xf5f2eb, true);
  podium.position.set(0, topY + 0.35, -0.4);
  group.add(podium);

  const cella = makeBox(4.8, 2.8, 3.2, 0xf5f2eb, true);
  cella.position.set(0, topY + 2.1, -0.6);
  group.add(cella);

  [-2.2, -0.75, 0.75, 2.2].forEach((cx) => {
    const col = makeCyl(0.24, 0.28, 2.9, 10, 0xf8f6f0, true);
    col.position.set(cx, topY + 2.15, 1.35);
    group.add(col);
  });

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(4.5, 1.6, 4),
    toonMat(0x284e58)
  );
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.15, 1, 0.82);
  addOutline(roof, 24);
  roof.position.set(0, topY + 4.3, -0.2);
  group.add(roof);

  // Floating rotating golden graduation cap trophy overhead
  const capGroup = new THREE.Group();
  capGroup.position.set(0, topY + 5.8, -0.2);
  capGroup.userData.isRotator = true;
  capGroup.userData.isBobber = true;
  const mortar = makeBox(2.2, 0.16, 2.2, 0x20313d, true);
  mortar.position.y = 0.3;
  const capCrown = makeCyl(0.75, 0.9, 0.55, 8, 0x20313d, true);
  const tassel = makeBox(0.12, 0.7, 0.12, 0xf6c945, true);
  tassel.position.set(1.0, -0.05, 1.0);
  capGroup.add(mortar, capCrown, tassel);
  group.add(capGroup);

  group.add(createTree(-3.8, topY, 0.6, 0xf2a7bb, 1.1));
  group.add(createTree(3.9, topY, 0.2, 0xf4b9c8, 1.15));
  group.add(createDock(0, 7.6, 0, 4.4));
  return group;
}

export function buildIslandForWaypoint(wp) {
  switch (wp.id) {
    case 'sea-chart':
      return buildHeroCottageIsland();
    case 'festify':
      return buildRedWorkshopIsland();
    case 'narayana-schools':
      return buildSchoolCampusIsland();
    case 'narayana-portals':
      return buildBridgePortalsIsland();
    case 'liveclass':
      return buildLiveClassroomIsland();
    case 'shikshayatan':
      return buildStudioIsland();
    case 'malicious-url':
      return buildRadarIsland();
    case 'blockchain':
      return buildVaultIsland();
    case 'experience':
      return buildExperienceHarborIsland();
    case 'skills':
      return buildSkillsGuildIsland();
    case 'house':
      return buildClassicalTempleIsland();
    default:
      return buildExperienceHarborIsland();
  }
}

/**
 * Interactive 3D Motor Skiff with Sailor in Yellow Hat + Orange Flag + V-Wake
 */
export function buildSailBoat() {
  const boat = new THREE.Group();

  const hull = makeBox(1.45, 0.65, 3.2, 0xf2ece0, true);
  hull.position.y = 0.28;
  boat.add(hull);

  const trim = makeBox(1.52, 0.18, 3.24, 0x226b68, true);
  trim.position.y = 0.45;
  boat.add(trim);

  const bow = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 1.25, 4),
    toonMat(0xf2ece0)
  );
  bow.rotation.x = Math.PI / 2;
  bow.rotation.z = Math.PI / 4;
  bow.scale.set(1.05, 1, 0.52);
  bow.position.set(0, 0.28, 2.2);
  addOutline(bow, 24);
  boat.add(bow);

  const torso = makeBox(0.55, 0.72, 0.42, 0xd85a32, true);
  torso.position.set(0, 0.9, -0.35);
  boat.add(torso);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 10),
    toonMat(0xf4c99e)
  );
  head.position.set(0, 1.46, -0.35);
  addOutline(head, 30);
  boat.add(head);

  const hatBrim = makeCyl(0.46, 0.5, 0.1, 10, 0xf5c445, true);
  hatBrim.position.set(0, 1.66, -0.35);
  boat.add(hatBrim);

  const hatTop = makeCyl(0.24, 0.28, 0.22, 10, 0xf5c445, true);
  hatTop.position.set(0, 1.79, -0.35);
  boat.add(hatTop);

  const mast = makeCyl(0.04, 0.04, 1.5, 6, 0x17222d, false);
  mast.position.set(0, 1.25, -1.35);
  boat.add(mast);

  const flag = makeBox(0.06, 0.46, 0.72, 0xe05832, true);
  flag.position.set(0, 1.75, -1.7);
  flag.userData.isFlag = true;
  boat.add(flag);

  const wakeGeo = new THREE.PlaneGeometry(3.8, 6.2);
  wakeGeo.rotateX(-Math.PI / 2);
  const wakeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float y = 1.0 - vUv.y;
        float x = abs(vUv.x - 0.5) * 2.0;
        float vEdge = smoothstep(0.09, 0.01, abs(x - y * 0.72));
        float wave = sin(y * 18.0 - uTime * 8.0) * 0.5 + 0.5;
        float alpha = vEdge * (1.0 - y) * (0.48 + 0.42 * wave);
        gl_FragColor = vec4(0.94, 0.99, 1.0, alpha);
      }
    `,
  });
  const wake = new THREE.Mesh(wakeGeo, wakeMat);
  wake.position.set(0, 0.07, -3.7);
  wake.userData.isWake = true;
  boat.add(wake);

  return boat;
}

/**
 * Stylized cerulean GLSL Ocean with hand-drawn contour ripples & sparkling glints
 */
export function createOceanMesh() {
  const geo = new THREE.PlaneGeometry(1200, 1200, 1, 1);
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color(0.14, 0.52, 0.72) },
      uMidColor: { value: new THREE.Color(0.20, 0.61, 0.80) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;

        float n = noise(p * 0.075 + vec2(uTime * 0.14, uTime * 0.09))
                + 0.5 * noise(p * 0.16 - vec2(uTime * 0.11, uTime * 0.16));
        float waveBand = abs(fract(n * 3.8 - uTime * 0.12) - 0.5);
        float contour = smoothstep(0.042, 0.012, waveBand);

        vec3 lineCol = vec3(0.84, 0.96, 1.0);

        float grad = smoothstep(-0.3, 1.5, n);
        vec3 col = mix(uDeepColor, uMidColor, grad);
        col = mix(col, lineCol, contour * 0.42);

        vec2 cell = floor(p * 0.45);
        float sp = hash(cell);
        if (sp > 0.986) {
          float twinkle = sin(uTime * 4.5 + sp * 40.0) * 0.5 + 0.5;
          vec2 local = fract(p * 0.45) - 0.5;
          float star = smoothstep(0.18, 0.02, length(local));
          col = mix(col, vec3(1.0), star * twinkle * 0.85);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 0, -160);
  return { mesh, material: mat };
}

/**
 * Drifting 3D Blossom Petals & Sea Breeze Sparkles
 */
export function buildFloatingPetals(count = 130) {
  const group = new THREE.Group();
  const petals = [];
  const pGeo = new THREE.PlaneGeometry(0.32, 0.22);
  const pMatA = new THREE.MeshBasicMaterial({
    color: 0xffc6d6,
    side: THREE.DoubleSide,
  });
  const pMatB = new THREE.MeshBasicMaterial({
    color: 0xfff5d6,
    side: THREE.DoubleSide,
  });

  for (let i = 0; i < count; i++) {
    const p = new THREE.Mesh(pGeo, i % 3 === 0 ? pMatB : pMatA);
    p.position.set(
      (Math.random() - 0.5) * 90,
      1.5 + Math.random() * 14,
      18 - Math.random() * 345
    );
    p.userData = {
      baseX: p.position.x,
      speedY: 0.45 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    };
    group.add(p);
    petals.push(p);
  }
  return { group, petals };
}

/**
 * Stylized M-shaped White Seagulls
 */
export function buildSeagulls(count = 18, spreadX = 90, spreadZ = 320) {
  const group = new THREE.Group();
  const gulls = [];
  for (let i = 0; i < count; i++) {
    const g = new THREE.Group();
    const wingL = makeBox(0.75, 0.08, 0.25, 0xffffff, true);
    wingL.position.x = -0.35;
    wingL.rotation.z = 0.25;
    const wingR = makeBox(0.75, 0.08, 0.25, 0xffffff, true);
    wingR.position.x = 0.35;
    wingR.rotation.z = -0.25;
    g.add(wingL, wingR);

    g.position.set(
      (Math.random() - 0.5) * spreadX,
      8 + Math.random() * 10,
      -Math.random() * spreadZ + 20
    );
    g.userData = {
      wingL,
      wingR,
      phase: Math.random() * Math.PI * 2,
      baseX: g.position.x,
      baseZ: g.position.z,
      speed: 0.45 + Math.random() * 0.55,
    };
    group.add(g);
    gulls.push(g);
  }
  return { group, gulls };
}
