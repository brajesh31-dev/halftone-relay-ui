# Signal Toggle

Pull the lever down and feed a fresh impression through the pressure drum.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/signal-toggle/`, or serve an extracted component artifact and open `/signal-toggle/index.html`. The entry imports only this control and the necessary shared helpers. Add `data-print-shop` for optional mechanical print-shop art; native control markup remains the authority.

## Integrate

```html
<link rel="stylesheet" href="./signal-toggle/styles.css">
<script type="module" src="./signal-toggle/index.js"></script>
<relay-toggle data-print-shop><button type="button" aria-pressed="false">Live signal <span aria-hidden="true" data-indicator>OFF</span></button></relay-toggle>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-signal-toggle`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/signal-toggle` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
