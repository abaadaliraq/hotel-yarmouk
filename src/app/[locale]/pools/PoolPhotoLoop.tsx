"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function PoolPhotoLoop({ photos, labels }: {
  photos: string[];
  labels: { gallery: string; pause: string; resume: string; photo: string };
}) {
  const [paused, setPaused] = useState(false);
  const looping = photos.length >= 3;

  return (
    <section className="pool-gallery" aria-labelledby="pool-gallery-title" data-looping={looping} data-paused={paused}>
      <div className="pool-gallery__heading">
        <h2 id="pool-gallery-title">{labels.gallery}</h2>
        {looping && (
          <button
            type="button"
            className="pool-gallery__toggle"
            aria-label={paused ? labels.resume : labels.pause}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      <div className="pool-gallery__viewport" role="region" aria-labelledby="pool-gallery-title" tabIndex={0}>
        <div className="pool-gallery__track">
          {(looping ? [false, true] : [false]).map((duplicate) => (
            <ul className="pool-gallery__set" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {photos.map((src, index) => (
                <li className="pool-gallery__photo" key={src}>
                  <Image
                    src={src}
                    alt={duplicate ? "" : `${labels.photo} ${index + 1}`}
                    fill
                    sizes="(max-width: 345px) 224px, (max-width: 763px) 65vw, 496px"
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
