import { layout, escapeHtml } from './layout';
import { MAX_PAGES } from '../env';

const fn = (n: number) => `<sup><a href="#fn${n}" class="fn-ref">${n}</a></sup>`;

interface MailtoTemplate { subject: string; body: string; }

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

function mailto(email: string, t: MailtoTemplate): string {
	return `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`;
}

const SALES_MAILTO: MailtoTemplate[] = [
	{ subject: 'I would like to speak with your sales team', body: 'Dear Sales Team,\n\nI understand you do not exist, but I am writing anyway.\n\n' },
	{ subject: 'Enterprise inquiry', body: 'Hello,\n\nI represent a company that would like to pay you money. I understand this is not something you are equipped to handle.\n\n' },
	{ subject: 'Pricing question', body: 'Hi,\n\nI have a question about your pricing. The question is: is it really $0? The answer appears to be yes. Thank you for your time.\n\n' },
	{ subject: 'Can I speak to a human', body: 'Hello,\n\nI would like to speak with someone in sales, support, or frankly anyone. I am flexible.\n\n' },
	{ subject: 'RFP for disclaimer infrastructure', body: 'Dear vendor,\n\nPlease find attached our Request for Proposal.\n\nThere is no attachment. We just wanted to see what would happen.\n\n' },
];

function pricingCard(name: string, price: string, period: string, features: string[], button: string): string {
	const featureList = features.map(f => `<li>${f}</li>`).join('');
	const tier = name.toLowerCase();
	return `
	<div class="card text-left" data-tier="${tier}" style="position: relative; display: flex; flex-direction: column;">
		<h3 style="font-size: 1.2rem;" class="mb-2">${escapeHtml(name)}<br><span class="tier-badge"></span></h3>
		<div class="mb-2">
			<span class="tier-price font-extrabold" style="font-size: 2.5rem;">${escapeHtml(price)}</span>
			<span class="tier-period text-muted">${escapeHtml(period)}</span>
		</div>
		<p class="text-muted text-xxs mb-4" style="min-height: 2.4rem;">${featureTagline(name)}</p>
		<ul class="feature-list" style="flex: 1;">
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
	<section class="text-center" style="padding: 5rem 2rem 3rem;">
		<h1 class="font-extrabold mb-2" style="font-size: 2.8rem;">
			Simple, transparent pricing.${fn(1)}
		</h1>
		<p id="pricing-subtitle" class="text-muted" style="font-size: 1.1rem; max-width: 520px; margin: 0 auto 1rem;">
			One plan that works. Three plans that don't. Choose wisely.
		</p>
		<div class="flex-center mb-2">
			<div style="display: inline-flex; border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden;">
				<button id="btn-monthly" class="btn btn-secondary text-xs" style="padding: 0.4rem 1rem; border-radius: 0;">Monthly</button>
				<button id="btn-annual" class="btn btn-ghost text-xs" style="padding: 0.4rem 1rem; border-radius: 0; border-left: 1px solid var(--border);">
					Annual <span class="text-accent" style="font-size: 0.7rem;">Save 20%</span>
				</button>
			</div>
		</div>
		<div id="billing-note" style="display: none; margin-top: 0.75rem; padding: 0.5rem 1.25rem; background: var(--accent); color: white; border-radius: var(--radius); font-size: 0.8rem; font-weight: 600; max-width: 480px; margin-left: auto; margin-right: auto;">
		</div>
	</section>`;
}

