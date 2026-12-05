/**
 * Constructable stylesheet adopted by <slide-deck>'s ShadowRoot.
 * All UI chrome is exposed via ::part() and --deck-* CSS custom properties.
 */

export const deckShadowStyles = new CSSStyleSheet();

deckShadowStyles.replaceSync(`
:host {
	position: relative;
	display: block;
	width: 100%;
	height: 100dvh;
	overflow: hidden;
	background: var(--deck-bg, #0b1020);
	color: var(--deck-fg, #f1f5f9);
	font-family: var(--deck-font-body, system-ui, -apple-system, sans-serif);
	container-type: size;
	isolation: isolate;
}

:host([view="scroll"]) {
	height: 100dvh;
	overflow-y: auto;
	scroll-snap-type: y proximity;
}

:host([view="overview"]) {
	overflow: auto;
}

.stage {
	position: relative;
	width: 100%;
	height: 100%;
	display: grid;
	place-items: center;
}

:host([view="scroll"]) .stage,
:host([view="overview"]) .stage {
	display: block;
	height: auto;
}

/* Navigation Controls */
.controls {
	position: fixed;
	right: 1rem;
	bottom: 1.25rem;
	z-index: 20;
	display: grid;
	grid-template-columns: repeat(3, 2.25rem);
	grid-template-rows: repeat(3, 2.25rem);
	gap: 0.25rem;
	pointer-events: none;
}

:host(:not([controls])) .controls,
:host([view="scroll"]) .controls,
:host([view="print"]) .controls {
	display: none;
}

.controls button {
	pointer-events: auto;
	border: 1px solid color-mix(in srgb, var(--deck-accent, #38bdf8) 35%, transparent);
	background: color-mix(in srgb, var(--deck-surface, #111827) 82%, transparent);
	color: var(--deck-accent, #38bdf8);
	border-radius: 0.5rem;
	cursor: pointer;
	font-size: 1rem;
	line-height: 1;
	display: grid;
	place-items: center;
	backdrop-filter: blur(8px);
	transition: transform 140ms ease, background 140ms ease, opacity 140ms ease;
}

.controls button:hover:not(:disabled) {
	background: color-mix(in srgb, var(--deck-accent, #38bdf8) 18%, var(--deck-surface, #111827));
	transform: scale(1.06);
}

.controls button:focus-visible {
	outline: 2px solid var(--deck-accent, #38bdf8);
	outline-offset: 2px;
}

.controls button:disabled {
	opacity: 0.2;
	cursor: default;
}

.controls [data-dir="up"]    { grid-column: 2; grid-row: 1; }
.controls [data-dir="left"]  { grid-column: 1; grid-row: 2; }
.controls [data-dir="right"] { grid-column: 3; grid-row: 2; }
.controls [data-dir="down"]  { grid-column: 2; grid-row: 3; }

/* Slide Number */
.slide-number {
	position: fixed;
	left: 1rem;
	bottom: 1rem;
	z-index: 20;
	padding: 0.25rem 0.6rem;
	border-radius: 999px;
	font-size: 0.8rem;
	font-variant-numeric: tabular-nums;
	background: color-mix(in srgb, var(--deck-surface, #111827) 80%, transparent);
	color: var(--deck-muted, #94a3b8);
	border: 1px solid color-mix(in srgb, var(--deck-fg, #f1f5f9) 12%, transparent);
	backdrop-filter: blur(8px);
}

:host(:not([slide-number])) .slide-number,
:host([view="print"]) .slide-number {
	display: none;
}

/* Progress Bar */
.progress {
	position: fixed;
	inset: auto 0 0 0;
	height: 4px;
	z-index: 25;
	background: color-mix(in srgb, var(--deck-fg, #f1f5f9) 10%, transparent);
}

.progress-fill {
	height: 100%;
	width: 100%;
	transform-origin: left center;
	transform: scaleX(var(--deck-progress, 0));
	background: var(--deck-accent, #38bdf8);
	transition: transform 240ms ease;
}

:host(:not([progress])) .progress,
:host([view="print"]) .progress {
	display: none;
}

/* Pause / Blackout Overlay */
.pause-overlay {
	position: fixed;
	inset: 0;
	z-index: 40;
	background: #000;
	opacity: 0;
	pointer-events: none;
	transition: opacity 220ms ease;
}

:host([paused]) .pause-overlay {
	opacity: 1;
	pointer-events: auto;
	cursor: pointer;
}

/* Screen-reader live region */
.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
}

/* Native <dialog> modals (Help, Jump, Search) */
dialog {
	max-width: min(36rem, 92vw);
	width: 100%;
	padding: 0;
	border: 1px solid color-mix(in srgb, var(--deck-fg, #f1f5f9) 16%, transparent);
	border-radius: 0.9rem;
	background: var(--deck-surface, #111827);
	color: var(--deck-fg, #f1f5f9);
	box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
}

dialog::backdrop {
	background: rgba(2, 6, 23, 0.72);
	backdrop-filter: blur(4px);
}

.dialog-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0.9rem 1.15rem;
	border-bottom: 1px solid color-mix(in srgb, var(--deck-fg, #f1f5f9) 10%, transparent);
}

.dialog-head h2 {
	margin: 0;
	font-size: 1rem;
	font-weight: 600;
}

.dialog-close {
	border: 0;
	background: transparent;
	color: var(--deck-muted, #94a3b8);
	font-size: 1.25rem;
	cursor: pointer;
	padding: 0.15rem 0.4rem;
	border-radius: 0.35rem;
}

.dialog-close:hover {
	color: var(--deck-fg, #f1f5f9);
	background: color-mix(in srgb, var(--deck-fg, #f1f5f9) 10%, transparent);
}

.dialog-body {
	padding: 1rem 1.15rem 1.25rem;
	max-height: 70dvh;
	overflow: auto;
}

.shortcut-table {
	width: 100%;
	border-collapse: collapse;
	font-size: 0.875rem;
}

.shortcut-table td {
	padding: 0.45rem 0.25rem;
	border-bottom: 1px solid color-mix(in srgb, var(--deck-fg, #f1f5f9) 8%, transparent);
}

.shortcut-table kbd {
	display: inline-block;
	padding: 0.15rem 0.45rem;
	border-radius: 0.3rem;
	font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
	font-size: 0.78rem;
	background: color-mix(in srgb, var(--deck-fg, #f1f5f9) 12%, transparent);
}

.dialog-input {
	width: 100%;
	box-sizing: border-box;
	padding: 0.65rem 0.85rem;
	border-radius: 0.5rem;
	border: 1px solid color-mix(in srgb, var(--deck-fg, #f1f5f9) 20%, transparent);
	background: color-mix(in srgb, var(--deck-bg, #0b1020) 70%, transparent);
	color: var(--deck-fg, #f1f5f9);
	font-size: 0.95rem;
}

.dialog-input:focus {
	outline: 2px solid var(--deck-accent, #38bdf8);
	outline-offset: 1px;
}

.search-results {
	list-style: none;
	margin: 0.75rem 0 0;
	padding: 0;
	display: grid;
	gap: 0.35rem;
}

.search-results button {
	width: 100%;
	text-align: left;
	padding: 0.55rem 0.75rem;
	border-radius: 0.5rem;
	border: 1px solid transparent;
	background: color-mix(in srgb, var(--deck-fg, #f1f5f9) 5%, transparent);
	color: var(--deck-fg, #f1f5f9);
	cursor: pointer;
	font-size: 0.88rem;
}

.search-results button:hover,
.search-results button:focus-visible {
	border-color: var(--deck-accent, #38bdf8);
	background: color-mix(in srgb, var(--deck-accent, #38bdf8) 14%, transparent);
	outline: none;
}

@media (prefers-reduced-motion: reduce) {
	.controls button,
	.progress-fill,
	.pause-overlay {
		transition: none;
	}
}

@media print {
	:host {
		height: auto !important;
		overflow: visible !important;
	}
	.controls,
	.slide-number,
	.progress,
	.pause-overlay,
	dialog {
		display: none !important;
	}
}
`);
