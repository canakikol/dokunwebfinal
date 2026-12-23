import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "dokun-site-admin";
const MAX_AGE = 60 * 60 * 24 * 7;

function config() {
  const { ADMIN_USERNAME: username, ADMIN_PASSWORD: password, SESSION_SECRET: secret } = process.env;
  if (!username || !password || !secret || secret.length < 32) return null;
  // Şifre anahtara dahildir: şifre değişince açık oturumlar kapanır.
  return { username, password, key: createHash("sha256").update(`${secret}\n${username}\n${password}`).digest() };
}

export function isAdminConfigured() {
  return config() !== null;
}

function same(a: string, b: string) {
  const digest = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(a), digest(b));
}

export function checkCredentials(username: string, password: string) {
  const current = config();
  if (!current) return false;
  const userOk = same(username, current.username);
  const passwordOk = same(password, current.password);
  return userOk && passwordOk;
}

export async function createSession() {
  const current = config();
  if (!current) throw new Error("Yönetici bilgileri tanımlı değil.");
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(current.key);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function deleteSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function hasSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  const current = config();
  if (!token || !current) return false;
  try {
    await jwtVerify(token, current.key, { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

/** Yönetim sayfaları ve her yönetim işlemi bununla başlar. */
export async function requireAdmin() {
  if (!(await hasSession())) redirect("/admin/giris");
}
