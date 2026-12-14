# Halftone Relay UI

**Motion with ink.** Six browser-native controls in an original two-ink comic-print visual system: paper cream, spot red, registration shadows, and a hand-built halftone pattern. The optional print-shop art adds CSS-built lever, gearing, registration plates, feed rollers, and a hand-controlled brayer, alongside the existing paper fold. No runtime dependencies or third-party assets.

## Try the gallery

Run `npm run preview`, then open `http://localhost:8080/`. Node.js 20+ runs the tests and build; Python 3 serves the local preview. Deploy the `dist` output as a static site. See [release checks](docs/release.md).

| Component | Tag | What it does |
| --- | --- | --- |
| Signal Toggle | `relay-toggle` | Pressed-state control with a quick registration bounce |
| Panel Counter | `relay-counter` | Bounded step buttons, announced count, and native progress |
| Frame Tabs | `relay-tabs` | Linked panels, roving focus, Home/End, and arrows |
| Panel Peel | `relay-peel` | Direct-manipulation foil fold, spring rollback, and native details control |
| Press Copy | `relay-copy` | Clipboard feedback with a manual-selection fallback |
| Ink Split | `relay-split` | Keyboard-operable spot-color mix |

## Add a component

Copy the `src` files, keep their relative paths, and serve them from your site:

```html
<link rel="stylesheet" href="./src/components.css">
<script type="module" src="./src/index.js"></script>

<relay-toggle>
  <button type="button" aria-pressed="false">
    Live signal <span data-indicator aria-hidden="true">OFF</span>
  </button>
</relay-toggle>
```

A bundler can instead import `halftone-relay-ui` and `halftone-relay-ui/components.css` after installing an authorized release tarball. This repository does not assume npmjs.com publication. `components.css` is scoped to the controls; `relay.css` is specific to the gallery.

- [Component markup and events](docs/components.md)
- [Keyboard, motion and fallback behavior](docs/accessibility.md)
- [Release and deployment](docs/release.md)
- [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Original demo artwork is inline SVG and CSS. Original code and artwork © 2026 Brajesh Kumar, MIT licensed. No third-party assets are shipped.
