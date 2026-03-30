import { Env } from '../env';
import { landingPage } from '../templates/landing';
import { pricingPage } from '../templates/pricing';
import { termsPage, privacyPage, cookiePage } from '../templates/legal';
import { layout } from '../templates/layout';

export async function handleRootDomain(_request: Request, _env: Env, path: string): Promise<Response> {
	switch (path) {
		case '/':
			return html(landingPage());
		case '/pricing':
			return html(pricingPage());
		case '/terms':
			return html(termsPage());
		case '/privacy':
			return html(privacyPage());
		case '/cookies':
			return html(cookiePage());
		default:
			return notFound();
	}
}

function html(body: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: { 'Content-Type': 'text/html; charset=utf-8' },
	});
}

function notFound(): Response {
	return html(layout('404', `
		<section style="text-align: center; padding: 6rem 2rem;">
			<h1 style="font-size: 4rem; font-weight: 800;">404</h1>
			<p style="color: var(--muted); font-size: 1.1rem; margin-top: 0.5rem;">
				This page doesn't exist. Use it at your own risk anyway.
			</p>
			<a href="/" class="btn btn-primary" style="margin-top: 2rem;">Go Home</a>
		</section>
	`), 404);
}
