import { ArrowUpRight, BookOpen, Building2, GraduationCap, Lamp, Landmark, Trees } from "lucide-react";
import Image from "next/image";
import { exploreBaghdadSectionId } from "@/config/navigation";
import { listPublicImages, versionedPublicImage } from "@/config/publicImages";
import { messages } from "@/i18n";
import type { Language } from "@/i18n/routing";
import "./ExploreBaghdadSection.css";

const destinations = [
  { id: "mutanabbi", imageName: "mutanabbi", query: "شارع المتنبي بغداد العراق", Icon: BookOpen },
  { id: "rashid", imageName: "rashid", query: "شارع الرشيد بغداد العراق", Icon: Building2 },
  {
    id: "antiques",
    imageName: "house-of-antiques",
    query: "بيت التحفيات شارع أبو نؤاس بغداد العراق",
    website: "https://www.houseof-antiques.com/",
    Icon: Lamp,
  },
  { id: "zawraa", imageName: "zawraa", query: "متنزه الزوراء بغداد العراق", Icon: Trees },
  { id: "mustansiriya", imageName: "mustansiriya", query: "المدرسة المستنصرية بغداد العراق", Icon: GraduationCap },
  { id: "abbasidPalace", imageName: "abbasid-palace", query: "القصر العباسي بغداد العراق", Icon: Landmark },
] as const;

export function ExploreBaghdadSection({ language }: { language: Language }) {
  const labels = messages[language].exploreBaghdad;
  const images = listPublicImages("/images/baghdad");

  return (
    <section className="explore-baghdad" id={exploreBaghdadSectionId} aria-labelledby="explore-baghdad-title">
      <div className="explore-baghdad__layout">
        <header className="explore-baghdad__intro">
          <h2 id="explore-baghdad-title">{labels.title}</h2>
          <p>{labels.description}</p>
        </header>

        <ul className="explore-baghdad__destinations" role="list">
          {destinations.map((destination) => {
            const { id, imageName, query, Icon } = destination;
            const { name, description } = labels.destinations[id];
            const imagePath = images.find((path) => path.slice(0, path.lastIndexOf(".")).toLowerCase() === `/images/baghdad/${imageName}`);
            const src = imagePath && versionedPublicImage(imagePath);
            const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

            return (
              <li className="explore-baghdad__destination" key={id}>
                <div className="explore-baghdad__photo" aria-hidden={src ? undefined : true}>
                  {src ? (
                    <Image src={src} alt={name} fill sizes="(max-width: 560px) 90vw, (max-width: 980px) 46vw, 400px" />
                  ) : (
                    <Icon size={42} strokeWidth={1} />
                  )}
                </div>
                <h3 id={`baghdad-${id}`}>{name}</h3>
                <p>{description}</p>
                <div className="explore-baghdad__links">
                  <a href={map} target="_blank" rel="noopener noreferrer" aria-labelledby={`baghdad-${id}-map baghdad-${id}`}>
                    <span id={`baghdad-${id}-map`}>{labels.openMap}</span>
                    <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
                  </a>
                  {"website" in destination && (
                    <a href={destination.website} target="_blank" rel="noopener noreferrer" aria-labelledby={`baghdad-${id}-website baghdad-${id}`}>
                      <span id={`baghdad-${id}-website`}>{labels.website}</span>
                      <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
