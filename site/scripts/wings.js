// Dust drifts in from the left and settles into a pair of slowly beating wings.
// Each dot's fixed numbers are uploaded once; the graphics chip works out every position from the time.

const dotCount = { wide: 20000, narrow: 9000 };
const wideFrom = 760;
const highestPixelRatio = 2;
const stillAt = 2.5;
const themeFadeSeconds = 0.6;

const themes = {
  light: { fore: [0.227, 0.149, 0.659], hind: [0.498, 0.420, 0.878], faintest: 0.42 },
  dark: { fore: [0.812, 0.776, 1], hind: [1, 0.702, 0.561], faintest: 0.26 },
};

const foreWing = { root: [0.05, 0.14], lines: 34, edge: [[0.3, 0.6], [0.92, 1.16], [1.5, 1.42], [1.82, 1.36], [1.8, 1.02], [1.56, 0.6], [1.36, 0.24], [1.02, 0.03], [0.5, 0.02]] };
const hindWing = { root: [0.05, 0.02], lines: 28, edge: [[0.55, 0.06], [1.08, 0.02], [1.36, -0.24], [1.36, -0.62], [1.14, -0.96], [0.84, -1.24], [0.54, -1.2], [0.3, -0.8], [0.12, -0.36]] };

const vertexSource = `
precision highp float;
attribute vec4 a_wing;   // side, is fore wing, line direction x, y
attribute vec4 a_line;   // place along the line, ragged edge, phase, vertical scatter
attribute vec3 a_loose;  // start x, jitter x, jitter y
uniform float u_time, u_ratio, u_faintest;
uniform vec2 u_size;
uniform vec3 u_fore, u_hind;
varying vec4 v_colour;
varying float v_radius;
const float TAU = 6.2831853;

// One beat: linger open, lift, come down more slowly than it rose.
float beat(float t) {
  float c = fract(t / 9.5);
  float u = c < 0.42 ? c / 0.42 : 1.0 - (c - 0.42) / 0.58;
  return 0.08 + 0.68 * u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
}

void main() {
  float t = u_time, W = u_size.x, H = u_size.y, side = a_wing.x, fore = a_wing.y;
  bool wide = W > ${wideFrom}.0;
  float scale = wide ? min(W * 0.142, H * 0.228) : W * 0.2;
  float bob = sin(t / 9.5 * TAU - 0.9) * 0.05;
  vec2 centre = vec2(W * (wide ? 0.59 : 0.52), H * (wide ? 0.485 : 0.44) - bob * scale);

  float along = fract(a_line.x * a_line.x + t * 0.007);
  float grow = min(1.0, min(along * 14.0, (1.0 - along) * 9.0 + 0.12));
  float s = sqrt(along) * a_line.y;
  float bend = mix(-0.12, 0.16, fore) * s * (1.0 - s);
  vec2 flat_ = vec2(0.05, mix(0.02, 0.14, fore)) + a_wing.zw * s + vec2(-a_wing.w, a_wing.z) * bend;

  float fold = beat(t - mix(0.38, 0.0, fore) - clamp(flat_.x / 1.9, 0.0, 1.0) * 0.42);
  float X = side * flat_.x * cos(fold), Y = flat_.y, Z = flat_.x * sin(fold) + 0.05 * sin(flat_.x * 2.2);
  float roll = -0.2 + 0.03 * sin(t * 0.21), yaw = 0.4 + 0.06 * sin(t * 0.13), pitch = -0.26;
  float xr = X * cos(roll) - Y * sin(roll), yr = X * sin(roll) + Y * cos(roll);
  float x1 = xr * cos(yaw) + Z * sin(yaw), z1 = Z * cos(yaw) - xr * sin(yaw);
  float y1 = yr * cos(pitch) - z1 * sin(pitch), depth = z1 * cos(pitch) + yr * sin(pitch);
  float k = scale / (1.0 - depth * 0.11), near = clamp((depth + 1.1) / 2.6, 0.0, 1.0);
  vec2 settled = centre + vec2(x1, -y1) * k + a_loose.yz * 1.6;

  float p = fract(a_line.z + t * 0.011), m = clamp(p / 0.3, 0.0, 1.0);
  float e = m * m * (3.0 - 2.0 * m), loose = 1.0 - e;
  vec2 start = vec2(-W * 0.04 + a_loose.x * W * 0.24, centre.y + a_line.w * H * 0.15);
  vec2 at = mix(start, settled, e);
  at.y += sin(m * 7.0 + a_line.w * 4.0 + t * 0.25) * H * 0.12 * loose * m;

  float alpha = mix(u_faintest, 0.95, near) * (loose + e * grow) * min(1.0, min(p, 1.0 - p) * 14.0) * (0.6 + e * 0.4);
  v_colour = vec4(mix(u_hind, u_fore, fore), 1.0) * alpha;
  v_radius = (0.45 + near * 0.75) * u_ratio;
  gl_PointSize = v_radius * 2.0 + 1.0;
  gl_Position = vec4(at.x / W * 2.0 - 1.0, 1.0 - at.y / H * 2.0, 0.0, 1.0);
}`;

