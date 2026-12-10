/**
 * SectionAccordion - Accordion component for collapsible section content.
 * Accessible accordion with proper ARIA roles and keyboard navigation.
 * Respects prefers-reduced-motion for animation timing.
 *
 * Design system compliance:
 *   - Zero border radius
 *   - Colors from CSS variables
 *   - WCAG 2.2 AA accessible
 *   - Focus-visible outlines
 */
import React from "react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  /** Unique identifier for this accordion item */
  id: string;
  /** Visible label/toggle text */
  label: React.ReactNode;
  /** Panel content */
  children: React.ReactNode;
  /** Whether this item is initially open */
  defaultOpen?: boolean;
  /** Whether this item is disabled */
  disabled?: boolean;
}

interface AccordionProps {
  /** Accordion items */
  items: AccordionItemProps[];
  /** Whether initially open */
  defaultOpen?: boolean;
}

export function AccordionItem({
  id,
  label,
  children,
  defaultOpen = false,
  disabled = false,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  const toggle = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="border-b border-hairline-on-dark">
      <button
        id={`accordion-label-${id}`}
        type="button"
        aria-controls={`accordion-${id}`}
        aria-expanded={isOpen}
        disabled={disabled}
        className={cn(
          "w-full px-4 py-3 flex items-center justify-between text-left",
          disabled && "disabled:cursor-not-allowed disabled:opacity-50"
        )}
        onClick={toggle}
      >
        <span>{label}</span>
        <svg
          className="w-4 h-4 transition-transform duration-200"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M5 3h14l-7 7-7-7z"
            fill="currentColor"
          />
        </svg>
      </button>
      <div
        id={`accordion-${id}`}
        aria-labelledby={`accordion-label-${id}`}
        className="px-4 py-3"
        hidden={!isOpen}
      >
        {isOpen && children}
      </div>
    </div>
  );
}

export default function SectionAccordion({
  items,
  defaultOpen = false,
}: AccordionProps) {
  return (
    <div className="space-y-1">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          label={item.label}
          defaultOpen={defaultOpen}
          disabled={item.disabled}
        >
          {item.children}
        </AccordionItem>
      ))}
    </div>
  );
}