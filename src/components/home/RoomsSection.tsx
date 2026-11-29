import { div as MotionDiv, header as MotionHeader } from "framer-motion/client";
import { RoomCarousel } from "@/components/rooms/RoomCarousel";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { accommodationPath } from "@/config/navigation";
import { getRoomShowcase } from "@/config/rooms";
import { messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import "./RoomsSection.css";

const reveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: "easeOut" },
} as const;

export function RoomsSection({ language }: { language: Language }) {
  const labels = messages[language].rooms;
  const { tag, direction } = languages[language];
  const items = getRoomShowcase(language);

  return (
    <section className="rooms-section" aria-labelledby="rooms-title">
      <MotionHeader className="rooms-section__header rooms-section__reveal" {...reveal}>
        <svg className="rooms-section__mark" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
          <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
        </svg>
        <p className="rooms-section__eyebrow">{labels.eyebrow}</p>
        <h2 id="rooms-title">{labels.title}</h2>
        <p className="rooms-section__description">{labels.description}</p>
      </MotionHeader>

      {items.length > 0 ? (
        <RoomCarousel {...{ items, labels, language, tag, direction }} />
      ) : (
        <p className="rooms-section__pending">{labels.pending}</p>
      )}

      <MotionDiv className="rooms-section__footer rooms-section__reveal" {...reveal}>
        <SignatureButton variant="outline" size="md" href={localizedPath(language, accommodationPath)}>
          {labels.viewAll}
        </SignatureButton>
      </MotionDiv>
    </section>
  );
}
