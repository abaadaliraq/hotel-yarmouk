"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { SignatureButton } from "@/components/ui/SignatureButton";
import type { Hotel, HotelId } from "@/config/hotels";

const sidePath = "M44 .5 H34 Q22 .5 22 13 V23 C22 38 1 41 1 54 S22 70 22 85 V95 Q22 107.5 34 107.5 H44";

function CartoucheBackground() {
  return (
    <div className="hotel-selector__shape" aria-hidden="true">
      <svg viewBox="0 0 44 108" preserveAspectRatio="none">
        <path d={sidePath} vectorEffect="non-scaling-stroke" />
      </svg>
      <span />
      <svg viewBox="0 0 44 108" preserveAspectRatio="none">
        <path d={sidePath} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export function HotelSelector({ hotels, labels, currentHotelId, internal }: {
  hotels: readonly Hotel[];
  currentHotelId: HotelId;
  internal: boolean;
  labels: { title: string; action: string; preparing: string; unavailable: string; fallback: string };
}) {
  const id = useId();
  const field = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(() => Math.max(0, hotels.findIndex(({ id }) => id === currentHotelId)));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [opensAbove, setOpensAbove] = useState(false);
  const open = activeIndex !== null;
  const selected = hotels[selectedIndex];
  const destination = selected.destination;
  const lastIndex = hotels.length - 1;

  useEffect(() => {
    if (!open) return;

    list.current?.focus({ preventScroll: true });
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !field.current?.contains(event.target)) {
        setActiveIndex(null);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  function closeMenu(restoreFocus: boolean) {
    setActiveIndex(null);
    if (restoreFocus) trigger.current?.focus({ preventScroll: true });
  }

  function openMenu() {
    const bounds = field.current?.getBoundingClientRect();
    const menuHeight = hotels.length * 46 + 12;
    setOpensAbove(Boolean(bounds && window.innerHeight - bounds.bottom < menuHeight && bounds.top > menuHeight + 110));
    setActiveIndex(selectedIndex);
  }

  function selectHotel(index: number) {
    setSelectedIndex(index);
    closeMenu(true);
  }

  function handleOptionsKey(event: KeyboardEvent<HTMLUListElement>) {
    if (activeIndex === null) return;

    switch (event.key) {
      case "ArrowDown":
        setActiveIndex(Math.min(activeIndex + 1, lastIndex));
        break;
      case "ArrowUp":
        setActiveIndex(Math.max(activeIndex - 1, 0));
        break;
      case "Home":
        setActiveIndex(0);
        break;
      case "End":
        setActiveIndex(lastIndex);
        break;
      case "Enter":
      case " ":
        selectHotel(activeIndex);
        break;
      case "Escape":
        closeMenu(true);
        break;
      case "Tab":
        closeMenu(true);
        return;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <section className="our-hotels" data-internal={internal} aria-labelledby={`${id}-label`}>
      <div className="hotel-selector">
        <CartoucheBackground />
        <div className="hotel-selector__field" ref={field}>
          <h2 id={`${id}-label`}>{labels.title}</h2>
          <button
            ref={trigger}
            className="hotel-selector__trigger"
            type="button"
            aria-labelledby={`${id}-label ${id}-value`}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? `${id}-list` : undefined}
            onClick={() => {
              if (open) closeMenu(true);
              else openMenu();
            }}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              if (!open) openMenu();
            }}
          >
            <span id={`${id}-value`}>
              <motion.span
                key={selected.id}
                className="hotel-selector__value"
                initial={reducedMotion ? false : { opacity: 0.6, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, ease: "easeOut" }}
              >
                {selected.name}
              </motion.span>
            </span>
            <ChevronDown className="hotel-selector__chevron" aria-hidden size={16} strokeWidth={1.45} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                ref={list}
                id={`${id}-list`}
                className="hotel-selector__options"
                data-placement={opensAbove ? "above" : "below"}
                role="listbox"
                tabIndex={-1}
                aria-labelledby={`${id}-label`}
                aria-activedescendant={`${id}-hotel-${hotels[activeIndex].id}`}
                onKeyDown={handleOptionsKey}
                initial={{ opacity: 0, y: reducedMotion ? 0 : opensAbove ? 6 : -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : opensAbove ? 6 : -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                {hotels.map((hotel, index) => (
                  <li
                    key={hotel.id}
                    id={`${id}-hotel-${hotel.id}`}
                    role="option"
                    aria-selected={index === selectedIndex}
                    data-active={index === activeIndex}
                    onClick={() => selectHotel(index)}
                  >
                    <span>{hotel.name}</span>
                    {index === selectedIndex && <Check aria-hidden size={17} strokeWidth={1.6} />}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <div className="hotel-selector__action">
          {destination.kind === "page" ? (
            <SignatureButton variant="gold" size="md" href={destination.href}>{labels.action}</SignatureButton>
          ) : (
            <SignatureButton variant="gold" size="md" disabled>{labels.action}</SignatureButton>
          )}
        </div>
      </div>
      <p className="hotel-selector__notice" role="status">
        {destination.kind === "preparing" ? labels.preparing : destination.kind === "missing" ? labels.unavailable : null}
      </p>
      {destination.kind === "missing" && destination.homeHref && (
        <div className="hotel-selector__fallback">
          <a href={destination.homeHref}>{labels.fallback}</a>
        </div>
      )}
    </section>
  );
}
