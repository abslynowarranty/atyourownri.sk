import { layout, escapeHtml } from './layout';

const fn = (n: number) => `<sup><a href="#fn${n}" style="color: var(--muted); text-decoration: none; font-size: 0.7em;">${n}</a></sup>`;

function heroSection(): string {
	return `
	<section style="text-align: center; padding: 6rem 2rem 4rem;">
		<h1 style="font-size: 3rem; font-weight: 800; margin-bottom: 0.5rem;">
			Use atyourownri.sk at your own risk.
		</h1>
		<p style="color: var(--muted); font-size: 1.1rem; max-width: 500px; margin: 0 auto 2rem;">
			<em>Disclaimer pages for things that probably don't need them. This is satire. Obviously.</em>
		</p>
		<a href="/login" class="btn btn-primary" style="font-size: 1rem; padding: 0.8rem 2rem;">
			Get Started &mdash; It's Free<sup style="font-size: 0.6em;">1</sup>
		</a>
	</section>`;
}

function howItWorksSection(): string {
	return `
	<section style="padding: 3rem 2rem; text-align: center;">
		<div class="container">
			<h2 style="font-size: 1.8rem; margin-bottom: 2rem;">How it works</h2>
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
				<div class="card">
					<div style="font-size: 2rem; margin-bottom: 0.5rem;">1.</div>
					<h3>Sign in</h3>
					<p style="color: var(--muted); font-size: 0.9rem;">With GitHub, because every SaaS needs OAuth.${fn(2)}</p>
				</div>
				<div class="card">
					<div style="font-size: 2rem; margin-bottom: 0.5rem;">2.</div>
					<h3>Pick a slug</h3>
					<p style="color: var(--muted); font-size: 0.9rem;">Your thing gets its own subdomain. Very professional.</p>
				</div>
				<div class="card">
					<div style="font-size: 2rem; margin-bottom: 0.5rem;">3.</div>
					<h3>Share it</h3>
					<p style="color: var(--muted); font-size: 0.9rem;">
						Link to your disclaimer page. Nobody will read it.${fn(3)} That's the point.
					</p>
				</div>
			</div>
		</div>
	</section>`;
}

function pricingSection(): string {
	return `
	<section style="padding: 4rem 2rem; text-align: center;" id="pricing">
		<div class="container">
			<h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">Pricing</h2>
			<p style="color: var(--muted); margin-bottom: 2rem;">Simple, transparent, and largely fictional.${fn(4)}</p>
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem;">
				${pricingCard(
					'Free',
					'$0',
					'forever',
					[
						'5 disclaimer pages',
						'Both tones (deadpan &amp; legalese)',
						'Custom clauses',
						`Unlimited visitors${fn(5)}`,
					],
					'<a href="/login" class="btn btn-primary" style="width: 100%;">Get Started</a>'
				)}
				${pricingCard(
					'Pro',
					'$9',
					'/mo',
					[
						'Everything in Free',
						`Unlimited pages${fn(6)}`,
						`Priority disclaimer rendering${fn(7)}`,
						`Custom CSS${fn(8)}`,
					],
					'<span class="btn btn-disabled" style="width: 100%; display: block; text-align: center;">Coming Eventually&trade;</span>'
				)}
				${pricingCard(
					'Enterprise',
					'Contact us',
					'',
					[
						'Everything in Pro',
						`Dedicated disclaimer engineer${fn(9)}`,
						`SLA${fn(10)}`,
						`SOC 2${fn(11)}`,
						`24/7 support${fn(12)}`,
					],
					'<a href="mailto:no@atyourownri.sk" class="btn btn-ghost" style="width: 100%;">Contact Sales</a>'
				)}
			</div>
		</div>
	</section>`;
}

function pricingCard(name: string, price: string, period: string, features: string[], button: string): string {
	// Features may contain footnote HTML, so no escaping
	const featureList = features.map(f => `<li style="padding: 0.3rem 0;">${f}</li>`).join('');
	return `
	<div class="card" style="text-align: left;">
		<h3 style="font-size: 1.2rem; margin-bottom: 0.5rem;">${escapeHtml(name)}</h3>
		<div style="margin-bottom: 1rem;">
			<span style="font-size: 2.5rem; font-weight: 800;">${escapeHtml(price)}</span>
			<span style="color: var(--muted);">${escapeHtml(period)}</span>
		</div>
		<ul style="list-style: none; margin-bottom: 1.5rem; color: var(--muted); font-size: 0.9rem;">
			${featureList}
		</ul>
		${button}
	</div>`;
}

