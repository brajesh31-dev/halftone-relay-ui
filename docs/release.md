# Release checks

1. Run `npm test`, `npm run build`, and `npm pack --dry-run`. Confirm original artwork and MIT notice are included where relevant.
2. Serve the gallery and verify all six sample controls. Check keyboard arrows and bounds, focus, clipboard fallback, no page errors, phone width, and reduced motion.
3. Under the GitHub repository's **Settings → Pages → Build and deployment**, select **GitHub Actions**. Push to `main` or run **Verify and deploy Pages**. Open the deployment URL and exercise the live view.
4. For a GitHub Release, tag the tested SHA and attach the npm-format tarball plus a ZIP of `dist` with checksum files. Verify downloads before claiming distribution.
5. Treat GitHub Pages, GitHub Releases, npmjs.com, and versioned CDN endpoints as separate channels. No npm publish task is configured.

For all component packages run `npm run pack:components`, then verify the six exact scoped publications separately. These are in addition to the umbrella archive. See the [distribution guide](distribution.md) for isolated consumption and browser tests.
