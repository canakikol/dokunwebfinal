import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";

/** İstek sınırı için kullanılır. IP adresi açık halde saklanmaz. */
export async function clientKey(scope: string) {
  const list = await headers();
  const ip = list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "bilinmiyor";
  return `${scope}:${createHash("sha256")
    .update(`${process.env.SESSION_SECRET ?? ""}${ip}`)
    .digest("hex")
    .slice(0, 32)}`;
}
