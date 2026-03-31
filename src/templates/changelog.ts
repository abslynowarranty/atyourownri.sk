import { layout } from './layout';

const fn = (n: number) => `<sup><a href="#fn${n}" class="fn-ref">${n}</a></sup>`;

function changelogEntries(host: string): string {
	const entries: { version: string; date: string; title: string; body: string }[] = [
		{
			version: 'v2.5.0',
			date: 'March 31, 2026',
			title: 'Added a disclaimer to the disclaimer generator',
			body: `The product that generates disclaimers now has its own disclaimer.${fn(8)} Users reported that the meta-disclaimer was accidentally reassuring. This has been classified as a Severity 2 incident and the reassurance has been removed. The disclaimer now disclaims itself. We have achieved recursion. We are not sure we wanted to.`,
		},
		{
			version: 'v2.4.0',
			date: 'March 31, 2026',
			title: 'Clause austerity: 5 total, not 5 custom',
			body: `Previously, each disclaimer tone included built-in clauses plus up to 5 of your own — a combined clause count that, in hindsight, constituted an unacceptable level of thoroughness. The limit is now 5 clauses total.${fn(7)} Your disclaimers will be shorter, vaguer, and less likely to accidentally protect anyone. See our <a href="/blog/clause-austerity" style="color: var(--accent);">full post</a> on the matter.`,
		},
		{
			version: 'v2.3.1',
			date: 'March 28, 2026',
			title: 'Hotfix: Removed accidental sincerity from tagline suggestions',
			body: `A regression in v2.3.0 caused the tagline field to occasionally suggest genuinely helpful disclaimers. This has been corrected. All suggestions are now appropriately unhelpful.${fn(6)}`,
		},
		{
			version: 'v2.3.0',
			date: 'March 21, 2026',
			title: 'Social sharing cards (OG images)',
			body: `Your disclaimer pages now generate dynamic social preview images. When someone shares your disclaimer on social media, it will look professional and intentional. The disclaimer itself remains neither of those things.`,
		},
		{
			version: 'v2.2.0',
			date: 'March 14, 2026',
			title: 'Satire of Compliance, Second Edition (SOC 2) Type II certification',
			body: `We are pleased to announce that our disclaimer delivery pipeline now meets SOC 2 Type II standards.${fn(5)} This means your disclaimers are generated, transmitted, and ignored with the same rigor as enterprise-grade financial data.`,
		},
		{
			version: 'v2.1.0',
			date: 'February 28, 2026',
			title: 'Enterprise-grade clause shuffling',
			body: `Risk clauses are now randomly ordered on each page load.${fn(4)} This ensures that no single clause receives undue attention from the zero people who read them. Entropy-as-a-feature. You're welcome.`,
		},
		{
			version: 'v2.0.0',
			date: 'February 1, 2026',
			title: 'Breaking: Removed all warranties (again)',
			body: `v1.x shipped with an implied warranty of merchantability buried in a template literal on line 47. This has been surgically removed. We apologize for the brief period during which our product may have been fit for a particular purpose.`,
		},
		{
			version: 'v1.4.0',
			date: 'January 15, 2026',
			title: 'Dark mode (for disclaimers, not the app)',
			body: `Disclaimer pages now support a dark color scheme, matching the moral ambiguity of their content. The dashboard remains in light mode because we haven't gotten around to it.${fn(3)}`,
		},
		{
			version: 'v1.3.0',
			date: 'December 20, 2025',
			title: 'Added "Legalese" tone',
			body: `New tone option: Legalese. Generates disclaimers that look like they were written by a lawyer. They were not. They were written by a web developer at 2 AM. The distinction is subtle but legally significant.`,
		},
		{
			version: 'v1.2.0',
			date: 'November 30, 2025',
			title: 'Custom risk clauses',
			body: `You can now add custom risk clauses to your disclaimers. We provide a curated selection of risks (emotional, financial, existential) but we recognize that human creativity in the domain of poor decisions is boundless.`,
		},
		{
			version: 'v1.1.0',
			date: 'November 10, 2025',
			title: 'Subdomain support',
			body: `Every disclaimer now lives at its own subdomain. <code>your-thing.${host}</code>. This was technically challenging and entirely unnecessary. Two of our core values, working in harmony. Zero external dependencies were added.${fn(2)}`,
		},
		{
			version: 'v1.0.0',
			date: 'October 1, 2025',
			title: 'Initial launch',
			body: `${host} is live. Lawyers consulted: 0. Frameworks used: 0. Regrets: TBD. We built a platform for generating disclaimer pages for things that don't need them. The market demand for this product is unverified. The product exists regardless.${fn(1)}`,
		},
	];

	return entries.map(e => `
		<article class="card mb-6">
			<div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.75rem;">
				<span class="kicker">${e.version}</span>
				<span class="text-muted text-xs">${e.date}</span>
			</div>
			<h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${e.title}</h3>
			<p class="text-muted text-sm" style="line-height: 1.7;">${e.body}</p>
		</article>
	`).join('');
}

