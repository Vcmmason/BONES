export function createHazards() {
  const hazards = [];

  function addHazard(position, radius, damageType = "fall") {
    hazards.push({
      position,
      radius,
      damageType
    });
  }

  function checkPlayer(playerPosition) {
    for (const hazard of hazards) {
      const dx = playerPosition.x - hazard.position.x;
      const dz = playerPosition.z - hazard.position.z;

      const distance = Math.sqrt(dx * dx + dz * dz);

      if (distance < hazard.radius) {
        return hazard.damageType;
      }
    }

    return null;
  }

  return { addHazard, checkPlayer };
}