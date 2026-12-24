export function createBoneSystem() {
  const bones = {
    leftArm: false,
    rightArm: false,
    leftLeg: false,
    rightLeg: false
  };

  const timers = {};

  function breakBone(name) {
    if (!(name in bones) || bones[name]) return;

    bones[name] = true;

    timers[name] = setTimeout(() => {
      bones[name] = false;
      delete timers[name];
      console.log(name + " healed!");
    }, 20000);

    console.log(name + " broken!");
  }

  function getBrokenBones() {
    return { ...bones };
  }

  return { breakBone, getBrokenBones };
}