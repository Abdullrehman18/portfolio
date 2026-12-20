import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const palette = {
  wall: "#2b6970",
  wallEdge: "#17434b",
  wood: "#a5714b",
  woodDark: "#704a35",
  ink: "#17252b",
  steel: "#7f949b",
  chalk: "#eef3ea",
  mustard: "#f4b942",
  coral: "#d65a50",
  leaf: "#4f9160",
  board: "#234b3d",
};

const materials = new Map();
function paint(color, roughness = 0.75, metalness = 0) {
  const key = `${color}/${roughness}/${metalness}`;
  if (!materials.has(key)) {
    materials.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  }
  return materials.get(key);
}

function add(parent, geometry, material, [x, y, z] = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function box(parent, size, position, material, radius = 0.025) {
  const r = Math.min(radius, Math.min(...size) / 2.1);
  return add(parent, new RoundedBoxGeometry(...size, 2, r), material, position);
}

function cylinder(parent, [top, bottom, height, sides = 32], position, material) {
  return add(parent, new THREE.CylinderGeometry(top, bottom, height, sides), material, position);
}

function group(parent, [x, y, z], rotation = 0) {
  const node = new THREE.Group();
  node.position.set(x, y, z);
  node.rotation.y = rotation;
  parent.add(node);
  return node;
}

function drawn(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function picture(parent, [width, height], position, map) {
  const mesh = add(
    parent,
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map, toneMapped: false }),
    position,
  );
  mesh.castShadow = false;
  return mesh;
}

function buildRoom(room) {
  box(room, [10.4, 0.36, 8.4], [0, -0.22, 0], paint(palette.wallEdge), 0.06);
  for (let i = 0; i < 16; i++) {
    box(room, [0.61, 0.08, 8], [-4.688 + i * 0.625, 0, 0], paint(i % 3 ? palette.wood : "#98653f"), 0.012);
  }
  box(room, [10.4, 4.7, 0.2], [0, 2.3, -4.1], paint(palette.wall, 0.9));
  box(room, [0.2, 4.7, 8.2], [-5.1, 2.3, 0], paint(palette.wall, 0.9));
  box(room, [10.4, 0.14, 0.26], [0, 4.7, -4.1], paint(palette.mustard));
  box(room, [0.26, 0.14, 8.2], [-5.1, 4.7, 0], paint(palette.mustard));

  box(room, [4.3, 0.03, 3.2], [-0.8, 0.07, 0.2], paint(palette.coral, 1));
  box(room, [3.8, 0.03, 2.7], [-0.8, 0.09, 0.2], paint("#e8c9a0", 1));
  box(room, [3.3, 0.03, 2.2], [-0.8, 0.11, 0.2], paint(palette.wall, 1));
}

function buildDesk(room, textures) {
  const desk = group(room, [-2.5, 0.04, -3.2]);
  const ink = paint(palette.ink, 0.4);
  box(desk, [3.4, 0.12, 1.3], [0, 1.2, 0], paint(palette.woodDark));
  for (const x of [-1.5, 1.5]) box(desk, [0.12, 1.16, 1.1], [x, 0.58, 0], ink);

  box(desk, [1.86, 1.08, 0.09], [-0.3, 2.05, -0.2], ink);
  picture(desk, [1.74, 0.915], [-0.3, 2.08, -0.15], textures.coachFadipe);
  box(desk, [0.14, 0.5, 0.1], [-0.3, 1.5, -0.3], ink);
  box(desk, [0.6, 0.04, 0.34], [-0.3, 1.28, -0.22], ink);

  const side = group(desk, [1.12, 2.02, -0.16], -0.3);
  box(side, [0.72, 1.14, 0.08], [0, 0, 0], ink);
  box(side, [0.1, 0.5, 0.08], [0, -0.52, -0.06], ink);
  const code = drawn(330, 530, (ctx) => {
    ctx.fillStyle = "#10262c";
    ctx.fillRect(0, 0, 330, 530);
    const colors = ["#f4b942", "#eef3ea", "#79c7c0", "#d65a50"];
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = colors[(i * 7) % colors.length];
      ctx.fillRect(22 + [0, 22, 44, 44, 22][i % 5], 24 + i * 22, 70 + ((i * 53) % 160), 8);
    }
  });
  picture(side, [0.64, 1.04], [0, 0, 0.046], code);

  box(desk, [1.15, 0.05, 0.36], [-0.35, 1.3, 0.32], ink);
  for (let row = 0; row < 3; row++) {
    for (let key = 0; key < 11; key++) {
      box(desk, [0.075, 0.03, 0.075], [-0.85 + key * 0.1, 1.34, 0.22 + row * 0.1], paint(palette.chalk), 0.01);
    }
  }
  box(desk, [0.18, 0.06, 0.26], [0.52, 1.3, 0.34], paint(palette.chalk), 0.03);
  cylinder(desk, [0.12, 0.1, 0.26], [1.2, 1.39, 0.36], paint(palette.coral));

  cylinder(desk, [0.16, 0.18, 0.05], [-1.48, 1.29, -0.1], ink);
  cylinder(desk, [0.025, 0.025, 0.8], [-1.48, 1.68, -0.1], ink);
  cylinder(desk, [0.13, 0.25, 0.28], [-1.48, 2.16, -0.1], paint(palette.mustard));

  const chair = group(room, [-1.7, 0.04, -2.1], 0.5);
  box(chair, [0.85, 0.14, 0.8], [0, 0.7, 0], paint(palette.coral), 0.06);
  box(chair, [0.8, 0.45, 0.12], [0, 1.08, 0.38], paint(palette.coral), 0.06);
  cylinder(chair, [0.06, 0.06, 0.58], [0, 0.4, 0], ink);
  cylinder(chair, [0.32, 0.36, 0.07, 5], [0, 0.1, 0], ink);
}

