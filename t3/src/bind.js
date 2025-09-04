export const bindBuffer = (gl, bufferType, arr) => {
  const buffer = gl.createBuffer();

  gl.bindBuffer(bufferType, buffer);
  gl.bufferData(bufferType, arr, gl.STATIC_DRAW);
};

export const bindAttr = (gl, program, attrName, arr, cb) => {
  bindBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(arr));

  const location = gl.getAttribLocation(program, attrName);
  if (location < 0) {
    throw `Cannot get location of '${attrName}'`;
  }

  gl.enableVertexAttribArray(location);

  cb(location, gl);
}

export const bindUniform = (gl, program, attrName, cb) => {
  const location = gl.getUniformLocation(program, attrName);
  if (location < 0) {
    throw `Cannot get location of '${attrName}'`;
  }

  cb(location, gl);
}

export const uniformMatrix4fv = (arr) => (location, gl) =>
  gl.uniformMatrix4fv(location, false, arr);


export const attrPointer3f = (location, gl) =>
  gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);




