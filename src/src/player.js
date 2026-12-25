import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createPlayer(scene) {
  const player = new THREE.Group();
  player.name = 'Player';

  const state = {
    health: 100,
    velocity: new THREE.Vector3(),
    grounded: false,
    speed: 1,
    invulnerable: false
  };

  scene.add(player);

  function damage(amount) {
    if (state.invulnerable) return;

    state.health = Math.max(0, state.health - amount);

    if (state.health <= 0) {
      state.health = 0;
      return true;
    }

    return false;
  }

  function heal(amount) {
    state.health = Math.min(100, state.health + amount);
  }

  function reset() {
    state.health = 100;
    state.velocity.set(0, 0, 0);
    state.grounded = false;
    player.position.set(0, 0, 0);
  }

  return {
    player,
    state,
    damage,
    heal,
    reset
  };
}