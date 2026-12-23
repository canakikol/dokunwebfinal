"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { submitApplication, type SubmitState } from "@/app/actions";
import { Icon } from "@/components/Icon";
import { CATEGORIES, type FormErrors } from "@/lib/applications";
import { LINKS, whatsappLink } from "@/lib/site";

const INITIAL: SubmitState = { status: "idle" };

export function ApplicationForm() {
  const [state, action, pending] = useActionState(submitApplication, INITIAL);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);

  const errors: FormErrors = state.status === "invalid" ? state.errors : {};
  const values = "values" in state ? state.values : undefined;

  useEffect(() => {
    if (state.status === "ok") success.current?.focus();
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  if (state.status === "ok") {
    return (
      <div className="ok" ref={success} tabIndex={-1} role="status">
        <h3>Başvurunuz alındı.</h3>
        <p>Teşekkürler {state.name}. Ekibimiz sizi arayacak. Hemen görüşmek isterseniz WhatsApp&apos;tan yazabilirsiniz.</p>
        <a className="b p" href={whatsappLink(`Merhaba, ben ${state.name}. Siteden ön başvuru yaptım, bilgi almak istiyorum.`)}>
          <Icon name="wa" />
          WhatsApp&apos;tan Yaz
        </a>
      </div>
    );
  }

  // JavaScript açıkken elle gönderilir; böylece React, hata sonrasında alanları sıfırlamaz.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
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
      <span className="err" id={`hata-${name}`}>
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
          <input {...field("phone")} type="tel" autoComplete="tel" placeholder="05XX XXX XX XX" maxLength={25} required />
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
          <a href={whatsappLink("Merhaba, DOKUN için ön başvuru yapmak istiyorum.")}>WhatsApp&apos;tan yazın</a>.
        </p>
      )}
      <button className="b p" disabled={pending}>
        {pending ? "Gönderiliyor…" : "Ön Başvuruyu Gönder"}
      </button>
      <p className="legal">
        Bilgileriniz yalnızca başvurunuzu değerlendirmek ve size ulaşmak için kullanılır. <a href={LINKS.privacy}>KVKK ve Gizlilik</a>
      </p>
    </form>
  );
}
