import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { VRButton } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/webxr/VRButton.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

import { createForest } from './map.js';
import { createMonster } from './monster.js';
import { setupMobileControls } from './mobile-controls.js';
import { createBoneSystem } from './bones.js';
import { createArms } from './arms.js';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020403);
scene.fog = new THREE.FogExp2(0x020403, 0.025);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  250
);

camera.position.set(0, 1.7, 5);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.xr.enabled = true;
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// LIGHTING
scene.add(new THREE.HemisphereLight(0x52634e, 0x080a08, 0.3));

// FLASHLIGHT
const flashlight = new THREE.SpotLight(
  0xffffff,
  110,
  45,
  Math.PI / 5,
  0.5
);

camera.add(flashlight);
flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);
camera.add(flashlight.target);
scene.add(camera);

// FOREST
createForest(scene);

// PLAYER MODEL
const loader = new GLTFLoader();
const playerModel = new THREE.Group();
scene.add(playerModel);

loader.load('./Skeleton_Rigged.glb', (gltf) => {
  const model = gltf.scene;
  model.scale.set(1, 1, 1);
  playerModel.add(model);
  console.log('Player skeleton loaded');
});

// MONSTER
const monster = createMonster(scene);

// BONE SYSTEM
const boneSystem = createBoneSystem();

// MOBILE CONTROLS
const mobile = setupMobileControls(camera);

// VR CONTROLLERS
const leftController = renderer.xr.getController(0);
const rightController = renderer.xr.getController(1);

scene.add(leftController);
scene.add(rightController);

const arms = createArms(
  leftController,
  rightController,
  scene
);

// VR BUTTON
document.body.appendChild(VRButton.createButton(renderer));

// START SCREEN
document.getElementById('startButton').addEventListener('click', () => {
  document.getElementById('startScreen').style.display = 'none';
});

// MOVEMENT
let velocity = new THREE.Vector3();
let previousTime = 0;

renderer.setAnimationLoop((time) => {
  const delta = Math.min((time - previousTime) / 1000, 0.05);
  previousTime = time;

  const inVR = renderer.xr.isPresenting;

  if (!inVR) {
    const movement = mobile.getMovement();

    const forward = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(camera.quaternion);

    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3(1, 0, 0)
      .applyQuaternion(camera.quaternion);

    right.y = 0;
    right.normalize();

    velocity.addScaledVector(forward, -movement.y * 12 * delta);
    velocity.addScaledVector(right, movement.x * 12 * delta);

    camera.position.addScaledVector(velocity, delta);

    velocity.multiplyScalar(0.9);
    camera.position.y = 1.7;
  } else {
    arms.update();
  }

  playerModel.position.set(
    camera.position.x,
    0,
    camera.position.z
  );

  monster.update(camera.position, delta);

  renderer.render(scene, camera);
});

// RESIZE
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

console.log('BONES VR engine started');