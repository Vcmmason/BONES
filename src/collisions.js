
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createCollisions() {
  const playerBox = new THREE.Box3();
  const objectBox = new THREE.Box3();

  function checkCollision(player, object) {
    playerBox.setFromObject(player);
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