function buildWindow(room) {
  const frame = group(room, [0.85, 2.75, -3.98]);
  // A transparent backdrop lets the sky follow the theme behind the skyline.
  const sky = new THREE.MeshBasicMaterial({ toneMapped: false });
  add(frame, new THREE.PlaneGeometry(2.2, 2), sky).receiveShadow = false;
  const sun = new THREE.MeshBasicMaterial({ toneMapped: false });
  add(frame, new THREE.CircleGeometry(0.2, 32), sun, [0.66, 0.58, 0.01]).castShadow = false;

  const skyline = drawn(660, 600, (ctx) => {
    ctx.fillStyle = "#285761";
    [130, 190, 95, 230, 150, 175, 110, 205, 140].forEach((height, i) => {
      ctx.fillRect(i * 76, 600 - height, 68, height);
    });
    ctx.fillStyle = "#f4b942";
    for (let i = 0; i < 70; i++) ctx.fillRect(10 + ((i * 89) % 640), 480 + ((i * 37) % 112), 8, 11);

    // Teen Talwar, the three-sword monument in Clifton, Karachi.
    ctx.fillStyle = "#eef3ea";
    [[250, 250], [325, 175], [400, 250]].forEach(([x, top]) => {
      ctx.beginPath();
      ctx.moveTo(x - 10, 570);
      ctx.bezierCurveTo(x - 36, 430, x - 26, top + 90, x + 8, top);
      ctx.bezierCurveTo(x + 26, top + 110, x + 22, 450, x + 12, 570);
      ctx.fill();
    });
    ctx.fillRect(215, 562, 225, 38);
  });
  const view = picture(frame, [2.2, 2], [0, 0, 0.02], skyline);
  view.material.transparent = true;

  const wood = paint(palette.chalk);
  for (const x of [-1.14, 1.14]) box(frame, [0.12, 2.2, 0.16], [x, 0, 0.07], wood);
  for (const y of [-1.06, 1.06]) box(frame, [2.4, 0.12, 0.16], [0, y, 0.07], wood);
  box(frame, [2.6, 0.08, 0.34], [0, -1.14, 0.14], wood);

  const plant = group(room, [0.85, 0.04, -3.4]);
  cylinder(plant, [0.3, 0.22, 0.5], [0, 0.28, 0], paint(palette.mustard));
  for (let i = 0; i < 11; i++) {
    const angle = i * 2.4;
    const leaf = add(plant, new THREE.SphereGeometry(0.22, 14, 10), paint(palette.leaf), [
      Math.cos(angle) * 0.22,
      0.72 + (i % 4) * 0.14,
      Math.sin(angle) * 0.16,
    ]);
    leaf.scale.set(0.5, 1.4, 0.4);
    leaf.rotation.set(Math.sin(angle) * 0.5, angle, -Math.cos(angle) * 0.6);
  }

  return { sky, sun };
}

