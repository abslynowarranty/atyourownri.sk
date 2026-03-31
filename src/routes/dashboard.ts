import { Env, MAX_PAGES } from '../env';
import { getUser } from '../auth/session';
import {
	getPagesByUser, countUserPages, createPage, getPageById, updatePage, deletePage,
} from '../db/queries';
import type { Page } from '../db/queries';
import { dashboardPage, createPage as createPageTemplate, editPage } from '../templates/dashboard';
import { deadpanDisclaimer } from '../templates/deadpan';
import { legaleseDisclaimer } from '../templates/legalese';
import { generateOgImage, deleteOgImage } from '../og/generate';

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;
const RESERVED_SLUGS = new Set([
	// Infrastructure / DNS
	'www', 'api', 'app', 'mail', 'smtp', 'ftp', 'ns1', 'ns2', 'ns3', 'ns4', 'pop', 'imap', 'mx',
	'cdn', 'assets', 'static', 'media',
	// Site routes
	'login', 'logout', 'auth', 'dashboard', 'og',
	'pricing', 'terms', 'privacy', 'cookies', 'changelog', 'status', 'case-study', 'blog',
	// Administrative
	'admin', 'help', 'support', 'abuse', 'billing', 'settings', 'account', 'root', 'postmaster',
	// Brand / meta
	'atyourownrisk', 'disclaimer', 'warranty',
	// Profanity / slurs
	'ass', 'asshole', 'bastard', 'bitch', 'bollocks', 'cock', 'cunt', 'damn', 'dick', 'dildo',
	'fuck', 'motherfucker', 'nigger', 'nigga', 'piss', 'prick', 'pussy', 'shit', 'slut', 'twat',
	'wanker', 'whore', 'retard', 'fag', 'faggot', 'tranny', 'kike', 'spic', 'chink', 'gook',
]);
const ALLOWED_URL_SCHEMES = /^https?:\/\//i;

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
		if (path === '/dashboard/preview') return handlePreview(request);
		if (path === '/dashboard/create') return handleCreate(request, env, user.id, origin);

		const editMatch = path.match(/^\/dashboard\/(\d+)\/edit$/);
		if (editMatch) return handleEdit(request, env, user.id, parseInt(editMatch[1]), origin);

		const deleteMatch = path.match(/^\/dashboard\/(\d+)\/delete$/);
		if (deleteMatch) return handleDelete(env, user.id, parseInt(deleteMatch[1]), origin);
	}

	// GET routes
	if (method === 'GET') {
		if (path === '/dashboard/new') {
			const count = await countUserPages(env.DB, user.id);
			if (count >= MAX_PAGES) return redirectDashboard(origin);
			return html(createPageTemplate(user));
		}

		const editMatch = path.match(/^\/dashboard\/(\d+)\/edit$/);
		if (editMatch) {
			const page = await getPageById(env.DB, parseInt(editMatch[1]), user.id);
			if (!page) return redirectDashboard(origin);
			return html(editPage(user, page));
		}

		// GET dashboard (list)
		const pages = await getPagesByUser(env.DB, user.id);
		const count = await countUserPages(env.DB, user.id);
		return html(dashboardPage(user, pages, count));
	}

	return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, POST' } });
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
	const clauses = collectClauses(form);

	// Validation
	const errors: Record<string, string> = {};
	if (!slug || !name) {
		if (!slug) errors.slug = 'Slug is required.';
		if (!name) errors.name = 'Name is required.';
		return errorJson(errors);
	}
	if (!SLUG_PATTERN.test(slug)) return errorJson({ slug: 'Lowercase alphanumeric with hyphens, at least 2 characters.' });
	if (RESERVED_SLUGS.has(slug)) return errorJson({ slug: 'That slug is reserved.' });
	if (url && !ALLOWED_URL_SCHEMES.test(url)) return errorJson({ url: 'URL must start with http:// or https://.' });

	const count = await countUserPages(env.DB, userId);
	if (count >= MAX_PAGES) return errorJson({ _form: `You have reached the maximum of ${MAX_PAGES} pages.` });

	try {
		const page = await createPage(env.DB, userId, {
			slug, name, tone, verb, tagline,
			clauses: clauses.length > 0 ? clauses : undefined,
			url,
		});
		await generateOgImage(page, env.OG_IMAGES);
	} catch (e: unknown) {
		if (e instanceof Error && e.message.includes('UNIQUE')) {
			return errorJson({ slug: 'That slug is already taken.' });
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
	if (url && !ALLOWED_URL_SCHEMES.test(url)) return errorJson({ url: 'URL must start with http:// or https://.' });
	const clauses = collectClauses(form);

	await updatePage(env.DB, pageId, userId, {
		name: name || undefined,
		tone: tone || undefined,
		verb: verb || undefined,
		tagline,
		clauses,
		url,
	});

	// Regenerate OG image with updated content
	const updated = await getPageById(env.DB, pageId, userId);
	if (updated) await generateOgImage(updated, env.OG_IMAGES);

	return redirectDashboard(origin);
}

async function handleDelete(env: Env, userId: number, pageId: number, origin: string): Promise<Response> {
	const page = await getPageById(env.DB, pageId, userId);
	await deletePage(env.DB, pageId, userId);
	if (page) await deleteOgImage(page.slug, env.OG_IMAGES);
	return redirectDashboard(origin);
}

// Render a disclaimer preview from form data — no DB interaction
async function handlePreview(request: Request): Promise<Response> {
	const form = await request.formData();
	const clauses = collectClauses(form);

	const page: Page = {
		id: 0,
		user_id: 0,
		slug: (form.get('slug') as string ?? '').toLowerCase().trim() || 'preview',
		name: (form.get('name') as string ?? '').trim() || 'Untitled',
		tone: (form.get('tone') as string ?? 'deadpan') as Page['tone'],
		verb: (form.get('verb') as string ?? 'use').trim() || 'use',
		tagline: (form.get('tagline') as string ?? '').trim() || null,
		clauses: clauses.length > 0 ? JSON.stringify(clauses) : null,
		url: (form.get('url') as string ?? '').trim() || null,
		created_at: new Date().toISOString(),
		updated_at: new Date().toISOString(),
	};

	const rendered = page.tone === 'legalese'
		? legaleseDisclaimer(page)
		: deadpanDisclaimer(page);

	return html(rendered);
}

function redirectDashboard(origin: string): Response {
	return Response.redirect(`${origin}/dashboard`, 303);
}

// Merge preset clause checkboxes + custom clause inputs into a single list
function collectClauses(form: FormData): string[] {
	const presets = form.getAll('clauses').map(c => String(c));
	const custom = form.getAll('custom_clauses').map(c => String(c).trim()).filter(Boolean);
	return [...presets, ...custom];
}

function errorJson(errors: Record<string, string>): Response {
	return Response.json({ errors }, { status: 400 });
}

function html(body: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: { 'Content-Type': 'text/html; charset=utf-8' },
	});
}
