
export const GAME_CONFIG = {
  name: 'BONES',
  version: '0.1.0',

  player: {
    model: './Skeleton_Rigged.glb',
    height: 1.7,
    walkSpeed: 12,
    gravity: 9.8
  },

  monster: {
    model: './Skeleton_Rigged.glb',
    detectionDistance: 35,
    chaseSpeed: 1.8,
    wanderSpeed: 0.5
  },

  world: {
    size: 180,
    fogColor: 0x020403,
    fogDensity: 0.025,
    trees: 250
  },

  flashlight: {
    intensity: 110,
    distance: 45,
    angle: Math.PI / 5
  },

  bones: {
    healingTime: 20000
  },

  controls: {
    mobile: true,
    virtualReality: true,
    multiplayer: false
  }
};

export default GAME_CONFIG;
