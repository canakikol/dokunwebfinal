"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { STATUSES } from "@/lib/applications";
import { deleteApplication, isRateLimited, recordRateEvent, setInternalNote, setStatus } from "@/lib/db";
import { clientKey } from "@/lib/request";
import { checkCredentials, createSession, deleteSession, requireAdmin } from "@/lib/session";

const uuid = z.uuid();
const statusSchema = z.enum(STATUSES);
const noteSchema = z.string().trim().max(4000);

export async function login(_previous: string | null, formData: FormData): Promise<string | null> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  try {
    const key = await clientKey("giris");
    if (await isRateLimited(key, 8, 15)) return "Çok fazla hatalı deneme yapıldı. 15 dakika sonra yeniden deneyin.";
    if (!checkCredentials(username, password)) {
      await recordRateEvent(key);
      return "Kullanıcı adı ya da şifre hatalı.";
    }
  } catch (error) {
    console.error("[admin] giriş denetlenemedi", error);
    return "Veritabanına ulaşılamadı. Biraz sonra yeniden deneyin.";
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/giris");
}

export async function changeStatus(id: string, status: string) {
  await requireAdmin();
  await setStatus(uuid.parse(id), statusSchema.parse(status));
  refresh();
}

export async function saveNote(id: string, note: string) {
  await requireAdmin();
  await setInternalNote(uuid.parse(id), noteSchema.parse(note));
  refresh();
}

export async function removeApplication(id: string) {
  await requireAdmin();
  await deleteApplication(uuid.parse(id));
  refresh();
}
