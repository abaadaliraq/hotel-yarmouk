import { messages } from "@/i18n";
import { isLanguage, languageKeys, localizedPath, type Language } from "@/i18n/routing";
import { navigation, type NavigationKey } from "@/config/navigation";

export type HotelPageContext = NavigationKey;
export type HotelId = keyof (typeof messages)["en"]["hotels"]["names"];

type PageUrl = `/${string}` | `https://${string}`;
type PageUrls = Partial<Record<HotelPageContext, Partial<Record<Language, PageUrl>>>>;
type HotelDefinition = {
  id: HotelId;
  websiteStatus: "available" | "preparing";
  websiteBaseUrl: `https://${string}` | null;
  supportedLanguages: readonly Language[];
  pages: PageUrls;
  logoPath: string | null;
};

type HotelDestination =
  | { kind: "page"; href: PageUrl }
  | { kind: "missing"; homeHref?: PageUrl }
  | { kind: "preparing" };

const yarmoukPages: readonly HotelPageContext[] = ["home", "about", "accommodation", "dining", "pools", "weddings", "meetings"];

function localPage(path: `/${string}`): Record<Language, PageUrl> {
  return Object.fromEntries(languageKeys.map((language) => [language, localizedPath(language, path)])) as Record<Language, PageUrl>;
}

const hotels: readonly HotelDefinition[] = [
  {
    id: "yarmouk",
    websiteStatus: "available",
    websiteBaseUrl: "https://www.alyarmoukhotel.com/",
    supportedLanguages: languageKeys,
    pages: Object.fromEntries(navigation.filter(({ key }) => yarmoukPages.includes(key)).map(({ key, path }) => [key, localPage(path)])),
    logoPath: "/images/logo.png",
  },
  {
    id: "baz",
    websiteStatus: "available",
    websiteBaseUrl: "https://www.bazhotels.com/",
    supportedLanguages: ["en"],
    pages: { home: { en: "https://www.bazhotels.com/baz-hotel/" } },
    logoPath: null,
  },
  {
    id: "qasrAlArab",
    websiteStatus: "preparing",
    websiteBaseUrl: null,
    supportedLanguages: [],
    pages: {},
    logoPath: null,
  },
];

export const currentHotelId: HotelId = "yarmouk";

export function getHotelPageContext(pagePath: string): HotelPageContext {
  const [, first, second] = pagePath.split("/");
  const section = isLanguage(first) ? second : first;
  return navigation.find(({ path }) => path === `/${section}`)?.key ?? "home";
}

function getDestination(hotel: HotelDefinition, context: HotelPageContext, language: Language): HotelDestination {
  const targetLanguage = hotel.supportedLanguages.includes(language) ? language : hotel.supportedLanguages[0];
  if (hotel.websiteStatus === "preparing" || !targetLanguage) return { kind: "preparing" };

  const href = hotel.pages[context]?.[targetLanguage];
  if (href) return { kind: "page", href };

  return { kind: "missing", homeHref: hotel.pages.home?.[targetLanguage] };
}

export function getHotels(language: Language, context: HotelPageContext) {
  const { names } = messages[language].hotels;
  return hotels.map((hotel) => ({
    id: hotel.id,
    name: names[hotel.id],
    destination: getDestination(hotel, context, language),
  }));
}

export type Hotel = ReturnType<typeof getHotels>[number];
