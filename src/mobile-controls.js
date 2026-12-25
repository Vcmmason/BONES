export function setupMobileControls(camera) {
  const joystick = document.getElementById('joystick');
  const stick = document.getElementById('stick');
  const lookArea = document.getElementById('lookArea');

  if (!joystick || !stick || !lookArea) {
    console.error('BONES: Mobile control elements are missing.');
    return {
      getMovement: () => ({ x: 0, y: 0 })
    };
  }

  let moveX = 0;
  let moveY = 0;
  let joystickTouch = null;
  let lookTouch = null;

  let yaw = 0;
  let pitch = 0;

  function resetJoystick() {
    moveX = 0;
    moveY = 0;
    joystickTouch = null;
    stick.style.transform = 'translate(0px, 0px)';
  }

  function updateJoystick(event) {
    if (joystickTouch === null) return;

    const touch = [...event.touches].find(
      item => item.identifier === joystickTouch
    );

    if (!touch) return;

    const rect = joystick.getBoundingClientRect();

    let x = touch.clientX - rect.left - rect.width / 2;
    let y = touch.clientY - rect.top - rect.height / 2;

    const limit = 40;
    const distance = Math.hypot(x, y);

    if (distance > limit) {
      x = (x / distance) * limit;
      y = (y / distance) * limit;
    }

    moveX = x / limit;
    moveY = -y / limit;

    stick.style.transform = `translate(${x}px, ${y}px)`;
  }

  joystick.addEventListener('touchstart', event => {
    event.preventDefault();

    if (joystickTouch !== null) return;

    joystickTouch = event.changedTouches[0].identifier;
    updateJoystick(event);
  }, { passive: false });

  joystick.addEventListener('touchmove', event => {
    event.preventDefault();
    updateJoystick(event);
  }, { passive: false });

  function endJoystick(event) {
    for (const touch of event.changedTouches) {
      if (touch.identifier === joystickTouch) {
        resetJoystick();
      }
    }
  }

  joystick.addEventListener('touchend', endJoystick);
  joystick.addEventListener('touchcancel', endJoystick);

  lookArea.addEventListener('touchstart', event => {
    event.preventDefault();

    if (lookTouch !== null) return;

    const touch = event.changedTouches[0];

    lookTouch = {
      identifier: touch.identifier,
      x: touch.clientX,
      y: touch.clientY
    };
  }, { passive: false });

  lookArea.addEventListener('touchmove', event => {
    event.preventDefault();

    if (!lookTouch) return;

    const touch = [...event.touches].find(
      item => item.identifier === lookTouch.identifier
    );

    if (!touch) return;

    yaw -= (touch.clientX - lookTouch.x) * 0.004;
    pitch -= (touch.clientY - lookTouch.y) * 0.004;

    pitch = Math.max(-1.35, Math.min(1.35, pitch));

    camera.rotation.set(pitch, yaw, 0, 'YXZ');

    lookTouch.x = touch.clientX;
    lookTouch.y = touch.clientY;
  }, { passive: false });

  function endLook(event) {
    for (const touch of event.changedTouches) {
      if (lookTouch && touch.identifier === lookTouch.identifier) {
        lookTouch = null;
      }
    }
  }

  lookArea.addEventListener('touchend', endLook);
  lookArea.addEventListener('touchcancel', endLook);

  return {
    getMovement() {
      return {
        x: moveX,
        y: moveY
      };
    }
  };
}