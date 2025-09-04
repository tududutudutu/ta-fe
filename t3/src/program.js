export const createProgram = (gl, vshader, fshader) => {
  const program = gl.createProgram();

  gl.attachShader(program, vshader);
  gl.attachShader(program, fshader);

  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw gl.getProgramInfoLog(program);
  }

  return program;
}

export const createShader = (gl, type, src) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw gl.getShaderInfoLog(shader);
  }

  return shader;
}

export const initProgram = (gl) => {
  const vshader = createShader(
    gl,
    gl.VERTEX_SHADER,
    `  #version 300 es
       precision mediump float;
   
       in vec3 pos;
       uniform mat4 projection;
       uniform mat4 translation;
       uniform mat4 rotationX;
       uniform mat4 rotationY;
       in vec2 uv;
       in vec3 normal;
   
       out vec2 vuv;
       out vec3 vnormal;

       void main() {
         mat4 view = rotationX * rotationY * translation;
         mat4 viewProjection = projection * view;

         vuv = uv;
         vnormal = normal;
         gl_Position = viewProjection * vec4(pos, 1.0);
       }
       `,
  );

  const fshader = createShader(
    gl,
    gl.FRAGMENT_SHADER,
    `  #version 300 es
       precision mediump float;

       in vec2 vuv;
       in vec3 vnormal;
       uniform vec3 light;
       uniform sampler2D sampler;
       
       out vec4 fcolor;

       void main() {
         float l = dot(vnormal, light);
         fcolor = texture(sampler, vuv) * vec4(l, l, l, 1.0);
       }
       `,
  );

  const program = createProgram(gl, vshader, fshader);
  gl.useProgram(program);

  return program;
}


