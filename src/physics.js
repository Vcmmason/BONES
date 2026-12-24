
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createPhysics() {
  const gravity = -9.8;
  const velocity = new THREE.Vector3();
  const groundHeight = 0;
  let grounded = true;

  function applyGravity(delta) {
    if (!grounded) {
      velocity.y += gravity * delta;
    }
  }

  function update(player, delta) {
    applyGravity(delta);

    player.position.addScaledVector(velocity, delta);

    if (player.position.y <= groundHeight) {
      player.position.y = groundHeight;
      velocity.y = 0;
      grounded = true;
    } else {
      grounded = false;
    }
  }

  function jump(force = 5) {
    if (!grounded) return;
    velocity.y = force;
    grounded = false;
  }

  return {
    velocity,
    update,
    jump,
    isGrounded: () => grounded
  };
}
