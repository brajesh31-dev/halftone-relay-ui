# Ink Split

Move the brayer across the grained bed to mix red and gold ink.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/ink-split/`, or serve an extracted component artifact and open `/ink-split/index.html`. The entry imports only this control and the necessary shared helpers. Add `data-print-shop` for optional mechanical print-shop art; native control markup remains the authority.

## Integrate

```html
<link rel="stylesheet" href="./ink-split/styles.css">
<script type="module" src="./ink-split/index.js"></script>
<relay-split data-print-shop><div class="swatch" aria-hidden="true"></div><label>Ink mix <input type="range" min="0" max="100" value="53"></label><output>53% red</output></relay-split>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-ink-split`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/ink-split` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
