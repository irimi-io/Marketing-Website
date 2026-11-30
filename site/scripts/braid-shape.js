export const peelColorSteps = 10;

const longestStepMilliseconds = 64;
const bandTiltDegrees = 6;
const lensRadius = 140;
const dotsPerPixel = 2.8;
const noPointer = { x: 0, y: 0, strength: 0 };

const layouts = {
  column: { from: [0.6, 0], to: [0.4, 1], radius: 62, scatter: 17, wavelength: 560, peel: 0.6, fade: 0.24 },
  band: { radius: 40, scatter: 12, wavelength: 340, peel: 0.62, fade: 0.1 },
};

export function shapeFor(layout, width, height) {
  const settings = layouts[layout];
  const [start, end] = layout === 'column' ? columnEnds(settings, width, height) : bandEnds(width, height);
  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  return {
    x0: start[0],
    y0: start[1],
    dx: (end[0] - start[0]) / length,
    dy: (end[1] - start[1]) / length,
    length,
    radius: settings.radius,
    scatter: settings.scatter,
    twist: (2 * Math.PI * length) / settings.wavelength,
    peel: settings.peel,
    fade: settings.fade,
  };
}

function columnEnds(settings, width, height) {
  return [
    [settings.from[0] * width, settings.from[1] * height],
    [settings.to[0] * width, settings.to[1] * height],
  ];
}

function bandEnds(width, height) {
  const drop = width * Math.tan((bandTiltDegrees * Math.PI) / 180);
  return [
    [0, height / 2 - drop / 2],
    [width, height / 2 + drop / 2],
  ];
}

export function particleCountFor(length) {
  return Math.round(length * dotsPerPixel);
}

export function createParticles(count, random) {
  const centeredRandom = () => random() + random() - 1;
  return Array.from({ length: count }, () => ({
    position: random(),
    spread: centeredRandom(),
    lift: centeredRandom(),
    pixelSpeed: 0.022 + random() * 0.026,
  }));
}

export function advanceParticles(particles, elapsedMilliseconds, length) {
  const step = Math.min(elapsedMilliseconds, longestStepMilliseconds);
  for (const particle of particles) {
    particle.position = (particle.position + (particle.pixelSpeed * step) / length) % 1;
  }
}

export function plotPoint(particle, strand, time, shape, pointer = noPointer) {
  const position = particle.position;
  const side = strand === 'shadow' ? -1 : 1;
  const peel = strand === 'shadow' ? peelAt(position, shape) : 0;
  const phase = (position - shape.peel) * shape.twist - Math.PI / 2;
  const sway = Math.sin(position * 3.1 + time * 0.0002) * shape.radius * 0.3;
  const offset = side * Math.sin(phase) * shape.radius + sway + particle.spread * shape.scatter;
  const along = position * shape.length + particle.lift * 6;
  const x = shape.x0 + shape.dx * along - shape.dy * offset;
  const y = shape.y0 + shape.dy * along + shape.dx * offset;
  const depth = (1 + side * Math.cos(phase)) / 2;
  const visibility = visibilityAt(position, shape.fade);
  const restingAlpha = visibility * Math.min(1, 0.62 + depth * 0.34 + peel * 0.2);
  const focus = pointer.strength * smoothStep(lensRadius, 0, Math.hypot(x - pointer.x, y - pointer.y));
  return {
    x,
    y,
    alpha: restingAlpha + Math.max(0, visibility - restingAlpha) * focus * 0.6,
    size: (1 + depth * 0.8) * (1 + focus * 0.35),
    peel,
  };
}

function peelAt(position, shape) {
  const distance = (position - shape.peel) / 0.07;
  return Math.exp(-distance * distance);
}

function visibilityAt(position, fade) {
  const edge = smoothStep(0, fade, position) * (1 - smoothStep(1 - fade, 1, position));
  return edge * edge;
}

function smoothStep(from, to, value) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}
