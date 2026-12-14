import assert from 'node:assert/strict';
import test from 'node:test';
import { clamp, tabDestination } from '../shared/logic.js';
test('clamps only out of bounds values', () => {
  assert.equal(clamp(-6, 0, 4), 0);
  assert.equal(clamp(6, 0, 4), 4);
  assert.equal(clamp(2, 0, 4), 2);
});
test('arrow navigation wraps, including in RTL', () => {
  assert.equal(tabDestination(0, 3, 'ArrowLeft'), 2);
  assert.equal(tabDestination(2, 3, 'ArrowRight'), 0);
  assert.equal(tabDestination(0, 3, 'ArrowRight', true), 2);
  assert.equal(tabDestination(2, 3, 'ArrowLeft', true), 0);
});
test('Home and End work without consuming other keys', () => {
  assert.equal(tabDestination(1, 3, 'Home'), 0);
  assert.equal(tabDestination(1, 3, 'End'), 2);
  assert.equal(tabDestination(1, 3, 'Tab'), null);
  assert.equal(tabDestination(0, 0, 'Home'), null);
  assert.equal(tabDestination(3, 3, 'End'), null);
});
