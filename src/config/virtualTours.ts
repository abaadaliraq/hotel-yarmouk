import type { Language } from "@/i18n/routing";

export const virtualTourPreview = "/images/virtual-tours/preview.webp";
export const virtualToursPageReady: boolean = false;

type LocalizedText = Record<Language, string>;

type VirtualTour = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  coverImage: `/images/${string}`;
  category: "lobby" | "rooms";
} & (
  | { availability: "coming-soon"; matterportUrl: null }
  | { availability: "available"; matterportUrl: `https://${string}` }
);

export const virtualTours: readonly VirtualTour[] = [
  {
    id: "lobby-reception",
    title: {
      en: "Lobby & Reception",
      ar: "البهو والاستقبال",
      ku: "هۆڵی سەرەکی و پێشوازی",
    },
    description: {
      en: "Look around the hotel lobby and reception.",
      ar: "تجوّلوا في بهو الفندق ومنطقة الاستقبال.",
      ku: "گەشتێک بە هۆڵی سەرەکی و بەشی پێشوازیی هۆتێلدا بکەن.",
    },
    coverImage: virtualTourPreview,
    category: "lobby",
    matterportUrl: "https://my.matterport.com/show/?m=RchQ7bJAARW",
    availability: "available",
  },
  {
    id: "rooms-suites",
    title: {
      en: "Rooms & Suites",
      ar: "الغرف والأجنحة",
      ku: "ژوور و سوویتەکان",
    },
    description: {
      en: "Take a closer look at the hotel’s rooms and suites.",
      ar: "اكتشفوا عن قرب غرف الفندق وأجنحته.",
      ku: "لە نزیکەوە ژوور و سوویتەکانی هۆتێل ببینن.",
    },
    coverImage: "/images/rooms/hero.webp",
    category: "rooms",
    matterportUrl: null,
    availability: "coming-soon",
  },
];
