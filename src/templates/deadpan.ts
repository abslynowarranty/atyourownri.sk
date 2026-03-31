import { escapeHtml } from './layout';
import { Page, parseClauses } from '../db/queries';
import { disclaimerMeta } from './meta';

// Deadpan tone: minimal, dry, lots of whitespace
export function deadpanDisclaimer(page: Page, host: string, author?: string): string {
	const name = escapeHtml(page.name);
	const verb = escapeHtml(page.verb);
	const Verb = verb.charAt(0).toUpperCase() + verb.slice(1);
	const tagline = page.tagline ? escapeHtml(page.tagline) : null;
	const clauses = parseClauses(page.clauses);
	const url = page.url;

	const clauseLines = clauses.length > 0
		? clauses.map(c => `<li>${escapeHtml(c)}</li>`).join('\n\t\t\t\t')
		: `<li>Whatever happens, happens.</li>`;

	return disclaimerShell(page, host, `
		<h1 style="font-size: 2.5rem; font-weight: 800; margin-bottom: 2rem;">
			${Verb} ${name} at your own risk.
		</h1>

		${tagline ? `<p style="font-size: 1rem; margin-bottom: 2rem; color: var(--fg);">${tagline}</p>` : ''}

		<p style="margin-bottom: 1.5rem;">
			By continuing, you acknowledge that:
		</p>

		<ul style="list-style: none; text-align: left; display: inline-block; margin-bottom: 2rem; line-height: 2;">
			<li>${name} is what it is.</li>
			<li>What it is may not be what you think it is.</li>
			<li>That's your problem.</li>
			${clauseLines}
		</ul>

		<p style="margin-bottom: 2rem; color: var(--muted);">
			If something goes wrong, you were here. You read this. That's on you.
		</p>

		${url ? `<p style="margin-bottom: 2rem;"><a href="${escapeHtml(url)}" style="color: var(--accent);">${Verb} ${name} anyway &rarr;</a></p>` : ''}

		${author ? `<p style="font-size: 0.75rem; margin-bottom: 1rem; color: var(--muted);">Disclaimed by <a href="https://github.com/${escapeHtml(author)}" style="color: var(--muted);">@${escapeHtml(author)}</a></p>` : ''}
		<p style="font-size: 0.8rem;">
			<span style="color: var(--muted); font-style: italic;">Provided</span>
			<a href="https://${host}" style="color: #b91c1c; font-weight: 600; text-decoration: none;">${host}</a>
			<span style="color: #b91c1c; font-weight: 800;">!</span>
		</p>
		<p style="font-size: 0.7rem; margin-top: 1rem;">
			<a href="https://${host}/disclaimer#ugc" style="color: var(--muted); text-decoration: none;">disclaimer on this disclaimer</a>
		</p>
	`);
}

function disclaimerShell(page: Page, host: string, body: string): string {
	const title = escapeHtml(page.name);
	const meta = disclaimerMeta(page, host);
	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${title} — at your own risk</title>
	${meta}
	<style>
		*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
		:root {
			--bg: #fafaf9;
			--fg: #1c1917;
			--muted: #78716c;
			--accent: #dc2626;
		}
		body {
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			background: var(--bg);
			color: var(--fg);
			line-height: 1.6;
			min-height: 100vh;
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 2rem;
		}
		a { color: var(--accent); text-decoration: none; }
		a:hover { text-decoration: underline; }
		.disclaimer { max-width: 640px; text-align: center; }
	</style>
</head>
<body>
	<div class="disclaimer">
		${body}
	</div>
</body>
</html>`;
}
