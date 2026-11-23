import * as THREE from 'three';

const FALLBACK_CLASS = 'hero__visual--fallback';

function showFallback(container) {
  container.classList.add(FALLBACK_CLASS);
  return () => container.classList.remove(FALLBACK_CLASS);
}

function createLeafShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.13, 0.24, 0.48, 0.32, 0.78, 0.16);
  shape.bezierCurveTo(0.59, -0.07, 0.24, -0.18, 0, 0);
  return shape;
}

function addLeaf(plant, material, position, angle, scale, depth) {
  const shape = createLeafShape();
  const geometry = new THREE.ShapeGeometry(shape, 16);
  const leaf = new THREE.Mesh(geometry, material);

  leaf.position.set(position[0], position[1], depth);
  leaf.rotation.z = angle;
  leaf.scale.setScalar(scale);
  plant.add(leaf);

  const veinGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0.012),
    new THREE.Vector3(0.68, 0.14, 0.012),
  ]);
  const vein = new THREE.Line(
    veinGeometry,
    new THREE.LineBasicMaterial({ color: 0xc3ac7f, transparent: true, opacity: 0.7 }),
  );
  leaf.add(vein);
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

export function initHeroScene(container) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero__canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });

  if (!context) {
    console.warn('WebGL 2 is unavailable; using the static hero artwork.');
    return showFallback(container);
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
    console.error('Unable to initialize the hero WebGL scene; using the static hero artwork.', error);
    return showFallback(container);
  }

  container.classList.remove(FALLBACK_CLASS);
  container.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 0, 8.5);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xf7f1df, 0x324b3f, 2.1));

  const keyLight = new THREE.DirectionalLight(0xffedc9, 3.2);
  keyLight.position.set(-3, 5, 6);
  scene.add(keyLight);

  const fillLight = new THREE.PointLight(0xb58d55, 22, 14);
  fillLight.position.set(3, -1, 4);
  scene.add(fillLight);

  const plant = new THREE.Group();
  scene.add(plant);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.02, -1.9, 0),
    new THREE.Vector3(-0.15, -1.12, 0.05),
    new THREE.Vector3(0.08, -0.34, 0.02),
    new THREE.Vector3(-0.06, 0.48, 0.05),
    new THREE.Vector3(0.12, 1.28, 0),
    new THREE.Vector3(0.02, 1.92, 0),
  ]);
  const stem = new THREE.Mesh(
    new THREE.TubeGeometry(stemCurve, 48, 0.022, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x46654e, roughness: 0.62 }),
  );
  plant.add(stem);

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

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  let frameId = 0;
  let disposed = false;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    if (width <= 0 || height <= 0) {
      return;
    }

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  };

  const stopAnimation = () => {
    if (frameId !== 0) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const animate = (timestamp) => {
    frameId = 0;
    if (disposed || document.hidden || motionQuery.matches) {
      return;
    }

    const time = timestamp * 0.00035;
    plant.rotation.y = Math.sin(time) * 0.16;
    plant.rotation.x = Math.cos(time * 0.7) * 0.035;
    plant.position.y = Math.sin(time * 1.7) * 0.055;
    outerRing.rotation.z = -0.42 + time * 0.08;
    orbitRing.rotation.y = 0.7 + Math.sin(time * 0.4) * 0.1;
    render();
    frameId = window.requestAnimationFrame(animate);
  };

  const startAnimation = () => {
    if (!disposed && !document.hidden && !motionQuery.matches && frameId === 0) {
      frameId = window.requestAnimationFrame(animate);
    }
  };

  const handleMotionChange = () => {
    if (motionQuery.matches) {
      stopAnimation();
      render();
    } else {
      startAnimation();
    }
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  motionQuery.addEventListener('change', handleMotionChange);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  resize();
  startAnimation();

  return () => {
    if (disposed) {
      return;
    }

    disposed = true;
    stopAnimation();
    resizeObserver.disconnect();
    motionQuery.removeEventListener('change', handleMotionChange);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    disposeScene(scene);
    renderer.dispose();
    canvas.remove();
    container.classList.remove(FALLBACK_CLASS);
  };
}
