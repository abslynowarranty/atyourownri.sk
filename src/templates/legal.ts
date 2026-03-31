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
	{ subject: 'Cookie inquiry', body: 'Hello,\n\nI am writing to inquire about __Host-ayors_session. We have been together for 30 days and I feel I deserve to know more.\n\n' },
	{ subject: 'I accept your cookie', body: 'I wanted you to know that I accept your cookie. Not because you asked. You explicitly did not ask.\n\n' },
	{ subject: 'Cookie complaint', body: 'Dear cookie department,\n\nOne cookie is not enough. I would like more cookies. Chocolate chip, if possible.\n\n' },
];

function legalPage(title: string, updated: string, body: string, host: string): string {
	return layout(title, `
	<section class="section">
		<div class="container" style="max-width: 700px;">
			<h1 style="font-size: 2rem;" class="mb-4">${title}</h1>
			<p class="text-muted mb-8"><em>Last updated: ${updated}</em></p>
			<div class="prose">${body}</div>
		</div>
	</section>`, { host });
}

export function termsPage(host: string): string {
	return legalPage('Terms of Service', 'when we felt like it', `
		<h3>1. Acceptance of Terms</h3>
		<p>By accessing or using ${host} ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may close this tab. We will not know you were here. We have no analytics. Your departure will be unrecorded and unmourned.</p>

		<h3>2. Description of Service</h3>
		<p>The Service allows you to create disclaimer pages for your projects, products, events, and miscellaneous endeavours. These disclaimer pages are satirical in nature and carry no legal weight whatsoever. If you are relying on this service for actual legal protection, you have made a series of decisions that we cannot help you with.</p>

		<h3>3. Eligibility</h3>
		<p>You must have a GitHub account to use this service. We did not choose this requirement because we believe GitHub users are more trustworthy. We chose it because GitHub OAuth was the easiest to implement and we had already exceeded our ambition budget for the week.</p>

		<h3>4. Your Account</h3>
		<p>You are responsible for your account and everything that happens under it. You get ${MAX_PAGES} disclaimer pages. This is not a starter allocation. This is the allocation. There is no upgrade path. There is no sales team to contact. There is no sales team.</p>

		<h3>5. User Content</h3>
		<p>You retain ownership of the disclaimer pages you create. We claim no intellectual property rights over your content, primarily because we do not have a legal team to enforce such a claim, but also because we genuinely do not want it. Your disclaimers are yours. Please take them with you if you leave.</p>

		<h3>6. User-Generated Content &amp; Subdomains</h3>
		<p>Disclaimer pages are created by you, hosted by us, and read by no one. Each page lives on a subdomain you chose, contains text you wrote, and expresses sentiments that are entirely yours. We are the infrastructure. You are the author. The distinction matters.</p>
		<p>We do not pre-screen, monitor, edit, or endorse user content. We do not exercise editorial control over your disclaimers, and we do not review them before they go live. We have neither the staff nor the inclination. This is by design, not by oversight.</p>
		<p>This means that if you write something brilliant, we will not notice. If you write something terrible, we will also not notice. If you write something that is somehow both, we will especially not notice, because we are not looking. We are running a Cloudflare Worker, not a literary magazine.</p>
		<p>If you believe a disclaimer page hosted on our platform contains content that is unlawful or infringes your rights, contact <a href="mailto:no@atyourownri.sk">no@atyourownri.sk</a> with the subdomain in question and the nature of your concern. We will review it promptly. We may remove it. We reserve the right to also remove content that violates these Terms, though we will not go looking for it. We built a tool. What you do with it is between you and your conscience.</p>

		<h3>7. Prohibited Uses</h3>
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

		<h3>8. Intellectual Property</h3>
		<p>The Service, its original content, features, and functionality are owned by Absolutely No Warranty Ltd. This name is not a joke. It is the name we chose. It is also, coincidentally, an accurate description of what we offer.</p>

		<h3>9. Limitation of Liability</h3>
		<p>To the maximum extent permitted by applicable law, Absolutely No Warranty Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service. Our total liability is limited to the amount you paid us, which is $0.00. We acknowledge that this is not a generous cap. It is the only cap available to us.</p>

		<h3>10. Indemnification</h3>
		<p>You agree to indemnify and hold harmless Absolutely No Warranty Ltd. from any claims, damages, or expenses arising from your use of the Service. In practice, this means that if someone sues us because of something you did, we would like you to feel bad about it. Beyond that, our enforcement capabilities are limited.</p>

		<h3>11. Termination</h3>
		<p>We may terminate or suspend your account at any time, for any reason, without notice. You may also terminate your account at any time by deleting it. Either way, your disclaimer pages will cease to exist. They were, in the end, temporary — much like everything else.</p>

		<h3>12. Business Continuity</h3>
		<p>Our bus factor is 1. Our truck factor is also 1. Our "slightly inconvenient traffic" factor is 1. We are aware this is not ideal. In the event that the sole employee of Absolutely No Warranty Ltd. is unavailable, the service will continue to run because it is a Cloudflare Worker and does not know or care whether we are alive. The all-hands meeting will be cancelled. This will save 0 minutes, because the all-hands meeting is one person staring at a wall.</p>

		<h3>13. Changes to Terms</h3>
		<p>We reserve the right to modify these Terms at any time. We will not notify you of changes because we do not have your email address. We have your GitHub username, but we are not going to open an issue on your repositories. If you are concerned about changes, we recommend bookmarking this page and checking it periodically. You will not do this. Nobody does this.</p>

		<h3>14. Governing Law</h3>
		<p>These Terms shall be governed by the laws of the jurisdiction in which you are reading them, unless that jurisdiction has laws that would make our service illegal, in which case these Terms shall be governed by the law of common sense and the general vibe of the situation.</p>

		<h3>15. Severability</h3>
		<p>If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect. Given that none of these provisions have ever been tested in court, and we sincerely hope they never will be, this clause is purely decorative.</p>

		<h3>16. Entire Agreement</h3>
		<p>These Terms constitute the entire agreement between you and Absolutely No Warranty Ltd. regarding the Service. There are no side agreements, verbal understandings, or secret handshakes. If there were a secret handshake, we would have put it in the README.</p>

		<h3>17. Contact</h3>
		<p>Questions about these Terms may be directed to <a href="${mailto('no@atyourownri.sk', pick(TERMS_MAILTO))}">no@atyourownri.sk</a>. This email address is real in the sense that the domain exists and the mailbox is configured. Whether anyone checks it is a matter of ongoing philosophical debate within our organization, which consists of one person.</p>
	`, host);
}

