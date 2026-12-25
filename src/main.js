import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { VRButton } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/webxr/VRButton.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

import { createForest } from './map.js';
import { createMonster } from './monster.js';
import { setupMobileControls } from './mobile-controls.js';
import { createBoneSystem } from './bones.js';
import { createArms } from './arms.js';
import { createMovement } from './movement.js';
import { setupVRControls } from './vr-controls.js';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d0b);
scene.fog = new THREE.FogExp2(0x080d0b, 0.035);

// PLAYER RIG
const playerRig = new THREE.Group();
playerRig.position.set(0, 0, 5);
scene.add(playerRig);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 1.7, 0);
playerRig.add(camera);

// LIGHTING
const ambientLight = new THREE.HemisphereLight(
  0x647060,
  0x101510,
  0.35
);
scene.add(ambientLight);

// FLASHLIGHT
const flashlight = new THREE.SpotLight(
  0xfff1cf,
  35,
  35,
  Math.PI / 5,
  0.45,
  1
);

flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);

camera.add(flashlight);
camera.add(flashlight.target);

// RENDERER
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.xr.enabled = true;
renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);

// FOREST
createForest(scene);

// PLAYER MODEL
const loader = new GLTFLoader();
let playerModel = null;

loader.load(
  './Skeleton_Rigged.glb',
  (gltf) => {
    playerModel = gltf.scene;
    playerModel.scale.setScalar(1);
    playerRig.add(playerModel);
  },
  undefined,
  (error) => {
    console.error('Player model failed to load:', error);
  }
);

// MONSTER
const monster = createMonster(scene);

// BONES
const boneSystem = createBoneSystem();

// MOBILE CONTROLS
const mobile = setupMobileControls(camera);

// VR CONTROLLERS
const vrControls = setupVRControls(renderer, scene);

const leftController = vrControls.leftController;
const rightController = vrControls.rightController;

// VR HANDS
const arms = createArms(
  leftController,
  rightController,
  scene
);

// VR MOVEMENT
const vrMovement = createMovement();

// VR BUTTON
const vrButton = VRButton.createButton(renderer);
document.body.appendChild(vrButton);

// START SCREEN
const startScreen = document.createElement('div');

startScreen.innerHTML = `
  <div style="
    position: fixed;
    inset: 0;
    background: #050807;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    font-family: Arial, sans-serif;
    z-index: 5;
  ">
    <h1 style="font-size: 52px; letter-spacing: 8px;">BONES</h1>
    <p>THE FOREST IS NOT EMPTY</p>
    <button id="startGame" style="
      padding: 16px 45px;
      font-size: 18px;
      background: #d8d8d8;
      border: none;
      cursor: pointer;
    ">ENTER THE FOREST</button>
  </div>
`;

document.body.appendChild(startScreen);

document.getElementById('startGame').addEventListener('click', () => {
  startScreen.remove();
});

// ANIMATION
const clock = new THREE.Clock();

function animate() {
  const delta = Math.min(clock.getDelta(), 0.05);

  if (renderer.xr.isPresenting) {
    arms.update();

    vrMovement.update(
      arms.leftHand,
      arms.rightHand,
      playerRig,
      delta
    );
  } else {
    const movement = mobile.getMovement();

    const forward = new THREE.Vector3(0, 0, -1);
    const right = new THREE.Vector3(1, 0, 0);

    forward.applyQuaternion(camera.quaternion);
    right.applyQuaternion(camera.quaternion);

    forward.y = 0;
    right.y = 0;

    forward.normalize();
    right.normalize();

    playerRig.position.addScaledVector(
      forward,
      movement.y * 3 * delta
    );

    playerRig.position.addScaledVector(
      right,
      movement.x * 3 * delta
    );
  }

  if (monster && typeof monster.update === 'function') {
    monster.update(playerRig.position, delta);
  }

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// RESIZE
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});

console.log('BONES initialized');