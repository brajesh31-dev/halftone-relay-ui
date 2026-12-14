# Panel Peel

Pull the top-right grip down and left. Let go early to snap it back, or pull through to lift the whole plate.

## Run it on its own

Serve this folder in the repository (from root, `npm run preview`) and open `/panel-peel/`, or serve an extracted component artifact and open `/panel-peel/index.html`. The entry imports only this control and the necessary shared helpers. The drag surface is optional; native `details` and `summary` still work without it. Press Escape to cancel a drag.

## Integrate

```html
<link rel="stylesheet" href="./panel-peel/styles.css">
<script type="module" src="./panel-peel/index.js"></script>
<relay-peel><div data-peel-plate aria-hidden="true"><div class="peel-under"><b>INK PULLED</b></div><div class="peel-cover"><small>HALFTONE RELAY</small><b>Lift the<br>ink plate.</b></div><div class="peel-fold"></div><div data-peel-grip></div></div><details><summary>Reveal the print notes</summary><p>Two color plates sit a few pixels apart. The misalignment turns a simple border into a second impression.</p></details></relay-peel>
```

The separate npm-format artifact is `@brajesh31-dev/halftone-relay-ui-panel-peel`. It can be installed offline from a verified release tarball; use the registry name only once the exact GitHub Packages version is published and verified. The unchanged umbrella package also exposes `halftone-relay-ui/panel-peel` and its `styles.css` subpath. No public npmjs.com release is claimed.

Original code and artwork © 2026 Brajesh Kumar, MIT.
