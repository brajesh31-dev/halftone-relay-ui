/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { mountMachine, group } from '../shared/printing.js';

export function mountPrintShop(host, controls, signal, labels = []) {
  const machine = mountMachine(host, "tabs", "03  /  REGISTER BED", controls, signal);
  if (!machine) return null;
  const { scene, stage, effects, animate, setState } = machine;
  const rack = group(stage, 'rs-rack');
  const plates = labels.map((name,i) => {
    const plate = group(rack,'rs-tab-plate');
    plate.dataset.pattern = String(i % 3);
    group(plate, 'rs-plate-art');
    group(plate, 'rs-plate-name', name);
    return plate;
  });
  let last = null;
  return { tab(index) {
    const plate = plates[index];
    if (!plate) return;
    const outgoing = last == null ? null : plates[last];
    if (index === last) return;
    const direction = last == null || index > last ? 1 : -1;
    plates.forEach((node,i) => { node.toggleAttribute('data-current', i === index); });
    if (outgoing) {
      animate(outgoing, [
        { visibility: 'visible', opacity: 1, transform: 'translateX(0) rotateY(0)' },
        { visibility: 'visible', opacity: 0, transform: 'translateX(' + (-direction * 55) + '%) rotateY(' + (direction * 28) + 'deg)' },
      ], { duration: 230, easing: 'ease-in' });
      animate(plate, [
        { opacity: 0, transform: 'translateX(' + (direction * 62) + '%) rotateY(' + (-direction * 36) + 'deg) translateY(-6px)' },
        { opacity: 1, transform: 'translateX(' + (-direction * 4) + '%) rotateY(5deg)', offset: .72 },
        { opacity: 1, transform: 'none' },
      ], { duration: 470, easing: 'cubic-bezier(.22,.71,.27,1)' });
    }
    setState('PLATE ' + String(index + 1).padStart(2,'0') + ' / REGISTERED');
    last = index;
  } };
}
