/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPrintShop } from './print.js';
export class SignalToggle extends RelayElement {
  mount() {
    const button = this.querySelector('button');
    if (!button) return;
    const art = mountPrintShop(this, [button], this.controller.signal);
    art?.signal(button.getAttribute('aria-pressed') === 'true');
    this.on(button, 'click', () => {
      const on = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(on));
      const indicator = button.querySelector('[data-indicator]');
      if (indicator) indicator.textContent = on ? 'ON' : 'OFF';
      art?.signal(on, true);
      changed(this, 'pressed', on);
    });
  }
}

if (!customElements.get('relay-toggle')) customElements.define('relay-toggle', SignalToggle);
