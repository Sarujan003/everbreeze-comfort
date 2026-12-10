import { useState } from 'react';
import { ArrowRight, Check, Clock, Calendar } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService: ServiceItem =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section id="services" className="border-b border-[#DCE3EA] bg-[#F8FAFB] py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-7 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <div className="mb-7 lg:mb-8">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#007A77]"><span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />Integrated Building Capabilities</p>
              <h2 className="font-editorial text-[clamp(2.5rem,4.5vw,3.8rem)] font-extrabold leading-[0.9] tracking-tight text-[#092248] [text-wrap:balance]">
                Six Essential Trades.<br />One Accountable Contract.
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4C5D73]">
                Select any service below to inspect our field checklist, recommended preventative schedule, and typical turnaround across GTA condominiums.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-stretch">
            {/* The selector on the right stays visible while the service details scroll. */}
            <div className="divide-y divide-[#DCE3EA] overflow-hidden rounded-lg border border-[#DCE3EA] bg-white lg:sticky lg:top-24 lg:z-20">
          {/* Left column: 01–06 interactive service selector */}
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-pressed={isSelected}
                  className={`relative flex w-full cursor-pointer items-start gap-4 px-4 py-4 text-left transition-all duration-200 ease-out hover:translate-x-0.5 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#009C98] sm:px-5 ${
                    isSelected
                      ? 'z-10 bg-[#092248] text-white [clip-path:polygon(0_0,100%_0,100%_88%,0_100%)] before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:bg-[#009C98]'
                      : 'bg-white text-[#0B192C] hover:bg-[#EFF3F6]'
                  }`}
                >
                  <span className={`inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-sm px-1 font-mono text-xs font-bold tabular-nums ${isSelected ? 'bg-[#007A77] text-white' : 'bg-[#EFF3F6] text-[#092248]'}`}>
                    {service.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-editorial text-lg font-bold leading-tight sm:text-xl">
                      {service.title}
                    </div>
                    <p
                      className={`mt-1 line-clamp-2 text-sm leading-snug ${
                        isSelected ? 'text-slate-200' : 'text-[#4C5D73]'
                      }`}
                    >
                      {service.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          </div>
          {/* Selected service details sit below the introduction and beside the selector. */}
          <div key={activeService.id} aria-live="polite" className="service-detail-change lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <div className="overflow-hidden border border-[#092248] bg-white shadow-sm [clip-path:polygon(2%_0,100%_0,98%_100%,0_100%)]">
            {activeService.image && (
              <div className="h-52 w-full overflow-hidden border-b border-[#DCE3EA] bg-[#EFF3F6] sm:h-60 lg:h-64 [clip-path:polygon(0_0,100%_0,100%_84%,0_100%)]">
                <ImageWithFallback
                  src={activeService.image}
                  alt={activeService.imageAlt || activeService.title}
                  fallbackTitle={activeService.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )}

            <div className="px-5 pb-6 pt-2 sm:px-7 sm:pb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#4C5D73] sm:gap-3">
                <span className="font-mono font-medium text-[#007A77] tabular-nums">
                  Service {activeService.number}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#092248]" aria-hidden="true" />
                  <span>{activeService.cadence}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#092248]" aria-hidden="true" />
                  <span>{activeService.turnaround}</span>
                </span>
              </div>

              <h3 className="font-editorial text-3xl font-extrabold leading-none tracking-tight text-[#092248] sm:text-4xl">
                {activeService.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4C5D73] sm:text-base">
                {activeService.fullSummary}
              </p>

              <div className="mt-5 border-t border-[#DCE3EA] pt-5">
                <h4 className="mb-3 font-editorial text-xl font-bold text-[#092248]">
                  Standard Scope &amp; Field Checklist
                </h4>
                <ul className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                  {activeService.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#0B192C]"
                    >
                      <Check
                        className="w-4 h-4 text-[#009C98] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3EA] pt-5">
                <p className="text-xs text-[#4C5D73]">
                  Available for individual suites and full-building annual contracts.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(activeService.title)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#092248] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]"
                >
                  <span>Request Service Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
