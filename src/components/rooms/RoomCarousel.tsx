"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { useCallback, useSyncExternalStore, type KeyboardEvent } from "react";
import type { RoomSummary } from "@/config/rooms";
import type { Messages } from "@/i18n";
import type { Language } from "@/i18n/routing";
import { CarouselNavigation } from "./CarouselNavigation";
import { RoomCard } from "./RoomCard";

export function RoomCarousel({ items, labels, language, tag, direction }: {
  items: readonly RoomSummary[];
  labels: Messages["rooms"];
  language: Language;
  tag: string;
  direction: "ltr" | "rtl";
}) {
  const [viewportRef, api] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    direction,
    loop: items.length > 3,
    duration: 43,
  });
  const reducedMotion = useReducedMotion();
  const subscribe = useCallback((notify: () => void) => {
    api?.on("select", notify).on("reInit", notify);
    return () => { api?.off("select", notify).off("reInit", notify); };
  }, [api]);
  const current = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const count = items.length;
  const ready = api !== undefined;
  const jump = reducedMotion === true;
  const canPrev = api?.canScrollPrev() ?? false;
  const canNext = api?.canScrollNext() ?? false;

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (!api || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const forward = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const backward = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    switch (event.key) {
      case forward: api.scrollNext(jump); break;
      case backward: api.scrollPrev(jump); break;
      case "Home": api.scrollTo(0, jump); break;
      case "End": api.scrollTo(count - 1, jump); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div className="room-carousel" dir={direction} data-ready={ready}>
      <div
        ref={viewportRef}
        className="room-carousel__viewport"
        role="group"
        tabIndex={count > 1 ? 0 : undefined}
        aria-label={labels.gallery}
        onKeyDown={handleKeys}
      >
        <div className="room-carousel__track">
          {items.map((room) => (
            <div key={room.id} className="room-carousel__slide">
              <RoomCard room={room} labels={labels} language={language} />
            </div>
          ))}
        </div>
      </div>
      <div className="room-carousel__information">
        <CarouselNavigation
          {...{ labels, tag, current, count, canPrev, canNext }}
          onPrevious={() => api?.scrollPrev(jump)}
          onNext={() => api?.scrollNext(jump)}
          onKeyDown={handleKeys}
        />
      </div>
    </div>
  );
}
