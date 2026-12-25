import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function setupVRControls(renderer, scene) {
  renderer.xr.enabled = true;

  const leftController = renderer.xr.getController(0);
  const rightController = renderer.xr.getController(1);

  const leftGrip = renderer.xr.getControllerGrip(0);
  const rightGrip = renderer.xr.getControllerGrip(1);

  leftController.name = 'LeftController';
  rightController.name = 'RightController';

  leftGrip.name = 'LeftControllerGrip';
  rightGrip.name = 'RightControllerGrip';

  scene.add(leftController);
  scene.add(rightController);
  scene.add(leftGrip);
  scene.add(rightGrip);

  const controllerState = {
    left: {
      controller: leftController,
      grip: leftGrip,
      connected: false,
      buttons: [],
      axes: []
    },
    right: {
      controller: rightController,
      grip: rightGrip,
      connected: false,
      buttons: [],
      axes: []
    }
  };

  function setupController(hand, controller) {
    controller.addEventListener('connected', event => {
      controllerState[hand].connected = true;
      controllerState[hand].inputSource = event.data;
    });

    controller.addEventListener('disconnected', () => {
      controllerState[hand].connected = false;
      controllerState[hand].inputSource = null;
      controllerState[hand].buttons = [];
      controllerState[hand].axes = [];
    });
  }

  setupController('left', leftController);
  setupController('right', rightController);

  function update() {
    for (const hand of ['left', 'right']) {
      const state = controllerState[hand];

      const session = renderer.xr.getSession();
      if (!session || !state.connected) continue;

      const source = state.inputSource;

      if (!source || !source.gamepad) continue;

      state.buttons = source.gamepad.buttons.map(
        button => ({
          pressed: button.pressed,
          touched: button.touched,
          value: button.value
        })
      );

      state.axes = [...source.gamepad.axes];
    }
  }

  return {
    leftController,
    rightController,
    leftGrip,
    rightGrip,
    controllerState,
    update
  };
}