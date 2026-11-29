import { HotelSelector } from "@/components/home/HotelSelector";
import { currentHotelId, getHotelPageContext, getHotels } from "@/config/hotels";
import { homePath } from "@/config/navigation";
import { messages } from "@/i18n";
import type { Language } from "@/i18n/routing";

export function HotelSelectorSlot({ language, pagePath = homePath }: {
  language: Language;
  pagePath?: string;
}) {
  const context = getHotelPageContext(pagePath);
  const { title, actions, preparing, unavailable, fallback } = messages[language].hotels;

  return (
    <HotelSelector
      key={context}
      hotels={getHotels(language, context)}
      currentHotelId={currentHotelId}
      internal={context !== "home"}
      labels={{ title, action: actions[context], preparing, unavailable, fallback }}
    />
  );
}
