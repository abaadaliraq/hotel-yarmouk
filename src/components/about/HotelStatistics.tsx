import { Star } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { hotelStatistics } from "@/config/hotelProfile";
import type { Messages } from "@/i18n";

export function HotelStatistics({ labels, locale }: {
  labels: Messages["aboutPage"]["statistics"];
  locale: string;
}) {
  return (
    <section className="hotel-statistics" aria-labelledby="hotel-statistics-heading">
      <div className="about-page__shell">
        <h2 id="hotel-statistics-heading">{labels.heading}</h2>
        <ul className="hotel-statistics__list" role="list">
          {hotelStatistics.map(({ id, value }) => (
            <li key={id}>
              <CountUp value={value} locale={locale} />
              <span className="hotel-statistics__label">{labels.metrics[id]}</span>
              {id === "stars" && (
                <span className="hotel-statistics__stars" aria-hidden="true">
                  {Array.from({ length: value }, (_, index) => <Star key={index} size={13} strokeWidth={1.5} />)}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
