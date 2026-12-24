
export function setupVRControls(renderer, scene) {
  const leftController = renderer.xr.getController(0);
  const rightController = renderer.xr.getController(1);

  scene.add(leftController, rightController);

  return {
    leftController,
    rightController
  };
}
