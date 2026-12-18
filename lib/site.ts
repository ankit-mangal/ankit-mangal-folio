import { profile } from "@/app/data/profile";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

export function yearsOfExperience(now = new Date()): number {
  const start = new Date(profile.careerStart);
  const ms = now.getTime() - start.getTime();
  return Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000));
}
