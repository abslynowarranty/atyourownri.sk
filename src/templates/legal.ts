import { layout } from './layout';
import { MAX_PAGES } from '../env';

interface MailtoTemplate {
	subject: string;
	body: string;
}

/** Build a mailto link with pre-filled subject and body. */
function mailto(email: string, t: MailtoTemplate): string {
	return `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`;
}

/** Pick a random item from an array. */
function pick<T>(arr: T[]): T {
	return arr[Math.floor(Math.random() * arr.length)];
}

// --- Mailto pools per contact point ---

const TERMS_MAILTO: MailtoTemplate[] = [
	{ subject: 'Regarding your Terms of Service', body: 'To whom it may concern (it does not),\n\n' },
	{ subject: 'I read your Terms of Service', body: 'I may be the first person to do so. I would like recognition.\n\n' },
	{ subject: 'Terms question', body: 'I have a question about your Terms. The question is: why?\n\n' },
	{ subject: 'Legal inquiry (non-urgent) (non-legal)', body: 'Hello,\n\nI am not a lawyer. You are not a lawyer. Let us proceed accordingly.\n\n' },
	{ subject: 'Re: Terms of Service', body: 'I am replying to a Terms of Service page. I am aware this is unusual.\n\n' },
];

const PRIVACY_RIGHTS_MAILTO: MailtoTemplate[] = [
	{ subject: 'I have rights apparently', body: 'Dear data controller (generous term),\n\n' },
	{ subject: 'Data subject access request', body: 'Dear whoever reads this (if anyone),\n\nPlease provide all data you hold on me. I understand it is a GitHub username.\n\n' },
	{ subject: 'GDPR something something', body: 'Hello,\n\nI would like to exercise my rights under GDPR. I am not sure which ones. All of them, ideally.\n\n' },
	{ subject: 'Right to be forgotten', body: 'Please forget me.\n\nYou probably already have.\n\n' },
	{ subject: 'My personal data', body: 'I am writing about my personal data, which I believe consists of a username and the vague memory of a login.\n\n' },
];

const PRIVACY_CONTACT_MAILTO: MailtoTemplate[] = [
	{ subject: 'Privacy inquiry you will not read', body: 'Hello,\n\nI am writing to you about my personal data, which consists of a GitHub username.\n\n' },
	{ subject: 'Privacy concern (mild)', body: 'Hello,\n\nMy concern is less about what you collect and more about the existential implications of having so little to collect.\n\n' },
	{ subject: 'Quick privacy question', body: 'How private is my data?\n\nFollow-up: how private is this email?\n\n' },
	{ subject: 'Privacy', body: 'This email is about privacy. The irony of emailing a stranger about privacy is not lost on me.\n\n' },
	{ subject: 'Do you even have a DPO', body: 'Hello,\n\nI am looking for your Data Protection Officer. I suspect this person does not exist.\n\n' },
];

const COOKIE_MAILTO: MailtoTemplate[] = [
	{ subject: 'Cookie', body: 'You asked me to include the word "cookie" in the subject line. I have done so.\n\n' },
	{ subject: 'RE: Your one (1) cookie', body: 'I have read your cookie policy in its entirety. I have questions. The main question is: why did I read the whole thing?\n\n' },
	{ subject: 'Cookie inquiry', body: 'Hello,\n\nI am writing to inquire about ayors_session. We have been together for 30 days and I feel I deserve to know more.\n\n' },
	{ subject: 'I accept your cookie', body: 'I wanted you to know that I accept your cookie. Not because you asked. You explicitly did not ask.\n\n' },
	{ subject: 'Cookie complaint', body: 'Dear cookie department,\n\nOne cookie is not enough. I would like more cookies. Chocolate chip, if possible.\n\n' },
];

function legalPage(title: string, updated: string, body: string): string {
	return layout(title, `
	<section class="section">
		<div class="container" style="max-width: 700px;">
			<h1 style="font-size: 2rem;" class="mb-4">${title}</h1>
			<p class="text-muted mb-8"><em>Last updated: ${updated}</em></p>
			<div class="prose">${body}</div>
		</div>
	</section>`);
}

