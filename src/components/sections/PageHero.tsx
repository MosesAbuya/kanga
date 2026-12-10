import Reveal from '@/components/motion/Reveal';
import ScrollLineSegment from '@/components/motion/ScrollLineSegment';
import CTABand from '@/components/sections/CTABand';
import '@/app/globals.css';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function PageHero({ title, subtitle, ctaText = 'next page', ctaHref = '/' }: PageHeroProps) {
  return (
    <section className="relative" data-scrollline-section>
      <ScrollLineSegment />
      <div className="bg-black">
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">
          <Reveal>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </Reveal>
          {subtitle && (
            <p className="text-xl text-white mb-8">
              {subtitle}
            </p>
          )}
          <CTABand
            href={ctaHref}
            text={ctaText}
            className="mx-auto"
          />
        </div>
      </div>
    </section>
  );
}