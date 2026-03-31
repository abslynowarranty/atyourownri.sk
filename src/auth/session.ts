import { Env } from '../env';
import { getUserFromSession } from '../db/queries';
import type { User } from '../db/queries';

const SESSION_COOKIE = '__Host-ayors_session';

// Extract session cookie from request
export function getSessionId(request: Request): string | null {
	const cookie = request.headers.get('Cookie') ?? '';
	const match = cookie.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
	return match?.[1] ?? null;
}

// Look up the current user from the session cookie
export async function getUser(request: Request, env: Env): Promise<User | null> {
	const sessionId = getSessionId(request);
	if (!sessionId) return null;
	return getUserFromSession(env.DB, sessionId);
}

// Build a Set-Cookie header to establish a session
export function sessionCookie(sessionId: string): string {
	return `${SESSION_COOKIE}=${sessionId}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * 24 * 60 * 60}`;
}

// Build a Set-Cookie header to clear the session
export function clearSessionCookie(): string {
	return `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}
