import { Env, MAX_PAGES } from '../env';
import { getUser } from '../auth/session';
import {
	getPagesByUser, countUserPages, createPage, getPageById, updatePage, deletePage,
} from '../db/queries';
import { dashboardPage, editPage } from '../templates/dashboard';
import { layout } from '../templates/layout';

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;
const RESERVED_SLUGS = new Set(['www', 'api', 'app', 'admin', 'mail', 'smtp', 'ftp', 'ns1', 'ns2']);

export async function handleDashboard(request: Request, env: Env): Promise<Response> {
	const url = new URL(request.url);
	const origin = url.origin;

	const user = await getUser(request, env);
	if (!user) {
		return Response.redirect(`${origin}/login`, 302);
	}

	const path = url.pathname;
	const method = request.method;

	// POST routes
	if (method === 'POST') {
		if (path === '/dashboard/create') return handleCreate(request, env, user.id, origin);

		const editMatch = path.match(/^\/dashboard\/(\d+)\/edit$/);
		if (editMatch) return handleEdit(request, env, user.id, parseInt(editMatch[1]), origin);

		const deleteMatch = path.match(/^\/dashboard\/(\d+)\/delete$/);
		if (deleteMatch) return handleDelete(env, user.id, parseInt(deleteMatch[1]), origin);
	}

	// GET edit page
	if (method === 'GET') {
		const editMatch = path.match(/^\/dashboard\/(\d+)\/edit$/);
		if (editMatch) {
			const page = await getPageById(env.DB, parseInt(editMatch[1]), user.id);
			if (!page) return redirectDashboard(origin);
			return html(editPage(user, page));
		}
	}

	// GET dashboard (list)
	const pages = await getPagesByUser(env.DB, user.id);
	const count = await countUserPages(env.DB, user.id);
	return html(dashboardPage(user, pages, count));
}

async function handleCreate(
	request: Request, env: Env, userId: number, origin: string,
): Promise<Response> {
	const form = await request.formData();
	const slug = (form.get('slug') as string ?? '').toLowerCase().trim();
	const name = (form.get('name') as string ?? '').trim();
	const tone = (form.get('tone') as string) ?? 'deadpan';
	const verb = (form.get('verb') as string ?? 'use').trim();
	const tagline = (form.get('tagline') as string ?? '').trim() || undefined;
	const url = (form.get('url') as string ?? '').trim() || undefined;

	// Collect clauses from checkboxes + custom input
	const clauses = form.getAll('clauses').map(c => String(c));
	const customClause = (form.get('custom_clause') as string ?? '').trim();
	if (customClause) {
		clauses.push(...customClause.split(',').map(c => c.trim()).filter(Boolean));
	}

	// Validation
	if (!slug || !name) return errorRedirect('Slug and name are required.');
	if (!SLUG_PATTERN.test(slug)) return errorRedirect('Slug must be lowercase alphanumeric with hyphens, at least 2 characters.');
	if (RESERVED_SLUGS.has(slug)) return errorRedirect('That slug is reserved.');

	const count = await countUserPages(env.DB, userId);
	if (count >= MAX_PAGES) return errorRedirect(`You have reached the maximum of ${MAX_PAGES} pages.`);

	try {
		await createPage(env.DB, userId, {
			slug, name, tone, verb, tagline,
			clauses: clauses.length > 0 ? clauses : undefined,
			url,
		});
	} catch (e: unknown) {
		if (e instanceof Error && e.message.includes('UNIQUE')) {
			return errorRedirect('That slug is already taken.');
		}
		throw e;
	}

	return redirectDashboard(origin);
}

async function handleEdit(
	request: Request, env: Env, userId: number, pageId: number, origin: string,
): Promise<Response> {
	const page = await getPageById(env.DB, pageId, userId);
	if (!page) return redirectDashboard(origin);

	const form = await request.formData();
	const name = (form.get('name') as string ?? '').trim();
	const tone = (form.get('tone') as string) ?? page.tone;
	const verb = (form.get('verb') as string ?? '').trim();
	const tagline = (form.get('tagline') as string ?? '').trim();
	const url = (form.get('url') as string ?? '').trim();

	const clauses = form.getAll('clauses').map(c => String(c));
	const customClause = (form.get('custom_clause') as string ?? '').trim();
	if (customClause) {
		clauses.push(...customClause.split(',').map(c => c.trim()).filter(Boolean));
	}

	await updatePage(env.DB, pageId, userId, {
		name: name || undefined,
		tone: tone || undefined,
		verb: verb || undefined,
		tagline,
		clauses,
		url,
	});

	return redirectDashboard(origin);
}

async function handleDelete(env: Env, userId: number, pageId: number, origin: string): Promise<Response> {
	await deletePage(env.DB, pageId, userId);
	return redirectDashboard(origin);
}

function redirectDashboard(origin: string): Response {
	return Response.redirect(`${origin}/dashboard`, 303);
}

function errorRedirect(message: string): Response {
	// Simple redirect with error — in a real app we'd use flash messages
	return new Response(
		layout('Error', `
			<section style="text-align: center; padding: 4rem 2rem;">
				<h1 style="font-size: 1.5rem; margin-bottom: 1rem;">Oops</h1>
				<p style="color: var(--muted); margin-bottom: 2rem;">${message}</p>
				<a href="/dashboard" class="btn btn-primary">Back to Dashboard</a>
			</section>
		`),
		{ status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
	);
}

function html(body: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: { 'Content-Type': 'text/html; charset=utf-8' },
	});
}
