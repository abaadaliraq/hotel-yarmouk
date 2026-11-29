"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import type { RoomPhoto } from "@/config/rooms";
import type { Messages } from "@/i18n";

export function RoomGallery({ photos, labels, rtl }: {
  photos: readonly RoomPhoto[];
  labels: Pick<Messages["rooms"], "photoPending" | "gallery" | "openPhoto" | "closePhoto" | "photoNumber" | "previousPhoto" | "nextPhoto">;
  rtl: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const photo = photos[current];

  if (!photo) return <div className="room-detail__photo"><span>{labels.photoPending}</span></div>;

  function step(amount: number) {
    setCurrent((index) => (index + amount + photos.length) % photos.length);
  }

  return (
    <div className="room-gallery">
      <button
        ref={trigger}
        type="button"
        className="room-detail__photo room-gallery__trigger"
        aria-label={labels.openPhoto}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 92vw, (max-width: 1320px) 55vw, 750px" />
        <span className="room-gallery__expand" aria-hidden="true"><Expand size={19} strokeWidth={1.45} /></span>
      </button>
      {photos.length > 1 && (
        <div className="room-gallery__thumbnails" role="group" aria-label={labels.gallery}>
          {photos.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`${labels.photoNumber} ${index + 1}`}
              aria-pressed={current === index}
              onClick={() => setCurrent(index)}
            >
              <Image src={image.src} alt="" fill sizes="112px" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog}
        className="room-lightbox"
        aria-label={labels.gallery}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (photos.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          step((event.key === "ArrowRight") !== rtl ? 1 : -1);
        }}
      >
        <button type="button" className="room-lightbox__close" aria-label={labels.closePhoto} onClick={() => dialog.current?.close()}>
          <X size={25} strokeWidth={1.45} aria-hidden="true" />
        </button>
        {open && (
          <div className="room-lightbox__image">
            <Image src={photo.src} alt={photo.alt} fill sizes="94vw" />
          </div>
        )}
        {photos.length > 1 && (
          <div className="room-lightbox__controls">
            <button type="button" aria-label={labels.previousPhoto} onClick={() => step(-1)}>
              <ArrowLeft size={24} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <span aria-live="polite" dir="ltr">{current + 1} / {photos.length}</span>
            <button type="button" aria-label={labels.nextPhoto} onClick={() => step(1)}>
              <ArrowRight size={24} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
