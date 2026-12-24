
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createPlayer(scene, camera) {
  const rig = new THREE.Group();
  rig.position.set(0, 0, 5);
  rig.add(camera);
  camera.position.set(0, 1.7, 0);
  scene.add(rig);

  const velocity = new THREE.Vector3();

  function move(direction, speed, delta) {
    rig.position.addScaledVector(direction, speed * delta);
  }

  function getPosition() {
    return rig.position;
  }

  return { rig, velocity, move, getPosition };
}
