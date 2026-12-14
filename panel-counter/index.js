/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPrintShop } from './print.js';
import { clamp } from '../shared/logic.js';
export class PanelCounter extends RelayElement {
  mount() {
    const buttons = [...this.querySelectorAll('[data-step]')];
    const output = this.querySelector('output');
    const progress = this.querySelector('progress');
    if (!buttons.length || !output) return;
    const number = (key, fallback) => this.hasAttribute(key) &&
      Number.isFinite(Number(this.getAttribute(key))) ? Number(this.getAttribute(key)) : fallback;
    const min = number('min', 0);
    const max = Math.max(min, number('max', 10));
    let value = clamp(number('value', min), min, max);
    const art = mountPrintShop(this, buttons, this.controller.signal);
    const render = () => {
      output.textContent = `${value} / ${max}`;
      art?.count(value, min, max);
      this.setAttribute('value', String(value));
      if (progress) { progress.max = Math.max(1, max - min); progress.value = value - min; }
      buttons.forEach((button) => {
        const step = Number(button.dataset.step);
        button.setAttribute('aria-disabled', String(!Number.isFinite(step) || clamp(value + step, min, max) === value));
      });
    };
    buttons.forEach((button) => this.on(button, 'click', () => {
      const step = Number(button.dataset.step);
      if (!Number.isFinite(step) || button.getAttribute('aria-disabled') === 'true') return;
      value = clamp(value + step, min, max);
      render(); changed(this, 'count', value);
    }));
    render();
  }
}


if (!customElements.get('relay-counter')) customElements.define('relay-counter', PanelCounter);
