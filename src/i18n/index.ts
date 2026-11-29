import type { NavigationKey } from "@/config/navigation";
import ar from "./messages/ar.json";
import en from "./messages/en.json";
import ku from "./messages/ku.json";
import type { Language } from "./routing";

export type Messages = Omit<typeof en, "links"> & { links: Record<NavigationKey, string> };
export const messages: Record<Language, Messages> = { en, ar, ku };
