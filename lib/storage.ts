import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

/**
 * Storage layer.
 *
 * Development/default storage is JSON files under data/.
 * IMPORTANT: serverless hosts such as Vercel have an ephemeral filesystem,
 * so for production move this layer to Supabase / Neon / Postgres.
 * Everything else in the app talks to the functions below only,
 * so swapping storage means changing this one file.
 */

const dataDir = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(dataDir, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, value: unknown): Promise<void> {
  await fs.mkdir(dataDir, { recursive: true });
  const target = path.join(dataDir, file);
  const tmp = `${target}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, target);
}

export type ContactEnquiry = {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  createdAt: string;
};

export async function saveContactEnquiry(
  input: Omit<ContactEnquiry, "id" | "createdAt">
): Promise<ContactEnquiry> {
  const all = await readJson<ContactEnquiry[]>("contact.json", []);
  const enquiry: ContactEnquiry = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  all.push(enquiry);
  await writeJson("contact.json", all);
  return enquiry;
}

export type Review = {
  id: string;
  name: string;
  company?: string;
  service: string;
  rating: number;
  text: string;
  email?: string; // stored for verification only, never displayed
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export async function listApprovedReviews(): Promise<Review[]> {
  const all = await readJson<Review[]>("reviews.json", []);
  return all
    .filter((r) => r.status === "approved")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(({ email, ...rest }) => rest as Review);
}

export async function listAllReviews(): Promise<Review[]> {
  const all = await readJson<Review[]>("reviews.json", []);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveReview(
  input: Omit<Review, "id" | "createdAt" | "status">
): Promise<Review> {
  const all = await readJson<Review[]>("reviews.json", []);
  const review: Review = {
    ...input,
    id: randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  all.push(review);
  await writeJson("reviews.json", all);
  return review;
}

export async function moderateReview(
  id: string,
  action: "approve" | "reject"
): Promise<Review | null> {
  const all = await readJson<Review[]>("reviews.json", []);
  const review = all.find((r) => r.id === id);
  if (!review) return null;
  review.status = action === "approve" ? "approved" : "rejected";
  await writeJson("reviews.json", all);
  return review;
}

/** Simple in-memory rate limit, per key. Resets on server restart. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}
