# Accessibility checks

- Buttons remain keyboard operable. The counter preserves button focus at bounds and communicates unavailable steps with `aria-disabled`.
- Frame Tabs use roving tab stops. Left/Right wrap, Home/End move to the boundaries, and RTL directions reverse. Tab reaches the active panel; inactive panels are hidden.
- The optional motion uses CSS and honors `prefers-reduced-motion`; meaning does not depend on animation or color.
- Press Copy uses the secure-context Clipboard API. If access is denied, it selects visible text for a manual copy. No silent retry.
- Print-progress uses a labelled native `progress` and a live count. Range input exposes formatted `aria-valuetext`.
- Test minimum-width mobile layout, keyboard-only use, enlarged text, forced colors, and at least one screen reader before claiming conformance. This checklist is not an accessibility certification.
