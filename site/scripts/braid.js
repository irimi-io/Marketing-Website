import { advanceParticles, createParticles, particleCountFor, peelColorSteps, plotPoint, shapeFor } from './braid-shape.js';

const palette = { run: '#8F7DEB', shadow: '#B4A6F3', change: '#FF4FA3' };
const faintestVisibleAlpha = 0.02;
const lensEaseMilliseconds = 140;
const lensReach = 160;

function startBraid(canvas) {
  const context = canvas.getContext('2d');
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const peelColors = blendSteps(palette.shadow, palette.change, peelColorSteps);
  const strands = [
    { name: 'run', color: palette.run, particles: [] },
    { name: 'shadow', color: palette.shadow, particles: [] },
  ];
  const pointer = { x: 0, y: 0, strength: 0, targetStrength: 0 };
  let shape = null;
  let isOnScreen = true;
  let frameRequest = 0;
  let previousTime = 0;

  function draw(time) {
    if (!shape) return;
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    for (const strand of strands) {
      for (const particle of strand.particles) {
        const point = plotPoint(particle, strand.name, time, shape, pointer);
        if (point.alpha < faintestVisibleAlpha) continue;
        context.globalAlpha = point.alpha;
        context.fillStyle = point.peel > 0.03 ? peelColors[Math.round(point.peel * (peelColorSteps - 1))] : strand.color;
        context.fillRect(point.x, point.y, point.size, point.size);
      }
    }
    context.globalAlpha = 1;
  }

  function easeLens(elapsedMilliseconds) {
    const progress = 1 - Math.exp(-elapsedMilliseconds / lensEaseMilliseconds);
    pointer.strength += (pointer.targetStrength - pointer.strength) * progress;
  }

  function animate(time) {
    const elapsed = time - previousTime;
    advanceParticles(strands[0].particles, elapsed, shape.length);
    advanceParticles(strands[1].particles, elapsed, shape.length);
    easeLens(elapsed);
    previousTime = time;
    draw(time);
    frameRequest = requestAnimationFrame(animate);
  }

  function resume() {
    if (isStill || !isOnScreen || frameRequest) return;
    frameRequest = requestAnimationFrame((time) => {
      previousTime = time;
      animate(time);
    });
  }

  function pause() {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
  }

  function redrawStill() {
    if (!isStill || frameRequest) return;
    frameRequest = requestAnimationFrame(() => {
      frameRequest = 0;
      pointer.strength = pointer.targetStrength;
      draw(previousTime);
    });
  }

  function followPointer(event) {
    if (event.pointerType === 'touch') return;
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    const isNear = pointer.y > -lensReach && pointer.y < bounds.height + lensReach;
    pointer.targetStrength = isNear ? 1 : 0;
    redrawStill();
  }

  function releasePointer() {
    pointer.targetStrength = 0;
    redrawStill();
  }

  function fitToLayout() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const layout = getComputedStyle(canvas).getPropertyValue('--braid-layout').trim();
    canvas.width = Math.round(canvas.clientWidth * pixelRatio);
    canvas.height = Math.round(canvas.clientHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    shape = shapeFor(layout, canvas.clientWidth, canvas.clientHeight);
    const count = particleCountFor(shape.length);
    for (const strand of strands) {
      if (strand.particles.length !== count) strand.particles = createParticles(count, Math.random);
    }
    draw(previousTime);
  }

  window.addEventListener('pointermove', followPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', releasePointer);
  new ResizeObserver(fitToLayout).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting;
    if (isOnScreen) resume();
    else pause();
  }).observe(canvas);
}

function blendSteps(fromHex, toHex, steps) {
  const from = channelsOf(fromHex);
  const to = channelsOf(toHex);
  return Array.from({ length: steps }, (_, step) => {
    const t = step / (steps - 1);
    const channels = from.map((channel, index) => Math.round(channel + (to[index] - channel) * t));
    return `rgb(${channels.join(',')})`;
  });
}

function channelsOf(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

startBraid(document.querySelector('.braid'));
