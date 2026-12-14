/* Halftone Relay UI | MIT | Copyright (c) 2026 Brajesh Kumar */
import { RelayElement, changed } from '../shared/element.js';
import { mountPrintShop } from './print.js';
import { tabDestination } from '../shared/logic.js';
let tabsNumber = 0;
export class FrameTabs extends RelayElement {
  mount() {
    const list = this.querySelector('[data-tablist]');
    const tabs = list ? [...list.querySelectorAll('[data-tab]')] : [];
    const panels = [...this.querySelectorAll('[data-panel]')];
    if (!tabs.length || tabs.length !== panels.length) return;
    const base = this.id || `halftone-tabs-${++tabsNumber}`;
    list.setAttribute('role', 'tablist');
    const art = mountPrintShop(this, tabs, this.controller.signal, tabs.map(tab => tab.textContent.trim()));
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

if (!customElements.get('relay-tabs')) customElements.define('relay-tabs', FrameTabs);
