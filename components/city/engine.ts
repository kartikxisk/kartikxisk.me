/**
 * Draws central Delhi at night. Hand-written WebGL2, no 3D library.
 *
 * The geometry is real: footprints, heights and streets come from the Delhiverse
 * dataset, baked by scripts/bake-city.mjs. Window light is drawn, not measured.
 * A frame is rendered only when something changes, so an idle page costs nothing.
 */

export interface CityView {
  /** Metres east and south of Connaught Place, and the roof height to aim at. */
  x: number;
  z: number;
  y: number;
  /** Direction the camera looks, degrees clockwise from north. */
  heading: number;
  distance: number;
  /** Degrees away from looking straight down. */
  tilt: number;
  /** Buildings whose centre lies within this many metres light up. */
  radius: number;
  /** More blocks to keep lit, as x, z and radius. Used for the closing picture. */
  also?: [number, number, number][];
}

export interface City {
  show: (view: CityView, animate: boolean) => void;
  /** Where the lit building lands on screen, 0 to 1 from the top left. */
  setAnchor: (x: number, y: number) => void;
  resize: () => void;
  destroy: () => void;
}

const UNIT = 0.25;
const STRIDE = 16;
const FOV = (38 * Math.PI) / 180;
const WALL = 0;
const ROOF = 1;
const ROAD = 2;
const FLIGHT_MS = 1100;
const MAX_LIGHTS = 12;

const VERTEX = `#version 300 es
layout(location=0) in vec2 aPos;
layout(location=1) in vec2 aRise;
layout(location=2) in vec2 aCentre;
layout(location=3) in vec2 aNormal;
layout(location=4) in vec2 aMeta;
uniform mat4 uView;
uniform vec3 uEye;
uniform vec4 uLights[${MAX_LIGHTS}];
out vec2 vWall;
out vec3 vLight;
flat out vec2 vMeta;
void main() {
  vec3 p = vec3(aPos.x * ${UNIT}, aRise.x * .1, aPos.y * ${UNIT});
  gl_Position = uView * vec4(p, 1.);
  vWall = vec2(aRise.y * .1, p.y);
  float on = 0.;
  for (int i = 0; i < ${MAX_LIGHTS}; i++) {
    vec4 l = uLights[i];
    on = max(on, l.w * step(distance(aCentre * ${UNIT}, l.xy), l.z));
  }
  float facing = .62 + .38 * dot(aNormal, normalize(vec2(.55, -.83)));
  float haze = distance(p, uEye);
  vLight = vec3(facing, on, exp(-pow(haze / 4700., 2.)));
  vMeta = aMeta;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vWall;
in vec3 vLight;
flat in vec2 vMeta;
uniform vec3 uPage;
out vec4 colour;
const vec3 EMBER = vec3(.70, .42, .20);
const vec3 LAMP = vec3(1., .76, .42);
float hash(vec2 p) {
  p = fract(p * vec2(.1031, .1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
void main() {
  float on = vLight.y;
  vec3 c;
  if (vMeta.x > 1.5) {
    c = mix(uPage, vec3(.66, .52, .34), .16 + vMeta.y * .0016);
  } else if (vMeta.x > .5) {
    c = uPage * 1.25 + vec3(.022, .026, .029) + EMBER * on * .22;
  } else {
    vec2 cell = vWall / vec2(3.3, 3.4);
    vec2 size = fwidth(cell);
    vec2 f = fract(cell);
    vec2 id = floor(cell) + vMeta.y * vec2(7., 13.);
    vec2 soft = clamp(size, .02, .5);
    vec2 w = smoothstep(vec2(.16, .24) - soft, vec2(.16, .24) + soft, f) * (1. - smoothstep(vec2(.84, .80) - soft, vec2(.84, .80) + soft, f));
    float share = mix(.26 + .46 * fract(vMeta.y * .618), 1., on);
    float lit = step(hash(id), share) * (.6 + .4 * hash(id + 17.));
    float fine = 1. - smoothstep(.30, .85, max(size.x, size.y));
    float glow = mix(share * .46, w.x * w.y * lit, fine);
    float street = exp(-vWall.y / 18.);
    vec3 face = uPage * 1.3 + EMBER * (.15 + .50 * street) * vLight.x;
    c = face + mix(EMBER * 1.12, LAMP * 1.05, on) * glow * (.72 + .28 * vLight.x);
    c += LAMP * on * .26 * vLight.x;
  }
  colour = vec4(mix(uPage, c, vLight.z), 1.);
}`;

const inflate = async (response: Response) => {
  const stream = response.body!.pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(stream).arrayBuffer();
};

