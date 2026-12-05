# 101 Ways to Use reveal.js for Fun and Profit

`reveal.js` is more than a slide deck library—it's a programmable, web-native stage powered by HTML, CSS, Markdown, code highlighting, Auto-Animate, Scroll View, Speaker Notes, Math typesetting, PDF export, `@revealjs/react`, and an experimental zero-build Web Components engine in [`wc/`](../wc/README.md). Below are 101 concrete ways to put it to work—both to build products/income and to have fun on the web.

> **Interactive Demos:** Explore runnable decks built from this guide in [`examples/101-ways/index.html`](../examples/101-ways/index.html) (SaaS ROI pitch, Choose-Your-Own-Adventure, Insertion Sort visualizer, Trivia Night host, and Scrollytelling report).

---

## Part I: For Profit — Products, Consulting & Client Work

1. **Interactive Sales Pitch Decks** — Replace static PDFs with live product demos embedded via `data-background-iframe` and `data-background-interactive`.
2. **Self-Service Investor Data Room Decks** — Ship a version-controlled pitch deck with vertical drill-down slides for financials, unit economics, and technical architecture.
3. **Paid Technical Workshops & Bootcamps** — Use `RevealHighlight` step-by-step line highlighting (`data-line-numbers="1|3-5|7"`) to walk paying students through code without switching windows.
4. **Sellable Slide Theme Packs** — Design and sell custom Sass themes (`css/theme/*.scss`) for agencies, startups, and conference speakers.
5. **Client Architecture Proposals** — Combine Mermaid/SVG diagrams with `data-auto-animate` to visually morph "current state" into "proposed state" during contract pitches.
6. **White-Label Agency Reporting Decks** — Generate monthly SEO, analytics, or sprint-review decks from templates and export crisp PDFs via `?view=print`.
7. **Interactive Product Onboarding Tours** — Embed `@revealjs/react` `<Deck>` inside a SaaS app for guided, keyboard-friendly feature walkthroughs.
8. **Paid Video Course Visuals** — Record screen-captured lessons using Auto-Animate transitions and Fragment reveals instead of spending hours keyframing in After Effects.
9. **Conference Keynote Consulting** — Offer bespoke, code-driven keynote decks with custom CSS animations and synchronized speaker-view pacing timers (`totalTime` / `defaultTiming`).
10. **Sell Offline Training Bundles** — Use `npm run package` to bundle a deck, assets, and scripts into a standalone `presentation.zip` that runs locally over `file://` for enterprise buyers.
11. **Technical Documentation Walkthroughs** — Embed mini reveal.js decks (`embedded: true`) inside docs sites to explain complex state machines or protocols step-by-step.
12. **Live Coding Interview Rubrics** — Present timed, structured prompts to engineering candidates using vertical slides for hints and `RevealNotes` for interviewer scoring criteria.
13. **SaaS Changelog & Release Showcases** — Publish quarterly product release decks in Scroll View (`view: 'scroll'`) so customers can skim updates like a landing page.
14. **Interactive Case Studies** — Turn boring B2B case studies into scrollytelling decks with animated metric callouts and clickable preview lightboxes (`data-preview-image` / `data-preview-video`).
15. **Automated Report Generation Pipelines** — Feed JSON/CSV metrics into a Markdown generator, render via `RevealMarkdown`, and headless-print to PDF with Puppeteer.
16. **Custom Real Estate Virtual Brochures** — Pair full-bleed `data-background-image` and `data-background-video` slides with interactive map iframes for high-end property listings.
17. **Freelance Portfolio Showcases** — Build a memorable, fast-loading portfolio using vertical stacks for each project's problem, process, and final result.
18. **Developer Advocacy & DevRel Talks** — Keep every conference talk in Git, link directly to specific slides (`#/slide-id`), and share live URLs immediately after Q&A.
19. **Interactive Legal / Compliance Training** — Deliver mandatory training modules with fragment-gated checkpoints and clean print-to-PDF handouts for HR records.
20. **Board Meeting Packs** — Use `data-visibility="hidden"` to keep sensitive backup slides out of the main flow while keeping them one toggle away for Q&A.
21. **E-Commerce Lookbooks** — Build shoppable seasonal lookbooks with `data-preview-link` product overlays and swipeable touch navigation on mobile.
22. **Paid Math & Science Courseware** — Pair `RevealMath.KaTeX` or `MathJax4` with fragments to reveal derivations one equation step at a time.
23. **Design System Living Showcases** — Present typography, color tokens, and live interactive UI components inside `@revealjs/react` slides for stakeholder sign-off.
24. **RFP / Bid Response Microsites** — Stand out from Word-doc competitors by delivering an interactive, searchable (`RevealSearch`) proposal deck.
25. **Sponsor & Media Kits** — Create an interactive sponsorship deck for podcasts, newsletters, or YouTube channels with embedded audience charts and video clips.

