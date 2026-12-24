export function createAudio() {
  const listener = new AudioListener();
  const sounds = {};

  function loadSound(name, url, volume = 1, loop = false) {
    const sound = new Audio(listener);

    const loader = new AudioLoader();

    loader.load(url, (buffer) => {
      sound.setBuffer(buffer);
      sound.setVolume(volume);
      sound.setLoop(loop);
    });

    sounds[name] = sound;
    return sound;
  }

  function play(name) {
    if (sounds[name]?.buffer) {
      sounds[name].play();
    }
  }

  function stop(name) {
    if (sounds[name]?.isPlaying) {
      sounds[name].stop();
    }
  }

  return { loadSound, play, stop };
}