import Link from "next/link";
import { BookNowButton } from "@/components/ui/BookNowButton";
import { contactPath, homePath } from "@/config/navigation";
import type { Messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import { HotelLogo } from "./HotelLogo";
import { LanguageSelector } from "./LanguageSelector";
import { MenuToggle, type OpenMenu } from "./MenuToggle";
import { Navigation } from "./Navigation";

export function TopBar({ labels, language, pathname, menuOpen, onOpenMenu }: {
  labels: Messages;
  language: Language;
  pathname: string;
  menuOpen: boolean;
  onOpenMenu: OpenMenu;
}) {
  const home = localizedPath(language, homePath);
  const contact = localizedPath(language, contactPath);

  return (
    <div className="top-bar">
      <div className="top-bar__menu">
        <MenuToggle label={labels.openMenu} open={menuOpen} onClick={onOpenMenu} />
      </div>

      <div className="top-bar__utilities">
        <LanguageSelector label={labels.language} language={language} />
        <Link className="contact-link" href={contact} aria-current={pathname === contact ? "page" : undefined}>
          {labels.links.contact}
        </Link>
      </div>

      <HotelLogo href={pathname === home ? `${home}#home` : home} label={labels.hotel} />

      <div className="top-bar__end">
        <BookNowButton label={labels.book} shortLabel={labels.bookShort} language={language} />
      </div>

      <Navigation {...{ labels, language, pathname, menuOpen, onOpenMenu }} />
    </div>
  );
}
