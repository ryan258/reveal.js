/**
 * Zero-build Plain-JS + Web Components Presentation Engine entrypoint.
 */

import { SlideDeckElement } from './elements/slide-deck.js';
import { SlidePageElement } from './elements/slide-page.js';
import {
	SlideNotesElement,
	SlideStackElement,
	SlideStepElement,
} from './elements/slide-primitives.js';

export function registerElements() {
	const defs = [
		['slide-deck', SlideDeckElement],
		['slide-page', SlidePageElement],
		['slide-stack', SlideStackElement],
		['slide-step', SlideStepElement],
		['slide-notes', SlideNotesElement],
	];

	for (const [name, ctor] of defs) {
		if (typeof customElements !== 'undefined' && !customElements.get(name)) {
			customElements.define(name, ctor);
		}
	}
}

registerElements();

export {
	SlideDeckElement,
	SlidePageElement,
	SlideStackElement,
	SlideStepElement,
	SlideNotesElement,
};
