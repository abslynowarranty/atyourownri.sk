import { escapeHtml } from './layout';
import { Page, parseClauses } from '../db/queries';
import { disclaimerMeta } from './meta';

function titleCase(s: string): string {
	return s.charAt(0).toUpperCase() + s.slice(1);
}

// Legalese tone: looks like a real SaaS terms page, reads like nonsense
export function legaleseDisclaimer(page: Page, host: string, author?: string): string {
	const name = escapeHtml(page.name);
	const verb = escapeHtml(page.verb);
	const tagline = page.tagline ? escapeHtml(page.tagline) : null;
	const clauses = parseClauses(page.clauses);
	const url = page.url;

	const riskSection = clauses.length > 0
		? `<ol style="margin: 0.75rem 0; padding-left: 1.5rem; color: #44403c;">${clauses.map(c => `<li style="margin-bottom: 0.25rem;">${escapeHtml(c)}</li>`).join('')}</ol>`
		: '<em>physical, emotional, spiritual, financial, existential, and vibes-based</em> damages';

	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${name} — Disclaimer</title>
	${disclaimerMeta(page, host)}
	<style>
		*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
		body {
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			background: #fafaf9;
			color: #292524;
			line-height: 1.7;
			padding: 4rem 2rem;
		}
		.document {
			max-width: 680px;
			margin: 0 auto;
		}
		h1 {
			font-size: 1.5rem;
			font-weight: 700;
			margin-bottom: 0.5rem;
		}
		.subtitle {
			color: #78716c;
			font-size: 0.9rem;
			margin-bottom: 2.5rem;
			padding-bottom: 1.5rem;
			border-bottom: 1px solid #e7e5e4;
		}
		.section {
			margin-bottom: 2rem;
		}
		.section-title {
			font-size: 0.8rem;
			font-weight: 600;
			text-transform: uppercase;
			letter-spacing: 0.06em;
			color: #78716c;
			margin-bottom: 0.75rem;
		}
		.section p {
			margin-bottom: 0.75rem;
			font-size: 0.95rem;
			color: #44403c;
		}
		.proceed {
			display: inline-block;
			margin-top: 1rem;
			padding: 0.6rem 1.5rem;
			background: #292524;
			color: #fff;
			border-radius: 6px;
			text-decoration: none;
			font-size: 0.9rem;
			font-weight: 500;
		}
		.proceed:hover { background: #1c1917; }
		.footer {
			margin-top: 3rem;
			padding-top: 1.5rem;
			border-top: 1px solid #e7e5e4;
			font-size: 0.8rem;
			color: #a8a29e;
		}
		.footer a { color: #a8a29e; text-decoration: underline; }
		.footer a:hover { color: #78716c; }
	</style>
</head>
<body>
	<div class="document">
		<h1>Disclaimer &mdash; ${name}</h1>
		<p class="subtitle">
			${tagline ?? `General waiver of all known and unknown liabilities pertaining to ${name}.`}
		</p>

		<div class="section">
			<p class="section-title">1. Acceptance of Terms</p>
			<p>
				By electing to ${verb} <strong>${name}</strong>, You (&ldquo;the User&rdquo;,
				&ldquo;Your Person&rdquo;, &ldquo;the Unfortunate Party&rdquo;) acknowledge
				that You have done so of Your own volition and without duress (probably).
			</p>
		</div>

		<div class="section">
			<p class="section-title">2. No Warranties</p>
			<p>
				${name} is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, which is to say:
				no warranties, express, implied, imagined, hallucinated, or retroactively invented.
				The concept of &ldquo;fitness for a particular purpose&rdquo; presupposes that ${name}
				has a purpose, which remains unverified.
			</p>
		</div>

		<div class="section">
			<p class="section-title">3. Assumption of Risk</p>
			<p>
				You hereby assume all risk associated with ${name}, including but not limited to:
				${riskSection}
				This list is non-exhaustive. The universe is creative.
			</p>
		</div>

		<div class="section">
			<p class="section-title">4. Limitation of Remedies</p>
			<p>
				Any negative outcomes arising from Your decision to ${verb} ${name} are entirely
				Your own fault. No amount of complaining, tweeting, posting, or filing of grievances
				shall alter this fact.
			</p>
		</div>

		<div class="section">
			<p class="section-title">5. Governing Law</p>
			<p>
				This disclaimer is governed by the laws of nowhere in particular. Disputes shall be
				resolved by a coin flip, the outcome of which is also provided at Your own risk.
			</p>
		</div>

		${url ? `
		<div class="section" style="text-align: center; padding: 1rem 0;">
			<p style="color: #78716c;">If, having read the foregoing, You still wish to proceed:</p>
			<a href="${escapeHtml(url)}" class="proceed">${titleCase(verb)} ${name} &rarr;</a>
		</div>` : ''}

		<div class="footer">
			${author ? `<p style="margin-bottom: 0.75rem;">Prepared by <a href="https://github.com/${escapeHtml(author)}">@${escapeHtml(author)}</a>, who accepts no responsibility for its contents, or for anything else.</p>` : ''}
			<span style="font-style: italic;">Furnished</span>
			<a href="https://${host}" style="color: #b91c1c; font-weight: 600;">${host}</a>
			<span style="color: #b91c1c; font-weight: 800;">!</span>
			<span style="margin-left: 1rem;">
				<a href="https://${host}/disclaimer#ugc">disclaimer on this disclaimer</a>
			</span>
		</div>
	</div>
</body>
</html>`;
}
