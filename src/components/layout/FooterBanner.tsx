import Image from "next/image";
import banner from "../../../public/images/footer-banner.webp";
import "./Footer.css";

export function FooterBanner() {
  return (
    <div className="footer-banner" aria-hidden="true">
      <Image src={banner} alt="" fill sizes="100vw" />
    </div>
  );
}
