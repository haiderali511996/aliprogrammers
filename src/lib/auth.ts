import "server-only";
import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "ap_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

export const adminConfigured = () => (process.env.ADMIN_PASSWORD ?? "").length >= 8;

const key = () =>
  createHash("sha256").update(`${process.env.ADMIN_PASSWORD ?? ""}|${process.env.ADMIN_SECRET ?? ""}|ap-admin`).digest();

const sign = (payload: string) => createHmac("sha256", key()).update(payload).digest("hex");

function equal(a: string, b: string) {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

export function passwordMatches(input: string) {
  return adminConfigured() && equal(input, process.env.ADMIN_PASSWORD ?? "");
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.ADMIN_INSECURE_COOKIE !== "1",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  // Read the request first: this keeps every admin page rendered per request,
  // never prerendered at build time (when no password or cookie exists).
  const raw = (await cookies()).get(COOKIE)?.value ?? "";
  if (!adminConfigured()) return false;
  const [exp, sig] = raw.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  await io(); // the clock is read per request, never captured in a prerender
  if (Number(exp) < Date.now() / 1000) return false;
  return equal(sig, sign(exp));
}

/** Call at the top of every admin page and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

// Simple brute-force brake: at most 8 failed logins per 10 minutes for the whole server.
const fails: number[] = [];
export function loginLocked() {
  const now = Date.now();
  while (fails.length && now - fails[0] > 10 * 60_000) fails.shift();
  return fails.length >= 8;
}
export const recordFail = () => fails.push(Date.now());
