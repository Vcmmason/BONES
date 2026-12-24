import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { VRButton } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/webxr/VRButton.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020403);
scene.fog = new THREE.FogExp2(0x020403, 0.035);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);

camera.position.set(0, 1.7, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.xr.enabled = true;
document.body.appendChild(renderer.domElement);
document.body.appendChild(VRButton.createButton(renderer));

const ambientLight = new THREE.HemisphereLight(0x71806c, 0x080b08, 0.25);
scene.add(ambientLight);

// Player flashlight
const flashlight = new THREE.SpotLight(0xffffff, 90, 35, Math.PI / 5, 0.5);
camera.add(flashlight);
flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);
camera.add(flashlight.target);
scene.add(camera);

// Forest ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x101710 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = 0;
scene.add(ground);

// Random forest trees
const treeMaterial = new THREE.MeshStandardMaterial({ color: 0x101a12 });
const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x211a12 });

for (let i = 0; i < 180; i++) {
  const x = (Math.random() - 0.5) * 90;
  const z = (Math.random() - 0.5) * 90;

  if (Math.abs(x) < 4 && Math.abs(z) < 4) continue;

  const height = 5 + Math.random() * 5;

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.5, height, 7),
    trunkMaterial
  );

  trunk.position.set(x, height / 2, z);
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, height * 0.7, 7),
    treeMaterial
  );

  leaves.position.set(x, height * 0.85, z);
  scene.add(leaves);
}

// VR controller models for the in-game hands
const controllers = [];
const handMaterial = new THREE.MeshStandardMaterial({ color: 0xc9c9c9 });

for (let i = 0; i < 2; i++) {
  const controller = renderer.xr.getController(i);
  scene.add(controller);

  const hand = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    handMaterial
  );

  controller.add(hand);
  controllers.push(controller);
}

// Animation loop
renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

console.log('BONES VR initialized');