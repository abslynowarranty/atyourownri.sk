// Shared HTML shell for all pages

export interface LayoutMeta {
	description?: string;
	ogTitle?: string;
	ogDescription?: string;
	ogImage?: string;
}

export interface LayoutOptions {
	host?: string;
	navHtml?: string;
	meta?: LayoutMeta;
}

function renderMetaTags(title: string, host: string, meta?: LayoutMeta): string {
	if (!meta) return '';

	const tags: string[] = [];
	const desc = meta.description ?? meta.ogDescription;
	const ogTitle = meta.ogTitle ?? `${escapeHtml(title)} — ${host}`;
	const ogDesc = meta.ogDescription ?? desc;

	if (desc) {
		tags.push(`<meta name="description" content="${escapeHtml(desc)}">`);
	}
	tags.push(`<meta property="og:title" content="${escapeHtml(ogTitle)}">`);
	if (ogDesc) {
		tags.push(`<meta property="og:description" content="${escapeHtml(ogDesc)}">`);
	}
	if (meta.ogImage) {
		tags.push(`<meta property="og:image" content="${escapeHtml(meta.ogImage)}">`);
		tags.push(`<meta name="twitter:card" content="summary_large_image">`);
	} else {
		tags.push(`<meta name="twitter:card" content="summary">`);
	}
	tags.push(`<meta name="twitter:title" content="${escapeHtml(ogTitle)}">`);
	if (ogDesc) {
		tags.push(`<meta name="twitter:description" content="${escapeHtml(ogDesc)}">`);
	}
	if (meta.ogImage) {
		tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}">`);
	}

	return '\n\t' + tags.join('\n\t');
}

