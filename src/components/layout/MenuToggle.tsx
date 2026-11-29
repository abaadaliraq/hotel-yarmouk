import type { MouseEventHandler } from "react";
import { Menu } from "lucide-react";

export const menuId = "hotel-menu";
export type OpenMenu = MouseEventHandler<HTMLButtonElement>;

export function MenuToggle({ label, open, onClick }: {
  label: string;
  open: boolean;
  onClick: OpenMenu;
}) {
  return (
    <button
      className="icon-button"
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      aria-controls={menuId}
      aria-expanded={open}
      onClick={onClick}
    >
      <Menu aria-hidden size={28} strokeWidth={1.15} />
    </button>
  );
}
