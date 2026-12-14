import { clamp, tabDestination } from './logic.js';
import { mountPlatePeel } from './plate-peel.js';
import { mountPrintShop } from './print-shop.js';

function changed(node, key, value) {
  node.dispatchEvent(new CustomEvent('relay-change', {
    detail: { key, value }, bubbles: true, composed: true,
  }));
}

class RelayElement extends HTMLElement {
  connectedCallback() {
    if (this.controller) return;
    this.controller = new AbortController();
    this.mount();
  }
  disconnectedCallback() { this.controller?.abort(); this.controller = null; }
  on(node, type, fn) { node?.addEventListener(type, fn, {signal: this.controller.signal}); }
}

class SignalToggle extends RelayElement {
  mount() {
    const button = this.querySelector('button');
    if (!button) return;
    const art = mountPrintShop(this, 'signal', [button], this.controller.signal);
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

class PanelCounter extends RelayElement {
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
    const art = mountPrintShop(this, 'counter', buttons, this.controller.signal);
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

let tabsNumber = 0;
class FrameTabs extends RelayElement {
  mount() {
    const list = this.querySelector('[data-tablist]');
    const tabs = list ? [...list.querySelectorAll('[data-tab]')] : [];
    const panels = [...this.querySelectorAll('[data-panel]')];
    if (!tabs.length || tabs.length !== panels.length) return;
    const base = this.id || `halftone-tabs-${++tabsNumber}`;
    list.setAttribute('role', 'tablist');
    const art = mountPrintShop(this, 'tabs', tabs, this.controller.signal, tabs.map(tab => tab.textContent.trim()));
    const activate = (index, focus = false, notify = true) => {
      tabs.forEach((tab, j) => {
        const active = j === index;
        tab.tabIndex = active ? 0 : -1;
        tab.setAttribute('aria-selected', String(active));
        panels[j].hidden = !active;
      });
      art?.tab(index);
      if (focus) tabs[index].focus();
      if (notify) changed(this, 'tab', index);
    };
    tabs.forEach((tab, i) => {
      const panel = panels[i];
      tab.id ||= `${base}-tab-${i}`;
      panel.id ||= `${base}-panel-${i}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      this.on(tab, 'click', () => activate(i));
      this.on(tab, 'keydown', (event) => {
        const rtl = getComputedStyle(list).direction === 'rtl';
        const next = tabDestination(i, tabs.length, event.key, rtl);
        if (next === null) return;
        event.preventDefault();
        activate(next, true);
      });
    });
    const initial = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    activate(Math.max(0, initial), false, false);
  }
}

class PanelPeel extends RelayElement {
  mount() {
    const details = this.querySelector('details');
    if (!details) return;
    this.on(details, 'toggle', () => changed(this, 'open', details.open));
    mountPlatePeel(this, details, this.controller.signal);
  }
}

class PressCopy extends RelayElement {
  mount() {
    const input = this.querySelector('input');
    const button = this.querySelector('button');
    const status = this.querySelector('[data-copy-status]');
    if (!input || !button || !status) return;
    const signal = this.controller.signal;
    let busy = false;
    const art = mountPrintShop(this, 'copy', [button], signal);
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

class InkSplit extends RelayElement {
  mount() {
    const range = this.querySelector('input[type="range"]');
    const output = this.querySelector('output');
    if (!range || !output) return;
    const art = mountPrintShop(this, 'split', [], this.controller.signal);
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

const elements = {
  'relay-toggle': SignalToggle, 'relay-counter': PanelCounter, 'relay-tabs': FrameTabs,
  'relay-peel': PanelPeel, 'relay-copy': PressCopy, 'relay-split': InkSplit,
};

for (const [name, constructor] of Object.entries(elements)) {
  if (!customElements.get(name)) customElements.define(name, constructor);
}
export { SignalToggle, PanelCounter, FrameTabs, PanelPeel, PressCopy, InkSplit };
