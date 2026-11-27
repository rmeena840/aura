import * as THREE from 'three';

const FALLBACK_CLASS = 'scene-target--fallback';
const SCENE_FALLBACK_CLASS = 'scroll-scene--fallback';
const CAMERA_FOV = 35;

function showFallback(sceneContainer, targets) {
  sceneContainer.classList.add(SCENE_FALLBACK_CLASS);
  Object.values(targets).forEach((target) => target.classList.add(FALLBACK_CLASS));
  return () => {
    sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
    Object.values(targets).forEach((target) => target.classList.remove(FALLBACK_CLASS));
  };
}

function createLeafShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.14, 0.28, 0.52, 0.36, 0.84, 0.16);
  shape.bezierCurveTo(0.62, -0.09, 0.26, -0.2, 0, 0);
  return shape;
}

function addLeaf(plant, material, position, angle, scale, depth, tilt = 0.22) {
  const leafGroup = new THREE.Group();
  leafGroup.position.set(position[0], position[1], depth);
  leafGroup.rotation.set(tilt, angle * 0.15, angle);
  leafGroup.scale.setScalar(scale);

  const extrudeSettings = {
    steps: 1,
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  };

  const leaf = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createLeafShape(), extrudeSettings),
    material,
  );
  leafGroup.add(leaf);

  const veinCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0.02, 0.01, 0.024),
    new THREE.Vector3(0.36, 0.11, 0.026),
    new THREE.Vector3(0.74, 0.15, 0.022),
  );
  const vein = new THREE.Mesh(
    new THREE.TubeGeometry(veinCurve, 14, 0.007, 6, false),
    new THREE.MeshStandardMaterial({
      color: 0xd7c19a,
      roughness: 0.32,
      metalness: 0.38,
    }),
  );
  leafGroup.add(vein);
  plant.add(leafGroup);
  return leafGroup;
}

