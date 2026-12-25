
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

export function createMonster(scene) {
  const monster = new THREE.Group();
  monster.position.set(15, 0, -20);
  scene.add(monster);

  const loader = new GLTFLoader();
  let loaded = false;

  loader.load('./Skeleton_Rigged.glb', gltf => {
    const model = gltf.scene;
    model.scale.set(1, 1, 1);
    monster.add(model);
    loaded = true;
    console.log('Monster loaded');
  }, undefined, error => {
    console.error('Monster loading failed:', error);
  });

  const direction = new THREE.Vector3();
  const wanderDirection = new THREE.Vector3();

  let state = 'wandering';
  let wanderTimer = 0;
  let lostTimer = 0;

  function update(playerPosition, delta) {
    direction.subVectors(playerPosition, monster.position);
    direction.y = 0;

    const distance = direction.length();

    if (distance < 35) {
      state = 'chasing';
      lostTimer = 0;
    } else {
      lostTimer += delta;

      if (lostTimer > 4) {
        state = 'wandering';
      }
    }

    if (state === 'chasing') {
      if (distance > 1.5) {
        direction.normalize();
        monster.position.addScaledVector(direction, delta * 1.8);
      }
    } else {
      wanderTimer -= delta;

      if (wanderTimer <= 0) {
        wanderDirection.set(
          Math.random() - 0.5,
          0,
          Math.random() - 0.5
        ).normalize();

        wanderTimer = 3 + Math.random() * 4;
      }

      monster.position.addScaledVector(
        wanderDirection,
        delta * 0.5
      );

      direction.copy(wanderDirection);
    }

    if (direction.lengthSq() > 0.001) {
      monster.rotation.y = Math.atan2(direction.x, direction.z);
    }
  }

  return {
    monster,
    update,
    getState: () => state,
    isLoaded: () => loaded
  };
}
