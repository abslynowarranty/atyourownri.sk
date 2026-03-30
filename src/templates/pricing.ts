import { layout, escapeHtml } from './layout';
import { MAX_PAGES } from '../env';

const fn = (n: number) => `<sup><a href="#fn${n}" style="color: var(--muted); text-decoration: none; font-size: 0.7em;">${n}</a></sup>`;

function pricingCard(name: string, price: string, period: string, features: string[], button: string, highlight = false): string {
	const featureList = features.map(f => `<li style="padding: 0.4rem 0; border-bottom: 1px solid var(--border);">${f}</li>`).join('');
	const border = highlight ? 'border: 2px solid var(--accent);' : '';
	const badge = highlight ? '<div style="background: var(--accent); color: white; font-size: 0.7rem; font-weight: 700; padding: 0.25rem 0.75rem; border-radius: 99px; position: absolute; top: -0.75rem; left: 50%; transform: translateX(-50%); white-space: nowrap;">MOST POPULAR</div>' : '';
	return `
	<div class="card" style="text-align: left; position: relative; ${border}">
		${badge}
		<h3 style="font-size: 1.2rem; margin-bottom: 0.5rem;">${escapeHtml(name)}</h3>
		<div style="margin-bottom: 0.5rem;">
			<span style="font-size: 2.5rem; font-weight: 800;">${escapeHtml(price)}</span>
			<span style="color: var(--muted);">${escapeHtml(period)}</span>
		</div>
		<p style="color: var(--muted); font-size: 0.8rem; margin-bottom: 1rem; min-height: 2.4rem;">${featureTagline(name)}</p>
		<ul style="list-style: none; margin-bottom: 1.5rem; color: var(--muted); font-size: 0.9rem;">
			${featureList}
		</ul>
		${button}
	</div>`;
}

function featureTagline(tier: string): string {
	switch (tier) {
		case 'Free': return 'For individuals who want to disclaim responsibly.';
		case 'Pro': return 'For prolific disclaimers who need more room.';
		case 'Team': return 'For organizations that disclaim as a unit.';
		case 'Enterprise': return 'For when disclaiming is a core business function.';
		default: return '';
	}
}

function heroSection(): string {
	return `
	<section style="text-align: center; padding: 5rem 2rem 3rem;">
		<h1 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 0.5rem;">
			Simple, transparent pricing.${fn(1)}
		</h1>
		<p style="color: var(--muted); font-size: 1.1rem; max-width: 520px; margin: 0 auto 1rem;">
			One plan that works. Three plans that don't. Choose wisely.
		</p>
		<div style="display: flex; justify-content: center; gap: 0.5rem; margin-bottom: 0.5rem;">
			<span class="btn btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 1rem; cursor: default;">Monthly</span>
			<span class="btn btn-ghost" style="font-size: 0.85rem; padding: 0.4rem 1rem; cursor: not-allowed; opacity: 0.5;"
				title="Annual billing requires payment, which requires a payment system, which we do not have.">
				Annual <span style="font-size: 0.7rem; color: var(--accent);">Save 20%</span>
			</span>
		</div>
		<p style="font-size: 0.7rem; color: var(--muted);">Annual billing is not available.${fn(2)}</p>
	</section>`;
}

function tiersSection(): string {
	return `
	<section style="padding: 0 2rem 4rem;">
		<div class="container">
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem;">
				${pricingCard(
					'Free',
					'$0',
					'forever',
					[
						`${MAX_PAGES} disclaimer pages`,
						'2 tones (deadpan &amp; legalese)',
						'5 custom clauses per page',
						`1,000 visitors/mo${fn(3)}`,
						`Community support${fn(4)}`,
					],
					'<a href="/login" class="btn btn-primary" style="width: 100%;">Get Started</a>',
					true
				)}
				${pricingCard(
					'Pro',
					'$9',
					'/mo',
					[
						`25 disclaimer pages${fn(5)}`,
						'2 tones + 3 upcoming${fn(6)}',
						'Unlimited custom clauses',
						`50,000 visitors/mo${fn(3)}`,
						`Analytics dashboard${fn(7)}`,
						`Priority rendering${fn(8)}`,
						`Custom CSS${fn(9)}`,
					],
					'<span class="btn btn-disabled" style="width: 100%; display: block; text-align: center;">Coming Eventually&trade;</span>'
				)}
				${pricingCard(
					'Team',
					'$29',
					'/mo per seat',
					[
						`100 disclaimer pages${fn(5)}`,
						'All tones (current &amp; future)',
						'Unlimited custom clauses',
						`500,000 visitors/mo${fn(3)}`,
						`Up to 25 seats${fn(10)}`,
						`Shared disclaimer workspace${fn(11)}`,
						`Audit log${fn(12)}`,
						`SAML SSO${fn(13)}`,
						`Custom subdomain CNAME${fn(14)}`,
					],
					'<span class="btn btn-disabled" style="width: 100%; display: block; text-align: center;">Requires 3 Business Days&trade;</span>'
				)}
				${pricingCard(
					'Enterprise',
					'Contact us',
					'',
					[
						`Unlimited disclaimer pages${fn(5)}`,
						'All tones (current &amp; future)',
						'Unlimited custom clauses',
						`Unlimited visitors${fn(3)}`,
						`Unlimited seats${fn(10)}`,
						`Dedicated disclaimer engineer${fn(15)}`,
						`99.9% SLA${fn(16)}`,
						`SOC 2${fn(17)}`,
						`24/7 support${fn(18)}`,
						`Custom contract${fn(19)}`,
					],
					'<a href="mailto:no@atyourownri.sk" class="btn btn-ghost" style="width: 100%;">Contact Sales</a>'
				)}
			</div>
		</div>
	</section>`;
}

