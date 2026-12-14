# Accessibility checks

- Buttons remain keyboard operable. The counter preserves button focus at bounds and communicates unavailable steps with `aria-disabled`.
- Frame Tabs use roving tab stops. Left/Right wrap, Home/End move to the boundaries, and RTL directions reverse. Tab reaches the active panel; inactive panels are hidden.
- The optional motion uses CSS and honors `prefers-reduced-motion`; meaning does not depend on animation or color.
- Press Copy uses the secure-context Clipboard API. If access is denied, it selects visible text for a manual copy. No silent retry.
- Print-progress uses a labelled native `progress` and a live count. Range input exposes formatted `aria-valuetext`.
- Test minimum-width mobile layout, keyboard-only use, enlarged text, forced colors, and at least one screen reader before claiming conformance. This checklist is not an accessibility certification.

- Panel Peel's optional drag grip is decorative and omitted from the accessibility tree. Its separate native summary opens and closes the same content by mouse, touch, or keyboard. Escape cancels a drag. Reduced motion keeps the final state but removes transient movement. Pointer cancellation or loss of capture restores the closed plate.

- The optional workshop scenes are decorative; the labelled native controls remain the only interactive targets. Pointer or keyboard contact can compress a machine, but cancellations clear contact without committing an operation. The success label appears only after confirmed clipboard success; the native status covers manual copy. Reduced motion cancels in-progress decorative animation and leaves the final state, and forced colors hides nonessential art.

## Check an integration

- On the [bare HTML page](https://brajesh31-dev.github.io/halftone-relay-ui/declarative/), complete an action without the workshop art. The same controls should retain visible focus and the same behavior in your own layout.
- On a narrow viewport, start a page scroll outside the peel grip. Then drag on the grip, cancel with Escape or release early, and confirm the disclosure did not open. Repeat using only the summary.
- On a secure origin, test clipboard permission both ways. A denied write must focus and select the actual source text; it must not print a success label. Test visible feedback when reduced motion and forced colors are active.
