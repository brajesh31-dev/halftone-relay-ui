/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { mountMachine, group } from '../shared/printing.js';
import { clamp } from '../shared/logic.js';

export function brayerPose(fraction, previous = fraction) {
  const p = clamp(fraction, 0, 1);
  const delta = p - clamp(previous, 0, 1);
  return {
    p, position: 12 + p * 76, turn: (p - .5) * 1120,
    tilt: (p - .5) * 18 + clamp(delta * 78, -12, 12),
    spread: 12 + Math.abs(delta) * 19,
  };
}


export function mountPrintShop(host, controls, signal) {
  const machine = mountMachine(host, "split", "06  /  BRAYER BED", controls, signal);
  if (!machine) return null;
  const { scene, stage, effects, animate, setState } = machine;
  group(stage,'rs-ink-bed');
  const brayer = group(stage,'rs-brayer');
  const drum = group(brayer, 'rs-brayer-drum');
  let last = null;
  return { mix(percentage) {
    const value = percentage / 100;
    const pose = brayerPose(value, last ?? value);
    stage.style.setProperty('--ink-edge', percentage + '%');
    stage.style.setProperty('--ink-spread', pose.spread + '%');
    stage.style.setProperty('--brayer-x', pose.position + '%');
    brayer.style.setProperty('--brayer-tilt', ((pose.p - .5) * 18) + 'deg');
    drum.style.setProperty('--brayer-turn', (pose.turn / 12) + 'px');
    setState(percentage + '% VERMILION / ' + (100 - percentage) + '% GOLD');
    if (last !== null && Math.abs(value - last) > .004) animate(brayer, [
      { transform:'translateX(-50%) rotate(' + pose.tilt + 'deg)' },
      { transform:'translateX(-50%) rotate(' + ((pose.p - .5) * 18) + 'deg)' },
    ], { duration: 320, easing:'cubic-bezier(.15,.67,.23,1)' });
    last = value;
  } };
}
