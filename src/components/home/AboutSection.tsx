import Image from "next/image";
import { div as MotionDiv, h2 as MotionHeading, p as MotionParagraph } from "framer-motion/client";
import type { Variants } from "framer-motion";
import { SignatureButton } from "@/components/ui/SignatureButton";
import type { Messages } from "@/i18n";
import photo from "../../../public/images/about-hotel.jpg";
import "./AboutSection.css";

const viewport = { once: true, amount: 0.16 };
const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport,
} as const;
const rise = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport,
} as const;
const paragraphMotion: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function AboutSection({ labels, href }: {
  labels: Messages["aboutHotel"];
  href: string;
}) {
  return (
    <section className="about-section" aria-labelledby="about-hotel-heading">
      <div className="about-section__layout">
        <div>
          <MotionDiv className="about-section__reveal" {...fade} transition={{ duration: 0.65 }}>
            <svg className="about-section__mark" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
              <path d="M1 14h8m38 0h8M15 4v8m4-5v9m4-6v10m5-7v12m5-15v10m4-13v9m4-12v8" />
            </svg>
            <p className="about-section__eyebrow">{labels.eyebrow}</p>
          </MotionDiv>
          <MotionHeading
            className="about-section__heading about-section__reveal"
            id="about-hotel-heading"
            {...rise}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {labels.heading}
          </MotionHeading>
          <MotionDiv
            className="about-section__copy"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={{ visible: { transition: { staggerChildren: 0.11 } } }}
          >
            {labels.paragraphs.map((paragraph) => (
              <MotionParagraph key={paragraph} className="about-section__reveal" variants={paragraphMotion}>
                {paragraph}
              </MotionParagraph>
            ))}
          </MotionDiv>
          <MotionDiv className="about-section__action about-section__reveal" {...fade} transition={{ duration: 0.7 }}>
            <SignatureButton variant="outline" size="md" href={href}>
              {labels.cta}
            </SignatureButton>
          </MotionDiv>
        </div>
        <MotionDiv
          className="about-section__media about-section__reveal"
          {...rise}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <div className="about-section__photo">
            <Image src={photo} alt={labels.imageAlt} fill sizes="(max-width: 860px) 288px, 432px" />
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
