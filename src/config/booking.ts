import { hotelContact } from "@/config/hotelProfile";
import { localizedPath, type Language } from "@/i18n/routing";

export const bookingPath = "/booking";

export function roomBookingHref(language: Language, room?: string) {
  const path = localizedPath(language, bookingPath);
  return room ? `${path}?room=${encodeURIComponent(room)}` : path;
}

export function bookingWhatsAppHref(message: string) {
  const number = hotelContact.phones[0].dial.slice(1);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
