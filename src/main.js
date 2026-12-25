
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { VRButton } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/webxr/VRButton.js';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050806);
scene.fog = new THREE.FogExp2(0x050806, 0.025);

const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 250);
camera.position.set(0, 1.7, 5);

const player = new THREE.Group();
player.add(camera);
scene.add(player);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.xr.enabled = true;
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// LIGHTING
scene.add(new THREE.HemisphereLight(0x687565, 0x101510, 0.4));

const flashlight = new THREE.SpotLight(0xffedc2, 45, 45, Math.PI / 5, 0.5);
camera.add(flashlight);
flashlight.position.set(0, 0, 0);
flashlight.target.position.set(0, 0, -1);
camera.add(flashlight.target);

// GROUND
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x172019, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// FOREST
const treeMaterial = new THREE.MeshStandardMaterial({ color: 0x101810 });
const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x241a12 });

for (let i = 0; i < 300; i++) {
  const x = (Math.random() - 0.5) * 180;
  const z = (Math.random() - 0.5) * 180;

  if (Math.abs(x) < 5 && z > -8 && z < 12) continue;

  const height = 5 + Math.random() * 6;

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.4, height, 7),
    trunkMaterial
  );
  trunk.position.set(x, height / 2, z);
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, height * 0.65, 7),
    treeMaterial
  );
  leaves.position.set(x, height * 0.9, z);
  scene.add(leaves);
}

// CABIN
const cabin = new THREE.Mesh(
  new THREE.BoxGeometry(6, 3, 5),
  new THREE.MeshStandardMaterial({ color: 0x29221a })
);
cabin.position.set(-15, 1.5, -20);
scene.add(cabin);

// MONSTER
const monster = new THREE.Group();
monster.position.set(15, 0, -20);
scene.add(monster);

let monsterLoaded = false;

new GLTFLoader().load(
  './Skeleton_Rigged.glb',
  gltf => {
    monster.add(gltf.scene);
    gltf.scene.scale.setScalar(1);
    monsterLoaded = true;
    console.log('BONES monster loaded');
  },
  undefined,
  error => console.error('Monster model failed to load:', error)
);

// FALLBACK MONSTER
const fallback = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.5, 1.5, 4, 8),
  new THREE.MeshStandardMaterial({ color: 0x777777 })
);
fallback.position.y = 1.3;
monster.add(fallback);

// MOBILE CONTROLS
const joystick = document.createElement('div');
joystick.style.cssText = `
position:fixed;left:25px;bottom:30px;width:125px;height:125px;
border-radius:50%;background:#ffffff22;border:2px solid #ffffff55;
z-index:10;touch-action:none;
`;
document.body.appendChild(joystick);

const stick = document.createElement('div');
stick.style.cssText = `
position:absolute;left:39px;top:39px;width:45px;height:45px;
border-radius:50%;background:#ccccccbb;
`;
joystick.appendChild(stick);

const lookArea = document.createElement('div');
lookArea.style.cssText = `
position:fixed;right:0;top:0;width:65%;height:100%;
z-index:2;touch-action:none;
`;
document.body.appendChild(lookArea);

let moveX = 0;
let moveY = 0;
let joystickId = null;
let lookId = null;
let lookX = 0;
let lookY = 0;
let yaw = 0;
let pitch = 0;

joystick.addEventListener('pointerdown', e => {
  e.preventDefault();
  joystickId = e.pointerId;
  joystick.setPointerCapture(e.pointerId);
  updateJoystick(e);
});

joystick.addEventListener('pointermove', e => {
  if (e.pointerId === joystickId) updateJoystick(e);
});

function updateJoystick(e) {
  const rect = joystick.getBoundingClientRect();
  let x = e.clientX - rect.left - rect.width / 2;
  let y = e.clientY - rect.top - rect.height / 2;
  const distance = Math.hypot(x, y);
  if (distance > 40) {
    x *= 40 / distance;
    y *= 40 / distance;
  }
  moveX = x / 40;
  moveY = -y / 40;
  stick.style.transform = `translate(${x}px,${y}px)`;
}

function resetJoystick(e) {
  if (e.pointerId !== joystickId) return;
  joystickId = null;
  moveX = 0;
  moveY = 0;
  stick.style.transform = 'translate(0,0)';
}

joystick.addEventListener('pointerup', resetJoystick);
joystick.addEventListener('pointercancel', resetJoystick);

