import Image from "next/image";
import Link from "next/link";
import { div as MotionDiv, h2 as MotionHeading, p as MotionParagraph } from "framer-motion/client";
import { SignatureButton } from "@/components/ui/SignatureButton";
import { virtualToursPath } from "@/config/navigation";
import { virtualTourPreview, virtualTours, virtualToursPageReady } from "@/config/virtualTours";
import { messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import "./VirtualExperienceSection.css";

const fade = {
  initial: { opacity: 0.75 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: "easeOut" },
} as const;

const rise = {
  ...fade,
  initial: { ...fade.initial, y: 12 },
  whileInView: { ...fade.whileInView, y: 0 },
} as const;

export function VirtualExperienceSection({ language }: { language: Language }) {
  const labels = messages[language].virtualExperience;
  const lobbyTour = virtualTours.find(({ id }) => id === "lobby-reception");
  const href = virtualToursPageReady
    ? localizedPath(language, virtualToursPath)
    : lobbyTour?.matterportUrl ?? undefined;
  const preview = (
    <>
      <Image
        src={virtualTourPreview}
        alt={href ? "" : labels.imageAlt}
        loading="lazy"
        fill
        sizes="(max-width: 767px) calc(100vw - 54px), (max-width: 1600px) 53vw, 820px"
      />
      <span className="virtual-experience__indicator" aria-hidden="true">
        <svg viewBox="0 0 88 88">
          <g className="virtual-experience__orbit" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
            <path d="M63 17a33 33 0 0 0-52 27m14 27a33 33 0 0 0 52-27" />
            <path d="m57 17 6 1-1-6M31 71l-6-1 1 6" />
          </g>
          <text x="44" y="45" textAnchor="middle" dominantBaseline="middle" direction="ltr">360°</text>
        </svg>
      </span>
    </>
  );

  return (
    <section className="virtual-experience" aria-labelledby="virtual-experience-heading">
      <div className="virtual-experience__layout">
        <MotionDiv className="virtual-experience__media virtual-experience__reveal" {...fade}>
          {href ? (
            <Link className="virtual-experience__preview" href={href} aria-label={labels.cta} prefetch={false}>
              {preview}
            </Link>
          ) : (
            <div className="virtual-experience__preview">{preview}</div>
          )}
        </MotionDiv>

        <div className="virtual-experience__content">
          <MotionDiv className="virtual-experience__reveal" {...fade}>
            <svg className="virtual-experience__mark" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
              <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
            </svg>
            <p className="virtual-experience__eyebrow">{labels.eyebrow}</p>
          </MotionDiv>
          <MotionHeading id="virtual-experience-heading" className="virtual-experience__title virtual-experience__reveal" {...rise}>
            {labels.heading}
          </MotionHeading>
          <MotionParagraph className="virtual-experience__copy virtual-experience__reveal" {...rise}>
            {labels.description}
          </MotionParagraph>
          <div className="virtual-experience__action">
            {href ? (
              <SignatureButton variant="gold" size="md" href={href}>{labels.cta}</SignatureButton>
            ) : (
              <>
                <SignatureButton variant="gold" size="md" className="signature-button--hover-preview" disabled>{labels.cta}</SignatureButton>
                <p className="virtual-experience__status">{labels.pending}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
