// Vercel function served at /api/contact. Packaged by scripts/security.mjs.
// Sends the message to CONTACT_TO only, with Reply-To set to the visitor, so a
// visitor can never make the site email an arbitrary address.
const LIMIT = { windowMs: 60 * 60 * 1000, max: 5 };
const hits = new Map();
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const MIN_FILL_MS = 2500;

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readJson(req, maxBytes = 16 * 1024) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes)
      throw Object.assign(Error("too large"), { status: 413 });
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

const clean = (v, max) =>
  typeof v === "string"
    ? v
        .replace(/[\r\n\t]+/g, " ")
        .trim()
        .slice(0, max)
    : "";

function limited(ip, now) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT.max;
}

async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Method not allowed" });
  }
  const origin = req.headers.origin;
  if (origin && new URL(origin).host !== req.headers.host)
    return send(res, 403, { error: "Forbidden" });

  let data;
  try {
    data = await readJson(req);
  } catch (e) {
    return send(res, e.status ?? 400, { error: "Invalid request" });
  }

  // Bots fill the hidden field or submit instantly: pretend success, send nothing.
  if (clean(data.company, 200) || Number(data.elapsed) < MIN_FILL_MS)
    return send(res, 200, { ok: true });

  if (data.kind === "feedback") return feedback(req, res, data);
  if (data.kind === "gems-offer") return gemsOffer(req, res, data);

  const firstName = clean(data.firstName, 80);
  const lastName = clean(data.lastName, 80);
  const email = clean(data.email, 254);
  const about =
    typeof data.about === "string" ? data.about.trim().slice(0, 1500) : "";
  if (!firstName || !EMAIL.test(email) || about.length < 2)
    return send(res, 400, { error: "Please fill in the required fields." });

  const website = typeof data.website === "string" ? data.website.trim() : "";
  if (website) {
    try {
      const parsed = new URL(website);
      if (
        website.length > 500 ||
        !["https:", "http:"].includes(parsed.protocol) ||
        parsed.username ||
        parsed.password ||
        /[\r\n]/.test(website)
      )
        throw Error("Invalid website");
    } catch {
      return send(res, 400, {
        error:
          "Please enter a full http:// or https:// website URL, or leave it blank.",
      });
    }
  }

  const ip = String(req.headers["x-forwarded-for"] ?? "")
    .split(",")[0]
    .trim();
  if (limited(ip || "unknown", Date.now()))
    return send(res, 429, {
      error: "Too many messages. Please try again later.",
    });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM)
    return send(res, 500, { error: "Contact form is not configured." });

  const name = [firstName, lastName].filter(Boolean).join(" ");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: email,
      subject: `${name} via petarclicks.com`,
      text: `${name} <${email}>\n\nDesired outcome\n${about}\n\nWebsite: ${website || "Not provided"}\n\n— Sent from the contact form on petarclicks.com. Reply to this email to answer ${firstName}.`,
    }),
  });
  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return send(res, 502, { error: "Couldn’t send right now." });
  }
  return send(res, 200, { ok: true });
}

// From the Gems learner guide: no name or email from the learner. The subject
// is fixed apart from the Hone contact, and the follow-up runs through Hone.
async function gemsOffer(req, res, data) {
  const problem =
    typeof data.problem === "string" ? data.problem.trim().slice(0, 1500) : "";
  const honeContact = clean(data.honeContact, 120);
  if (problem.length < 2 || honeContact.length < 2)
    return send(res, 400, { error: "Please fill in both fields." });
  const ip = String(req.headers["x-forwarded-for"] ?? "")
    .split(",")[0]
    .trim();
  if (limited(ip || "unknown", Date.now()))
    return send(res, 429, {
      error: "Too many messages. Please try again later.",
    });
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM)
    return send(res, 500, { error: "Contact form is not configured." });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      subject: `[Gems masterclass] Request via Hone contact: ${honeContact}`,
      text: `Problem to solve\n${problem}\n\nHone contact: ${honeContact}\n\n— Sent from the Gems masterclass learner guide. There is no reply address: follow up through Hone.`,
    }),
  });
  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return send(res, 502, { error: "Couldn't send right now." });
  }
  return send(res, 200, { ok: true });
}

async function feedback(req, res, data) {
  const message =
    typeof data.message === "string" ? data.message.trim().slice(0, 2000) : "";
  const who = clean(data.who, 200);
  if (message.length < 2)
    return send(res, 400, { error: "Please write a little feedback first." });
  const ip = String(req.headers["x-forwarded-for"] ?? "")
    .split(",")[0]
    .trim();
  if (limited(ip || "unknown", Date.now()))
    return send(res, 429, {
      error: "Too many messages. Please try again later.",
    });
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM)
    return send(res, 500, { error: "Feedback is not configured." });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      subject: "Site feedback via petarclicks.com",
      text: `${message}\n\nFrom: ${who || "Anonymous"}\n\n— Sent from the feedback form on petarclicks.com.`,
    }),
  });
  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return send(res, 502, { error: "Couldn’t send right now." });
  }
  return send(res, 200, { ok: true });
}

module.exports = handler;