export function termsPage(): string {
	return legalPage('Terms of Service', 'when we felt like it', `
		<h3>1. Acceptance of Terms</h3>
		<p>By accessing or using atyourownri.sk ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may close this tab. We will not know you were here. We have no analytics. Your departure will be unrecorded and unmourned.</p>

		<h3>2. Description of Service</h3>
		<p>The Service allows you to create disclaimer pages for your projects, products, events, and miscellaneous endeavours. These disclaimer pages are satirical in nature and carry no legal weight whatsoever. If you are relying on this service for actual legal protection, you have made a series of decisions that we cannot help you with.</p>

		<h3>3. Eligibility</h3>
		<p>You must have a GitHub account to use this service. We did not choose this requirement because we believe GitHub users are more trustworthy. We chose it because GitHub OAuth was the easiest to implement and we had already exceeded our ambition budget for the week.</p>

		<h3>4. Your Account</h3>
		<p>You are responsible for your account and everything that happens under it. You get ${MAX_PAGES} disclaimer pages. This is not a starter allocation. This is the allocation. There is no upgrade path. There is no sales team to contact. There is no sales team.</p>

		<h3>5. User Content</h3>
		<p>You retain ownership of the disclaimer pages you create. We claim no intellectual property rights over your content, primarily because we do not have a legal team to enforce such a claim, but also because we genuinely do not want it. Your disclaimers are yours. Please take them with you if you leave.</p>

		<h3>6. Prohibited Uses</h3>
		<p>You may not use the Service to:</p>
		<ul style="margin: 0.5rem 0 1rem 1.5rem; list-style: disc;">
			<li>Create disclaimers for anything illegal</li>
			<li>Impersonate another person or entity</li>
			<li>Distribute malware, spam, or unsolicited content</li>
			<li>Attempt to gain unauthorized access to our systems</li>
			<li>Use the Service as a substitute for actual legal counsel</li>
			<li>Take the Service seriously</li>
		</ul>
		<p>Violation of these terms may result in account termination, which, given our lack of monitoring infrastructure, would require you to report yourself.</p>

		<h3>7. Intellectual Property</h3>
		<p>The Service, its original content, features, and functionality are owned by Absolutely No Warranty Ltd. This name is not a joke. It is the name we chose. It is also, coincidentally, an accurate description of what we offer.</p>

		<h3>8. Limitation of Liability</h3>
		<p>To the maximum extent permitted by applicable law, Absolutely No Warranty Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service. Our total liability is limited to the amount you paid us, which is $0.00. We acknowledge that this is not a generous cap. It is the only cap available to us.</p>

		<h3>9. Indemnification</h3>
		<p>You agree to indemnify and hold harmless Absolutely No Warranty Ltd. from any claims, damages, or expenses arising from your use of the Service. In practice, this means that if someone sues us because of something you did, we would like you to feel bad about it. Beyond that, our enforcement capabilities are limited.</p>

		<h3>10. Termination</h3>
		<p>We may terminate or suspend your account at any time, for any reason, without notice. You may also terminate your account at any time by deleting it. Either way, your disclaimer pages will cease to exist. They were, in the end, temporary — much like everything else.</p>

		<h3>11. Changes to Terms</h3>
		<p>We reserve the right to modify these Terms at any time. We will not notify you of changes because we do not have your email address. We have your GitHub username, but we are not going to open an issue on your repositories. If you are concerned about changes, we recommend bookmarking this page and checking it periodically. You will not do this. Nobody does this.</p>

		<h3>12. Governing Law</h3>
		<p>These Terms shall be governed by the laws of the jurisdiction in which you are reading them, unless that jurisdiction has laws that would make our service illegal, in which case these Terms shall be governed by the law of common sense and the general vibe of the situation.</p>

		<h3>13. Severability</h3>
		<p>If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect. Given that none of these provisions have ever been tested in court, and we sincerely hope they never will be, this clause is purely decorative.</p>

		<h3>14. Entire Agreement</h3>
		<p>These Terms constitute the entire agreement between you and Absolutely No Warranty Ltd. regarding the Service. There are no side agreements, verbal understandings, or secret handshakes. If there were a secret handshake, we would have put it in the README.</p>

		<h3>15. Contact</h3>
		<p>Questions about these Terms may be directed to <a href="${mailto('no@atyourownri.sk', pick(TERMS_MAILTO))}">no@atyourownri.sk</a>. This email address is real in the sense that the domain exists and the mailbox is configured. Whether anyone checks it is a matter of ongoing philosophical debate within our organization, which consists of one person.</p>
	`);
}