---

## Part II: For Profit — Engineering, Teaching & Operations

26. **Runbook & Incident Postmortem Reviews** — Walk teams through incident timelines with `data-auto-animate` highlighting the exact failing service at each timestamp.
27. **Code Review Walkthroughs for Large PRs** — Pair Markdown + `<Code lineNumbers="...">` to explain a major refactor to reviewers before they dive into the diff.
28. **Executive Sprint Demos** — Use `autoSlide` and `loop` to run an unattended kiosk demo of shipped features in the office lobby or trade-show booth.
29. **Academic Lecture Series** — Maintain an entire semester of lectures in Markdown files, versioned in Git, with instant student-accessible HTML and PDF exports.
30. **Research Paper Companion Decks** — Link directly to interactive charts, WebGL demos, and LaTeX proofs alongside your arXiv preprint.
31. **API Workshop Sandboxes** — Embed live CodePen, StackBlitz, or Swagger UI iframes right inside slides so attendees test endpoints without losing context.
32. **Hardware / IoT Demo Kiosks** — Drive a reveal.js presentation on a Raspberry Pi via the `postMessage` API (locked down with `postMessageOrigin`) triggered by physical buttons, RFID tags, or sensors.
33. **Multi-Language Presentation Decks** — Generate localized decks from a single YAML/JSON translation file using the React wrapper or a build script.
34. **Accessibility-First Slide Publishing** — Ship semantic HTML slides with keyboard navigation, screen-reader landmarks, and high-contrast custom themes.
35. **Trade Show Booth Attract Loops** — Set `autoSlide: 5000`, `loop: true`, and `controls: false` for a silky-smooth, zero-maintenance booth display.
36. **Remote Workshop Facilitator View** — Keep timing scripts, talking points, and Q&A prompts in `RevealNotes` on a second monitor while sharing only the main window.
37. **Data Journalism & Scrollytelling** — Use `view: 'scroll'` + `scrollSnap: 'proximity'` to publish narrative data stories that work on both desktop and phones.
38. **Internal Engineering Onboarding** — Turn "how our stack works" into a self-paced deck with `RevealZoom` (`Alt+Click`) to inspect dense architecture diagrams.
39. **Patent & IP Walkthroughs** — Break down technical claims visually with numbered callouts and step-by-step state transitions for patent attorneys.
40. **SaaS Pricing & ROI Calculators** — Embed interactive React components inside `<Slide>` so sales reps can adjust seat counts live during a call.
41. **Security Awareness Briefings** — Demonstrate phishing indicators or code vulnerabilities side-by-side with animated highlight steps.
42. **Design Critique Decks** — Compare before/after mockups using `data-auto-animate` or `data-background-transition="fade"` for pixel-accurate visual diffs.
43. **Grant Proposal Visual Summaries** — Summarize multi-year research milestones into a clean, shareable web deck with printable PDF appendices.
44. **Medical / Scientific Grand Rounds** — Display high-resolution imaging with `data-preview-image` and `RevealZoom` for close-up inspection.
45. **Book Launch Companion Decks** — Give readers a visual chapter-by-chapter summary deck as a lead magnet or bonus download.
46. **Podcast Episode Visual Chapters** — Export slides as PNGs/videos or share an interactive deck synced with episode timestamps.
47. **Quarterly OKR Alignment Decks** — Use horizontal slides for company objectives and vertical stacks for each department's key results.
48. **CI/CD Visual Build Dashboards** — Render nightly test/coverage summaries into an auto-sliding status deck for engineering TVs.
49. **Non-Profit Fundraising Galas** — Run donor-impact stories with full-screen video backgrounds and clean typographic overlays.
50. **Custom Presentation SaaS / CMS** — Build a hosted deck editor on top of `@revealjs/react` and charge subscriptions for teams that want Git-backed slides.

