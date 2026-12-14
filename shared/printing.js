/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { clamp } from './logic.js';

export function contactPressure(y, height, pen = 0) {
  return clamp(pen > .01 ? pen : .25 + (.75 * clamp(y / Math.max(1, height), 0, 1)), .12, 1);
}

export function make(tag, cls, text) {
  const out = document.createElement(tag);
  if (cls) out.className = cls;
  if (text != null) out.textContent = text;
  return out;
}
export function group(parent, cls, text, tag = 'div') {
  const out = make(tag, cls, text); parent.append(out); return out;
}
function pressFeedback(scene, controls, signal) {
  let pointer = null, active = null, top = 0, height = 1;
  const paint = (p) => scene.style.setProperty('--press-force', String(p));
  function clear() { pointer = null; active = null; paint(0); }
  for (const control of controls) {
    const bind = (type, cb) => control.addEventListener(type, cb, { signal });
    bind('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || control.matches('[aria-disabled="true"],:disabled')) return;
      const rect = control.getBoundingClientRect();
      top = rect.top; height = rect.height;
      pointer = e.pointerId; active = control;
      paint(contactPressure(e.clientY - top, height, e.pointerType === 'pen' ? e.pressure : 0));
    });
    bind('pointermove', e => {
      if (active === control && e.pointerId === pointer)
        paint(contactPressure(e.clientY - top, height, e.pointerType === 'pen' ? e.pressure : 0));
    });
    for (const event of ['pointerup','pointerleave','pointercancel','lostpointercapture']) {
      bind(event, e => { if (e.pointerId === pointer) clear(); });
    }
    bind('keydown', e => {
      if (e.key === 'Escape') clear();
      if ((e.key === ' ' || e.key === 'Enter') && !control.matches('[aria-disabled="true"],:disabled')) paint(.75);
    });
    bind('keyup', e => { if (e.key === ' ' || e.key === 'Enter') clear(); });
    bind('blur', clear);
  }
}

export function mountMachine(host, kind, serialLabel, controls, signal) {
  if (!host.hasAttribute('data-print-shop')) return null;
  const scene = make('div', 'relay-shop relay-shop-' + kind);
  scene.setAttribute('aria-hidden', 'true');
  const serial = group(scene, 'rs-header', serialLabel);
  serial.append(make('i', 'rs-status-lamp'));
  const stage = group(scene, 'rs-stage');
  const floor = group(stage, 'rs-floor');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const effects = new Map();
  function animate(node, frames, timing) {
    effects.get(node)?.cancel();
    effects.delete(node);
    if (motion.matches || !node.animate) return;
    const effect = node.animate(frames, timing);
    effects.set(node, effect);
    effect.onfinish = effect.oncancel = () => { if (effects.get(node) === effect) effects.delete(node); };
  }
  signal.addEventListener('abort', () => {
    for (const effect of effects.values()) effect.cancel();
    effects.clear();
    scene.remove();
  }, { once: true });
  motion.addEventListener('change', () => {
    if (motion.matches) for (const effect of effects.values()) effect.cancel();
  }, { signal });
  host.prepend(scene);
  pressFeedback(scene, controls, signal);
  const reg = group(floor, 'rs-registration');
  reg.append(make('i'), make('i'),make('i'),make('i'));
  const caption = group(scene, 'rs-caption');
  function setState(text) { caption.textContent = text; }
  return {scene, stage, effects, animate, setState};
}
