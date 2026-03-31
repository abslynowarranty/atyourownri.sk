export interface User {
	id: number;
	github_id: number;
	github_username: string;
	created_at: string;
}

export interface Page {
	id: number;
	user_id: number;
	slug: string;
	name: string;
	tone: 'deadpan' | 'legalese';
	verb: string;
	tagline: string | null;
	clauses: string | null;
	url: string | null;
	show_author: number;
	created_at: string;
	updated_at: string;
}

export function parseClauses(raw: string | null): string[] {
	if (!raw) return [];
	try {
		return JSON.parse(raw);
	} catch {
		return [];
	}
}

export async function upsertUser(db: D1Database, githubId: number, username: string): Promise<User> {
	await db
		.prepare(
			'INSERT INTO users (github_id, github_username) VALUES (?, ?) ON CONFLICT(github_id) DO UPDATE SET github_username = ?'
		)
		.bind(githubId, username, username)
		.run();

	const row = await db.prepare('SELECT * FROM users WHERE github_id = ?').bind(githubId).first<User>();
	return row!;
}

export async function createSession(db: D1Database, userId: number): Promise<string> {
	const id = crypto.randomUUID();
	const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
	await db.prepare('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)').bind(id, userId, expiresAt).run();
	return id;
}

export async function getUserFromSession(db: D1Database, sessionId: string): Promise<User | null> {
	const row = await db
		.prepare(
			"SELECT u.* FROM users u JOIN sessions s ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > datetime('now')"
		)
		.bind(sessionId)
		.first<User>();
	return row ?? null;
}

export async function deleteSession(db: D1Database, sessionId: string): Promise<void> {
	await db.prepare('DELETE FROM sessions WHERE id = ?').bind(sessionId).run();
}

export async function getPagesByUser(db: D1Database, userId: number): Promise<Page[]> {
	const result = await db
		.prepare('SELECT * FROM pages WHERE user_id = ? ORDER BY created_at DESC')
		.bind(userId)
		.all<Page>();
	return result.results;
}

export async function getPageBySlug(db: D1Database, slug: string): Promise<Page | null> {
	const row = await db.prepare('SELECT * FROM pages WHERE slug = ?').bind(slug).first<Page>();
	return row ?? null;
}

export type PageWithAuthor = Page & { github_username: string };

// Fetch a page by slug with the author's GitHub username (for author credit on public pages)
export async function getPageWithAuthor(db: D1Database, slug: string): Promise<PageWithAuthor | null> {
	const row = await db
		.prepare('SELECT p.*, u.github_username FROM pages p JOIN users u ON p.user_id = u.id WHERE p.slug = ?')
		.bind(slug)
		.first<PageWithAuthor>();
	return row ?? null;
}

export async function getPageById(db: D1Database, id: number, userId: number): Promise<Page | null> {
	const row = await db.prepare('SELECT * FROM pages WHERE id = ? AND user_id = ?').bind(id, userId).first<Page>();
	return row ?? null;
}

export async function countUserPages(db: D1Database, userId: number): Promise<number> {
	const row = await db
		.prepare('SELECT COUNT(*) as count FROM pages WHERE user_id = ?')
		.bind(userId)
		.first<{ count: number }>();
	return row?.count ?? 0;
}

export async function createPage(
	db: D1Database,
	userId: number,
	data: {
		slug: string; name: string; tone: string; verb: string;
		tagline?: string; clauses?: string[]; url?: string; showAuthor?: boolean;
	}
): Promise<Page> {
	const clausesJson = data.clauses ? JSON.stringify(data.clauses) : null;
	await db
		.prepare(
			'INSERT INTO pages (user_id, slug, name, tone, verb, tagline, clauses, url, show_author) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
		)
		.bind(
			userId, data.slug, data.name, data.tone, data.verb,
			data.tagline ?? null, clausesJson, data.url ?? null, data.showAuthor ? 1 : 0,
		)
		.run();

	const row = await db.prepare('SELECT * FROM pages WHERE slug = ?').bind(data.slug).first<Page>();
	return row!;
}

export async function updatePage(
	db: D1Database,
	id: number,
	userId: number,
	data: {
		name?: string; tone?: string; verb?: string; tagline?: string;
		clauses?: string[]; url?: string; showAuthor?: boolean;
	}
): Promise<void> {
	const fields: string[] = [];
	const values: unknown[] = [];

	if (data.name !== undefined) { fields.push('name = ?'); values.push(data.name); }
	if (data.tone !== undefined) { fields.push('tone = ?'); values.push(data.tone); }
	if (data.verb !== undefined) { fields.push('verb = ?'); values.push(data.verb); }
	if (data.tagline !== undefined) { fields.push('tagline = ?'); values.push(data.tagline); }
	if (data.clauses !== undefined) { fields.push('clauses = ?'); values.push(JSON.stringify(data.clauses)); }
	if (data.url !== undefined) { fields.push('url = ?'); values.push(data.url); }
	if (data.showAuthor !== undefined) { fields.push('show_author = ?'); values.push(data.showAuthor ? 1 : 0); }

	if (fields.length === 0) return;

	fields.push("updated_at = datetime('now')");
	const sql = `UPDATE pages SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`;
	values.push(id, userId);

	await db.prepare(sql).bind(...values).run();
}

export async function deletePage(db: D1Database, id: number, userId: number): Promise<void> {
	await db.prepare('DELETE FROM pages WHERE id = ? AND user_id = ?').bind(id, userId).run();
}
