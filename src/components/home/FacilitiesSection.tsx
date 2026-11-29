import Link from "next/link";
import { FacilityIcon } from "@/components/ui/FacilityIcon";
import { facilities } from "@/config/facilities";
import { messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import { FacilitiesCarousel } from "./FacilitiesCarousel";
import "./FacilitiesSection.css";

const groupSize = 6;
const groups = Array.from({ length: Math.ceil(facilities.length / groupSize) }, (_, index) =>
  facilities.slice(index * groupSize, (index + 1) * groupSize),
);

export function FacilitiesSection({ language }: { language: Language }) {
  const labels = messages[language].facilities;

  return (
    <section className="facilities" aria-labelledby="facilities-title">
      <div className="facilities__shell">
        <header className="facilities__heading">
          <svg className="facilities__mark" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
            <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
          </svg>
          <p className="facilities__eyebrow">{labels.eyebrow}</p>
          <h2 id="facilities-title">{labels.heading}</h2>
        </header>

        <FacilitiesCarousel direction={languages[language].direction} previous={labels.previous} next={labels.next}>
          {groups.map((group) => (
            <ul className="facilities__group" key={group[0].id} role="list">
              {group.map((facility) => {
                const content = (
                  <>
                    <FacilityIcon icon={facility.icon} />
                    <span>{labels.items[facility.id]}</span>
                  </>
                );

                return (
                  <li key={facility.id} className="facilities__item">
                    {"path" in facility ? (
                      <Link className="facilities__tile" href={localizedPath(language, facility.path)}>{content}</Link>
                    ) : (
                      <div className="facilities__tile">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          ))}
        </FacilitiesCarousel>
      </div>
    </section>
  );
}
