import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createMovement() {
  const velocity = new THREE.Vector3();

  let previousLeft = null;
  let previousRight = null;

  function update(leftHand, rightHand, player, delta) {
    const left = leftHand.getWorldPosition(new THREE.Vector3());
    const right = rightHand.getWorldPosition(new THREE.Vector3());

    if (previousLeft && previousRight) {
      const leftMove = left.clone().sub(previousLeft);
      const rightMove = right.clone().sub(previousRight);

      const push = leftMove.add(rightMove).multiplyScalar(-1.8);

      velocity.x += push.x;
      velocity.z += push.z;
    }

    previousLeft = left.clone();
    previousRight = right.clone();

    velocity.y -= 9.8 * delta;

    player.position.addScaledVector(velocity, delta);

    if (player.position.y < 0) {
      player.position.y = 0;
      velocity.y = 0;
    }

    velocity.x *= 0.97;
    velocity.z *= 0.97;
  }

  return { update, velocity };
}