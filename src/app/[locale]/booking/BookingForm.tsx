"use client";

import { useState, type FormEvent } from "react";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { bookingWhatsAppHref } from "@/config/booking";
import { baghdadToday } from "@/config/events";
import type { Messages } from "@/i18n";

type Labels = Messages["bookingPage"];
type Field = "name" | "checkIn" | "checkOut";

export function BookingForm({ labels, options, initialRoom }: {
  labels: Labels;
  options: { id: string; name: string }[];
  initialRoom?: string;
}) {
  const [error, setError] = useState<{ field: Field; message: string }>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim().replace(/\s+/g, " ");
    const checkIn = String(data.get("checkIn") ?? "");
    const checkOut = String(data.get("checkOut") ?? "");
    const room = options.find(({ id }) => id === data.get("room"));
    const guests = String(data.get("guests") ?? "");
    let invalid: { field: Field; message: string } | undefined;

    if (!name) invalid = { field: "name", message: labels.errors.name };
    else if (checkIn < baghdadToday()) invalid = { field: "checkIn", message: labels.errors.checkIn };
    else if (checkOut <= checkIn) invalid = { field: "checkOut", message: labels.errors.checkOut };

    setError(invalid);
    if (invalid) {
      (form.elements.namedItem(invalid.field) as HTMLInputElement | null)?.focus();
      return;
    }
    if (!room) return;

    const fields = labels.fields;
    const message = [
      labels.messageHeading,
      `${fields.name}: ${name}`,
      `${fields.room}: ${room.name}`,
      `${fields.checkIn}: ${checkIn}`,
      `${fields.checkOut}: ${checkOut}`,
      `${fields.guests}: ${guests}`,
    ].join("\n");
    window.location.assign(bookingWhatsAppHref(message));
  }

  function inputError(field: Field) {
    return {
      "aria-invalid": error?.field === field || undefined,
      "aria-describedby": error?.field === field ? "booking-error" : undefined,
    };
  }

  return (
    <form className="booking-form" method="post" onSubmit={submit} onChange={() => error && setError(undefined)} aria-describedby="booking-intro">
      <label>
        <span>{labels.fields.name}</span>
        <input name="name" autoComplete="name" maxLength={100} required {...inputError("name")} />
      </label>
      <label>
        <span>{labels.fields.room}</span>
        <select name="room" defaultValue={initialRoom ?? ""} required>
          <option value="" disabled>{labels.selectRoom}</option>
          {options.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <label>
        <span>{labels.fields.checkIn}</span>
        <input name="checkIn" type="date" dir="ltr" required {...inputError("checkIn")} />
      </label>
      <label>
        <span>{labels.fields.checkOut}</span>
        <input name="checkOut" type="date" dir="ltr" required {...inputError("checkOut")} />
      </label>
      <label>
        <span>{labels.fields.guests}</span>
        <input name="guests" type="number" inputMode="numeric" min={1} step={1} defaultValue={1} required />
      </label>
      {error && <p className="booking-form__error" id="booking-error" role="alert">{error.message}</p>}
      <div className="booking-form__actions">
        <SignatureButton variant="gold" size="md" type="submit">{labels.submit}</SignatureButton>
      </div>
    </form>
  );
}
