import { hotelBookingUrl } from "@/config/booking";
import { SignatureButton } from "./SignatureButton";

export function BookNowButton({ label, shortLabel }: { label: string; shortLabel: string }) {
  return (
    <SignatureButton variant="gold" size="sm" aria-label={label} href={hotelBookingUrl}>
      <span className="book-button__full">{label}</span>
      <span className="book-button__short">{shortLabel}</span>
    </SignatureButton>
  );
}
