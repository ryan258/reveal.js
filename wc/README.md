# Slide Deck — Zero-Build Web Components Prototype (`wc/`)

An experimental, clean-room presentation engine built with native ES Modules, Web Components, Shadow DOM chrome, and Light DOM slides—requiring no bundler, no Sass, and no runtime dependencies.

## Features

- **Custom Elements**: `<slide-deck>`, `<slide-page>`, `<slide-stack>`, `<slide-step>`, and `<slide-notes>`
- **Accessible by Default**: Native `inert` on inactive slides, `aria-live` slide announcements, and native `<dialog>` modals (`showModal()`) for Help (`?`), Jump (`G`), and Search (`Ctrl/Cmd+Shift+F`)
- **CSP-Safe Speaker View**: `BroadcastChannel`-based multi-window sync (`speaker.html`) with elapsed timer, clock, next-slide preview, and remote controls
- **View Modes**: Stage view, Overview grid (`O`), Scroll View (CSS Scroll Snap + `IntersectionObserver`), and native `@media print` PDF export
- **Modern CSS**: `@layer` base styles, CSS Nesting, View Transitions (`view-transition` attribute), and token-driven themes (`src/styles/themes/obsidian.css`, `src/styles/themes/paper.css`)

## Quick Start

Serve the repository with any static HTTP server (or `npm start`) and open:

- Demo deck: `/wc/demo.html`
- Speaker view: press `S` inside the demo (or open `/wc/speaker.html`)

## Testing

Run the Node-native unit tests for the 2D slide grid, step ordering, progress calculation, and hash router:

```bash
node --test wc/test/navigation.test.js
```
