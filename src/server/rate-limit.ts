import "server-only";
import { headers } from "next/headers";

const hits = new Map<string, number[]>();

const client = async (bucket: string) => {
  const h = await headers();
  return `${bucket}:${h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown"}`;
};

/** Has this visitor used up the bucket? Records nothing. */
export async function blocked(bucket: string, max = 5, windowMs = 10 * 60_000): Promise<boolean> {
  const key = await client(bucket);
  const now = Date.now();
  return (hits.get(key) ?? []).filter((t) => now - t < windowMs).length >= max;
}

/** In-memory sliding window (V1; Upstash in V2). Per server instance, which is fine for a lead form. */
export async function limited(bucket: string, max = 5, windowMs = 10 * 60_000): Promise<boolean> {
  const key = await client(bucket);
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  return false;
}