function tiersSection(): string {
	return `
	<section style="padding: 0 2rem 4rem;">
		<div class="container">
			<div class="pricing-grid">
				${pricingCard(
					'Free',
					'$0',
					'forever',
					[
						`${MAX_PAGES} disclaimer pages`,
						'2 tones (deadpan &amp; legalese)',
						'5 clauses per page',
						`1,000 visitors/mo${fn(2)}`,
						`Community support${fn(3)}`,
					],
					'<a href="/dashboard" class="btn btn-primary btn-block">Get Started</a>'
				)}
				${pricingCard(
					'Pro',
					'$9',
					'/mo',
					[
						`25 disclaimer pages${fn(4)}`,
						`2 tones + 3 upcoming${fn(5)}`,
						'Unlimited custom clauses',
						`50,000 visitors/mo${fn(2)}`,
						`Analytics dashboard${fn(6)}`,
						`Priority rendering${fn(7)}`,
						`Custom CSS${fn(8)}`,
					],
					'<span class="btn btn-disabled btn-block">Coming Eventually&trade;</span>'
				)}
				${pricingCard(
					'Team',
					'$29',
					'/mo per seat',
					[
						`100 disclaimer pages${fn(4)}`,
						'All tones (current &amp; future)',
						'Unlimited custom clauses',
						`500,000 visitors/mo${fn(2)}`,
						`Up to 25 seats${fn(9)}`,
						`Shared disclaimer workspace${fn(10)}`,
						`Audit log${fn(11)}`,
						`SAML SSO${fn(12)}`,
						`Custom subdomain CNAME${fn(13)}`,
					],
					'<span class="btn btn-disabled btn-block">Requires 3 Business Days&trade;</span>'
				)}
				${pricingCard(
					'Enterprise',
					'Contact us',
					'',
					[
						`Unlimited disclaimer pages${fn(4)}`,
						'All tones (current &amp; future)',
						'Unlimited custom clauses',
						`Unlimited visitors${fn(2)}`,
						`Unlimited seats${fn(9)}`,
						`Dedicated disclaimer engineer${fn(14)}`,
						`99.9% SLA${fn(15)}`,
						`SOC 2${fn(16)}`,
						`24/7 support${fn(17)}`,
						`Custom contract${fn(18)}`,
					],
					'<a href="' + mailto('no@atyourownri.sk', pick(SALES_MAILTO)) + '" class="btn btn-ghost btn-block">Contact Sales</a>'
				)}
			</div>
		</div>
	</section>`;
}

