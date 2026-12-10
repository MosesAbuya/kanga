import type { RefObject } from "react";

interface MenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}

export default function MenuButton({
  isOpen,
  onClick,
  buttonRef,
}: MenuButtonProps) {
  return (
    <button
      ref={buttonRef}
      className="site-menu-button"
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-controls="mega-menu"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <span className={`menu-icon${isOpen ? " menu-icon-open" : ""}`} aria-hidden="true">
        <span />
        <span />
      </span>
    </button>
  );
}
