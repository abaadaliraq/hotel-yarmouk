import type { Facility } from "@/config/facilities";

const customPaths = {
  swimming: "M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M5 13l5-5 4 3 3 4M13 12l-4 3M20 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  waterSlide: "M3 18h18M3 14V4h6v3M3 7h6c1.5 0 2 .8 2.6 2.3L13 13c.4.8 1 1 2 1h6M3 10h5l2 4c1 2 2 3 4.5 3H19M6 10v8M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1",
  lotus: "M12 19C7 16 6.7 10 12 4c5.3 6 5 12 0 15ZM12 19c-5.6.5-9-2.8-9.5-8.5 3.1 0 5 .8 6.4 2M12 19c5.6.5 9-2.8 9.5-8.5-3.1 0-5 .8-6.4 2",
  steam: "M6 15c-3-3 3-5 0-8M12 15c-3-4 3-6 0-10M18 15c-3-3 3-5 0-8M3 18h18M6 21h12",
  rings: "M14 15a5.5 5.5 0 1 1-4-5.3M20 15a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0ZM14.5 9.5 11 5l1.7-2h3.6L18 5l-3.5 4.5ZM11 5h7",
};

export function FacilityIcon({ icon }: { icon: Facility["icon"] }) {
  const props = {
    className: "facility-icon",
    width: 34,
    height: 34,
    strokeWidth: 1.2,
    "aria-hidden": true,
    focusable: false,
  } as const;

  if (typeof icon !== "string") {
    const Icon = icon;
    return <Icon {...props} />;
  }

  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d={customPaths[icon]} />
    </svg>
  );
}
