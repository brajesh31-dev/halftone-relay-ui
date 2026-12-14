/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
export function changed(node, key, value) {
  node.dispatchEvent(new CustomEvent('relay-change', {
    detail: { key, value }, bubbles: true, composed: true,
  }));
}

export class RelayElement extends HTMLElement {
  connectedCallback() {
    if (this.controller) return;
    this.controller = new AbortController();
    this.mount();
  }
  disconnectedCallback() { this.controller?.abort(); this.controller = null; }
  on(node, type, fn) { node?.addEventListener(type, fn, {signal: this.controller.signal}); }
}

