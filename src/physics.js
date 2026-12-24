export function createPhysics() {
  let velocityY = 0;
  const gravity = 9.8;
  const groundHeight = 0;

  function update(player, delta) {
    velocityY -= gravity * delta;
    player.position.y += velocityY * delta;

    if (player.position.y < groundHeight) {
      player.position.y = groundHeight;
      velocityY = 0;
    }
  }

  function jump(power = 5) {
    velocityY = power;
  }

  function getVelocityY() {
    return velocityY;
  }

  return {
    update,
    jump,
    getVelocityY
  };
}