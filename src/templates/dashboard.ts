import { layout, escapeHtml } from './layout';
import type { Page, User } from '../db/queries';
import { parseClauses } from '../db/queries';
import { MAX_PAGES, MAX_CLAUSES } from '../env';

// Rotating dashboard greetings — dry SaaS-parody personalization
const GREETINGS = [
	(u: string) => `Welcome back, ${u}. Your disclaimers missed you. They have no feelings, but still.`,
	(u: string) => `Good news, ${u}. Nothing has gone wrong. That we know of.`,
	(u: string) => `${u}. Valued customer. Top 100% of users.`,
	(u: string) => `Account status: active. Enthusiasm status: unclear. Welcome, ${u}.`,
	(u: string) => `Welcome, ${u}. Your legal exposure remains exactly where you left it.`,
	(u: string) => `${u}. Back again. We're not tracking that. But we noticed.`,
	(u: string) => `Hello, ${u}. Your satisfaction is important to us. This message is not.`,
	(u: string) => `${u}. Active subscriber. Revenue generated: $0. Relationship status: complicated.`,
	(u: string) => `Welcome, ${u}. All systems nominal. All disclaimers operational. All warranties void.`,
	(u: string) => `${u} has entered the building. The building accepts no liability.`,
];

// Pick a greeting based on username + day — stable within a day, varies across days
function greeting(username: string): string {
	const day = Math.floor(Date.now() / 86_400_000);
	let hash = day;
	for (let i = 0; i < username.length; i++) hash = ((hash << 5) - hash + username.charCodeAt(i)) | 0;
	const index = ((hash % GREETINGS.length) + GREETINGS.length) % GREETINGS.length;
	return GREETINGS[index](`@${escapeHtml(username)}`);
}

const SUGGESTED_CLAUSES = [
	// Emotional / psychological
	'You may experience emotional damage.',
	'Existential dread is a known side effect.',
	'Side effects include opinions.',
	'Mild confusion is expected.',
	'Involuntary snorting may occur.',
	'May cause involuntary sighing.',
	'Not responsible for sudden clarity.',
	'You may develop a false sense of competence.',
	'Prolonged exposure may cause introspection.',
	'May trigger unsolicited advice from bystanders.',
	'Feelings of déjà vu are not a bug.',
	'You may feel personally attacked. This is unintentional but also not our problem.',
	'A vague sense of unease is normal.',
	// Warranty / liability
	'Bad vibes are not covered under warranty.',
	'No refunds on emotional investment.',
	'This is not covered by insurance. We checked.',
	'Liability is limited to the amount of sympathy available, which is zero.',
	'We accept no responsibility for what happens next.',
	'All sales are final. There were no sales.',
	'The warranty expired before you got here.',
	// Outcomes / consequences
	'You will regret this.',
	'Loss of productivity is virtually guaranteed.',
	'Results may include results.',
	'Past performance does not predict future disappointment.',
	'Enlightenment is unlikely.',
	'Financial ruin is also unlikely.',
	'Success is not guaranteed, implied, or frankly expected.',
	'Outcomes may vary. So may your patience.',
	'What happens next is between you and the universe.',
	'Any resemblance to a good idea is coincidental.',
	'Things may get worse before they get worse.',
	// Instructions / warnings
	'Do not operate heavy machinery while reading this.',
	'Your mileage will not vary. There is no mileage.',
	'Void where prohibited, which is nowhere.',
	'Do not attempt to understand this on an empty stomach.',
	'Keep out of reach of people who take things literally.',
	'Consult no one before proceeding.',
	'Read the documentation. There is no documentation.',
	'Do not look directly at the source code.',
	// Absurd / existential
	'By reading this, you have already agreed.',
	'This clause is here for decorative purposes only.',
	'The fine print is the same size as the regular print.',
	'This disclaimer may contain traces of other disclaimers.',
	'Objects in disclaimer are closer than they appear.',
	'No animals were harmed. Plants are a different story.',
	'The cake is also provided at your own risk.',
	'Time spent here is non-refundable. Time is always non-refundable.',
	'Your soul is not required, but it does speed up onboarding.',
	'If you understood this, please explain it to us.',
	'This sentence is false. So is this disclaimer.',
];

