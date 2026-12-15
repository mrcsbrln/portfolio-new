# marcus-hartmann.net

Portfolio site built with Next.js (App Router), React, Tailwind CSS and
Framer Motion. Includes an AI chat widget (n8n workflow) and a contact form
that sends mail via SMTP.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Put the variables from the
table below into `.env.local`; without the SMTP values the contact form answers
with an error, without the n8n URL the chat shows its fallback message.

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
