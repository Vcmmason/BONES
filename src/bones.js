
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
      console.log(name + ' healed!');
    }, 20000);

    console.log(name + ' broken!');
  }

  function healBone(name) {
    if (!(name in bones)) return;

    bones[name] = false;
    clearTimeout(timers[name]);
    delete timers[name];
  }

  function getBrokenBones() {
    return { ...bones };
  }

  function getMovementMultiplier() {
    let multiplier = 1;

    if (bones.leftLeg) multiplier *= 0.6;
    if (bones.rightLeg) multiplier *= 0.6;
    if (bones.leftArm) multiplier *= 0.75;
    if (bones.rightArm) multiplier *= 0.75;

    return multiplier;
  }

  return {
    breakBone,
    healBone,
    getBrokenBones,
    getMovementMultiplier
  };
}
