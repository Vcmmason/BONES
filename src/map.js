import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createForest(scene) {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x10160f })
  );

  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x21180f
  });

  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x101a10
  });

  // Forest trees
  for (let i = 0; i < 250; i++) {
    const x = (Math.random() - 0.5) * 100;
    const z = (Math.random() - 0.5) * 100;

    if (Math.abs(x) < 5 && Math.abs(z) < 5) continue;

    const height = 5 + Math.random() * 7;

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.5, height, 7),
      trunkMaterial
    );

    trunk.position.set(x, height / 2, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
      new THREE.ConeGeometry(3, height * 0.8, 7),
      leafMaterial
    );

    leaves.position.set(x, height * 0.85, z);
    scene.add(leaves);
  }

  // Abandoned cabin
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3, 5),
    new THREE.MeshStandardMaterial({ color: 0x171510 })
  );

  cabin.position.set(12, 1.5, -15);
  scene.add(cabin);

  // Rocky forest path
  for (let i = 0; i < 35; i++) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.5 + Math.random()),
      new THREE.MeshStandardMaterial({ color: 0x252923 })
    );

    rock.position.set(
      (Math.random() - 0.5) * 5,
      0.3,
      -i * 2
    );

    scene.add(rock);
  }
}