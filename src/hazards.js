
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createHazards() {
  const hazards = [];

  function addHazard(position, radius, damageType = 'fall') {
    hazards.push({
      position: new THREE.Vector3(
        position.x,
        position.y || 0,
        position.z
      ),
      radius,
      damageType
    });
  }

  function checkPlayer(playerPosition) {
    for (const hazard of hazards) {
      const distance = new THREE.Vector2(
        playerPosition.x - hazard.position.x,
        playerPosition.z - hazard.position.z
      ).length();

      if (distance < hazard.radius) {
        return hazard.damageType;
      }
    }

    return null;
  }

  function removeHazards() {
    hazards.length = 0;
  }

  return {
    addHazard,
    checkPlayer,
    removeHazards
  };
}
