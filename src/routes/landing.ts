import { Env } from '../env';
import { landingPage } from '../templates/landing';
import { pricingPage, demoPage } from '../templates/pricing';
import { termsPage, privacyPage, cookiePage, disclaimerPage } from '../templates/legal';
import { changelogPage } from '../templates/changelog';
import { statusPage } from '../templates/status';
import { caseStudyPage } from '../templates/case-study';
import { blogIndexPage, blogPostPage, clauseAusterityPostPage } from '../templates/blog';
import { supportPage } from '../templates/support';
import { layout } from '../templates/layout';

export async function handleRootDomain(_request: Request, _env: Env, path: string, host: string): Promise<Response> {
	switch (path) {
		case '/':
			return html(landingPage(host));
		case '/pricing':
			return html(pricingPage(host));
		case '/demo':
			return html(demoPage(host));
		case '/terms':
			return html(termsPage(host));
		case '/privacy':
			return html(privacyPage(host));
		case '/cookies':
			return html(cookiePage(host));
		case '/disclaimer':
			return html(disclaimerPage(host));
		case '/changelog':
			return html(changelogPage(host));
		case '/status':
			return html(statusPage(host));
		case '/support':
			return html(supportPage(host));
		case '/case-study':
			return html(caseStudyPage(host));
		case '/blog':
			return html(blogIndexPage(host));
		case '/blog/why-we-raised-zero-dollars':
			return html(blogPostPage(host));
		case '/blog/clause-austerity':
			return html(clauseAusterityPostPage(host));
		default:
			return notFound(host);
	}
}

function html(body: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: { 'Content-Type': 'text/html; charset=utf-8' },
	});
}

function notFound(host: string): Response {
	return html(layout('404', `
		<section style="text-align: center; padding: 6rem 2rem;">
			<h1 style="font-size: 4rem; font-weight: 800;">404</h1>
			<p style="color: var(--muted); font-size: 1.1rem; margin-top: 0.5rem;">
				This page doesn't exist. Use it at your own risk anyway.
			</p>
			<a href="/" class="btn btn-primary" style="margin-top: 2rem;">Go Home</a>
		</section>
	`, { host }), 404);
}
