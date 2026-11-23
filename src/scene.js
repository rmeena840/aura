import * as THREE from 'three';
import { getDocumentScrollProgress } from './scroll-progress.js';

const FALLBACK_CLASS = 'hero__visual--fallback';
const SCENE_FALLBACK_CLASS = 'scroll-scene--fallback';
const CAMERA_FOV = 36;

function showFallback(sceneContainer, fallbackContainer) {
  sceneContainer.classList.add(SCENE_FALLBACK_CLASS);
  fallbackContainer.classList.add(FALLBACK_CLASS);
  return () => {
    sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
    fallbackContainer.classList.remove(FALLBACK_CLASS);
  };
}

function createLeafShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.13, 0.24, 0.48, 0.32, 0.78, 0.16);
  shape.bezierCurveTo(0.59, -0.07, 0.24, -0.18, 0, 0);
  return shape;
}

function addLeaf(plant, material, position, angle, scale, depth) {
  const leaf = new THREE.Mesh(
    new THREE.ShapeGeometry(createLeafShape(), 16),
    material,
  );
  leaf.position.set(position[0], position[1], depth);
  leaf.rotation.z = angle;
  leaf.scale.setScalar(scale);
  plant.add(leaf);

  const vein = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0.012),
      new THREE.Vector3(0.68, 0.14, 0.012),
    ]),
    new THREE.LineBasicMaterial({ color: 0xc3ac7f, transparent: true, opacity: 0.7 }),
  );
  leaf.add(vein);
}

function createPlant() {
  const plant = new THREE.Group();
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.02, -1.9, 0),
    new THREE.Vector3(-0.15, -1.12, 0.05),
    new THREE.Vector3(0.08, -0.34, 0.02),
    new THREE.Vector3(-0.06, 0.48, 0.05),
    new THREE.Vector3(0.12, 1.28, 0),
    new THREE.Vector3(0.02, 1.92, 0),
  ]);
  plant.add(new THREE.Mesh(
    new THREE.TubeGeometry(stemCurve, 48, 0.022, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x46654e, roughness: 0.62 }),
  ));

  const leafMaterials = [
    new THREE.MeshStandardMaterial({
      color: 0x59775a,
      roughness: 0.72,
      side: THREE.DoubleSide,
    }),
    new THREE.MeshStandardMaterial({
      color: 0x718365,
      roughness: 0.76,
      side: THREE.DoubleSide,
    }),
  ];
  [
    { position: [-0.08, -1.35], angle: 2.77, scale: 0.95, depth: 0.05 },
    { position: [-0.08, -0.84], angle: 0.34, scale: 1.08, depth: 0.14 },
    { position: [0.02, -0.25], angle: 2.94, scale: 1.13, depth: -0.12 },
    { position: [0.02, 0.38], angle: 0.22, scale: 1.08, depth: 0.08 },
    { position: [0.02, 0.96], angle: 2.8, scale: 0.94, depth: -0.1 },
    { position: [0.1, 1.44], angle: 0.36, scale: 0.84, depth: 0.08 },
  ].forEach((leaf, index) => {
    addLeaf(
      plant,
      leafMaterials[index % leafMaterials.length],
      leaf.position,
      leaf.angle,
      leaf.scale,
      leaf.depth,
    );
  });

  const centerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 32, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0xc7a767,
      roughness: 0.22,
      metalness: 0.08,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
    }),
  );
  centerOrb.position.set(0.05, 0.12, 0.6);
  plant.add(centerOrb);
  const innerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 24, 16),
    new THREE.MeshStandardMaterial({ color: 0xf0d99e, roughness: 0.3, metalness: 0.12 }),
  );
  innerOrb.position.set(-0.09, 0.2, 0.96);
  plant.add(innerOrb);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.008, 5, 120),
    new THREE.MeshStandardMaterial({
      color: 0xb4935b,
      metalness: 0.42,
      roughness: 0.48,
      transparent: true,
      opacity: 0.72,
    }),
  );
  outerRing.rotation.set(1.05, 0.3, -0.42);
  plant.add(outerRing);

  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.04, 0.005, 5, 120),
    new THREE.MeshStandardMaterial({
      color: 0x8c9a7a,
      roughness: 0.62,
      transparent: true,
      opacity: 0.5,
    }),
  );
  orbitRing.rotation.set(-0.63, 0.7, 0.38);
  plant.add(orbitRing);

  const pollenMaterial = new THREE.MeshStandardMaterial({
    color: 0xb4935b,
    roughness: 0.35,
    metalness: 0.12,
  });
  [
    [-1.52, 0.72, 0.1],
    [1.49, -0.7, -0.05],
    [1.29, 1.28, -0.15],
  ].forEach((position) => {
    const pollen = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 12, 8),
      pollenMaterial,
    );
    pollen.position.set(...position);
    plant.add(pollen);
  });

  return { plant, outerRing, orbitRing };
}