export function privacyPage(host: string): string {
	return legalPage('Privacy Policy', 'just now, probably', `
		<h3>1. Information We Collect</h3>
		<p>Absolutely No Warranty Ltd. ("we," "us," "the Company," "that one website") operates ${host}. This Privacy Policy describes how we handle your information. "Handle" is a strong word. "Briefly touch and then leave alone" is more accurate.</p>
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
		<p>We retain your data for as long as your account exists. If you delete your account, we delete your data. We do not maintain our own backups, shadow copies, or secret archives. Cloudflare, who hosts our database, may retain transient copies as part of their infrastructure — this is outside our control and, frankly, outside our understanding. On our end, when your data is gone, it is gone. This is either reassuring or terrifying, depending on your perspective.</p>

		<h3>8. Your Rights</h3>
		<p>Depending on where you live, you may have various rights regarding your personal data, including the right to access, correct, delete, or export it. You can do most of these yourself by logging in and clicking things. If you need help, contact us at <a href="${mailto('no@atyourownri.sk', pick(PRIVACY_RIGHTS_MAILTO))}">no@atyourownri.sk</a> and we will do our best, which — to reiterate — is all anyone can really do.</p>
		<p>Under GDPR, you have the right to request a copy of all personal data we hold about you. We support this right enthusiastically. Here is your data: a GitHub user ID and a username. That's it. The request form you would need to fill out to make this request under most GDPR compliance platforms contains more personal data than we have on file. The processing time for your request will exceed the time it took us to compile it, because we compiled it in the time it took you to read this sentence, and processing takes 30 days because the law says it can.</p>

		<h3>9. Children's Privacy</h3>
		<p>This service is not directed at children under 13. If you are under 13 and are reading this privacy policy, you are significantly more diligent than most adults we know. Nonetheless, please ask a parent or guardian before creating an account. They will probably be confused about what this service is. That's normal.</p>

		<h3>10. International Data Transfers</h3>
		<p>Your data may be processed in countries other than your own, because that is how the internet works. Cloudflare operates globally, and we have no control over which of their data centers serves your request. If your data briefly passes through a server in a country you have never visited, we hope it enjoys the trip.</p>

		<h3>11. Changes to This Policy</h3>
		<p>We may update this policy from time to time. We will not notify you because — once again — we don't have your email. We suggest checking back occasionally, but we know you won't, and we have made peace with that.</p>

		<h3>12. Contact</h3>
		<p>For privacy-related inquiries, contact <a href="${mailto('no@atyourownri.sk', pick(PRIVACY_CONTACT_MAILTO))}">no@atyourownri.sk</a>. We will read your email, nod thoughtfully, and respond within a timeframe best described as "when we get to it."</p>
	`, host);
}

