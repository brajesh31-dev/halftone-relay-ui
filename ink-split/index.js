/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPrintShop } from './print.js';
import { clamp } from '../shared/logic.js';
export class InkSplit extends RelayElement {
  mount() {
    const range = this.querySelector('input[type="range"]');
    const output = this.querySelector('output');
    if (!range || !output) return;
    const art = mountPrintShop(this, [], this.controller.signal);
    const render = (notify = true) => {
      const min = range.min === '' ? 0 : Number(range.min);
      const max = range.max === '' ? 100 : Number(range.max);
      const ratio = max > min ? clamp((range.valueAsNumber - min) / (max - min), 0, 1) : 0;
      const mix = Math.round(ratio * 100);
      this.style.setProperty('--mix', `${mix}%`);
      output.textContent = `${mix}% red`;
      art?.mix(mix);
      range.setAttribute('aria-valuetext', output.textContent);
      if (notify) changed(this, 'mix', mix);
    };
    this.on(range, 'input', () => render());
    render(false);
  }
}

if (!customElements.get('relay-split')) customElements.define('relay-split', InkSplit);
