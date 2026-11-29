import Image from "next/image";
import { div as MotionDiv } from "framer-motion/client";
import hero from "../../../public/images/hero.jpg";

export function Hero() {
  return (
    <div className="hero">
      <div className="hero__viewport">
        <MotionDiv
          className="hero__media"
          initial={{ opacity: 0.78 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <Image src={hero} alt="" fill sizes="100vw" preload />
        </MotionDiv>
      </div>
      <span className="hero__boundary" aria-hidden="true" />
    </div>
  );
}
