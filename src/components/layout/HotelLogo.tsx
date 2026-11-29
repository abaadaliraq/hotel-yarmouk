import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/logo.png";

export function HotelLogo({ href, label, inDrawer, onNavigate }: {
  href: string;
  label: string;
  inDrawer?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link className="hotel-logo" href={href} onNavigate={onNavigate}>
      <Image
        src={logo}
        alt={label}
        sizes={inDrawer ? "140px" : "(max-width: 1120px) 85px, 120px"}
      />
    </Link>
  );
}
