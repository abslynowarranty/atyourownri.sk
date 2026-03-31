import { layout, escapeHtml } from './layout';
import { MAX_PAGES } from '../env';

const fn = (n: number) => `<sup><a href="#fn${n}" class="fn-ref">${n}</a></sup>`;

function heroSection(host: string): string {
	return `
	<section class="text-center" style="padding: 6rem 2rem 3rem;">
		<p class="kicker mb-4">
			Disclaimer Infrastructure for the Modern Web&trade;
		</p>
		<h1 style="font-size: 3.2rem; font-weight: 800; margin-bottom: 1rem; line-height: 1.15;">
			Every thing deserves a disclaimer.
		</h1>
		<p class="text-muted" style="font-size: 1.15rem; max-width: 560px; margin: 0 auto 1rem;">
			The industry-leading${fn(1)} platform for generating disclaimer pages
			for things that probably don't need them.
		</p>
		<p class="text-muted" style="font-size: 0.95rem; max-width: 480px; margin: 0 auto 2.5rem;">
			Use ${host} at your own risk. <em>This is satire. Obviously.</em>
		</p>
		<div class="flex-center" style="gap: 1rem;">
			<a href="/dashboard" class="btn btn-primary btn-lg">
				Get Started &mdash; It's Free<sup style="font-size: 0.6em;">2</sup>
			</a>
			<a href="/pricing" class="btn btn-ghost btn-lg">
				Pricing
			</a>
		</div>
	</section>`;
}

function socialProofSection(): string {
	return `
	<section class="text-center" style="padding: 2rem 2rem 3rem; border-top: 1px solid var(--border);">
		<div class="container">
			<p class="text-muted text-xxs" style="text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 1.5rem;">
				Companies that could have used us${fn(3)}
			</p>
			<div class="flex-center font-bold" style="gap: 3rem; color: var(--muted); font-size: 1.1rem; letter-spacing: 0.05em;">
				<span style="opacity: 0.7;" title="The blood tests needed a disclaimer.">Theranos</span>
				<span style="opacity: 0.6;" title="The festival needed a disclaimer.">Fyre Festival</span>
				<span style="opacity: 0.7;" title="The business model needed a disclaimer.">Pets.com</span>
				<span style="opacity: 0.6;" title="The Nucleus needed a disclaimer.">Hooli</span>
				<span style="opacity: 0.7;" title="The juice needed a disclaimer.">Juicero</span>
			</div>
		</div>
	</section>`;
}

function metricsSection(): string {
	return `
	<section class="text-center" style="padding: 3rem 2rem;">
		<div class="container">
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 2rem;">
				<div>
					<div class="metric-value">99.9%</div>
					<p class="metric-label">Satire uptime${fn(4)}</p>
				</div>
				<div>
					<div class="metric-value">&lt;50ms</div>
					<p class="metric-label">Disclaimer delivery${fn(5)}</p>
				</div>
				<div>
					<div class="metric-value">0</div>
					<p class="metric-label">Lawsuits prevented${fn(6)}</p>
				</div>
				<div>
					<div class="metric-value">100%</div>
					<p class="metric-label">Organic, free-range HTML${fn(7)}</p>
				</div>
			</div>
		</div>
	</section>`;
}

function howItWorksSection(): string {
	return `
	<section class="text-center" style="padding: 3rem 2rem 4rem;" id="how-it-works">
		<div class="container">
			<h2 class="section-title">How it works</h2>
			<p class="section-subtitle">Three steps. No credit card. No demo call. No sales team.</p>
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
				<div class="card">
					<div class="step-number">1.</div>
					<h3>Sign in</h3>
					<p class="text-muted text-sm">With GitHub, because every SaaS needs OAuth.${fn(8)}</p>
				</div>
				<div class="card">
					<div class="step-number">2.</div>
					<h3>Pick a slug</h3>
					<p class="text-muted text-sm">
						Your thing gets its own subdomain. Very professional.
						Very enterprise-ready.${fn(9)}
					</p>
				</div>
				<div class="card">
					<div class="step-number">3.</div>
					<h3>Share it</h3>
					<p class="text-muted text-sm">
						Link to your disclaimer page. Nobody will read it.${fn(10)} That's the point.
					</p>
				</div>
			</div>
		</div>
	</section>`;
}

