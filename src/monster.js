
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

export function createMonster(scene) {
  const loader = new GLTFLoader();
  const monster = new THREE.Group();

  monster.position.set(15, 0, -20);
  scene.add(monster);

  let modelLoaded = false;
  let wanderTimer = 0;
  let wanderDirection = new THREE.Vector3();

  loader.load('./Skeleton_Rigged.glb', (gltf) => {
    const model = gltf.scene;
    model.scale.set(1, 1, 1);
    monster.add(model);
    modelLoaded = true;
    console.log('Monster skeleton loaded');
  }, undefined, (error) => {
    console.error('Monster failed to load:', error);
  });

  function update(playerPosition, delta) {
    const direction = new THREE.Vector3()
      .subVectors(playerPosition, monster.position);

    direction.y = 0;

    const distance = direction.length();

    if (distance < 35 && distance > 1.5) {
      direction.normalize();
      monster.position.addScaledVector(direction, delta * 1.8);
      monster.rotation.y = Math.atan2(direction.x, direction.z);
    } else if (distance >= 35) {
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

      monster.rotation.y = Math.atan2(
        wanderDirection.x,
        wanderDirection.z
      );
    }
  }

  return {
    monster,
    update,
    isLoaded: () => modelLoaded
  };
}
