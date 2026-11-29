import Link from "next/link";
import { navigation } from "@/config/navigation";
import type { Messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import { MenuToggle, type OpenMenu } from "./MenuToggle";

type NavigationProps = { labels: Messages; language: Language; pathname: string };

export function Navigation({ labels, language, pathname, menuOpen, onOpenMenu }: NavigationProps & {
  menuOpen: boolean;
  onOpenMenu: OpenMenu;
}) {
  return (
    <nav className="desktop-nav" aria-label={labels.navigation}>
      <MenuToggle label={labels.openMenu} open={menuOpen} onClick={onOpenMenu} />
      <NavigationItems {...{ labels, language, pathname }} desktop />
    </nav>
  );
}

export function NavigationItems({ labels, language, pathname, desktop, onNavigate }: NavigationProps & {
  desktop?: boolean;
  onNavigate?: () => void;
}) {
  const items = desktop ? navigation.filter((item) => item.desktop) : navigation;

  return (
    <ul className="nav-items">
      {items.map(({ key, path }) => {
        const href = localizedPath(language, path);
        return (
          <li key={key}>
            <Link
              className="nav-item"
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onNavigate={onNavigate}
            >
              {labels.links[key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
