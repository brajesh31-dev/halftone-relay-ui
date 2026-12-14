# Panel Counter

Advance or reverse the numbered type tray to pull a new proof.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/panel-counter/`, or serve an extracted component artifact and open `/panel-counter/index.html`. The entry imports only this control and the necessary shared helpers. Add `data-print-shop` for optional mechanical print-shop art; native control markup remains the authority.

## Integrate

```html
<link rel="stylesheet" href="./panel-counter/styles.css">
<script type="module" src="./panel-counter/index.js"></script>
<relay-counter data-print-shop min="0" max="12" value="4"><button type="button" data-step="-1" aria-label="Remove an impression">−</button><output aria-live="polite">4 / 12</output><button type="button" data-step="1" aria-label="Add an impression">+</button><progress aria-label="Impressions completed" max="12" value="4"></progress></relay-counter>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-panel-counter`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/panel-counter` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
