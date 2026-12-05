# Roadmap

This roadmap tracks the current state of this `reveal.js` repository and planned next steps across core, plugins, React bindings, and the experimental Web Components engine.

## Recently Completed

### Core Security, Lifecycle & Accessibility
- Added `postMessageOrigin` (`string | string[] | null`) to restrict inbound and outbound `postMessage` traffic to trusted origins while preserving backwards-compatible `'*'` defaults when unset.
- Stripped `postMessageOrigin` (alongside `plugins`, `postMessage`, `postMessageEvents`, `dependencies`, `parallaxBackgroundImage`, and `__proto__`) from URL query-hash configuration in `js/utils/util.ts`.
- Updated `RevealApi.previewVideo` TypeScript declaration to include `mediaOptions`.
- Removed `maximum-scale=1.0, user-scalable=no` from `index.html` to preserve pinch-zoom accessibility.
- Added `test/test-security-lifecycle.html` covering prototype-pollution guards, query-hash stripping, single-slide progress, `postMessageOrigin` enforcement, media preview protocol checks, and Search plugin lifecycle/escaping.

### Search Plugin Accessibility
- Added `aria-label="Search slides"` to the search input.
- Added `Escape` key dismissal and focus restoration to the previously focused element on close.
- Made `Ctrl/Cmd + Shift + F` matching case-insensitive on `event.key`.

### `@revealjs/react`
- Guarded `deckRef` effect until the Reveal instance is ready and verified React 19 callback-ref cleanup behavior in `react/src/components/deck.test.tsx`.
- Filtered `MutationObserver` callbacks in `<Deck>` so only `<section>` additions/removals trigger `reveal.sync()`, avoiding unnecessary syncs on ordinary inner slide DOM updates.
- Added unit tests for section vs. non-section mutations and removing the last `data-*` attribute on `<Slide>`.

### Build, Typechecking & CI
- Migrated Vite and Vitest configs (`vite.config.ts`, `vite.config.styles.ts`, `plugin/*/vite.config.ts`, `react/vite.config.ts`, `react/vitest.config.ts`) from CommonJS `__dirname` to native ESM `import.meta.dirname`.
- Added `npm run typecheck` and `npm run typecheck:types` (`test/types/tsconfig.json`) to validate declaration files and plugin subpath imports.
- Updated `.github/workflows/test.yml` to run on `master` pushes and pull requests with `npm ci`, full build, typechecking, QUnit tests, and `@revealjs/react` build and Vitest suite.
- Hardened `scripts/zip.js` packaging exclusions (`docs/`, `wc/`, `dist/**/*.d.ts`, `ROADMAP.md`, and local assistant docs).

### Zero-Build Web Components Prototype (`wc/`)
- Added a standalone, zero-dependency, zero-build ES Module Web Components presentation engine (`<slide-deck>`, `<slide-page>`, `<slide-stack>`, `<slide-step>`, `<slide-notes>`) in [`wc/`](wc/README.md).
- Implemented Shadow DOM chrome, Light DOM slides with native `inert` management, native `<dialog>` modals (Help, Jump, Search), `BroadcastChannel` Speaker View (`wc/speaker.html`), CSS Scroll Snap Scroll View, Overview grid, View Transitions support, and CSS-layer themes (`obsidian.css`, `paper.css`).
- Added Node-native unit tests for grid navigation and hash routing (`wc/test/navigation.test.js`).

### 101 Ways Interactive Demos (`examples/101-ways/`)
- Added a showcase index ([`examples/101-ways/index.html`](examples/101-ways/index.html)) and five runnable demo decks built from [`docs/101-ways-to-use-this-project-for-fun-and-profit.md`](docs/101-ways-to-use-this-project-for-fun-and-profit.md):
  - `saas-roi-pitch.html` — B2B pitch deck with a live ROI slider calculator, vertical investor data room, `RevealHighlight` code walkthrough, and `RevealNotes`.
  - `choose-your-own-adventure.html` — Branching sci-fi mystery using hash-based slide ID routing, persistent inventory state, and four endings.
  - `algorithm-visualizer.html` — Pure `data-auto-animate` Insertion Sort bar visualizer with synchronized code line highlights and complexity breakdown.
  - `trivia-night.html` — Horizontal questions, vertical answer reveals, live team scoreboard, pausable countdown timer, `T` key toggle via `addKeyBinding`, and host notes.
  - `scrollytelling-report.html` — Narrative performance report using `view: 'scroll'`, `scrollSnap: 'proximity'`, Auto-Animate metric bars, and print-ready styling.
- Linked the interactive showcase from `docs/101-ways-to-use-this-project-for-fun-and-profit.md` and `README.md`.

---

## Next Up

### Core & Plugins
- Expand `test/test-security-lifecycle.html` with additional plugin destroy/re-init edge cases (Notes, Math, Highlight).
- Audit remaining built-in plugins for ARIA landmarks, keyboard focus trapping, and reduced-motion compliance.

### `@revealjs/react`
- Add integration tests covering React StrictMode double-mount with async `<Markdown src="..." />` and dynamic `<Stack>` reordering.
- Keep TypeScript peer and Reveal declaration compatibility verified in CI as Reveal APIs evolve.

### Web Components Engine (`wc/`)
- Wire `node --test wc/test/navigation.test.js` into root `package.json` scripts and CI.
- Add headless browser tests for `<slide-deck>` custom element lifecycle, `<dialog>` focus restoration, and `BroadcastChannel` speaker sync.
- Explore optional zero-build add-ons (Markdown loader, syntax highlighting hook, additional CSS themes).
