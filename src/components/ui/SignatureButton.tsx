"use client";

import { useId, type AriaAttributes, type MouseEventHandler, type ReactNode } from "react";

const outerPath = "M42 4 H258 Q270 4 270 17 C307 19 307 57 270 59 Q270 72 258 72 H42 Q30 72 30 59 C-7 57 -7 19 30 17 Q30 4 42 4Z";
const innerPath = "M43 9 H257 Q265 9 265 22 C299 22 299 54 265 54 Q265 67 257 67 H43 Q35 67 35 54 C1 54 1 22 35 22 Q35 9 43 9Z";

type SignatureButtonProps = Pick<AriaAttributes, "aria-label"> & {
  variant?: "gold" | "brown" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
} & (
  | { href?: undefined; type?: "button" | "submit"; onClick?: MouseEventHandler<HTMLButtonElement> }
  | { href: string; onClick?: MouseEventHandler<HTMLAnchorElement> }
);

/** Shared CTA for the hotel's primary and secondary actions. */
export function SignatureButton(props: SignatureButtonProps) {
  const shapeId = useId();
  const {
    variant = "gold",
    size = "md",
    children,
    disabled = false,
    loading = false,
    className,
  } = props;
  const inactive = disabled || loading;
  const attributes = {
    className: className ? `signature-button ${className}` : "signature-button",
    "data-variant": variant,
    "data-size": size,
    "aria-label": props["aria-label"],
    "aria-busy": loading || undefined,
  };

  const content = (
    <>
      <span className="signature-button__artwork" aria-hidden="true">
        <svg className="signature-button__definitions" viewBox="0 0 300 76" width="0" height="0">
          <defs>
            <g id={shapeId}>
              <path className="signature-button__outer" d={outerPath} vectorEffect="non-scaling-stroke" />
              <path className="signature-button__inner" d={innerPath} vectorEffect="non-scaling-stroke" />
            </g>
          </defs>
        </svg>
        {/* Stretch the straight middle while scaling both curved ends uniformly. */}
        <svg className="signature-button__cap" viewBox="0 0 60 76">
          <use href={`#${shapeId}`} />
        </svg>
        <svg className="signature-button__middle" viewBox="60 0 180 76" preserveAspectRatio="none">
          <use href={`#${shapeId}`} />
        </svg>
        <svg className="signature-button__cap" viewBox="240 0 60 76">
          <use href={`#${shapeId}`} />
        </svg>
      </span>
      <span className="signature-button__label">{children}</span>
      {loading && <span className="signature-button__loader" aria-hidden="true" />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a
        {...attributes}
        href={inactive ? undefined : props.href}
        role={inactive ? "link" : undefined}
        aria-disabled={inactive || undefined}
        onClick={inactive ? undefined : props.onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button {...attributes} type={props.type ?? "button"} disabled={inactive} onClick={props.onClick}>
      {content}
    </button>
  );
}
