"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { hotelContact } from "@/config/hotelProfile";
import { baghdadToday, inquiries, readInquiry, type EventKind, type InquiryErrors, type InquiryField } from "@/config/events";
import type { Messages } from "@/i18n";
import { WeddingMark } from "./WeddingMark";

type Labels = Messages["weddingPage"]["form"] | Messages["meetingPage"]["form"];

export function EventInquiryForm({ kind, labels }: { kind: EventKind; labels: Labels }) {
  const { id, fields, eventTypes, venueOptions } = inquiries[kind];
  const fieldLabels: Partial<Record<InquiryField, string>> = labels.fields;
  const errorLabels: Partial<Record<NonNullable<InquiryErrors[InquiryField]>, string>> = labels.errors;
  const typeLabels: Record<string, string> = labels.types;
  const venues: Record<string, string> = "venues" in labels ? labels.venues : {};
  const [eventType, setEventType] = useState("");
  const [today, setToday] = useState<string>();
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [draftReady, setDraftReady] = useState(false);
  const prepared = useRef(false);

  useEffect(() => {
    const refresh = () => setToday(baghdadToday());
    const frame = window.requestAnimationFrame(refresh);
    const interval = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  function editForm(event: FormEvent<HTMLFormElement>) {
    const input = event.target as HTMLInputElement;
    setErrors((previous) => previous[input.name as InquiryField] ? { ...previous, [input.name]: undefined } : previous);
    if (prepared.current) {
      prepared.current = false;
      setDraftReady(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (prepared.current) return;
    const form = event.currentTarget;
    const inquiry = readInquiry(new FormData(form), kind, baghdadToday());
    setErrors(inquiry.errors);
    const first = fields.find(({ name }) => inquiry.errors[name]);
    if (first) {
      (form.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }

    const body = inquiry.entries.map(([field, value]) => {
      const translated = field === "eventType" ? typeLabels[value] : field === "venue" ? venues[value] : value;
      return `${fieldLabels[field]}: ${translated}`;
    }).join("\r\n");
    prepared.current = true;
    setDraftReady(true);
    window.location.href = `mailto:${hotelContact.email}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="wedding-inquiry" id={id} aria-labelledby={`${id}-title`}>
      <header className="wedding-inquiry__heading">
        <WeddingMark />
        <h2 id={`${id}-title`}>{labels.heading}</h2>
        <p>{labels.description}</p>
        <address className="wedding-contact" aria-label={labels.contact}>
          {hotelContact.phones.map(({ label, dial }) => <a key={dial} href={`tel:${dial}`}><bdi>{label}</bdi></a>)}
          <a href={`mailto:${hotelContact.email}`}><bdi>{hotelContact.email}</bdi></a>
        </address>
      </header>
      <form className="wedding-form" method="post" aria-describedby={`${id}-delivery`} noValidate onSubmit={submit} onChange={editForm}>
        {fields.map(({ name, required, autoComplete, maxLength }) => {
          if (name === "other" && eventType !== "other") return null;
          const error = errors[name];
          const inputId = `${id}-${name}`;
          const props = {
            id: inputId, name, required,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${inputId}-error` : undefined,
          };
          let input;
          if (name === "eventType") {
            input = (
              <select {...props} value={eventType} onChange={(event) => setEventType(event.target.value)}>
                <option value="">{labels.selectEvent}</option>
                {eventTypes.map((type) => <option key={type} value={type}>{typeLabels[type]}</option>)}
              </select>
            );
          } else if (name === "venue" && "selectVenue" in labels) {
            input = (
              <select {...props} defaultValue="">
                <option value="">{labels.selectVenue}</option>
                {venueOptions?.map((venue) => <option key={venue} value={venue}>{venues[venue]}</option>)}
              </select>
            );
          } else if (name === "details") {
            input = <textarea {...props} rows={5} maxLength={maxLength} />;
          } else if (name === "date") {
            input = <input {...props} type="date" min={today} onFocus={() => setToday(baghdadToday())} />;
          } else {
            input = <input {...props} type={name === "phone" ? "tel" : name === "email" ? "email" : "text"}
              dir={name === "phone" || name === "email" ? "ltr" : undefined}
              inputMode={name === "guests" ? "numeric" : undefined} autoComplete={autoComplete} maxLength={maxLength} />;
          }
          const wide = name === "details" || name === "other" || name === "fullName";
          return (
            <div className={wide ? "wedding-form__field wedding-form__field--wide" : "wedding-form__field"} key={name}>
              <label htmlFor={inputId}>{fieldLabels[name]}</label>
              {input}
              {error && <p className="wedding-form__error" id={`${inputId}-error`}>{errorLabels[error]}</p>}
            </div>
          );
        })}
        <div className="wedding-form__actions">
          <p id={`${id}-delivery`}>{labels.delivery}</p>
          <p>{labels.confirmation}</p>
          <SignatureButton variant="gold" size="lg" type="submit" disabled={draftReady}>{labels.submit}</SignatureButton>
          <p role="status">{draftReady ? labels.draftReady : ""}</p>
        </div>
      </form>
    </section>
  );
}
