export const weddingEventTypes = ["wedding", "engagement", "private", "other"] as const;
export const meetingEventTypes = ["corporate", "conference", "seminar", "workshop", "training", "business", "other"] as const;
type Venue = {
  id: "dijla" | "furat" | "baghdad" | "umara" | "avenue";
  capacity?: number;
  layout?: "uShape";
  weddings?: true;
};

export const eventVenues: readonly Venue[] = [
  { id: "dijla", capacity: 20, layout: "uShape" },
  { id: "furat", capacity: 16, layout: "uShape" },
  { id: "baghdad" },
  { id: "umara" },
  { id: "avenue", weddings: true },
];
export const meetingVenueOptions = [...eventVenues.map(({ id }) => id), "help"] as const;

export type InquiryField =
  | "firstName" | "lastName" | "fullName" | "company" | "jobTitle" | "phone" | "email"
  | "date" | "eventType" | "other" | "guests" | "venue" | "details";
export type InquiryError = "required" | "phone" | "email" | "date" | "guests" | "eventType" | "venue";

type FieldDefinition = {
  name: InquiryField;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
};

type InquiryDefinition = {
  id: string;
  fields: readonly FieldDefinition[];
  eventTypes: readonly string[];
  venueOptions?: readonly string[];
};

const contactFields = [
  { name: "phone", required: true, autoComplete: "tel", maxLength: 30 },
  { name: "email", autoComplete: "email", maxLength: 254 },
] as const;

const eventFields = [
  { name: "date", required: true },
  { name: "eventType", required: true },
  { name: "other", required: true, maxLength: 100 },
  { name: "guests", required: true, maxLength: 12 },
] as const;

const detailsField = { name: "details", maxLength: 1000 } as const;

export const inquiries: Record<"weddings" | "meetings", InquiryDefinition> = {
  weddings: {
    id: "wedding-inquiry",
    eventTypes: weddingEventTypes,
    fields: [
      { name: "firstName", required: true, autoComplete: "given-name", maxLength: 80 },
      { name: "lastName", required: true, autoComplete: "family-name", maxLength: 80 },
      ...contactFields, ...eventFields, detailsField,
    ],
  },
  meetings: {
    id: "meeting-inquiry",
    eventTypes: meetingEventTypes,
    venueOptions: meetingVenueOptions,
    fields: [
      { name: "fullName", required: true, autoComplete: "name", maxLength: 160 },
      { name: "company", autoComplete: "organization", maxLength: 150 },
      { name: "jobTitle", autoComplete: "organization-title", maxLength: 100 },
      contactFields[0],
      { ...contactFields[1], required: true },
      ...eventFields,
      { name: "venue" },
      detailsField,
    ],
  },
};

export type EventKind = keyof typeof inquiries;
export type InquiryErrors = Partial<Record<InquiryField, InquiryError>>;

export function baghdadToday() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Baghdad", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

function westernDigits(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15));
}

export function readInquiry(data: FormData, kind: EventKind, today: string) {
  const { fields, eventTypes, venueOptions } = inquiries[kind];
  const eventType = String(data.get("eventType") ?? "").trim();
  const errors: InquiryErrors = {};
  const entries: [InquiryField, string][] = [];

  for (const { name, required } of fields) {
    if (name === "other" && eventType !== "other") continue;
    const raw = String(data.get(name) ?? "").trim();
    const value = name === "phone" || name === "guests" ? westernDigits(raw) : raw;
    if (!value) {
      if (required) errors[name] = "required";
      continue;
    }

    switch (name) {
      case "phone": {
        const digits = value.replace(/\D/g, "");
        if (!/^\+?[\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) errors.phone = "phone";
        break;
      }
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors.email = "email";
        break;
      case "date": {
        const parsed = new Date(value + "T00:00:00Z");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(parsed.getTime()) ||
          parsed.toISOString().slice(0, 10) !== value || value < today) errors.date = "date";
        break;
      }
      case "guests":
        if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < 1) errors.guests = "guests";
        break;
      case "eventType":
        if (!eventTypes.includes(value)) errors.eventType = "eventType";
        break;
      case "venue":
        if (!venueOptions?.includes(value)) errors.venue = "venue";
        break;
    }
    entries.push([name, value]);
  }

  return { entries, errors };
}
