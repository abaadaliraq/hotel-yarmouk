import { Check } from "lucide-react";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { roomBookingHref } from "@/config/booking";
import { accommodationPath } from "@/config/navigation";
import type { RoomDetail } from "@/config/rooms";
import type { Messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import { RoomFacts } from "./RoomFacts";
import { RoomGallery } from "./RoomGallery";
import "./RoomCards.css";

export function RoomDetails({ room, labels, language, tag }: {
  room: RoomDetail;
  labels: Messages["rooms"];
  language: Language;
  tag: string;
}) {
  return (
    <main className="rooms-page">
      <div className="room-detail__layout">
        <RoomGallery photos={room.gallery} labels={labels} rtl={languages[language].direction === "rtl"} />
        <div className="room-detail__content">
          <h1>{room.name}</h1>
          <p>{room.description}</p>
          <RoomFacts room={room} labels={labels} tag={tag} />
          {room.amenities.length > 0 && (
            <div className="room-detail__amenities">
              <h2>{labels.amenitiesHeading}</h2>
              <ul role="list">
                {room.amenities.map((amenity) => (
                  <li key={amenity}><Check size={16} strokeWidth={1.4} aria-hidden="true" />{amenity}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="room-detail__actions">
            <SignatureButton variant="gold" size="sm" href={roomBookingHref(language, room.id)} aria-label={labels.bookRoom}>{labels.detailActions.book}</SignatureButton>
            {room.virtualTourUrl ? (
              <SignatureButton variant="outline" size="sm" href={room.virtualTourUrl} aria-label={labels.tour}>{labels.detailActions.tour}</SignatureButton>
            ) : (
              <SignatureButton variant="outline" size="sm" disabled aria-label={labels.tour}>{labels.detailActions.tour}</SignatureButton>
            )}
            <SignatureButton variant="outline" size="sm" href={localizedPath(language, accommodationPath)} aria-label={labels.viewAll}>
              {labels.detailActions.rooms}
            </SignatureButton>
            {!room.virtualTourUrl && <p className="room-detail__tour-note">{labels.tourUnavailable}</p>}
          </div>
        </div>
      </div>
    </main>
  );
}
