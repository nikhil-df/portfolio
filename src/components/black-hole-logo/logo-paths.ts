// Geometric configurations for the pixel-perfect lensed black hole logo (512x512 viewport)
// Uses mathematically precise circles and ellipses to match the clean silhouette.

export const center = {
  x: 256,
  y: 256,
};

// Accretion disk (the rotated ellipse crossing the center)
export const accretionDisk = {
  rx: 256,
  ry: 20,
  /*
     ========================================================================
     DIRECTIONS & TILT:
     - Change 'rotation' to adjust the resting tilt angle of the accretion disk.
     - Negative numbers tilt it down-left to up-right (like -24).
     - Positive numbers will tilt it up-left to down-right.
     ========================================================================
  */
  rotation: -30,
};

// Outer lensed ring (thick circular orbit)
export const outerRing = {
  r: 143,
  strokeWidth: 10,
};

// Thin inner ring sitting right on the edge of the event horizon
export const innerRing = {
  r: 77,
  strokeWidth: 20,
};

// Central event horizon (the black hole void)
export const eventHorizon = {
  r: 80,
};
