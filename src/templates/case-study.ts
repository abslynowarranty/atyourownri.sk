import { layout } from './layout';

const fn = (n: number) => `<sup><a href="#fn${n}" class="fn-ref">${n}</a></sup>`;

function heroSection(host: string): string {
	return `
	<section style="padding: 4rem 2rem 2rem;">
		<div class="container" style="max-width: 740px;">
			<p class="kicker mb-4">Case Study</p>
			<h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem; line-height: 1.2;">
				How Initech Reduced Liability Anxiety by 340%${fn(1)} with ${host}
			</h1>
			<p class="text-muted mb-6" style="max-width: 560px;">
				A deep dive into how one enterprise customer${fn(2)} transformed their disclaimer
				posture and achieved inbox zero on existential dread.
			</p>
		</div>
	</section>`;
}

function companyOverview(): string {
	return `
	<section style="padding: 0 2rem 3rem;">
		<div class="container" style="max-width: 740px;">
			<div class="card mb-6" style="display: grid; grid-template-columns: auto 1fr; gap: 2rem; align-items: center;">
				<div style="width: 80px; height: 80px; background: var(--border); border-radius: var(--radius);
					display: flex; align-items: center; justify-content: center; font-size: 0.7rem;
					color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em;">
					Logo
				</div>
				<div>
					<h2 style="font-size: 1.1rem; margin-bottom: 0.25rem;">Initech</h2>
					<p class="text-muted text-sm">
						Industry: Ambiguous B2B SaaS &middot; Employees: 340–380${fn(3)} &middot; Founded: 2019
					</p>
					<p class="text-muted text-sm" style="margin-top: 0.25rem;">
						Initech builds enterprise middleware for synergizing cross-platform deliverables.
						What that means is unclear, even to them.
					</p>
				</div>
			</div>
		</div>
	</section>`;
}

function challengeSection(host: string): string {
	return `
	<section style="padding: 0 2rem 3rem;">
		<div class="container" style="max-width: 740px;">
			<h2 style="font-size: 1.3rem; margin-bottom: 1rem;">The Challenge</h2>
			<div class="card mb-6">
				<p class="text-muted text-sm" style="line-height: 1.8; margin-bottom: 1rem;">
					Before ${host}, Initech's disclaimer situation was dire. Their legal team
					had been drafting disclaimers by hand — each one taking an average of 4.7 business
					days${fn(4)} and requiring sign-off from three departments, none of which could
					agree on the Oxford comma.
				</p>
				<p class="text-muted text-sm" style="line-height: 1.8; margin-bottom: 1rem;">
					"We had disclaimers in Google Docs, in Confluence, in someone's Notion — one was
					allegedly in a Trello card from 2021 that no one could find," said
					<strong>Derek Lumberg</strong>, VP of Internal Friction at Initech.${fn(5)}
					"We needed a centralized disclaimer platform."
				</p>
				<p class="text-muted text-sm" style="line-height: 1.8;">
					They did not. But they thought they did, and in enterprise software, that's the same thing.
				</p>
			</div>
		</div>
	</section>`;
}

function metricsSection(): string {
	const metrics: [string, string, string][] = [
		['340%', 'Reduction in Liability Anxiety', 'Self-reported by Derek'],
		['4.7 days → 30 sec', 'Disclaimer Creation Time', 'Previously bottlenecked by Legal'],
		['100%', 'Disclaimer Coverage', 'All 3 page slots used'],
		['$0', 'Annual Cost', 'Down from $0 (no change)'],
	];

	const cards = metrics.map(([value, label, note]) => `
		<div class="card text-center">
			<p class="metric-value" style="font-size: 2rem;">${value}</p>
			<p class="font-semibold text-sm mb-1">${label}</p>
			<p class="text-muted text-xs">${note}</p>
		</div>
	`).join('');

	return `
	<section style="padding: 0 2rem 3rem;">
		<div class="container" style="max-width: 740px;">
			<h2 style="font-size: 1.3rem; margin-bottom: 1rem;">Results${fn(6)}</h2>
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem;">
				${cards}
			</div>
		</div>
	</section>`;
}