/** Turn the packed streams into one vertex buffer and one index buffer. */
const buildMesh = (buffer: ArrayBuffer) => {
  const lengths = new Uint32Array(buffer, 0, 7);
  let at = 28;
  const [heights, ringCounts, ringLengths, coords, triCounts, tris, roads] = Array.from(lengths, (n) => {
    const stream = new Int16Array(buffer, at, n);
    at += n * 2;
    return stream;
  });

  const corners = coords.length / 2;
  const segments = roads.length / 5;
  const vertexCount = segments * 4 + corners * 5;
  const bytes = new ArrayBuffer(vertexCount * STRIDE);
  const i16 = new Int16Array(bytes);
  const u16 = new Uint16Array(bytes);
  const i8 = new Int8Array(bytes);
  const u8 = new Uint8Array(bytes);
  const index = new Uint32Array(segments * 6 + corners * 6 + tris.length);
  let v = 0;
  let e = 0;

  const put = (x: number, z: number, y: number, along: number, cx: number, cz: number, nx: number, nz: number, kind: number, seed: number) => {
    const s = v * 8;
    i16[s] = x;
    i16[s + 1] = z;
    u16[s + 2] = y;
    u16[s + 3] = along;
    i16[s + 4] = cx;
    i16[s + 5] = cz;
    const b = v * STRIDE;
    i8[b + 12] = nx * 127;
    i8[b + 13] = nz * 127;
    u8[b + 14] = kind;
    u8[b + 15] = seed;
    return v++;
  };
  const quad = (a: number) => {
    index.set([a, a + 1, a + 2, a, a + 2, a + 3], e);
    e += 6;
  };

  for (let i = 0; i < roads.length; i += 5) {
    const [x1, z1, x2, z2, width] = roads.subarray(i, i + 5);
    const length = Math.hypot(x2 - x1, z2 - z1) || 1;
    const ox = ((z2 - z1) / length) * (width / 20 / UNIT);
    const oz = (-(x2 - x1) / length) * (width / 20 / UNIT);
    const first = v;
    put(x1 + ox, z1 + oz, 0, 0, 32767, 32767, 0, 0, ROAD, width);
    put(x1 - ox, z1 - oz, 0, 0, 32767, 32767, 0, 0, ROAD, width);
    put(x2 - ox, z2 - oz, 0, 0, 32767, 32767, 0, 0, ROAD, width);
    put(x2 + ox, z2 + oz, 0, 0, 32767, 32767, 0, 0, ROAD, width);
    quad(first);
  }
  const roadIndices = e;

  let ring = 0;
  let c = 0;
  let t = 0;
  for (let i = 0; i < heights.length; i++) {
    const height = heights[i];
    const seed = (i * 97) % 251;
    const rings: number[][] = [];
    let x = 0;
    let z = 0;
    for (let k = 0; k < ringCounts[i]; k++) {
      const points: number[] = [];
      for (let j = 0; j < ringLengths[ring]; j++, c += 2) {
        x += coords[c];
        z += coords[c + 1];
        points.push(x, z);
      }
      ring++;
      rings.push(points);
    }
    const outer = rings[0];
    let cx = 0;
    let cz = 0;
    for (let j = 0; j < outer.length; j += 2) {
      cx += outer[j];
      cz += outer[j + 1];
    }
    cx /= outer.length / 2;
    cz /= outer.length / 2;

    for (const points of rings) {
      let along = 0;
      for (let j = 0; j < points.length; j += 2) {
        const x1 = points[j];
        const z1 = points[j + 1];
        const x2 = points[(j + 2) % points.length];
        const z2 = points[(j + 3) % points.length];
        const length = Math.hypot(x2 - x1, z2 - z1) || 1;
        const nx = -(z2 - z1) / length;
        const nz = (x2 - x1) / length;
        const next = along + length * UNIT * 10;
        const first = v;
        put(x1, z1, 0, along, cx, cz, nx, nz, WALL, seed);
        put(x2, z2, 0, next, cx, cz, nx, nz, WALL, seed);
        put(x2, z2, height, next, cx, cz, nx, nz, WALL, seed);
        put(x1, z1, height, along, cx, cz, nx, nz, WALL, seed);
        quad(first);
        along = next % 60000;
      }
    }
    const roof = v;
    for (const points of rings) for (let j = 0; j < points.length; j += 2) put(points[j], points[j + 1], height, 0, cx, cz, 0, 0, ROOF, seed);
    for (let j = 0, n = triCounts[i] * 3; j < n; j++) index[e++] = roof + tris[t++];
  }
  return { vertices: bytes, index, roadIndices };
};

const shader = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  return s;
};

