import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createArms(leftController, rightController, scene, playerRig) {
  const material = new THREE.MeshStandardMaterial({
    color: 0xb8b8b8,
    roughness: 0.85
  });

  const up = new THREE.Vector3(0, 1, 0);

  function createArm() {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.09, 1, 12),
      material
    );
    scene.add(arm);
    return arm;
  }

  function createHand() {
    const hand = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 16),
      material
    );
    scene.add(hand);
    return hand;
  }

  const leftArm = createArm();
  const rightArm = createArm();
  const leftHand = createHand();
  const rightHand = createHand();

  const leftShoulder = new THREE.Vector3(-0.22, 1.4, 0);
  const rightShoulder = new THREE.Vector3(0.22, 1.4, 0);

  function updateArm(controller, arm, hand, shoulderOffset) {
    const handPosition = new THREE.Vector3();
    const handRotation = new THREE.Quaternion();

    controller.getWorldPosition(handPosition);
    controller.getWorldQuaternion(handRotation);

    hand.position.copy(handPosition);
    hand.quaternion.copy(handRotation);

    const shoulderWorld = playerRig.localToWorld(
      shoulderOffset.clone()
    );

    const direction = handPosition.clone().sub(shoulderWorld);
    const length = direction.length();

    arm.position.copy(shoulderWorld).add(handPosition).multiplyScalar(0.5);
    arm.scale.y = Math.max(length, 0.01);

    if (length > 0.001) {
      arm.quaternion.setFromUnitVectors(up, direction.normalize());
    }
  }

  function update() {
    updateArm(leftController, leftArm, leftHand, leftShoulder);
    updateArm(rightController, rightArm, rightHand, rightShoulder);
  }

  return {
    update,
    leftArm,
    rightArm,
    leftHand,
    rightHand
  };
}