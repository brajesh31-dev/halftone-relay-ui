import assert from 'node:assert/strict';
import test from 'node:test';
import { measurePull, shouldCommit, springStep, mountPlatePeel } from '../panel-peel/plate-peel.js';

test('diagonal pull tracks both axes, ignores wrong-way motion, and caps at full peel', () => {
  assert.equal(measurePull(18, -8, 200, 120), 0);
  assert.equal(measurePull(-300, 120, 200, 120), 1);
  const width = 260, height = 124;
  assert(measurePull(-100, 58, width, height) > measurePull(-50, 34, width, height));
  assert(measurePull(-100, 58, width, height) > measurePull(-100, 0, width, height));
});
test('only enough travel or a meaningful fast flick commits', () => {
  assert.equal(shouldCommit(.58, 0), false);
  assert.equal(shouldCommit(.6, 0), true);
  assert.equal(shouldCommit(.2, 3), false);
  assert.equal(shouldCommit(.37, 2), true);
  assert.equal(shouldCommit(.37, -2), false);
});
test('spring commits and rolls back at different frame rates without drifting', () => {
  for (const dt of [1 / 30, 1 / 60, 1 / 120, .19]) for (const target of [0, 1]) {
    let s = { position: .41, speed: 1.2 };
    for (let time = 0; time < 2; time += dt) s = springStep(s.position, s.speed, target, dt);
    assert(Math.abs(s.position - target) < .003);
    assert(Math.abs(s.speed) < .05);
  }
});

test('pointer events move the plate; abort and Escape roll back before a full gesture opens', () => {
  const old = Object.fromEntries(['matchMedia','requestAnimationFrame','cancelAnimationFrame'].map(k => [k,globalThis[k]]));
  const motion = new EventTarget();
  motion.matches = false;
  globalThis.matchMedia = () => motion;
  let nextFrame = 0;
  const frames = new Map();
  globalThis.requestAnimationFrame = (fn) => { frames.set(++nextFrame, fn); return nextFrame; };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  let now = 0;
  function animate() {
    for (let i = 0; i < 75 && frames.size; i++) {
      now += 16.667;
      const batch = [...frames.values()];
      frames.clear();
      batch.forEach(fn => fn(now));
    }
    assert.equal(frames.size, 0);
  }
  class Element extends EventTarget {
    constructor() { super(); this.dataset = {}; this.style = new Map(); this.style.setProperty = this.style.set.bind(this.style); }
    getBoundingClientRect() { return { width: 260, height: 124 }; }
    setPointerCapture(id) { this.captured = id; }
    hasPointerCapture(id) { return this.captured === id; }
    releasePointerCapture() { this.captured = null; }
    toggleAttribute(name, flag) { this.dataset[name] = flag; }
    focus() { this.focused = true; }
    fire(type, properties = {}) {
      const event = new Event(type, { cancelable: true });
      for (const [key, value] of Object.entries(properties)) Object.defineProperty(event,key,{ value });
      this.dispatchEvent(event);
    }
  }
  const host = new Element(), details = new Element(), summary = new Element(), plate = new Element(), grip = new Element();
  const ctl = new AbortController();
  host.querySelector = () => plate;
  details.querySelector = () => summary;
  plate.querySelector = () => grip;
  details.open = false;
  const send = (type, clientX, clientY, timeStamp) =>
    grip.fire(type, { button: 0, isPrimary: true, pointerId: 1, clientX, clientY, timeStamp });
  try {
    mountPlatePeel(host, details, ctl.signal);
    const start = plate.style.get('--fold-top');
    send('pointerdown', 250, 10, 10);
    send('pointermove', 166, 49, 40);
    assert(summary.focused);
    assert.notEqual(plate.style.get('--fold-top'), start);
    host.fire('keydown', { key: 'Escape' });
    animate();
    assert.equal(grip.captured, null);
    assert.equal(plate.style.get('--fold-top'), start);
    assert.equal(details.open, false);
    send('pointerdown',250,10,700);
    send('pointermove',82,105,730);
    send('pointercancel',82,105,735);
    animate();
    assert.equal(details.open, false);
    send('pointerdown',250,10,1400);
    send('pointermove',82,105,1430);
    send('pointerup',82,105,1436);
    animate();
    assert.equal(details.open, true);
    assert.equal(plate.style.get('--cover-opacity'),'0');
    details.open = false;
    details.fire('toggle');
    animate();
    assert.equal(plate.style.get('--fold-top'), start);
    motion.matches = true;
    motion.dispatchEvent(new Event('change'));
    send('pointerdown',250,10,2800);
    send('pointermove',82,105,2833);
    assert.equal(plate.style.get('--fold-top'), start);
    send('pointerup',82,105,2842);
    assert.equal(details.open, true);
    assert.equal(plate.style.get('--cover-opacity'),'0');
    assert.equal(frames.size, 0);
  } finally {
    ctl.abort();
    for (const [key, value] of Object.entries(old)) {
      if (value === undefined) delete globalThis[key]; else globalThis[key] = value;
    }
  }
});
