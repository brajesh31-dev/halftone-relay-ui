# Integrate one control without the workshop art

The [bare controls page](https://brajesh31-dev.github.io/halftone-relay-ui/declarative/) is the starting point for a production interface. The [gallery](https://brajesh31-dev.github.io/halftone-relay-ui/) adds decorative motion around the same controls. Choose the bare version when the application needs the behavior but not the press illustration.

## Start with native markup

Serve the repository root or a built distribution over HTTP. The single-control files below use the paths in a source checkout; in a package-based app, use the matching entry and CSS described in [distribution](distribution.md). Include the native child before the custom element connects. In a client-rendered app, construct and populate the element before appending it; registering an empty host and adding its child later can miss the component's initial mount.

```html
<link rel="stylesheet" href="./signal-toggle/styles.css">
<relay-toggle id="draft-proof">
  <button type="button" aria-pressed="false">Include draft proof</button>
</relay-toggle>
<p id="proof-selection"></p>
<script type="module">
  import './signal-toggle/index.js';
  const toggle = document.querySelector('#draft-proof');
  const proof = document.querySelector('#proof-selection');

  function showProofState(pressed) {
    proof.textContent = pressed ? 'Draft proof included.' : 'Draft proof excluded.';
  }
  showProofState(toggle.querySelector('button').getAttribute('aria-pressed') === 'true');
  toggle.addEventListener('relay-change', (event) => {
    if (event.target === toggle && event.detail.key === 'pressed') {
      showProofState(event.detail.value);
    }
  });
</script>
```

The explicit `type="button"` keeps this interaction separate from submission if you add it to a form. Listening to the host also keeps separate controls from updating the wrong state. If the application uses delegated events, still check the emitting component and the event key; the same event name is used by all six controls. Treat the event value as the new state, not an instruction to toggle it again. See [component API](components.md) for each value type.

```mermaid
flowchart LR
    Input["Native input or keyboard"] --> State["Component commits native state"]
    State --> View["Visible state and accessible announcement"]
    State --> Event["Bubbling relay-change event"]
    Event --> App["Application uses the new value"]
    State --> Art["Optional print-shop motion"]
```

## Add the art only after verifying behavior

For supported controls, add `data-print-shop` to the host to opt into the decorative layer; Panel Peel instead uses [its plate markup](../panel-peel/README.md). Neither path should change how the logical state is read.

| Before shipping | What should remain true |
| --- | --- |
| Keyboard | Tab reaches the native control. Space or Enter toggles the example. Frame Tabs get arrow navigation rather than tabbing through every inactive panel. |
| Reduced motion | The control reaches the same state without requiring a transition to finish. Don't wait for animation events to apply application logic. |
| Panel Peel | Native summary exposes the same disclosure as the drag. Cancelling a drag leaves it closed. Keep the grip decorative and the summary operable. |
| Press Copy | Report a confirmed copy only for a successful write. Without permission, the actual source text should be selected for manual copy. |
| Host removal | Component listeners are tied to the element lifecycle. Remove or abort any listeners your own application put on an ancestor or on the document. |
| Styling | Set palette variables on the host, then review focus contrast, zoom and forced colors in your actual layout. |

For a demo that looks right but doesn't respond, confirm the browser loaded the component entry and reached its native child. For doubled application updates, check duplicate host listeners first. Compare one action on the [bare demo](https://brajesh31-dev.github.io/halftone-relay-ui/declarative/) and one with the workshop art, then consult [accessibility](accessibility.md) and [architecture](architecture.md). Do not diagnose native behavior by inspecting registration shadows or animation transforms.