function valuePropSection(host: string): string {
	return `
	<section class="section">
		<div class="container">
			<h2 class="section-title">
				Why ${host}?
			</h2>
			<p class="section-subtitle" style="margin-bottom: 2.5rem;">
				Because the world needed one more SaaS product. Here it is.
			</p>
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
				<div class="card">
					<h3 class="mb-2">Two distinct tones</h3>
					<p class="text-muted text-sm">
						Choose <strong>Deadpan</strong> for the minimalist who communicates through silence,
						or <strong>Legalese</strong> for the unhinged WHEREAS energy. Both are equally
						legally meaningless.
					</p>
				</div>
				<div class="card">
					<h3 class="mb-2">Custom risk clauses</h3>
					<p class="text-muted text-sm">
						Emotional damage? Existential dread? Bad vibes? Choose from our curated selection
						of risks, or write your own. The sky is the limit. The limit is also a risk.
					</p>
				</div>
				<div class="card">
					<h3 class="mb-2">Global edge network</h3>
					<p class="text-muted text-sm">
						Your disclaimers are served from Cloudflare's global network across 300+ cities.${fn(11)}
						Because when someone ignores your disclaimer, they should be able to do it fast.
					</p>
				</div>
				<div class="card">
					<h3 class="mb-2">Subdomain vanity</h3>
					<p class="text-muted text-sm">
						Every disclaimer gets its own subdomain. <code>your-thing.${host}</code>.
						Put it in your README. Put it in your email signature. Put it on your resume.
						We won't judge.
					</p>
				</div>
				<div class="card">
					<h3 class="mb-2">Zero dependencies</h3>
					<p class="text-muted text-sm">
						No JavaScript frameworks. No build step. No tracking scripts.
						Just HTML, delivered to a browser, the way the founders intended.${fn(7)}
					</p>
				</div>
				<div class="card">
					<h3 class="mb-2">Open source</h3>
					<p class="text-muted text-sm">
						The entire codebase is <a href="https://github.com/abslynowarranty/atyourownri.sk" style="color: var(--accent);">on GitHub</a>. You can read it, fork it, or deploy your own.
						You probably shouldn't, but you can. At your own risk.
					</p>
				</div>
			</div>
		</div>
	</section>`;
}

function testimonialsSection(host: string): string {
	const testimonials: [string, string, string][] = [
		[
			'I added a disclaimer page to my weekend project and now it feels like a real product. It isn\'t. But it feels like one.',
			'Sarah K.',
			'Staff Engineer, Untitled Startup',
		],
		[
			'Our legal team reviewed the legalese template and said, and I quote, "this is not a legal document." Exactly the validation we needed.',
			'Marcus T.',
			'Head of Compliance, [Stealth Mode]',
		],
		[
			'I put my sourdough starter on ' + host + '. It now has more legal protection than most npm packages.',
			'Priya V.',
			'SRE Lead, A Series B Company',
		],
		[
			'Finally, a SaaS product that does exactly what it says and nothing more. Revolutionary. Disruptive. Completely unnecessary.',
			'James W.',
			'Partner, Unnamed Ventures',
		],
	];

	const cards = testimonials
		.map(([quote, name, title]) => `
			<div class="card testimonial-card">
				<p style="font-size: 0.95rem; line-height: 1.6;" class="mb-4">
					&ldquo;${escapeHtml(quote)}&rdquo;
				</p>
				<div>
					<p class="font-semibold text-xs">${escapeHtml(name)}</p>
					<p class="text-muted text-xxs">${escapeHtml(title)}</p>
				</div>
			</div>`)
		.join('');

	return `
	<section class="section">
		<div class="container">
			<h2 class="section-title">
				What people are saying${fn(12)}
			</h2>
			<p class="section-subtitle text-sm" style="margin-bottom: 2.5rem;">
				Real quotes from real people. Realness not guaranteed.
			</p>
			<div class="testimonial-grid" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; max-width: 900px; margin: 0 auto;">
				${cards}
			</div>
			<p class="text-center text-sm" style="margin-top: 1.5rem;">
				<a href="/case-study" style="color: var(--accent);">Read how Initech reduced liability anxiety by 340% &rarr;</a>
			</p>
		</div>
	</section>`;
}

function faqSection(): string {
	const faqs: [string, string][] = [
		['Is this a real service?', 'Technically, yes. The disclaimers are real web pages that really exist on the real internet. Whether that makes this "real" is a philosophical question we are not equipped to answer.'],
		['Do I need a disclaimer?', 'Absolutely not. But do you need a coffee mug that says "World\'s Best Boss"? Need is not the point.'],
		['Is this legally binding?', 'This is as legally binding as a pinky promise made by a stranger on the bus.'],
		['Can I use this for my actual product?', 'You can. At your own risk.'],
		['Why GitHub login?', 'Because every SaaS needs an OAuth provider, and GitHub was right there.'],
		[`What happens if I need more than ${MAX_PAGES} pages?`, 'You don\'t. But if you think you do, please re-evaluate your life choices.'],
		['Where is my data stored?', 'On a Cloudflare server, somewhere in the world, probably near a coast. Beyond that, it\'s none of our business. Literally. We don\'t look at it.'],
		['Can I delete my account?', 'Yes. Can you delete the memory of having made one? That\'s on you.'],
	];

	const items = faqs
		.map(
			([q, a]) => `
		<details class="card faq-item">
			<summary>${escapeHtml(q)}</summary>
			<p>${escapeHtml(a)}</p>
		</details>`
		)
		.join('');

	return `
	<section class="section" id="faq">
		<div class="container" style="max-width: 700px;">
			<h2 class="section-title" style="margin-bottom: 0.25rem;">FAQ</h2>
			<p class="section-subtitle text-sm">
				Fundamentally Ambiguous Quantifications
			</p>
			${items}
		</div>
	</section>`;
}

