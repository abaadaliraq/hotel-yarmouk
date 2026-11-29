"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function CountUp({ value, locale }: { value: number; locale: string }) {
  const element = useRef<HTMLSpanElement>(null);
  const [visibleValue, setVisibleValue] = useState(value);
  const number = useMemo(() => new Intl.NumberFormat(locale), [locale]);

  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;

      const started = performance.now();
      setVisibleValue(0);
      const tick = (time: number) => {
        const progress = Math.min(1, (time - started) / 1900);
        if (motion.matches || progress >= 1) {
          setVisibleValue(value);
          return;
        }
        setVisibleValue(Math.round(value * (1 - (1 - progress) ** 2)));
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      <span ref={element} className="hotel-statistics__value" aria-hidden="true">{number.format(visibleValue)}</span>
      <span className="sr-only">{number.format(value)}</span>
    </>
  );
}