export function cookiePage(host: string): string {
	return legalPage('Cookie Policy', 'reluctantly', `
		<h3>Overview</h3>
		<p>This Cookie Policy explains how Absolutely No Warranty Ltd., operating as ${host} ("we," "us," "our," "the cookie people"), uses cookies. We use one cookie. This policy could have been one sentence, but convention demands more, and we are nothing if not conventional.</p>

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
					<td><code>__Host-ayors_session</code></td>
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
			<li><strong>Advertising cookies</strong> — We have nothing to advertise, and no one has offered to advertise on us. If a brand would like to advertise on a satirical disclaimer generator with modest traffic and no metrics, they are welcome to contact us, but we would have questions about their marketing strategy. For the avoidance of doubt:</li>
		</ul>

		<h3>Not Our Advertising Partners</h3>
		<p>The following companies do not set cookies on this website, do not track you here, have no business relationship with us, and in most cases do not know we exist. We are listing them because other websites' cookie consent banners require you to individually opt out of each one, and we wanted you to see what you're missing.</p>
		<table style="width: 100%; border-collapse: collapse; margin: 1rem 0;" class="cmp-table">
			<thead>
				<tr>
					<th class="text-left">Company</th>
					<th class="text-left">What they do elsewhere</th>
					<th class="text-left">Est. cookies elsewhere*</th>
				</tr>
			</thead>
			<tbody>
				<tr><td>Google Ads</td><td>Follow you across the internet like a lost puppy with a clipboard</td><td>4,200,000,000,000</td></tr>
				<tr><td>Meta / Facebook</td><td>Build a shadow profile of you using photos your friends uploaded</td><td>3,800,000,000,000</td></tr>
				<tr><td>Amazon Advertising</td><td>Show you ads for the thing you already bought</td><td>1,700,000,000,000</td></tr>
				<tr><td>DoubleClick</td><td>Google again, in a trench coat</td><td>2,100,000,000,000</td></tr>
				<tr><td>Adobe Audience Manager</td><td>Sort you into a demographic you'd rather not know about</td><td>890,000,000,000</td></tr>
				<tr><td>The Trade Desk</td><td>Auction off your attention in milliseconds</td><td>640,000,000,000</td></tr>
				<tr><td>Criteo</td><td>Remind you of that tent you looked at once in 2019</td><td>520,000,000,000</td></tr>
				<tr><td>AppNexus / Xandr</td><td>Middleware for the surveillance economy</td><td>410,000,000,000</td></tr>
				<tr><td>Taboola</td><td>"You won't believe what happens next"</td><td>380,000,000,000</td></tr>
				<tr><td>Outbrain</td><td>Taboola's roommate</td><td>350,000,000,000</td></tr>
				<tr><td>LinkedIn Marketing</td><td>Suggest you congratulate someone on a work anniversary</td><td>290,000,000,000</td></tr>
				<tr><td>Twitter / X Ads</td><td>Promote tweets into timelines that didn't ask</td><td>270,000,000,000</td></tr>
				<tr><td>TikTok Pixel</td><td>Watch you watch other people watch things</td><td>440,000,000,000</td></tr>
				<tr><td>Snapchat Pixel</td><td>Track ephemeral content, permanently</td><td>180,000,000,000</td></tr>
				<tr><td>Pinterest Tag</td><td>Know about your kitchen renovation before your contractor does</td><td>95,000,000,000</td></tr>
				<tr><td>Oracle Data Cloud</td><td>Enterprise-grade surveillance, sold by the hour</td><td>310,000,000,000</td></tr>
				<tr><td>Lotame</td><td>Collect data about people who've never heard of Lotame</td><td>72,000,000,000</td></tr>
				<tr><td>MediaMath</td><td>Math, but make it invasive</td><td>58,000,000,000</td></tr>
				<tr><td>HubSpot</td><td>Email you about the email you didn't open</td><td>160,000,000,000</td></tr>
				<tr><td>Marketo</td><td>Score your "lead quality" based on how many PDFs you downloaded</td><td>130,000,000,000</td></tr>
				<tr><td>Salesforce DMP</td><td>Turn your browsing history into a PowerPoint slide</td><td>220,000,000,000</td></tr>
				<tr><td>Segment</td><td>Pipe your data to all of the above, efficiently</td><td>85,000,000,000</td></tr>
				<tr><td>Hotjar</td><td>Record your mouse movements like a nature documentary</td><td>110,000,000,000</td></tr>
				<tr><td>Mixpanel</td><td>Graph how many times you almost clicked "Buy"</td><td>67,000,000,000</td></tr>
				<tr><td>Heap Analytics</td><td>Capture every click, just in case someone asks later</td><td>41,000,000,000</td></tr>
				<tr><td>Amplitude</td><td>A/B test whether you prefer blue or slightly different blue</td><td>38,000,000,000</td></tr>
				<tr><td>OneTrust</td><td>Manage cookie consent (sets 4 cookies to do so)</td><td>190,000,000,000</td></tr>
				<tr><td>Cookiebot</td><td>Also manage cookie consent (sets 3 cookies to do so)</td><td>140,000,000,000</td></tr>
			</tbody>
		</table>
		<p style="font-size: 0.8rem; color: var(--muted); margin-top: 0.25rem;">*Estimates are made up. Real numbers are probably worse. We cannot tell you how much worse because we do not track that. Nobody tracks that. The trackers do not track the tracking. It is cookies all the way down.</p>
		<p>That's 28 companies doing nothing on this website. On most websites, each one would require its own toggle in a consent banner. You would need to click "Reject" 28 times, or find the "Reject All" button, which is typically located behind a false wall in a room you have not been shown.</p>

		<ul style="margin: 0.5rem 0 1rem 1.5rem; list-style: disc;">
			<li><strong>Functional cookies</strong> — These are cookies that remember your preferences, like language or theme. We offer one language (English) and one theme (whatever this is). There is nothing to remember.</li>
			<li><strong>Performance cookies</strong> — These measure site performance. We do not measure site performance. The site either works or it doesn't. So far it mostly works. We accept this.</li>
			<li><strong>Third-party cookies</strong> — We do not embed third-party content that would set its own cookies. No social media widgets, no embedded videos, no live chat, no nothing. It's just us and the one cookie.</li>
		</ul>

		<h3>Managing Cookies</h3>
		<p>You can configure your browser to refuse cookies. If you refuse our cookie, you will not be able to stay logged in, and you will need to re-authenticate each time you visit. This is your right. It will also be mildly inconvenient, but we respect your commitment to principle.</p>
		<p>Most browsers allow you to delete cookies. If you delete our cookie, the same thing happens: you get logged out. Nothing else changes. No data is lost. Your disclaimer pages remain intact. The cookie was only keeping the door open; the room is still there.</p>

		<h3>Cookie Consent</h3>
		<p>Many websites display a cookie consent banner that obscures 73% of your viewport, requires 14 clicks to dismiss, pre-checks "Legitimate Interest" for all 28 of the partners listed above, offers a "Reject All" button in 6pt font colored to match the background, and then sets the cookies anyway while you're still reading the first paragraph.</p>
		<p>We display a banner too. Ours is at the bottom of every page. It cannot be dismissed. It tells you we use one cookie. The close button does not work. This is, technically, a dark pattern. We feel it is the most honest dark pattern on the internet, because it is the only one that tells you it is lying to you while it is lying to you.</p>
		<p>Our cookie is classified as "strictly necessary" under most cookie consent frameworks, which means we are not legally required to show a banner at all. We show one anyway because it felt wrong to have a 4,000-word cookie policy and no banner. The banner is decorative. Like the close button. Like this paragraph.</p>

		<h3>Changes to This Policy</h3>
		<p>If we ever add a second cookie, we will update this policy. We do not anticipate adding a second cookie. One cookie is enough. One cookie is, frankly, more than we wanted. But authentication requires it, and we have accepted this with the quiet resignation of people who just wanted to build a simple website.</p>

		<h3>Contact</h3>
		<p>If you have questions about our cookie, you may contact <a href="${mailto('no@atyourownri.sk', pick(COOKIE_MAILTO))}">no@atyourownri.sk</a>. Please include the word "cookie" in the subject line so we can distinguish your email from the other emails we do not read.</p>
	`, host);
}

