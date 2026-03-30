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

export function dashboardPage(user: User, pages: Page[], pageCount: number): string {
	const canCreate = pageCount < MAX_PAGES;

	const pageRows = pages.length > 0
		? pages.map(p => pageRow(p)).join('')
		: '<p class="text-muted text-center" style="padding: 2rem;">No disclaimer pages yet. Create your first one.</p>';

	const createTab = canCreate
		? `<button class="tab" data-tab="create">Create New</button>`
		: '';

	const createPanel = canCreate ? `
		<div class="tab-panel" id="tab-create">
			<div class="form-preview">
				<div>
					${createForm()}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="create-preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>` : '';

	return layout('Dashboard', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<div class="tabs">
				<button class="tab active" data-tab="pages">Your Pages</button>
				${createTab}
			</div>

			<div class="tab-panel active" id="tab-pages">
				<div class="mb-4" style="display: flex; justify-content: flex-end;">
					<span class="text-muted text-sm">${pageCount} / ${MAX_PAGES} used</span>
				</div>
				${pageRows}
			</div>

			${createPanel}
		</div>
	</section>
	${tabScript()}
	${canCreate ? previewScript('create-form', 'create-preview') : ''}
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

function createForm(): string {
	const clauseCheckboxes = SUGGESTED_CLAUSES
		.map(c => `
			<label class="clause-option">
				<input type="checkbox" name="clauses" value="${escapeHtml(c)}"> ${escapeHtml(c)}
			</label>`)
		.join('');

	return `
	<div class="card">
		<form id="create-form" method="POST" action="/dashboard/create">
			<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
				<div>
					<label class="label">Slug</label>
					<input name="slug" type="text" required placeholder="my-thing"
						pattern="[a-z0-9][a-z0-9-]*[a-z0-9]"
						title="Lowercase letters, numbers, and hyphens"
						class="input"
						oninput="this.nextElementSibling.textContent = (this.value || '{slug}') + '.atyourownri.sk'">
					<span class="text-muted" style="font-size: 0.75rem;">{slug}.atyourownri.sk</span>
					<span class="field-error" data-for="slug"></span>
				</div>
				<div>
					<label class="label">Name</label>
					<input name="name" type="text" required placeholder="My Thing"
						class="input">
					<span class="field-error" data-for="name"></span>
				</div>
			</div>

			<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
				<div>
					<label class="label">Tone</label>
					<select name="tone" class="input">
						<option value="deadpan">Deadpan</option>
						<option value="legalese">Legalese</option>
					</select>
				</div>
				<div>
					<label class="label">
						Action verb
					</label>
					<input name="verb" type="text" value="use" placeholder="use / read / consume / deploy"
						class="input">
				</div>
			</div>

			<div class="mb-4">
				<label class="label">
					Tagline <span class="text-muted" style="font-weight: 400;">(optional)</span>
				</label>
				<input name="tagline" type="text" placeholder="A short description of your thing"
					class="input">
			</div>

			<div class="mb-4">
				<label class="label">
					URL <span class="text-muted" style="font-weight: 400;">(optional, links back to your thing)</span>
				</label>
				<input name="url" type="url" placeholder="https://..."
					class="input">
			</div>

			<div class="mb-6">
				<label class="label" style="margin-bottom: 0.5rem;">
					Risk clauses
				</label>
				<div style="display: flex; flex-wrap: wrap;">
					${clauseCheckboxes}
				</div>
				<div style="margin-top: 0.5rem;">
					<input name="custom_clause" type="text" placeholder="Add a custom clause"
						class="input">
				</div>
			</div>

			<span class="field-error" data-for="_form"></span>
			<button type="submit" class="btn btn-primary">Create Disclaimer Page</button>
		</form>
	</div>
	${formErrorScript('create-form')}`;
}

export function editPage(user: User, page: Page): string {
	const clauses = parseClauses(page.clauses);

	const clauseCheckboxes = SUGGESTED_CLAUSES
		.map(c => {
			const checked = clauses.includes(c) ? 'checked' : '';
			return `
			<label class="clause-option">
				<input type="checkbox" name="clauses" value="${escapeHtml(c)}" ${checked}> ${escapeHtml(c)}
			</label>`;
		})
		.join('');

	// Custom clauses that aren't in the suggested list
	const customClauses = clauses.filter(c => !SUGGESTED_CLAUSES.includes(c));

	return layout(`Edit ${page.name}`, `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<h1 style="font-size: 1.8rem;" class="mb-6">Edit: ${escapeHtml(page.name)}</h1>
			<div class="form-preview">
				<div>
					<form id="edit-form" method="POST" action="/dashboard/${page.id}/edit" class="card">
				<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
					<div>
						<label class="label">Name</label>
						<input name="name" type="text" required value="${escapeHtml(page.name)}"
							class="input">
					</div>
					<div>
						<label class="label">Tone</label>
						<select name="tone" class="input">
							<option value="deadpan" ${page.tone === 'deadpan' ? 'selected' : ''}>Deadpan</option>
							<option value="legalese" ${page.tone === 'legalese' ? 'selected' : ''}>Legalese</option>
						</select>
					</div>
				</div>

				<div class="mb-4">
					<label class="label">
						Action verb
					</label>
					<input name="verb" type="text" value="${escapeHtml(page.verb)}"
						class="input">
				</div>

				<div class="mb-4">
					<label class="label">
						Tagline
					</label>
					<input name="tagline" type="text" value="${escapeHtml(page.tagline ?? '')}"
						class="input">
				</div>

				<div class="mb-4">
					<label class="label">URL</label>
					<input name="url" type="url" value="${escapeHtml(page.url ?? '')}"
						class="input">
				</div>

				<div class="mb-6">
					<label class="label" style="margin-bottom: 0.5rem;">
						Risk clauses
					</label>
					<div style="display: flex; flex-wrap: wrap;">
						${clauseCheckboxes}
					</div>
					<div style="margin-top: 0.5rem;">
						<input name="custom_clause" type="text" placeholder="Add a custom clause"
							value="${escapeHtml(customClauses.join(', '))}"
							class="input">
					</div>
				</div>

				<div style="display: flex; gap: 0.5rem;">
					<button type="submit" class="btn btn-primary">Save Changes</button>
					<a href="/dashboard" class="btn btn-ghost">Cancel</a>
				</div>
			</form>
					${formErrorScript('edit-form')}
				</div>
				<div class="preview-column">
					<iframe class="preview-frame" id="edit-preview" sandbox="allow-same-origin"></iframe>
				</div>
			</div>
		</div>
	</section>
	${previewScript('edit-form', 'edit-preview')}
	`, { navHtml: authedNav(user) });
}

// Intercept form submit, post via fetch, flash errors on the relevant fields.
function formErrorScript(formId: string): string {
	return `
	<script>
	(function() {
		var form = document.getElementById('${formId}');
		if (!form) return;

		form.addEventListener('submit', function(e) {
			e.preventDefault();
			// Clear previous errors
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

				// Form-level error (not tied to a field)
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

function tabScript(): string {
	return `
	<script>
	(function() {
		var tabs = document.querySelectorAll('.tab');
		var panels = document.querySelectorAll('.tab-panel');
		tabs.forEach(function(btn) {
			btn.addEventListener('click', function() {
				tabs.forEach(function(t) { t.classList.remove('active'); });
				panels.forEach(function(p) { p.classList.remove('active'); });
				btn.classList.add('active');
				var panel = document.getElementById('tab-' + btn.dataset.tab);
				if (panel) panel.classList.add('active');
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