function comparisonTable(): string {
	const features: [string, string, string, string, string][] = [
		['Disclaimer pages',        `${MAX_PAGES}`, '25',         '100',        'Unlimited'],
		['Visitors/mo',             '1,000',        '50,000',     '500,000',    'Unlimited'],
		['Tones',                   '2',            '5',          'All',        'All'],
		['Custom clauses per page', '5',            'Unlimited',  'Unlimited',  'Unlimited'],
		['Seats',                   '1',            '1',          '25',         'Unlimited'],
		['Subdomain',               '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Custom verb',             '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Link back to your thing', '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Priority rendering',      '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Custom CSS',              '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Analytics',               '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Team workspace',          '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Audit log',               '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['SAML SSO',                '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Custom CNAME',            '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Dedicated engineer',      '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['SLA',                     '\u2014',       '\u2014',     '\u2014',     '99.9%'],
		['SOC 2',                   '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['24/7 support',            '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['Custom contract',         '\u2014',       '\u2014',     '\u2014',     '\u2713'],
	];

	const headerStyle = 'padding: 0.75rem 1rem; font-weight: 700; font-size: 0.85rem; text-align: center; border-bottom: 2px solid var(--border);';
	const cellStyle = 'padding: 0.6rem 1rem; font-size: 0.85rem; border-bottom: 1px solid var(--border); text-align: center;';
	const labelStyle = 'padding: 0.6rem 1rem; font-size: 0.85rem; border-bottom: 1px solid var(--border); text-align: left; font-weight: 500;';

	const rows = features.map(([feature, free, pro, team, enterprise]) =>
		`<tr>
			<td style="${labelStyle}">${feature}</td>
			<td style="${cellStyle}">${free}</td>
			<td style="${cellStyle}">${pro}</td>
			<td style="${cellStyle}">${team}</td>
			<td style="${cellStyle}">${enterprise}</td>
		</tr>`
	).join('');

	return `
	<section style="padding: 2rem 2rem 4rem;">
		<div class="container">
			<h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center;">Compare plans</h2>
			<p style="color: var(--muted); margin-bottom: 2rem; text-align: center; font-size: 0.9rem;">
				A detailed breakdown of features you may or may not ever use.${fn(20)}
			</p>
			<div style="overflow-x: auto;">
				<table style="width: 100%; border-collapse: collapse; background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius);">
					<thead>
						<tr style="background: var(--bg);">
							<th style="${headerStyle} text-align: left; min-width: 180px;">Feature</th>
							<th style="${headerStyle}">Free</th>
							<th style="${headerStyle}">Pro</th>
							<th style="${headerStyle}">Team</th>
							<th style="${headerStyle}">Enterprise</th>
						</tr>
					</thead>
					<tbody>
						${rows}
					</tbody>
				</table>
			</div>
		</div>
	</section>`;
}

function pricingFaqSection(): string {
	const faqs: [string, string][] = [
		['Can I really not pay you?', 'Correct. We have no payment infrastructure. We explored Stripe, considered it briefly, and decided it was too much commitment. If this changes, we will update this page. It will not change.'],
		[`What happens when I hit the ${MAX_PAGES}-page limit?`, 'You will see a message encouraging you to choose wisely. You may also delete existing pages to make room. This is the full extent of our upgrade path.'],
		['Is the Pro tier real?', 'The Pro tier is as real as you want it to be. Philosophically, it exists on this page. Functionally, it does not exist anywhere else. The button is greyed out. We are not sorry.'],
		['What does "Requires 3 Business Days" mean?', 'It means the Team tier requires 3 business days. Of what, we have not specified. Processing? Consideration? Grief? The ambiguity is a feature.'],
		['How do I contact sales?', 'The "Contact Sales" button sends an email to no@atyourownri.sk. This is a real email address in the sense that the domain exists. Whether anyone reads it is between you and the void.'],
		['Do you offer refunds?', 'We will happily refund 100% of the $0.00 you paid us. Please allow 6-8 weeks for processing.'],
		['Will prices ever increase?', 'The price of the Free tier will remain $0 for the foreseeable future. The prices of the other tiers will also remain unchanged, because changing the price of a product that cannot be purchased would be an unusual business decision, even for us.'],
		['Do you offer discounts for nonprofits?', 'All of our tiers are already priced at or below the nonprofit threshold. Our Free tier is particularly well-suited to organizations with no budget, which, based on our pricing, includes us.'],
	];

	const items = faqs
		.map(([q, a]) => `
		<details class="card" style="margin-bottom: 0.75rem; cursor: pointer;">
			<summary style="font-weight: 600; padding: 0.25rem 0;">${escapeHtml(q)}</summary>
			<p style="color: var(--muted); margin-top: 0.5rem; font-size: 0.95rem;">${escapeHtml(a)}</p>
		</details>`)
		.join('');

	return `
	<section style="padding: 3rem 2rem 4rem;">
		<div class="container" style="max-width: 700px;">
			<h2 style="font-size: 1.8rem; margin-bottom: 2rem; text-align: center;">Pricing FAQ</h2>
			${items}
		</div>
	</section>`;
}

function ctaSection(): string {
	return `
	<section style="padding: 4rem 2rem; text-align: center; background: var(--card-bg); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);">
		<div class="container" style="max-width: 600px;">
			<h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">Still not convinced?</h2>
			<p style="color: var(--muted); margin-bottom: 2rem;">
				That's fine. We weren't either. But it's free, it takes 30 seconds,
				and you'll have a disclaimer page before you finish reading this sentence.
			</p>
			<a href="/login" class="btn btn-primary" style="font-size: 1rem; padding: 0.8rem 2rem;">
				Get Started for Free
			</a>
			<p style="color: var(--muted); font-size: 0.75rem; margin-top: 0.5rem;">
				No credit card required. No credit card accepted. No credit card.
			</p>
		</div>
	</section>`;
}

function pricingFootnotes(): string {
	const notes: [number, string][] = [
		[1, '"Simple" and "transparent" are relative terms. Compared to most SaaS pricing pages, which require a PhD in Applied Mathematics and a ouija board to decode, ours is simple. Compared to a glass of water, it is not transparent. It is a web page.'],
		[2, 'Annual billing would require us to (a) build a payment system, (b) remember to charge you, and (c) exist as a company for an entire year. None of these prerequisites have been met. The "Save 20%" claim is technically accurate — 20% of $0 is $0, so you would save $0 annually, which is a real discount that we are genuinely offering.'],
		[3, 'Visitor limits are measured in "page views," which we define as "the number of times a browser requests your disclaimer page." We do not currently count page views. We do not have analytics. The limits listed are therefore theoretical maximums of a measurement system that does not exist, applied to traffic volumes we will almost certainly never reach.'],
		[4, '"Community support" means you can open a GitHub issue and wait. The community is you. You are the community. Support each other.'],
		[5, 'Page limits for paid tiers (25, 100, Unlimited) are aspirational. Since none of the paid tiers can be purchased, the actual page limit for all users is ${MAX_PAGES}. We have listed higher numbers because higher numbers make more expensive tiers look more valuable. This is standard SaaS practice. We learned it from watching.'],
		[6, 'The 3 upcoming tones are: Passive-Aggressive, Corporate Synergy, and Haiku. None of these are in development. "Passive-Aggressive" would require emotional intelligence we do not possess. "Corporate Synergy" would require us to understand what synergy means. "Haiku" would require us to count syllables, which is a form of math.'],
		[7, 'The analytics dashboard would show you how many people viewed your disclaimer page (few), how many read it (fewer), and how many were emotionally impacted by it (unknowable). Since the dashboard does not exist, all three numbers are simultaneously zero and infinite, in the quantum sense.'],
		[8, '"Priority disclaimer rendering" means your disclaimer page would be rendered with the same priority as every other disclaimer page, but we would feel better about it. There is no queue. There has never been a queue. If there were a queue, everyone would be first in it.'],
		[9, 'Custom CSS support is not currently in development, not on our roadmap, not in our backlog, and not in our thoughts. If this changes, we will update this footnote. Do not check back.'],
		[10, 'Seat limits are per-workspace. A "seat" is defined as one authenticated GitHub user. The concept of a "workspace" is defined in footnote 11. The concept of a "team" presupposes that multiple people would voluntarily coordinate their disclaimer-writing efforts, which is a scenario we find both unlikely and deeply moving.'],
		[11, 'A "shared disclaimer workspace" is a conceptual space in which multiple members of your team can collaboratively disclaim things. We have not built this. We have not designed this. We are not entirely sure what it means. But it tested well in focus groups (the focus group was one person, and that person was us, and we were not focused).'],
		[12, 'The audit log records every action taken on your disclaimers: who created them, who edited them, who read them (nobody), and who was emotionally affected by them (unknown). The audit log does not exist. If it did, it would be empty.'],
		[13, 'SAML SSO integration allows your team to sign in using your corporate identity provider, adding an enterprise-grade authentication layer to your joke disclaimer pages. This feature is not available because we do not know what SAML is. We have been told it involves XML. We have chosen not to investigate further.'],
		[14, 'Custom subdomain CNAME support would let you point your own domain at your disclaimer page, e.g. disclaimer.yourcompany.com. This would require DNS configuration, which is the leading cause of engineers saying "it works on my machine" while staring into the void. We have elected not to offer this.'],
		[15, 'A "dedicated disclaimer engineer" is a person (hypothetical) whose full-time job is writing disclaimers for your things. We have not hired this person. We have not posted the job listing. We have not written the job description. We have not created the role. The org chart does not exist. The org does not exist.'],
		[16, 'SLA stands for "Satire Level Agreement." Under this agreement, we guarantee a minimum satire uptime of 99.9%. In the event of a satire outage — defined as a period during which our content is accidentally helpful or sincere — affected customers will receive a formal written apology and a 0% credit on their next invoice of $0.00. The 0.1% downtime allowance works out to approximately 8.7 hours per year during which we are permitted to be accidentally useful. We have never come close.'],
		[17, 'SOC 2 stands for "Satire of Compliance, Second Edition." Our SOC 2 report is available upon request and consists of a single page that reads "We tried." The auditor was a rubber duck. The rubber duck found no issues.'],
		[18, '"24/7 support" means that at any hour of the day, on any day of the week, we will think about your problem. We will not necessarily do anything about it. But we will think about it. Sincerely. With furrowed brows. A response is not guaranteed, implied, or particularly likely. Average response time: heat death of the universe, plus or minus.'],
		[19, 'A "custom contract" is a legal document tailored to your organization\'s specific disclaimer needs. It would be drafted by our legal team, which does not exist, reviewed by your legal team, which presumably does, and signed by both parties, neither of whom would read it. The custom contract is not available because we do not have a legal team, a contracting process, or a pen.'],
		[20, 'This comparison table exists because every SaaS pricing page has one. It allows you to see at a glance which features you cannot access on which plan you cannot purchase. The checkmarks are decorative. The dashes are aspirational. The numbers are escalating. The table itself is load-bearing — if removed, the page would feel empty, and we would feel like we hadn\'t tried hard enough.'],
	];

	const items = notes
		.map(([n, text]) =>
			`<p id="fn${n}" style="margin-bottom: 0.6rem; text-indent: -1.2rem; padding-left: 1.2rem;"><sup>${n}</sup> ${text}</p>`
		)
		.join('\n\t\t\t');

	return `
	<section style="padding: 2.5rem 2rem; border-top: 1px solid var(--border);">
		<div style="max-width: 1200px; margin: 0 auto; font-size: 0.65rem; color: #a8a29e; line-height: 1.45;">
			${items}
			<p style="margin-top: 1rem;">All prices are in USD and are made up. Taxes may apply in jurisdictions where fictional transactions are taxable, which is hopefully none. Feature availability is subject to the features existing, which most of them do not. By visiting this pricing page you have not entered into any agreement, because there is nothing to agree to. You may leave at any time. You may have already left. We wouldn't know. We have no analytics.</p>
		</div>
	</section>`;
}

export function pricingPage(): string {
	return layout('Pricing', `
		${heroSection()}
		${tiersSection()}
		${comparisonTable()}
		${pricingFaqSection()}
		${ctaSection()}
		${pricingFootnotes()}
	`);
}
