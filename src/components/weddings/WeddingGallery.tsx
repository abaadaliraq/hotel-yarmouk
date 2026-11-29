"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import type { Messages } from "@/i18n";

type Controls = Pick<Messages["rooms"], "openPhoto" | "closePhoto" | "photoNumber" | "previousPhoto" | "nextPhoto">;

export function WeddingGallery({ photos, label, controls, dir, compact = false }: {
  photos: string[];
  label: string;
  controls: Controls;
  dir: "ltr" | "rtl";
  compact?: boolean;
}) {
  const [viewport, api] = useEmblaCarousel({ align: "center", containScroll: false, loop: photos.length > 2, direction: dir });
  const reduced = useReducedMotion() === true;
  const subscribe = useCallback((notify: () => void) => {
    api?.on("select", notify).on("reInit", notify);
    return () => { api?.off("select", notify).off("reInit", notify); };
  }, [api]);
  const current = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const [large, setLarge] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const rtl = dir === "rtl";
  const Prev = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;
  const multiple = photos.length > 1;

  function step(amount: number) {
    setLarge((index) => index === null ? null : (index + amount + photos.length) % photos.length);
  }

  return (
    <section className="wedding-gallery" aria-label={label} dir={dir} data-ready={Boolean(api)}>
      <div className="wedding-gallery__viewport" ref={viewport}>
        <div className="wedding-gallery__track">
          {photos.map((src, index) => (
            <div className="wedding-gallery__slide" key={src}>
              <button
                type="button"
                className="wedding-gallery__photo"
                aria-label={`${controls.openPhoto} · ${controls.photoNumber} ${index + 1}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setLarge(index);
                  dialog.current?.showModal();
                }}
              >
                <Image src={src} alt="" fill sizes={compact ? "(max-width: 650px) 80vw, (max-width: 1129px) 62vw, 700px" : "(max-width: 650px) 86vw, 70vw"} />
              </button>
            </div>
          ))}
        </div>
      </div>
      {multiple && (
        <div className="wedding-gallery__controls">
          <button type="button" aria-label={controls.previousPhoto} disabled={!api?.canScrollPrev()} onClick={() => api?.scrollPrev(reduced)}>
            <Prev aria-hidden="true" size={24} strokeWidth={1.35} />
          </button>
          <progress value={current + 1} max={photos.length} aria-label={label} />
          <button type="button" aria-label={controls.nextPhoto} disabled={!api?.canScrollNext()} onClick={() => api?.scrollNext(reduced)}>
            <Next aria-hidden="true" size={24} strokeWidth={1.35} />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        className="wedding-lightbox"
        aria-label={label}
        onClose={() => {
          setLarge(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          step((event.key === "ArrowRight") !== rtl ? 1 : -1);
        }}
      >
        <div className="wedding-lightbox__panel">
          <button type="button" className="wedding-lightbox__close" aria-label={controls.closePhoto} onClick={() => dialog.current?.close()}>
            <X size={24} strokeWidth={1.35} aria-hidden="true" />
          </button>
          {large !== null && (
            <div className="wedding-lightbox__image">
              <Image src={photos[large]} alt={`${label} · ${controls.photoNumber} ${large + 1}`} fill sizes="94vw" />
            </div>
          )}
          {multiple && (
            <div className="wedding-lightbox__controls">
              <button type="button" aria-label={controls.previousPhoto} onClick={() => step(-1)}><Prev size={24} aria-hidden="true" /></button>
              <span aria-live="polite" dir="ltr">{(large ?? 0) + 1} / {photos.length}</span>
              <button type="button" aria-label={controls.nextPhoto} onClick={() => step(1)}><Next size={24} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
