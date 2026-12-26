# Yemisrach Zerfe | Backend Software Engineer

My personal portfolio showcases backend-focused projects, engineering decisions and the systems behind the interface.

**Live portfolio:** [yemisrach-portfolio.vercel.app](https://yemisrach-portfolio.vercel.app)

## About me

I am a final-year Software Engineering student at Debre Markos University, based in Ethiopia. My primary focus is backend software engineering: APIs, databases, authentication, security, real-time communication and maintainable architecture. I also use frontend technologies to build complete applications.

I am interested in how systems handle data, business logic and service communication. I am seeking opportunities to contribute to real-world backend systems and grow alongside experienced engineers.

## Portfolio

- Selected project case studies with engineering context
- Engineering areas, principles and technology skills
- About, resume and contact pages
- Interactive visuals and motion using Three.js, React Three Fiber, GSAP and Framer Motion
- Contact form with client and server validation and EmailJS delivery

## Repository structure

```text
client/   Next.js portfolio application
server/   Express contact API
.github/  CI workflow
```

## Technology stack

| Area | Technologies |
| --- | --- |
| Web application | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Animation and 3D | Three.js, React Three Fiber, Drei, GSAP, Framer Motion |
| Contact API | Node.js, Express 5, CORS |
| Email delivery | EmailJS |
| Deployment | Vercel, Docker |
| Quality checks | Node.js tests, TypeScript, GitHub Actions |

## Contact API

The API exposes `POST /api/contact` and `GET /healthz`. It validates submissions, limits requests, uses a honeypot and sends through EmailJS. Missing delivery credentials return HTTP 503 rather than reporting a successful send.

## Run locally

Requires Node.js 20 or newer.

```bash
cd client
npm ci
npm run dev
```

Open http://localhost:3000.

To run the contact API separately:

```bash
cd server
npm ci
npm start
```

The API defaults to port 4000. Configure the EmailJS credentials and recipient in `server/.env` before sending messages. Set `NEXT_PUBLIC_CONTACT_API_URL` in the client to use the API.

## Configuration

- Server: `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`, `CONTACT_TO_EMAIL`, `ALLOWED_ORIGINS`, and optional `PORT` or `API_PORT`.
- Client: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_API_URL`, and the public EmailJS identifiers used by the form.

Keep private credentials out of source control.

## Checks

```bash
cd server && npm test
cd client && npm run typecheck
cd client && npm run build
```

GitHub Actions runs API tests, syntax checks, client type checking and a production build on pushes and pull requests.

## Deployment

Deploy the client to Vercel with `client/` as the root directory. Set the canonical site URL and contact configuration in the deployment environment. The contact API can run on a Node.js host or using `server/Dockerfile`.

## Connect

- [GitHub](https://github.com/yemizerfe)
- [LinkedIn](https://www.linkedin.com/in/yemisrach-zerfe-14884a360)
- [Email](mailto:yemisrachzerfe021@gmail.com)

## Content

Portfolio content and images belong to Yemisrach Zerfe.