export function layout(title: string, body: string, options?: LayoutOptions): string {
	const host = options?.host ?? 'atyourownri.sk';
	return `<!DOCTYPE html>
<!--
	You're reading the source code of a satirical disclaimer generator.
	We hope this is for fun and not because you're trying to extract
	legal protection from our template literals.

	No frameworks. No build step. Just a Cloudflare Worker and a
	mass of inline CSS that we are not proud of but have accepted.

	If you found a bug, it's a feature. If you found a feature,
	it's probably also a bug. Either way: https://github.com/abslynowarranty/atyourownri.sk
-->
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${escapeHtml(title)} — ${host}</title>${renderMetaTags(title, host, options?.meta)}
	<style>
		*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
		:root {
			--bg: #fafaf9;
			--fg: #1c1917;
			--muted: #78716c;
			--border: #d6d3d1;
			--accent: #dc2626;
			--accent-hover: #b91c1c;
			--card-bg: #ffffff;
			--radius: 8px;
		}
		body {
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			background: var(--bg);
			color: var(--fg);
			line-height: 1.6;
			min-height: 100vh;
			display: flex;
			flex-direction: column;
		}
		a { color: var(--accent); text-decoration: none; }
		a:hover { text-decoration: underline; }

		nav {
			border-bottom: 1px solid var(--border);
			padding: 1rem 2rem;
			display: flex;
			justify-content: space-between;
			align-items: center;
			background: var(--card-bg);
		}
		nav .logo { font-weight: 700; font-size: 1.1rem; color: var(--fg); }
		nav .nav-links { display: flex; gap: 1.5rem; align-items: center; }
		nav .nav-links a { color: var(--muted); font-size: 0.9rem; }
		nav .nav-links a:hover { color: var(--fg); }
		nav .nav-links a.btn-primary { color: white; }
		nav .nav-links a.btn-primary:hover { color: white; }

		main { flex: 1; }

		footer {
			border-top: 1px solid var(--border);
			padding: 2rem 2rem 3.5rem;
			text-align: center;
			color: var(--muted);
			font-size: 0.85rem;
		}

		.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }

		.btn {
			display: inline-block;
			padding: 0.6rem 1.4rem;
			border-radius: var(--radius);
			font: inherit;
			font-size: 0.9rem;
			font-weight: 600;
			line-height: 1;
			cursor: pointer;
			border: none;
			transition: background 0.15s;
			text-decoration: none;
		}
		.btn-primary { background: var(--accent); color: white; }
		.btn-primary:hover { background: var(--accent-hover); text-decoration: none; }
		.btn-secondary { background: var(--border); color: var(--fg); }
		.btn-secondary:hover { background: #a8a29e; text-decoration: none; }
		.btn-ghost { background: transparent; color: var(--muted); border: 1px solid var(--border); }
		.btn-disabled {
			background: var(--border);
			color: var(--muted);
			cursor: not-allowed;
			opacity: 0.6;
		}

		.card {
			background: var(--card-bg);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			padding: 1.5rem;
		}

		/* Typography */
		.text-muted { color: var(--muted); }
		.text-accent { color: var(--accent); }
		.text-sm { font-size: 0.9rem; }
		.text-xs { font-size: 0.85rem; }
		.text-xxs { font-size: 0.8rem; }
		.font-semibold { font-weight: 600; }
		.font-bold { font-weight: 700; }
		.font-extrabold { font-weight: 800; }
		.text-center { text-align: center; }
		.text-left { text-align: left; }

		/* Layout */
		.flex-center { display: flex; justify-content: center; flex-wrap: wrap; }
		.section { padding: 4rem 2rem; }
		.mb-1 { margin-bottom: 0.25rem; }
		.mb-2 { margin-bottom: 0.5rem; }
		.mb-4 { margin-bottom: 1rem; }
		.mb-6 { margin-bottom: 1.5rem; }
		.mb-8 { margin-bottom: 2rem; }
		.mb-10 { margin-bottom: 2.5rem; }

		/* Buttons */
		.btn-lg { font-size: 1rem; padding: 0.8rem 2rem; }
		.btn-block { width: 100%; display: block; text-align: center; }

		/* Section headers */
		.section-title { font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center; }
		.section-subtitle { color: var(--muted); margin-bottom: 2rem; text-align: center; }

		/* Kicker — small uppercase label */
		.kicker {
			color: var(--accent);
			font-weight: 600;
			font-size: 0.85rem;
			text-transform: uppercase;
			letter-spacing: 0.1em;
		}

		/* Metrics */
		.metric-value { font-size: 2.8rem; font-weight: 800; color: var(--fg); }
		.metric-label { color: var(--muted); font-size: 0.85rem; }

		/* FAQ */
		.faq-item { margin-bottom: 0.75rem; cursor: pointer; padding: 0; }
		.faq-item summary { font-weight: 600; padding: 1.5rem; }
		.faq-item p { color: var(--muted); margin-top: -0.75rem; padding: 0 1.5rem 1.5rem; font-size: 0.95rem; }

		/* Footnotes */
		.fn-ref { color: var(--muted); text-decoration: none; font-size: 0.7em; }
		.fn-item { margin-bottom: 0.6rem; text-indent: -1.2rem; padding-left: 1.2rem; }
		.fn-section {
			padding: 2.5rem 2rem;
			border-top: 1px solid var(--border);
		}
		.fn-section a { text-decoration: underline; }
		.fn-section > div {
			max-width: 1200px;
			margin: 0 auto;
			font-size: 0.65rem;
			color: #a8a29e;
			line-height: 1.45;
		}

		/* Prose — terms/privacy content */
		.prose { line-height: 1.8; color: var(--fg); }
		.prose h3 { margin-top: 1.5rem; }

		/* Form elements */
		.label { display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem; }
		.input {
			width: 100%;
			padding: 0.5rem;
			border: 1px solid var(--border);
			border-radius: var(--radius);
			font-size: 0.9rem;
			transition: border-color 0.2s;
		}
		.input-error { border-color: var(--accent); }
		.field-error { color: var(--accent); font-size: 0.8rem; margin-top: 0.25rem; }

		/* Clause combobox */
		.clause-combo { position: relative; flex: 1; }
		.clause-combo .input { width: 100%; }
		.clause-dropdown {
			display: none;
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			z-index: 10;
			max-height: 200px;
			overflow-y: auto;
			background: var(--card-bg);
			border: 1px solid var(--border);
			border-top: none;
			border-radius: 0 0 var(--radius) var(--radius);
			box-shadow: 0 4px 12px rgba(0,0,0,0.08);
		}
		.clause-dropdown.open { display: block; }
		.clause-dropdown-item {
			padding: 0.5rem 0.75rem;
			font-size: 0.85rem;
			cursor: pointer;
			color: var(--fg);
		}
		.clause-dropdown-item:hover,
		.clause-dropdown-item.active {
			background: var(--bg);
		}
		.clause-dropdown-empty {
			padding: 0.5rem 0.75rem;
			font-size: 0.85rem;
			color: var(--muted);
			font-style: italic;
		}

		/* Tabs */
		.tabs {
			display: flex;
			gap: 0;
			border-bottom: 2px solid var(--border);
			margin-bottom: 1.5rem;
		}
		.tab {
			padding: 0.6rem 1.5rem;
			border: none;
			background: none;
			cursor: pointer;
			border-bottom: 2px solid transparent;
			margin-bottom: -2px;
			font: inherit;
			font-size: 0.95rem;
			color: var(--muted);
			transition: color 0.15s, border-color 0.15s;
		}
		.tab:hover { color: var(--fg); }
		.tab.active { color: var(--fg); font-weight: 600; border-bottom-color: var(--fg); }
		.tab-panel { display: none; }
		.tab-panel.active { display: block; }

		/* Form + preview side-by-side */
		.form-preview {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 1.5rem;
			align-items: start;
		}
		.preview-column { position: sticky; top: 1rem; }
		.preview-frame {
			width: 100%;
			height: 80vh;
			border: 1px solid var(--border);
			border-radius: var(--radius);
			background: #fff;
		}
		@media (max-width: 768px) {
			.container { padding: 0 0.5rem; }
			.section { padding: 3rem 0.5rem; }
			nav { flex-wrap: wrap; gap: 0.5rem; padding: 0.75rem 0.5rem; }
			nav .nav-links { gap: 0.75rem; flex-wrap: wrap; }
			.dashboard-header { flex-direction: column; align-items: flex-start !important; gap: 0.75rem; }
			.form-grid { grid-template-columns: 1fr !important; }
			.testimonial-grid { grid-template-columns: 1fr !important; }
			.form-preview { grid-template-columns: 1fr; }
			.preview-column { position: static; }
			.preview-frame { height: 50vh; }
		}

		/* Pricing grid — cards flush with vertical dividers */
		.pricing-grid {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
			background: var(--card-bg);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			overflow: hidden;
		}
		.pricing-grid > .card {
			border: none;
			border-radius: 0;
			border-right: 1px solid var(--border);
		}
		.pricing-grid > .card:last-child { border-right: none; }
		@media (max-width: 540px) {
			.pricing-grid > .card { border-right: none; border-bottom: 1px solid var(--border); }
			.pricing-grid > .card:last-child { border-bottom: none; }
		}

		/* Pricing card feature list */
		.feature-list { list-style: none; margin-bottom: 1.5rem; color: var(--muted); font-size: 0.9rem; }
		.feature-list li { padding: 0.4rem 0; border-bottom: 1px solid var(--border); }

		/* Comparison table */
		.cmp-table { width: 100%; border-collapse: collapse; background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius); }
		.cmp-table th {
			padding: 0.75rem 1rem;
			font-weight: 700;
			font-size: 0.85rem;
			text-align: center;
			border-bottom: 2px solid var(--border);
		}
		.cmp-table td {
			padding: 0.6rem 1rem;
			font-size: 0.85rem;
			border-bottom: 1px solid var(--border);
			text-align: center;
		}
		.cmp-table .cmp-label { text-align: left; font-weight: 500; }

		/* Step number */
		.step-number { font-size: 2rem; margin-bottom: 0.5rem; }

		/* Testimonial card layout */
		.testimonial-card { display: flex; flex-direction: column; justify-content: space-between; }
	</style>
</head>
<body>
	<nav>
		<a href="/" class="logo">${host} <span style="color: var(--accent); font-weight: 800;">!</span></a>
		<a href="/blog/why-we-raised-zero-dollars" style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.2rem 0.75rem; border-radius: 999px; font-size: 0.7rem; border: 1px solid var(--border); color: var(--muted); text-decoration: none; white-space: nowrap;"><span style="background: var(--accent); color: white; font-weight: 600; font-size: 0.6rem; padding: 0.1rem 0.45rem; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.05em;">New</span>We raised $0 in a pre-seed round led by nobody &rarr;</a>
		<div class="nav-links">
			<a href="/pricing">Pricing</a>
			<a href="/changelog">Changelog</a>
			<a href="/status">Status</a>
			<a href="/blog">Blog</a>
			<a href="/support">Support</a>
			${options?.navHtml ?? '<a href="/dashboard" class="btn btn-primary">Sign in</a>'}
		</div>
	</nav>
	<main>
		${body}
	</main>
	<footer>
		<div style="margin-bottom: 0.5rem;">
			<a href="/terms" style="color: var(--muted); margin: 0 0.75rem;">Terms</a>
			<a href="/privacy" style="color: var(--muted); margin: 0 0.75rem;">Privacy</a>
			<a href="/cookies" style="color: var(--muted); margin: 0 0.75rem;">Cookies</a>
			<a href="/disclaimer" style="color: var(--muted); margin: 0 0.75rem;">Disclaimer</a>
		</div>
		<div style="margin-bottom: 0.25rem; font-size: 0.75rem; color: #a8a29e;">An <a href="https://absolutelynowarranty.com" style="color: #a8a29e;">Absolutely No Warranty</a> company</div>
		&copy; 2026 ${host} <span style="color: var(--accent); font-weight: 800;">!</span>
		<div style="margin-top: 0.25rem; font-size: 0.75rem; color: #a8a29e;">
			Registered in the Free City of Noctis ad Marginem, company no. 0xC0FFEE42. Registered office: 716 Charter Street, Charter Hill, Watson, NC 77081.
		</div>
	</footer>
	<div style="position: fixed; bottom: 0; left: 0; right: 0; background: var(--fg); color: var(--bg); padding: 0.75rem 2rem; font-size: 0.8rem; display: flex; justify-content: space-between; align-items: center; z-index: 100; gap: 1rem;">
		<span>We use one (1) cookie. It keeps you logged in. That&rsquo;s it. <a href="/cookies" style="color: var(--accent);">Read 4,000 words about it &rarr;</a></span>
		<span style="color: var(--muted); font-size: 0.7rem; white-space: nowrap; cursor: not-allowed;" title="This banner cannot be dismissed. It has nowhere else to go.">&#10005; Close (no)</span>
	</div>
</body>
</html>`;
}

export function escapeHtml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}
