import Link from "next/link";
import { exploreBaghdadSectionId, homePath, navigation, showExploreBaghdad } from "@/config/navigation";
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
  const visibleItems = navigation.filter((item) => !("hidden" in item && item.hidden) && (!desktop || item.desktop));
  const exploreBaghdad = {
    key: exploreBaghdadSectionId,
    href: `${localizedPath(language, homePath)}#${exploreBaghdadSectionId}`,
    label: labels.exploreBaghdad.title,
  };
  const items = visibleItems.flatMap(({ key, path }) => {
    const link = { key, href: localizedPath(language, path), label: labels.links[key] };
    return showExploreBaghdad && key === "pools" ? [link, exploreBaghdad] : [link];
  });

  return (
    <ul className="nav-items">
      {items.map(({ key, href, label }) => {
        return (
          <li key={key}>
            <Link
              className="nav-item"
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onNavigate={onNavigate}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