function footnotesSection(host: string): string {
	const notes: [number, string][] = [
		[1, '"Industry-leading" is a claim we are making based on the fact that we are the only company in this industry. The industry is "disclaimer page generation as a service." We created the industry. We lead it by default. If a competitor emerges, we will update this footnote. We will not update our product.'],
		[2, '"Free" as in both "free beer" and "free as in we literally cannot charge you." We have no payment infrastructure. We looked into it. It seemed hard. If you would like to pay us, you may Venmo a stranger and pretend it was us.'],
		[3, 'None of the companies listed are real customers. Some of them are not real companies. The rest are real companies that no longer exist, which, if anything, strengthens the case for disclaimer infrastructure. We are not saying a disclaimer page would have saved them. We are saying it couldn\'t have hurt. Hooli is fictional, but the point stands.'],
		[4, 'Satire uptime is measured as the percentage of time our content remains satirical. Downtime is defined as any period in which our output is accidentally useful, earnest, or legally sound. We have experienced zero downtime incidents, primarily because our content has never been useful.'],
		[5, 'Disclaimer delivery time is measured edge-to-edge using Cloudflare Workers. Actual time-to-read is significantly longer because the user has to process what they are looking at. Emotional processing time is not included in this metric.'],
		[6, 'The number of lawsuits prevented by ' + host + ' is exactly zero (0). This is because our disclaimers are not legal documents. If you are being sued, please contact an actual lawyer. If you are thinking about suing us, please consult our pricing page for our SLA terms.'],
		[7, 'All HTML is hand-rendered at request time by a Cloudflare Worker. No frameworks were harmed in the making of this product. The HTML contains no tracking pixels, no analytics scripts, no cookie banners (well, one, but it does not collect consent and it cannot be dismissed, so we are counting it as decoration), and no AI-generated content, except in the sense that the person who wrote the templates used AI to write the templates. This footnote is getting uncomfortably meta.'],
		[8, 'We are not affiliated with, endorsed by, or even acknowledged by GitHub, Inc. They do not know we exist, and we intend to keep it that way. The use of GitHub OAuth does not imply a partnership, sponsorship, or any form of relationship beyond "we read their docs."'],
		[9, '"Enterprise-ready" in this context means the subdomain will resolve in a corporate network unless your IT department has blocked it, which, given the domain name, is a real possibility.'],
		[10, 'Based on internal projections. Actual readership of disclaimer pages across the internet is estimated at 0.003%, which is lower than the percentage of people who read software license agreements, which is itself lower than the percentage of people who read terms of service, which is itself lower than the percentage of people who read footnotes like this one. You are statistically remarkable.'],
		[11, 'Cloudflare operates in 300+ cities as of their last count. We have not independently verified this. We are trusting their website, which, if you think about it, means we are trusting a company\'s marketing page — the very thing our product exists to satirize. The irony is not lost on us. It is, however, stored on their edge network.'],
		[12, 'None of these people exist. All testimonials are fictional. Any resemblance to actual persons, living or dead, or actual opinions, held or unheld, is purely coincidental. The sourdough starter, however, is real, and does deserve a disclaimer. If you are a real person who would like to provide a real testimonial, please be aware that we will almost certainly make it worse.'],
	];

	const items = notes
		.map(([n, text]) =>
			`<p id="fn${n}" class="fn-item"><sup>${n}</sup> ${text}</p>`
		)
		.join('\n\t\t\t');

	return `
	<section class="fn-section" style="background: var(--bg);">
		<div>
			${items}
			<p style="margin-top: 1rem;">All rights reserved. No rights exercised. Some rights imagined. Product may contain traces of irony. Void where prohibited, which is hopefully nowhere because we really don't want to deal with that. By reading this footnote section in its entirety, you have agreed to nothing, gained nothing, and lost approximately 90 seconds you will never get back. We are sorry. We are not sorry. Both of these statements are true simultaneously. See our <a href="/pricing" style="color: #a8a29e;">pricing page</a> for additional disclaimers about our disclaimers.</p>
		</div>
	</section>`;
}

export function landingPage(host: string): string {
	return layout('At Your Own Risk as a Service', `
		${heroSection(host)}
		${socialProofSection()}
		${metricsSection()}
		${howItWorksSection()}
		${valuePropSection(host)}
		${testimonialsSection(host)}
		${faqSection()}
		${footnotesSection(host)}
	`, {
		host,
		meta: {
			description: 'The industry-leading platform for generating disclaimer pages for things that probably don\'t need them.',
			ogTitle: `${host} — Disclaimer Infrastructure for the Modern Web™`,
			ogDescription: 'Every thing deserves a disclaimer. Generate one in seconds. Use it at your own risk.',
		},
	});
}
