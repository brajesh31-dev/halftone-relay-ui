# Press Copy

Feed a fresh label through the roller when the proof number copies.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/press-copy/`, or serve an extracted component artifact and open `/press-copy/index.html`. The entry imports only this control and the necessary shared helpers. Add `data-print-shop` for optional mechanical print-shop art; native control markup remains the authority.

## Integrate

```html
<link rel="stylesheet" href="./press-copy/styles.css">
<script type="module" src="./press-copy/index.js"></script>
<relay-copy data-print-shop><label>Proof number <input readonly value="HR-024" spellcheck="false"></label><button type="button">Copy</button><span data-copy-status role="status"></span></relay-copy>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-press-copy`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/press-copy` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