function faqSection(): string {
	const faqs: [string, string][] = [
		['Is this a real service?', 'Technically, yes. The disclaimers are real web pages that really exist on the real internet. Whether that makes this "real" is a philosophical question we are not equipped to answer.'],
		['Do I need a disclaimer?', 'Absolutely not. But do you need a coffee mug that says "World\'s Best Boss"? Need is not the point.'],
		['Is this legally binding?', 'This is as legally binding as a pinky promise made by a stranger on the bus.'],
		['Can I use this for my actual product?', 'You can. At your own risk.'],
		['Why GitHub login?', 'Because every SaaS needs an OAuth provider, and GitHub was right there.'],
		['What happens if I need more than 5 pages?', 'You don\'t. But if you think you do, please re-evaluate your life choices.'],
		['Where is my data stored?', 'On a Cloudflare server, somewhere in the world, probably near a coast. Beyond that, it\'s none of our business. Literally. We don\'t look at it.'],
		['Can I delete my account?', 'Yes. Can you delete the memory of having made one? That\'s on you.'],
	];

	const items = faqs
		.map(
			([q, a]) => `
		<details class="card" style="margin-bottom: 0.75rem; cursor: pointer;">
			<summary style="font-weight: 600; padding: 0.25rem 0;">${escapeHtml(q)}</summary>
			<p style="color: var(--muted); margin-top: 0.5rem; font-size: 0.95rem;">${escapeHtml(a)}</p>
		</details>`
		)
		.join('');

	return `
	<section style="padding: 4rem 2rem;" id="faq">
		<div class="container" style="max-width: 700px;">
			<h2 style="font-size: 1.8rem; margin-bottom: 0.25rem; text-align: center;">F.A.Q.</h2>
			<p style="color: var(--muted); margin-bottom: 2rem; text-align: center; font-size: 0.9rem;">
				Fundamentally Ambiguous Quantifications
			</p>
			${items}
		</div>
	</section>`;
}

function footnotesSection(): string {
	const notes: [number, string][] = [
		[1, '"Free" as in both "free beer" and "free as in we literally cannot charge you." We have no payment infrastructure. We looked into it. It seemed hard. If you would like to pay us, you may Venmo a stranger and pretend it was us.'],
		[2, 'We are not affiliated with, endorsed by, or even acknowledged by GitHub, Inc. They do not know we exist, and we intend to keep it that way. The use of GitHub OAuth does not imply a partnership, sponsorship, or any form of relationship beyond "we read their docs."'],
		[3, 'Based on internal projections. Actual readership of disclaimer pages across the internet is estimated at 0.003%, which is lower than the percentage of people who read software license agreements, which is itself lower than the percentage of people who read terms of service, which is itself lower than the percentage of people who read footnotes like this one. You are statistically remarkable.'],
		[4, '"Largely fictional" should not be interpreted as "entirely fictional." The Free tier is real. The prices listed for other tiers are real numbers that we made up. The distinction is important to no one.'],
		[5, '"Unlimited" is limited by the physical constraints of the observable universe, the capacity of Cloudflare\'s global network, and the number of people who would voluntarily visit a disclaimer page. In practice, the latter is the binding constraint.'],
		[6, 'The Pro tier does not exist. The "unlimited pages" feature therefore also does not exist. We are describing a hypothetical capability of a hypothetical product at a hypothetical price point. This is, in retrospect, how most SaaS pricing pages work.'],
		[7, '"Priority disclaimer rendering" means your disclaimer page would be rendered with the same priority as every other disclaimer page, but we would feel better about it.'],
		[8, 'Custom CSS support is not currently in development, not on our roadmap, not in our backlog, and not in our thoughts. If this changes, we will update this footnote. Do not check back.'],
		[9, 'A "dedicated disclaimer engineer" is a person (hypothetical) whose full-time job is writing disclaimers for your things. We have not hired this person. We have not posted the job listing. We have not written the job description. We have not created the role. The org chart does not exist. The org does not exist.'],
		[10, 'SLA stands for "Satire Level Agreement." Under this agreement, we guarantee a minimum satire uptime of 99.9%. In the event of a satire outage — defined as a period during which our content is accidentally helpful or sincere — affected customers will receive a formal written apology and a 0% credit on their next invoice of $0.00.'],
		[11, 'SOC 2 stands for "Satire of Compliance, Second Edition." Our SOC 2 report is available upon request and consists of a single page that reads "We tried." The auditor was a rubber duck. The rubber duck found no issues.'],
		[12, '"24/7 support" means that at any hour of the day, on any day of the week, we will think about your problem. We will not necessarily do anything about it. But we will think about it. Sincerely. With furrowed brows. A response is not guaranteed, implied, or particularly likely. Average response time: heat death of the universe, plus or minus.'],
	];

	const items = notes
		.map(([n, text]) =>
			`<p id="fn${n}" style="margin-bottom: 0.6rem; text-indent: -1.2rem; padding-left: 1.2rem;"><sup>${n}</sup> ${text}</p>`
		)
		.join('\n\t\t\t');

	return `
	<section style="padding: 3rem 2rem; border-top: 1px solid var(--border);">
		<div class="container" style="max-width: 700px;">
			<div style="font-size: 0.7rem; color: #a8a29e; line-height: 1.5;">
			${items}
			<p style="margin-top: 1rem;">All rights reserved. No rights exercised. Some rights imagined. Product may contain traces of irony. Void where prohibited, which is hopefully nowhere because we really don't want to deal with that. By reading this footnote section in its entirety, you have agreed to nothing, gained nothing, and lost approximately 90 seconds you will never get back. We are sorry. We are not sorry. Both of these statements are true simultaneously, in a manner consistent with our SOC 2${fn(11)} certification.</p>
			</div>
		</div>
	</section>`;
}

