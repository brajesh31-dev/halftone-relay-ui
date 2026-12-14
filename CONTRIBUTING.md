# Contributing

Start in the affected component folder. Run its isolated demo before changing the full gallery, and compare the [bare HTML controls](declarative/) to ensure no behavior depends on optional artwork. Use native controls and separate visual feedback from accessible state.

When changing a component:

1. Preserve its tag, documented `relay-change` payload and native keyboard path, or document and test the compatibility impact explicitly.
2. Add a regression for the failing input or state. For Panel Peel, test a short pull, cancellation, and a full pull; for Press Copy, test both permitted and denied clipboard access; for Frame Tabs, test focus separately from selection.
3. Run `npm test`, `npm run build`, and `npm run pack:components`. Follow [browser QA](docs/distribution.md) to test the standalone build and installed archives on desktop and phone-width layouts.
4. Keep changes to one file per commit. Update the component README when instructions or inputs change. Include only original or explicitly permitted art with compatible notices; do not hand-edit generated files.

See [architecture](docs/architecture.md) for file ownership and [accessibility](docs/accessibility.md) for the interaction review.
