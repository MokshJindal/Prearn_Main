/* Prearnothon — background/scene.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.5 scene, camera, renderer ---------- */
function initScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#000000');
  scene.fog = new THREE.FogExp2('#000000', 0.01);

  camera = new THREE.PerspectiveCamera(50, sizes.width / sizes.height, 0.1, 100);
  camera.position.set(0, 0.2, 4.0);
  scene.add(camera);

  createBackgroundShader();

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mqMobile.matches ? 1.25 : 1.75));
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  scene.add(new THREE.AmbientLight('#ffffff', 0.1));
}