function buildArcade(room, textures) {
  const arcade = group(room, [3.55, 0.04, -3.0], -0.2);
  const body = paint(palette.coral, 0.45);
  const ink = paint(palette.ink, 0.4);
  box(arcade, [1.4, 1.3, 1.1], [0, 0.65, 0], body, 0.05);
  box(arcade, [1.4, 1.6, 0.6], [0, 2.05, -0.22], body, 0.05);
  for (const x of [-0.72, 0.72]) box(arcade, [0.1, 2.9, 0.9], [x, 1.45, -0.1], paint(palette.mustard), 0.04);
  box(arcade, [1.24, 0.98, 0.05], [0, 1.96, 0.09], ink);
  picture(arcade, [1.12, 0.89], [0, 1.96, 0.12], textures.retroShooter);
  box(arcade, [1.36, 0.36, 0.5], [0, 2.7, 0], ink);
  const marquee = drawn(512, 112, (ctx) => {
    ctx.fillStyle = "#f4b942";
    ctx.fillRect(0, 0, 512, 112);
    ctx.fillStyle = "#17252b";
    ctx.font = '800 70px "Anybody Variable", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("PLAY", 256, 81);
  });
  picture(arcade, [1.24, 0.27], [0, 2.7, 0.256], marquee);
  box(arcade, [1.38, 0.1, 0.55], [0, 1.36, 0.36], ink);
  cylinder(arcade, [0.025, 0.025, 0.22], [-0.35, 1.52, 0.4], paint(palette.steel, 0.3, 0.7));
  add(arcade, new THREE.SphereGeometry(0.085, 20, 16), paint(palette.mustard, 0.3), [-0.35, 1.64, 0.4]);
  [palette.mustard, palette.chalk, palette.leaf].forEach((color, i) => {
    cylinder(arcade, [0.07, 0.07, 0.07], [0.05 + i * 0.2, 1.43, 0.42], paint(color, 0.3));
  });
  box(arcade, [0.5, 0.36, 0.04], [0, 0.66, 0.56], ink);

  const posters = [
    [2.9, textures.decryptX, [0.84, 0.84]],
    [4.12, textures.isleUI, [1.2, 0.63]],
  ];
  for (const [x, map, size] of posters) {
    box(room, [size[0] + 0.1, size[1] + 0.1, 0.06], [x, 3.8, -3.96], ink);
    picture(room, size, [x, 3.8, -3.92], map);
  }
}

function buildSafe(room) {
  const safe = group(room, [-4.3, 0.04, -0.9], Math.PI / 2);
  const steel = paint(palette.steel, 0.35, 0.5);
  const ink = paint(palette.ink, 0.4);
  const gold = paint(palette.mustard, 0.25, 0.6);

  box(safe, [1.6, 0.35, 1.2], [0, 0.18, 0], paint(palette.woodDark));
  box(safe, [1.6, 1.5, 0.12], [0, 1.1, -0.52], steel);
  for (const x of [-0.75, 0.75]) box(safe, [0.12, 1.5, 1.1], [x, 1.1, 0], steel);
  for (const y of [0.41, 1.79]) box(safe, [1.6, 0.12, 1.1], [0, y, 0], steel);
  box(safe, [1.36, 0.05, 0.9], [0, 1.12, -0.05], ink);

  [palette.coral, palette.chalk, palette.leaf].forEach((color, i) => {
    box(safe, [0.12, 0.5, 0.6], [-0.42 + i * 0.16, 1.4, -0.1], paint(color));
  });
  const key = group(safe, [0.26, 0.82, 0.12]);
  add(key, new THREE.TorusGeometry(0.15, 0.045, 12, 32), gold, [-0.2, 0, 0]);
  box(key, [0.5, 0.08, 0.08], [0.18, 0, 0], gold);
  for (const x of [0.28, 0.4]) box(key, [0.07, 0.16, 0.08], [x, -0.1, 0], gold);

  const door = group(safe, [-0.75, 1.1, 0.58]);
  box(door, [1.5, 1.46, 0.12], [0.75, 0, 0], steel, 0.05);
  box(door, [1.2, 1.16, 0.04], [0.75, 0, 0.07], paint("#637b83", 0.4, 0.5));
  const dial = group(door, [0.75, 0.04, 0.12]);
  cylinder(dial, [0.27, 0.27, 0.1], [0, 0, 0], ink).rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) {
    box(dial, [0.66, 0.055, 0.06], [0, 0, 0.08], gold).rotation.z = (i * Math.PI) / 3;
  }

  return { door, dial };
}

