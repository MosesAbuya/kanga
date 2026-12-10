/**
 * SectionCard - Reusable card section for displaying content blocks.
 */
import { cn } from "@/lib/utils";

interface SectionCardProps {
  /** Card header title */
  title: string;
  /** Card body content */
  children: React.ReactNode;
  /** Optional card variant */
  variant?: "default" | "primary" | "secondary";
  /** Optional className overrides */
  className?: string;
}

/**
 * SectionCard - A reusable, accessible card for content blocks.
 */
export default function SectionCard({
  title,
  children,
  variant = "default",
  className,
}: SectionCardProps) {
  const cardClasses = cn(
    "bg-white border-t border-hairline",
    variant === "primary" && "bg-maroon-deep text-white",
    variant === "secondary" && "bg-[var(--color-paper)]",
    className
  );

  return (
    <div
      className={cardClasses}
      role="region"
      aria-label={`KANGA High School card: ${title}`}
    >
      <h3 className="p-4 border-b border-hairline-on-dark border-b mb-4">
        {title}
      </h3>
      <div className="p-4">{children}</div>
    </div>
  );
}