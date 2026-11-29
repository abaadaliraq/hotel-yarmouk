import { Armchair, BedDouble, DoorOpen, Ruler, Users } from "lucide-react";
import type { RoomSummary } from "@/config/rooms";
import type { Messages } from "@/i18n";

export function RoomFacts({ room, labels, tag, compact = false }: {
  room: RoomSummary;
  labels: Pick<Messages["rooms"], "area" | "areaUnit" | "bed" | "guests" | "bedrooms" | "livingRooms">;
  tag: string;
  compact?: boolean;
}) {
  const number = new Intl.NumberFormat(tag);
  const format = (value?: number) => value === undefined ? undefined : number.format(value);
  const facts = [
    { icon: Ruler, label: labels.area, value: room.sizeSqM === undefined ? undefined : `${number.format(room.sizeSqM)} ${labels.areaUnit}` },
    { icon: BedDouble, label: labels.bed, value: room.bedType },
    { icon: Users, label: labels.guests, value: format(room.guestCapacity) },
    ...(!compact ? [
      { icon: DoorOpen, label: labels.bedrooms, value: format(room.bedrooms) },
      { icon: Armchair, label: labels.livingRooms, value: format(room.livingRooms) },
    ] : []),
  ].filter(({ value }) => value !== undefined);

  if (!facts.length) return null;

  return (
    <dl className={compact ? "room-card__facts" : "room-detail__facts"}>
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label}>
          <Icon size={17} strokeWidth={1.4} aria-hidden="true" />
          <dt className={compact ? "sr-only" : undefined}>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
