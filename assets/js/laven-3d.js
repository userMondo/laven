// LAVEN Studio — Real-Time Three.js PBR Engine for Blender 4.5 .glb Assets
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function mountLaven3D(canvas, options = {}) {
  const {
    modelUrl,
    mode = 'monolith',        // 'monolith' | 'product' | 'flythrough' | 'inspector'
    bgColor = null,           // hex string or null for transparent
    exposure = 1.15,
    cameraPos = [0, 0.25, 4.1],
    fov = 34,
    interactiveDrag = false,
    onReady = null,
  } = options;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: bgColor === null,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (bgColor !== null) renderer.setClearColor(bgColor, 1);

  const scene = new THREE.Scene();
  if (bgColor !== null) scene.background = new THREE.Color(bgColor);
  if (mode === 'flythrough') {
    scene.fog = new THREE.FogExp2(bgColor || 0x141210, 0.042);
  }

  // Real studio HDRI reflection map via RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = mode === 'monolith' ? 0.95 : 1.05;

  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 60);
  camera.position.set(...cameraPos);

  // Three-point luxury architectural lighting rig
  const keyLight = new THREE.DirectionalLight(0xfff1dc, mode === 'monolith' ? 2.8 : 2.4);
  keyLight.position.set(4.5, 6.0, 5.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd9e6ff, mode === 'monolith' ? 1.5 : 1.1);
  rimLight.position.set(-5.0, 3.0, -4.0);
  scene.add(rimLight);

  const warmFill = new THREE.PointLight(0xd4a66a, mode === 'monolith' ? 2.4 : 1.5, 14);
  warmFill.position.set(-2.5, -1.5, 3.2);
  scene.add(warmFill);

  const root = new THREE.Group();
  scene.add(root);

  const loader = new GLTFLoader();
  let currentModel = null;
  let orbitRings = [];
  let phoneNode = null;
  let meridianRing = null;
  let meridianSphere = null;
  let wireframeOn = false;

  function loadModel(url) {
    return new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          if (currentModel) root.remove(currentModel);
          currentModel = gltf.scene;
          orbitRings = [];
          phoneNode = null;
          meridianRing = null;
          meridianSphere = null;

          // Center & normalize scale for monolith / product / inspector
          if (mode !== 'flythrough') {
            const box = new THREE.Box3().setFromObject(currentModel);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            currentModel.position.sub(center);
            if (mode === 'inspector') {
              const maxDim = Math.max(size.x, size.y, size.z, 0.001);
              const s = 2.05 / maxDim;
              currentModel.scale.setScalar(s);
              currentModel.position.multiplyScalar(s);
            }
          }

          currentModel.traverse((obj) => {
            if (obj.name.startsWith('Orbit_Ring')) orbitRings.push(obj);
            if (obj.name === 'Phone_Root') phoneNode = obj;
            if (obj.name === 'Brass_Meridian_Ring') meridianRing = obj;
            if (obj.name === 'Brass_Meridian_Sphere') meridianSphere = obj;
            if (obj.isMesh && obj.material) {
              obj.material.wireframe = wireframeOn;
            }
          });

          root.add(currentModel);
          if (onReady) onReady(currentModel);
          resolve(currentModel);
        },
        undefined,
        (err) => {
          console.error('Laven 3D load error:', err);
          reject(err);
        }
      );
    });
  }

  function resize() {
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement || canvas);
  resize();

  // Pointer & Drag interaction state
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const drag = { active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0, targetY: 0, targetX: 0 };
  let scrollProgress = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    pointer.tx = nx;
    pointer.ty = ny;
    if (drag.active) {
      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.targetY += dx * 0.0085;
      drag.targetX = Math.max(-0.55, Math.min(0.55, drag.targetX + dy * 0.006));
    }
  }, { passive: true });

  if (interactiveDrag) {
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', (e) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
    });
    window.addEventListener('pointerup', () => {
      drag.active = false;
      canvas.style.cursor = 'grab';
    });
  }

  function updateScroll() {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxS));
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  let phoneBaseY = null;

  function animate() {
    requestAnimationFrame(animate);
    const t = reduced ? 0 : clock.getElapsedTime();

    pointer.x += (pointer.tx - pointer.x) * 0.055;
    pointer.y += (pointer.ty - pointer.y) * 0.055;
    drag.rotY += (drag.targetY - drag.rotY) * 0.09;
    drag.rotX += (drag.targetX - drag.rotX) * 0.09;

    if (mode === 'monolith') {
      root.rotation.y = t * 0.24 + pointer.x * 0.42 + scrollProgress * 1.4;
      root.rotation.x = 0.08 + pointer.y * 0.2 + Math.sin(t * 0.6) * 0.05;
      root.position.y = Math.sin(t * 0.9) * 0.07;
      orbitRings.forEach((ring, i) => {
        ring.rotation.z += (i % 2 === 0 ? 0.004 : -0.003);
      });
    } else if (mode === 'product' || mode === 'inspector') {
      const idleYaw = drag.active ? 0 : Math.sin(t * 0.45) * 0.28;
      root.rotation.y = -0.18 + drag.rotY + idleYaw + pointer.x * 0.14 + (mode === 'product' ? scrollProgress * 0.9 : 0);
      root.rotation.x = 0.06 + drag.rotX + pointer.y * 0.08;
      if (phoneNode) {
        if (phoneBaseY === null) phoneBaseY = phoneNode.position.y;
        phoneNode.position.y = phoneBaseY + Math.sin(t * 1.35) * 0.045;
      }
      orbitRings.forEach((ring, i) => {
        ring.rotation.z += (i % 2 === 0 ? 0.0045 : -0.0032);
      });
    } else if (mode === 'flythrough') {
      // Scroll physically dollies the camera THROUGH the 3 travertine portals!
      const targetZ = 4.4 - scrollProgress * 6.8;
      const targetY = 0.28 + Math.sin(scrollProgress * Math.PI) * 0.18 - pointer.y * 0.18;
      const targetX = pointer.x * 0.34;
      camera.position.x += (targetX - camera.position.x) * 0.06;
      camera.position.y += (targetY - camera.position.y) * 0.06;
      camera.position.z += (targetZ - camera.position.z) * 0.07;
      camera.lookAt(0, 0.12, camera.position.z - 4.2);

      if (meridianRing) {
        meridianRing.rotation.y = t * 0.55;
        meridianRing.rotation.x = Math.sin(t * 0.4) * 0.35 + 1.25;
      }
      if (meridianSphere) {
        meridianSphere.position.y = 0.12 + Math.sin(t * 1.1) * 0.06;
      }
    }

    renderer.render(scene, camera);
  }

  if (modelUrl) loadModel(modelUrl);
  animate();

  return {
    loadModel,
    setWireframe(flag) {
      wireframeOn = !!flag;
      if (currentModel) {
        currentModel.traverse((obj) => {
          if (obj.isMesh && obj.material) obj.material.wireframe = wireframeOn;
        });
      }
    },
    resetRotation() {
      drag.targetX = 0;
      drag.targetY = 0;
    },
  };
}
