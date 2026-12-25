import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createPhysics(options = {}) {
  const gravity = options.gravity ?? 9.8;
  const groundHeight = options.groundHeight ?? 0;
  const jumpForce = options.jumpForce ?? 5;
  const drag = options.drag ?? 0.985;

  const velocity = new THREE.Vector3();

  let grounded = true;

  function update(player, delta) {
    delta = Math.min(delta, 0.05);

    if (!grounded) {
      velocity.y -= gravity * delta;
    }

    player.position.addScaledVector(velocity, delta);

    if (player.position.y <= groundHeight) {
      player.position.y = groundHeight;

      if (velocity.y < 0) {
        velocity.y = 0;
      }

      grounded = true;
    } else {
      grounded = false;
    }

    velocity.x *= drag;
    velocity.z *= drag;
  }

  function jump(force = jumpForce) {
    if (!grounded) return false;

    velocity.y = force;
    grounded = false;

    return true;
  }

  function addForce(force) {
    velocity.add(force);
  }

  function setVelocity(x, y, z) {
    velocity.set(x, y, z);
  }

  function reset() {
    velocity.set(0, 0, 0);
    grounded = true;
  }

  return {
    velocity,
    update,
    jump,
    addForce,
    setVelocity,
    reset,
    isGrounded: () => grounded
  };
}