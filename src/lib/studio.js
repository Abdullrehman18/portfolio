import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { fitDistance, shotProgress } from "./cameraPath";
import { buildStudio } from "./studioModel";

// Each shot frames a subject: where it is, which side to film from, how big it is.
const SHOTS = {
  hero: { target: [0, 1.15, 0.1], from: [1, 0.62, 1.15], size: [13.8, 9.8], fov: 32 },
  web: { target: [-2.4, 1.95, -3.3], from: [0.3, 0.2, 1], size: [3.4, 2.1], fov: 36 },
  games: { target: [3.6, 2.5, -3.2], from: [0.28, 0.14, 1], size: [2.9, 4], fov: 40 },
  software: { target: [-4.0, 1.12, -0.85], from: [1, 0.34, 0.04], size: [2.7, 1.9], fov: 34 },
  experience: { target: [-4.8, 2.2, 2.1], from: [1, 0.14, 0.2], size: [3.3, 2.3], fov: 36 },
  skills: { target: [2.6, 1.55, 1.45], from: [0.5, 0.36, 1], size: [2.7, 2.1], fov: 38 },
  contact: { target: [0.85, 2.7, -3.95], from: [0.08, 0.08, 1], size: [3, 2.7], fov: 30 },
};

const THEMES = {
  dark: {
    background: "#123840",
    sky: "#1d3358",
    sun: "#eef3ea",
    ambient: 0.75,
    key: ["#a9c8ff", 1.5],
    lamp: 9,
    screen: 4,
  },
  light: {
    background: "#a9d0d2",
    sky: "#f3b985",
    sun: "#fff3c4",
    ambient: 1.7,
    key: ["#ffe2b8", 2.6],
    lamp: 1.5,
    screen: 1,
  },
};

const IMAGES = {
  coachFadipe: "/projects/coach-fadipe.png",
  retroShooter: "/projects/retro-shooter.png",
  decryptX: "/projects/decrypter.jpg",
  isleUI: "/projects/isleui.png",
};

const INTRO_SECONDS = 3.2;

