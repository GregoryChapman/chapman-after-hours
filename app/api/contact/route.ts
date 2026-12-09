// Booking form handler. Sends through Resend's HTTP API.
//
// Env vars (Vercel > Settings > Environment Variables, then redeploy):
//   RESEND_API_KEY      required. Without it this route returns 503, never fake success.
//   CONTACT_TO_EMAIL    optional. Where bookings land. Defaults to the brand Gmail.
//   CONTACT_FROM_EMAIL  optional. Defaults to Resend's test sender, which only delivers
//                       to the Resend account's own email. Switch to an address on
//                       chapmanafterhours.ca only after that domain shows Verified in Resend.

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "chapmanafterhours@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL || "Chapman After Hours <onboarding@resend.dev>";

const LIMITS = { name: 100, email: 200, date: 100, message: 3000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function str(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked, send nothing.
  if (str(body.website)) {
    return Response.json({ ok: true });
  }

  const name = str(body.name);
  const email = str(body.email);
  const date = str(body.date);
  const message = str(body.message);

  if (!name || !email || !message) {
    return Response.json({ error: "Name, email and message are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "That email address doesn't look right." }, { status: 400 });
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    date.length > LIMITS.date ||
    message.length > LIMITS.message
  ) {
    return Response.json({ error: "One of the fields is too long." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; booking request not sent");
    return Response.json(
      { error: "The form isn't set up yet. Please email directly." },
      { status: 503 },
    );
  }

  const html = `
    <h2>New booking enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Date:</strong> ${escapeHtml(date || "Not given")}</p>
    <p><strong>About the night:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      reply_to: email,
      subject: `Booking enquiry from ${name.slice(0, 60)}`,
      html,
    }),
  });

  // Metadata only. No names, emails or message text in the logs.
  console.log(`[contact] resend status=${res.status} messageLength=${message.length} hasDate=${Boolean(date)}`);

  if (!res.ok) {
    return Response.json({ error: "Couldn't send right now. Please email directly." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
