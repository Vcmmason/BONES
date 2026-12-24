
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createMovement() {
  const velocity = new THREE.Vector3();
  const previousLeft = new THREE.Vector3();
  const previousRight = new THREE.Vector3();

  let initialized = false;

  function update(leftHand, rightHand, player, delta) {
    const left = leftHand.getWorldPosition(new THREE.Vector3());
    const right = rightHand.getWorldPosition(new THREE.Vector3());

    if (!initialized) {
      previousLeft.copy(left);
      previousRight.copy(right);
      initialized = true;
      return;
    }

    const leftDelta = left.clone().sub(previousLeft);
    const rightDelta = right.clone().sub(previousRight);

    const push = leftDelta.add(rightDelta).multiplyScalar(-2.2);

    velocity.x += push.x;
    velocity.z += push.z;

    previousLeft.copy(left);
    previousRight.copy(right);

    velocity.y -= 9.8 * delta;

    player.position.addScaledVector(velocity, delta);

    if (player.position.y < 0) {
      player.position.y = 0;
      velocity.y = 0;
    }

    velocity.x *= 0.985;
    velocity.z *= 0.985;
  }

  return {
    update,
    velocity
  };
}
