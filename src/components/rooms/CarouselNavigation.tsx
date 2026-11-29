import { ArrowLeft, ArrowRight } from "lucide-react";
import type { KeyboardEventHandler } from "react";
import type { Messages } from "@/i18n";

export function CarouselNavigation({
  labels, tag, current, count, canPrev, canNext, onPrevious, onNext, onKeyDown,
}: {
  labels: Pick<Messages["rooms"], "previous" | "next">;
  tag: string;
  current: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onKeyDown: KeyboardEventHandler<HTMLDivElement>;
}) {
  const number = new Intl.NumberFormat(tag, { minimumIntegerDigits: 2 });

  return (
    <div className="room-controls">
      <span className="room-controls__count" dir="ltr" aria-live="polite" aria-atomic="true">
        {number.format(current + 1)} / {number.format(count)}
      </span>
      <div className="room-controls__progress" aria-hidden="true">
        <span style={{ inlineSize: `${(current + 1) / count * 100}%` }} />
      </div>
      {count > 1 && (
        <div className="room-controls__arrows" onKeyDown={onKeyDown}>
          <button type="button" aria-label={labels.previous} disabled={!canPrev} onClick={onPrevious}>
            <ArrowLeft aria-hidden size={22} strokeWidth={1.35} />
          </button>
          <button type="button" aria-label={labels.next} disabled={!canNext} onClick={onNext}>
            <ArrowRight aria-hidden size={22} strokeWidth={1.35} />
          </button>
        </div>
      )}
    </div>
  );
}
