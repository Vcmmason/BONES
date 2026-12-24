export function setupMobileControls(camera) {
  const joystick = document.getElementById("joystick");
  const stick = document.getElementById("stick");
  const lookArea = document.getElementById("lookArea");

  let moveX = 0;
  let moveY = 0;
  let joystickTouch = null;
  let lookTouch = null;

  let yaw = 0;
  let pitch = 0;

  function resetJoystick() {
    moveX = 0;
    moveY = 0;
    stick.style.transform = "translate(0, 0)";
  }

  joystick.addEventListener("touchstart", event => {
    event.preventDefault();
    joystickTouch = event.changedTouches[0].identifier;
    updateJoystick(event);
  }, { passive: false });

  joystick.addEventListener("touchmove", event => {
    event.preventDefault();
    updateJoystick(event);
  }, { passive: false });

  function updateJoystick(event) {
    if (joystickTouch === null) return;

    const touch = [...event.touches].find(
      t => t.identifier === joystickTouch
    );

    if (!touch) return;

    const rect = joystick.getBoundingClientRect();

    let x = touch.clientX - rect.left - rect.width / 2;
    let y = touch.clientY - rect.top - rect.height / 2;

    const distance = Math.hypot(x, y);
    const limit = 40;

    if (distance > limit) {
      x *= limit / distance;
      y *= limit / distance;
    }

    moveX = x / limit;
    moveY = y / limit;

    stick.style.transform = `translate(${x}px, ${y}px)`;
  }

  joystick.addEventListener("touchend", event => {
    for (const touch of event.changedTouches) {
      if (touch.identifier === joystickTouch) {
        joystickTouch = null;
        resetJoystick();
      }
    }
  });

  lookArea.addEventListener("touchstart", event => {
    event.preventDefault();
    lookTouch = event.changedTouches[0];
  }, { passive: false });

  lookArea.addEventListener("touchmove", event => {
    event.preventDefault();

    if (!lookTouch) return;

    const touch = [...event.touches].find(
      t => t.identifier === lookTouch.identifier
    );

    if (!touch) return;

    yaw -= (touch.clientX - lookTouch.clientX) * 0.004;
    pitch -= (touch.clientY - lookTouch.clientY) * 0.004;

    pitch = Math.max(-1.35, Math.min(1.35, pitch));

    camera.rotation.set(pitch, yaw, 0, "YXZ");
    lookTouch = touch;
  }, { passive: false });

  lookArea.addEventListener("touchend", event => {
    for (const touch of event.changedTouches) {
      if (lookTouch && touch.identifier === lookTouch.identifier) {
        lookTouch = null;
      }
    }
  });

  return {
    getMovement() {
      return { x: moveX, y: moveY };
    }
  };
}