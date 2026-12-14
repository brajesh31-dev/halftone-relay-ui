/* Halftone Relay UI | Copyright (c) 2026 Brajesh Kumar | MIT */
import { clamp } from '../shared/logic.js';

export function measurePull(dx, dy, width, height) {
  return clamp((Math.max(0, -dx) / Math.max(1, width)) * .76 +
    (Math.max(0, dy) / Math.max(1, height)) * .58, 0, 1);
}

export function shouldCommit(progress, velocity) {
  return progress >= .59 ||
    (progress >= .23 && progress + clamp(velocity, -.85, 2.5) * .135 >= .59);
}

export function springStep(position, speed, target, seconds) {
  // Small bounded substeps make the damped spring stable across refresh rates.
  let remaining = clamp(seconds, 0, .05);
  while (remaining > .000001) {
    const dt = Math.min(remaining, 1 / 240);
    speed += ((target - position) * 285 - speed * 24) * dt;
    position += speed * dt;
    remaining -= dt;
  }
  return { position, speed };
}

export function mountPlatePeel(host, details, signal) {
  const plate = host.querySelector('[data-peel-plate]');
  const grip = plate?.querySelector('[data-peel-grip]');
  const summary = details.querySelector('summary');
  if (!plate || !grip || !summary) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let drag = null, frame = 0, dynamics = null, current = details.open ? 1 : 0;
  let crackle = 0, armed = false;

  function draw(progress, tilt = .5) {
    current = progress;
    const p = clamp(progress, 0, 1);
    const fold = .09 + p * .9;
    const top = 100 - fold * (65 + tilt * 29);
    const right = fold * (94 - tilt * 24);
    const tipX = 100 - fold * (45 + tilt * 27);
    const tipY = fold * (62 - tilt * 23);
    plate.style.setProperty('--fold-top', top.toFixed(3) + '%');
    plate.style.setProperty('--fold-right', right.toFixed(3) + '%');
    plate.style.setProperty('--tip-x', tipX.toFixed(3) + '%');
    plate.style.setProperty('--tip-y', tipY.toFixed(3) + '%');
    plate.style.setProperty('--curl', (fold * 15).toFixed(2) + 'px');
    plate.style.setProperty('--under-offset', ((1 - p) * 8).toFixed(2) + 'px');
    const reveal = clamp((p - .52) / .39, 0, 1);
    plate.style.setProperty('--ink-show', String(reveal * reveal));
    plate.style.setProperty('--cover-opacity', String(1 - clamp((p - .84) / .16, 0, 1)));
  }

  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    dynamics = null;
  }

  function spring(target, releaseSpeed = 0, tilt = .5) {
    stopFrame();
    if (motion.matches) { draw(target); return; }
    const travel = Math.max(.05, Math.abs(current - target));
    dynamics = { position: current, speed: clamp(releaseSpeed, -1.8, 2.5) };
    let last = null;
    const tick = (now) => {
      if (!dynamics) return;
      const dt = last === null ? 1 / 60 : (now - last) / 1000;
      last = now;
      dynamics = springStep(dynamics.position, dynamics.speed, target, dt);
      const tiltWeight = clamp(Math.abs(dynamics.position - target) / travel, 0, 1);
      draw(dynamics.position, .5 + (tilt - .5) * tiltWeight);
      if (Math.abs(dynamics.position - target) < .0015 && Math.abs(dynamics.speed) < .035) {
        draw(target);
        dynamics = null;
        frame = 0;
      } else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  function release(cancelled, event) {
    if (!drag || (event?.pointerId != null && drag.id !== event.pointerId)) return;
    const state = drag;
    drag = null;
    delete plate.dataset.dragging;
    delete plate.dataset.ready;
    if (grip.hasPointerCapture?.(state.id)) grip.releasePointerCapture(state.id);
    const stale = event?.timeStamp != null && event.timeStamp - state.last > 80;
    const speed = stale || cancelled ? 0 : state.velocity;
    const commit = !cancelled && shouldCommit(state.progress, speed);
    if (commit) {
      armed = true;
      details.open = true;
      if (!motion.matches) {
        plate.dataset.impact = '';
        clearTimeout(crackle);
        crackle = setTimeout(() => delete plate.dataset.impact, 420);
      }
    }
    spring(commit ? 1 : 0, speed, state.tilt);
  }

  function on(target, type, listener) { target.addEventListener(type, listener, { signal }); }
  on(grip, 'pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || drag || details.open) return;
    event.preventDefault();
    stopFrame();
    summary.focus({ preventScroll: true });
    const { width, height } = plate.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, width, height,
      last: event.timeStamp, progress: 0, velocity: 0, tilt: .5 };
    try { grip.setPointerCapture(event.pointerId); }
    catch { drag = null; spring(0); return; }
    plate.dataset.dragging = '';
    if (!motion.matches) draw(0);
  });
  function updatePull(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    const p = measurePull(dx, dy, drag.width, drag.height);
    const elapsed = event.timeStamp - drag.last;
    if (elapsed > 1 && p !== drag.progress) {
      const speed = clamp((p - drag.progress) * 1000 / elapsed, -3, 3);
      drag.velocity = drag.velocity * .45 + speed * .55;
      drag.last = event.timeStamp;
    }
    drag.progress = p;
    drag.tilt = clamp((Math.max(0, -dx) + 4) / (Math.max(0, -dx) + Math.max(0, dy) + 8), .15, .85);
    plate.toggleAttribute('data-ready', p >= .59);
    if (!motion.matches) draw(p, drag.tilt);
  }
  on(grip, 'pointermove', updatePull);
  on(grip, 'pointerup', (event) => { updatePull(event); release(false, event); });
  on(grip, 'pointercancel', (event) => release(true, event));
  on(grip, 'lostpointercapture', (event) => release(true, event));
  on(host, 'keydown', (event) => {
    if (event.key === 'Escape' && drag) { event.preventDefault(); release(true); }
  });
  on(details, 'toggle', () => {
    // A drag is already settling; native summary/keyboard changes start the same spring.
    if (armed && details.open) { armed = false; return; }
    armed = false;
    if (drag) release(true);
    spring(details.open ? 1 : 0);
  });
  on(motion, 'change', () => {
    if (motion.matches) { stopFrame(); draw(details.open ? 1 : 0); }
  });
  signal.addEventListener('abort', () => {
    if (drag) release(true);
    stopFrame();
    clearTimeout(crackle);
    delete plate.dataset.impact;
  }, { once: true });
  plate.dataset.enhanced = '';
  draw(details.open ? 1 : 0);
}