export function createStudio(container, { dark }) {
  const chapters = [...document.querySelectorAll("[data-shot]")];
  const shots = chapters.map(({ dataset }) => {
    const shot = SHOTS[dataset.shot];
    return {
      ...shot,
      target: new THREE.Vector3(...shot.target),
      angle: new THREE.Spherical().setFromVector3(new THREE.Vector3(...shot.from)),
    };
  });

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  // Same query as the `wide` variant in index.css.
  const wide = window.matchMedia("(min-width: 64rem), (min-width: 40rem) and (max-height: 32rem)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pixelRatio = Math.min(window.devicePixelRatio, wide.matches ? 1.75 : 1.5);

  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = new RoomEnvironment();
  const environmentMap = pmrem.fromScene(environment, 0.04);
  scene.environment = environmentMap.texture;
  scene.environmentIntensity = 0.3;
  environment.dispose();
  pmrem.dispose();

  let needsRender = true;
  const loader = new THREE.TextureLoader();
  const textures = Object.fromEntries(
    Object.entries(IMAGES).map(([name, url]) => {
      const texture = loader.load(url, () => (needsRender = true));
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      return [name, texture];
    }),
  );
  // The IsleUI screenshot is mostly wallpaper, so the poster shows only the island panel.
  textures.isleUI.repeat.set(0.5, 0.47);
  textures.isleUI.offset.set(0.25, 0.53);
  // The 16:10 site screenshot fills a wider monitor, so trim its top and bottom.
  textures.coachFadipe.repeat.set(1, 0.84);
  textures.coachFadipe.offset.set(0, 0.08);
  const studio = buildStudio(textures);
  scene.add(studio.room);

  const ambient = new THREE.HemisphereLight("#e4f3f2", "#6b5040");
  const key = new THREE.DirectionalLight();
  key.position.set(6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(wide.matches ? 2048 : 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 30 });
  const lamp = new THREE.PointLight("#ffbd66", 1, 7);
  lamp.position.set(-3.5, 2.4, -2.5);
  const screen = new THREE.PointLight("#ff8c7a", 1, 4.5);
  screen.position.set(3.2, 2.2, -1.9);
  scene.add(ambient, key, lamp, screen);

  function setDark(isDark) {
    const theme = THEMES[isDark ? "dark" : "light"];
    scene.background.set(theme.background);
    studio.outside.sky.color.set(theme.sky);
    studio.outside.sun.color.set(theme.sun);
    ambient.intensity = theme.ambient;
    key.color.set(theme.key[0]);
    key.intensity = theme.key[1];
    lamp.intensity = theme.lamp;
    screen.intensity = theme.screen;
    needsRender = true;
  }

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 160);
  let width = 1;
  let height = 1;
  let frame;

  function resize() {
    width = container.clientWidth;
    height = container.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Wide screens film behind the copy, narrow ones in a stage pinned above it.
    if (wide.matches) {
      frame = { width: 0.54, height: 0.8 };
      camera.setViewOffset(width, height, -0.2 * width, 0, width, height);
    } else {
      frame = { width: 0.98, height: 0.96 };
      camera.clearViewOffset();
    }
    needsRender = true;
  }

  const readScroll = () =>
    shotProgress(
      chapters.map((el) => el.getBoundingClientRect().top),
      window.innerHeight,
      wide.matches ? [0.9, 0.2] : [0.92, 0.64],
    );

  const pointer = new THREE.Vector2();
  const drift = new THREE.Vector2();
  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    pointer.set(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
  }

  const target = new THREE.Vector3();
  const angle = new THREE.Spherical();
  const offset = new THREE.Vector3();
  const distanceTo = (shot) =>
    fitDistance({ width: shot.size[0], height: shot.size[1], fov: shot.fov, aspect: camera.aspect, frame });

  function film(position, intro) {
    const index = Math.min(Math.floor(position), shots.length - 1);
    const from = shots[index];
    const to = shots[Math.min(index + 1, shots.length - 1)];
    const t = position - index;
    const { lerp } = THREE.MathUtils;
    const arc = Math.sin(Math.PI * Math.min(1, Math.max(0, t)));

    target.lerpVectors(from.target, to.target, t);
    angle.theta = lerp(from.angle.theta, to.angle.theta, t) + intro * 0.55 + drift.x * 0.12;
    angle.phi = lerp(from.angle.phi, to.angle.phi, t) - intro * 0.4 - arc * 0.14 + drift.y * 0.07;
    // Pull back and crane up between stations, like one continuous take.
    angle.radius = lerp(distanceTo(from), distanceTo(to), t) * (1 + arc * 0.4 + intro * 1.1);

    camera.fov = lerp(from.fov, to.fov, t);
    camera.position.copy(target).add(offset.setFromSpherical(angle));
    camera.lookAt(target);
    camera.rotateZ(arc * (index % 2 ? 0.025 : -0.025));
    camera.updateProjectionMatrix();
  }

  function animateProps(position, elapsed) {
    const nearness = (name) =>
      Math.max(0, 1 - Math.abs(position - chapters.findIndex((el) => el.dataset.shot === name)));
    const open = nearness("software");
    studio.safe.door.rotation.y = -1.8 * open;
    studio.safe.dial.rotation.z = open * Math.PI * 2;
    studio.model.rotation.y = Math.sin(elapsed * 0.45) * 0.45;
  }

  let position = readScroll();
  // Deep links land on their station without replaying the opening shot.
  const playIntro = position < 0.05;
  let elapsed = 0;
  let previous;
  let slowFrames = 0;

  function tick(now) {
    const delta = previous === undefined ? 0 : (now - previous) / 1000;
    previous = now;
    const wanted = readScroll();

    if (motion.matches) {
      // Reduced motion gets straight cuts and a still scene.
      const cut = Math.round(wanted);
      if (cut === position && !needsRender) return;
      position = cut;
      drift.set(0, 0);
      film(position, 0);
      animateProps(position, 0);
    } else {
      elapsed += Math.min(delta, 0.1);
      const damping = 1 - Math.exp(-delta * 5);
      position += (wanted - position) * damping;
      drift.lerp(pointer, damping * 0.5);
      const intro = playIntro ? Math.max(0, 1 - elapsed / INTRO_SECONDS) ** 3 : 0;
      film(position, intro);
      animateProps(position, elapsed);

      slowFrames = delta > 0.034 && delta < 0.5 ? slowFrames + 1 : 0;
      if (slowFrames > 40 && pixelRatio > 0.75) {
        pixelRatio = Math.max(0.75, pixelRatio - 0.25);
        renderer.setPixelRatio(pixelRatio);
        slowFrames = 0;
      }
    }

    renderer.render(scene, camera);
    needsRender = false;
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  resize();
  setDark(dark);
  renderer.setAnimationLoop(tick);

  function dispose() {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    studio.dispose();
    environmentMap.dispose();
    key.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  }

  return { setDark, dispose };
}
