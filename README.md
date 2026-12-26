# Yemisrach Zerfe | Backend Engineering Portfolio

<p align="center"><img src="docs/screenshot.jpg" alt="Portfolio home page" /></p>

A cinematic, interactive portfolio showcasing backend engineering, secure APIs, databases, and real-world software projects. A golden butterfly travels through a futuristic city, representing the flow of information between interconnected systems.

**Live site:** https://yemisrach-portfolio.vercel.app

## What is in the repository

```text
client/   Next.js 16 application (App Router, React 19, TypeScript, Tailwind CSS 4)
server/   Standalone contact API (Node.js, Express 5) - the fallback sender for the contact form
```

The site has two independent parts:

- **client/**: static-first pages for home, case studies (`/projects/[slug]`, including CEOOO, EstatePlus, NexusGuard and weTalk), resume, sitemap and robots. Contact validation and a rate limit also run in the browser.
- **server/**: `POST /api/contact` and `GET /healthz`. It repeats the same validation on the server, applies a per-client rate limit and delivers the message through EmailJS. It answers `503` when delivery credentials are missing instead of claiming success.

## Creative direction

The portfolio uses a cinematic city as a visual metaphor for backend infrastructure:

- Buildings represent independent services and systems.
- The butterfly represents information moving through the city.
- Light trails represent data flowing between services.
- Entering buildings reveals the systems and projects behind the interface.

### Recommended visual palette

| Element | Color |
|---|---|
| Headings | Warm ivory `#FFF4DC` |
| Highlights and accents | Golden amber `#FFC857` |
| Body text | Light gray `#E5E7EB` |
| Secondary text | Soft slate `#B8C2D1` |
| Text surfaces | Dark navy `#101827` |
| Borders | Slate `#475569` |

Use dark overlays behind text to maintain contrast against the blue city lighting. The palette is a design recommendation, not a claim that these styles are already implemented.

## Tech stack

| Area | Tools |
|---|---|
| Web app | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, Three.js |
| Contact API | Node.js 20+, Express 5, cors |
| Delivery | EmailJS (browser SDK and server REST endpoint), Vercel |

## Run locally

Requirements: Node.js 20+.

```bash
# Web app
cd client
npm ci
# optional: create .env.local for local overrides
npm run dev                    # http://localhost:3000
```

```bash
# Contact API
cd server
# create .env and set EMAILJS_PRIVATE_KEY to enable delivery
npm ci
npm start                      # http://localhost:4000
```

Point the form at the API with `NEXT_PUBLIC_CONTACT_API_URL` (see Environment variables below).

## Environment variables

Server (`server/.env`):

| Variable | Purpose |
|---|---|
| `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` | EmailJS account identifiers (public values the browser already ships) |
| `EMAILJS_PRIVATE_KEY` | Secret key that allows server-side sending; without it `POST /api/contact` answers `503` |
| `CONTACT_TO_EMAIL` | Inbox that receives the message |
| `ALLOWED_ORIGINS` | Comma-separated browser origins allowed to call the API |
| `PORT` / `API_PORT` | Optional port override (default `4000`) |

Client (`client/.env.local`): `NEXT_PUBLIC_SITE_URL` (canonical origin used by metadata, sitemap and robots), `NEXT_PUBLIC_CONTACT_API_URL`, and the EmailJS public identifiers used by the browser form.

## How the contact request is handled

`server/server.js` runs checks in a fixed order and each refusal carries a sentence a visitor can read:

1. Reject a declared `Content-Length` above the payload ceiling, then cap the parsed JSON body again.
2. Drop bot submissions with the honeypot field, answering normally so a script gets no signal.
3. Apply the in-memory rate limit (5 messages per 10 minutes per client address hash).
4. Validate with `contact.js` - the same rules as the browser form.
5. Answer `503` if EmailJS credentials are not configured.
6. Send through EmailJS with a 10-second timeout and report the real result.

## Tests and checks

```bash
cd server && npm test               # node:test: contact validation and rate limiter
cd client && npm run typecheck      # tsc --noEmit
cd client && npm run build          # production build
```

CI (`.github/workflows/ci.yml`) runs the API tests, syntax checks, the client typecheck and the production build on each push and pull request.

## Deploy

- **Web app:** Vercel, with the repository root set to `client/`. Set `NEXT_PUBLIC_SITE_URL` to the final domain so sitemap, robots and canonical URLs use it.
- **Contact API:** any Node host or Docker (`server/Dockerfile`). Set the environment variables above and `NEXT_PUBLIC_CONTACT_API_URL` on the web app.

## License

Private portfolio - content and images belong to Yemisrach Zerfe.
