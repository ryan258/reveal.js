/**
 * <slide-page> — Individual slide element in Light DOM.
 */

const SAFE_BG_URL = /^(?:https?:|\/|\.\/|\.\.\/)/i;

export class SlidePageElement extends HTMLElement {
	static observedAttributes = ['background', 'background-image', 'visibility', 'notes'];

	connectedCallback() {
		this._applyBackground();
	}

	attributeChangedCallback(name) {
		if (name === 'background' || name === 'background-image') {
			this._applyBackground();
		}
		if (name === 'visibility') {
			this.closest('slide-deck')?.sync?.();
		}
	}

	/**
	 * Return plain-text speaker notes from <slide-notes> child or `notes` attribute.
	 */
	getNotes() {
		const noteEl = this.querySelector('slide-notes');
		if (noteEl) {
			return noteEl.textContent?.trim() || '';
		}
		return this.getAttribute('notes')?.trim() || '';
	}

	getTitle() {
		const heading = this.querySelector('h1, h2, h3, h4');
		if (heading?.textContent?.trim()) {
			return heading.textContent.trim();
		}
		const text = this.textContent?.replace(/\s+/g, ' ').trim() || '';
		return text.slice(0, 60) || 'Untitled slide';
	}

	_applyBackground() {
		const bg = this.getAttribute('background');
		const bgImg = this.getAttribute('background-image');

		this.style.background = '';
		this.style.backgroundImage = '';
		this.style.backgroundSize = '';
		this.style.backgroundPosition = '';

		if (bg) {
			this.style.background = bg;
		}
		if (bgImg && SAFE_BG_URL.test(bgImg.trim())) {
			this.style.backgroundImage = `url("${bgImg.trim().replace(/"/g, '\\"')}")`;
			this.style.backgroundSize = 'cover';
			this.style.backgroundPosition = 'center';
		}
	}
}
