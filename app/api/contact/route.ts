import nodemailer from "nodemailer";
import { CONTACT_LIMITS, validateContact } from "@/lib/contact";

// Sends the contact form as an email through the mailbox's SMTP server
// (Hetzner: mail.your-server.de:587). Credentials are read at request time.
function createTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT) || 587;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // implicit TLS
    requireTLS: port === 587, // STARTTLS, never send in plain text
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

// Header values must stay on one line and free of control characters
const oneLine = (s: string) => s.replace(/[\x00-\x1f\x7f]+/g, " ");

// Per-IP limit, kept in memory only (single container): 5 mails per 15 min.
// Entries are dropped once their window has passed.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key);
  }
  const entry = hits.get(ip);
  if (!entry) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

// Coolify's proxy (Traefik) sets X-Forwarded-For. Use the last entry: it is
// the one our proxy added, earlier entries can be forged by the client.
function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",").at(-1)?.trim() || "unknown";
}

// Browsers always send Origin on cross-site POSTs; only accept our own host
function isForeignOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

export async function POST(request: Request) {
  if (isForeignOrigin(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  if (isRateLimited(clientIp(request))) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  const transport = createTransport();
  if (!transport) {
    console.error("SMTP_HOST, SMTP_USER or SMTP_PASS is not set");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const name = oneLine(str(body.name).trim());
  const email = str(body.email).trim();
  const message = str(body.message).trim();

  // Honeypot filled: pretend success so bots don't retry
  if (str(body.website)) {
    return Response.json({ ok: true });
  }

  const errors = validateContact({ name, email, message });
  const tooLong =
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message;
  if (errors.name || errors.email || errors.message || tooLong) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const mailbox = process.env.SMTP_USER!;
  try {
    await transport.sendMail({
      // Sent from the own mailbox so SPF/DKIM pass; replies go to the visitor
      from: { name: "Portfolio Kontaktformular", address: mailbox },
      to: process.env.CONTACT_TO || mailbox,
      replyTo: { name, address: email },
      subject: `Kontaktanfrage von ${name}`,
      text: `Name: ${name}\nE-Mail: ${email}\n\n${message}`,
    });
  } catch (err) {
    console.error("Contact mail failed", err);
    return Response.json({ error: "upstream" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
