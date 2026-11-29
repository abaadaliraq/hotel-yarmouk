import Image, { type StaticImageData } from "next/image";
import { div as MotionDiv } from "framer-motion/client";
import { HotelSelectorSlot } from "@/components/home/HotelSelectorSlot";
import type { Language } from "@/i18n/routing";
import "./InternalHero.css";

export function InternalHero({ image, eyebrow, heading, language, pagePath, size }: {
  image?: StaticImageData | string;
  eyebrow: string;
  heading: string;
  language: Language;
  pagePath: string;
  size?: "tall";
}) {
  return (
    <>
      <header className={size === "tall" ? "internal-hero internal-hero--tall" : "internal-hero"} aria-labelledby="internal-hero-heading">
        {image && <Image src={image} alt="" fill sizes="100vw" fetchPriority="high" loading="eager" />}
        <MotionDiv
          className="internal-hero__title"
          initial={{ opacity: 0.72, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <p>{eyebrow}</p>
          <h1 id="internal-hero-heading">{heading}</h1>
        </MotionDiv>
      </header>
      <HotelSelectorSlot language={language} pagePath={pagePath} />
    </>
  );
}