function createVial() {
  const vial = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xb58d55,
    roughness: 0.18,
    metalness: 0.04,
    transparent: true,
    opacity: 0.48,
    clearcoat: 1,
  });
  const bottleProfile = [
    new THREE.Vector2(0, -0.75),
    new THREE.Vector2(0.31, -0.75),
    new THREE.Vector2(0.4, -0.65),
    new THREE.Vector2(0.4, 0.25),
    new THREE.Vector2(0.34, 0.4),
    new THREE.Vector2(0.18, 0.55),
    new THREE.Vector2(0.16, 0.72),
    new THREE.Vector2(0, 0.72),
  ];
  vial.add(new THREE.Mesh(new THREE.LatheGeometry(bottleProfile, 32), glass));

  const stopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.2, 0.22, 24),
    new THREE.MeshStandardMaterial({ color: 0x80633f, roughness: 0.42, metalness: 0.1 }),
  );
  stopper.position.y = 0.81;
  vial.add(stopper);

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.46, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x355545, roughness: 0.68 }),
  );
  label.position.set(0, -0.18, 0.395);
  vial.add(label);

  const labelRule = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.025),
    new THREE.MeshBasicMaterial({ color: 0xd7c19a }),
  );
  labelRule.position.set(0, -0.16, 0.402);
  vial.add(labelRule);

  const globuleGeometry = new THREE.SphereGeometry(0.075, 16, 12);
  const globuleMaterial = new THREE.MeshStandardMaterial({
    color: 0xf6f3eb,
    roughness: 0.28,
    metalness: 0.04,
  });
  [
    [-0.12, -0.49, 0.12],
    [0.1, -0.4, 0.18],
    [-0.08, -0.3, 0.22],
    [0.14, -0.22, 0.12],
    [-0.15, -0.13, 0.1],
  ].forEach((position) => {
    const globule = new THREE.Mesh(globuleGeometry, globuleMaterial);
    globule.position.set(...position);
    vial.add(globule);
  });

  vial.scale.setScalar(0.42);
  return vial;
}

