# Component distribution

| Component | npm-format identity | Public Pages folder |
| --- | --- | --- |
| Signal Toggle | `@brajesh31-dev/halftone-relay-ui-signal-toggle` | `/signal-toggle/` |
| Panel Counter | `@brajesh31-dev/halftone-relay-ui-panel-counter` | `/panel-counter/` |
| Frame Tabs | `@brajesh31-dev/halftone-relay-ui-frame-tabs` | `/frame-tabs/` |
| Panel Peel | `@brajesh31-dev/halftone-relay-ui-panel-peel` | `/panel-peel/` |
| Press Copy | `@brajesh31-dev/halftone-relay-ui-press-copy` | `/press-copy/` |
| Ink Split | `@brajesh31-dev/halftone-relay-ui-ink-split` | `/ink-split/` |

The six scoped archives are real separate packages, with separate manifests, names, entrypoints, styles and no package dependencies. The umbrella archive and its existing exports remain separate. From the source root, `npm run pack:components` writes only component tarballs to `component-dist/`. It builds each package from [the pack map](../component-pack-map.json), installs each in an otherwise empty offline consumer, and imports its exact installed module to verify that only its tag registers.

For previously authorized local artifacts, use `npm install --offline --ignore-scripts ./component-dist/<component-archive>.tgz`. Import the corresponding scoped package name and its `/styles.css`. GitHub Packages installation by name additionally requires authorization for `https://npm.pkg.github.com`. For the existing v1.3.0 publication, the [umbrella verification](https://github.com/brajesh31-dev/halftone-relay-ui/actions/runs/49324513292) and [six standalone install checks](https://github.com/brajesh31-dev/halftone-relay-ui/actions/runs/49324512887) passed. This is GitHub Packages evidence, not anonymous access or an npmjs.com publication. The [GitHub release](https://github.com/brajesh31-dev/halftone-relay-ui/releases/tag/v1.3.0) also includes the umbrella tarball and checksums for direct download.

The Pages build emits source-copy `/r/<component>.json` registry entries from [registry.json](../registry.json). Source-copy registry items are not registry npm packages. Each item places its code, CSS, demo, required shared helpers and license into `public/halftone-relay`, without unrelated controls. Direct browser modules are also available by independently serving a component folder with its referenced `shared/` helpers. Production links should pin a verified release rather than a moving Pages deployment.

The umbrella still exposes its root API and `./components.css`, and now also one JS and CSS subpath per control. Legacy Pages `src/index.js`, `src/components.css`, and `src/relay.css` are generated forwarding aliases only. There is no canonical root `src/`; past tags remain unchanged.

Browser QA of both Pages and the six actual tarballs is available as `HALFTONE_CHROME=/path/to/chromium python tools/check-components-browser.py` after the Pages build and component pack step. The test does not access external hosts.
