import Image, { type StaticImageData } from "next/image";
import type { Messages } from "@/i18n";

export function AboutIdentity({ labels, image }: {
  labels: Messages["aboutPage"]["identity"];
  image: StaticImageData;
}) {
  return (
    <section className="about-page__identity about-page__shell" aria-labelledby="about-identity-heading">
      <div className="about-page__identity-copy">
        <svg className="about-page__mark" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
          <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
        </svg>
        <h2 id="about-identity-heading">{labels.heading}</h2>
        {labels.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="about-page__identity-media">
        <div className="about-page__identity-image">
          <Image src={image} alt={labels.imageAlt} fill sizes="(max-width: 780px) 90vw, (max-width: 1200px) 40vw, 440px" />
        </div>
      </div>
    </section>
  );
}
