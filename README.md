This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment (Hetzner + Coolify)

Next.js runs as a Node server (`output: "standalone"`). The `Dockerfile` builds
it and starts `node server.js` on port 3000.

In Coolify: new resource from this Git repo, build pack **Dockerfile**, port **3000**.

| Variable | Kind | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_N8N_WEBHOOK_URL` | Build Variable | Chat widget workflow |
| `NEXT_PUBLIC_UMAMI_URL` | Build Variable | Umami instance |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Build Variable | Umami website id |
| `SMTP_HOST` | Runtime | `mail.your-server.de` (Hetzner Webhosting) |
| `SMTP_PORT` | Runtime | `587` (STARTTLS, default) or `465` |
| `SMTP_USER` | Runtime | Mailbox login, e.g. `info@marcus-hartmann.net` (also the sender) |
| `SMTP_PASS` | Runtime | Mailbox password |
| `CONTACT_TO` | Runtime, optional | Recipient, defaults to `SMTP_USER` |

`NEXT_PUBLIC_*` values are inlined into the browser bundle at build time; the
SMTP values are read by the server on each request.

### Contact form

The form posts to `app/api/contact/route.ts`, which validates the input, drops
honeypot hits and sends the message via SMTP from the own mailbox, with the
visitor's address as Reply-To. If SMTP is not configured the route answers 503
and the form shows its error message.
