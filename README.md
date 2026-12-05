<p align="center">
  <a href="https://revealjs.com">
  <img src="https://hakim-static.s3.amazonaws.com/reveal-js/logo/v1/reveal-black-text-sticker.png" alt="reveal.js" width="500">
  </a>
  <br><br>
  <a href="https://github.com/hakimel/reveal.js/actions"><img src="https://github.com/hakimel/reveal.js/actions/workflows/test.yml/badge.svg"></a>
  <a href="https://slides.com/"><img src="https://static.slid.es/images/slides-github-banner-320x40.png?1" alt="Slides" width="160" height="20"></a>
</p>

reveal.js is an open source HTML presentation framework. It enables anyone with a web browser to create beautiful presentations for free. Check out the live demo at [revealjs.com](https://revealjs.com/).

The framework comes with a powerful feature set including [nested slides](https://revealjs.com/vertical-slides/), [Markdown support](https://revealjs.com/markdown/), [Auto-Animate](https://revealjs.com/auto-animate/), [PDF export](https://revealjs.com/pdf-export/), [speaker notes](https://revealjs.com/speaker-view/), [LaTeX typesetting](https://revealjs.com/math/), [syntax highlighted code](https://revealjs.com/code/) and an [extensive API](https://revealjs.com/api/).

---

Want to create reveal.js presentation in a graphical editor? Try <https://slides.com>. It's made by the same people behind reveal.js.

---

### Getting started

- 🚀 [Install reveal.js](https://revealjs.com/installation)
- 👀 [View the demo presentation](https://revealjs.com/demo)
- 📖 [Read the documentation](https://revealjs.com/markup/)
- 💡 [101 Ways to Use reveal.js for Fun and Profit](docs/101-ways-to-use-this-project-for-fun-and-profit.md)
- 🎮 [101 Ways Interactive Demos (`examples/101-ways/`)](examples/101-ways/index.html)
- 🗺 [Project Roadmap](ROADMAP.md)
- ⚛️ [React Wrapper (`@revealjs/react`)](react/README.md)
- 🧩 [Zero-Build Web Components Prototype (`wc/`)](wc/README.md)
- 🖌 [Try the visual editor for reveal.js at Slides.com](https://slides.com/)
- 🎬 [Watch the reveal.js video course (paid)](https://revealjs.com/course)

### Local development & verification

```bash
npm run build                        # Build core JS, styles, themes, plugins, and .d.ts files
npm run typecheck                    # Typecheck TypeScript sources
npm run typecheck:types              # Verify published type declarations & plugin imports
npm test                             # Run QUnit browser test suite (including security & lifecycle tests)
npm run react:build && npm run react:test  # Build and test @revealjs/react
node --test wc/test/navigation.test.js     # Run Web Components navigation & router unit tests
```

---

<div align="center">
  MIT licensed | Copyright © 2011-2026 Hakim El Hattab, https://hakim.se
</div>
