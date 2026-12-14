/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPlatePeel } from './plate-peel.js';
export class PanelPeel extends RelayElement {
  mount() {
    const details = this.querySelector('details');
    if (!details) return;
    this.on(details, 'toggle', () => changed(this, 'open', details.open));
    mountPlatePeel(this, details, this.controller.signal);
  }
}

if (!customElements.get('relay-peel')) customElements.define('relay-peel', PanelPeel);
