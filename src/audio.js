import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createAudio(camera) {
  const listener = new THREE.AudioListener();
  camera.add(listener);

  const loader = new THREE.AudioLoader();
  const sounds = {};
  const pending = {};

  function loadSound(name, path, volume = 1, loop = false) {
    if (sounds[name] || pending[name]) return;

    const sound = new THREE.Audio(listener);
    pending[name] = true;

    loader.load(
      path,
      buffer => {
        sound.setBuffer(buffer);
        sound.setVolume(volume);
        sound.setLoop(loop);
        sounds[name] = sound;
        delete pending[name];
      },
      undefined,
      error => {
        console.error(`BONES audio failed: ${name}`, error);
        delete pending[name];
      }
    );
  }

  function play(name) {
    const sound = sounds[name];

    if (sound?.buffer && !sound.isPlaying) {
      sound.play();
    }
  }

  function stop(name) {
    const sound = sounds[name];

    if (sound?.isPlaying) {
      sound.stop();
    }
  }

  function setVolume(name, volume) {
    const sound = sounds[name];

    if (sound) {
      sound.setVolume(Math.max(0, Math.min(1, volume)));
    }
  }

  function stopAll() {
    Object.values(sounds).forEach(sound => {
      if (sound.isPlaying) sound.stop();
    });
  }

  return {
    loadSound,
    play,
    stop,
    setVolume,
    stopAll,
    sounds
  };
}