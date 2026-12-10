import Image from "next/image";
import Link from "next/link";

export function Logo({
  href,
  className,
}: {
  href?: string;
  className?: string;
}) {
  const logoHref = href || "/";
  return (
    <Link
      href={logoHref}
      className={`brand-lockup ${className ?? ""}`.trim()}
      aria-label="Kanga School home"
    >
      <Image
        className="brand-crest"
        src="/media/logo/logo-640w.webp"
        alt=""
        width={80}
        height={80}
        sizes="(max-width: 640px) 64px, 80px"
      />
      <span className="brand-type">Kanga School</span>
    </Link>
  );
}