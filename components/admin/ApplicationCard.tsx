"use client";

import { useOptimistic, useState, useTransition } from "react";
import { changeStatus, removeApplication, saveNote } from "@/app/admin/actions";
import { Icon } from "@/components/Icon";
import { formatGsm, STATUSES, type Application, type Status } from "@/lib/applications";
import { whatsappLink } from "@/lib/site";

export function ApplicationCard({ item, date }: { item: Application; date: string }) {
  const [pending, startTransition] = useTransition();
  const [status, setOptimisticStatus] = useOptimistic(item.status);
  const [note, setNote] = useState(item.internalNote);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  function run(work: () => Promise<void>) {
    setError("");
    startTransition(async () => {
      try {
        await work();
      } catch {
        setError("İşlem kaydedilemedi. Sayfayı yenileyip yeniden deneyin.");
      }
    });
  }

  function onStatus(next: Status) {
    run(async () => {
      setOptimisticStatus(next);
      await changeStatus(item.id, next);
    });
  }

  const dirty = note.trim() !== item.internalNote;

  return (
    <article className="ad-card" aria-busy={pending}>
      <div className="ad-top">
        <div>
          <h2>{item.fullName}</h2>
          <p>
            {item.category} · <time dateTime={new Date(item.createdAt).toISOString()}>{date}</time>
          </p>
        </div>
        <label>
          <span className="ad-sr">Durum</span>
          <select className="ad-status" data-status={status} value={status} onChange={(event) => onStatus(event.target.value as Status)}>
            {STATUSES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <dl>
        <div>
          <dt>GSM</dt>
          <dd>{formatGsm(item.phone)}</dd>
        </div>
        <div>
          <dt>Adres</dt>
          <dd>{item.address}</dd>
        </div>
        {item.note && (
          <div>
            <dt>Not</dt>
            <dd className="ad-pre">{item.note}</dd>
          </div>
        )}
      </dl>
      <label className="ad-note">
        İç not
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={4000}
          rows={2}
          placeholder="Yalnızca siz görürsünüz"
        />
      </label>
      {error && (
        <p className="formerr" role="alert">
          {error}
        </p>
      )}
      <div className="ad-actions">
        <a
          className="b p"
          href={whatsappLink(`Merhaba ${item.fullName}, DOKUN ön başvurunuz için yazıyorum.`, item.phone)}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="wa" />
          WhatsApp&apos;tan Yaz
        </a>
        <a className="b s" href={`tel:+${item.phone}`}>
          <Icon name="ph" />
          Telefonla Ara
        </a>
        {dirty && (
          <button type="button" className="b s" disabled={pending} onClick={() => run(() => saveNote(item.id, note))}>
            Notu Kaydet
          </button>
        )}
        {confirming ? (
          <span className="ad-confirm">
            Kalıcı olarak silinsin mi?
            <button type="button" className="ad-del" disabled={pending} onClick={() => run(() => removeApplication(item.id))}>
              Evet, sil
            </button>
            <button type="button" className="ad-text" onClick={() => setConfirming(false)}>
              Vazgeç
            </button>
          </span>
        ) : (
          <button type="button" className="ad-text ad-right" onClick={() => setConfirming(true)}>
            Sil
          </button>
        )}
      </div>
    </article>
  );
}
