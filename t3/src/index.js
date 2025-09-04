import { attrPointer3f, bindAttr, bindBuffer, bindUniform, uniformMatrix4fv } from "./bind.js";
import { getBuffers } from "./get-buffers.js";
import { createProgram, createShader, initProgram } from "./program.js";
import { createTexture, loadImage } from "./texture.js";
import { getPerspectiveMatrix, getRotationXMatrix, getRotationYMatrix, getTranslationMatrix } from "./matrix.js";

(async () => {
  const position = [0, 0, 0];

  const rotation = [0, 0, 0];

  const cameraPos = [0, 0, 2];

  const light = [.5, .5, .5];

  const pressedKeys = {};

  window.addEventListener("click", (e) => document.documentElement.requestPointerLock());

  window.addEventListener("mousemove", (e) => {
    if (document.pointerLockElement === document.documentElement) {
      rotation[0] -= e.movementY * .01;
      rotation[1] -= e.movementX * .01;
    }
  });

  window.addEventListener("keydown", (e) => {
    pressedKeys[e.key] = true;
  })

  window.addEventListener("keyup", (e) => {
    pressedKeys[e.key] = false;
  })

  const canvas = document.getElementById("canvas");

  const gl = canvas.getContext("webgl2");

  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);

  const { triangles, positions, uvs } = getBuffers(25);

  const program = initProgram(gl);

  bindAttr(
    gl,
    program,
    "pos",
    positions,
    attrPointer3f,
  );

  bindAttr(
    gl,
    program,
    "normal",
    positions,
    attrPointer3f,
  );

  bindAttr(
    gl,
    program,
    "uv",
    uvs,
    (location) => gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0),
  );

  bindUniform(
    gl,
    program,
    "light",
    (location) => gl.uniform3fv(location, light),
  );

  bindBuffer(
    gl,
    gl.ELEMENT_ARRAY_BUFFER,
    new Uint16Array(triangles),
  );

  createTexture(gl, await loadImage("./src/tex.png"));

  const main = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    bindUniform(
      gl,
      program,
      "projection",
      uniformMatrix4fv(
        getPerspectiveMatrix(
          Math.PI * .5,
          canvas.width / canvas.height,
          0,
          100,
        ),
      ),
    );

    bindUniform(
      gl,
      program,
      "rotationX",
      uniformMatrix4fv(getRotationXMatrix(rotation[0])),
    );

    bindUniform(
      gl,
      program,
      "rotationY",
      uniformMatrix4fv(getRotationYMatrix(rotation[1])),
    );

    bindUniform(
      gl,
      program,
      "translation",
      uniformMatrix4fv(getTranslationMatrix(...position.map((it, i) => it - cameraPos[i])))
    );

    gl.viewport(0, 0, canvas.width, canvas.height);

    gl.clearColor(0.5, 0.5, 0.5, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);

    const cosY = .1 * Math.cos(rotation[1]);
    const sinY = .1 * Math.sin(rotation[1]);

    if (pressedKeys["ArrowUp"]) {
      if (pressedKeys["Shift"]) {
        cameraPos[1] += .1;
      } else {
        cameraPos[0] -= sinY;
        cameraPos[2] -= cosY;
      }
    }

    if (pressedKeys["ArrowDown"]) {
      if (pressedKeys["Shift"]) {
        cameraPos[1] -= .1;
      } else {
        cameraPos[0] += sinY;
        cameraPos[2] += cosY;
      }
    }

    if (pressedKeys["ArrowLeft"]) {
      cameraPos[0] -= cosY;
      cameraPos[2] += sinY;
    }

    if (pressedKeys["ArrowRight"]) {
      cameraPos[0] += cosY;
      cameraPos[2] -= sinY;
    }

    requestAnimationFrame(main);
  }

  main();
})();
