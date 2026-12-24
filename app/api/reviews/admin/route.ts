import { NextResponse } from "next/server";
import { listAllReviews, moderateReview } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false;
  return request.headers.get("x-admin-token") === token;
}

/** List all reviews including pending. Requires x-admin-token header. */
export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const reviews = await listAllReviews();
  return NextResponse.json({ reviews });
}

/** Approve or reject a review: { id, action: "approve" | "reject" } */
export async function POST(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;
  if (!id || (action !== "approve" && action !== "reject")) {
    return NextResponse.json(
      { error: 'Send { "id": "...", "action": "approve" | "reject" }.' },
      { status: 400 }
    );
  }
  const review = await moderateReview(id, action);
  if (!review) {
    return NextResponse.json({ error: "Review not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, review });
}
