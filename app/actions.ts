"use server";

import { after } from "next/server";
import { parseApplication, readForm, type FormErrors, type FormValues } from "@/lib/applications";
import { createApplication, isRateLimited, recordRateEvent } from "@/lib/db";
import { notifyNewApplication } from "@/lib/mail";
import { clientKey } from "@/lib/request";

export type SubmitState =
  | { status: "idle" }
  | { status: "ok"; name: string }
  | { status: "invalid"; values: FormValues; errors: FormErrors }
  | { status: "failed"; values: FormValues; message: string };

export async function submitApplication(_previous: SubmitState, formData: FormData): Promise<SubmitState> {
  const values = readForm(formData);
  const parsed = parseApplication(values);
  if ("errors" in parsed) return { status: "invalid", values, errors: parsed.errors };

  const failed = (message: string): SubmitState => ({ status: "failed", values, message });
  // İnsanların görmediği alan. Bot doldurur; yanlış alarmda kişi WhatsApp'a yönlenir.
  if (formData.get("dokun_kontrol")) return failed("Başvurunuzu gönderemedik.");

  try {
    const key = await clientKey("basvuru");
    // Mobil operatörlerde çok kişi aynı IP'yi paylaşır; sınır bu yüzden geniş.
    if (await isRateLimited(key, 20, 60)) return failed("Kısa sürede çok fazla başvuru geldi.");
    await createApplication(parsed.data);
    await recordRateEvent(key).catch((error) => console.error("[basvuru] sınır kaydı yazılamadı", error));
  } catch (error) {
    console.error("[basvuru] kaydedilemedi", error);
    return failed("Şu anda başvurunuzu kaydedemedik.");
  }

  after(() => notifyNewApplication(parsed.data));
  return { status: "ok", name: parsed.data.fullName };
}
