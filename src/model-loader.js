import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

export function loadSkeleton(scene, position = new THREE.Vector3()) {
  const loader = new GLTFLoader();

  loader.load(
    './Skeleton_Rigged.glb',
    (gltf) => {
      const skeleton = gltf.scene;
      skeleton.position.copy(position);
      skeleton.scale.set(1, 1, 1);
      scene.add(skeleton);

      console.log('BONES skeleton loaded!');
    },
    undefined,
    (error) => {
      console.error('Skeleton loading failed:', error);
    }
  );
}