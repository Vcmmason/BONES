import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createForest(scene) {
  const obstacles = [];

  const groundGeometry = new THREE.PlaneGeometry(180, 180, 40, 40);
  groundGeometry.rotateX(-Math.PI / 2);

  const positions = groundGeometry.attributes.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);

    positions.setY(
      i,
      Math.sin(x * 0.08) * 0.25 +
      Math.cos(z * 0.07) * 0.2
    );
  }

  groundGeometry.computeVertexNormals();

  const ground = new THREE.Mesh(
    groundGeometry,
    new THREE.MeshStandardMaterial({
      color: 0x172019,
      roughness: 1
    })
  );

  ground.receiveShadow = true;
  scene.add(ground);

  const treeMaterial = new THREE.MeshStandardMaterial({
    color: 0x111a12,
    roughness: 1
  });

  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x241b13
  });

  for (let i = 0; i < 250; i++) {
    const x = (Math.random() - 0.5) * 170;
    const z = (Math.random() - 0.5) * 170;

    if (Math.abs(x) < 5 && z > -5 && z < 12) continue;

    const height = 5 + Math.random() * 5;

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.4, height, 7),
      trunkMaterial
    );

    trunk.position.set(x, height / 2, z);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    scene.add(trunk);
    obstacles.push(trunk);

    const leaves = new THREE.Mesh(
      new THREE.ConeGeometry(2 + Math.random(), height * 0.55, 7),
      treeMaterial
    );

    leaves.position.set(x, height * 0.9, z);
    leaves.castShadow = true;
    scene.add(leaves);
  }

  const pathMaterial = new THREE.MeshStandardMaterial({
    color: 0x34312a,
    roughness: 1
  });

  for (let i = 0; i < 35; i++) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.3 + Math.random() * 0.5),
      pathMaterial
    );

    rock.position.set(
      Math.sin(i * 0.3) * 3,
      0.15,
      -i * 2
    );

    rock.rotation.set(Math.random(), Math.random(), Math.random());
    rock.scale.y = 0.5;
    rock.updateMatrix();
    scene.add(rock);
    obstacles.push(rock);
  }

  const cabin = new THREE.Group();

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(6, 3, 5),
    new THREE.MeshStandardMaterial({ color: 0x29221a })
  );

  walls.position.y = 1.5;
  cabin.add(walls);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(4.5, 2, 4),
    new THREE.MeshStandardMaterial({ color: 0x15120f })
  );

  roof.position.y = 4;
  roof.rotation.y = Math.PI / 4;
  cabin.add(roof);

  cabin.position.set(-15, 0, -20);
  scene.add(cabin);

  return {
    ground,
    cabin,
    obstacles
  };
}