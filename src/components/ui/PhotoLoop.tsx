"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import "./PhotoLoop.css";

export function PhotoLoop({ photos, labels }: {
  photos: string[];
  labels: { gallery: string; pause: string; resume: string; photo: string };
}) {
  const titleId = useId();
  const [paused, setPaused] = useState(false);
  const looping = photos.length >= 3;

  return (
    <section className="photo-loop" aria-labelledby={titleId} data-looping={looping} data-paused={paused}>
      <div className="photo-loop__heading">
        <h2 id={titleId}>{labels.gallery}</h2>
        {looping && (
          <button
            type="button"
            className="photo-loop__toggle"
            aria-label={paused ? labels.resume : labels.pause}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div className="photo-loop__viewport" role="region" aria-labelledby={titleId} tabIndex={0}>
        <div className="photo-loop__track">
          {(looping ? [false, true] : [false]).map((duplicate) => (
            <ul className="photo-loop__set" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {photos.map((src, index) => (
                <li className="photo-loop__photo" key={src}>
                  <Image
                    src={src}
                    alt={duplicate ? "" : `${labels.photo} ${index + 1}`}
                    fill
                    sizes="(max-width: 320px) min(11rem, calc(100vw - 2.5rem)), (max-width: 524px) 55vw, 18rem"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
