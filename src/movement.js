import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createMovement() {
  const velocity = new THREE.Vector3();

  const previousLeft = new THREE.Vector3();
  const previousRight = new THREE.Vector3();

  let initialized = false;
  let jumpCooldown = 0;

  const movementStrength = 2.8;
  const gravity = 9.8;
  const friction = 0.96;
  const maxSpeed = 5.5;

  function update(leftHand, rightHand, player, delta) {
    delta = Math.min(delta, 0.05);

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

    const handMovement = leftDelta.add(rightDelta);

    velocity.x -= handMovement.x * movementStrength;
    velocity.z -= handMovement.z * movementStrength;

    if (handMovement.y > 0.12 && player.position.y <= 0.05 && jumpCooldown <= 0) {
      velocity.y = 4.5;
      jumpCooldown = 0.35;
    }

    previousLeft.copy(left);
    previousRight.copy(right);

    jumpCooldown = Math.max(0, jumpCooldown - delta);

    velocity.y -= gravity * delta;

    const horizontalSpeed = Math.sqrt(
      velocity.x * velocity.x +
      velocity.z * velocity.z
    );

    if (horizontalSpeed > maxSpeed) {
      const scale = maxSpeed / horizontalSpeed;
      velocity.x *= scale;
      velocity.z *= scale;
    }

    player.position.addScaledVector(velocity, delta);

    if (player.position.y < 0) {
      player.position.y = 0;
      velocity.y = 0;
    }

    velocity.x *= friction;
    velocity.z *= friction;
  }

  return {
    update,
    velocity
  };
}