import { useCallback, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { homePath } from "@/config/navigation";
import type { Messages } from "@/i18n";
import { languages, localizedPath, type Language } from "@/i18n/routing";
import { HotelLogo } from "./HotelLogo";
import { LanguageSelector } from "./LanguageSelector";
import { menuId } from "./MenuToggle";
import { NavigationItems } from "./Navigation";

export function MobileMenu({ dialogRef, labels, language, pathname, open, onDismiss, onClose }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  labels: Messages;
  language: Language;
  pathname: string;
  open: boolean;
  onDismiss: () => void;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const offset = languages[language].direction === "rtl" ? "100%" : "-100%";
  const focusCloseButton = useCallback((button: HTMLButtonElement | null) => {
    button?.focus({ preventScroll: true });
  }, []);

  return (
    <dialog
      id={menuId}
      ref={dialogRef}
      className="side-menu"
      aria-label={labels.menu}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const items = event.currentTarget.querySelectorAll<HTMLElement>(
          ".side-menu__panel a[href], .side-menu__panel button:not([disabled]):not([tabindex='-1'])",
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
        {open && (
          <motion.div
            key="overlay"
            className="side-menu__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          />
        )}
        {open && (
          <motion.div
            key="panel"
            className="side-menu__panel"
            initial={{ x: offset }}
            animate={{ x: 0 }}
            exit={{ x: offset }}
            transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              className="icon-button side-menu__close"
              type="button"
              aria-label={labels.closeMenu}
              ref={focusCloseButton}
              onClick={onDismiss}
            >
              <X aria-hidden size={28} strokeWidth={1.15} />
            </button>
            <HotelLogo href={localizedPath(language, homePath)} label={labels.hotel} onNavigate={onDismiss} inDrawer />
            <nav aria-label={labels.navigation}>
              <NavigationItems {...{ labels, language, pathname }} onNavigate={onDismiss} />
            </nav>
            <div className="side-menu__utilities">
              <LanguageSelector label={labels.language} language={language} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
