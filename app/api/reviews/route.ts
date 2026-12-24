import { NextResponse } from "next/server";
import { listApprovedReviews, rateLimited, saveReview } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function GET() {
  const reviews = await listApprovedReviews();
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;
  return NextResponse.json({ reviews, count: reviews.length, average });
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`reviews:${ip}`, 3, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many reviews from this connection. Please try again later." },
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
    return NextResponse.json({ ok: true, status: "pending" });
  }

  const name = clean(body.name, 80);
  const company = clean(body.company, 100);
  const service = clean(body.service, 80);
  const text = clean(body.text, 1500);
  const email = clean(body.email, 150);
  const rating = Number(body.rating);

  if (!name || !service || text.length < 20) {
    return NextResponse.json(
      { error: "Please add your name, the service and a review of at least 20 characters." },
      { status: 400 }
    );
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please choose a rating from 1 to 5 stars." }, { status: 400 });
  }
  if (email && !emailRe.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email, or leave it empty." }, { status: 400 });
  }
  if ((text.match(/https?:\/\//g) || []).length > 1) {
    return NextResponse.json({ error: "Please remove links from your review." }, { status: 400 });
  }

  const review = await saveReview({
    name,
    company: company || undefined,
    service,
    rating,
    text,
    email: email || undefined,
  });

  return NextResponse.json({ ok: true, id: review.id, status: "pending" });
}