export function privacyPage(): string {
	return legalPage('Privacy Policy', 'just now, probably', `
		<h3>1. Information We Collect</h3>
		<p>Absolutely No Warranty Ltd. ("we," "us," "the Company," "that one website") operates atyourownri.sk. This Privacy Policy describes how we handle your information. "Handle" is a strong word. "Briefly touch and then leave alone" is more accurate.</p>
		<p>When you sign in with GitHub, we receive your GitHub user ID and username. We store these so we know which disclaimer pages belong to you. We did not design a more elaborate data collection scheme because we could not think of a reason to, and also because building forms is tedious.</p>

		<h3>2. Information We Don't Collect</h3>
		<p>We do not collect your email address, your real name, your location, your IP address, your browsing history, your device fingerprint, your behavioral patterns, your purchase history, your political affiliations, your dietary preferences, your star sign, your hopes, your fears, or your mother's maiden name. If you are accustomed to privacy policies that list everything the company collects and it takes forty-five minutes to read, we apologize for the brevity.</p>

		<h3>3. How We Use Your Information</h3>
		<p>We use your GitHub user ID to associate you with your disclaimer pages. We use your username to display it on the dashboard. That is the extent of our data processing. We do not build user profiles. We do not run analytics. We do not segment you into cohorts. You are not a cohort. You are a person who wanted a disclaimer page, and we respect that.</p>

		<h3>4. Cookies</h3>
		<p>We use one (1) cookie. For the full, unabridged account of our cookie practices, please see our <a href="/cookies">Cookie Policy</a>, which is the most thorough document ever written about a single cookie.</p>

		<h3>5. Third-Party Services</h3>
		<p>We use the following third-party services:</p>
		<ul style="margin: 0.5rem 0 1rem 1.5rem; list-style: disc;">
			<li><strong>GitHub</strong> — for authentication. GitHub's privacy policy is significantly longer than this one and covers a much wider array of data practices. We encourage you to read it if you have a free afternoon and a strong constitution.</li>
			<li><strong>Cloudflare</strong> — for hosting and DNS. Cloudflare may process certain technical data (such as IP addresses) as part of serving the site. Their privacy policy is also long. We are beginning to notice a pattern.</li>
		</ul>
		<p>We do not sell your data to anyone. We do not share your data with anyone. We barely look at your data ourselves.</p>

		<h3>6. Data Storage &amp; Security</h3>
		<p>Your data is stored in a Cloudflare D1 database. It is encrypted in transit. We do not store passwords because we use GitHub OAuth. We have not conducted a formal security audit because we do not have the budget, the personnel, or the confidence that it would go well. We do, however, try our best, which is all anyone can really do.</p>

		<h3>7. Data Retention</h3>
		<p>We retain your data for as long as your account exists. If you delete your account, we delete your data. We do not keep shadow copies, backups of backups, or secret archives. When your data is gone, it is gone. This is either reassuring or terrifying, depending on your perspective.</p>

		<h3>8. Your Rights</h3>
		<p>Depending on where you live, you may have various rights regarding your personal data, including the right to access, correct, delete, or export it. You can do most of these yourself by logging in and clicking things. If you need help, contact us at <a href="${mailto('no@atyourownri.sk', pick(PRIVACY_RIGHTS_MAILTO))}">no@atyourownri.sk</a> and we will do our best, which — to reiterate — is all anyone can really do.</p>

		<h3>9. Children's Privacy</h3>
		<p>This service is not directed at children under 13. If you are under 13 and are reading this privacy policy, you are significantly more diligent than most adults we know. Nonetheless, please ask a parent or guardian before creating an account. They will probably be confused about what this service is. That's normal.</p>

		<h3>10. International Data Transfers</h3>
		<p>Your data may be processed in countries other than your own, because that is how the internet works. Cloudflare operates globally, and we have no control over which of their data centers serves your request. If your data briefly passes through a server in a country you have never visited, we hope it enjoys the trip.</p>

		<h3>11. Changes to This Policy</h3>
		<p>We may update this policy from time to time. We will not notify you because — once again — we don't have your email. We suggest checking back occasionally, but we know you won't, and we have made peace with that.</p>

		<h3>12. Contact</h3>
		<p>For privacy-related inquiries, contact <a href="${mailto('no@atyourownri.sk', pick(PRIVACY_CONTACT_MAILTO))}">no@atyourownri.sk</a>. We will read your email, nod thoughtfully, and respond within a timeframe best described as "when we get to it."</p>
	`);
}

