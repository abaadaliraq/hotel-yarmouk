export const homePath = "/";
export const contactPath = "/contact";
export const aboutPath = "/about";
export const weddingsPath = "/weddings";
export const meetingsPath = "/meetings-conferences";
export const legacyEventsPath = "/weddings-events";
export const accommodationPath = "/accommodation";
export const virtualToursPath = "/virtual-tours";

export const navigation = [
  { key: "home", path: homePath, desktop: false },
  { key: "accommodation", path: accommodationPath, desktop: true },
  { key: "dining", path: "/dining", desktop: true },
  { key: "pools", path: "/pools", desktop: true, sections: ["indoorPool", "outdoorPool"] },
  { key: "spaFitness", path: "/spa-fitness", desktop: true, sections: ["spa", "gym", "fitnessFacilities"] },
  { key: "weddings", path: weddingsPath, desktop: true },
  { key: "meetings", path: meetingsPath, desktop: true },
  { key: "clubGardens", path: "/club-gardens", desktop: true, sections: ["hotelClub", "gardens"] },
  { key: "membership", path: "/membership", desktop: true, sections: ["plans", "benefits", "clubAccess", "inquiry"] },
  { key: "tours", path: virtualToursPath, desktop: true },
  { key: "gallery", path: "/gallery", desktop: false },
  { key: "about", path: aboutPath, desktop: false },
  { key: "contact", path: contactPath, desktop: false },
] as const;

export type NavigationKey = (typeof navigation)[number]["key"];
