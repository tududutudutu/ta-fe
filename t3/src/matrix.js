export const getPerspectiveMatrix = (fov, ar, near, far) => {
  const f = 1 / Math.tan(fov * .5);
  const rangeInv = 1 / (near - far);

  return new Float32Array([
    f / ar, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (near + far) * rangeInv, -1,
    0, 0, near * far * rangeInv * 2, 0,
  ]);
}

export const getRotationXMatrix = (angle) =>
  new Float32Array([
    1, 0, 0, 0,
    0, Math.cos(angle), -Math.sin(angle), 0,
    0, Math.sin(angle), Math.cos(angle), 0,
    0, 0, 0, 1,
  ]);

export const getRotationYMatrix = (angle) =>
  new Float32Array([
    Math.cos(angle), 0, Math.sin(angle), 0,
    0, 1, 0, 0,
    -Math.sin(angle), 0, Math.cos(angle), 0,
    0, 0, 0, 1
  ]);

export const getTranslationMatrix = (x, y, z) =>
  new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    x, y, z, 1,
  ])