function disposeScene(scene) {
  const geometries = new Set();
  const materials = new Set();

  scene.traverse((object) => {
    if (object.geometry) {
      geometries.add(object.geometry);
    }

    if (object.material) {
      const objectMaterials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      objectMaterials.forEach((material) => materials.add(material));
    }
  });

  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

export function initScrollScene(sceneContainer, fallbackContainer) {
  const rail = sceneContainer.querySelector('[data-scene-rail]');
  if (!(rail instanceof HTMLElement)) {
    throw new Error('The scroll scene requires a rail element.');
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'scroll-scene__canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });

  if (!context) {
    console.warn('WebGL 2 is unavailable; using the static remedy illustration.');
    return showFallback(sceneContainer, fallbackContainer);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      context,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch (error) {
    console.error('Unable to initialize the scroll scene; using the static remedy illustration.', error);
    return showFallback(sceneContainer, fallbackContainer);
  }

  sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
  fallbackContainer.classList.remove(FALLBACK_CLASS);
  sceneContainer.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 40);
  camera.position.set(0, 0, 8.5);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xf6f3eb, 0x23372e, 1.8));

  const keyLight = new THREE.DirectionalLight(0xffedc9, 2.4);
  keyLight.position.set(-3, 4, 6);
  scene.add(keyLight);

  const fillLight = new THREE.PointLight(0xb58d55, 12, 12);
  fillLight.position.set(3, -1, 4);
  scene.add(fillLight);

  const { plant, outerRing, orbitRing } = createPlant();
  scene.add(plant);

  const vial = createVial();
  scene.add(vial);

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  let frameId = 0;
  let disposed = false;
  let heroVisible = false;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const render = (timestamp = 0) => {
    const progress = getDocumentScrollProgress(
      window.scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight,
    );
    const bounds = sceneContainer.getBoundingClientRect();
    const railBounds = rail.getBoundingClientRect();
    const frustumHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
    const worldUnitsPerPixel = frustumHeight / bounds.height;
    const heroBounds = fallbackContainer.getBoundingClientRect();
    const heroCenterX = heroBounds.left + heroBounds.width / 2;
    const heroCenterY = heroBounds.top + heroBounds.height / 2;
    const plantWorldSize = Math.min(heroBounds.width, heroBounds.height)
      * 0.78
      * worldUnitsPerPixel;
    const plantBaseY = (
      bounds.top + bounds.height / 2 - heroCenterY
    ) * worldUnitsPerPixel;

    plant.scale.setScalar(plantWorldSize / 4.1);
    plant.position.x = (
      heroCenterX - bounds.left - bounds.width / 2
    ) * worldUnitsPerPixel;
    plant.position.y = plantBaseY;
    if (heroVisible && !motionQuery.matches && !document.hidden) {
      const time = timestamp * 0.00035;
      plant.rotation.y = Math.sin(time) * 0.16;
      plant.rotation.x = Math.cos(time * 0.7) * 0.035;
      plant.position.y += Math.sin(time * 1.7) * 0.055 * plant.scale.x;
      outerRing.rotation.z = -0.42 + time * 0.08;
      orbitRing.rotation.y = 0.7 + Math.sin(time * 0.4) * 0.1;
    } else {
      plant.rotation.set(0, 0, 0);
      outerRing.rotation.z = -0.42;
      orbitRing.rotation.y = 0.7;
    }

    vial.position.x = (
      railBounds.left + railBounds.width / 2 - bounds.left - bounds.width / 2
    ) * worldUnitsPerPixel;
    vial.position.y = 1.8 - progress * 3.6;
    vial.rotation.set(0, (progress - 0.5) * 0.35, (progress - 0.5) * 0.16);
    renderer.render(scene, camera);
  };

  const cancelRender = () => {
    if (frameId !== 0) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const renderFrame = (timestamp) => {
    frameId = 0;
    if (disposed || document.hidden || motionQuery.matches) {
      return;
    }

    render(timestamp);
    if (heroVisible) {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  };

  const scheduleRender = () => {
    if (!disposed && !document.hidden && !motionQuery.matches && frameId === 0) {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  };

  const resize = () => {
    const { width, height } = sceneContainer.getBoundingClientRect();
    if (width <= 0 || height <= 0) {
      return;
    }

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    scheduleRender();
  };

  const handleMotionChange = () => {
    const reduceMotion = motionQuery.matches;
    sceneContainer.classList.toggle(SCENE_FALLBACK_CLASS, reduceMotion);
    fallbackContainer.classList.toggle(FALLBACK_CLASS, reduceMotion);
    if (reduceMotion) {
      cancelRender();
    } else {
      resize();
    }
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      cancelRender();
    } else {
      scheduleRender();
    }
  };

  const heroObserver = new IntersectionObserver((entries) => {
    heroVisible = entries.some((entry) => entry.isIntersecting);
    scheduleRender();
  });
  heroObserver.observe(fallbackContainer);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(sceneContainer);
  resizeObserver.observe(fallbackContainer);
  window.addEventListener('scroll', scheduleRender, { passive: true });
  motionQuery.addEventListener('change', handleMotionChange);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  handleMotionChange();

  return () => {
    if (disposed) {
      return;
    }

    disposed = true;
    cancelRender();
    heroObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('scroll', scheduleRender);
    motionQuery.removeEventListener('change', handleMotionChange);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    disposeScene(scene);
    renderer.dispose();
    canvas.remove();
    sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
    fallbackContainer.classList.remove(FALLBACK_CLASS);
  };
}