export function disclaimerPage(host: string): string {
	return legalPage('Disclaimer', 'continuously', `
		<h3>1. What This Is</h3>
		<p>This is a disclaimer for a disclaimer generator. If you were looking for a disclaimer about something else, you are in the wrong place, but you are welcome to stay. By reading this, you acknowledge that you are reading a disclaimer about a service that makes disclaimers, and that this is a sentence you have now read with your own eyes.</p>

		<h3>2. What This Is Not</h3>
		<p>This is not a legal document. This is not legal advice. This is not a contract, a warranty, a guarantee, a promise, a pinky swear, or a binding resolution of any kind. If you are relying on this disclaimer for legal protection, you are relying on a satirical website's disclaimer about itself, and we would gently suggest reconsidering the chain of decisions that brought you here.</p>

		<h3>3. The Product</h3>
		<p>${host} generates disclaimer pages. These pages are satirical. They carry no legal weight. They are funny — or at least they are intended to be funny. Whether they succeed is between you and your sense of humor. We cannot be held liable for jokes that do not land.</p>

		<h3>4. Fitness for Purpose</h3>
		<p>This product is not fit for any particular purpose. It is not fit for general purposes either. It exists in a state of purposelessness that we have chosen to interpret as freedom. If you find a purpose for it, that is your business. We hope it brings you joy, or at minimum, a subdomain.</p>

		<h3>5. Accuracy</h3>
		<p>Nothing on this website should be interpreted as fact, advice, or a statement of intent. The pricing page quotes prices for products that cannot be purchased. The status page monitors systems that are named after feelings. The case study is about a fictional company from a 1999 film. The blog announced a fundraising round of $0. If any content on this website is accidentally accurate, we apologize and will correct it promptly.</p>

		<h3>6. Recursion</h3>
		<p>You are reading a disclaimer on a disclaimer generator. The disclaimer generator can also generate a disclaimer for the disclaimer you are currently reading, which would itself require a disclaimer, which we could also generate. We have chosen to stop here. The recursion ends at this paragraph. You are safe. Probably.</p>

		<h3>7. Use at Your Own Risk</h3>
		<p>${host} is provided at your own risk. This is not a new development. The risk is in the domain name. It has been in the domain name this entire time. We cannot make this any clearer without registering a second domain, and we have already exceeded our ambition budget for the year.</p>

		<h3 id="ugc">8. User-Generated Pages</h3>
		<p>Disclaimer pages on subdomains of ${host} (e.g. <code>something.${host}</code>) are created by users, not by us. We provide the templates and the infrastructure. Users provide the words. We do not review, approve, or endorse any of it. If a disclaimer page says something objectionable, inaccurate, or confusing, that is between its author and the consequences of their choices.</p>
		<p>No disclaimer page generated by this service is a legal document, regardless of how convincing it looks. The legalese tone is especially good at looking convincing. It is not. If you arrived at a disclaimer page expecting legal protection, you have been misled — not by us, but by the general concept of taking a satirical website at face value.</p>
	`, host);
}
