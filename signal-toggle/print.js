/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { mountMachine, group } from '../shared/printing.js';

export function mountPrintShop(host, controls, signal) {
  const machine = mountMachine(host, "signal", "01  /  IMPRESSION PRESS", controls, signal);
  if (!machine) return null;
  const { scene, stage, effects, animate, setState } = machine;
  group(stage, 'rs-press-frame');
  const drum = group(stage, 'rs-drum');
  group(drum, 'rs-drum-axle');
  const arm = group(stage, 'rs-arm');
  group(arm, 'rs-knob');
  const paper = group(stage, 'rs-paper', 'LIVE');
  const sheen = group(paper, 'rs-sheen');
  function signalState(on, action = false) {
    scene.toggleAttribute('data-on', on);
    setState(on ? 'INK TRANSFER COMPLETE' : 'PLATE LIFTED / NO INK');
    if (action && on) animate(sheen, [
      { opacity: 0, transform: 'translateX(-90%) skew(-20deg)' },
      { opacity: .48, offset: .34 },
      { opacity: 0, transform: 'translateX(95%) skew(-20deg)' },
    ], { duration: 640, easing: 'cubic-bezier(.18,.67,.35,1)' });
  }
  return { signal: signalState };
}