function createPlant() {
  const plant = new THREE.Group();

  // Main organic stem
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.02, -1.92, -0.04),
    new THREE.Vector3(-0.16, -1.14, 0.08),
    new THREE.Vector3(0.09, -0.34, 0.04),
    new THREE.Vector3(-0.07, 0.48, 0.09),
    new THREE.Vector3(0.11, 1.28, 0.02),
    new THREE.Vector3(0.01, 1.94, -0.02),
  ]);
  plant.add(new THREE.Mesh(
    new THREE.TubeGeometry(stemCurve, 64, 0.028, 12, false),
    new THREE.MeshPhysicalMaterial({
      color: 0x355545,
      roughness: 0.45,
      metalness: 0.08,
      clearcoat: 0.4,
    }),
  ));

  // Secondary delicate golden filament
  const filamentCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, -1.75, 0.05),
    new THREE.Vector3(0.14, -0.95, -0.08),
    new THREE.Vector3(-0.12, -0.1, 0.12),
    new THREE.Vector3(0.13, 0.72, -0.06),
    new THREE.Vector3(-0.05, 1.56, 0.08),
  ]);
  plant.add(new THREE.Mesh(
    new THREE.TubeGeometry(filamentCurve, 52, 0.009, 8, false),
    new THREE.MeshStandardMaterial({
      color: 0xc7a767,
      roughness: 0.28,
      metalness: 0.62,
    }),
  ));

  const leafMaterials = [
    new THREE.MeshPhysicalMaterial({
      color: 0x3b5e4c,
      roughness: 0.46,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
      side: THREE.DoubleSide,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x5c785c,
      roughness: 0.52,
      metalness: 0.04,
      clearcoat: 0.25,
      side: THREE.DoubleSide,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x738a6d,
      roughness: 0.48,
      metalness: 0.06,
      clearcoat: 0.3,
      side: THREE.DoubleSide,
    }),
  ];

  const leaves = [
    { position: [-0.08, -1.38], angle: 2.74, scale: 0.96, depth: 0.08, tilt: 0.24 },
    { position: [-0.07, -0.88], angle: 0.36, scale: 1.12, depth: 0.16, tilt: -0.2 },
    { position: [0.03, -0.32], angle: 2.91, scale: 1.18, depth: -0.1, tilt: 0.28 },
    { position: [-0.04, 0.08], angle: -0.45, scale: 0.88, depth: 0.22, tilt: -0.3 },
    { position: [0.02, 0.42], angle: 0.24, scale: 1.1, depth: 0.1, tilt: 0.18 },
    { position: [-0.02, 0.78], angle: 3.45, scale: 0.82, depth: -0.16, tilt: -0.22 },
    { position: [0.02, 1.02], angle: 2.78, scale: 0.96, depth: -0.08, tilt: 0.25 },
    { position: [0.09, 1.46], angle: 0.38, scale: 0.86, depth: 0.1, tilt: -0.18 },
  ].map((leaf, index) => addLeaf(
    plant,
    leafMaterials[index % leafMaterials.length],
    leaf.position,
    leaf.angle,
    leaf.scale,
    leaf.depth,
    leaf.tilt,
  ));

  // Luminous glass botanical core orb
  const centerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 48, 36),
    new THREE.MeshPhysicalMaterial({
      color: 0xd9b87c,
      roughness: 0.12,
      metalness: 0.06,
      transparent: true,
      opacity: 0.84,
      transmission: 0.45,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    }),
  );
  centerOrb.position.set(0.05, 0.12, 0.62);
  plant.add(centerOrb);

  // Inner suspended remedy globule cluster inside hero orb
  const innerCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.17, 2),
    new THREE.MeshPhysicalMaterial({
      color: 0xfbf5e6,
      emissive: 0x86663d,
      emissiveIntensity: 0.18,
      roughness: 0.2,
      metalness: 0.15,
      clearcoat: 0.8,
    }),
  );
  innerCore.position.set(0.05, 0.12, 0.62);
  plant.add(innerCore);

  const dewOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 28, 20),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4dfb0,
      roughness: 0.16,
      metalness: 0.18,
      clearcoat: 1,
    }),
  );
  dewOrb.position.set(-0.22, 0.38, 0.98);
  plant.add(dewOrb);

  // Sculptural astrolabe rings
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.76, 0.011, 12, 160),
    new THREE.MeshStandardMaterial({
      color: 0xb4935b,
      metalness: 0.65,
      roughness: 0.28,
      transparent: true,
      opacity: 0.82,
    }),
  );
  outerRing.rotation.set(1.05, 0.3, -0.42);
  plant.add(outerRing);

  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.06, 0.007, 10, 160),
    new THREE.MeshStandardMaterial({
      color: 0x6c846f,
      metalness: 0.35,
      roughness: 0.42,
      transparent: true,
      opacity: 0.58,
    }),
  );
  orbitRing.rotation.set(-0.63, 0.7, 0.38);
  plant.add(orbitRing);

  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.32, 0.006, 10, 128),
    new THREE.MeshStandardMaterial({
      color: 0xd7c19a,
      metalness: 0.5,
      roughness: 0.32,
      transparent: true,
      opacity: 0.5,
    }),
  );
  haloRing.rotation.set(0.32, -0.52, 0.84);
  plant.add(haloRing);

  // Floating botanical essence nodes & homeopathic globules
  const pollenGroup = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xc9a66b,
    roughness: 0.24,
    metalness: 0.45,
  });
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8f5ec,
    roughness: 0.22,
    clearcoat: 0.9,
  });

  const nodePositions = [
    [-1.52, 0.72, 0.14, 0.055, true],
    [1.49, -0.7, -0.05, 0.05, false],
    [1.29, 1.28, -0.15, 0.06, true],
    [-1.24, -1.08, 0.24, 0.048, false],
    [0.85, -1.42, 0.3, 0.042, true],
    [-0.96, 1.48, -0.18, 0.052, false],
    [1.64, 0.24, 0.22, 0.044, true],
  ];

  nodePositions.forEach(([x, y, z, r, isGold]) => {
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(r, 16, 12),
      isGold ? goldMat : pearlMat,
    );
    node.position.set(x, y, z);
    pollenGroup.add(node);
  });
  plant.add(pollenGroup);

  return {
    plant,
    outerRing,
    orbitRing,
    haloRing,
    centerOrb,
    innerCore,
    pollenGroup,
    leaves,
  };
}

