export const getBuffers = (density) => {
  const positions = [];
  const triangles = [];
  const uvs = [];

  for (let i = 0; i <= density; i++) {
    const theta = (i / density) * Math.PI;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let j = 0; j <= density; j++) {
      const phi = (j / density) * 2 * Math.PI;

      const x = sinTheta * Math.cos(phi);
      const y = sinTheta * Math.sin(phi);
      const z = cosTheta;

      positions.push(x, y, z);

      uvs.push(j / density, i / density);

      if (i < density && j < density) {
        const first = (i * (density + 1)) + j;
        const second = first + density + 1;

        triangles.push(first, second, first + 1);
        triangles.push(second, second + 1, first + 1);
      }
    }
  }

  return {
    triangles,
    positions,
    uvs,
  };
}
