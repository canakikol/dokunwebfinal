"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { submitApplication, type SubmitState } from "@/app/actions";
import { Icon } from "@/components/Icon";
import { CATEGORIES, type FormErrors } from "@/lib/applications";
import { LINKS, whatsappLink } from "@/lib/site";

const INITIAL: SubmitState = { status: "idle" };

function extractTrDigits(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0090")) digits = digits.slice(4);
  else if (digits.startsWith("90") && digits.length > 10) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function formatTrPhone(digits: string): string {
  const p1 = digits.slice(0, 3);
  const p2 = digits.slice(3, 6);
  const p3 = digits.slice(6, 8);
  const p4 = digits.slice(8, 10);
  return [p1, p2, p3, p4].filter(Boolean).join(" ");
}

function validatePhoneDigits(digits: string): string | undefined {
  if (!digits) return "GSM numaranızı yazın (+90 5XX XXX XX XX).";
  if (!digits.startsWith("5")) return "Cep numarası 5 ile başlamalıdır (+90 5XX XXX XX XX).";
  if (digits.length < 10) return `Eksik numara girdiniz (${digits.length}/10 hane). +90 sonrası 10 hane olmalıdır.`;
  return undefined;
}

export function ApplicationForm() {
  const [state, action, pending] = useActionState(submitApplication, INITIAL);
  const form = useRef<HTMLFormElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const success = useRef<HTMLDivElement>(null);

  const serverErrors: FormErrors = state.status === "invalid" ? state.errors : {};
  const values = "values" in state ? state.values : undefined;

  const [phoneDigits, setPhoneDigits] = useState(() => extractTrDigits(values?.phone ?? ""));
  const [phoneTouched, setPhoneTouched] = useState(false);

  const clientPhoneError =
    phoneTouched || (phoneDigits.length > 0 && !phoneDigits.startsWith("5"))
      ? validatePhoneDigits(phoneDigits)
      : undefined;
  const errors: FormErrors = {
    ...serverErrors,
    phone: clientPhoneError ?? serverErrors.phone,
  };

  useEffect(() => {
    if (state.status === "ok") success.current?.focus();
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  if (state.status === "ok") {
    return (
      <div className="ok" ref={success} tabIndex={-1} role="status">
        <h3>Başvurunuz alındı.</h3>
        <p>Teşekkürler {state.name}. Ekibimiz sizi arayacak. Hemen görüşmek isterseniz WhatsApp&apos;tan yazabilirsiniz.</p>
        <a
          className="b p"
          href={whatsappLink(`Merhaba, ben ${state.name}. Siteden ön başvuru yaptım, bilgi almak istiyorum.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="wa" />
          WhatsApp&apos;tan Yaz
        </a>
      </div>
    );
  }

  function onPhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const next = extractTrDigits(event.target.value);
    setPhoneDigits(next);
    if (next.length === 10 && next.startsWith("5")) setPhoneTouched(false);
  }

  function onPhoneBlur() {
    setPhoneTouched(true);
  }

  // JavaScript açıkken elle gönderilir; böylece React, hata sonrasında alanları sıfırlamaz.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phoneErr = validatePhoneDigits(phoneDigits);
    if (phoneErr) {
      setPhoneTouched(true);
      phoneInput.current?.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    data.set("phone", `+90${phoneDigits}`);
    startTransition(() => action(data));
  }

  const field = (name: keyof FormErrors) => ({
    name,
    defaultValue: values?.[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `hata-${name}` : undefined,
  });
  const error = (name: keyof FormErrors) =>
    errors[name] && (
      <span className="err" id={`hata-${name}`} role="alert">
        {errors[name]}
      </span>
    );

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate>
      <div className="two">
        <label>
          İsim Soyisim
          <input {...field("fullName")} autoComplete="name" maxLength={120} required />
          {error("fullName")}
        </label>
        <label>
          GSM No
          <span className="phone-field" data-invalid={errors.phone ? "true" : undefined}>
            <span className="phone-prefix" aria-hidden="true">
              +90
            </span>
            <input
              ref={phoneInput}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="5XX XXX XX XX"
              value={formatTrPhone(phoneDigits)}
              onChange={onPhoneChange}
              onBlur={onPhoneBlur}
              maxLength={13}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "hata-phone" : undefined}
              required
            />
            <input type="hidden" name="phone" value={phoneDigits ? `+90${phoneDigits}` : ""} />
          </span>
          {error("phone")}
        </label>
      </div>
      <label>
        İşletme Kategorisi
        <select {...field("category")} defaultValue={values?.category ?? ""} required>
          <option value="">Seçin</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        {error("category")}
      </label>
      <label>
        Adres
        <input {...field("address")} autoComplete="street-address" placeholder="Şehir, ilçe, açık adres" maxLength={400} required />
        {error("address")}
      </label>
      <label>
        <span>
          Not <i>(isteğe bağlı)</i>
        </span>
        <textarea {...field("note")} maxLength={2000} />
        {error("note")}
      </label>
      <div className="hp" aria-hidden="true">
        <input name="dokun_kontrol" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "failed" && (
        <p className="formerr" role="alert">
          {state.message} Bilgileriniz formda duruyor, biraz sonra yeniden deneyin ya da{" "}
          <a href={whatsappLink("Merhaba, DOKUN için ön başvuru yapmak istiyorum.")} target="_blank" rel="noopener noreferrer">
            WhatsApp&apos;tan yazın
          </a>
          .
        </p>
      )}
      <p className="legal">
        Bilgileriniz yalnızca başvurunuzu değerlendirmek ve size ulaşmak için işlenir.{" "}
        <a href={LINKS.privacy} target="_blank" rel="noopener noreferrer">
          KVKK Aydınlatma Metni ve Gizlilik
        </a>
      </p>
      <button className="b p" disabled={pending}>
        {pending ? "Gönderiliyor…" : "Ön Başvuruyu Gönder"}
      </button>
    </form>
  );
}