function testimonialSection(host: string): string {
	return `
	<section style="padding: 0 2rem 3rem;">
		<div class="container" style="max-width: 740px;">
			<h2 style="font-size: 1.3rem; margin-bottom: 1rem;">What they said</h2>
			<div class="card mb-4">
				<blockquote style="font-size: 1.05rem; line-height: 1.8; border-left: 3px solid var(--accent);
					padding-left: 1rem; margin-bottom: 1rem;">
					"Before ${host}, I spent 40% of my week worrying about liability exposure
					for our internal Slack bot. Now I spend that time worrying about other things.
					The net worry is the same, but it's distributed across more domains, which feels
					like progress."
				</blockquote>
				<p class="text-sm">
					<strong>Derek Lumberg</strong>
					<span class="text-muted"> · VP of Internal Friction, Initech</span>
				</p>
			</div>
			<div class="card mb-4">
				<blockquote style="font-size: 1.05rem; line-height: 1.8; border-left: 3px solid var(--accent);
					padding-left: 1rem; margin-bottom: 1rem;">
					"We evaluated 14 disclaimer solutions.${fn(7)} ${host}, operated by
					Absolutely No Warranty Ltd. — a name that did not inspire confidence —
					was the only one that existed. That simplified the decision matrix considerably."
				</blockquote>
				<p class="text-sm">
					<strong>Janet Okafor</strong>
					<span class="text-muted"> · Director of Procurement, Initech</span>
				</p>
			</div>
		</div>
	</section>`;
}

function ctaSection(): string {
	return `
	<section class="section text-center" style="padding: 3rem 2rem 4rem;">
		<div class="container" style="max-width: 740px;">
			<h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">
				Ready to transform your disclaimer posture?
			</h2>
			<p class="text-muted mb-6">
				Join Initech and dozens${fn(8)} of other companies who have already made the switch.
			</p>
			<a href="/dashboard" class="btn btn-primary btn-lg">Get Started Free</a>
		</div>
	</section>`;
}

function caseStudyFootnotes(host: string): string {
	const notes: [number, string][] = [
		[1, '"340%" is a metric we invited Derek to self-report. He chose this number because it "felt right." We did not verify it. Verification would require a baseline measurement of "liability anxiety," a concept that does not have a unit of measurement. Yet.'],
		[2, 'Initech is not a real company. You may recognize the name from the 1999 film "Office Space." We chose it because it sounded enterprise-y and because our legal team (which does not exist) confirmed we cannot be sued by a fictional corporation. Probably.'],
		[3, 'Employee count fluctuates due to ongoing disagreements about whether contractors count and whether the CEO\'s dog, who has a Slack account, constitutes an FTE.'],
		[4, '4.7 business days is an average. The longest disclaimer took 11 weeks because it got stuck in a review cycle between Legal, Compliance, and a product manager who was on paternity leave but still approving Jira tickets from his phone.'],
		[5, '"VP of Internal Friction" is Derek\'s actual title. He chose it himself. His manager approved it because she didn\'t read the request. This is, coincidentally, the same reason most disclaimers go unread.'],
		[6, 'None of these results have been independently verified, peer-reviewed, or subjected to statistical analysis of any kind. They are presented here because they look good in a grid layout.'],
		[7, 'The 14 solutions evaluated included: a Google Doc, a Notion page, a Confluence space, a README section, a Post-it note, a Slack message, an email draft, a Word document on a shared drive, a text file on Derek\'s desktop, a Trello card (the missing one from 2021 — they found it), a whiteboard photo, a napkin, and two solutions that were just links to other companies\' terms of service. ' + host + ' was solution #15.'],
		[8, '"Dozens" is a generous estimate. Initech is fictional. The other companies are also fictional. The dozens are fictional. We like the word "dozens" because it sounds like more than it is, which is the entire premise of this case study.'],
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

export function caseStudyPage(host: string): string {
	return layout('Case Study: Initech', `
		${heroSection(host)}
		${companyOverview()}
		${challengeSection(host)}
		${metricsSection()}
		${testimonialSection(host)}
		${ctaSection()}
		${caseStudyFootnotes(host)}
	`, {
		host,
		meta: {
			description: `How Initech reduced liability anxiety by 340% with ${host}. A case study.`,
			ogTitle: `Case Study: Initech — ${host}`,
			ogDescription: 'How one enterprise customer transformed their disclaimer posture. Results not verified.',
		},
	});
}
