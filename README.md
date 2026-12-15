# Halftone Relay UI

![Original two-ink print-shop banner with an illustrated registration press and inked proof](docs/visuals/halftone-relay-hero.svg)

[![Live demo](https://img.shields.io/badge/Pages-live-b34832)](https://brajesh31-dev.github.io/halftone-relay-ui/)
[![GitHub release v1.3.0](https://img.shields.io/badge/Release-v1.3.0-594054)](https://github.com/brajesh31-dev/halftone-relay-ui/releases/tag/v1.3.0)
[![Download the npm-format archive](https://img.shields.io/badge/Package-tarball-94612f)](https://github.com/brajesh31-dev/halftone-relay-ui/releases/download/v1.3.0/halftone-relay-ui-1.3.0.tgz)
[![MIT License](https://img.shields.io/badge/License-MIT-2c645e)](https://github.com/brajesh31-dev/halftone-relay-ui/blob/33c0c6e5521436ae5391ecff5e1cf64375772685/LICENSE)

**Motion with ink.** Six browser-native controls in an original two-ink comic-print visual system: paper cream, spot red, registration shadows, and a hand-built halftone pattern. The optional print-shop art adds CSS-built lever, gearing, registration plates, feed rollers, and a hand-controlled brayer, alongside the existing paper fold. No runtime dependencies or third-party assets.

[🖨 Live gallery](https://brajesh31-dev.github.io/halftone-relay-ui/) · [Bare HTML controls](https://brajesh31-dev.github.io/halftone-relay-ui/declarative/) · [📚 Documentation](docs/README.md) · [GitHub releases](https://github.com/brajesh31-dev/halftone-relay-ui/releases)

## Contents

- [Gallery and component catalog](#try-the-gallery)
- [Add one component](#add-one-component)
- [Integrate in a production host](docs/integration.md)
- [Distribution and package verification](docs/distribution.md)
- [Accessibility](docs/accessibility.md)

## Try the gallery

Run `npm run preview`, then open `http://localhost:8080/`. Node.js 20+ runs the tests and build; Python 3 serves the local preview. Deploy the `dist` output as a static site. See [release checks](docs/release.md).

| Component | Tag | What it does |
| --- | --- | --- |
| [Signal Toggle](./signal-toggle/) | `relay-toggle` | Pressed-state control with a quick registration bounce |
| [Panel Counter](./panel-counter/) | `relay-counter` | Bounded step buttons, announced count, and native progress |
| [Frame Tabs](./frame-tabs/) | `relay-tabs` | Linked panels, roving focus, Home/End, and arrows |
| [Panel Peel](./panel-peel/) | `relay-peel` | Direct-manipulation foil fold, spring rollback, and native details control |
| [Press Copy](./press-copy/) | `relay-copy` | Clipboard feedback with a manual-selection fallback |
| [Ink Split](./ink-split/) | `relay-split` | Keyboard-operable spot-color mix |

## Add one component

Each of the six top-level folders has its own standalone demo, README, style and independent ES module. In a source checkout serve the folder and its referenced `shared/` files together. The umbrella import and `components.css` remain supported.

```html
<link rel="stylesheet" href="./signal-toggle/styles.css">
<script type="module" src="./signal-toggle/index.js"></script>
<relay-toggle><button type="button" aria-pressed="false">Live signal</button></relay-toggle>
```

Run `npm run pack:components` to build six no-dependency scoped tarballs into `component-dist/`. The command installs each on its own offline and asserts it registers exactly its own custom element. You do not need the umbrella archive or network to install a component tarball. GitHub Packages availability must be verified for an exact version separately; no publication to npmjs.com is assumed.

- [Component folders and distribution](docs/distribution.md)
- [Bare declarative example](declarative/) · [Custom elements manifest](custom-elements.json) · [LLM index](llms.txt) · [Support](SUPPORT.md)
- [Component markup and events](docs/components.md) · [Architecture](docs/architecture.md) · [Contributing](CONTRIBUTING.md)
- [Keyboard, motion and fallback behavior](docs/accessibility.md)
- [Release and deployment](docs/release.md)
- [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Original demo artwork is inline SVG and CSS. Original code and artwork © 2026 Brajesh Kumar, MIT licensed. No third-party assets are shipped.
