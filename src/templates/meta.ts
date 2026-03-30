import { escapeHtml } from './layout';
import type { Page } from '../db/queries';

const OG_BASE = 'https://atyourownri.sk/og';

/** Render OG + Twitter meta tags for a disclaimer page. */
export function disclaimerMeta(page: Page): string {
	const title = escapeHtml(`${page.name} — at your own risk`);
	const description = escapeHtml(`${page.name} is provided at your own risk. Proceed to ${page.verb} it anyway.`);
	const image = `${OG_BASE}/${encodeURIComponent(page.slug)}.png`;

	return [
		`<meta name="description" content="${description}">`,
		`<meta property="og:title" content="${title}">`,
		`<meta property="og:description" content="${description}">`,
		`<meta property="og:image" content="${image}">`,
		`<meta name="twitter:card" content="summary_large_image">`,
		`<meta name="twitter:title" content="${title}">`,
		`<meta name="twitter:description" content="${description}">`,
		`<meta name="twitter:image" content="${image}">`,
	].join('\n\t');
}
