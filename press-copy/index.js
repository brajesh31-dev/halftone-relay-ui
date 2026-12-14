/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPrintShop } from './print.js';
export class PressCopy extends RelayElement {
  mount() {
    const input = this.querySelector('input');
    const button = this.querySelector('button');
    const status = this.querySelector('[data-copy-status]');
    if (!input || !button || !status) return;
    const signal = this.controller.signal;
    let busy = false;
    const art = mountPrintShop(this, [button], signal);
    this.on(button, 'click', async () => {
      if (busy) return;
      busy = true;
      status.textContent = '';
      art?.copy('pending');
      try {
        await navigator.clipboard.writeText(input.value);
        if (signal.aborted) return;
        status.textContent = 'Copied.';
        art?.copy('success', input.value);
        changed(this, 'copied', true);
      } catch {
        if (signal.aborted) return;
        input.focus();
        input.select();
        status.textContent = 'Clipboard unavailable. Copy the selected text.';
        art?.copy('manual');
        changed(this, 'copied', false);
      } finally { busy = false; }
    });
  }
}

if (!customElements.get('relay-copy')) customElements.define('relay-copy', PressCopy);
