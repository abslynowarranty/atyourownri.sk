import { layout } from './layout';

interface SystemStatus {
	name: string;
	status: 'operational' | 'degraded' | 'outage';
}

interface Incident {
	date: string;
	title: string;
	status: 'resolved';
	duration: string;
	body: string;
}

const systems: SystemStatus[] = [
	{ name: 'Disclaimer Delivery Pipeline', status: 'operational' },
	{ name: 'Clause Processing Engine', status: 'operational' },
	{ name: 'Liability Deflection Network', status: 'operational' },
	{ name: 'Subdomain Resolution Service', status: 'operational' },
	{ name: 'Sarcasm Detection Layer', status: 'operational' },
	{ name: 'OAuth Handshake Ceremony', status: 'operational' },
	{ name: 'Tone Calibration Unit', status: 'operational' },
	{ name: 'Edge-Rendered Irony Cache', status: 'operational' },
];

const incidents: Incident[] = [
	{
		date: 'March 22, 2026',
		title: 'Brief outage caused by a meeting that could have been an email',
		status: 'resolved',
		duration: '23 minutes',
		body: 'The sole engineer scheduled a meeting with themselves to discuss Q1 priorities. The meeting ran 23 minutes over because there was no one to stop it. During this time, a deployment was blocked because the engineer was "in a meeting" according to their own calendar. All meetings at Absolutely No Warranty Ltd. could have been emails. All emails could have been Slack messages. All Slack messages could have been thoughts. The thought has been had. The deployment has been unblocked.',
	},
	{
		date: 'March 15, 2026',
		title: 'Brief period of accidental sincerity detected in disclaimers',
		status: 'resolved',
		duration: '7 minutes',
		body: 'The Tone Calibration Unit briefly entered an earnest state, causing three disclaimers to contain genuinely useful legal advice. Affected pages were regenerated with appropriate levels of absurdity. No users were harmed, though two reported feeling momentarily informed.',
	},
	{
		date: 'February 22, 2026',
		title: 'Tagline service returned genuinely helpful advice for 4 minutes',
		status: 'resolved',
		duration: '4 minutes',
		body: 'A cache invalidation event caused the tagline suggestion engine to pull from an internal list of actual safety warnings. One user received the tagline "Please wear a helmet." We have removed all helpful content from the database and salted the earth behind it.',
	},
	{
		date: 'January 8, 2026',
		title: 'Legalese tone briefly produced a legally binding document',
		status: 'resolved',
		duration: '12 minutes',
		body: 'Due to an upstream dependency update, the Legalese template generator accidentally output a valid limitation of liability clause recognized under Delaware corporate law. The clause was quarantined and replaced with the phrase "WHEREAS vibes." The legal department of Absolutely No Warranty Ltd. (which does not exist) has been consulted.',
	},
	{
		date: 'December 3, 2025',
		title: 'Slug validation accepted the word "warranty"',
		status: 'resolved',
		duration: '31 minutes',
		body: 'A user successfully created the slug "warranty" which, by existing on our platform, created a philosophical paradox. The slug has been added to the reserved list. The paradox remains unresolved.',
	},
	{
		date: 'November 15, 2025',
		title: 'Global outage: All disclaimers replaced with "lol"',
		status: 'resolved',
		duration: '2 minutes',
		body: 'A deployment error caused every disclaimer page to render only the text "lol." While some users reported this was the most accurate disclaimer they had ever read, it did not meet the quality standards of Absolutely No Warranty Ltd. — standards which, admittedly, we are defining in real time. Service was restored to full inaccuracy within 2 minutes.',
	},
	{
		date: 'October 28, 2025',
		title: 'Disclaimer rendering failed on one (1) machine',
		status: 'resolved',
		duration: '0 minutes',
		body: 'A user reported that disclaimers were not rendering. Investigation revealed the user was running Internet Explorer 11 on a Windows XP virtual machine inside a Docker container. We have classified this as a cry for help rather than a bug report. The disclaimers work on our machine. The disclaimers have always worked on our machine. We are choosing not to investigate further.',
	},
	{
		date: 'October 9, 2025',
		title: 'It was DNS. It is always DNS.',
		status: 'resolved',
		duration: '47 minutes',
		body: 'Subdomain resolution failed for all disclaimer pages. Root cause: DNS. We would like to tell you more, but there is nothing more to tell. It was DNS. The fix was also DNS. The monitoring that detected the issue did not detect the issue, because the monitoring depends on DNS. We found out because we tried to visit our own website and it didn\'t work. DNS is the leading cause of engineers saying "it works on my machine" while staring into the void. We stared into the void. The void had a stale CNAME record.',
	},
];

