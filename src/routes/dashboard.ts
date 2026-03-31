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

type SlugCategory = 'infra' | 'route' | 'admin' | 'brand' | 'profanity';

// Pool of rejection messages per category — one is picked at random
const CATEGORY_MESSAGES: Record<SlugCategory, string[]> = {
	infra: [
		"That subdomain is busy doing actual infrastructure work. It can't take on a side gig.",
		'That one keeps the internet running. Or at least our corner of it.',
		"Reserved for infrastructure. It's not glamorous, but someone has to do it.",
		"That slug is load-bearing. We can't move it.",
	],
	route: [
		'That one is already a page on this very website. It has a job.',
		"We're already using that one. It has a mortgage and everything.",
		'That slug works here. You cannot disclaim an employee.',
		"That's a page on our site. Giving it to you would create a scheduling conflict.",
	],
	admin: [
		'That slug sounds important. It is not available for disclaimers.',
		"That one is reserved for administrative purposes. We don't have any, but we like to be prepared.",
		'Reserved. Not because we use it, but because someone might, someday, in theory.',
		"That slug has clearance you don't.",
	],
	brand: [
		"We're flattered, but that one's ours.",
		'That slug is part of our brand identity, such as it is.',
		"We need that one. For reasons. Don't worry about it.",
	],
	profanity: [
		'No.',
		"Let's not.",
		'Denied.',
		'That slug is not available. You know why.',
		"We checked with HR. We don't have HR, but if we did, they'd say no.",
		'Our content policy is short: not that.',
		"That's a no from us.",
	],
};

// Specific slugs that earn their own response
const SLUG_MESSAGES: Record<string, string> = {
	'admin': "Nice try. Every bot on the internet is also looking for /admin. You're in crowded company.",
	'warranty': 'Absolutely not. The irony would collapse into a singularity.',
	'disclaimer': 'A disclaimer for a disclaimer? We admire the recursion, but no.',
	'atyourownrisk': "That's literally us. You can't disclaim us on our own platform. That's a paradox we're not equipped to handle.",
	'login': "If we let you have this, nobody could log in. Including you.",
	'dashboard': 'Then where would you go to manage it? Exactly.',
	'status': 'This is where we pretend to monitor things. It stays.',
	'blog': 'Our blog has one post. It deserves its subdomain.',
	'support': "We don't offer support. Making a page about it would just raise expectations.",
	'billing': 'There is no billing. There has never been billing. This slug is a monument to that fact.',
	'pricing': "Our pricing page already says $0 in several creative ways. We can't let you outdo it.",
	'postmaster': 'The postmaster is busy not reading emails at no@atyourownri.sk.',
};

const RESERVED_SLUGS: Record<string, SlugCategory> = {
	// Infrastructure / DNS
	'www': 'infra', 'api': 'infra', 'app': 'infra', 'mail': 'infra', 'smtp': 'infra',
	'ftp': 'infra', 'ns1': 'infra', 'ns2': 'infra', 'ns3': 'infra', 'ns4': 'infra',
	'pop': 'infra', 'imap': 'infra', 'mx': 'infra', 'cdn': 'infra', 'assets': 'infra',
	'static': 'infra', 'media': 'infra',
	// Site routes
	'login': 'route', 'logout': 'route', 'auth': 'route', 'dashboard': 'route', 'og': 'route',
	'pricing': 'route', 'terms': 'route', 'privacy': 'route', 'cookies': 'route',
	'changelog': 'route', 'status': 'route', 'case-study': 'route', 'blog': 'route',
	// Administrative
	'admin': 'admin', 'help': 'admin', 'support': 'admin', 'abuse': 'admin', 'billing': 'admin',
	'settings': 'admin', 'account': 'admin', 'root': 'admin', 'postmaster': 'admin',
	// Brand / meta
	'atyourownrisk': 'brand', 'disclaimer': 'brand', 'warranty': 'brand',
	// Profanity / slurs
	'ass': 'profanity', 'asshole': 'profanity', 'bastard': 'profanity', 'bitch': 'profanity',
	'bollocks': 'profanity', 'cock': 'profanity', 'cunt': 'profanity', 'damn': 'profanity',
	'dick': 'profanity', 'dildo': 'profanity', 'fuck': 'profanity', 'motherfucker': 'profanity',
	'nigger': 'profanity', 'nigga': 'profanity', 'piss': 'profanity', 'prick': 'profanity',
	'pussy': 'profanity', 'shit': 'profanity', 'slut': 'profanity', 'twat': 'profanity',
	'wanker': 'profanity', 'whore': 'profanity', 'retard': 'profanity', 'fag': 'profanity',
	'faggot': 'profanity', 'tranny': 'profanity', 'kike': 'profanity', 'spic': 'profanity',
	'chink': 'profanity', 'gook': 'profanity',
};

/** Returns a rejection message if the slug is reserved, or undefined if it's available. */
function reservedSlugMessage(slug: string): string | undefined {
	const category = RESERVED_SLUGS[slug];
	if (!category) return undefined;
	if (SLUG_MESSAGES[slug]) return SLUG_MESSAGES[slug];
	const pool = CATEGORY_MESSAGES[category];
	return pool[Math.floor(Math.random() * pool.length)];
}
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
	const rejection = reservedSlugMessage(slug);
	if (rejection) return errorJson({ slug: rejection });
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
