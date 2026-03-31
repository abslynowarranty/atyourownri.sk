import { layout } from './layout';

const fn = (n: number, prefix = '') =>
	`<sup><a href="#${prefix}fn${n}" class="fn-ref">${n}</a></sup>`;

function fundraisingBody(host: string): string {
	return `
	<section style="padding: 4rem 2rem;">
		<div class="container" style="max-width: 680px;">
			<p class="kicker mb-4">Blog</p>
			<h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; line-height: 1.25;">
				Why We Raised $0 to Disrupt the $0 Disclaimer Market
			</h1>
			<p class="text-muted text-sm mb-8">
				March 31, 2026 · 8 min read · No investors were harmed
			</p>

			<div class="prose">
				<p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
					Today, we're excited to announce that Absolutely No Warranty Ltd.,
					the company behind ${host}, has raised $0 in a
					pre-seed round led by nobody, with participation from no one, at a valuation
					of approximately nothing.${fn(1)}
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					The problem
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Every day, millions of side projects, weekend experiments, and questionable
					life choices go un-disclaimed. The average developer deploys to production
					with zero disclaimer pages — a staggering gap in what we call the
					"accountability stack."${fn(2)}
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We saw this gap and thought: someone should fill it. Then we thought: but
					not us, surely. Then we built it anyway. That's the startup journey in three
					sentences.
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					Why we didn't raise money
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					To be clear: we did try. Below is a representative sample of investor responses.
				</p>

				<div class="card mb-4" style="border-left: 3px solid var(--border); background: var(--bg);">
					<p class="text-sm" style="line-height: 1.7; margin-bottom: 0.5rem;">
						"I've been in venture capital for 22 years and this is the first pitch
						where I genuinely could not tell if the founders were serious."
					</p>
					<p class="text-muted text-xs">— Partner, [Name Withheld] Capital</p>
				</div>
				<div class="card mb-4" style="border-left: 3px solid var(--border); background: var(--bg);">
					<p class="text-sm" style="line-height: 1.7; margin-bottom: 0.5rem;">
						"Your TAM slide just says '$0' in 200pt font. Is that intentional?"
					</p>
					<p class="text-muted text-xs">— Associate, Unnamed Ventures</p>
				</div>
				<div class="card mb-4" style="border-left: 3px solid var(--border); background: var(--bg);">
					<p class="text-sm" style="line-height: 1.7; margin-bottom: 0.5rem;">
						"I actually love this. Unfortunately, our fund thesis requires that portfolio
						companies have a revenue model. Or at least the intention of one."
					</p>
					<p class="text-muted text-xs">— Managing Director, a Firm That Asked Not to Be Named${fn(3)}</p>
				</div>
				<div class="card mb-4" style="border-left: 3px solid var(--border); background: var(--bg);">
					<p class="text-sm" style="line-height: 1.7; margin-bottom: 0.5rem;">
						"Does the product use AI?"
					</p>
					<p class="text-muted text-xs">— Every single one of them</p>
				</div>
				<div class="card mb-6" style="border-left: 3px solid var(--border); background: var(--bg);">
					<p class="text-sm" style="line-height: 1.7; margin-bottom: 0.5rem;">
						"No."
					</p>
					<p class="text-muted text-xs">— Us, then also everyone else</p>
				</div>

				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We briefly considered pivoting to AI. Specifically, we considered adding the
					letters "AI" to our landing page. Our valuation would have remained $0,
					but with more interest. We could have been an "AI-powered disclaimer
					platform," which would have meant the same product but with a
					gradient in the logo and a waitlist. We chose not to. The disclaimers
					are written by a human, mostly. The human is also the CEO. The CEO is also the
					person writing this blog post, with assistance from a language model that
					is not legally a person and therefore cannot be held liable. There is no AI
					in the product.${fn(8)} There is barely any I.
				</p>

				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					After these conversations, we decided that not having investors was actually
					a feature. No board meetings. No quarterly reviews. No one asking us about
					"the path to monetization." We are free. Spiritually, financially, and in
					terms of our pricing model.
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					Traction
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1rem;">
					We are proud to share the following metrics:${fn(4)}
				</p>
				<ul style="line-height: 2; margin-bottom: 1.5rem; padding-left: 1.5rem;">
					<li><strong>Users:</strong> Some</li>
					<li><strong>Revenue:</strong> $0 (target: $0 — we are on track)</li>
					<li><strong>Disclaimers generated:</strong> More than zero</li>
					<li><strong>Disclaimers read:</strong> Statistically indistinguishable from zero</li>
					<li><strong>Legal threats received:</strong> 0 (though we expect this to change after this blog post)</li>
					<li><strong>Burn rate:</strong> ~$0.04/month (Cloudflare Workers free tier + a domain name)</li>
				</ul>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					Our vision
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We believe in a world where every thing — every app, every recipe, every
					houseplant, every sourdough starter, every strongly-held opinion — has a
					dedicated disclaimer page. Not because it's needed. Because it's possible.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Some will call this unnecessary. They're right. We're building it anyway.
					That's what makes it a startup.${fn(5)}
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					What's next
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We have a roadmap. It contains exactly one item: "keep going." We will
					continue to build features nobody asked for, write changelogs nobody will
					read, and maintain a status page for infrastructure that has never gone down
					in a way that matters.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					If you'd like to join us on this journey — and we cannot stress enough that
					there is no reason to — you can
					<a href="/dashboard">sign up for free</a>.
					It will always be free. We don't know how to make it not free.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Use it at your own risk.${fn(7)}
				</p>

				<p class="text-muted text-sm" style="margin-top: 3rem; font-style: italic;">
					— The entire staff of Absolutely No Warranty Ltd. (1 person)${fn(6)}
				</p>
			</div>
		</div>
	</section>`;
}