function statusIndicator(status: SystemStatus['status']): string {
	const colors = { operational: '#22c55e', degraded: '#eab308', outage: '#dc2626' };
	const labels = { operational: 'Operational', degraded: 'Degraded', outage: 'Outage' };
	return `<span style="display: inline-flex; align-items: center; gap: 0.4rem;">
		<span style="width: 8px; height: 8px; border-radius: 50%; background: ${colors[status]};"></span>
		<span class="text-sm" style="color: ${colors[status]};">${labels[status]}</span>
	</span>`;
}

function systemsGrid(): string {
	const items = systems.map(s => `
		<div style="display: flex; justify-content: space-between; align-items: center;
			padding: 0.75rem 0; border-bottom: 1px solid var(--border);">
			<span class="text-sm">${s.name}</span>
			${statusIndicator(s.status)}
		</div>
	`).join('');

	return `
	<div class="card mb-8">
		<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
			<h2 style="font-size: 1.1rem;">Current Status</h2>
			<span style="background: #dcfce7; color: #166534; padding: 0.25rem 0.75rem;
				border-radius: 999px; font-size: 0.8rem; font-weight: 600;">
				All Systems Operational
			</span>
		</div>
		${items}
	</div>`;
}

function uptimeBar(): string {
	// 90 days of "uptime" — all green except a few yellow/red dots
	const days: string[] = [];
	for (let i = 0; i < 90; i++) {
		let color = '#22c55e';
		if (i === 14) color = '#eab308'; // degraded
		if (i === 37) color = '#eab308';
		if (i === 58) color = '#dc2626'; // the "lol" outage
		if (i === 75) color = '#eab308';
		days.push(`<span style="display: inline-block; width: 6px; height: 24px;
			background: ${color}; border-radius: 2px;"></span>`);
	}

	return `
	<div class="card mb-8">
		<div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.75rem;">
			<h3 class="text-sm font-semibold">90-day uptime</h3>
			<span class="text-muted text-xs">99.97%*</span>
		</div>
		<div style="display: flex; gap: 2px; flex-wrap: wrap;">
			${days.join('')}
		</div>
		<p class="text-muted text-xs" style="margin-top: 0.5rem;">
			*Uptime measured in dog years. Actual uptime may vary. Downtime is defined as any period
			during which our content is accidentally useful.
		</p>
	</div>`;
}

function incidentLog(): string {
	const items = incidents.map(inc => `
		<div class="card mb-4">
			<div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.5rem;">
				<span class="text-muted text-xs">${inc.date}</span>
				<span style="background: #dcfce7; color: #166534; padding: 0.15rem 0.5rem;
					border-radius: 999px; font-size: 0.75rem; font-weight: 500;">
					Resolved · ${inc.duration}
				</span>
			</div>
			<h3 style="font-size: 1rem; margin-bottom: 0.5rem;">${inc.title}</h3>
			<p class="text-muted text-sm" style="line-height: 1.7;">${inc.body}</p>
		</div>
	`).join('');

	return `
	<h2 style="font-size: 1.3rem; margin-bottom: 1rem;">Incident History</h2>
	${items}`;
}

export function statusPage(host: string): string {
	return layout('Status', `
		<section class="section">
			<div class="container" style="max-width: 740px;">
				<p class="kicker mb-4">System Status</p>
				<h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 0.5rem;">
					Everything is fine.
				</h1>
				<p class="text-muted mb-10" style="max-width: 560px;">
					Real-time monitoring of our disclaimer infrastructure. Updated every time we remember
					to check.
				</p>
				${systemsGrid()}
				${uptimeBar()}
				${incidentLog()}
			</div>
		</section>
	`, {
		host,
		meta: {
			description: 'Real-time monitoring of our disclaimer infrastructure. Everything is probably fine.',
			ogTitle: `Status — ${host}`,
			ogDescription: 'All systems operational. Uptime: 99.97% (measured in dog years).',
		},
	});
}
