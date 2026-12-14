# Component API

These are light-DOM custom elements. Add the child markup before registration, as in the gallery or a parsed module script. Components do not inject HTML, load remote assets, or persist data. One bubbling, composed event called `relay-change` carries a `detail` object with `key` and `value`.

- **Signal Toggle**: supply a button with `aria-pressed` and optionally a `data-indicator` span. Event: `pressed` (boolean).
- **Panel Counter**: set `min`, `max`, and initial `value`; add buttons with numeric `data-step` values, an `output`, and optionally labelled `progress`. Event: `count` (number). The component reflects its current value to the attribute; later changes are not observed automatically.
- **Frame Tabs**: include a named `data-tablist` with `data-tab` buttons, plus one `data-panel` per tab in DOM order. An initial tab can opt into selection with `aria-selected="true"`. Event: `tab` (zero-based index).
- **Panel Peel**: include native `details` and `summary`. The optional decorative plate follows the pointer when supplied as `[data-peel-plate]` with `.peel-under`, `.peel-cover`, `.peel-fold`, and `[data-peel-grip]` children, as in the gallery. A short or cancelled pull rolls back; a long pull or decisive flick opens the native disclosure. Event: `open` (boolean).
- **Press Copy**: include a readonly text input with a visible label, a button, and a `data-copy-status` live region. Event: `copied` (boolean).
- **Ink Split**: include a labelled native range and an output; an optional `.swatch` can consume `--mix`. Event: `mix` (percentage as a whole number).

```js
document.addEventListener('relay-change', ({ detail }) => {
  if (detail.key === 'mix') console.log(detail.value);
});
```

Theme `--relay-ink`, `--relay-paper`, `--relay-red`, and `--relay-yellow` on each host; check focus and contrast against the destination background.

## Optional workshop art

Add `data-print-shop` to `relay-toggle`, `relay-counter`, `relay-tabs`, `relay-copy`, or `relay-split`. The component adds a visual print object while preserving the documented button, tab, clipboard and slider API. The image-like layers are hidden from assistive technology; native state and status output remain authoritative. Panel Peel uses its separately documented decorative plate markup. The gallery includes all six stations.


Each control’s source and demo now live in the correspondingly named top-level directory. See the [distribution guide](distribution.md) for the standalone package and umbrella subpath options.
