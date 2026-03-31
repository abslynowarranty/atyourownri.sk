import { Env } from '../env';
import { getPageWithAuthor } from '../db/queries';
import { deadpanDisclaimer } from '../templates/deadpan';
import { legaleseDisclaimer } from '../templates/legalese';
import { layout, escapeHtml } from '../templates/layout';

export async function handleDisclaimer(_request: Request, env: Env, slug: string, host: string): Promise<Response> {
	const page = await getPageWithAuthor(env.DB, slug);

	if (!page) {
		return new Response(
			layout('Not Found', `
				<section style="text-align: center; padding: 6rem 2rem;">
					<h1 style="font-size: 4rem; font-weight: 800;">404</h1>
					<p style="color: var(--muted); font-size: 1.1rem; margin-top: 0.5rem;">
						No disclaimer exists for <strong>${escapeHtml(slug)}</strong>.<br>
						Which is ironic, because everything should come with one.
					</p>
					<a href="https://${host}" class="btn btn-primary" style="margin-top: 2rem;">
						Create One
					</a>
				</section>
			`, { host }),
			{ status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
		);
	}

	const author = page.show_author ? `@${page.github_username}` : undefined;
	const html = page.tone === 'legalese'
		? legaleseDisclaimer(page, host, author)
		: deadpanDisclaimer(page, host, author);

	return new Response(html, {
		headers: { 'Content-Type': 'text/html; charset=utf-8' },
	});
}
