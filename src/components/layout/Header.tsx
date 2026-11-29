"use client";

import { usePathname } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import { homePath } from "@/config/navigation";
import type { Messages } from "@/i18n";
import { localizedPath, type Language } from "@/i18n/routing";
import { MobileMenu } from "./MobileMenu";
import { TopBar } from "./TopBar";
import type { OpenMenu } from "./MenuToggle";

function homepageHeroBoundary() {
  return [...document.querySelectorAll(".hero__boundary")].find((boundary) => boundary.getClientRects().length > 0);
}

function compactHeaderHeight() {
  return Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-compact-height"));
}

function hasPassedHero() {
  const boundary = homepageHeroBoundary();
  return Boolean(boundary && boundary.getBoundingClientRect().bottom <= compactHeaderHeight());
}

function observeHero(notify: () => void) {
  const boundary = homepageHeroBoundary();
  if (!boundary) return () => {};

  let observer: IntersectionObserver | undefined;
  let offset = -1;

  function observe() {
    const height = compactHeaderHeight();
    if (offset === height || !boundary) return;
    offset = height;
    observer?.disconnect();
    observer = new IntersectionObserver(notify, { rootMargin: `-${height}px 0px 0px 0px` });
    observer.observe(boundary);
    notify();
  }

  observe();
  window.addEventListener("resize", observe);
  return () => {
    observer?.disconnect();
    window.removeEventListener("resize", observe);
  };
}

const never = () => false;
const noSubscription = () => () => {};

export function Header({ labels, language }: { labels: Messages; language: Language }) {
  const pathname = usePathname();
  const isHome = pathname === localizedPath(language, homePath);
  const pastHero = useSyncExternalStore(isHome ? observeHero : noSubscription, isHome ? hasPassedHero : never, never);
  const compact = !isHome || pastHero;
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  const openMenu: OpenMenu = (event) => {
    if (!menu.current || menu.current.open) return;
    trigger.current = event.currentTarget;
    menu.current.showModal();
    setMenuPath(pathname);
  };

  function restoreFocus() {
    setMenuPath(null);
    const hamburger = trigger.current?.getClientRects().length
      ? trigger.current
      : [...(header.current?.querySelectorAll<HTMLButtonElement>("[aria-haspopup='dialog']") ?? [])]
          .find((button) => button.getClientRects().length > 0);
    hamburger?.focus({ preventScroll: true });
  }

  return (
    <>
      <header
        ref={header}
        className={isHome ? "site-header" : "site-header site-header--interior"}
        data-compact={compact}
      >
        <TopBar {...{ labels, language, pathname, menuOpen }} onOpenMenu={openMenu} />
      </header>
      <MobileMenu
        dialogRef={menu}
        {...{ labels, language, pathname }}
        open={menuOpen}
        onDismiss={() => setMenuPath(null)}
        onClose={restoreFocus}
      />
    </>
  );
}