---

## Part III: For Fun — Creative Coding & Storytelling

51. **Choose-Your-Own-Adventure Stories** — Turn slide links (`#/branch-a`, `#/branch-b`) into branching interactive fiction with custom transitions and sound effects.
52. **Interactive Web Comics** — Use horizontal slides for pages, vertical stacks for panel close-ups, and fragments for speech-bubble reveals.
53. **Photo Essay & Travel Journals** — Showcase vacation photography with full-bleed `data-background-image`, parallax scrolling (`parallaxBackgroundImage`), and subtle captions.
54. **CSS Art & Animation Showcases** — Build a gallery of pure-CSS experiments where each slide is a live canvas and `data-auto-animate` morphs shapes between slides.
55. **Live-Coded Music / Algorave Visuals** — Sync slide transitions and CSS variables to Web Audio API beat detection or MIDI controllers via `Reveal.slide()`.
56. **Interactive Quiz / Trivia Night Host** — Run pub-style trivia with questions on horizontal slides, answers on vertical slides (`↓`), and host notes in Speaker View.
57. **Flashcard & Spaced-Repetition Study Decks** — Use horizontal slides for prompts and fragments (or vertical slides) for answers, shuffled with `shuffle: true`.
58. **Interactive Family History & Migration Stories** — Combine archival photos, embedded maps, and timeline fragments into a shareable family heirloom deck.
59. **Tabletop RPG Campaign Recaps & Maps** — Show players a world map (`RevealZoom` to inspect towns), hide GM lore in `<aside class="notes">`, and reveal dungeon rooms with fragments.
60. **Digital Zines** — Publish indie art or writing zines in Scroll View with custom fonts, paper-texture CSS backgrounds, and zero platform lock-in.
61. **Birthday / Wedding / Anniversary Slideshows** — Mix full-bleed photos, video clips (`data-background-video`), and `autoSlide` for a polished celebration screen.
62. **Interactive Recipe Cards** — Put ingredients on the top slide, step-by-step instructions in vertical slides below, and use `JumpToSlide` (`G`) to hop to any dish.
63. **Retro Terminal / Cyberpunk Demos** — Style a custom theme with CRT scanlines, monospace fonts, and typewriter fragment animations.
64. **Generative Art Galleries** — Mount a `<canvas>` or p5.js/Three.js sketch on each slide, starting/stopping animation loops on `slidechanged` events.
65. **Interactive Resume / CV** — Let recruiters skim your career in 60 seconds with keyboard arrows—or print a clean traditional version via `?view=print`.
66. **Movie / Book Club Discussion Guides** — Hide spoiler slides behind `data-visibility="hidden"` or vertical stacks until the group is ready.
67. **Speed-Talk / PechaKucha / Ignite Decks** — Lock `autoSlide: 15000` (or `20000`) and `autoSlideStoppable: false` for authentic 20-slides × 20-seconds talks.
68. **Interactive Lyrics & Karaoke Prompter** — Advance verses with fragments or `autoSlide` while playing an embedded audio track.
69. **Code-Golf & Algorithm Visualizers** — Use `data-auto-animate` on numbered `<div>` bars to visually animate sorting algorithms step-by-step without writing a custom tween engine.
70. **3D CSS Perspective Playgrounds** — Experiment with `transition: 'convex'`, `'concave'`, and custom 3D CSS transforms inside slides.
71. **Interactive Guitar Chord / Piano Scale Charts** — Render SVG fretboards or keyboards per slide with Web Audio playback on click.
72. **Daily Morning Briefing Dashboard** — Load local weather, calendar, and focus tasks into a personal auto-cycling morning deck.
73. **Pixel Art Flipbooks** — Animate sprite frames across rapid `autoSlide` intervals with `transition: 'none'`.
74. **Typography Specimen Microsites** — Showcase a new typeface with live editable `contenteditable` text blocks and dark/light slide backgrounds.
75. **Escape Room Clues & Terminals** — Build an in-universe computer terminal with locked slides, custom keyboard shortcuts (`addKeyBinding`), and hidden fragment clues.