function changelogFootnotes(): string {
	// Numbered chronologically: oldest entry = 1, so new entries just take the next number
	const notes: [number, string][] = [
		[1, 'The initial commit message was "init." The second commit message was "actually make it work." The third was "oh no." We have since adopted conventional commits. This has not improved the product.'],
		[2, 'Zero. None. We wrote our own string padding. We are aware that a package exists for this. We are aware of what happened when that package was removed from npm in 2016 and half the internet broke because thousands of projects depended on 11 lines of JavaScript they could have written themselves. We wrote it ourselves. It is 4 lines. We are unreasonably proud of this.'],
		[3, 'Dark mode for the dashboard is tracked in an internal issue labeled "nice-to-have" which is our way of saying "never."'],
		[4, 'Clauses are shuffled using Math.random(), which is not cryptographically secure. If your threat model includes adversaries who can predict the order of your disclaimer clauses, you have larger problems than we can solve.'],
		[5, 'We read about SOC 2 on Wikipedia. We then did not undergo a Satire of Compliance, Second Edition audit. The auditor was a rubber duck. The rubber duck found no issues.'],
		[6, 'The "sincerity detection" system is a regular expression that checks for the absence of sarcasm markers. It has a 12% false positive rate, which means 12% of our output may still be accidentally sincere. We are working on this.'],
		[7, 'We ran the numbers. The previous system allowed up to 8 rendered clause items per page in deadpan tone: 3 built-in + 5 custom. Eight is too many. Five is the correct number. We cannot explain why. It simply is.'],
		[8, 'Yes, this is a disclaimer generator that now has a disclaimer. A cobbler whose children have shoes. A barber who has had a haircut. We are aware of the irony. The irony is the product.'],
	];

	const items = notes
		.map(([n, text]) => `<p id="fn${n}" class="fn-item"><sup>${n}</sup> ${text}</p>`)
		.join('\n\t\t\t');

	return `
	<section class="fn-section" style="background: var(--bg);">
		<div>
			${items}
		</div>
	</section>`;
}

export function changelogPage(host: string): string {
	return layout('Changelog', `
		<section class="section">
			<div class="container" style="max-width: 740px;">
				<p class="kicker mb-4">Changelog</p>
				<h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem;">
					What's new (and what we broke)
				</h1>
				<p class="text-muted mb-10" style="max-width: 560px;">
					A chronological record of features added, bugs introduced, and warranties voided.
					Subscribe to our RSS feed. Just kidding, we don't have one.
				</p>
				${changelogEntries(host)}
			</div>
		</section>
		${changelogFootnotes()}
	`, {
		host,
		meta: {
			description: 'A chronological record of features added, bugs introduced, and warranties voided.',
			ogTitle: `Changelog — ${host}`,
			ogDescription: 'What\'s new and what we broke. Follow the evolution of disclaimer infrastructure.',
		},
	});
}
