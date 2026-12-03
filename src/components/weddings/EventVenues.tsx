import { LayoutGrid, UsersRound } from "lucide-react";
import { eventVenues, type EventKind } from "@/config/events";
import type { Messages } from "@/i18n";

export function EventVenues({ kind, labels, names }: {
  kind: EventKind;
  labels: Messages["meetingPage"]["venues"];
  names: Messages["meetingPage"]["form"]["venues"];
}) {
  const weddings = kind === "weddings";
  const venues = weddings ? eventVenues.filter((venue) => venue.weddings) : eventVenues;

  return (
    <section className="event-venues" aria-labelledby="event-venues-title">
      <h2 id="event-venues-title">{weddings ? labels.weddingHeading : labels.heading}</h2>
      <ul role="list">
        {venues.map(({ id, capacity, layout, weddings: servesWeddings }) => (
          <li key={id}>
            <div>
              <h3>{names[id]}</h3>
              <p>{servesWeddings ? labels.flexibleUse : labels.meetingUse}</p>
            </div>
            {(capacity !== undefined || layout) && (
              <dl>
                {capacity !== undefined && (
                  <div>
                    <dt><UsersRound size={19} strokeWidth={1.4} aria-hidden="true" />{labels.capacity}</dt>
                    <dd>{labels.attendees.replace("{count}", String(capacity))}</dd>
                  </div>
                )}
                {layout && (
                  <div>
                    <dt><LayoutGrid size={19} strokeWidth={1.4} aria-hidden="true" />{labels.layout}</dt>
                    <dd>{labels[layout]}</dd>
                  </div>
                )}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
