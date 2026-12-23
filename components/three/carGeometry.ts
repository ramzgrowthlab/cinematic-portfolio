/** Sizes shared by the 3D car and the drive, kept apart so the drive never loads three.js. */
/** Camera height angle above the map, in radians (54 degrees). */
export const ELEVATION = (54 * Math.PI) / 180;
/** Metres of ground the square canvas shows from side to side. */
export const VIEW_METRES = 5.9;
export const WHEELBASE_METRES = 2.8;

/** Everything the drive tells the car. Angles are in radians. */
export type CarPose = {
  /** Direction of travel on screen, as a vector (y points down). */
  dx: number;
  dy: number;
  steer: number;
  roll: number;
  pitch: number;
  /** Metres rolled since the start; turns the wheels. */
  travel: number;
  /** 0 = off, 1 = full brake lights. */
  brake: number;
};
