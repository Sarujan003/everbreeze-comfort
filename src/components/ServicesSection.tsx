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
    <section id="services" className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE3EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 lg:order-2 lg:self-stretch">
            {/* The selector on the right stays visible while the service details scroll. */}
            <div className="lg:sticky lg:top-24 bg-white border border-[#DCE3EA] rounded-lg divide-y divide-[#DCE3EA] overflow-hidden">
          {/* Left column: 01–06 interactive service selector */}
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-5 py-4 transition-colors duration-150 cursor-pointer flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#009C98] ${
                    isSelected
                      ? 'bg-[#092248] text-white'
                      : 'bg-white text-[#0B192C] hover:bg-[#EFF3F6]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-medium pt-1 tabular-nums shrink-0 ${
                      isSelected ? 'text-[#7FE0DC]' : 'text-[#007A77]'
                    }`}
                  >
                    {service.number}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-[15px] font-semibold leading-snug">
                      {service.title}
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed line-clamp-2 ${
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
          {/* Title and detailed service view stay together in the left column. */}
          <div key={activeService.id} className="service-detail-change lg:col-span-7 lg:order-1">
            <div className="mb-8">
              <p className="text-xs font-semibold text-[#007A77] tracking-wide mb-2">
                Integrated Building Capabilities
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#092248] [text-wrap:balance]">
                Six Essential Trades. One Accountable Contract.
              </h2>
              <p className="mt-3 text-base text-[#4C5D73] leading-[1.6]">
                Select any service below to inspect our field checklist, recommended preventative
                schedule, and typical turnaround across GTA condominiums.
              </p>
            </div>
            <div className="bg-white border border-[#DCE3EA] rounded-lg overflow-hidden">
            {activeService.image && (
              <div className="h-64 sm:h-72 w-full border-b border-[#DCE3EA] bg-[#EFF3F6] overflow-hidden">
                <ImageWithFallback
                  src={activeService.image}
                  alt={activeService.imageAlt || activeService.title}
                  fallbackTitle={activeService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4C5D73] mb-3">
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

              <h3 className="font-display text-2xl font-bold text-[#092248] tracking-tight">
                {activeService.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.65] text-[#4C5D73]">
                {activeService.fullSummary}
              </p>

              <div className="mt-6 pt-6 border-t border-[#DCE3EA]">
                <h4 className="font-display text-sm font-semibold text-[#092248] mb-3">
                  Standard Scope &amp; Field Checklist
                </h4>
                <ul className="space-y-2.5">
                  {activeService.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0B192C] leading-snug"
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

              <div className="mt-8 pt-6 border-t border-[#DCE3EA] flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#4C5D73]">
                  Available for individual suites and full-building annual contracts.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(activeService.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#092248] hover:bg-[#007A77] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]"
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