const fragmentSource = `
precision mediump float;
varying vec4 v_colour;
varying float v_radius;
void main() {
  float distance_ = length(gl_PointCoord - 0.5) * (v_radius * 2.0 + 1.0);
  gl_FragColor = v_colour * clamp(v_radius - distance_ + 0.5, 0.0, 1.0);
}`;

function seededRandom(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A smooth curve through the wing's outline points; q runs from 0 to 1.
function pointOnEdge(points, q) {
  const last = points.length - 1;
  const f = Math.min(last - 1e-6, q * last);
  const i = Math.floor(f);
  const t = f - i;
  const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(last, i + 2)]];
  return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t));
}

function makeDots(count) {
  const random = seededRandom(11);
  const scatter = () => Math.max(-2, Math.min(2, Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())));
  const dots = new Float32Array(count * 11);
  for (let i = 0; i < count; i += 1) {
    const wing = random() < 0.56 ? foreWing : hindWing;
    const line = Math.floor(random() * wing.lines) + 0.5 + scatter() * 0.13;
    const q = Math.max(0, Math.min(1, line / wing.lines));
    const [x, y] = pointOnEdge(wing.edge, q);
    dots.set([
      random() < 0.5 ? -1 : 1, wing === foreWing ? 1 : 0, x - wing.root[0], y - wing.root[1],
      Math.sqrt(random()), 1 + 0.025 * Math.sin(q * 46) + Math.abs(scatter()) * 0.018, random(), scatter(),
      random(), random() - 0.5, random() - 0.5,
    ], i * 11);
  }
  return dots;
}

function compile(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('wings did not compile:', gl.getAttachedShaders(program).map((shader) => gl.getShaderInfoLog(shader)).join('\n'));
    return null;
  }
  return program;
}

function start(canvas) {
  // On a machine with no usable graphics chip this returns null, and the still picture shows instead.
  const gl = canvas.getContext('webgl', { antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  const program = gl && compile(gl);
  if (!program) {
    canvas.classList.add('is-still');
    return;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, makeDots(dotCount.wide), gl.STATIC_DRAW);
  [['a_wing', 4, 0], ['a_line', 4, 16], ['a_loose', 3, 32]].forEach(([name, size, offset]) => {
    const place = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, gl.FLOAT, false, 44, offset);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const places = { time: uniform('u_time'), size: uniform('u_size'), ratio: uniform('u_ratio'), fore: uniform('u_fore'), hind: uniform('u_hind'), faintest: uniform('u_faintest') };

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const themeNow = () => (document.documentElement.dataset.theme === 'dark' ? 1 : 0);
  let darkness = themeNow();
  let time = stillAt;
  let previous = 0;
  let frame = 0;
  let isOnScreen = true;
  let isLost = false;

  function draw() {
    if (isLost) return;
    const shade = darkness * darkness * (3 - 2 * darkness);
    const blend = (light, dark) => light + (dark - light) * shade;
    const colour = (wing) => themes.light[wing].map((part, i) => blend(part, themes.dark[wing][i]));
    gl.uniform1f(places.time, time);
    gl.uniform3fv(places.fore, colour('fore'));
    gl.uniform3fv(places.hind, colour('hind'));
    gl.uniform1f(places.faintest, blend(themes.light.faintest, themes.dark.faintest));
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, canvas.clientWidth > wideFrom ? dotCount.wide : dotCount.narrow);
  }

  function resize() {
    const ratio = Math.min(highestPixelRatio, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(places.size, canvas.clientWidth, canvas.clientHeight);
    gl.uniform1f(places.ratio, ratio);
    draw();
  }

  function tick(now) {
    const seconds = Math.min(0.05, (now - previous) / 1000);
    const step = seconds / themeFadeSeconds;
    time += seconds;
    darkness += Math.max(-step, Math.min(step, themeNow() - darkness));
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  }

  // The browser already stops animation frames in a hidden tab.
  function run() {
    cancelAnimationFrame(frame);
    if (isLost || !isOnScreen || reducedMotion.matches) {
      darkness = themeNow();
      draw();
      return;
    }
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  canvas.addEventListener('webglcontextlost', () => {
    isLost = true;
    cancelAnimationFrame(frame);
    canvas.classList.add('is-still');
  });
  reducedMotion.addEventListener('change', run);
  new MutationObserver(run).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    isOnScreen = entries.at(-1).isIntersecting;
    run();
  }, { rootMargin: '-1px' }).observe(canvas); // touching the screen's edge, as after the Essay link, is not on screen
  resize();
}

start(document.querySelector('.wings'));
