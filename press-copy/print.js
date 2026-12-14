/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { mountMachine, group } from '../shared/printing.js';

export function mountPrintShop(host, controls, signal) {
  const machine = mountMachine(host, "copy", "05  /  LABEL FEED", controls, signal);
  if (!machine) return null;
  const { scene, stage, effects, animate, setState } = machine;
  const roller = group(stage,'rs-feed-roller');
  const label = group(stage,'rs-label');
  group(label,'rs-label-title','PULL / PROOF');
  const value = group(label,'rs-label-value');
  group(label,'rs-bars');
  setState('WAITING FOR STOCK');
  return { copy(state, text) {
    scene.dataset.feed = state;
    if (state === 'success') {
      value.textContent = text;
      animate(roller, [{ backgroundPositionY:'0' },{ backgroundPositionY:'42px' }],
        { duration: 700, easing:'cubic-bezier(.14,.62,.27,1)' });
      animate(label, [
        { transform:'translateY(-48px) rotate(0deg)', opacity:0 },
        { opacity:1, transform:'translateY(0) rotate(0deg)',offset:.65 },
        { transform:'translateY(4px) rotate(-2deg)' },
        { transform:'none' },
      ], { duration: 705, easing:'cubic-bezier(.14,.62,.27,1)' });
    } else {
      effects.get(label)?.cancel(); effects.get(roller)?.cancel();
    }
    setState(state === 'success' ? 'LABEL FED / COPIED' :
      state === 'pending' ? 'FEEDING STOCK…' : 'MANUAL COPY / CHECK INPUT');
  } };
}