lookArea.addEventListener('pointerdown', e => {
  lookId = e.pointerId;
  lookX = e.clientX;
  lookY = e.clientY;
  lookArea.setPointerCapture(e.pointerId);
});

lookArea.addEventListener('pointermove', e => {
  if (e.pointerId !== lookId || renderer.xr.isPresenting) return;

  yaw -= (e.clientX - lookX) * 0.004;
  pitch -= (e.clientY - lookY) * 0.004;
  pitch = THREE.MathUtils.clamp(pitch, -1.35, 1.35);

  camera.rotation.set(pitch, yaw, 0, 'YXZ');

  lookX = e.clientX;
  lookY = e.clientY;
});

function resetLook(e) {
  if (e.pointerId === lookId) lookId = null;
}
lookArea.addEventListener('pointerup', resetLook);
lookArea.addEventListener('pointercancel', resetLook);

// VR CONTROLLERS
const leftController = renderer.xr.getController(0);
const rightController = renderer.xr.getController(1);
scene.add(leftController, rightController);

const previousLeft = new THREE.Vector3();
const previousRight = new THREE.Vector3();
let handsReady = false;

// START SCREEN
const screen = document.createElement('div');
screen.style.cssText = `
position:fixed;inset:0;background:#050807;color:white;
display:flex;flex-direction:column;align-items:center;
justify-content:center;font-family:Arial;z-index:30;
`;
screen.innerHTML = `
<h1 style="font-size:55px;letter-spacing:10px">BONES</h1>
<p>THE FOREST IS NOT EMPTY</p>
<button id="enter" style="padding:18px 40px;font-size:18px">
ENTER THE FOREST
</button>
`;
document.body.appendChild(screen);

let started = false;
let gameOver = false;
let survivalTime = 0;

const message = document.createElement('div');
message.style.cssText = `
position:fixed;top:20px;left:0;width:100%;text-align:center;
color:white;font-family:Arial;font-size:20px;z-index:5;
pointer-events:none;
`;
document.body.appendChild(message);

document.getElementById('enter').onclick = () => {
  started = true;
  screen.remove();
};

document.body.appendChild(VRButton.createButton(renderer));

// GAME OVER
function endGame() {
  gameOver = true;
  const end = document.createElement('div');
  end.style.cssText = `
  position:fixed;inset:0;background:#050807ee;color:white;
  display:flex;flex-direction:column;align-items:center;
  justify-content:center;font-family:Arial;z-index:40;
  `;
  end.innerHTML = `
  <h1>YOU WERE FOUND</h1>
  <p>THE FOREST IS NOT EMPTY</p>
  <button id="again" style="padding:16px 35px">PLAY AGAIN</button>
  `;
  document.body.appendChild(end);

  document.getElementById('again').onclick = () => location.reload();
}

// GAME LOOP
const clock = new THREE.Clock();
const direction = new THREE.Vector3();

renderer.setAnimationLoop(() => {
  const delta = Math.min(clock.getDelta(), 0.05);

  if (started && !gameOver) {
    survivalTime += delta;

    if (!renderer.xr.isPresenting) {
      direction.set(0, 0, -1).applyQuaternion(camera.quaternion);
      direction.y = 0;
      direction.normalize();

      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      right.y = 0;
      right.normalize();

      player.position.addScaledVector(direction, moveY * 3 * delta);
      player.position.addScaledVector(right, moveX * 3 * delta);
    } else {
      const left = leftController.getWorldPosition(new THREE.Vector3());
      const right = rightController.getWorldPosition(new THREE.Vector3());

      if (handsReady) {
        const movement = left.clone().sub(previousLeft)
          .add(right.clone().sub(previousRight));

        player.position.x -= movement.x * 2.8;
        player.position.z -= movement.z * 2.8;
      }

      previousLeft.copy(left);
      previousRight.copy(right);
      handsReady = true;
    }

    direction.subVectors(player.position, monster.position);
    direction.y = 0;
    const distance = direction.length();

    if (distance < 35) {
      if (distance > 1.5) {
        direction.normalize();
        monster.position.addScaledVector(direction, delta * 1.8);
      }
    } else {
      monster.position.x += Math.sin(survivalTime) * delta * 0.5;
      monster.position.z += Math.cos(survivalTime) * delta * 0.5;
    }

    if (distance < 1.5) endGame();

    message.textContent = `SURVIVE: ${Math.floor(survivalTime)} SECONDS`;
  }

  renderer.render(scene, camera);
});

// RESIZE
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

console.log('BONES started');
