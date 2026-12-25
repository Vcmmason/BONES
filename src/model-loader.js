
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function loadModel(path) {
  return new Promise((resolve, reject) => {
    loader.load(
      path,
      (gltf) => {
        console.log('Model loaded:', path);
        resolve(gltf.scene);
      },
      undefined,
      (error) => {
        console.error('Model loading failed:', path, error);
        reject(error);
      }
    );
  });
}

export function loadModelWithAnimations(path) {
  return new Promise((resolve, reject) => {
    loader.load(
      path,
      (gltf) => {
        resolve({
          model: gltf.scene,
          animations: gltf.animations
        });
      },
      undefined,
      reject
    );
  });
}