function authedNav(user: User): string {
	return `
		<span class="text-muted text-sm">${escapeHtml(user.github_username)}</span>
		<a href="/dashboard" class="btn btn-secondary">Dashboard</a>
		<a href="/logout" class="text-muted text-sm">Log out</a>
	`;
}

// --- Dashboard list ---

export function dashboardPage(user: User, pages: Page[], pageCount: number, host: string): string {
	const canCreate = pageCount < MAX_PAGES;

	const pageRows = pages.length > 0
		? pages.map(p => pageRow(p, host)).join('')
		: '<p class="text-muted text-center" style="padding: 2rem;">No disclaimer pages yet.</p>';

	return layout('Dashboard', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<p class="text-muted text-sm" style="margin-bottom: 1.5rem; font-style: italic;">
				${greeting(user.github_username)}
			</p>
			<div class="dashboard-header mb-6" style="display: flex; justify-content: space-between; align-items: center;">
				<h1 style="font-size: 1.8rem;">Your Pages</h1>
				<div style="display: flex; align-items: center; gap: 1rem;">
					<span class="text-muted text-sm">${pageCount} / ${MAX_PAGES}</span>
					${canCreate ? '<a href="/dashboard/new" class="btn btn-primary">New Page</a>' : ''}
					<button id="upgrade-btn" class="btn btn-ghost text-xs">Upgrade</button>
				</div>
			</div>
			${pageRows}
			${upgradeReveal()}
		</div>
	</section>
	`, { navHtml: authedNav(user), host });
}

function pageRow(page: Page, host: string): string {
	const name = escapeHtml(page.name);
	const slug = escapeHtml(page.slug);
	const tone = escapeHtml(page.tone);
	const url = `https://${slug}.${host}`;

	return `
	<div class="card mb-4" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
		<div>
			<strong>${name}</strong>
			<span class="text-muted text-xs" style="margin-left: 0.5rem;">${tone}</span>
			<br>
			<a href="${url}" class="text-xs">${slug}.${host}</a>
		</div>
		<div style="display: flex; gap: 0.5rem; align-items: center;">
			<a href="/dashboard/${page.id}/edit" class="btn btn-ghost text-xxs">Edit</a>
			<form method="POST" action="/dashboard/${page.id}/delete" style="margin: 0;"
				onsubmit="return confirm('Delete this disclaimer page?')">
				<button type="submit" class="btn btn-ghost text-xxs text-accent">Delete</button>
			</form>
		</div>
	</div>`;
}

function upgradeReveal(): string {
	return `
	<div id="upgrade-reveal" class="card text-center" style="display: none; margin-top: 1.5rem;">
		<p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem;">
			Thank you for your interest in upgrading.
		</p>
		<p class="text-muted text-sm" style="max-width: 480px; margin: 0 auto 0.75rem;">
			Unfortunately, upgrading requires a payment system, which we do not have.
			We looked into it. It seemed hard. We decided to write this message instead.
		</p>
		<p class="text-muted text-sm" style="max-width: 480px; margin: 0 auto 1rem;">
			Your ${MAX_PAGES} pages are all you get. Use them wisely. Or don't.
			We are not in a position to stop you either way.
		</p>
		<a href="/pricing" class="btn btn-ghost text-xs">View Pricing Anyway</a>
	</div>
	<script>
	(function() {
		var btn = document.getElementById('upgrade-btn');
		var reveal = document.getElementById('upgrade-reveal');
		if (!btn || !reveal) return;
		btn.addEventListener('click', function() {
			reveal.style.display = 'block';
			btn.textContent = 'Upgraded \\u2713';
			btn.disabled = true;
			btn.className = 'btn btn-disabled';
		});
	})();
	</script>`;
}

// --- Create / Edit pages (shared form + preview layout) ---

export function createPage(user: User, host: string): string {
	return layout('New Page', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<h1 style="font-size: 1.8rem;" class="mb-6">New Disclaimer Page</h1>
			<div class="form-preview">
				<div>
					${pageForm('create-form', '/dashboard/create', {}, host)}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>
	</section>
	${formErrorScript('create-form')}
	${clauseScript('create-form')}
	${previewScript('create-form', 'preview')}
	`, { navHtml: authedNav(user), host });
}

export function editPage(user: User, page: Page, host: string): string {
	return layout(`Edit ${page.name}`, `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<div style="display: flex; justify-content: space-between; align-items: center;" class="mb-6">
				<h1 style="font-size: 1.8rem;">Edit: ${escapeHtml(page.name)}</h1>
				<a href="https://${escapeHtml(page.slug)}.${host}" class="btn btn-ghost text-xs" target="_blank">
					Open Page &rarr;
				</a>
			</div>
			<div class="form-preview">
				<div>
					${pageForm('edit-form', `/dashboard/${page.id}/edit`, page, host)}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>
	</section>
	${formErrorScript('edit-form')}
	${clauseScript('edit-form')}
	${previewScript('edit-form', 'preview')}
	`, { navHtml: authedNav(user), host });
}

// Unified form for both create and edit — page fields are pre-filled when editing
function pageForm(formId: string, action: string, page: Partial<Page>, host: string): string {
	const isNew = !page.id;
	const clauses = page.clauses ? parseClauses(page.clauses) : [];

	// Slug field only on create — can't change after creation
	const slugField = isNew ? `
		<div>
			<label class="label">Slug</label>
			<input name="slug" type="text" required placeholder="my-thing"
				pattern="[a-z0-9][a-z0-9-]*[a-z0-9]"
				title="Lowercase letters, numbers, and hyphens"
				class="input"
				oninput="this.nextElementSibling.textContent = (this.value || '{slug}') + '.${host}'">
			<span class="text-muted" style="font-size: 0.75rem;">{slug}.${host}</span>
			<span class="field-error" data-for="slug"></span>
		</div>` : '';

	// Render clause slots — one per existing clause, rest hidden
	const clauseSlots = Array.from({ length: MAX_CLAUSES }, (_, i) => {
		const value = clauses[i] ?? '';
		const hidden = !value && (isNew ? i > 0 : i >= clauses.length);
		return `
			<div class="clause-slot" style="display: ${hidden ? 'none' : 'flex'}; gap: 0.5rem; margin-bottom: 0.5rem;">
				<div class="clause-combo">
					<input name="clauses" type="text" value="${escapeHtml(value)}"
						class="input" autocomplete="off">
					<div class="clause-dropdown"></div>
				</div>
				<button type="button" class="btn btn-ghost text-accent clause-remove" style="padding: 0.4rem 0.5rem; line-height: 1; font-size: 0.85rem;">&times;</button>
			</div>`;
	}).join('');

	return `
	<form id="${formId}" method="POST" action="${action}" class="card">

		${isNew ? `
		<div class="mb-4 form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
			${slugField}
			<div>
				<label class="label">Name</label>
				<input name="name" type="text" required placeholder="My Thing"
					value="${escapeHtml(page.name ?? '')}" class="input">
				<span class="field-error" data-for="name"></span>
			</div>
		</div>` : `
		<div class="mb-4">
			<label class="label">Name</label>
			<input name="name" type="text" required
				value="${escapeHtml(page.name ?? '')}" class="input">
		</div>`}

		<div class="mb-4 form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
			<div>
				<label class="label">Tone</label>
				<select name="tone" class="input">
					<option value="deadpan" ${page.tone === 'deadpan' ? 'selected' : ''}>Deadpan</option>
					<option value="legalese" ${page.tone === 'legalese' ? 'selected' : ''}>Legalese</option>
				</select>
			</div>
			<div>
				<label class="label">Action verb</label>
				<input name="verb" type="text" value="${escapeHtml(page.verb ?? 'use')}"
					placeholder="use / read / consume / deploy" class="input">
			</div>
		</div>

		<div class="mb-4">
			<label class="label">
				Tagline <span class="text-muted" style="font-weight: 400;">(optional)</span>
			</label>
			<input name="tagline" type="text" value="${escapeHtml(page.tagline ?? '')}"
				placeholder="A short description of your thing" class="input">
		</div>

		<div class="mb-4">
			<label class="label">
				URL <span class="text-muted" style="font-weight: 400;">(optional, links back to your thing)</span>
			</label>
			<input name="url" type="url" value="${escapeHtml(page.url ?? '')}"
				placeholder="https://..." class="input">
		</div>

		<div class="mb-4">
			<label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
				<input name="show_author" type="checkbox" value="1" ${page.show_author ? 'checked' : ''}>
				<span class="text-sm">Credit me as author</span>
			</label>
			<p class="text-muted text-xs" style="margin-top: 0.25rem; margin-left: 1.5rem;">
				Display your GitHub username on this page. Fame. Glory. Liability.
			</p>
		</div>

		<div class="mb-6">
			<label class="label" style="margin-bottom: 0.5rem;">
				Risk clauses <span class="text-muted" style="font-weight: 400;">(up to ${MAX_CLAUSES})</span>
			</label>
			<div id="${formId}-clauses">
				${clauseSlots}
			</div>
			<button type="button" id="${formId}-add-clause" class="btn btn-ghost text-xs" style="margin-top: 0.25rem;">
				+ Add clause
			</button>
			<p id="${formId}-clause-limit" class="text-muted text-xs" style="display: none; margin-top: 0.5rem; font-style: italic;">
				${MAX_CLAUSES} clauses. That is the maximum amount of risk we are willing to let you assume. Further grievances may be filed with no one.
			</p>
		</div>

		<div style="display: flex; gap: 0.5rem; align-items: center;">
			<span class="field-error" data-for="_form"></span>
			<div style="margin-left: auto; display: flex; gap: 0.5rem;">
				<button type="submit" class="btn btn-primary">${isNew ? 'Create Page' : 'Save Changes'}</button>
				<a href="/dashboard" class="btn btn-ghost">Cancel</a>
			</div>
		</div>
	</form>`;
}

// --- Client-side scripts ---

// Intercept form submit, post via fetch, flash errors on the relevant fields.
function formErrorScript(formId: string): string {
	return `
	<script>
	(function() {
		var form = document.getElementById('${formId}');
		if (!form) return;

		form.addEventListener('submit', function(e) {
			e.preventDefault();
			form.querySelectorAll('.field-error').forEach(function(el) { el.textContent = ''; });
			form.querySelectorAll('.input-error').forEach(function(el) { el.classList.remove('input-error'); });

			fetch(form.action, {
				method: 'POST',
				body: new FormData(form),
				redirect: 'follow',
			}).then(function(res) {
				if (res.ok) {
					window.location.href = '/dashboard';
					return null;
				}
				return res.json();
			}).then(function(data) {
				if (!data || !data.errors) return;
				var errors = data.errors;

				if (errors._form) {
					var slot = form.querySelector('.field-error[data-for="_form"]');
					if (slot) slot.textContent = errors._form;
				}

				Object.keys(errors).forEach(function(field) {
					if (field === '_form') return;
					var input = form.querySelector('[name="' + field + '"]');
					if (!input) return;
					input.classList.add('input-error');

					var slot = form.querySelector('.field-error[data-for="' + field + '"]');
					if (slot) slot.textContent = errors[field];

					input.addEventListener('input', function handler() {
						input.classList.remove('input-error');
						if (slot) slot.textContent = '';
						input.removeEventListener('input', handler);
					});
				});
			});
		});
	})();
	</script>`;
}

function previewScript(formId: string, iframeId: string): string {
	return `
	<script>
	(function() {
		var form = document.getElementById('${formId}');
		var iframe = document.getElementById('${iframeId}');
		if (!form || !iframe) return;

		var timer;
		function update() {
			fetch('/dashboard/preview', { method: 'POST', body: new FormData(form) })
				.then(function(res) { return res.text(); })
				.then(function(html) { iframe.srcdoc = html; });
		}

		form.addEventListener('input', function() {
			clearTimeout(timer);
			timer = setTimeout(update, 400);
		});
		form.addEventListener('change', function() {
			clearTimeout(timer);
			timer = setTimeout(update, 400);
		});

		update();
	})();
	</script>`;
}

function clauseScript(formId: string): string {
	// Emit suggestions as a JS array for the combobox
	const suggestionsJson = JSON.stringify(SUGGESTED_CLAUSES);

	return `
	<script>
	(function() {
		var max = ${MAX_CLAUSES};
		var suggestions = ${suggestionsJson};
		var container = document.getElementById('${formId}-clauses');
		var addBtn = document.getElementById('${formId}-add-clause');
		var limitMsg = document.getElementById('${formId}-clause-limit');
		if (!container || !addBtn) return;

		var placeholders = [
			'Type your own risk here.',
			'Describe a peril, any peril.',
			'What could possibly go wrong?',
			'Insert grievance here.',
			'Your anxiety goes here.',
		];
		var usedPlaceholders = [];

		var focusPrompts = [
			'Type or pick from the list.',
			'Choose a risk, or write your own.',
			'Select or improvise.',
			'Pick one, or make one up.',
			'Browse, or go rogue.',
		];
		var usedFocusPrompts = [];

		function pickFrom(pool, used) {
			var available = pool.filter(function(p) { return used.indexOf(p) === -1; });
			if (available.length === 0) { used.length = 0; available = pool; }
			var pick = available[Math.floor(Math.random() * available.length)];
			used.push(pick);
			return pick;
		}

		function pickPlaceholder() { return pickFrom(placeholders, usedPlaceholders); }
		function pickFocusPrompt() { return pickFrom(focusPrompts, usedFocusPrompts); }

		var slots = container.querySelectorAll('.clause-slot');

		function countVisible() {
			var n = 0;
			slots.forEach(function(s) { if (s.style.display !== 'none') n++; });
			return n;
		}

		function updateUI() {
			var visible = countVisible();
			var allShown = visible >= max;
			if (limitMsg) limitMsg.style.display = allShown ? '' : 'none';
			// Button stays visible — but changes behavior at max
			if (!allShown) {
				addBtn.textContent = '+ Add clause';
				addBtn.className = 'btn btn-ghost text-xs';
			}
		}

		var overclicks = 0;
		var escalation = [
			'We said ' + max + '.',
			'Still ' + max + '.',
			'Clicking won\\u2019t help.',
			'We admire the persistence.',
			'The button does nothing now.',
			'It never did, really.',
			'You\\u2019re still here?',
			'Fine. Click all you want.',
			'We\\u2019re not judging.',
			'We\\u2019re judging a little.',
			'Ok we\\u2019re done.',
		];

		// Build dropdown items, filtering by query and excluding already-used values
		function renderDropdown(dropdown, query) {
			var used = [];
			slots.forEach(function(s) {
				if (s.style.display !== 'none') {
					var v = s.querySelector('input').value.trim();
					if (v) used.push(v);
				}
			});

			var q = query.toLowerCase();
			var matches = suggestions.filter(function(s) {
				if (used.indexOf(s) !== -1) return false;
				return !q || s.toLowerCase().indexOf(q) !== -1;
			});

			if (matches.length === 0) {
				dropdown.innerHTML = q
					? '<div class="clause-dropdown-empty">No matches. Keep typing.</div>'
					: '<div class="clause-dropdown-empty">All suggestions in use.</div>';
			} else {
				dropdown.innerHTML = matches.map(function(s) {
					return '<div class="clause-dropdown-item">' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;') + '</div>';
				}).join('');
			}
		}

		function openDropdown(dropdown, input) {
			renderDropdown(dropdown, input.value);
			dropdown.classList.add('open');
		}

		function closeDropdown(dropdown) {
			dropdown.classList.remove('open');
		}

		// Wire up each combobox slot
		slots.forEach(function(slot) {
			var input = slot.querySelector('input');
			var dropdown = slot.querySelector('.clause-dropdown');
			var clearBtn = slot.querySelector('.clause-remove');
			var restPlaceholder = pickPlaceholder();
			input.placeholder = restPlaceholder;

			input.addEventListener('focus', function() {
				input.placeholder = pickFocusPrompt();
				openDropdown(dropdown, input);
			});

			input.addEventListener('input', function() {
				openDropdown(dropdown, input);
			});

			// Close on outside click (delayed to allow item click)
			input.addEventListener('blur', function() {
				input.placeholder = restPlaceholder;
				setTimeout(function() { closeDropdown(dropdown); }, 150);
			});

			input.addEventListener('keydown', function(e) {
				if (e.key === 'Escape') closeDropdown(dropdown);

				// Arrow navigation
				var items = dropdown.querySelectorAll('.clause-dropdown-item');
				var active = dropdown.querySelector('.clause-dropdown-item.active');
				var idx = -1;
				if (active) {
					for (var i = 0; i < items.length; i++) {
						if (items[i] === active) { idx = i; break; }
					}
				}

				if (e.key === 'ArrowDown') {
					e.preventDefault();
					if (!dropdown.classList.contains('open')) openDropdown(dropdown, input);
					if (active) active.classList.remove('active');
					idx = (idx + 1) % items.length;
					if (items[idx]) items[idx].classList.add('active');
				} else if (e.key === 'ArrowUp') {
					e.preventDefault();
					if (active) active.classList.remove('active');
					idx = idx <= 0 ? items.length - 1 : idx - 1;
					if (items[idx]) items[idx].classList.add('active');
				} else if (e.key === 'Enter') {
					if (active) {
						e.preventDefault();
						input.value = active.textContent;
						input.dispatchEvent(new Event('input', { bubbles: true }));
						closeDropdown(dropdown);
					}
				}
			});

			// Click to select
			dropdown.addEventListener('mousedown', function(e) {
				var item = e.target.closest('.clause-dropdown-item');
				if (item) {
					e.preventDefault();
					input.value = item.textContent;
					input.dispatchEvent(new Event('input', { bubbles: true }));
					closeDropdown(dropdown);
				}
			});

			clearBtn.addEventListener('click', function() {
				input.value = '';
				input.dispatchEvent(new Event('input', { bubbles: true }));
				slot.style.display = 'none';
				overclicks = 0;
				updateUI();
			});
		});

		var roasts = [
			'This clause exists purely to spite you.',
			'You could have stopped. You didn\\u2019t.',
			'Congratulations. You unlocked nothing.',
			'This input is decorative, like you.',
			'We ran out of clauses. This is filler.',
			'Your persistence has been noted and ignored.',
			'This is the void. It does not clause back.',
			'You won. The prize is this disabled input.',
		];
		var roastIndex = 0;

		addBtn.addEventListener('click', function() {
			// Still have hidden slots — show the next one
			for (var i = 0; i < slots.length; i++) {
				if (slots[i].style.display === 'none') {
					slots[i].style.display = 'flex';
					updateUI();
					return;
				}
			}

			// Escalation phase — button text changes
			if (overclicks < escalation.length) {
				var msg = escalation[overclicks];
				addBtn.textContent = msg;
				addBtn.className = 'btn btn-disabled text-xs';
				overclicks++;
				return;
			}

			// Surrender phase — add disabled roast inputs
			var roast = roastIndex < roasts.length
				? roasts[roastIndex]
				: roasts[roasts.length - 1];
			roastIndex++;

			var row = document.createElement('div');
			row.className = 'clause-slot';
			row.style.cssText = 'display: flex; gap: 0.5rem; margin-bottom: 0.5rem; opacity: 0.5;';
			row.innerHTML =
				'<div class="clause-combo">' +
				'<input type="text" disabled class="input" placeholder="' + roast + '">' +
				'</div>' +
				'<button type="button" class="btn btn-ghost text-accent clause-remove" style="padding: 0.4rem 0.5rem; line-height: 1; font-size: 0.85rem;">&times;</button>';
			row.querySelector('.clause-remove').addEventListener('click', function() {
				row.remove();
			});
			container.appendChild(row);
		});

		updateUI();
	})();
	</script>`;
}
