import { listPublicImages, versionedPublicImage } from "@/config/publicImages";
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
  photoFolder?: `/images/rooms/${string}`;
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
  {
    slug: "deluxe-room",
    bedType: "one",
    amenities: twinAndDeluxeAmenities,
    virtualTourUrl: "https://my.matterport.com/show/?m=9HgEBD1xswc",
    photoFolder: "/images/rooms/deluxe-room",
  },
  {
    slug: "deluxe-room-2",
    bedType: "one",
    amenities: twinAndDeluxeAmenities,
    virtualTourUrl: "https://my.matterport.com/show/?m=NLeWcVvaBfg",
    photoFolder: "/images/rooms/deluxe-room-2",
  },
  { slug: "junior-suite", bedType: "one", bedrooms: 1, livingRooms: 1, amenities: suiteAmenities },
  {
    slug: "family-room",
    bedType: "doubleAndTwins",
    bedrooms: 2,
    amenities: [],
    virtualTourUrl: "https://my.matterport.com/show/?m=CBViUEqbYYZ",
    photoFolder: "/images/rooms/family-room",
  },
  { slug: "family-suite", bedType: "three", bedrooms: 2, livingRooms: 1, amenities: suiteAmenities },
  { slug: "business-suite", bedType: "king", bedrooms: 1, livingRooms: 1, amenities: suiteAmenities },
  {
    slug: "executive-suite",
    bedType: "one",
    bedrooms: 1,
    livingRooms: 1,
    amenities: suiteAmenities,
    virtualTourUrl: "https://my.matterport.com/show/?m=X8RycQCwGcB",
  },
];

export type RoomPhoto = { src: string; alt: string };

function roomPhoto(path: `/images/rooms/${string}`, alt: string): RoomPhoto | undefined {
  const src = versionedPublicImage(path);
  return src ? { src, alt } : undefined;
}

function roomImagePaths({ photoFolder, slug }: RoomRecord): readonly `/images/rooms/${string}`[] {
  if (!photoFolder) return [`/images/rooms/${slug}.webp`, `/images/rooms/${slug}-02.webp`];

  return listPublicImages(photoFolder);
}

function getRoomPresentation(room: RoomRecord, language: Language) {
  const labels = messages[language].rooms;
  const { name, description } = labels.types[room.slug];
  const photos = roomImagePaths(room).map((path) => roomPhoto(path, name));
  const gallery = photos.filter((photo): photo is RoomPhoto => photo !== undefined);

  const summary = {
    id: room.slug,
    name,
    description,
    image: room.photoFolder ? gallery[0] : photos[0],
    sizeSqM: room.sizeSqM,
    bedType: labels.beds[room.bedType],
    bedrooms: room.bedrooms,
    livingRooms: room.livingRooms,
    guestCapacity: room.guestCapacity,
    amenities: room.amenities.map((amenity) => labels.amenities[amenity]),
    virtualTourUrl: room.virtualTourUrl,
  };
  return { summary, gallery };
}

export function getRoomShowcase(language: Language) {
  return rooms.map((room) => getRoomPresentation(room, language).summary);
}

export function getRoomDetails(language: Language, slug: string) {
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return undefined;

  const { summary, gallery } = getRoomPresentation(room, language);

  return { ...summary, gallery };
}

export type RoomSummary = ReturnType<typeof getRoomPresentation>["summary"];
export type RoomDetail = NonNullable<ReturnType<typeof getRoomDetails>>;
