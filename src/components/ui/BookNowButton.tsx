import { roomBookingHref } from "@/config/booking";
import type { Language } from "@/i18n/routing";
import { SignatureButton } from "./SignatureButton";

export function BookNowButton({ label, shortLabel, language }: { label: string; shortLabel: string; language: Language }) {
  return (
    <SignatureButton variant="gold" size="sm" aria-label={label} href={roomBookingHref(language)}>
      <span className="book-button__full">{label}</span>
      <span className="book-button__short">{shortLabel}</span>
    </SignatureButton>
  );
}
