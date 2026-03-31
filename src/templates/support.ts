import { layout } from './layout';

function knowledgeBase(): string {
	const articles: [string, string][] = [
		[
			'My disclaimer page isn\'t loading',
			'First, confirm the page exists by visiting its subdomain directly. If you see a 404, the page may have been deleted or the slug may be misspelled. If you see nothing at all, the internet may be broken. We cannot fix the internet. We can barely fix our own product.',
		],
		[
			'How do I delete my account?',
			'Log in, go to the dashboard, and delete your pages. Then log out. Your session cookie will expire in 30 days. After that, you will cease to exist in our database. We will not remember you. This is not a threat — we genuinely have no mechanism for remembering you.',
		],
		[
			'Can I get a refund?',
			'You have paid us $0.00. We are prepared to refund this amount in full. The refund will be processed immediately and will arrive in the form of nothing, which is what you paid. If you would like a receipt for the refund, we can provide one. It will also say $0.00.',
		],
		[
			'I need more than 3 pages',
			'You don\'t. Three disclaimers is the correct number of disclaimers. If you believe you need more, you may be experiencing disclaimer inflation — a condition in which the perceived need for disclaimers grows faster than the actual need. There is no treatment. There is also no upgrade path.',
		],
		[
			'Is this a real support page?',
			'This is as real as anything else on this website. The knowledge base contains actual answers. The contact form sends actual emails. The support team (1 person) actually reads them. The only fictional part is the implication that we have a support department. We have a person with an inbox.',
		],
		[
			'Someone is using a disclaimer page for something bad',
			'Contact us using the form below. Include the subdomain and the nature of your concern. We will review it and take appropriate action, which may include removing the page. We take abuse reports seriously. We take very little else seriously, but we take that seriously.',
		],
	];

	const items = articles
		.map(([q, a]) => `
		<details class="card faq-item">
			<summary>${q}</summary>
			<p>${a}</p>
		</details>`)
		.join('');

	return `
	<section class="section" style="padding-top: 0;">
		<div class="container" style="max-width: 700px;">
			<h2 style="font-size: 1.3rem; margin-bottom: 1.5rem;">Knowledge Base</h2>
			<p class="text-muted text-sm" style="margin-bottom: 1.5rem;">
				Frequently asked questions, answered preemptively so our support team
				can continue doing other things. The other things are also this.
			</p>
			${items}
		</div>
	</section>`;
}

function contactForm(): string {
	return `
	<section class="section" style="padding-top: 0;">
		<div class="container" style="max-width: 700px;">
			<h2 style="font-size: 1.3rem; margin-bottom: 0.5rem;">Contact Support</h2>
			<p class="text-muted text-sm" style="margin-bottom: 1.5rem;">
				Fill out the form below and click submit. Your email client will open.
				This is the system. There is no other system.
			</p>
			<form id="support-form" class="card">
				<div class="mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
					<div>
						<label class="label">Your name</label>
						<input name="name" type="text" class="input" placeholder="Optional, but polite">
					</div>
					<div>
						<label class="label">Priority</label>
						<select name="priority" class="input">
							<option value="Low">Low — whenever you get to it</option>
							<option value="Normal" selected>Normal — at your convenience</option>
							<option value="High">High — somewhat urgent</option>
							<option value="My disclaimer is on fire">My disclaimer is on fire</option>
						</select>
					</div>
				</div>
				<div class="mb-4">
					<label class="label">Subject</label>
					<input name="subject" type="text" required class="input"
						placeholder="What seems to be the trouble">
				</div>
				<div class="mb-4">
					<label class="label">Message</label>
					<textarea name="message" rows="5" required class="input"
						style="resize: vertical; font-family: inherit;"
						placeholder="Describe your issue in as much or as little detail as you like. We will read all of it. Probably."></textarea>
				</div>
				<div style="display: flex; justify-content: space-between; align-items: center;">
					<p class="text-muted" style="font-size: 0.75rem; max-width: 300px;">
						This form opens your email client. Yes, really.
						That is our ticketing system.
					</p>
					<button type="submit" class="btn btn-primary">Send via Email Client</button>
				</div>
			</form>
		</div>
	</section>`;
}

function contactScript(): string {
	return `
	<script>
	(function() {
		var form = document.getElementById('support-form');
		if (!form) return;

		form.addEventListener('submit', function(e) {
			e.preventDefault();

			var name = form.querySelector('[name="name"]').value.trim();
			var priority = form.querySelector('[name="priority"]').value;
			var subject = form.querySelector('[name="subject"]').value.trim();
			var message = form.querySelector('[name="message"]').value.trim();

			if (!subject || !message) return;

			var mailSubject = '[Support] ' + priority + ': ' + subject;
			var mailBody = (name ? 'From: ' + name + '\\n\\n' : '') + message;

			window.location.href = 'mailto:no@atyourownri.sk'
				+ '?subject=' + encodeURIComponent(mailSubject)
				+ '&body=' + encodeURIComponent(mailBody);
		});
	})();
	</script>`;
}

export function supportPage(host: string): string {
	return layout('Support', `
		<section class="section" style="padding-bottom: 2rem;">
			<div class="container" style="max-width: 700px;">
				<p class="kicker mb-4">Support</p>
				<h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem;">
					How can we help?
				</h1>
				<p class="text-muted" style="max-width: 560px;">
					Our support team is standing by. The team is one person.
					They are standing because we do not have office chairs.
					We do not have an office.
				</p>
			</div>
		</section>
		${knowledgeBase()}
		${contactForm()}
		${contactScript()}
	`, {
		host,
		meta: {
			description: 'Get help with your disclaimer pages. Our support team (1 person) is standing by.',
			ogTitle: `Support — ${host}`,
			ogDescription: 'Knowledge base, contact form, and the illusion of a support department.',
		},
	});
}
