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
    <section id="reviews" className={`bg-white py-14 lg:py-16 ${isCarousel ? 'overflow-hidden' : 'border-b border-[#DCE3EA]'}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007A77]">
              {isCarousel && <span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />}
              Client &amp; Property Manager Feedback
            </p>
            <h2 className={`font-display font-extrabold tracking-tight text-[#092248] [text-wrap:balance] ${isCarousel ? 'text-[clamp(2.2rem,4vw,3.2rem)] leading-none' : 'text-[clamp(1.5rem,3vw,2rem)]'}`}>
              What our clients say
            </h2>
          </div>
          {isCarousel ? (
            <div className="flex items-center gap-2 self-end">
              <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="inline-flex h-11 w-11 items-center justify-center border border-[#DCE3EA] bg-[#092248] text-white transition-colors hover:bg-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="inline-flex h-11 w-11 items-center justify-center border border-[#DCE3EA] bg-[#092248] text-white transition-colors hover:bg-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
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
              className={`flex flex-col justify-between transition-[border-color,transform,box-shadow] duration-300 ${isCarousel ? 'min-h-[260px] w-full min-w-full snap-start border-y border-r border-[#DCE3EA] border-l-[6px] border-l-[#009C98] bg-[#F8FAFB] p-6 sm:min-h-[290px] sm:p-9 md:p-10 [clip-path:polygon(1.5%_0,100%_0,98.5%_100%,0_100%)]' : 'rounded-lg border border-[#DCE3EA] bg-[#F8FAFB] p-6 hover:-translate-y-0.5 hover:border-[#009C98] hover:shadow-sm sm:p-8'} ${!isCarousel && idx === 0 ? 'lg:col-span-2 bg-white' : ''}`}
            >
              <div>
                <div className={`mb-3 font-bold uppercase tracking-[0.12em] text-[#007A77] ${isCarousel ? 'text-sm' : 'text-xs'}`}>
                  {item.serviceTag}
                </div>
                <blockquote className={`${isCarousel ? 'font-editorial text-[clamp(1.4rem,2.5vw,2.15rem)] font-bold leading-[1.08] tracking-tight' : 'text-[15px] leading-[1.65]'} text-[#0B192C]`}>
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className={`mt-6 pt-4 ${isCarousel ? 'border-t border-[#DCE3EA]' : 'border-t border-[#DCE3EA]'}`}>
                <div className={`mb-1.5 font-semibold text-[#092248] ${isCarousel ? 'text-sm' : 'text-xs'}`}>
                  Outcome: <span className="font-normal text-[#4C5D73]">{item.outcome}</span>
                </div>
                <div className={`${isCarousel ? 'text-sm' : 'text-xs'} text-[#4C5D73]`}>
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
          {TESTIMONIALS.map((item, index) => <span key={item.id} className={`h-2 transition-all ${index === activeIndex ? 'w-7 -skew-x-12 bg-[#009C98]' : 'w-2 bg-[#092248]'}`} />)}
        </div>}
      </div>
    </section>
  );
}
