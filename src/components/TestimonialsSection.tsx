import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';

interface TestimonialsSectionProps {
  variant?: 'grid' | 'carousel';
}

export function TestimonialsSection({ variant = 'grid' }: TestimonialsSectionProps) {
  const isCarousel = variant === 'carousel';
  const railRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const move = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(rail.clientWidth, 1);
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
    const next = direction > 0 && atEnd ? 0 : Math.max(0, rail.scrollLeft + step * direction);
    rail.scrollTo({ left: next, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (!isCarousel || paused) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [isCarousel, paused]);

  return (
    <section id="reviews" className={`py-12 lg:py-16 bg-white border-b border-[#DCE3EA] ${isCarousel ? 'overflow-hidden' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#007A77] tracking-wide mb-2">
              Client &amp; Property Manager Feedback
            </p>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-tight text-[#092248] [text-wrap:balance]">
              What our clients say
            </h2>
          </div>
          {isCarousel ? (
            <div className="flex items-center gap-2 self-end">
              <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EA] text-[#092248] transition-colors hover:border-[#009C98] hover:text-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EA] text-[#092248] transition-colors hover:border-[#009C98] hover:text-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : <p className="text-sm text-[#4C5D73]">Feedback across GTA fan-coil, plumbing, duct cleaning, and emergency calls.</p>}
        </div>

        <div
          ref={railRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}
          onScroll={(event) => setActiveIndex(Math.min(TESTIMONIALS.length - 1, Math.round(event.currentTarget.scrollLeft / Math.max(event.currentTarget.clientWidth, 1))))}
          aria-label={isCarousel ? 'Client testimonials' : undefined}
          aria-roledescription={isCarousel ? 'carousel' : undefined}
          className={isCarousel ? 'flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'}
        >
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className={`bg-[#F8FAFB] border border-[#DCE3EA] rounded-lg p-6 sm:p-8 flex flex-col justify-between ${isCarousel ? 'w-full min-w-full snap-start' : idx === 0 ? 'lg:col-span-2 bg-white' : ''}`}
            >
              <div>
                <div className="text-xs font-medium text-[#007A77] mb-3">
                  {item.serviceTag}
                </div>
                <blockquote className="text-[15px] leading-[1.65] text-[#0B192C]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCE3EA]">
                <div className="text-xs font-semibold text-[#092248] mb-1.5">
                  Outcome: <span className="font-normal text-[#4C5D73]">{item.outcome}</span>
                </div>
                <div className="text-xs text-[#4C5D73]">
                  <span className="font-semibold text-[#0B192C]">{item.name}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.role}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.property}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        {isCarousel && <div className="mt-4 flex justify-center gap-2" aria-label="Testimonial position">
          {TESTIMONIALS.map((item, index) => <span key={item.id} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-[#007A77]' : 'w-1.5 bg-[#DCE3EA]'}`} />)}
        </div>}
      </div>
    </section>
  );
}
