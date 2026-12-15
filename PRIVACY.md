# Privacy and host responsibilities

Halftone Relay is a client-side component library. Its controls manage state in the current document and dispatch a local `relay-change` event. The library has no account system, analytics service, database, or component-side network upload. Your application can independently listen to the events and decide what to store or send; that is outside the library's behavior.

| Surface | What happens |
| --- | --- |
| Toggle, counter, tabs and range | State is held by the native elements, component attributes or local event state. It is not saved by the library across reloads. |
| Panel Peel | Pointer position and motion are used to animate the current interaction, not recorded as analytics or attached to its disclosure event. |
| Press Copy | The explicit Copy interaction asks the browser to write the visible text. When write access is unavailable, the control selects that source text for manual copy rather than claiming success. |
| Optional workshop artwork | The component draws the visual layers locally. Its artwork does not upload anything or request third-party art. |
| Live gallery and package downloads | GitHub and the relevant delivery service handle normal connection and download metadata under their own policies. |

If a host mounts Press Copy with sensitive text, ensure the user can inspect it before copying. Do not put secrets in examples or test logs. The library cannot control later clipboard contents, browser permissions, operating-system clipboard history or a destination application. Report technical issues with synthetic text and a minimal example; see [support](SUPPORT.md) and [security](SECURITY.md).