---

## Part IV: Hacks, Integrations & Power-User Tricks

76. **Voice-Controlled Presentations** — Connect the Web Speech API to `Reveal.next()` / `Reveal.prev()` so saying "next slide" advances hands-free.
77. **Gamepad / Nintendo Switch Joy-Con Clicker** — Poll `navigator.getGamepads()` and map buttons to `Reveal.next()`, `Reveal.prev()`, and `Reveal.toggleOverview()`.
78. **Phone-as-Remote via WebSockets** — Bridge a tiny WebSocket server to `Reveal.setState()` / `Reveal.getState()` for a custom mobile clicker.
79. **Live Audience Polls Inside Slides** — Embed a lightweight poll component in `@revealjs/react` that updates a bar chart live as attendees vote.
80. **Git-Driven Slide Diffs** — Because slides are plain HTML/Markdown, review deck edits with pull requests, blame, and branches just like code.
81. **Obsidian / Notion-to-Deck Workflows** — Export Markdown notes directly into a `RevealMarkdown` slide file with `---` separators.
82. **Automated Screenshot Thumbnails** — Use Puppeteer + `Reveal.slide(h, v)` to generate social-media OpenGraph preview cards for every slide in a deck.
83. **Picture-in-Picture Webcam Overlay** — Add a draggable `<video>` element powered by `getUserMedia()` right inside your presentation for Loom-style recordings.
84. **Synchronized Multi-Screen Art Installations** — Open multiple browser windows and coordinate their slide state via `BroadcastChannel` + `Reveal.setState()`.
85. **Interactive Regex / SQL / GraphQL Playgrounds** — Pair `<Code>` blocks with a live evaluator in React so audiences can watch query results change on stage.
86. **Custom Keyboard Chord Shortcuts** — Use `Reveal.addKeyBinding()` to trigger confetti, sound effects, dark-mode toggles, or live API calls mid-talk.
87. **Slide-Triggered Smart Home Lights** — Call a local webhook on `slidechanged` to shift Philips Hue or WLED room lighting to match each slide's `data-background-color`.
88. **Embedding Decks Inside Blog Posts** — Mount multiple independent `new Reveal(el, { embedded: true })` instances on a single long-form article.
89. **Interactive Git Commit History Replay** — Generate a slide per commit showing the diff with `RevealHighlight` so you can "play" a repo's evolution.
90. **Shader / WebGL Background Worlds** — Render a shared Three.js/GLSL canvas behind transparent slides and interpolate camera positions on `slidechanged`.
91. **QR Code Deep-Links on Physical Posters** — Print QR codes pointing to `#/specific-slide` so passersby jump straight to the matching section on mobile Scroll View.
92. **Live-Updating Stock / Crypto / Sensor Tickers** — Stream live SSE/WebSocket values directly into slide elements without reloading the deck.
93. **Custom Fragment Choreography** — Listen to `fragmentshown` and `fragmenthidden` to trigger SVG path animations, audio cues, or D3 chart transitions.
94. **Markdown-Driven Meeting Agendas** — Keep a single `agenda.md` file in a repo; present it live in meetings, then commit the notes right below each slide.
95. **Interactive Map Storytelling** — Embed Leaflet or Mapbox in a persistent background and fly to new coordinates on every `slidechanged` event.
96. **Automated Conference Talk Archives** — Build a static site indexing all your past talks with embedded preview decks, speaker notes, and PDF downloads.
97. **Speed-Reading / RSVP Trainer** — Flash words or short paragraphs one slide at a time using `autoSlide` and `transition: 'none'`.
98. **Interactive Math Proof Explorer** — Use vertical stacks to let curious readers dive deeper into lemma proofs while keeping the main theorem horizontal.
99. **Self-Contained Offline Field Guides** — Package plant, bird, or hardware troubleshooting guides with `npm run package` so they work in airplane mode or remote sites.
100. **Custom Plugin Ecosystem** — Write reusable `RevealPlugin` modules (`{ id, init, destroy }`) for laser pointers, chalkboards, timers, or AI Q&A assistants.
101. **Meta-Decks That Teach reveal.js Itself** — Build an interactive "how to build killer decks" workshop where every slide demonstrates the exact reveal.js feature it explains.