export function termsPage(): string {
	return layout('Terms of Service', `
	<section style="padding: 4rem 2rem;">
		<div class="container" style="max-width: 700px;">
			<h1 style="font-size: 2rem; margin-bottom: 1rem;">Terms of Service</h1>
			<p style="color: var(--muted); margin-bottom: 2rem;"><em>Last updated: when we felt like it</em></p>

			<div style="line-height: 1.8; color: var(--fg);">
				<h3 style="margin-top: 1.5rem;">1. Acceptance</h3>
				<p>By using this service, you accept these terms. If you do not accept these terms, you may close this tab. We won't know. We have no analytics.</p>

				<h3 style="margin-top: 1.5rem;">2. The Service</h3>
				<p>atyourownri.sk provides disclaimer pages. That's it. That's the service. We're not sure why you need us to spell this out, but here we are.</p>

				<h3 style="margin-top: 1.5rem;">3. Your Account</h3>
				<p>You get one. It comes with 5 pages. Guard them wisely, for they are all you shall receive.</p>

				<h3 style="margin-top: 1.5rem;">4. Prohibited Uses</h3>
				<p>Don't use this service for anything illegal. Also, don't use it for anything legal that you should probably handle with an actual lawyer. We are not lawyers. This is a website that makes joke disclaimer pages.</p>

				<h3 style="margin-top: 1.5rem;">5. Limitation of Liability</h3>
				<p>Our liability is limited to exactly $0.00, which coincidentally is what you paid us.</p>

				<h3 style="margin-top: 1.5rem;">6. Changes</h3>
				<p>We may change these terms at any time. We will not notify you because we don't have your email. We only have your GitHub username, and we're not going to open an issue on your repos.</p>

				<h3 style="margin-top: 1.5rem;">7. Governing Law</h3>
				<p>These terms are governed by the law of common sense, and the vibe of the universe.</p>
			</div>
		</div>
	</section>`);
}

export function privacyPage(): string {
	return layout('Privacy Policy', `
	<section style="padding: 4rem 2rem;">
		<div class="container" style="max-width: 700px;">
			<h1 style="font-size: 2rem; margin-bottom: 1rem;">Privacy Policy</h1>
			<p style="color: var(--muted); margin-bottom: 2rem;"><em>Last updated: just now, probably</em></p>

			<div style="line-height: 1.8; color: var(--fg);">
				<h3 style="margin-top: 1.5rem;">What we collect</h3>
				<p>Your GitHub username and user ID. That's it. We didn't even want that much, but OAuth requires it.</p>

				<h3 style="margin-top: 1.5rem;">What we don't collect</h3>
				<p>Your email, your location, your browsing habits, your hopes, your dreams, your fears, your shopping preferences, or your mother's maiden name.</p>

				<h3 style="margin-top: 1.5rem;">Cookies</h3>
				<p>We use one (1) cookie. It's a session cookie. It keeps you logged in. It is not tracking you. It does not know where you live. It is just a cookie.</p>

				<h3 style="margin-top: 1.5rem;">Third parties</h3>
				<p>We use GitHub for login and Cloudflare for hosting. Both of those companies have privacy policies that are longer than this entire website. Go read those if you want a real scare.</p>

				<h3 style="margin-top: 1.5rem;">Data retention</h3>
				<p>We keep your data for as long as your account exists. If you delete your account, we delete your data. Revolutionary, we know.</p>

				<h3 style="margin-top: 1.5rem;">Contact</h3>
				<p>If you have privacy concerns, you may contact us at <a href="mailto:no@atyourownri.sk">no@atyourownri.sk</a>. We will read your email and nod thoughtfully.</p>
			</div>
		</div>
	</section>`);
}

export function landingPage(): string {
	return layout('At Your Own Risk as a Service', `
		${heroSection()}
		${howItWorksSection()}
		${pricingSection()}
		${faqSection()}
		${footnotesSection()}
	`);
}