function createApproachMedicine() {
  const medicine = new THREE.Group();

  // Amber apothecary glass
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xb58d55,
    roughness: 0.12,
    metalness: 0.05,
    transparent: true,
    opacity: 0.56,
    transmission: 0.38,
    ior: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });

  const bottleProfile = [
    new THREE.Vector2(0, -0.78),
    new THREE.Vector2(0.32, -0.78),
    new THREE.Vector2(0.42, -0.66),
    new THREE.Vector2(0.42, 0.26),
    new THREE.Vector2(0.35, 0.42),
    new THREE.Vector2(0.19, 0.56),
    new THREE.Vector2(0.17, 0.74),
    new THREE.Vector2(0.2, 0.76),
    new THREE.Vector2(0, 0.76),
  ];
  medicine.add(new THREE.Mesh(new THREE.LatheGeometry(bottleProfile, 48), glass));

  // Brass collar ring
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.185, 0.02, 12, 36),
    new THREE.MeshStandardMaterial({
      color: 0xc7a767,
      roughness: 0.28,
      metalness: 0.68,
    }),
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.68;
  medicine.add(collar);

  // Natural cork/wood stopper
  const stopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.19, 0.25, 32),
    new THREE.MeshStandardMaterial({
      color: 0x7b5e3b,
      roughness: 0.48,
      metalness: 0.12,
    }),
  );
  stopper.position.y = 0.84;
  medicine.add(stopper);

  // Wrap-around botanical band (curved cylinder segment)
  const labelGeo = new THREE.CylinderGeometry(0.424, 0.424, 0.34, 32, 1, true, -0.62, 1.24);
  const label = new THREE.Mesh(
    labelGeo,
    new THREE.MeshStandardMaterial({
      color: 0x2d4c3d,
      roughness: 0.58,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
  );
  label.position.y = -0.16;
  medicine.add(label);

  const labelRuleGeo = new THREE.CylinderGeometry(0.427, 0.427, 0.026, 32, 1, true, -0.42, 0.84);
  const labelRule = new THREE.Mesh(
    labelRuleGeo,
    new THREE.MeshStandardMaterial({
      color: 0xd7c19a,
      roughness: 0.3,
      metalness: 0.55,
    }),
  );
  labelRule.position.y = -0.14;
  medicine.add(labelRule);

  // Sacred geometry orbit ring around bottle
  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.006, 10, 96),
    new THREE.MeshStandardMaterial({
      color: 0xb4935b,
      roughness: 0.34,
      metalness: 0.52,
      transparent: true,
      opacity: 0.55,
    }),
  );
  auraRing.rotation.set(1.18, 0.24, -0.3);
  auraRing.position.y = -0.06;
  medicine.add(auraRing);

  // Pearl homeopathic globules inside bottle
  const globuleGeometry = new THREE.SphereGeometry(0.072, 20, 16);
  const globuleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf8f5ed,
    roughness: 0.2,
    metalness: 0.04,
    clearcoat: 0.85,
  });
  [
    [-0.14, -0.58, 0.12],
    [0.12, -0.56, 0.16],
    [0.0, -0.54, -0.14],
    [-0.12, -0.45, 0.15],
    [0.11, -0.41, 0.18],
    [-0.08, -0.31, 0.22],
    [0.15, -0.24, 0.11],
    [-0.16, -0.15, 0.09],
    [0.04, -0.35, -0.12],
    [-0.05, -0.48, 0.02],
  ].forEach((position) => {
    const globule = new THREE.Mesh(globuleGeometry, globuleMaterial);
    globule.position.set(...position);
    medicine.add(globule);
  });

  return medicine;
}

