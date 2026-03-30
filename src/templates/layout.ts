// Shared HTML shell for all pages

export function layout(title: string, body: string, options?: { navHtml?: string }): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${escapeHtml(title)} — atyourownri.sk</title>
	<style>
		*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
		:root {
			--bg: #fafaf9;
			--fg: #1c1917;
			--muted: #78716c;
			--border: #d6d3d1;
			--accent: #dc2626;
			--accent-hover: #b91c1c;
			--card-bg: #ffffff;
			--radius: 8px;
		}
		body {
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			background: var(--bg);
			color: var(--fg);
			line-height: 1.6;
			min-height: 100vh;
			display: flex;
			flex-direction: column;
		}
		a { color: var(--accent); text-decoration: none; }
		a:hover { text-decoration: underline; }

		nav {
			border-bottom: 1px solid var(--border);
			padding: 1rem 2rem;
			display: flex;
			justify-content: space-between;
			align-items: center;
			background: var(--card-bg);
		}
		nav .logo { font-weight: 700; font-size: 1.1rem; color: var(--fg); }
		nav .nav-links { display: flex; gap: 1.5rem; align-items: center; }
		nav .nav-links a { color: var(--muted); font-size: 0.9rem; }
		nav .nav-links a:hover { color: var(--fg); }

		main { flex: 1; }

		footer {
			border-top: 1px solid var(--border);
			padding: 2rem;
			text-align: center;
			color: var(--muted);
			font-size: 0.85rem;
		}

		.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }

		.btn {
			display: inline-block;
			padding: 0.6rem 1.4rem;
			border-radius: var(--radius);
			font-size: 0.9rem;
			font-weight: 600;
			cursor: pointer;
			border: none;
			transition: background 0.15s;
		}
		.btn-primary { background: var(--accent); color: white; }
		.btn-primary:hover { background: var(--accent-hover); text-decoration: none; }
		.btn-secondary { background: var(--border); color: var(--fg); }
		.btn-secondary:hover { background: #a8a29e; text-decoration: none; }
		.btn-ghost { background: transparent; color: var(--muted); border: 1px solid var(--border); }
		.btn-disabled {
			background: var(--border);
			color: var(--muted);
			cursor: not-allowed;
			opacity: 0.6;
		}

		.card {
			background: var(--card-bg);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			padding: 1.5rem;
		}
	</style>
</head>
<body>
	<nav>
		<a href="/" class="logo">atyourownri.sk</a>
		<div class="nav-links">
			<a href="/#pricing">Pricing</a>
			<a href="/#faq">F.A.Q.</a>
			${options?.navHtml ?? '<a href="/login" class="btn btn-primary">Sign in with GitHub</a>'}
		</div>
	</nav>
	<main>
		${body}
	</main>
	<footer>
		&copy; 2026 Absolutely No Warranty Ltd. &mdash; a service nobody asked for
	</footer>
</body>
</html>`;
}

export function escapeHtml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}
