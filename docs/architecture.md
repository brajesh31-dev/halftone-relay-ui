# Architecture

Halftone Relay is six browser-native, light-DOM custom elements. Each top-level component owns its entry, stylesheet, isolated demo, and markup guide. Load a single entry to register only its own tag. The [umbrella entry](../halftone-relay-ui.js) re-exports all six; [components.css](../components.css) includes their styles. No runtime framework or external artwork is loaded.

| Layer | Responsibility |
| --- | --- |
| Each component folder | Native input, component state, and its own styles and mechanics |
| [Element lifecycle](../shared/element.js) | Mount and cleanup through an AbortController; shared bubbling `relay-change` dispatch |
| [Optional print-shop scenes](../shared/printing.js) | Decorative press/contact rendering, supervised animations and reduced-motion cleanup |
| [Panel Peel](../panel-peel/plate-peel.js) | Pointer capture, travel/flick threshold and spring rollback over native details |
| [Pack map](../component-pack-map.json) | Per-component inputs for portable registry copies and isolated archives |

## Keep intent separate from the illustration

Read the native button, range, output, tabs or details for state. Animated machinery is optional and hidden from assistive technology. A release animation never replaces a successful clipboard write, and the Panel Peel summary performs the same disclosure as the drag. Attach application work to the [documented event](components.md); do not scrape animation coordinates or `.rs-*` nodes.

## Build boundaries

The static build emits the root gallery, independent routes, source-copy registry entries and a SHA manifest. Legacy Pages `src/` paths are generated forwarders, not an alternate source tree. `npm run pack:components` copies only each component and its helpers into a separate archive; it verifies the archive in an isolated consumer. These checks prove local artifacts, not npmjs.com or registry publication. See [distribution](distribution.md) for channel-specific checks.