function comparisonTable(): string {
	const features: [string, string, string, string, string][] = [
		['Disclaimer pages' + fn(4),        `${MAX_PAGES}`, '25',         '100',        'Unlimited'],
		['Visitors/mo' + fn(2),             '1,000',        '50,000',     '500,000',    'Unlimited'],
		['Tones' + fn(5),                   '2',            '5',          'All',        'All'],
		['Clauses per page', '5',            'Unlimited',  'Unlimited',  'Unlimited'],
		['Seats' + fn(9),                   '1',            '1',          '25',         'Unlimited'],
		['Subdomain',               '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Custom verb',             '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Link back to your thing', '\u2713',       '\u2713',     '\u2713',     '\u2713'],
		['Priority rendering' + fn(7),      '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Custom CSS' + fn(8),              '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Analytics' + fn(6),               '\u2014',       '\u2713',     '\u2713',     '\u2713'],
		['Team workspace' + fn(10),         '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Audit log' + fn(11),              '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['SAML SSO' + fn(12),               '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Custom CNAME' + fn(13),           '\u2014',       '\u2014',     '\u2713',     '\u2713'],
		['Dedicated engineer' + fn(14),     '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['SLA' + fn(15),                    '\u2014',       '\u2014',     '\u2014',     '99.9%'],
		['SOC 2' + fn(16),                  '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['24/7 support' + fn(17),           '\u2014',       '\u2014',     '\u2014',     '\u2713'],
		['Custom contract' + fn(18),        '\u2014',       '\u2014',     '\u2014',     '\u2713'],
	];

	const rows = features.map(([feature, free, pro, team, enterprise]) =>
		`<tr>
			<td class="cmp-label">${feature}</td>
			<td>${free}</td>
			<td>${pro}</td>
			<td>${team}</td>
			<td>${enterprise}</td>
		</tr>`
	).join('');

	return `
	<section style="padding: 2rem 2rem 4rem;">
		<div class="container">
			<h2 class="section-title">Compare plans</h2>
			<p class="section-subtitle text-sm">
				A detailed breakdown of features you may or may not ever use.${fn(19)}
			</p>
			<div style="overflow-x: auto;">
				<table class="cmp-table">
					<thead>
						<tr style="background: var(--bg);">
							<th class="text-left" style="min-width: 180px;">Feature</th>
							<th>Free</th>
							<th>Pro</th>
							<th>Team</th>
							<th>Enterprise</th>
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
		['Our procurement team needs you to complete a security questionnaire.', 'We understand. We have pre-filled it. Every answer is "N/A." The PDF is 47 pages, 46 of which are blank. The remaining page says "We use one cookie and a Cloudflare Worker. The cookie is for login. The Worker is the product. There is nothing else to assess." Your procurement team will not accept this. We wish them well.'],
	];

	const items = faqs
		.map(([q, a]) => `
		<details class="card faq-item">
			<summary>${escapeHtml(q)}</summary>
			<p>${escapeHtml(a)}</p>
		</details>`)
		.join('');

	return `
	<section style="padding: 3rem 2rem 4rem;">
		<div class="container" style="max-width: 700px;">
			<h2 class="section-title mb-8">Pricing FAQ</h2>
			${items}
		</div>
	</section>`;
}

function ctaSection(): string {
	return `
	<section class="section text-center" style="background: var(--card-bg); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);">
		<div class="container" style="max-width: 600px;">
			<h2 class="section-title">Still not convinced?</h2>
			<p class="text-muted mb-8">
				That's fine. We weren't either. But it's free, it takes 30 seconds,
				and you'll have a disclaimer page before you finish reading this sentence.
			</p>
			<a href="/dashboard" class="btn btn-primary btn-lg">
				Get Started for Free
			</a>
			<p class="text-muted" style="font-size: 0.75rem; margin-top: 0.5rem;">
				No credit card required. No credit card accepted. No credit card.
			</p>
			<p class="text-muted" style="font-size: 0.75rem; margin-top: 0.25rem;">
				Prefer a guided experience? <a href="/demo" style="color: var(--accent);">Book a demo</a>.
			</p>
		</div>
	</section>`;
}

function pricingFootnotes(): string {
	const notes: [number, string][] = [
		[1, '"Simple" and "transparent" are relative terms. Compared to most SaaS pricing pages, which require a PhD in Applied Mathematics and a ouija board to decode, ours is simple. Compared to a glass of water, it is not transparent. It is a web page.'],
		[2, 'Visitor limits are measured in "page views," which we define as "the number of times a browser requests your disclaimer page." We do not currently count page views. We do not have analytics. The limits listed are therefore theoretical maximums of a measurement system that does not exist, applied to traffic volumes we will almost certainly never reach.'],
		[3, '"Community support" means you can open a GitHub issue and wait. The community is you. You are the community. Support each other.'],
		[4, `Page limits for paid tiers (25, 100, Unlimited) are aspirational. Since none of the paid tiers can be purchased, the actual page limit for all users is ${MAX_PAGES}. We have listed higher numbers because higher numbers make more expensive tiers look more valuable. This is standard SaaS practice. We learned it from watching.`],
		[5, 'The 3 upcoming tones are: Passive-Aggressive, Corporate Synergy, and Haiku. None of these are in development. "Passive-Aggressive" would require emotional intelligence we do not possess. "Corporate Synergy" would require us to understand what synergy means. "Haiku" would require us to count syllables, which is a form of math.'],
		[6, 'The analytics dashboard would show you how many people viewed your disclaimer page (few), how many read it (fewer), and how many were emotionally impacted by it (unknowable). Since the dashboard does not exist, all three numbers are simultaneously zero and infinite, in the quantum sense.'],
		[7, '"Priority disclaimer rendering" means your disclaimer page would be rendered with the same priority as every other disclaimer page, but we would feel better about it. There is no queue. There has never been a queue. If there were a queue, everyone would be first in it.'],
		[8, 'Custom CSS support is not currently in development, not on our roadmap, not in our backlog, and not in our thoughts. If this changes, we will update this footnote. Do not check back.'],
		[9, 'Seat limits are per-workspace. A "seat" is defined as one authenticated GitHub user. The concept of a "workspace" is defined in footnote 10. The concept of a "team" presupposes that multiple people would voluntarily coordinate their disclaimer-writing efforts, which is a scenario we find both unlikely and deeply moving.'],
		[10, 'A "shared disclaimer workspace" is a conceptual space in which multiple members of your team can collaboratively disclaim things. We have not built this. We have not designed this. We are not entirely sure what it means. But it tested well in focus groups (the focus group was one person, and that person was us, and we were not focused).'],
		[11, 'The audit log records every action taken on your disclaimers: who created them, who edited them, who read them (nobody), and who was emotionally affected by them (unknown). The audit log does not exist. If it did, it would be empty.'],
		[12, 'SAML SSO integration allows your team to sign in using your corporate identity provider, adding an enterprise-grade authentication layer to your joke disclaimer pages. This feature is not available because we do not know what SAML is. We have been told it involves XML. We have chosen not to investigate further.'],
		[13, 'Custom subdomain CNAME support would let you point your own domain at your disclaimer page, e.g. disclaimer.yourcompany.com. This would require DNS configuration, which is the leading cause of engineers saying "it works on my machine" while staring into the void. We have elected not to offer this.'],
		[14, 'A "dedicated disclaimer engineer" is a person (hypothetical) whose full-time job is writing disclaimers for your things. We have not hired this person. We have not posted the job listing. We have not written the job description. We have not created the role. The org chart does not exist. The org does not exist.'],
		[15, 'SLA stands for "Satire Level Agreement." Under this agreement, we guarantee a minimum satire uptime of 99.9%. In the event of a satire outage — defined as a period during which our content is accidentally helpful or sincere — affected customers will receive a formal written apology and a 0% credit on their next invoice of $0.00. The 0.1% downtime allowance works out to approximately 8.7 hours per year during which we are permitted to be accidentally useful. We have never come close.'],
		[16, 'SOC 2 stands for "Satire of Compliance, Second Edition." Our SOC 2 report is available upon request and consists of a single page that reads "We tried." The auditor was a rubber duck. The rubber duck found no issues.'],
		[17, '"24/7 support" means that at any hour of the day, on any day of the week, we will think about your problem. We will not necessarily do anything about it. But we will think about it. Sincerely. With furrowed brows. A response is not guaranteed, implied, or particularly likely. Average response time: heat death of the universe, plus or minus.'],
		[18, 'A "custom contract" is a legal document tailored to your organization\'s specific disclaimer needs. It would be drafted by our legal team, which does not exist, reviewed by your legal team, which presumably does, and signed by both parties, neither of whom would read it. The custom contract is not available because we do not have a legal team, a contracting process, or a pen.'],
		[19, 'This comparison table exists because every SaaS pricing page has one. It allows you to see at a glance which features you cannot access on which plan you cannot purchase. The checkmarks are decorative. The dashes are aspirational. The numbers are escalating. The table itself is load-bearing — if removed, the page would feel empty, and we would feel like we hadn\'t tried hard enough.'],
	];

	const items = notes
		.map(([n, text]) =>
			`<p id="fn${n}" class="fn-item"><sup>${n}</sup> ${text}</p>`
		)
		.join('\n\t\t\t');

	return `
	<section class="fn-section">
		<div>
			${items}
			<p style="margin-top: 1rem;">All prices are in USD and are made up. Taxes may apply in jurisdictions where fictional transactions are taxable, which is hopefully none. Feature availability is subject to the features existing, which most of them do not. By visiting this pricing page you have not entered into any agreement, because there is nothing to agree to. You may leave at any time. You may have already left. We wouldn't know. We have no analytics.</p>
		</div>
	</section>`;
}

function annualToggleScript(): string {
	return `
	<script>
	(function() {
		var monthly = document.getElementById('btn-monthly');
		var annual = document.getElementById('btn-annual');
		var banner = document.getElementById('billing-note');
		var subtitle = document.getElementById('pricing-subtitle');

		var tiers = {
			free:       { price: '$0',  period: 'forever',      annual: '$0',                   aPeriod: 'forever',       savings: 'You save $0.00/yr' },
			pro:        { price: '$9',  period: '/mo',           annual: '$86.40',               aPeriod: '/yr',           savings: 'You save $21.60/yr. We save the trouble of collecting it.' },
			team:       { price: '$29', period: '/mo per seat',  annual: '$278.40',              aPeriod: '/yr per seat',  savings: 'You save $69.60/yr per seat. The seats do not exist. Neither does the invoice.' },
			enterprise: { price: 'Contact us', period: '',       annual: 'Contact us annually',  aPeriod: '',              savings: 'You save an undisclosed amount' }
		};

		var messages = [
			'\\u{1f389} You are saving $0.00/yr on the Free plan! That\\u2019s $0.00 more than you were saving before!',
			'\\u{1f4b8} Annual savings applied. Total savings across all plans: $0.00. We are thrilled for you.',
			'\\u{1f3c6} You\\u2019ve unlocked annual pricing. The prices are different numbers now. The amount you owe remains $0.',
			'\\u{2728} Annual billing: same price, bigger number, longer commitment to a product you are not paying for.',
			'\\u{1f4c9} Fun fact: your annual savings of $0.00, invested at 7% over 30 years, would be worth $0.00.',
		];
		var msgIndex = 0;

		function setMode(isAnnual) {
			monthly.className = isAnnual ? 'btn btn-ghost text-xs' : 'btn btn-secondary text-xs';
			monthly.style.borderRadius = '0';
			annual.className = isAnnual ? 'btn btn-secondary text-xs' : 'btn btn-ghost text-xs';
			annual.style.borderRadius = '0';

			var cards = document.querySelectorAll('[data-tier]');
			for (var i = 0; i < cards.length; i++) {
				var card = cards[i];
				var data = tiers[card.getAttribute('data-tier')];
				if (!data) continue;

				var priceEl = card.querySelector('.tier-price');
				var periodEl = card.querySelector('.tier-period');
				var existingSavings = card.querySelector('.tier-savings');
				if (existingSavings) existingSavings.remove();

				if (isAnnual) {
					priceEl.innerHTML = '<span style="text-decoration: line-through; opacity: 0.4; font-size: 1.4rem;">'
						+ data.price + '<\\/span> ' + data.annual;
					periodEl.textContent = data.aPeriod;
					var badge = document.createElement('p');
					badge.className = 'tier-savings';
					badge.style.cssText = 'color: var(--accent); font-size: 0.75rem; font-weight: 600; margin-top: 0.25rem;';
					badge.textContent = data.savings;
					periodEl.parentNode.insertBefore(badge, periodEl.nextSibling);
				} else {
					priceEl.textContent = data.price;
					periodEl.textContent = data.period;
				}
			}

			if (isAnnual) {
				banner.textContent = messages[msgIndex % messages.length];
				banner.style.display = 'block';
				msgIndex++;
				subtitle.textContent = 'One plan that works. Three plans that still don\\u2019t. But annually.';
			} else {
				banner.style.display = 'none';
				subtitle.textContent = 'One plan that works. Three plans that don\\u2019t. Choose wisely.';
			}
		}

		monthly.addEventListener('click', function() { setMode(false); });
		annual.addEventListener('click', function() { setMode(true); });
	})();
	</script>`;
}

function badgeScript(): string {
	return `
	<script>
	(function() {
		var groups = [
			{ free: 'MOST HONEST',        pro: 'MOST POPULAR',         team: 'MOST AMBITIOUS',         enterprise: 'MOST FICTIONAL' },
			{ free: 'ONLY REAL',           pro: 'BEST VALUE',           team: 'BEST INTENTIONS',        enterprise: 'LEAST LIKELY' },
			{ free: 'STAFF PICK',          pro: 'FAN FAVOURITE',        team: 'CRITIC\\u2019S CHOICE',    enterprise: 'AUDIENCE AWARD' },
			{ free: 'ACTUALLY WORKS',      pro: 'ALMOST EXISTS',        team: 'THEORETICALLY POSSIBLE', enterprise: 'PURELY DECORATIVE' },
			{ free: 'LEAST FICTIONAL',     pro: 'EDITOR\\u2019S CHOICE',  team: 'MOST OPTIMISTIC',        enterprise: 'MOST IMPRESSIVE' },
			{ free: 'TRIED AND TRUE',      pro: 'HIGHLY ANTICIPATED',   team: 'CROWD PLEASER',          enterprise: 'AWARD PENDING' },
			{ free: 'CERTIFIED REAL',      pro: 'ALMOST READY',         team: 'NEARLY PLAUSIBLE',       enterprise: 'COMPLETELY MADE UP' },
			{ free: 'HUMBLE FAVOURITE',    pro: 'TOP SELLER',           team: 'RISING STAR',            enterprise: 'LEGEND' },
			{ free: 'PEOPLE\\u2019S CHOICE', pro: 'BEST IN CLASS',        team: 'MOST SEATS',             enterprise: 'MOST LETTERS' },
			{ free: 'THE ORIGINAL',        pro: 'THE SEQUEL',           team: 'THE FRANCHISE',          enterprise: 'THE REBOOT' },
		];
		var pick = groups[Math.floor(Math.random() * groups.length)];
		var style = 'background:var(--accent);color:white;font-size:0.6rem;font-weight:700;padding:0.2rem 0.6rem;border-radius:99px;vertical-align:middle;white-space:nowrap;';
		var tiers = Object.keys(pick);
		for (var i = 0; i < tiers.length; i++) {
			var card = document.querySelector('[data-tier="' + tiers[i] + '"]');
			if (!card) continue;
			var el = card.querySelector('.tier-badge');
			if (el) {
				el.textContent = pick[tiers[i]];
				el.style.cssText = style;
			}
			var weights = { free: '1px', pro: '2px', team: '1.5px', enterprise: '1px' };
			card.style.boxShadow = 'inset 0 ' + weights[tiers[i]] + ' 0 var(--accent)';
		}
	})();
	</script>`;
}

export function pricingPage(host: string): string {
	return layout('Pricing', `
		${heroSection()}
		${tiersSection()}
		${comparisonTable()}
		${pricingFaqSection()}
		${ctaSection()}
		${pricingFootnotes()}
		${badgeScript()}
		${annualToggleScript()}
	`, {
		host,
		meta: {
			description: 'Free forever. No credit card, no catch, no revenue model. All tiers are identical.',
			ogTitle: `Pricing — ${host}`,
			ogDescription: 'Three pricing tiers, all free, all identical. Enterprise inquiries welcome.',
		},
	});
}

export function demoPage(host: string): string {
	return layout('Book a Demo', `
		<section class="section">
			<div class="container" style="max-width: 640px;">
				<p class="kicker mb-4">Enterprise</p>
				<h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem;">
					Book a Demo
				</h1>
				<p class="text-muted mb-10" style="max-width: 560px;">
					The demo is the product. You are already using it.
				</p>

				<div class="card mb-6">
					<h3 style="font-size: 1.1rem; margin-bottom: 0.75rem;">What happens on a demo call</h3>
					<p class="text-muted text-sm" style="line-height: 1.8; margin-bottom: 1rem;">
						A Solutions Engineer joins a 30-minute Zoom call, shares their screen, navigates
						to the landing page you just came from, reads it to you, and then asks if you
						have any questions. You do not. The call could have been a link. The link is
						<a href="/" style="color: var(--accent);">${host}</a>. You are already here.
					</p>
					<p class="text-muted text-sm" style="line-height: 1.8;">
						The Solutions Engineer does not exist. We do not have Solutions Engineers. We do
						not have solutions. We have a website that makes disclaimer pages. You have seen it.
						The demo is over. It lasted the time it took you to read this paragraph.
					</p>
				</div>

				<div class="card mb-6">
					<h3 style="font-size: 1.1rem; margin-bottom: 0.75rem;">Typical demo agenda</h3>
					<ol style="margin: 0 0 0 1.5rem; list-style: decimal; color: var(--muted); font-size: 0.9rem; line-height: 2;">
						<li>Introductions and small talk about the weather (3 min)</li>
						<li>Ask what brings you here today &mdash; you will say "disclaimers" (2 min)</li>
						<li>Share screen and show you the landing page you already saw (5 min)</li>
						<li>Click "Get Started" in slow motion (1 min)</li>
						<li>Create a disclaimer page while narrating each field (8 min)</li>
						<li>Show you the generated disclaimer and pause for effect (2 min)</li>
						<li>"Any questions?" &mdash; there are never questions (3 min)</li>
						<li>Mention pricing is free; watch you process this information (2 min)</li>
						<li>Awkward silence where the upsell would go if we had one (2 min)</li>
						<li>Promise to "send over some resources" (a link to this website) (2 min)</li>
					</ol>
					<p class="text-muted text-xs" style="margin-top: 0.75rem;">
						Total: 30 minutes. Net information transferred: 0. Carbon footprint: nonzero.
					</p>
				</div>

				<div class="card mb-6">
					<h3 style="font-size: 1.1rem; margin-bottom: 0.75rem;">Select a time</h3>
					<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 0.75rem;">
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Mon 9:00 AM</span>
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Mon 2:00 PM</span>
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Tue 10:00 AM</span>
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Wed 11:00 AM</span>
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Thu 3:00 PM</span>
						<span class="btn btn-disabled text-xs" style="cursor: not-allowed;">Fri 1:00 PM</span>
					</div>
					<p class="text-muted text-xs">
						All slots are permanently unavailable. Derek is in a meeting. Derek is always in a meeting.
					</p>
				</div>

				<div class="text-center mb-6">
					<p class="text-muted mb-4">
						Or skip the demo entirely, which is what we recommend:
					</p>
					<a href="/dashboard" class="btn btn-primary btn-lg">Just Use the Product</a>
					<p class="text-muted" style="font-size: 0.75rem; margin-top: 0.5rem;">
						No call required. No call available. No call.
					</p>
				</div>
			</div>
		</section>
	`, {
		host,
		meta: {
			description: 'Book a 30-minute call where we show you the website you are already on.',
			ogTitle: `Book a Demo — ${host}`,
			ogDescription: 'The demo is the product. You are already using it.',
		},
	});
}
