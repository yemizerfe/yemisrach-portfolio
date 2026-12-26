# Yemisrach Portfolio

A cinematic, scroll-driven portfolio for Yemisrach Zerfe, a backend software engineer. A golden butterfly travels through a night-time New York-inspired city, revealing the portfolio's sections as visitors scroll.

**Live site:** https://yemisrach-portfolio.vercel.app/

## Portfolio

- About: backend engineering, APIs, databases and secure systems.
- Skills: backend technologies, data modeling, security and infrastructure.
- Projects: EstatePlus, CEOOO, weCare and weTalk.
- Experience: freelance and internship work.
- Contact: EmailJS-powered message form and CV download.

## Architecture

- `client/public/film/flight.html` — cinematic experience, portfolio content, embedded CV and contact form.
- `client/src/app/film-config/route.ts` — supplies public EmailJS configuration to the form.
- `client/next.config.ts` — serves the cinematic experience at the root URL.
- `client/` — Next.js and TypeScript application, deployed on Vercel.

## Run locally

From the repository root:

```bash
cd client
npm ci
npm run dev
```

Open http://localhost:3000.

## EmailJS configuration

Set the following environment variables in the Vercel project (and in `client/.env.local` for local development). Check the exact variable names in `client/src/app/film-config/route.ts`.

Configure the EmailJS service and template in your EmailJS dashboard, and allow the production domain and any preview origins used for testing. The template should use the form's parameters, including `user_name`, `user_email`, `user_message`, `reply_to`, `title` and `to_email`. Keep the recipient fixed in the EmailJS template or configured as appropriate. Do not commit private credentials.

The form reports EmailJS errors when sending fails and offers a mailto fallback. Test actual delivery after configuring the service and template; a successful HTTP response alone does not guarantee inbox delivery.

## Deployment

Deploy the `client` directory on Vercel. The root URL serves the cinematic portfolio without a `/film` path. Set environment variables for the appropriate deployment environment and redeploy after changes.

## License

Private portfolio. Content and images belong to Yemisrach Zerfe.