function createPractitionerMedicine() {
  const medicine = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xd7c19a,
    roughness: 0.14,
    metalness: 0.04,
    transparent: true,
    opacity: 0.6,
    transmission: 0.35,
    ior: 1.48,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  });

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.48, 1.08, 48),
    glass,
  );
  body.position.y = -0.08;
  medicine.add(body);

  const shoulder = new THREE.Mesh(
    new THREE.TorusGeometry(0.39, 0.08, 16, 48),
    glass,
  );
  shoulder.rotation.x = Math.PI / 2;
  shoulder.position.y = 0.44;
  medicine.add(shoulder);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.31, 0.24, 36),
    glass,
  );
  neck.position.y = 0.56;
  medicine.add(neck);

  const stopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.28, 0.25, 36),
    new THREE.MeshStandardMaterial({
      color: 0x80633f,
      roughness: 0.36,
      metalness: 0.14,
    }),
  );
  stopper.position.y = 0.79;
  medicine.add(stopper);

  const stopperCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.04, 36),
    new THREE.MeshStandardMaterial({
      color: 0xc7a767,
      roughness: 0.28,
      metalness: 0.58,
    }),
  );
  stopperCap.position.y = 0.91;
  medicine.add(stopperCap);

  const globuleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf6f3eb,
    roughness: 0.22,
    clearcoat: 0.85,
  });
  const globuleGeo = new THREE.SphereGeometry(0.084, 20, 16);
  [
    [-0.22, -0.38, 0.29],
    [0.02, -0.3, 0.42],
    [0.23, -0.4, 0.28],
    [-0.11, -0.12, 0.43],
    [0.15, 0.02, 0.36],
    [-0.18, -0.24, -0.22],
    [0.16, -0.22, -0.24],
    [0.0, -0.42, 0.04],
    [-0.04, -0.05, 0.12],
  ].forEach((position) => {
    const globule = new THREE.Mesh(globuleGeo, globuleMaterial);
    globule.position.set(...position);
    medicine.add(globule);
  });

  // Subtle brass pedestal ring beneath jar
  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.012, 12, 72),
    new THREE.MeshStandardMaterial({
      color: 0xd7c19a,
      roughness: 0.3,
      metalness: 0.62,
      transparent: true,
      opacity: 0.65,
    }),
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -0.64;
  medicine.add(baseRing);

  return medicine;
}