function buildClassroom(room) {
  const wall = group(room, [-4.96, 2.4, 2.1], Math.PI / 2);
  box(wall, [2.9, 1.95, 0.1], [0, 0, 0], paint(palette.wood));
  const lesson = drawn(1024, 672, (ctx) => {
    ctx.fillStyle = palette.board;
    ctx.fillRect(0, 0, 1024, 672);
    ctx.fillStyle = palette.chalk;
    ctx.font = '700 70px "Hanken Grotesk Variable", sans-serif';
    ctx.fillText("Today: your first web page", 64, 120);
    ctx.fillRect(64, 146, 820, 4);
    ctx.font = "48px monospace";
    const lines = ["<html>", "  <body>", "    <h1>Hello, class</h1>", "    <p>Let's build it.</p>", "  </body>", "</html>"];
    lines.forEach((line, i) => {
      ctx.fillStyle = i === 2 ? palette.mustard : palette.chalk;
      ctx.fillText(line, 78, 240 + i * 70);
    });
  });
  picture(wall, [2.68, 1.75], [0, 0, 0.06], lesson);
  box(wall, [2.7, 0.06, 0.18], [0, -0.98, 0.12], paint(palette.woodDark));
  box(wall, [0.18, 0.05, 0.05], [0.5, -0.92, 0.14], paint(palette.chalk));

  for (const z of [1.45, 2.8]) {
    const stool = group(room, [-3.5, 0.04, z]);
    cylinder(stool, [0.3, 0.3, 0.1], [0, 0.65, 0], paint(palette.mustard));
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3;
      cylinder(stool, [0.035, 0.035, 0.62], [Math.cos(angle) * 0.18, 0.33, Math.sin(angle) * 0.18], paint(palette.woodDark));
    }
  }
}

function logoGeometry() {
  // Traced from public/logo.png, in pixels of a 621px square.
  const trace = (points) =>
    points.map(([x, y]) => new THREE.Vector2((x - 321) * 0.0032, (484 - y) * 0.0032));
  const shape = new THREE.Shape(
    trace([[303, 130], [317, 130], [444, 472], [444, 484], [385, 484], [306, 363], [293, 362], [293, 408], [199, 408]]),
  );
  shape.holes.push(
    new THREE.Path(trace([[305, 191], [414, 471], [393, 471], [318, 360], [335, 355], [341, 338], [339, 318], [325, 306], [305, 304], [282, 306], [282, 390], [237, 390]])),
    new THREE.Path(trace([[294, 316], [308, 314], [324, 318], [329, 333], [323, 349], [310, 353], [294, 352]])),
  );
  return new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07);
}

function buildWorkbench(room) {
  const bench = group(room, [2.6, 0.04, 1.45], 0.35);
  const ink = paint(palette.ink, 0.4);
  box(bench, [2.5, 0.14, 1.4], [0, 0.98, 0], paint(palette.woodDark));
  for (const x of [-1.05, 1.05]) {
    for (const z of [-0.52, 0.52]) box(bench, [0.12, 0.92, 0.12], [x, 0.46, z], ink);
  }
  cylinder(bench, [0.56, 0.6, 0.1, 64], [-0.4, 1.1, -0.1], ink);

  const model = group(bench, [-0.4, 1.15, -0.1]);
  const geometry = logoGeometry();
  add(model, geometry, paint(palette.mustard, 0.3, 0.2));

  // The selection box and axes are how a model looks while selected in Blender.
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox.clone().expandByScalar(0.06);
  model.add(new THREE.Box3Helper(bounds, palette.chalk));
  [["#e8685f", "x"], ["#8fcf6a", "y"], ["#63a8e8", "z"]].forEach(([color, axis]) => {
    const arrow = new THREE.ArrowHelper(
      new THREE.Vector3(+(axis === "x"), +(axis === "y"), +(axis === "z")),
      new THREE.Vector3(0, 0.05, 0.1),
      0.66,
      color,
      0.14,
      0.07,
    );
    model.add(arrow);
  });

  const tablet = group(bench, [0.72, 1.09, 0.1], -0.15);
  box(tablet, [0.74, 0.06, 0.92], [0, 0, 0], ink);
  box(tablet, [0.56, 0.02, 0.7], [0, 0.04, 0], paint(palette.wall, 0.2));
  box(tablet, [0.04, 0.04, 0.5], [0.46, 0, 0], paint(palette.chalk));

  return model;
}

export function buildStudio(textures) {
  const room = new THREE.Group();
  buildRoom(room);
  buildDesk(room, textures);
  const outside = buildWindow(room);
  buildArcade(room, textures);
  const safe = buildSafe(room);
  buildClassroom(room);
  const model = buildWorkbench(room);

  const dispose = () => {
    room.traverse((node) => {
      node.geometry?.dispose();
      node.material?.map?.dispose();
      node.material?.dispose();
    });
    materials.clear();
  };

  return { room, outside, safe, model, dispose };
}
