export const legalPages = [
  { key: "hotelPolicies", path: "/hotel-policies" },
  { key: "privacyPolicy", path: "/privacy-policy" },
  { key: "cookiePolicy", path: "/cookie-policy" },
  { key: "termsAndConditions", path: "/terms-and-conditions" },
] as const;

export type LegalPageKey = (typeof legalPages)[number]["key"];
