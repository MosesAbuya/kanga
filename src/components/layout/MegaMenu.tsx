"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: NavLink[];
}

export function MegaMenu({ isOpen, onClose, navigation }: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`mega-menu-backdrop${isOpen ? " is-open" : ""}`}
      aria-hidden={!isOpen}
      onMouseDown={isOpen ? onClose : undefined}
    >
      <div
        className={`mega-menu${isOpen ? " is-open" : ""}`}
        id="mega-menu"
        ref={menuRef}
        role="dialog"
        aria-modal={isOpen || undefined}
        aria-hidden={!isOpen}
        inert={!isOpen}
        aria-label="Site menu"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mega-menu-panel mega-menu-primary">
          <p className="eyebrow">Explore Kanga</p>
          <nav aria-label="Main menu">
            <ul>
              {navigation.map((link, index) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={onClose}>
                    <span className="menu-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mega-menu-panel mega-menu-secondary">
          <button className="menu-close" type="button" onClick={onClose}>
            Close menu <span aria-hidden="true">×</span>
          </button>
          <p className="eyebrow">Kanga Senior School</p>
          <p className="mega-menu-motto">Excellence and Faithful Service</p>
          <p className="mega-menu-location">
            Kisii-Migori Highway<br />
            South Kamagambo, Rongo
          </p>
          <Link className="text-link" href="/contact" onClick={onClose}>
            Contact the school <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
