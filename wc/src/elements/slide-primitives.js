/**
 * <slide-stack> — Groups <slide-page> elements into a vertical column.
 */
export class SlideStackElement extends HTMLElement {
	connectedCallback() {
		this.closest('slide-deck')?.sync?.();
	}
}

/**
 * <slide-step> — Progressive reveal fragment inside a <slide-page>.
 */
export class SlideStepElement extends HTMLElement {
	static observedAttributes = ['order', 'effect'];
}

/**
 * <slide-notes> — Speaker notes container (hidden on stage, synced to Speaker View).
 */
export class SlideNotesElement extends HTMLElement {}
