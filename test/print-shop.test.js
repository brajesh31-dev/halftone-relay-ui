import assert from 'node:assert/strict';
import test from 'node:test';
import { brayerPose } from '../ink-split/print.js';
import { impressionFraction } from '../panel-counter/print.js';
import { contactPressure } from '../shared/printing.js';
import { mountPrintShop } from '../signal-toggle/print.js';
test('bounded proof tray does not travel outside its stops', () => {
  assert.equal(impressionFraction(-3, 0, 12), 0);
  assert.equal(impressionFraction(3, 0, 12), .25);
  assert.equal(impressionFraction(99, 0, 12), 1);
  assert.equal(impressionFraction(12, 12, 12), 0);
  assert.equal(impressionFraction(-1, -2, 2), .25);
});
test('brayer follows the input value monotonically and banks with direction', () => {
  const dry = brayerPose(0), wet = brayerPose(1);
  assert(dry.position < wet.position);
  assert(dry.turn < wet.turn);
  assert.equal(brayerPose(1.8).position, wet.position);
  const center = brayerPose(.5), towards = brayerPose(.5,.2), away = brayerPose(.5,.8);
  assert.equal(towards.position, center.position);
  assert(towards.tilt > center.tilt);
  assert(away.tilt < center.tilt);
  assert(towards.spread > center.spread);
});
test('press responds to in-button depth and stylus pressure without overflow', () => {
  assert.equal(contactPressure(-4, 40), .25);
  assert.equal(contactPressure(20, 40), .625);
  assert.equal(contactPressure(600, 40), 1);
  assert.equal(contactPressure(600, 40, .3), .3);
  assert.equal(contactPressure(20, 40, 1.2), 1);
});
test('existing author markup does not gain art without explicit opt-in', () => {
  assert.equal(mountPrintShop({hasAttribute: () => false}, [], new AbortController().signal), null);
});
