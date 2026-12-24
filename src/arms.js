import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createArms(leftController, rightController, scene) {
  const material = new THREE.MeshStandardMaterial({
    color: 0xb8b8b8
  });

  function createArm() {
    return new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.11, 0.5, 10),
      material
    );
  }

  const leftArm = createArm();
  const rightArm = createArm();

  scene.add(leftArm, rightArm);

  const leftHand = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    material
  );

  const rightHand = leftHand.clone();

  scene.add(leftHand, rightHand);

  function update() {
    updateArm(leftController, leftArm, leftHand);
    updateArm(rightController, rightArm, rightHand);
  }

  function updateArm(controller, arm, hand) {
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();

    controller.getWorldPosition(position);
    controller.getWorldQuaternion(rotation);

    hand.position.copy(position);
    hand.quaternion.copy(rotation);

    const start = position.clone();
    start.y += 0.35;

    arm.position.copy(start).lerp(position, 0.5);
    arm.scale.y = 1.4;
  }

  return { update, leftArm, rightArm, leftHand, rightHand };
}