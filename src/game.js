export const BONES_GAME = {
  name: "BONES",
  version: "0.1.0",

  multiplayer: false,

  controls: {
    mobile: {
      movement: "joystick",
      camera: "swipe"
    },

    vr: {
      movement: "gorilla-tag",
      leftHand: "left-controller",
      rightHand: "right-controller"
    }
  },

  world: {
    map: "dark-forest",
    flashlight: true,
    fog: true
  },

  player: {
    model: "Skeleton_Rigged.glb",
    boneHealingTime: 20000
  },

  monster: {
    model: "Skeleton_Rigged.glb",
    behavior: "stalker"
  }
};

console.log("BONES game configuration loaded!");