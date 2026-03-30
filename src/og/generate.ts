import { initWasm, Resvg } from '@resvg/resvg-wasm';
// @ts-expect-error — wrangler bundles .wasm imports as WebAssembly.Module
import resvgWasm from '@resvg/resvg-wasm/index_bg.wasm';
// @ts-expect-error — wrangler bundles .ttf imports as ArrayBuffer via module rules
import fontBuffer from '../../assets/inter-latin.ttf';

import type { Page } from '../db/queries';

let initialized = false;

async function ensureWasm(): Promise<void> {
	if (initialized) return;
	await initWasm(resvgWasm);
	initialized = true;
}

/** XML-escape user text for safe SVG embedding. */
function escapeXml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** Truncate text to fit within a rough character limit, adding ellipsis. */
function truncate(str: string, maxChars: number): string {
	if (str.length <= maxChars) return str;
	return str.slice(0, maxChars - 1) + '…';
}

function buildSvg(page: Page): string {
	const name = escapeXml(truncate(page.name, 40));
	const slug = escapeXml(page.slug);
	const tone = page.tone === 'legalese' ? 'Legalese' : 'Deadpan';
	const verb = escapeXml(truncate(page.verb, 30));

	// 1200×630 OG image — dark background, minimal layout
	return `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
			<stop offset="0%" stop-color="#0f0f14"/>
			<stop offset="100%" stop-color="#1a1a2e"/>
		</linearGradient>
	</defs>

	<!-- Background -->
	<rect width="1200" height="630" fill="url(#bg)"/>

	<!-- Subtle border -->
	<rect x="40" y="40" width="1120" height="550" rx="12" ry="12"
		fill="none" stroke="#2a2a3e" stroke-width="1"/>

	<!-- Disclaimer name -->
	<text x="80" y="200" font-family="Inter, sans-serif" font-size="56" font-weight="700"
		fill="#f0f0f0">${name}</text>

	<!-- Verb -->
	<text x="80" y="260" font-family="Inter, sans-serif" font-size="28" font-weight="400"
		fill="#888899">${verb}</text>

	<!-- Slug as subdomain -->
	<text x="80" y="340" font-family="Inter, sans-serif" font-size="30" font-weight="400"
		fill="#5a5a7a">${slug}.atyourownri.sk</text>

	<!-- Tone badge -->
	<rect x="80" y="380" width="${tone.length * 14 + 32}" height="40" rx="6" ry="6"
		fill="#1e1e32" stroke="#3a3a5e" stroke-width="1"/>
	<text x="96" y="407" font-family="Inter, sans-serif" font-size="18" font-weight="500"
		fill="#7a7a9e">${tone}</text>

	<!-- Branding -->
	<text x="80" y="540" font-family="Inter, sans-serif" font-size="22" font-weight="600"
		fill="#4a4a6e">atyourownri.sk</text>
	<text x="310" y="540" font-family="Inter, sans-serif" font-size="18" font-weight="400"
		fill="#3a3a5e">Disclaimer Infrastructure for the Modern Web™</text>
</svg>`;
}

/** Generate an OG image for a page and store it in R2. */
export async function generateOgImage(page: Page, bucket: R2Bucket): Promise<void> {
	await ensureWasm();

	const svg = buildSvg(page);
	const resvg = new Resvg(svg, {
		fitTo: { mode: 'width', value: 1200 },
		font: {
			fontBuffers: [new Uint8Array(fontBuffer)],
			loadSystemFonts: false,
		},
	});

	const png = resvg.render().asPng();
	await bucket.put(`og/${page.slug}.png`, png, {
		httpMetadata: { contentType: 'image/png' },
	});
}

/** Delete the OG image for a slug from R2. */
export async function deleteOgImage(slug: string, bucket: R2Bucket): Promise<void> {
	await bucket.delete(`og/${slug}.png`);
}
