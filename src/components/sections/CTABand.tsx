import { cn } from '@/lib/utils';
import '@/app/globals.css';

interface CTABandProps {
  href: string;
  text: string;
  className?: string;
}

export default function CTABand({ href, text, className }: CTABandProps) {
  return (
    <a
      href={href}
      className={cn(
        'button-link',
        className
      )}
    >
      {text}
    </a>
  );
}