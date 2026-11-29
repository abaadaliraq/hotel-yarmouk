import { hotelBookingUrl } from "@/config/booking";
import { versionedPublicImage } from "@/config/publicImages";
import { messages, type Messages } from "@/i18n";
import type { Language } from "@/i18n/routing";

type RoomMessages = Messages["rooms"];
type RoomSlug = keyof RoomMessages["types"];
type Amenity = keyof RoomMessages["amenities"];

type RoomRecord = {
  slug: RoomSlug;
  sizeSqM?: number;
  bedType: keyof RoomMessages["beds"];
  bedrooms?: number;
  livingRooms?: number;
  guestCapacity?: number;
  amenities: readonly Amenity[];
  virtualTourUrl?: `https://my.matterport.com/${string}`;
  bookingUrl?: string;
  galleryImages?: readonly `/images/rooms/${string}`[];
};

const suiteAmenities = ["privateBathroom", "minibar", "teaCoffee"] as const;
const twinAndDeluxeAmenities = ["seatingArea", "privateBathroom", "minibar", "safe", "teaCoffee"] as const;

export const rooms: readonly RoomRecord[] = [
  {
    slug: "classic-room",
    sizeSqM: 22,
    bedType: "single",
    amenities: ["privateBathroom", "minibar", "airConditioning", "flatScreenTv", "teaCoffee"],
  },
  { slug: "twin-bed-room", bedType: "two", amenities: twinAndDeluxeAmenities },
  { slug: "deluxe-room", bedType: "one", amenities: twinAndDeluxeAmenities },
  { slug: "junior-suite", bedType: "one", bedrooms: 1, livingRooms: 1, amenities: suiteAmenities },
  { slug: "family-suite", bedType: "three", bedrooms: 2, livingRooms: 1, amenities: suiteAmenities },
  { slug: "business-suite", bedType: "king", bedrooms: 1, livingRooms: 1, amenities: suiteAmenities },
  { slug: "executive-suite", bedType: "one", bedrooms: 1, livingRooms: 1, amenities: suiteAmenities },
];

export type RoomPhoto = { src: string; alt: string };

function roomPhoto(path: `/images/rooms/${string}`, alt: string): RoomPhoto | undefined {
  const src = versionedPublicImage(path);
  return src ? { src, alt } : undefined;
}

function summarizeRoom(room: RoomRecord, language: Language) {
  const labels = messages[language].rooms;
  const { name, description } = labels.types[room.slug];

  return {
    id: room.slug,
    name,
    description,
    image: roomPhoto(`/images/rooms/${room.slug}.webp`, name),
    sizeSqM: room.sizeSqM,
    bedType: labels.beds[room.bedType],
    bedrooms: room.bedrooms,
    livingRooms: room.livingRooms,
    guestCapacity: room.guestCapacity,
    amenities: room.amenities.map((amenity) => labels.amenities[amenity]),
    virtualTourUrl: room.virtualTourUrl,
  };
}

export function getRoomShowcase(language: Language) {
  return rooms.map((room) => summarizeRoom(room, language));
}

export function getRoomDetails(language: Language, slug: string) {
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return undefined;

  const summary = summarizeRoom(room, language);
  const galleryPaths = room.galleryImages ?? [`/images/rooms/${room.slug}-02.webp` as const];
  const gallery = [summary.image, ...galleryPaths.map((path) => roomPhoto(path, summary.name))]
    .filter((image): image is RoomPhoto => image !== undefined);

  return { ...summary, gallery, bookingUrl: room.bookingUrl ?? hotelBookingUrl };
}

export type RoomSummary = ReturnType<typeof summarizeRoom>;
export type RoomDetail = NonNullable<ReturnType<typeof getRoomDetails>>;
