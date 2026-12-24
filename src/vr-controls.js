export function setupVRControls(renderer, scene) {
  const leftController = renderer.xr.getController(0);
  const rightController = renderer.xr.getController(1);

  const handGeometry = new THREE.SphereGeometry(0.12, 16, 16);
  const handMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8d8d8
  });

  const leftHand = new THREE.Mesh(handGeometry, handMaterial);
  const rightHand = new THREE.Mesh(handGeometry, handMaterial);

  leftController.add(leftHand);
  rightController.add(rightHand);

  scene.add(leftController);
  scene.add(rightController);

  return {
    leftController,
    rightController,
    leftHand,
    rightHand
  };
}