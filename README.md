# Yemisrach Portfolio

A backend-focused engineering portfolio built with Next.js and a standalone Express contact API. The site presents project case studies, engineering principles, an about section, a resume and a contact form.

[Live site](https://yemisrach-portfolio.vercel.app)

## Architecture

```text
client/     Next.js application
server/     Express contact API
.github/    CI workflow
```

The client uses a static-first App Router architecture. Portfolio content is maintained in `client/src/data/`, with reusable components in `client/src/components/`. Project case studies use dynamic routes. The interface includes animated 3D visuals, responsive layouts and reduced-motion support.

The standalone API handles contact submissions through EmailJS, with server-side validation, a honeypot, rate limiting and delivery error handling.

## Technology stack

| Area | Technologies |
| --- | --- |
| Client | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Animation and 3D | Three.js, React Three Fiber, Drei, GSAP, Framer Motion |
| API | Node.js, Express 5, CORS |
| Email | EmailJS |
| Testing and CI | Node.js test runner, TypeScript, GitHub Actions |

## Local development

Requires Node.js 20 or newer.

```bash
cd client
npm ci
npm run dev
```

Open http://localhost:3000.

To run the contact API in a separate terminal:

```bash
cd server
npm ci
npm start
```

The API defaults to port 4000.

## Configuration

Client environment variables:

- `NEXT_PUBLIC_SITE_URL`: canonical site origin.
- `NEXT_PUBLIC_CONTACT_API_URL`: contact API base URL.
- EmailJS public identifiers for the browser form.

Server environment variables:

- `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`
- `EMAILJS_PRIVATE_KEY`: private server credential.
- `CONTACT_TO_EMAIL`: recipient inbox.
- `ALLOWED_ORIGINS`: allowed browser origins.
- `PORT` or `API_PORT`: optional server port.

Never commit private credentials.

## Contact API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/contact` | Submit a contact message |
| GET | `/healthz` | Health check |

The API validates payload size and input, checks a honeypot, and limits requests to five per ten minutes per client address hash. It returns 503 when delivery credentials are missing.

## Checks

```bash
cd server && npm test
cd client && npm run typecheck
cd client && npm run build
```

GitHub Actions runs API tests, syntax checks, client type checking and the production build on pushes and pull requests.

## Deployment

Deploy `client/` to Vercel as the project root. Configure the canonical URL and contact settings in the deployment environment. The contact API can be deployed to a Node.js host or using `server/Dockerfile`.

## Content ownership

Portfolio content and images belong to Yemisrach Zerfe.
