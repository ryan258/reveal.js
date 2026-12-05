/**
 * Pure 2D slide grid & step navigation model.
 * Framework-agnostic and DOM-minimal so it can be unit tested directly in Node.
 */

/**
 * Normalize a deck's Light DOM children into a 2D matrix of slide elements:
 * each horizontal entry is an array of one or more <slide-page> elements.
 *
 * @param {Iterable<Element>} children
 * @returns {Element[][]}
 */
export function collectSlideGrid(children) {
	const grid = [];

	for (const child of children) {
		const tag = child.tagName?.toLowerCase();
		if (tag === 'slide-page') {
			if (child.getAttribute('visibility') !== 'hidden') {
				grid.push([child]);
			}
		} else if (tag === 'slide-stack') {
			const stackSlides = [];
			for (const nested of child.children) {
				if (
					nested.tagName?.toLowerCase() === 'slide-page' &&
					nested.getAttribute('visibility') !== 'hidden'
				) {
					stackSlides.push(nested);
				}
			}
			if (stackSlides.length > 0) {
				grid.push(stackSlides);
			}
		}
	}

	return grid;
}

/**
 * Clamp (h, v) coordinates into valid grid bounds, with optional looping.
 */
export function clampCoords(grid, h, v = 0, { loop = false } = {}) {
	if (grid.length === 0) {
		return { h: 0, v: 0 };
	}

	let nextH = Number.isFinite(h) ? Math.trunc(h) : 0;
	if (loop) {
		nextH = ((nextH % grid.length) + grid.length) % grid.length;
	} else {
		nextH = Math.max(0, Math.min(grid.length - 1, nextH));
	}

	const column = grid[nextH];
	let nextV = Number.isFinite(v) ? Math.trunc(v) : 0;
	nextV = Math.max(0, Math.min(column.length - 1, nextV));

	return { h: nextH, v: nextV };
}

/**
 * Compute the next coordinate in linear reading order (down vertical stacks first,
 * then right to the next horizontal column).
 */
export function computeNextCoords(grid, h, v, { loop = false } = {}) {
	if (grid.length === 0) return { h: 0, v: 0, changed: false };
	const col = grid[h] || [];
	if (v + 1 < col.length) {
		return { h, v: v + 1, changed: true };
	}
	if (h + 1 < grid.length) {
		return { h: h + 1, v: 0, changed: true };
	}
	if (loop && grid.length > 1) {
		return { h: 0, v: 0, changed: true };
	}
	return { h, v, changed: false };
}

/**
 * Compute the previous coordinate in linear reading order.
 */
export function computePrevCoords(grid, h, v, { loop = false } = {}) {
	if (grid.length === 0) return { h: 0, v: 0, changed: false };
	if (v > 0) {
		return { h, v: v - 1, changed: true };
	}
	if (h > 0) {
		const prevCol = grid[h - 1];
		return { h: h - 1, v: prevCol.length - 1, changed: true };
	}
	if (loop && grid.length > 1) {
		const lastH = grid.length - 1;
		return { h: lastH, v: grid[lastH].length - 1, changed: true };
	}
	return { h, v, changed: false };
}

/**
 * Count total slides and past slides for progress calculation (0..1).
 */
export function computeProgress(grid, h, v) {
	let total = 0;
	let past = 0;

	for (let hi = 0; hi < grid.length; hi++) {
		const col = grid[hi];
		for (let vi = 0; vi < col.length; vi++) {
			if (col[vi].getAttribute?.('visibility') === 'uncounted') continue;
			if (hi < h || (hi === h && vi < v)) {
				past += 1;
			}
			total += 1;
		}
	}

	if (total <= 1) return { total, past, progress: 0 };
	return { total, past, progress: Math.min(past / (total - 1), 1) };
}

/**
 * Sort <slide-step> elements on a slide by explicit `order` attribute, then DOM order.
 */
export function getOrderedSteps(slide) {
	if (!slide?.querySelectorAll) return [];
	const steps = Array.from(slide.querySelectorAll('slide-step'));
	return steps
		.map((el, domIndex) => {
			const raw = el.getAttribute('order');
			const parsed = raw !== null && raw !== '' ? Number(raw) : NaN;
			return {
				el,
				domIndex,
				order: Number.isFinite(parsed) ? parsed : Number.POSITIVE_INFINITY,
			};
		})
		.sort((a, b) => a.order - b.order || a.domIndex - b.domIndex)
		.map((entry) => entry.el);
}
