
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createAudio(camera) {
  const listener = new THREE.AudioListener();
  camera.add(listener);

  const audioLoader = new THREE.AudioLoader();

  const sounds = {};

  function loadSound(name, path, volume = 1, loop = false) {
    const sound = new THREE.Audio(listener);

    audioLoader.load(path, (buffer) => {
      sound.setBuffer(buffer);
      sound.setVolume(volume);
      sound.setLoop(loop);
      sounds[name] = sound;
    }, undefined, (error) => {
      console.error('Audio failed to load:', path, error);
    });

    return sound;
  }

  function play(name) {
    const sound = sounds[name];
    if (sound && sound.buffer && !sound.isPlaying) {
      sound.play();
    }
  }

  function stop(name) {
    const sound = sounds[name];
    if (sound && sound.isPlaying) {
      sound.stop();
    }
  }

  return {
    loadSound,
    play,
    stop,
    sounds
  };
}
