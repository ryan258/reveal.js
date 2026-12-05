/**
 * Keyboard and touch-swipe input controller for <slide-deck>.
 */

function isEditableTarget(event) {
	const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
	return path.some((node) => {
		if (!node || node.nodeType !== 1) return false;
		const tag = node.tagName;
		return (
			tag === 'INPUT' ||
			tag === 'TEXTAREA' ||
			tag === 'SELECT' ||
			node.isContentEditable === true
		);
	});
}

export class DeckInput {
	constructor(deck) {
		this.deck = deck;
		this.touchStartX = 0;
		this.touchStartY = 0;
		this.onKeyDown = this.onKeyDown.bind(this);
		this.onTouchStart = this.onTouchStart.bind(this);
		this.onTouchEnd = this.onTouchEnd.bind(this);
	}

	bind() {
		window.addEventListener('keydown', this.onKeyDown);
		this.deck.addEventListener('touchstart', this.onTouchStart, { passive: true });
		this.deck.addEventListener('touchend', this.onTouchEnd, { passive: true });
	}

	unbind() {
		window.removeEventListener('keydown', this.onKeyDown);
		this.deck.removeEventListener('touchstart', this.onTouchStart);
		this.deck.removeEventListener('touchend', this.onTouchEnd);
	}

	onKeyDown(event) {
		if (isEditableTarget(event)) return;
		if (this.deck.hasOpenDialog()) return;

		const key = event.key;
		const lower = typeof key === 'string' ? key.toLowerCase() : '';
		const mod = event.ctrlKey || event.metaKey;

		// Ctrl/Cmd + Shift + F -> Search dialog
		if (mod && event.shiftKey && lower === 'f') {
			event.preventDefault();
			this.deck.openSearch();
			return;
		}

		// Ignore other Ctrl/Meta shortcuts so browser shortcuts keep working
		if (mod || event.altKey) return;

		switch (key) {
			case 'ArrowRight':
			case 'l':
			case 'L':
				event.preventDefault();
				this.deck.right();
				break;
			case 'ArrowLeft':
			case 'h':
			case 'H':
				event.preventDefault();
				this.deck.left();
				break;
			case 'ArrowDown':
			case 'j':
			case 'J':
				event.preventDefault();
				this.deck.down();
				break;
			case 'ArrowUp':
			case 'k':
			case 'K':
				event.preventDefault();
				this.deck.up();
				break;
			case ' ':
				event.preventDefault();
				if (event.shiftKey) {
					this.deck.prev();
				} else {
					this.deck.next();
				}
				break;
			case 'n':
			case 'N':
			case 'PageDown':
				event.preventDefault();
				this.deck.next();
				break;
			case 'p':
			case 'P':
			case 'PageUp':
				event.preventDefault();
				this.deck.prev();
				break;
			case 'Home':
				event.preventDefault();
				this.deck.goTo(0, 0);
				break;
			case 'End':
				event.preventDefault();
				this.deck.goToLast();
				break;
			case 'o':
			case 'O':
			case 'Escape':
				if (this.deck.paused) {
					this.deck.togglePause(false);
				} else {
					this.deck.toggleOverview();
				}
				break;
			case 'g':
			case 'G':
				event.preventDefault();
				this.deck.openJumpDialog();
				break;
			case '?':
				event.preventDefault();
				this.deck.openHelp();
				break;
			case 'b':
			case 'B':
			case '.':
				event.preventDefault();
				this.deck.togglePause();
				break;
			case 'f':
			case 'F':
				event.preventDefault();
				this.deck.toggleFullscreen();
				break;
			case 's':
			case 'S':
				event.preventDefault();
				this.deck.openSpeakerView();
				break;
			default:
				break;
		}
	}

	onTouchStart(event) {
		if (event.touches.length !== 1) return;
		this.touchStartX = event.touches[0].clientX;
		this.touchStartY = event.touches[0].clientY;
	}

	onTouchEnd(event) {
		if (event.changedTouches.length !== 1) return;
		const dx = event.changedTouches[0].clientX - this.touchStartX;
		const dy = event.changedTouches[0].clientY - this.touchStartY;
		const threshold = 48;

		if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

		if (Math.abs(dx) > Math.abs(dy)) {
			if (dx < 0) this.deck.right();
			else this.deck.left();
		} else if (this.deck.view !== 'scroll') {
			if (dy < 0) this.deck.down();
			else this.deck.up();
		}
	}
}
