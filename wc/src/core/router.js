/**
 * Hash URL router: supports #/h, #/h/v, and #/slide-id.
 */

export function parseHash(hash) {
	if (!hash || typeof hash !== 'string') return null;
	const cleaned = hash.replace(/^#\/?/, '').trim();
	if (!cleaned) return null;

	const numericMatch = /^(\d+)(?:\/(\d+))?$/.exec(cleaned);
	if (numericMatch) {
		return {
			type: 'coords',
			h: Number.parseInt(numericMatch[1], 10),
			v: numericMatch[2] ? Number.parseInt(numericMatch[2], 10) : 0,
		};
	}

	try {
		return { type: 'id', id: decodeURIComponent(cleaned) };
	} catch {
		return { type: 'id', id: cleaned };
	}
}

export function formatHash(h, v = 0, slideId = '') {
	if (slideId) {
		return `#/${encodeURIComponent(slideId)}`;
	}
	return v > 0 ? `#/${h}/${v}` : `#/${h}`;
}
