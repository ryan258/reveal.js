/**
 * <slide-deck> — Root Web Component presentation controller.
 * Shadow DOM chrome (controls, progress, slide number, dialogs, aria-live)
 * + Light DOM slotted <slide-page> / <slide-stack> content.
 */

import {
	clampCoords,
	collectSlideGrid,
	computeNextCoords,
	computePrevCoords,
	computeProgress,
	getOrderedSteps,
} from '../core/navigation.js';
import { formatHash, parseHash } from '../core/router.js';
import { DeckInput } from '../core/input.js';
import { SyncChannel } from '../core/sync-channel.js';
import { DeckDialogs } from '../core/dialogs.js';
import { deckShadowStyles } from '../styles/deck-shadow.css.js';

export class SlideDeckElement extends HTMLElement {
	static observedAttributes = ['view', 'paused', 'hash', 'loop', 'auto-slide'];

	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.shadowRoot.adoptedStyleSheets = [deckShadowStyles];

		this._grid = [];
		this._h = 0;
		this._v = 0;
		this._stepIndex = -1;
		this._autoSlideTimer = 0;
		this._scrollObserver = null;
		this._channelName = `slide-deck:${window.location.pathname}`;

		this._renderShadow();
		this._dialogs = new DeckDialogs(this, this.shadowRoot);
		this._input = new DeckInput(this);
		this._onHashChange = this._onHashChange.bind(this);
		this._onSlotChange = () => this.sync();
		this._onDeckClick = this._onDeckClick.bind(this);
	}

	get view() {
		return this.getAttribute('view') || 'stage';
	}

	set view(value) {
		if (!value || value === 'stage') {
			this.removeAttribute('view');
		} else {
			this.setAttribute('view', value);
		}
	}

	get paused() {
		return this.hasAttribute('paused');
	}

	get loop() {
		return this.hasAttribute('loop');
	}

	get state() {
		const { total, past, progress } = computeProgress(this._grid, this._h, this._v);
		return {
			h: this._h,
			v: this._v,
			step: this._stepIndex,
			total,
			past,
			progress,
			view: this.view,
			paused: this.paused,
		};
	}

	connectedCallback() {
		this._slot.addEventListener('slotchange', this._onSlotChange);
		this.addEventListener('click', this._onDeckClick);
		this._input.bind();
		window.addEventListener('hashchange', this._onHashChange);

		this._syncChannel = new SyncChannel(this._channelName, (msg) => {
			if (msg.type === 'command') {
				if (msg.action === 'next') this.next();
				else if (msg.action === 'prev') this.prev();
				else if (msg.action === 'goTo') this.goTo(msg.h, msg.v);
				else if (msg.action === 'togglePause') this.togglePause();
			} else if (msg.type === 'speaker:ready') {
				this._broadcastState();
			}
		});

		this.sync();
		if (this.hasAttribute('hash')) {
			this._applyHash(window.location.hash);
		}
		this._configureAutoSlide();

		this.dispatchEvent(new CustomEvent('deck:ready', { detail: this.state, bubbles: true }));
	}

	disconnectedCallback() {
		this._slot.removeEventListener('slotchange', this._onSlotChange);
		this.removeEventListener('click', this._onDeckClick);
		this._input.unbind();
		window.removeEventListener('hashchange', this._onHashChange);
		this._disconnectScrollObserver();
		this._clearAutoSlide();
		this._syncChannel?.close();
		this._syncChannel = null;
	}

	attributeChangedCallback(name) {
		if (!this.isConnected) return;
		if (name === 'view') {
			this._updateViewMode();
			this._applyState();
		} else if (name === 'auto-slide') {
			this._configureAutoSlide();
		}
	}

	/** Re-index Light DOM slides and re-apply state. */
	sync() {
		this._grid = collectSlideGrid(this.children);
		const clamped = clampCoords(this._grid, this._h, this._v, { loop: this.loop });
		this._h = clamped.h;
		this._v = clamped.v;
		this._updateViewMode();
		this._applyState();
	}

	getCurrentSlide() {
		return this._grid[this._h]?.[this._v] || null;
	}

	getAllSlides() {
		const list = [];
		for (let h = 0; h < this._grid.length; h++) {
			for (let v = 0; v < this._grid[h].length; v++) {
				list.push({ h, v, slide: this._grid[h][v] });
			}
		}
		return list;
	}

	goTo(h, v = 0, { stepIndex = -1 } = {}) {
		const prevSlide = this.getCurrentSlide();
		const target = clampCoords(this._grid, h, v, { loop: this.loop });
		const changed = target.h !== this._h || target.v !== this._v;

		const commit = () => {
			this._h = target.h;
			this._v = target.v;
			this._stepIndex = stepIndex;
			this._applyState();

			if (this.view === 'scroll') {
				this.getCurrentSlide()?.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}

			if (changed) {
				const currentSlide = this.getCurrentSlide();
				if (this.hasAttribute('hash')) {
					const nextHash = formatHash(this._h, this._v, currentSlide?.id || '');
					if (window.location.hash !== nextHash) {
						window.history.replaceState(null, '', nextHash);
					}
				}
				this.dispatchEvent(
					new CustomEvent('slide:change', {
						detail: { h: this._h, v: this._v, slide: currentSlide, previousSlide: prevSlide },
						bubbles: true,
					})
				);
			}
		};

		const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
		if (
			changed &&
			this.hasAttribute('view-transition') &&
			typeof document.startViewTransition === 'function' &&
			!reducedMotion
		) {
			document.startViewTransition(commit);
		} else {
			commit();
		}
	}

	goToLast() {
		if (this._grid.length === 0) return;
		const lastH = this._grid.length - 1;
		const lastV = this._grid[lastH].length - 1;
		this.goTo(lastH, lastV);
	}

	jumpTo(input) {
		const parsed = parseHash(input.startsWith('#') ? input : `#/${input}`);
		if (!parsed) return;
		if (parsed.type === 'coords') {
			// Accept 1-based user input in Jump dialog (e.g. "2" -> index 1)
			const h = Math.max(0, parsed.h - 1);
			const v = parsed.v > 0 ? parsed.v - 1 : 0;
			this.goTo(h, v);
		} else {
			const match = this.getAllSlides().find((entry) => entry.slide.id === parsed.id);
			if (match) this.goTo(match.h, match.v);
		}
	}

	next() {
		const currentSlide = this.getCurrentSlide();
		const steps = getOrderedSteps(currentSlide);
		if (this.view === 'stage' && this._stepIndex + 1 < steps.length) {
			this._stepIndex += 1;
			this._applySteps(currentSlide);
			this._broadcastState();
			this.dispatchEvent(
				new CustomEvent('step:show', {
					detail: { step: steps[this._stepIndex], index: this._stepIndex },
					bubbles: true,
				})
			);
			return true;
		}
		const target = computeNextCoords(this._grid, this._h, this._v, { loop: this.loop });
		if (target.changed) {
			this.goTo(target.h, target.v, { stepIndex: -1 });
			return true;
		}
		return false;
	}

	prev() {
		const currentSlide = this.getCurrentSlide();
		const steps = getOrderedSteps(currentSlide);
		if (this.view === 'stage' && this._stepIndex >= 0) {
			const hiddenStep = steps[this._stepIndex];
			this._stepIndex -= 1;
			this._applySteps(currentSlide);
			this._broadcastState();
			this.dispatchEvent(
				new CustomEvent('step:hide', {
					detail: { step: hiddenStep, index: this._stepIndex },
					bubbles: true,
				})
			);
			return true;
		}
		const target = computePrevCoords(this._grid, this._h, this._v, { loop: this.loop });
		if (target.changed) {
			const destSlide = this._grid[target.h]?.[target.v];
			const destSteps = getOrderedSteps(destSlide);
			this.goTo(target.h, target.v, { stepIndex: destSteps.length - 1 });
			return true;
		}
		return false;
	}

	left() {
		if (this._h > 0 || this.loop) {
			this.goTo(this._h - 1, 0);
		}
	}

	right() {
		if (this._h + 1 < this._grid.length || this.loop) {
			this.goTo(this._h + 1, 0);
		}
	}

	up() {
		if (this._v > 0) {
			this.goTo(this._h, this._v - 1);
		}
	}

	down() {
		const col = this._grid[this._h] || [];
		if (this._v + 1 < col.length) {
			this.goTo(this._h, this._v + 1);
		}
	}

	toggleOverview(force) {
		const next = typeof force === 'boolean' ? force : this.view !== 'overview';
		this.view = next ? 'overview' : 'stage';
	}

	toggleScrollView(force) {
		const next = typeof force === 'boolean' ? force : this.view !== 'scroll';
		this.view = next ? 'scroll' : 'stage';
	}

	togglePause(force) {
		const next = typeof force === 'boolean' ? force : !this.paused;
		this.toggleAttribute('paused', next);
		this._broadcastState();
	}

	toggleFullscreen() {
		if (document.fullscreenElement) {
			document.exitFullscreen?.();
		} else {
			this.requestFullscreen?.();
		}
	}

	hasOpenDialog() {
		return this._dialogs.hasOpenDialog();
	}

	openHelp() {
		this._dialogs.openHelp();
	}

	openJumpDialog() {
		this._dialogs.openJump();
	}

	openSearch() {
		this._dialogs.openSearch();
	}

	openSpeakerView() {
		const url = new URL('../../speaker.html', import.meta.url);
		url.searchParams.set('channel', this._channelName);
		window.open(url.href, 'slide-deck-speaker', 'width=1100,height=720');
		this._broadcastState();
	}

	_renderShadow() {
		this.shadowRoot.innerHTML = `
			<div class="stage" part="stage">
				<slot></slot>
			</div>
			<nav class="controls" part="controls" aria-label="Slide navigation">
				<button type="button" data-dir="up" aria-label="Previous vertical slide">▲</button>
				<button type="button" data-dir="left" aria-label="Previous slide">◀</button>
				<button type="button" data-dir="right" aria-label="Next slide">▶</button>
				<button type="button" data-dir="down" aria-label="Next vertical slide">▼</button>
			</nav>
			<div class="slide-number" part="slide-number" aria-hidden="true"></div>
			<div class="progress" part="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
				<div class="progress-fill" part="progress-fill"></div>
			</div>
			<div class="pause-overlay" part="pause-overlay" title="Click or press Esc to resume"></div>
			<div class="sr-only" aria-live="polite" aria-atomic="true"></div>
		`;

		this._slot = this.shadowRoot.querySelector('slot');
		this._slideNumberEl = this.shadowRoot.querySelector('.slide-number');
		this._progressEl = this.shadowRoot.querySelector('.progress');
		this._liveRegion = this.shadowRoot.querySelector('.sr-only');
		this._btnUp = this.shadowRoot.querySelector('[data-dir="up"]');
		this._btnDown = this.shadowRoot.querySelector('[data-dir="down"]');
		this._btnLeft = this.shadowRoot.querySelector('[data-dir="left"]');
		this._btnRight = this.shadowRoot.querySelector('[data-dir="right"]');

		this._btnUp.addEventListener('click', () => this.up());
		this._btnDown.addEventListener('click', () => this.down());
		this._btnLeft.addEventListener('click', () => this.left());
		this._btnRight.addEventListener('click', () => this.right());
		this.shadowRoot
			.querySelector('.pause-overlay')
			.addEventListener('click', () => this.togglePause(false));
	}

	_applyState() {
		const isStage = this.view === 'stage';

		for (let hi = 0; hi < this._grid.length; hi++) {
			const col = this._grid[hi];
			for (let vi = 0; vi < col.length; vi++) {
				const slide = col[vi];
				const isPresent = hi === this._h && vi === this._v;
				const isPast = hi < this._h || (hi === this._h && vi < this._v);

				slide.dataset.state = isPresent ? 'present' : isPast ? 'past' : 'future';
				slide.dataset.h = String(hi);
				slide.dataset.v = String(vi);
				slide.inert = isStage ? !isPresent : false;

				if (isPresent) {
					this._applySteps(slide);
				} else if (isPast) {
					for (const step of getOrderedSteps(slide)) {
						step.setAttribute('data-visible', '');
					}
				} else {
					for (const step of getOrderedSteps(slide)) {
						step.removeAttribute('data-visible');
					}
				}
			}
		}

		// Controls disabled state
		const col = this._grid[this._h] || [];
		this._btnLeft.disabled = !this.loop && this._h === 0;
		this._btnRight.disabled = !this.loop && this._h >= this._grid.length - 1;
		this._btnUp.disabled = this._v === 0;
		this._btnDown.disabled = this._v >= col.length - 1;

		// Progress & slide number
		const { total, past, progress } = computeProgress(this._grid, this._h, this._v);
		this.style.setProperty('--deck-progress', String(progress));
		this._progressEl.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
		this._slideNumberEl.textContent = total > 0 ? `${past + 1} / ${total}` : '';

		// Screen reader announcement
		const currentSlide = this.getCurrentSlide();
		if (currentSlide && this._liveRegion) {
			this._liveRegion.textContent = `Slide ${past + 1} of ${total}: ${currentSlide.getTitle()}`;
		}

		this._broadcastState();
	}

	_applySteps(slide) {
		const steps = getOrderedSteps(slide);
		steps.forEach((step, idx) => {
			if (idx <= this._stepIndex) {
				step.setAttribute('data-visible', '');
			} else {
				step.removeAttribute('data-visible');
			}
		});
	}

	_broadcastState() {
		if (!this._syncChannel) return;
		const current = this.getCurrentSlide();
		const nextCoords = computeNextCoords(this._grid, this._h, this._v, { loop: this.loop });
		const nextSlide = nextCoords.changed ? this._grid[nextCoords.h]?.[nextCoords.v] : null;
		this._syncChannel.send('state', {
			state: this.state,
			currentTitle: current?.getTitle?.() || '',
			currentNotes: current?.getNotes?.() || '',
			nextTitle: nextSlide?.getTitle?.() || 'End of presentation',
		});
	}

	_onDeckClick(event) {
		if (this.view !== 'overview') return;
		const slide = event.target?.closest?.('slide-page');
		if (!slide) return;
		const h = Number(slide.dataset.h);
		const v = Number(slide.dataset.v);
		if (Number.isFinite(h) && Number.isFinite(v)) {
			this.view = 'stage';
			this.goTo(h, v);
		}
	}

	_onHashChange() {
		if (this.hasAttribute('hash')) {
			this._applyHash(window.location.hash);
		}
	}

	_applyHash(hash) {
		const parsed = parseHash(hash);
		if (!parsed) return;
		if (parsed.type === 'coords') {
			this.goTo(parsed.h, parsed.v);
		} else {
			const match = this.getAllSlides().find((entry) => entry.slide.id === parsed.id);
			if (match) this.goTo(match.h, match.v);
		}
	}

	_updateViewMode() {
		this._disconnectScrollObserver();
		if (this.view === 'scroll' && typeof IntersectionObserver !== 'undefined') {
			this._scrollObserver = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
							const h = Number(entry.target.dataset.h);
							const v = Number(entry.target.dataset.v);
							if (Number.isFinite(h) && Number.isFinite(v) && (h !== this._h || v !== this._v)) {
								this._h = h;
								this._v = v;
								const { total, past, progress } = computeProgress(this._grid, h, v);
								this.style.setProperty('--deck-progress', String(progress));
								this._slideNumberEl.textContent = total > 0 ? `${past + 1} / ${total}` : '';
								this._broadcastState();
							}
						}
					}
				},
				{ root: this, threshold: 0.5 }
			);
			for (const { slide } of this.getAllSlides()) {
				this._scrollObserver.observe(slide);
			}
		}
	}

	_disconnectScrollObserver() {
		if (this._scrollObserver) {
			this._scrollObserver.disconnect();
			this._scrollObserver = null;
		}
	}

	_configureAutoSlide() {
		this._clearAutoSlide();
		const ms = Number(this.getAttribute('auto-slide'));
		if (Number.isFinite(ms) && ms > 0) {
			this._autoSlideTimer = window.setInterval(() => {
				if (!this.paused && this.view === 'stage') {
					this.next();
				}
			}, ms);
		}
	}

	_clearAutoSlide() {
		if (this._autoSlideTimer) {
			clearInterval(this._autoSlideTimer);
			this._autoSlideTimer = 0;
		}
	}
}