function placeVisual(object, target, viewport, worldUnitsPerPixel, dimensions, fill) {
  const bounds = target.getBoundingClientRect();
  if (bounds.width <= 0 || bounds.height <= 0) {
    return;
  }

  object.position.x = (
    bounds.left + bounds.width / 2 - viewport.left - viewport.width / 2
  ) * worldUnitsPerPixel;
  object.position.y = (
    viewport.top + viewport.height / 2 - bounds.top - bounds.height / 2
  ) * worldUnitsPerPixel;
  object.scale.setScalar(Math.min(
    (bounds.width * worldUnitsPerPixel * fill) / dimensions[0],
    (bounds.height * worldUnitsPerPixel * fill) / dimensions[1],
  ));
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

export function initScrollScene(sceneContainer, targets) {
  const targetNames = ['hero', 'approach', 'practitioner'];
  targetNames.forEach((name) => {
    if (!(targets[name] instanceof HTMLElement)) {
      throw new Error(`The scroll scene requires a ${name} target.`);
    }
  });

  if (!sceneContainer.isConnected) {
    throw new Error('The scroll scene container must be connected to the document.');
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
    console.warn('WebGL 2 is unavailable; using static scene illustrations.');
    return showFallback(sceneContainer, targets);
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
    console.error('Unable to initialize the scroll scene; using static illustrations.', error);
    return showFallback(sceneContainer, targets);
  }

  sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
  Object.values(targets).forEach((target) => target.classList.remove(FALLBACK_CLASS));
  sceneContainer.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 40);
  camera.position.set(0, 0, 8.5);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xfbf9f4, 0x1d3128, 1.95));

  const keyLight = new THREE.DirectionalLight(0xffefd2, 2.65);
  keyLight.position.set(-3.4, 4.4, 6.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd7c19a, 1.35);
  rimLight.position.set(4.2, 2.5, -3.5);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xb58d55, 13, 14);
  fillLight.position.set(3.2, -1.2, 4.2);
  scene.add(fillLight);

  const {
    plant,
    outerRing,
    orbitRing,
    haloRing,
    innerCore,
    pollenGroup,
  } = createPlant();
  scene.add(plant);

  const approachMedicine = createApproachMedicine();
  scene.add(approachMedicine);

  const practitionerMedicine = createPractitionerMedicine();
  scene.add(practitionerMedicine);

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  let frameId = 0;
  let disposed = false;
  const visibleTargets = new Set();
  const targetNamesByElement = new Map(
    Object.entries(targets).map(([name, target]) => [target, name]),
  );
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Smooth pointer parallax state
  const pointer = {
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    active: false,
  };

  const render = (timestamp = 0) => {
    const bounds = sceneContainer.getBoundingClientRect();
    const frustumHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));
    const worldUnitsPerPixel = frustumHeight / bounds.height;

    placeVisual(plant, targets.hero, bounds, worldUnitsPerPixel, [4.1, 4.1], 0.8);
    placeVisual(approachMedicine, targets.approach, bounds, worldUnitsPerPixel, [0.95, 1.74], 0.8);
    placeVisual(practitionerMedicine, targets.practitioner, bounds, worldUnitsPerPixel, [1.14, 1.48], 0.78);

    // Lerp pointer parallax
    pointer.currentX += (pointer.targetX - pointer.currentX) * 0.075;
    pointer.currentY += (pointer.targetY - pointer.currentY) * 0.075;

    if (visibleTargets.has('hero') && !motionQuery.matches && !document.hidden) {
      const time = timestamp * 0.00038;
      plant.rotation.y = Math.sin(time) * 0.18 + pointer.currentX * 0.34;
      plant.rotation.x = Math.cos(time * 0.7) * 0.045 - pointer.currentY * 0.22;
      plant.position.y += Math.sin(time * 1.65) * 0.055 * plant.scale.x;
      outerRing.rotation.z = -0.42 + time * 0.11 + pointer.currentX * 0.18;
      orbitRing.rotation.y = 0.7 + Math.sin(time * 0.45) * 0.14;
      haloRing.rotation.x = 0.32 + time * 0.15;
      innerCore.rotation.y = time * 0.45;
      innerCore.rotation.x = time * 0.28;
      pollenGroup.rotation.y = Math.sin(time * 0.5) * 0.12 - pointer.currentX * 0.15;
    } else {
      plant.rotation.set(0, 0, 0);
      outerRing.rotation.z = -0.42;
      orbitRing.rotation.y = 0.7;
      haloRing.rotation.x = 0.32;
    }

    if (visibleTargets.has('approach') && !motionQuery.matches && !document.hidden) {
      const time = timestamp * 0.00032;
      approachMedicine.rotation.y = time + pointer.currentX * 0.42;
      approachMedicine.rotation.x = Math.sin(time * 1.4) * 0.05 - pointer.currentY * 0.16;
      approachMedicine.position.y += Math.sin(time * 2.1) * 0.035 * approachMedicine.scale.x;
    } else {
      approachMedicine.rotation.set(0, 0, 0);
    }

    // Practitioner jar stays serene and grounded, with subtle micro-response if pointer moves
    if (visibleTargets.has('practitioner') && !motionQuery.matches && !document.hidden) {
      practitionerMedicine.rotation.y = pointer.currentX * 0.16;
      practitionerMedicine.rotation.x = -pointer.currentY * 0.08;
    } else {
      practitionerMedicine.rotation.set(0, 0, 0);
    }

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
    const pointerSettling = Math.abs(pointer.targetX - pointer.currentX) > 0.002
      || Math.abs(pointer.targetY - pointer.currentY) > 0.002;

    if (
      visibleTargets.has('hero')
      || visibleTargets.has('approach')
      || (visibleTargets.has('practitioner') && pointerSettling)
    ) {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  };

  const scheduleRender = () => {
    if (!disposed && !document.hidden && !motionQuery.matches && frameId === 0) {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  };

  const handlePointerMove = (event) => {
    if (motionQuery.matches) {
      return;
    }
    const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
    pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    pointer.active = true;
    scheduleRender();
  };

  const handlePointerLeave = () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
    pointer.active = false;
    scheduleRender();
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
    Object.values(targets).forEach((target) => {
      target.classList.toggle(FALLBACK_CLASS, reduceMotion);
    });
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

  const targetObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const name = targetNamesByElement.get(entry.target);
      if (!name) {
        return;
      }

      if (entry.isIntersecting) {
        visibleTargets.add(name);
      } else {
        visibleTargets.delete(name);
      }
    });
    scheduleRender();
  });
  Object.values(targets).forEach((target) => targetObserver.observe(target));

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(sceneContainer);
  Object.values(targets).forEach((target) => resizeObserver.observe(target));
  window.addEventListener('scroll', scheduleRender, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  motionQuery.addEventListener('change', handleMotionChange);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  handleMotionChange();

  return () => {
    if (disposed) {
      return;
    }

    disposed = true;
    cancelRender();
    targetObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('scroll', scheduleRender);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerleave', handlePointerLeave);
    motionQuery.removeEventListener('change', handleMotionChange);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    disposeScene(scene);
    renderer.dispose();
    canvas.remove();
    sceneContainer.classList.remove(SCENE_FALLBACK_CLASS);
    Object.values(targets).forEach((target) => target.classList.remove(FALLBACK_CLASS));
  };
}
