import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

export function createMonster(scene) {
  const loader = new GLTFLoader();
  const monster = new THREE.Group();

  monster.position.set(15, 0, -20);
  scene.add(monster);

  loader.load('./Skeleton_Rigged.glb', (gltf) => {
    const model = gltf.scene;
    model.scale.set(1, 1, 1);
    monster.add(model);
  });

  let moveTimer = 0;

  function update(playerPosition, delta) {
    moveTimer += delta;

    const direction = new THREE.Vector3()
      .subVectors(playerPosition, monster.position);

    direction.y = 0;

    const distance = direction.length();

    if (distance > 0.1 && distance < 35) {
      direction.normalize();

      monster.position.addScaledVector(direction, delta * 1.5);

      monster.rotation.y = Math.atan2(
        direction.x,
        direction.z
      );
    }
  }

  return { monster, update };
}