/** Column-major view-projection, with the target shifted to the anchor point. */
const cameraMatrix = (view: CityView, aspect: number, anchor: [number, number]) => {
  const h = (view.heading * Math.PI) / 180;
  const t = (view.tilt * Math.PI) / 180;
  const ahead = [Math.sin(h), 0, -Math.cos(h)];
  const back = [-ahead[0] * Math.sin(t), Math.cos(t), -ahead[2] * Math.sin(t)];
  const distance = view.distance * (aspect < 1 ? 1.3 : 1); // step back on a phone
  const eye = [view.x + back[0] * distance, view.y + back[1] * distance, view.z + back[2] * distance];
  const right = [Math.cos(h), 0, Math.sin(h)];
  const up = [back[1] * right[2] - back[2] * right[1], back[2] * right[0] - back[0] * right[2], back[0] * right[1] - back[1] * right[0]];
  const dot = (a: number[]) => -(a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2]);
  const f = 1 / Math.tan(FOV / 2);
  const near = 20;
  const far = 12000;
  const a = (far + near) / (near - far);
  const b = (2 * far * near) / (near - far);
  const [ax, ay] = anchor;
  const m = new Float32Array(16);
  for (let i = 0; i < 4; i++) {
    const r = i < 3 ? right[i] : dot(right);
    const u = i < 3 ? up[i] : dot(up);
    const k = i < 3 ? back[i] : dot(back);
    m[i * 4] = (f / aspect) * r - ax * k;
    m[i * 4 + 1] = f * u - ay * k;
    m[i * 4 + 2] = a * k + (i === 3 ? b : 0);
    m[i * 4 + 3] = -k;
  }
  return { m, eye };
};

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const createCity = async (canvas: HTMLCanvasElement, url: string, page: [number, number, number], signal: AbortSignal): Promise<City | null> => {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "low-power" });
  if (!gl || typeof DecompressionStream === "undefined") return null;

  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  const mesh = buildMesh(await inflate(response));
  if (signal.aborted) return null;

  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);
  const attributes: [number, number, boolean, number][] = [
    [2, gl.SHORT, false, 0],
    [2, gl.UNSIGNED_SHORT, false, 4],
    [2, gl.SHORT, false, 8],
    [2, gl.BYTE, true, 12],
    [2, gl.UNSIGNED_BYTE, false, 14],
  ];
  attributes.forEach(([size, type, normalised, offset], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, type, normalised, STRIDE, offset);
  });

  const uView = gl.getUniformLocation(program, "uView");
  const uEye = gl.getUniformLocation(program, "uEye");
  const uLights = gl.getUniformLocation(program, "uLights");
  gl.uniform3fv(gl.getUniformLocation(program, "uPage"), page);
  gl.clearColor(...page, 1);

  let anchor: [number, number] = [0, 0];
  let current: CityView | null = null;
  let lit = 1;
  let frame = 0;

  /** Mid-flight the light belongs to a building, not to wherever the camera is aiming. */
  const draw = (camera = current, place = current) => {
    if (!camera || !place || gl.isContextLost()) return;
    const { m, eye } = cameraMatrix(camera, canvas.width / canvas.height, anchor);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uView, false, m);
    gl.uniform3fv(uEye, eye);
    const lights = new Float32Array(MAX_LIGHTS * 4);
    lights.set([place.x, place.z, place.radius, lit]);
    place.also?.slice(0, MAX_LIGHTS - 1).forEach((block, i) => lights.set([...block, 1], (i + 1) * 4));
    gl.uniform4fv(uLights, lights);
    gl.disable(gl.DEPTH_TEST);
    gl.drawElements(gl.TRIANGLES, mesh.roadIndices, gl.UNSIGNED_INT, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.drawElements(gl.TRIANGLES, mesh.index.length - mesh.roadIndices, gl.UNSIGNED_INT, mesh.roadIndices * 4);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 700 ? 1.5 : 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    draw();
  };

  const show = (view: CityView, animate: boolean) => {
    cancelAnimationFrame(frame);
    if (!animate || !current) {
      current = view;
      lit = 1;
      draw();
      return;
    }
    const from = current;
    const wasLit = lit;
    const start = performance.now();
    const turn = ((view.heading - from.heading + 540) % 360) - 180;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FLIGHT_MS);
      const k = ease(t);
      const arriving = t > 0.5;
      const place = arriving ? view : from;
      current = {
        x: mix(from.x, view.x, k),
        z: mix(from.z, view.z, k),
        y: mix(from.y, view.y, k),
        heading: from.heading + turn * k,
        tilt: mix(from.tilt, view.tilt, k),
        distance: mix(from.distance, view.distance, k) * (1 + 0.12 * Math.sin(Math.PI * k)),
        radius: place.radius,
      };
      lit = arriving ? (t - 0.5) * 2 : wasLit * Math.max(0, 1 - t * 3);
      draw(current, place);
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        current = view;
        lit = 1;
        draw();
      }
    };
    frame = requestAnimationFrame(step);
  };

  return {
    show,
    resize,
    setAnchor: (x, y) => {
      anchor = [x * 2 - 1, 1 - y * 2];
      draw();
    },
    destroy: () => cancelAnimationFrame(frame),
  };
};
