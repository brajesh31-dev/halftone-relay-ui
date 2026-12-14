# Frame Tabs

Slide between three separate registration plates and feel each one seat.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/frame-tabs/`, or serve an extracted component artifact and open `/frame-tabs/index.html`. The entry imports only this control and the necessary shared helpers. Add `data-print-shop` for optional mechanical print-shop art; native control markup remains the authority.

## Integrate

```html
<link rel="stylesheet" href="./frame-tabs/styles.css">
<script type="module" src="./frame-tabs/index.js"></script>
<relay-tabs data-print-shop><div data-tablist aria-label="Print stages"><button type="button" data-tab>Sketch</button><button type="button" data-tab>Ink</button><button type="button" data-tab>Pull</button></div><div data-panel>Draw the shape with one continuous line.</div><div data-panel>Lay down a fresh pass of spot color.</div><div data-panel>Lift the screen to reveal the print.</div></relay-tabs>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-frame-tabs`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/frame-tabs` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
