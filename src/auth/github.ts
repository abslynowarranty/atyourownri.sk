import { Env } from '../env';
import { upsertUser, createSession, deleteSession } from '../db/queries';
import { getSessionId, sessionCookie, clearSessionCookie } from './session';

const GITHUB_AUTHORIZE_URL = 'https://github.com/login/oauth/authorize';
const GITHUB_TOKEN_URL = 'https://github.com/login/oauth/access_token';
const GITHUB_USER_URL = 'https://api.github.com/user';

// Redirect to GitHub OAuth
export async function handleLogin(request: Request, env: Env, _host: string): Promise<Response> {
	const origin = new URL(request.url).origin;
	const state = crypto.randomUUID();
	const params = new URLSearchParams({
		client_id: env.GITHUB_CLIENT_ID,
		redirect_uri: `${origin}/auth/callback`,
		scope: 'read:user',
		state,
	});

	return new Response(null, {
		status: 302,
		headers: {
			Location: `${GITHUB_AUTHORIZE_URL}?${params}`,
			// Store state in a short-lived cookie for CSRF protection
			'Set-Cookie': `oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
		},
	});
}

// Handle the OAuth callback from GitHub
export async function handleCallback(request: Request, env: Env, host: string): Promise<Response> {
	const url = new URL(request.url);
	const code = url.searchParams.get('code');
	const state = url.searchParams.get('state');

	if (!code || !state) {
		return new Response('Missing code or state', { status: 400 });
	}

	// Verify state matches cookie
	const cookie = request.headers.get('Cookie') ?? '';
	const stateMatch = cookie.match(/oauth_state=([^;]+)/);
	if (!stateMatch || stateMatch[1] !== state) {
		return new Response('Invalid state', { status: 400 });
	}

	// Exchange code for access token
	const tokenResponse = await fetch(GITHUB_TOKEN_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify({
			client_id: env.GITHUB_CLIENT_ID,
			client_secret: env.GITHUB_CLIENT_SECRET,
			code,
		}),
	});

	const tokenData = await tokenResponse.json<{ access_token?: string; error?: string }>();
	if (!tokenData.access_token) {
		return new Response('Failed to get access token', { status: 400 });
	}

	// Fetch GitHub user info
	const userResponse = await fetch(GITHUB_USER_URL, {
		headers: {
			Authorization: `Bearer ${tokenData.access_token}`,
			'User-Agent': host,
		},
	});

	const githubUser = await userResponse.json<{ id: number; login: string }>();

	// Create/update user and session
	const user = await upsertUser(env.DB, githubUser.id, githubUser.login);
	const sessionId = await createSession(env.DB, user.id);

	return new Response(null, {
		status: 302,
		headers: [
			['Location', '/dashboard'],
			['Set-Cookie', sessionCookie(sessionId)],
			// Clear the one-time OAuth state cookie
			['Set-Cookie', 'oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'],
		],
	});
}

// Invalidate session server-side and clear the cookie
export async function handleLogout(request: Request, env: Env): Promise<Response> {
	const sessionId = getSessionId(request);
	if (sessionId) await deleteSession(env.DB, sessionId);

	return new Response(null, {
		status: 302,
		headers: {
			Location: '/',
			'Set-Cookie': clearSessionCookie(),
		},
	});
}
