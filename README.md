# Halftone Relay UI

**Motion with ink.** Six browser-native controls in an original two-ink comic-print visual system: paper cream, spot red, registration shadows, and a hand-built halftone pattern. The optional print-shop art adds CSS-built lever, gearing, registration plates, feed rollers, and a hand-controlled brayer, alongside the existing paper fold. No runtime dependencies or third-party assets.

[Live gallery](https://brajesh31-dev.github.io/halftone-relay-ui/) · [Bare HTML controls](https://brajesh31-dev.github.io/halftone-relay-ui/declarative/) · [Documentation](docs/README.md) · [GitHub releases](https://github.com/brajesh31-dev/halftone-relay-ui/releases)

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
