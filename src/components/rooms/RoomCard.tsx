import Image from "next/image";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { accommodationPath } from "@/config/navigation";
import type { RoomSummary } from "@/config/rooms";
import type { Messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import { RoomFacts } from "./RoomFacts";
import "./RoomCards.css";

export function RoomCard({ room, labels, language, heading: Heading = "h3" }: {
  room: RoomSummary;
  labels: Pick<Messages["rooms"], "explore" | "photoPending" | "area" | "areaUnit" | "bed" | "guests" | "bedrooms" | "livingRooms">;
  language: Language;
  heading?: "h2" | "h3";
}) {
  const href = localizedPath(language, `${accommodationPath}/${room.id}`);

  return (
    <article className="room-card">
      <div className="room-card__image">
        {room.image ? (
          <Image
            src={room.image.src}
            alt=""
            fill
            draggable={false}
            sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, (max-width: 1320px) 31vw, 410px"
          />
        ) : (
          <span>{labels.photoPending}</span>
        )}
      </div>
      <div className="room-card__body">
        <Heading className="room-card__title">{room.name}</Heading>
        <p>{room.description}</p>
        <RoomFacts room={room} labels={labels} tag={languages[language].tag} compact />
        <div className="room-card__action">
          <SignatureButton variant="outline" size="sm" href={href} aria-label={`${labels.explore} — ${room.name}`}>
            {labels.explore}
          </SignatureButton>
        </div>
      </div>
    </article>
  );
}
