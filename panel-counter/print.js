/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { mountMachine, group } from '../shared/printing.js';
import { clamp } from '../shared/logic.js';

export function impressionFraction(value, min, max) {
  return max > min ? clamp((value - min) / (max - min), 0, 1) : 0;
}


export function mountPrintShop(host, controls, signal) {
  const machine = mountMachine(host, "counter", "02  /  NUMBERING CHASE", controls, signal);
  if (!machine) return null;
  const { scene, stage, effects, animate, setState } = machine;
  const gear = group(stage, 'rs-gear');
  const carriage = group(stage, 'rs-carriage');
  const slugs = Array.from({length: 5}, (_, i) => group(carriage, i === 2 ? 'rs-type main' : 'rs-type', '000', 'span'));
  const paper = group(stage, 'rs-proof');
  const history = group(stage, 'rs-run-meter');
  let last = null, teeth = 0;
  return { count(value, min, max) {
    const change = last == null ? 0 : Math.sign(value - last);
    teeth += change * 48;
    gear.style.setProperty('--gear-deg', teeth + 'deg');
    history.style.setProperty('--run-pct', (impressionFraction(value, min, max) * 100) + '%');
    slugs.forEach((slug,i) => {
      const n = value + i - 2;
      slug.textContent = n < min || n > max ? '·' : String(n).padStart(2,'0');
    });
    paper.textContent = String(value).padStart(2,'0');
    if (change) {
      animate(carriage, [
        { transform: 'translateX(' + (change * 19) + 'px) translateY(-3px)' },
        { transform: 'translateX(' + (-change * 4) + 'px) translateY(1px)', offset: .59 },
        { transform: 'none' },
      ], { duration: 360, easing: 'cubic-bezier(.18,.68,.33,1)' });
      animate(paper, [
        { opacity: .25, transform: 'scale(1.13) rotate(-5deg)' },
        { opacity: 1, transform: 'scale(.97) rotate(-7deg)', offset: .49 },
        { opacity: 1, transform: 'none' },
      ], { duration: 420, delay: 137, fill: 'backwards', easing: 'ease-out' });
    }
    setState(`${value} IMPRESSIONS / ${max} LIMIT`);
    last = value;
  } };
}
