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
      connected: false
    },
    right: {
      controller: rightController,
      grip: rightGrip,
      connected: false
    }
  };

  function connectHand(hand) {
    controllerState[hand].connected = true;
  }

  function disconnectHand(hand) {
    controllerState[hand].connected = false;
  }

  leftController.addEventListener('connected', () => connectHand('left'));
  rightController.addEventListener('connected', () => connectHand('right'));

  leftController.addEventListener('disconnected', () => disconnectHand('left'));
  rightController.addEventListener('disconnected', () => disconnectHand('right'));

  return {
    leftController,
    rightController,
    leftGrip,
    rightGrip,
    controllerState
  };
}