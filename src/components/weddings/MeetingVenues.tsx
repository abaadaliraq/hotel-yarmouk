import { LayoutGrid, UsersRound } from "lucide-react";
import { meetingVenues } from "@/config/events";
import type { Messages } from "@/i18n";

export function MeetingVenues({ labels, names }: {
  labels: Messages["meetingPage"]["venues"];
  names: Messages["meetingPage"]["form"]["venues"];
}) {
  return (
    <section className="meeting-venues" aria-labelledby="meeting-venues-title">
      <h2 id="meeting-venues-title">{labels.heading}</h2>
      <ul role="list">
        {meetingVenues.map(({ id, capacity }) => (
          <li key={id}>
            <h3>{names[id]}</h3>
            <dl>
              <div>
                <dt><UsersRound size={19} strokeWidth={1.4} aria-hidden="true" />{labels.capacity}</dt>
                <dd>{labels.attendees.replace("{count}", String(capacity))}</dd>
              </div>
              <div>
                <dt><LayoutGrid size={19} strokeWidth={1.4} aria-hidden="true" />{labels.layout}</dt>
                <dd>{labels.uShape}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