function fundraisingFootnotes(): string {
	const notes: [number, string][] = [
		[1, 'This is technically a post-money valuation. Our pre-money valuation was also nothing. The round was oversubscribed by no one. We did not issue a press release. This blog post is the press release. You are reading it. We are sorry.'],
		[2, '"Accountability stack" is a term we made up for this blog post. If it catches on in the enterprise software community, we will be deeply disappointed in everyone.'],
		[3, 'No VC firm names in this post are real. They asked not to be named. We obliged by never naming them in the first place. If there is a real firm called "[Name Withheld] Capital," we apologize. Also, we have a pitch deck if you\'re interested.'],
		[4, 'These metrics are real, which is the saddest part of this blog post.'],
		[5, 'This is not, by any reasonable definition, what makes something a startup. A startup typically involves venture capital, growth metrics, and the slow erosion of the founders\' mental health. We have only one of these three.'],
		[6, '"Team" is a generous term for one person with a text editor and an unhealthy relationship with template literals. Our engineering team and our legal team recently had a disagreement about this blog post. Both teams are the same person. The disagreement was resolved by going for a walk. If you are reading this and would like to contribute, the codebase is <a href="https://github.com/abslynowarranty/atyourownri.sk" style="color: var(--accent);">on GitHub</a>. Please lower your expectations before contributing.'],
		[7, 'If this post reaches the front page of Hacker News, the top comment will be about how we should have used Postgres instead of SQLite. The second comment will explain that the entire concept is trivial to implement over a weekend. The third will link to a similar project from 2009 that no longer exists. The fourth will be a mass of deleted comments. We have pre-written our responses to all of these. The responses are: "yes," "yes," "we know," and "we understand."'],
		[8, 'This product is AI-free. It was, however, produced in a facility that processes AI. The copy, the templates, the footnotes, and this footnote were written with assistance from a language model, in the same way that a building is constructed "with assistance from" a crane. The final product contains no artificial intelligence. It may contain traces of artificial wit. Consumers with sensitivities to machine-generated irony should consult the source code before use.'],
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

export function blogIndexPage(host: string): string {
	return layout('Blog', `
		<section class="section">
			<div class="container" style="max-width: 680px;">
				<p class="kicker mb-4">Blog</p>
				<h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem;">
					Dispatches from the frontier of disclaimer infrastructure
				</h1>
				<p class="text-muted mb-10" style="max-width: 560px;">
					Occasional thoughts from a team of one. Updated whenever inspiration
					strikes, which is to say: rarely.
				</p>
				<a href="/blog/clause-austerity" class="card mb-4" style="display: block; text-decoration: none; color: inherit;">
					<p class="kicker mb-2" style="font-size: 0.75rem;">March 31, 2026</p>
					<h2 style="font-size: 1.2rem; margin-bottom: 0.5rem;">
						Fewer Clauses, More Risk: A Product Update
					</h2>
					<p class="text-muted text-sm">
						We reduced the clause limit from "5 custom + built-in" to "5 total."
						Your disclaimers will be shorter, vaguer, and more honest about it.
					</p>
				</a>
				<a href="/blog/why-we-raised-zero-dollars" class="card" style="display: block; text-decoration: none; color: inherit;">
					<p class="kicker mb-2" style="font-size: 0.75rem;">March 31, 2026</p>
					<h2 style="font-size: 1.2rem; margin-bottom: 0.5rem;">
						Why We Raised $0 to Disrupt the $0 Disclaimer Market
					</h2>
					<p class="text-muted text-sm">
						Today we're excited to announce that ${host} has raised $0 in a
						pre-seed round led by nobody, with participation from no one.
					</p>
				</a>
			</div>
		</section>
	`, {
		host,
		meta: {
			description: 'Occasional thoughts from the frontier of disclaimer infrastructure.',
			ogTitle: `Blog — ${host}`,
			ogDescription: 'Dispatches from a team of one. Updated rarely.',
		},
	});
}

export function blogPostPage(host: string): string {
	return layout('Why We Raised $0', `
		${fundraisingBody(host)}
		${fundraisingFootnotes()}
	`, {
		host,
		meta: {
			description: 'Why we raised $0 to disrupt the $0 disclaimer market. A founder\'s journey.',
			ogTitle: 'Why We Raised $0 to Disrupt the $0 Disclaimer Market',
			ogDescription: `Today we're excited to announce that ${host} has raised $0 in a pre-seed round led by nobody.`,
		},
	});
}

// --- Clause austerity blog post ---

const ca = (n: number) => fn(n, 'ca-');

function clauseAusterityBody(host: string): string {
	return `
	<section style="padding: 4rem 2rem;">
		<div class="container" style="max-width: 680px;">
			<p class="kicker mb-4">Blog</p>
			<h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; line-height: 1.25;">
				Fewer Clauses, More Risk: A Product Update
			</h1>
			<p class="text-muted text-sm mb-8">
				March 31, 2026 · 4 min read · No clauses were harmed (some were removed)
			</p>

			<div class="prose">
				<p style="font-size: 1.05rem; line-height: 1.8; margin-bottom: 1.5rem;">
					We are writing to inform you of a change to how clauses work on ${host}.
					Previously, disclaimer pages included built-in clauses from the tone template
					<em>plus</em> up to 5 custom clauses of your own. Effective today, the limit is
					5 clauses total.${ca(1)}
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					What changed
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Under the old system, the deadpan tone shipped with three built-in clauses
					(&ldquo;is what it is,&rdquo; &ldquo;may not be what you think,&rdquo;
					&ldquo;that's your problem&rdquo;) and then let you add 5 more. That&rsquo;s
					8 clauses. Eight. On a single disclaimer page. For a product that does not
					need to exist.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We looked at this and asked ourselves: are we running a disclaimer platform
					or a clause warehouse?${ca(2)} The answer was clear. We needed to cut back.
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					Why 5?
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Five is the correct number of clauses for a disclaimer page. We did not
					conduct user research to arrive at this figure. We did not A/B test it.
					We simply felt it, the way one feels that a room is the right temperature
					or that a font is the right weight.${ca(3)} Some things cannot be quantified.
					Clause limits are one of them.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1rem;">
					We also considered:
				</p>
				<ul style="line-height: 2; margin-bottom: 1.5rem; padding-left: 1.5rem;">
					<li><strong>3 clauses</strong> — too few. Conveys an alarming level of confidence.</li>
					<li><strong>4 clauses</strong> — unlucky in several cultures. We are not superstitious, but we are cautious.${ca(4)}</li>
					<li><strong>6 clauses</strong> — excessive. At 6 clauses you are no longer disclaiming; you are writing an essay.</li>
					<li><strong>7 clauses</strong> — we briefly considered this for numerological reasons but came to our senses.</li>
				</ul>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Five remains. Five endures.
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					What this means for you
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					If your existing disclaimers have more than 5 clauses, they will continue to render
					as-is. We are not in the business of retroactively reducing anyone&rsquo;s risk
					coverage.${ca(5)} Going forward, new pages and edits are capped at 5.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					The built-in clauses that previously came free with each tone? Gone. Your 5 slots
					are yours to fill however you like. Choose from our suggestions, write your own,
					or leave them empty and let the void speak for itself.
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					The pricing question
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Astute readers of our <a href="/pricing" style="color: var(--accent);">pricing page</a>
					will notice that the Free tier previously advertised &ldquo;5 custom clauses per page&rdquo;
					while paid tiers promised &ldquo;Unlimited custom clauses.&rdquo; Since paid tiers
					do not exist and the product is free, this distinction was already fictional.
					It is now slightly less fictional: the Free tier says &ldquo;5 clauses per page,&rdquo;
					which is accurate. The paid tiers still say &ldquo;Unlimited,&rdquo; which remains
					a promise we cannot break because we cannot fulfill it.${ca(6)}
				</p>

				<h2 style="font-size: 1.3rem; margin-top: 2.5rem; margin-bottom: 0.75rem;">
					In closing
				</h2>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					We understand that reducing clause capacity is a serious decision. We took it
					seriously. We thought about it for several minutes. In the end, we believe
					that constraints breed creativity, and that your disclaimers will be stronger,
					leaner, and more meaningfully unhelpful as a result.
				</p>
				<p style="line-height: 1.8; margin-bottom: 1.5rem;">
					Thank you for continuing to use ${host}. As always, you do so at your
					own risk.
				</p>

				<p class="text-muted text-sm" style="margin-top: 3rem; font-style: italic;">
					— The Clause Governance Board (1 person, also the CEO, also the janitor)
				</p>
			</div>
		</div>
	</section>`;
}

function clauseAusterityFootnotes(): string {
	const notes: [number, string][] = [
		[1, 'To be precise: the limit was always 5 in the form. But the rendered page added tone-specific clauses on top. So the real limit was "5 plus however many we felt like." We have now felt like zero.'],
		[2, 'We are not a clause warehouse. We have neither the warehouse nor the clauses. We have a single SQLite table and a JSON column. This is infrastructure.'],
		[3, 'The font weight of this blog post is 400. It feels correct. We did not test alternatives.'],
		[4, 'This is a lie. We are deeply superstitious. The deploy script will not run on Friday the 13th. This is not a joke. We hard-coded a date check. It has never triggered because we have never tried to deploy on Friday the 13th, which is how superstition works.'],
		[5, 'Technically we could. The clauses are stored as a JSON array. We could truncate them. We have the technology. We simply choose not to, because it would be rude, and our product already pushes the boundaries of politeness.'],
		[6, 'The pricing page is satire. The entire product is satire. If you are reading this footnote looking for contractual obligations, we admire your thoroughness and gently suggest a different hobby.'],
	];

	const items = notes
		.map(([n, text]) => `<p id="ca-fn${n}" class="fn-item"><sup>${n}</sup> ${text}</p>`)
		.join('\n\t\t\t');

	return `
	<section class="fn-section" style="background: var(--bg);">
		<div>
			${items}
		</div>
	</section>`;
}

export function clauseAusterityPostPage(host: string): string {
	return layout('Fewer Clauses, More Risk', `
		${clauseAusterityBody(host)}
		${clauseAusterityFootnotes()}
	`, {
		host,
		meta: {
			description: 'We reduced the clause limit from "5 custom + built-in" to "5 total." A thorough explanation of a minor change.',
			ogTitle: `Fewer Clauses, More Risk — ${host}`,
			ogDescription: 'The clause limit is now 5 total. Your disclaimers will be shorter, vaguer, and less likely to accidentally protect anyone.',
		},
	});
}
