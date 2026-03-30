export const MAX_PAGES = 3;
export const MAX_CUSTOM_CLAUSES = 5;

export interface Env {
	DB: D1Database;
	OG_IMAGES: R2Bucket;
	GITHUB_CLIENT_ID: string;
	GITHUB_CLIENT_SECRET: string;
}
