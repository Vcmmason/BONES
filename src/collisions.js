import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createCollisions() {
  const playerBox = new THREE.Box3();
  const objectBox = new THREE.Box3();

  const playerSize = new THREE.Vector3(0.6, 1.7, 0.6);

  function checkCollision(player, object) {
    playerBox.setFromCenterAndSize(
      player.position.clone().add(new THREE.Vector3(0, 0.85, 0)),
      playerSize
    );

    objectBox.setFromObject(object);

    return playerBox.intersectsBox(objectBox);
  }

  function resolveGroundCollision(player, groundY = 0) {
    if (player.position.y < groundY) {
      player.position.y = groundY;
      return true;
    }

    return false;
  }

  return {
    checkCollision,
    resolveGroundCollision
  };
}