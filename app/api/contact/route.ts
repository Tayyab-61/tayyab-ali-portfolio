import { NextResponse } from "next/server";
import { rateLimited, saveContactEnquiry } from "@/lib/storage";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`contact:${ip}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many enquiries from this connection. Please WhatsApp or email me directly." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 100)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const company = clean(body.company, 120);
  const service = clean(body.service, 80);
  const budget = clean(body.budget, 60);
  const timeline = clean(body.timeline, 60);
  const message = clean(body.message, 4000);

  if (!name || !email || !service || message.length < 20) {
    return NextResponse.json(
      { error: "Please fill in your name, email, service and a short project description (20+ characters)." },
      { status: 400 }
    );
  }
  if (!emailRe.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const enquiry = await saveContactEnquiry({
    name,
    email,
    company: company || undefined,
    service,
    budget: budget || undefined,
    timeline: timeline || undefined,
    message,
  });

  let emailed = false;
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const to = process.env.CONTACT_TO_EMAIL || site.email;
      const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `New portfolio enquiry: ${service} from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            company ? `Company: ${company}` : null,
            `Service: ${service}`,
            budget ? `Budget: ${budget}` : null,
            timeline ? `Timeline: ${timeline}` : null,
            "",
            message,
            "",
            `Enquiry ID: ${enquiry.id}`,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }

  return NextResponse.json({
    ok: true,
    id: enquiry.id,
    emailed,
    note: emailed
      ? "Enquiry stored and emailed."
      : "Enquiry stored. Set RESEND_API_KEY to also receive enquiries by email.",
  });
}
