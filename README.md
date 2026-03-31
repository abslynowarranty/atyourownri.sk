# atyourownri.sk

Disclaimer Infrastructure for the Modern Web™.

A satirical SaaS that generates disclaimer pages for things that probably don't need them. Sign in with GitHub, pick a slug, and get a live subdomain — `your-thing.atyourownri.sk` — serving a beautifully formatted disclaimer that carries absolutely no legal weight. Fully functional despite being parody.

**[atyourownri.sk](https://atyourownri.sk)**

## Features

- **Two disclaimer tones** — *Deadpan* (minimal, dry, lots of whitespace) and *Legalese* (looks like a real SaaS terms page, reads like nonsense)
- **Live subdomains** — every disclaimer gets its own `slug.atyourownri.sk`
- **Custom risk clauses** — choose from curated suggestions or write your own (emotional damage, existential dread, bad vibes, etc.)
- **Custom action verb** — "use," "deploy," "consume," "inhale" — whatever fits your thing
- **OG images** — auto-generated social preview cards per page, rendered server-side with resvg-wasm and stored in R2
- **Live preview** — side-by-side form + iframe preview while editing
- **Author credit** — optionally display your GitHub username on your disclaimer
- **The full SaaS experience** — landing page, pricing (all $0), changelog, status page, blog, case study, support, terms, privacy, cookie policy, a disclaimer for the disclaimer generator, and footnotes. So many footnotes.

## Stack

| Layer | Choice |
|---|---|
| Runtime | Cloudflare Workers |
| Language | TypeScript (strict, ES2022) |
| Database | Cloudflare D1 (edge SQLite) |
| Object storage | Cloudflare R2 (OG images) |
| Auth | Hand-rolled GitHub OAuth + `__Host-` session cookies |
| OG rendering | resvg-wasm (SVG → PNG at the edge) |
| Package manager | Bun |
| Build / Deploy | Wrangler v4 |
| Local HTTPS | Caddy reverse proxy (`*.atyourownrisk.test`) |

Zero frameworks. Server-side HTML via template literal functions. Minimal vanilla JS (form validation, pricing toggle, clause combobox, live preview). All CSS inline in the layout shell.

## Project structure

The code is there. Read at your own risk.

## Development

### Prerequisites

- [Bun](https://bun.sh)
- [Caddy](https://caddyserver.com) (for local HTTPS with wildcard subdomains)

### Setup

```sh
bun install
```

Create `.dev.vars` with your GitHub OAuth app credentials:

```
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
```

### Local HTTPS (subdomains)

Add entries to `/etc/hosts` for any subdomains you want to test:

```
127.0.0.1  atyourownrisk.test
127.0.0.1  foo.atyourownrisk.test
127.0.0.1  bar.atyourownrisk.test
```

Trust Caddy's local CA:

```sh
caddy trust
```

Run both processes:

```sh
bun run dev        # wrangler dev on :8787
caddy run --config Caddyfile
```

Then visit `https://atyourownrisk.test`.

### Commands

| Command | What it does |
|---|---|
| `bun run dev` | Start local dev server (wrangler dev, port 8787) |
| `bun run deploy` | Deploy to Cloudflare Workers |
| `bun run db:migrate` | Run schema against D1 |

## Database

Three tables in D1:

- **users** — `id`, `github_id`, `github_username`, `created_at`
- **sessions** — `id` (UUID), `user_id`, `expires_at` (30 days)
- **pages** — `id`, `user_id`, `slug` (unique), `name`, `tone`, `verb`, `tagline`, `clauses` (JSON string array), `url`, `show_author`, timestamps

Pages limited to 3 per user. Clauses limited to 5 per page. Slugs validated against `[a-z0-9][a-z0-9-]*[a-z0-9]` with a reserved name blocklist that has opinions about your choices.

## Architecture notes

- Manual routing — no router library. `index.ts` extracts the subdomain or falls through to root domain route matching.
- Manual auth — no auth library. GitHub OAuth flow with CSRF state cookie, `__Host-`-prefixed session cookie, server-side session table.
- Direct D1 queries — no ORM. Parameterized SQL, hand-mapped TypeScript interfaces.
- Templates are pure functions `(data) → string`. `escapeHtml()` on all user content.
- Routes handle HTTP concerns (parse request, validate, respond). Queries handle DB. Templates handle markup. Clean separation.
- Validation errors returned as `{ errors: Record<string, string> }` with 400 status; client JS intercepts form submit and flashes errors inline.
- OG images are SVG templates rendered to PNG via resvg-wasm at page create/edit time, stored in R2, served from `/og/{slug}.png`.
- The single runtime dependency (`@resvg/resvg-wasm`) is for server-side SVG → PNG. Everything else is hand-written.

## License

MIT. Do whatever you want with this. At your own risk.
