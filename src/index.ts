import { Env } from './env';
import { handleRootDomain } from './routes/landing';
import { handleDashboard } from './routes/dashboard';
import { handleDisclaimer } from './routes/disclaimer';
import { handleLogin, handleCallback, handleLogout } from './auth/github';

const ROOT_DOMAINS = ['atyourownri.sk', 'atyourownrisk.test'];

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		// Normalize the request URL from proxy headers — wrangler dev sees http://localhost:8787
		// but the client connected via https://foo.atyourownrisk.test through Caddy
		request = normalizeProxiedRequest(request);

		const url = new URL(request.url);
		const hostname = url.hostname;
		const host = rootDomain(hostname);

		// Subdomain pages
		const subdomain = extractSubdomain(hostname);
		if (subdomain) {
			return handleDisclaimer(request, env, subdomain, host);
		}

		// Root domain routing
		return routeRootDomain(request, env, url, host);
	},
} satisfies ExportedHandler<Env>;

function extractSubdomain(hostname: string): string | null {
	for (const root of ROOT_DOMAINS) {
		if (hostname === root || hostname === `www.${root}`) {
			return null;
		}
		const suffix = `.${root}`;
		if (hostname.endsWith(suffix)) {
			const sub = hostname.slice(0, -suffix.length);
			if (sub && sub !== 'www') return sub;
		}
	}
	return null;
}

/** Resolve the root domain from a full hostname (strips subdomain prefix). */
function rootDomain(hostname: string): string {
	for (const root of ROOT_DOMAINS) {
		if (hostname === root || hostname === `www.${root}` || hostname.endsWith(`.${root}`)) {
			return root;
		}
	}
	return hostname;
}

function routeRootDomain(request: Request, env: Env, url: URL, host: string): Promise<Response> {
	const path = url.pathname;

	// Auth routes
	if (path === '/login') return handleLogin(request, env, host);
	if (path === '/auth/callback') return handleCallback(request, env, host);
	if (path === '/logout') return handleLogout(request, env);

	// OG image assets
	if (path.startsWith('/og/')) return handleOgImage(env, path);

	// Dashboard routes
	if (path.startsWith('/dashboard')) return handleDashboard(request, env, host);

	// Landing pages
	return handleRootDomain(request, env, path, host);
}

// Rebuild request.url from proxy headers so downstream code sees the real
// origin (e.g. https://foo.atyourownrisk.test) instead of wrangler's http://localhost:8787.
function normalizeProxiedRequest(request: Request): Request {
	const host = request.headers.get('Host');
	if (!host) return request;

	const proto = request.headers.get('X-Forwarded-Proto') ?? 'https';
	const original = new URL(request.url);
	const normalized = new URL(`${proto}://${host}${original.pathname}${original.search}`);

	if (normalized.href === original.href) return request;
	return new Request(normalized.href, request);
}

/** Serve a pre-generated OG image from R2. */
async function handleOgImage(env: Env, path: string): Promise<Response> {
	// path is /og/{slug}.png — extract the key
	const key = path.slice(1); // strip leading slash → "og/{slug}.png"
	const object = await env.OG_IMAGES.get(key);

	if (!object) {
		return new Response('Not Found', { status: 404 });
	}

	return new Response(object.body, {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=86400',
		},
	});
}
