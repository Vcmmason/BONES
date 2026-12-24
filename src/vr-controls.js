
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function setupVRControls(renderer, scene) {
  const leftController = renderer.xr.getController(0);
  const rightController = renderer.xr.getController(1);

  function createHand(color) {
    return new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 16),
      new THREE.MeshStandardMaterial({ color })
    );
  }

  const leftHand = createHand(0xd8d8d8);
  const rightHand = createHand(0xd8d8d8);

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
