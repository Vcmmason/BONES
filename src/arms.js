
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createArms(leftController, rightController, scene) {
  const material = new THREE.MeshStandardMaterial({
    color: 0xb8b8b8,
    roughness: 0.8
  });

  function createArm() {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.09, 1, 12),
      material
    );
    scene.add(mesh);
    return mesh;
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

  const shoulderLeft = new THREE.Vector3(-0.22, 1.4, 0);
  const shoulderRight = new THREE.Vector3(0.22, 1.4, 0);

  const direction = new THREE.Vector3();
  const midpoint = new THREE.Vector3();

  function updateArm(controller, arm, hand, shoulder) {
    const handPosition = new THREE.Vector3();
    const handRotation = new THREE.Quaternion();

    controller.getWorldPosition(handPosition);
    controller.getWorldQuaternion(handRotation);

    hand.position.copy(handPosition);
    hand.quaternion.copy(handRotation);

    const start = shoulder.clone();
    const end = handPosition.clone();

    direction.subVectors(end, start);
    const length = direction.length();

    midpoint.copy(start).add(end).multiplyScalar(0.5);

    arm.position.copy(midpoint);
    arm.scale.y = Math.max(length, 0.01);
    arm.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );
  }

  function update() {
    updateArm(leftController, leftArm, leftHand, shoulderLeft);
    updateArm(rightController, rightArm, rightHand, shoulderRight);
  }

  return {
    update,
    leftArm,
    rightArm,
    leftHand,
    rightHand
  };
}
