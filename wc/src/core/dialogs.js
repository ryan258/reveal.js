/**
 * Native <dialog> controllers for Help (?), Jump-to-Slide (G), and Search (Ctrl/Cmd+Shift+F).
 * Uses showModal() for built-in Escape handling, focus trapping, and focus restoration.
 */

const SHORTCUTS = [
	['→ / L', 'Navigate right'],
	['← / H', 'Navigate left'],
	['↓ / J', 'Navigate down (vertical stack)'],
	['↑ / K', 'Navigate up (vertical stack)'],
	['Space / N', 'Next step or slide'],
	['Shift+Space / P', 'Previous step or slide'],
	['O / Esc', 'Toggle overview grid'],
	['G', 'Jump to slide'],
	['Ctrl/Cmd+Shift+F', 'Search slides'],
	['S', 'Open Speaker View'],
	['F', 'Toggle fullscreen'],
	['B / .', 'Pause / blackout screen'],
	['?', 'Toggle keyboard help'],
];

function createDialog(partName, title) {
	const dialog = document.createElement('dialog');
	dialog.setAttribute('part', partName);
	dialog.setAttribute('aria-label', title);

	const head = document.createElement('div');
	head.className = 'dialog-head';

	const heading = document.createElement('h2');
	heading.textContent = title;

	const closeBtn = document.createElement('button');
	closeBtn.type = 'button';
	closeBtn.className = 'dialog-close';
	closeBtn.setAttribute('aria-label', `Close ${title}`);
	closeBtn.textContent = '×';
	closeBtn.addEventListener('click', () => dialog.close());

	head.append(heading, closeBtn);

	const body = document.createElement('div');
	body.className = 'dialog-body';

	dialog.append(head, body);

	// Light-dismiss when clicking the ::backdrop outside the dialog box
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) {
			dialog.close();
		}
	});

	return { dialog, body };
}

export class DeckDialogs {
	constructor(deck, shadowRoot) {
		this.deck = deck;
		this.shadowRoot = shadowRoot;

		// Help dialog
		const help = createDialog('help-dialog', 'Keyboard Shortcuts');
		const table = document.createElement('table');
		table.className = 'shortcut-table';
		for (const [keys, desc] of SHORTCUTS) {
			const tr = document.createElement('tr');
			const tdKey = document.createElement('td');
			const kbd = document.createElement('kbd');
			kbd.textContent = keys;
			tdKey.appendChild(kbd);
			const tdDesc = document.createElement('td');
			tdDesc.textContent = desc;
			tr.append(tdKey, tdDesc);
			table.appendChild(tr);
		}
		help.body.appendChild(table);
		this.helpDialog = help.dialog;

		// Jump-to-slide dialog
		const jump = createDialog('jump-dialog', 'Jump to Slide');
		const jumpForm = document.createElement('form');
		const jumpInput = document.createElement('input');
		jumpInput.type = 'text';
		jumpInput.className = 'dialog-input';
		jumpInput.placeholder = 'Slide index (e.g. 2 or 2/1) or slide id...';
		jumpInput.setAttribute('aria-label', 'Jump to slide');
		jumpForm.appendChild(jumpInput);
		jumpForm.addEventListener('submit', (event) => {
			event.preventDefault();
			const raw = jumpInput.value.trim();
			if (raw) {
				this.deck.jumpTo(raw);
			}
			this.jumpDialog.close();
		});
		jump.body.appendChild(jumpForm);
		this.jumpDialog = jump.dialog;
		this.jumpInput = jumpInput;

		// Search dialog
		const search = createDialog('search-dialog', 'Search Slides');
		const searchInput = document.createElement('input');
		searchInput.type = 'search';
		searchInput.className = 'dialog-input';
		searchInput.placeholder = 'Type to filter slides...';
		searchInput.setAttribute('aria-label', 'Search slides');

		const resultsList = document.createElement('ul');
		resultsList.className = 'search-results';

		searchInput.addEventListener('input', () => {
			this._renderSearchResults(searchInput.value);
		});

		search.body.append(searchInput, resultsList);
		this.searchDialog = search.dialog;
		this.searchInput = searchInput;
		this.searchResults = resultsList;

		shadowRoot.append(this.helpDialog, this.jumpDialog, this.searchDialog);
	}

	hasOpenDialog() {
		return this.helpDialog.open || this.jumpDialog.open || this.searchDialog.open;
	}

	openHelp() {
		if (this.helpDialog.open) {
			this.helpDialog.close();
		} else {
			this.helpDialog.showModal();
		}
	}

	openJump() {
		this.jumpInput.value = '';
		this.jumpDialog.showModal();
		this.jumpInput.focus();
	}

	openSearch() {
		this.searchInput.value = '';
		this._renderSearchResults('');
		this.searchDialog.showModal();
		this.searchInput.focus();
	}

	_renderSearchResults(query) {
		this.searchResults.textContent = '';
		const q = query.trim().toLowerCase();
		const matches = this.deck.getAllSlides().filter((entry) => {
			if (!q) return true;
			const text = `${entry.slide.getTitle()} ${entry.slide.textContent || ''}`.toLowerCase();
			return text.includes(q);
		});

		for (const entry of matches.slice(0, 20)) {
			const li = document.createElement('li');
			const btn = document.createElement('button');
			btn.type = 'button';
			const coord = entry.v > 0 ? `${entry.h + 1}.${entry.v + 1}` : `${entry.h + 1}`;
			btn.textContent = `${coord} — ${entry.slide.getTitle()}`;
			btn.addEventListener('click', () => {
				this.deck.goTo(entry.h, entry.v);
				this.searchDialog.close();
			});
			li.appendChild(btn);
			this.searchResults.appendChild(li);
		}
	}
}
