import { layout, escapeHtml } from './layout';
import type { Page, User } from '../db/queries';
import { parseClauses } from '../db/queries';
import { MAX_PAGES } from '../env';

const SUGGESTED_CLAUSES = [
	'emotional damage',
	'existential dread',
	'bad vibes',
	'loss of productivity',
	'sudden opinions',
	'mild confusion',
	'involuntary snorting',
	'regret',
	'enlightenment (unlikely)',
	'financial ruin (also unlikely)',
];

function authedNav(user: User): string {
	return `
		<span class="text-muted text-sm">${escapeHtml(user.github_username)}</span>
		<a href="/dashboard" class="btn btn-secondary">Dashboard</a>
		<a href="/logout" class="text-muted text-sm">Log out</a>
	`;
}

// --- Dashboard list ---

export function dashboardPage(user: User, pages: Page[], pageCount: number): string {
	const canCreate = pageCount < MAX_PAGES;

	const pageRows = pages.length > 0
		? pages.map(p => pageRow(p)).join('')
		: '<p class="text-muted text-center" style="padding: 2rem;">No disclaimer pages yet.</p>';

	return layout('Dashboard', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<div class="mb-6" style="display: flex; justify-content: space-between; align-items: center;">
				<h1 style="font-size: 1.8rem;">Your Pages</h1>
				<div style="display: flex; align-items: center; gap: 1rem;">
					<span class="text-muted text-sm">${pageCount} / ${MAX_PAGES}</span>
					${canCreate ? '<a href="/dashboard/new" class="btn btn-primary">New Page</a>' : ''}
				</div>
			</div>
			${pageRows}
		</div>
	</section>
	`, { navHtml: authedNav(user) });
}

function pageRow(page: Page): string {
	const name = escapeHtml(page.name);
	const slug = escapeHtml(page.slug);
	const tone = escapeHtml(page.tone);
	const url = `https://${slug}.atyourownri.sk`;

	return `
	<div class="card mb-4" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
		<div>
			<strong>${name}</strong>
			<span class="text-muted text-xs" style="margin-left: 0.5rem;">${tone}</span>
			<br>
			<a href="${url}" class="text-xs">${slug}.atyourownri.sk</a>
		</div>
		<div style="display: flex; gap: 0.5rem;">
			<a href="/dashboard/${page.id}/edit" class="btn btn-ghost text-xxs">Edit</a>
			<form method="POST" action="/dashboard/${page.id}/delete" style="display: inline;"
				onsubmit="return confirm('Delete this disclaimer page?')">
				<button type="submit" class="btn btn-ghost text-xxs text-accent">Delete</button>
			</form>
		</div>
	</div>`;
}

// --- Create / Edit pages (shared form + preview layout) ---

export function createPage(user: User): string {
	return layout('New Page', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<h1 style="font-size: 1.8rem;" class="mb-6">New Disclaimer Page</h1>
			<div class="form-preview">
				<div>
					${pageForm('create-form', '/dashboard/create', {})}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>
	</section>
	${formErrorScript('create-form')}
	${previewScript('create-form', 'preview')}
	`, { navHtml: authedNav(user) });
}

export function editPage(user: User, page: Page): string {
	return layout(`Edit ${page.name}`, `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<h1 style="font-size: 1.8rem;" class="mb-6">Edit: ${escapeHtml(page.name)}</h1>
			<div class="form-preview">
				<div>
					${pageForm('edit-form', `/dashboard/${page.id}/edit`, page)}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>
	</section>
	${formErrorScript('edit-form')}
	${previewScript('edit-form', 'preview')}
	`, { navHtml: authedNav(user) });
}

// Unified form for both create and edit — page fields are pre-filled when editing
function pageForm(formId: string, action: string, page: Partial<Page>): string {
	const isNew = !page.id;
	const clauses = page.clauses ? parseClauses(page.clauses) : [];
	const customClauses = clauses.filter(c => !SUGGESTED_CLAUSES.includes(c));

	const clauseCheckboxes = SUGGESTED_CLAUSES
		.map(c => {
			const checked = clauses.includes(c) ? 'checked' : '';
			return `
			<label class="clause-option">
				<input type="checkbox" name="clauses" value="${escapeHtml(c)}" ${checked}> ${escapeHtml(c)}
			</label>`;
		})
		.join('');

	// Slug field only on create — can't change after creation
	const slugField = isNew ? `
		<div>
			<label class="label">Slug</label>
			<input name="slug" type="text" required placeholder="my-thing"
				pattern="[a-z0-9][a-z0-9-]*[a-z0-9]"
				title="Lowercase letters, numbers, and hyphens"
				class="input"
				oninput="this.nextElementSibling.textContent = (this.value || '{slug}') + '.atyourownri.sk'">
			<span class="text-muted" style="font-size: 0.75rem;">{slug}.atyourownri.sk</span>
			<span class="field-error" data-for="slug"></span>
		</div>` : '';

	return `
	<form id="${formId}" method="POST" action="${action}" class="card">
		${isNew ? `
		<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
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

		<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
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

		<div class="mb-6">
			<label class="label" style="margin-bottom: 0.5rem;">Risk clauses</label>
			<div style="display: flex; flex-wrap: wrap;">
				${clauseCheckboxes}
			</div>
			<div style="margin-top: 0.5rem;">
				<input name="custom_clause" type="text" placeholder="Add a custom clause"
					value="${escapeHtml(customClauses.join(', '))}" class="input">
			</div>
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
