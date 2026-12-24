import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createCollisions() {
  const obstacles = [];

  function addObstacle(mesh) {
    obstacles.push(mesh);
  }

  function checkPlayer(player, radius = 0.4) {
    const playerPosition = player.position;

    for (const obstacle of obstacles) {
      const box = new THREE.Box3().setFromObject(obstacle);

      const closest = box.clampPoint(
        playerPosition,
        new THREE.Vector3()
      );

      const distance = closest.distanceTo(playerPosition);

      if (distance < radius) {
        return true;
      }
    }

    return false;
  }

  return { addObstacle, checkPlayer };
}