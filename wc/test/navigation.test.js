import test from 'node:test';
import assert from 'node:assert/strict';

import {
	clampCoords,
	collectSlideGrid,
	computeNextCoords,
	computePrevCoords,
	computeProgress,
	getOrderedSteps,
} from '../src/core/navigation.js';
import { formatHash, parseHash } from '../src/core/router.js';

function mockEl(tagName, attrs = {}, children = []) {
	return {
		tagName: tagName.toUpperCase(),
		children,
		getAttribute: (name) => (Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null),
		querySelectorAll: (sel) => (sel === 'slide-step' ? children : []),
	};
}

test('collectSlideGrid flattens stacks and skips hidden slides', () => {
	const s1 = mockEl('slide-page');
	const hidden = mockEl('slide-page', { visibility: 'hidden' });
	const v1 = mockEl('slide-page');
	const v2 = mockEl('slide-page');
	const stack = mockEl('slide-stack', {}, [v1, hidden, v2]);

	const grid = collectSlideGrid([s1, hidden, stack]);
	assert.equal(grid.length, 2);
	assert.equal(grid[0].length, 1);
	assert.equal(grid[1].length, 2);
});

test('computeNextCoords & computePrevCoords traverse 2D grid and support loop', () => {
	const grid = [
		[mockEl('slide-page')],
		[mockEl('slide-page'), mockEl('slide-page')],
	];

	assert.deepEqual(computeNextCoords(grid, 0, 0), { h: 1, v: 0, changed: true });
	assert.deepEqual(computeNextCoords(grid, 1, 0), { h: 1, v: 1, changed: true });
	assert.deepEqual(computeNextCoords(grid, 1, 1), { h: 1, v: 1, changed: false });
	assert.deepEqual(computeNextCoords(grid, 1, 1, { loop: true }), { h: 0, v: 0, changed: true });

	assert.deepEqual(computePrevCoords(grid, 1, 1), { h: 1, v: 0, changed: true });
	assert.deepEqual(computePrevCoords(grid, 1, 0), { h: 0, v: 0, changed: true });
	assert.deepEqual(computePrevCoords(grid, 0, 0, { loop: true }), { h: 1, v: 1, changed: true });
});

test('clampCoords handles bounds and negative wrap with loop', () => {
	const grid = [[mockEl('slide-page')], [mockEl('slide-page'), mockEl('slide-page')]];
	assert.deepEqual(clampCoords(grid, 99, 5), { h: 1, v: 1 });
	assert.deepEqual(clampCoords(grid, -1, 0, { loop: true }), { h: 1, v: 0 });
});

test('computeProgress returns 0 for single slide and skips uncounted slides', () => {
	const single = [[mockEl('slide-page')]];
	assert.deepEqual(computeProgress(single, 0, 0), { total: 1, past: 0, progress: 0 });

	const multi = [
		[mockEl('slide-page')],
		[mockEl('slide-page', { visibility: 'uncounted' })],
		[mockEl('slide-page')],
	];
	assert.deepEqual(computeProgress(multi, 2, 0), { total: 2, past: 1, progress: 1 });
});

test('getOrderedSteps sorts by numeric order attribute then DOM order', () => {
	const a = mockEl('slide-step', { order: '2' });
	const b = mockEl('slide-step', { order: '1' });
	const c = mockEl('slide-step', {});
	const slide = mockEl('slide-page', {}, [a, b, c]);

	assert.deepEqual(getOrderedSteps(slide), [b, a, c]);
});

test('router parseHash and formatHash handle coords and named IDs', () => {
	assert.deepEqual(parseHash('#/2/1'), { type: 'coords', h: 2, v: 1 });
	assert.deepEqual(parseHash('#/intro'), { type: 'id', id: 'intro' });
	assert.equal(formatHash(2, 0), '#/2');
	assert.equal(formatHash(2, 1), '#/2/1');
	assert.equal(formatHash(2, 1, 'deep-dive'), '#/deep-dive');
});
