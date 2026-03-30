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
		<span style="color: var(--muted); font-size: 0.9rem;">${escapeHtml(user.github_username)}</span>
		<a href="/dashboard" class="btn btn-secondary">Dashboard</a>
		<a href="/logout" style="color: var(--muted); font-size: 0.9rem;">Log out</a>
	`;
}

export function dashboardPage(user: User, pages: Page[], pageCount: number): string {
	const canCreate = pageCount < MAX_PAGES;

	const pageRows = pages.length > 0
		? pages.map(p => pageRow(p)).join('')
		: '<p style="color: var(--muted); text-align: center; padding: 2rem;">No disclaimer pages yet. Create your first one.</p>';

	return layout('Dashboard', `
	<section style="padding: 3rem 2rem;">
		<div class="container">
			<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
				<h1 style="font-size: 1.8rem;">Your Pages</h1>
				<span style="color: var(--muted); font-size: 0.9rem;">${pageCount} / ${MAX_PAGES} used</span>
			</div>

			${pageRows}

			${canCreate ? createForm() : `
				<div class="card" style="text-align: center; margin-top: 1.5rem; color: var(--muted);">
					<p>You've used all ${MAX_PAGES} pages. Choose wisely. Or don't. We're not your parents.</p>
				</div>
			`}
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
	<div class="card" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
		<div>
			<strong>${name}</strong>
			<span style="color: var(--muted); font-size: 0.85rem; margin-left: 0.5rem;">${tone}</span>
			<br>
			<a href="${url}" style="font-size: 0.85rem;">${slug}.atyourownri.sk</a>
		</div>
		<div style="display: flex; gap: 0.5rem;">
			<a href="/dashboard/${page.id}/edit" class="btn btn-ghost" style="font-size: 0.8rem;">Edit</a>
			<form method="POST" action="/dashboard/${page.id}/delete" style="display: inline;"
				onsubmit="return confirm('Delete this disclaimer page?')">
				<button type="submit" class="btn btn-ghost" style="font-size: 0.8rem; color: var(--accent);">Delete</button>
			</form>
		</div>
	</div>`;
}

function createForm(): string {
	const clauseCheckboxes = SUGGESTED_CLAUSES
		.map(c => `
			<label style="display: inline-flex; align-items: center; gap: 0.3rem; margin-right: 1rem; margin-bottom: 0.5rem; font-size: 0.9rem;">
				<input type="checkbox" name="clauses" value="${escapeHtml(c)}"> ${escapeHtml(c)}
			</label>`)
		.join('');

	return `
	<div class="card" style="margin-top: 2rem;">
		<h2 style="font-size: 1.3rem; margin-bottom: 1.5rem;">New Disclaimer Page</h2>
		<form method="POST" action="/dashboard/create">
			<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
				<div>
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">Slug</label>
					<input name="slug" type="text" required placeholder="my-thing"
						pattern="[a-z0-9][a-z0-9-]*[a-z0-9]"
						title="Lowercase letters, numbers, and hyphens"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
					<span style="font-size: 0.75rem; color: var(--muted);">{slug}.atyourownri.sk</span>
				</div>
				<div>
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">Name</label>
					<input name="name" type="text" required placeholder="My Thing"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>
			</div>

			<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
				<div>
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">Tone</label>
					<select name="tone"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
						<option value="deadpan">Deadpan</option>
						<option value="legalese">Legalese</option>
					</select>
				</div>
				<div>
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
						Action verb
					</label>
					<input name="verb" type="text" value="use" placeholder="use / read / consume / deploy"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>
			</div>

			<div style="margin-bottom: 1rem;">
				<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
					Tagline <span style="color: var(--muted); font-weight: 400;">(optional)</span>
				</label>
				<input name="tagline" type="text" placeholder="A short description of your thing"
					style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
			</div>

			<div style="margin-bottom: 1rem;">
				<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
					URL <span style="color: var(--muted); font-weight: 400;">(optional, links back to your thing)</span>
				</label>
				<input name="url" type="url" placeholder="https://..."
					style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
			</div>

			<div style="margin-bottom: 1.5rem;">
				<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.5rem;">
					Risk clauses
				</label>
				<div style="display: flex; flex-wrap: wrap;">
					${clauseCheckboxes}
				</div>
				<div style="margin-top: 0.5rem;">
					<input name="custom_clause" type="text" placeholder="Add a custom clause"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>
			</div>

			<button type="submit" class="btn btn-primary">Create Disclaimer Page</button>
		</form>
	</div>`;
}

export function editPage(user: User, page: Page): string {
	const clauses = parseClauses(page.clauses);

	const clauseCheckboxes = SUGGESTED_CLAUSES
		.map(c => {
			const checked = clauses.includes(c) ? 'checked' : '';
			return `
			<label style="display: inline-flex; align-items: center; gap: 0.3rem; margin-right: 1rem; margin-bottom: 0.5rem; font-size: 0.9rem;">
				<input type="checkbox" name="clauses" value="${escapeHtml(c)}" ${checked}> ${escapeHtml(c)}
			</label>`;
		})
		.join('');

	// Custom clauses that aren't in the suggested list
	const customClauses = clauses.filter(c => !SUGGESTED_CLAUSES.includes(c));

	return layout(`Edit ${page.name}`, `
	<section style="padding: 3rem 2rem;">
		<div class="container" style="max-width: 700px;">
			<h1 style="font-size: 1.8rem; margin-bottom: 1.5rem;">Edit: ${escapeHtml(page.name)}</h1>
			<form method="POST" action="/dashboard/${page.id}/edit" class="card">
				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
					<div>
						<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">Name</label>
						<input name="name" type="text" required value="${escapeHtml(page.name)}"
							style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
					</div>
					<div>
						<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">Tone</label>
						<select name="tone"
							style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
							<option value="deadpan" ${page.tone === 'deadpan' ? 'selected' : ''}>Deadpan</option>
							<option value="legalese" ${page.tone === 'legalese' ? 'selected' : ''}>Legalese</option>
						</select>
					</div>
				</div>

				<div style="margin-bottom: 1rem;">
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
						Action verb
					</label>
					<input name="verb" type="text" value="${escapeHtml(page.verb)}"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>

				<div style="margin-bottom: 1rem;">
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">
						Tagline
					</label>
					<input name="tagline" type="text" value="${escapeHtml(page.tagline ?? '')}"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>

				<div style="margin-bottom: 1rem;">
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem;">URL</label>
					<input name="url" type="url" value="${escapeHtml(page.url ?? '')}"
						style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
				</div>

				<div style="margin-bottom: 1.5rem;">
					<label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.5rem;">
						Risk clauses
					</label>
					<div style="display: flex; flex-wrap: wrap;">
						${clauseCheckboxes}
					</div>
					<div style="margin-top: 0.5rem;">
						<input name="custom_clause" type="text" placeholder="Add a custom clause"
							value="${escapeHtml(customClauses.join(', '))}"
							style="width: 100%; padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); font-size: 0.9rem;">
					</div>
				</div>

				<div style="display: flex; gap: 0.5rem;">
					<button type="submit" class="btn btn-primary">Save Changes</button>
					<a href="/dashboard" class="btn btn-ghost">Cancel</a>
				</div>
			</form>
		</div>
	</section>
	`, { navHtml: authedNav(user) });
}