export function cookiePage(): string {
	return legalPage('Cookie Policy', 'reluctantly', `
		<h3>Overview</h3>
		<p>This Cookie Policy explains how Absolutely No Warranty Ltd., operating as atyourownri.sk ("we," "us," "our," "the cookie people"), uses cookies. We use one cookie. This policy could have been one sentence, but convention demands more, and we are nothing if not conventional.</p>

		<h3>What Are Cookies</h3>
		<p>Cookies are small text files stored on your device by your web browser. They are used by websites for a variety of purposes, including keeping you logged in, tracking your behavior across the internet, building detailed advertising profiles about you, and slowly eroding your sense of online privacy. We use them for the first purpose only.</p>

		<h3>The Cookie We Use</h3>
		<table style="width: 100%; border-collapse: collapse; margin: 1rem 0;" class="cmp-table">
			<thead>
				<tr>
					<th class="text-left">Name</th>
					<th class="text-left">Purpose</th>
					<th class="text-left">Duration</th>
					<th class="text-left">Type</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td><code>ayors_session</code></td>
					<td>Keeps you logged in</td>
					<td>30 days</td>
					<td>Strictly necessary</td>
				</tr>
			</tbody>
		</table>
		<p>That's it. That's the table. We could not make it shorter without removing the headers, which would make it less of a table and more of a sentence, which is what this should have been in the first place.</p>

		<h3>Cookies We Don't Use</h3>
		<p>For completeness, here is a non-exhaustive list of cookies we do not use:</p>
		<ul style="margin: 0.5rem 0 1rem 1.5rem; list-style: disc;">
			<li><strong>Analytics cookies</strong> — We have no analytics. We do not know how many people visit this site. We do not know where they come from. We do not know where they go. We are Cotton-Eyed Joe in this regard.</li>
			<li><strong>Advertising cookies</strong> — We have nothing to advertise, and no one has offered to advertise on us. If a brand would like to advertise on a satirical disclaimer generator with modest traffic and no metrics, they are welcome to contact us, but we would have questions about their marketing strategy.</li>
			<li><strong>Functional cookies</strong> — These are cookies that remember your preferences, like language or theme. We offer one language (English) and one theme (whatever this is). There is nothing to remember.</li>
			<li><strong>Performance cookies</strong> — These measure site performance. We do not measure site performance. The site either works or it doesn't. So far it mostly works. We accept this.</li>
			<li><strong>Third-party cookies</strong> — We do not embed third-party content that would set its own cookies. No social media widgets, no embedded videos, no live chat, no nothing. It's just us and the one cookie.</li>
		</ul>

		<h3>Managing Cookies</h3>
		<p>You can configure your browser to refuse cookies. If you refuse our cookie, you will not be able to stay logged in, and you will need to re-authenticate each time you visit. This is your right. It will also be mildly inconvenient, but we respect your commitment to principle.</p>
		<p>Most browsers allow you to delete cookies. If you delete our cookie, the same thing happens: you get logged out. Nothing else changes. No data is lost. Your disclaimer pages remain intact. The cookie was only keeping the door open; the room is still there.</p>

		<h3>Cookie Consent</h3>
		<p>Many websites display a cookie consent banner that obscures half the screen and requires you to navigate a maze of toggles and dark patterns before you can read the actual content. We do not display such a banner. Our cookie is classified as "strictly necessary" under most cookie consent frameworks, which means we are not required to ask your permission. We are telling you about it here, in this document, which you are reading voluntarily. Thank you for that.</p>

		<h3>Changes to This Policy</h3>
		<p>If we ever add a second cookie, we will update this policy. We do not anticipate adding a second cookie. One cookie is enough. One cookie is, frankly, more than we wanted. But authentication requires it, and we have accepted this with the quiet resignation of people who just wanted to build a simple website.</p>

		<h3>Contact</h3>
		<p>If you have questions about our cookie, you may contact <a href="${mailto('no@atyourownri.sk', pick(COOKIE_MAILTO))}">no@atyourownri.sk</a>. Please include the word "cookie" in the subject line so we can distinguish your email from the other emails we do not read.</p>
	`);
}
