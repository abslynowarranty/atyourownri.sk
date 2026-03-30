import { Env } from './env';
import { handleRootDomain } from './routes/landing';
import { handleDashboard } from './routes/dashboard';
import { handleDisclaimer } from './routes/disclaimer';
import { handleLogin, handleCallback, handleLogout } from './auth/github';

const ROOT_DOMAINS = ['atyourownri.sk', 'atyourownrisk.test'];

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		// DEBUG: remove after verifying proxy headers
		console.log('raw url:', request.url, 'Host:', request.headers.get('Host'), 'XFP:', request.headers.get('X-Forwarded-Proto'));

		// Normalize the request URL from proxy headers — wrangler dev sees http://localhost:8787
		// but the client connected via https://foo.atyourownrisk.test through Caddy
		request = normalizeProxiedRequest(request);

		const url = new URL(request.url);
		const hostname = url.hostname;

		// Subdomain pages
		const subdomain = extractSubdomain(hostname);
		if (subdomain) {
			return handleDisclaimer(request, env, subdomain);
		}

		// Root domain routing
		return routeRootDomain(request, env, url);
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

function routeRootDomain(request: Request, env: Env, url: URL): Promise<Response> {
	const path = url.pathname;

	// Auth routes
	if (path === '/login') return handleLogin(request, env);
	if (path === '/auth/callback') return handleCallback(request, env);
	if (path === '/logout') return handleLogout();

	// Dashboard routes
	if (path.startsWith('/dashboard')) return handleDashboard(request, env);

	// Landing pages
	return handleRootDomain(request, env, path);
}

// Rebuild request.url from proxy headers so downstream code sees the real
// origin (e.g. https://foo.atyourownrisk.test) instead of what wrangler
// rewrites it to. X-Forwarded-Host survives wrangler's route-based Host rewrite.
function normalizeProxiedRequest(request: Request): Request {
	const host = request.headers.get('X-Original-Host') ?? request.headers.get('Host');
	if (!host) return request;

	const proto = request.headers.get('X-Forwarded-Proto') ?? 'https';
	const original = new URL(request.url);
	const normalized = new URL(`${proto}://${host}${original.pathname}${original.search}`);

	if (normalized.href === original.href) return request;
	return new Request(normalized.href, request);
}
