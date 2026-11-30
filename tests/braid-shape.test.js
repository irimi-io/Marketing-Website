import assert from 'node:assert/strict';
import test from 'node:test';

import { advanceParticles, particleCountFor, plotPoint, shapeFor } from '../site/scripts/braid-shape.js';

const stillParticle = (position) => ({ position, spread: 0, lift: 0, pixelSpeed: 0 });
const layouts = [['column', 504, 774], ['band', 390, 133]];

function sideGap(shape, position, time) {
  const shadow = plotPoint(stillParticle(position), 'shadow', time, shape);
  const run = plotPoint(stillParticle(position), 'run', time, shape);
  return (shadow.x - run.x) * -shape.dy + (shadow.y - run.y) * shape.dx;
}

for (const [layout, width, height] of layouts) {
  test(`the changed stretch sits on the outside of the twist at every moment (${layout})`, () => {
    const shape = shapeFor(layout, width, height);
    for (let time = 0; time <= 20000; time += 137) {
      for (let offset = -0.06; offset <= 0.06; offset += 0.01) {
        assert.ok(sideGap(shape, shape.peel + offset, time) > 0, `shadow crossed over at ${time}, ${offset.toFixed(2)}`);
      }
    }
  });

  test(`the changed stretch stays in line with the braid (${layout})`, () => {
    const shape = shapeFor(layout, width, height);
    const period = (2 * Math.PI) / shape.twist;
    for (const time of [0, 3100, 9700]) {
      assert.ok(Math.abs(sideGap(shape, shape.peel, time) - sideGap(shape, shape.peel - period, time)) < 1e-9);
      for (let position = 0; position < 1; position += 0.01) {
        assert.ok(Math.abs(sideGap(shape, position, time)) <= 2 * shape.radius + 1e-9, `strand leaves the braid at ${position.toFixed(2)}`);
      }
    }
  });
}

test('in the column the braid runs from the top of the page to the bottom', () => {
  const shape = shapeFor('column', 504, 774);
  const top = plotPoint(stillParticle(0.1), 'run', 0, shape);
  const bottom = plotPoint(stillParticle(0.9), 'run', 0, shape);
  assert.ok(bottom.y - top.y > 774 * 0.7);
});

test('in the column the braid fades out before the top and bottom edges, so no dot is cut off', () => {
  const height = 774;
  const shape = shapeFor('column', 504, height);
  for (let position = 0; position <= 1; position += 0.005) {
    const dot = plotPoint(stillParticle(position), 'run', 0, shape);
    const isNearEdge = dot.y < 12 || dot.y > height - 12;
    if (isNearEdge) assert.ok(dot.alpha < 0.05, `dot at y=${dot.y.toFixed(0)} still has alpha ${dot.alpha.toFixed(2)}`);
  }
});

test('in the column the braid fades gradually, not just at the last moment', () => {
  const height = 774;
  const shape = shapeFor('column', 504, height);
  const alphaNear = (y) => {
    let closest = null;
    for (let position = 0; position <= 1; position += 0.001) {
      const dot = plotPoint(stillParticle(position), 'run', 0, shape);
      if (!closest || Math.abs(dot.y - y) < Math.abs(closest.y - y)) closest = dot;
    }
    return closest.alpha;
  };
  assert.ok(alphaNear(height - 60) < alphaNear(height / 2) / 3);
  assert.ok(alphaNear(60) < alphaNear(height / 2) / 3);
});

test('as a band the braid falls gently from left to right', () => {
  const shape = shapeFor('band', 390, 133);
  const period = (2 * Math.PI) / shape.twist;
  const runAt = (position) => plotPoint(stillParticle(position), 'run', 0, shape).y;
  assert.ok(runAt(0.15) < runAt(0.15 + period));
});

test('particles drift the same distance whatever the frame rate', () => {
  const atSixty = [{ position: 0.2, spread: 0, lift: 0, pixelSpeed: 0.03 }];
  const atOneTwenty = [{ position: 0.2, spread: 0, lift: 0, pixelSpeed: 0.03 }];
  for (let frame = 0; frame < 60; frame += 1) advanceParticles(atSixty, 1000 / 60, 800);
  for (let frame = 0; frame < 120; frame += 1) advanceParticles(atOneTwenty, 1000 / 120, 800);
  assert.ok(Math.abs(atSixty[0].position - atOneTwenty[0].position) < 1e-9);
});

test('particles wrap back to the start of the braid', () => {
  const particles = [{ position: 0.99, spread: 0, lift: 0, pixelSpeed: 1 }];
  advanceParticles(particles, 20, 800);
  assert.ok(particles[0].position >= 0 && particles[0].position < 0.1);
});

test('particles near the pointer grow and brighten, fading with distance', () => {
  const shape = shapeFor('column', 504, 774);
  const particle = stillParticle(0.4);
  const resting = plotPoint(particle, 'run', 0, shape);
  const pointerAt = (offset) => ({ x: resting.x + offset, y: resting.y, strength: 1 });
  const near = plotPoint(particle, 'run', 0, shape, pointerAt(10));
  const middle = plotPoint(particle, 'run', 0, shape, pointerAt(80));
  const far = plotPoint(particle, 'run', 0, shape, pointerAt(600));
  assert.ok(near.size > middle.size && middle.size > resting.size);
  assert.ok(near.alpha > middle.alpha && middle.alpha > resting.alpha);
  assert.ok(near.alpha <= 1);
  assert.deepEqual(far, resting);
  assert.deepEqual(plotPoint(particle, 'run', 0, shape, { ...pointerAt(10), strength: 0 }), resting);
});

test('a shorter braid gets proportionally fewer dots, so density stays the same', () => {
  const densityAt = (length) => particleCountFor(length) / length;
  assert.ok(Math.abs(densityAt(390) - densityAt(1440)) < 0.01);
});
