"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useCallback, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

export function FacilitiesCarousel({ children, direction, previous, next }: {
  children: ReactNode;
  direction: "ltr" | "rtl";
  previous: string;
  next: string;
}) {
  const [viewport, api] = useEmblaCarousel({
    direction,
    active: false,
    breakpoints: { "(max-width: 700px)": { active: true } },
  });
  const reduced = useReducedMotion() === true;
  const subscribe = useCallback((notify: () => void) => {
    api?.on("select", notify).on("reInit", notify);
    return () => { api?.off("select", notify).off("reInit", notify); };
  }, [api]);
  const current = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const count = Children.count(children);
  const rtl = direction === "rtl";
  const Previous = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!api || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) api.scrollNext(reduced);
    else if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) api.scrollPrev(reduced);
    else return;
    event.preventDefault();
  }

  return (
    <div className="facilities__carousel" dir={direction} data-ready={Boolean(api)}>
      <div className="facilities__viewport" ref={viewport}>
        <div className="facilities__grid">{children}</div>
      </div>
      <div className="facilities__controls" onKeyDown={handleKeys}>
        <button type="button" aria-label={previous} disabled={!api || current === 0} onClick={() => api?.scrollPrev(reduced)}>
          <Previous size={21} strokeWidth={1.2} aria-hidden="true" />
        </button>
        <span className="facilities__count" dir="ltr" aria-live="polite" aria-atomic="true">
          {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button type="button" aria-label={next} disabled={!api || current >= count - 1} onClick={() => api?.scrollNext(reduced)}>
          <Next size={21} strokeWidth={1.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
