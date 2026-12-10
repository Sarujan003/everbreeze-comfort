import { WHY_CHOOSE_PILLARS } from '../data/siteContent';
import { ImageWithFallback } from './ImageWithFallback';

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="border-b border-[#DCE3EA] bg-[#F8FAFB] py-14 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Visual proof & editorial summary */}
          <div className="flex flex-col lg:col-span-5 lg:justify-between">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#007A77]">
                <span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />
                Why Property Managers Choose EBC
              </p>
              <h2 className="font-editorial text-[clamp(2.8rem,4.5vw,4rem)] font-extrabold leading-[0.9] tracking-tight text-[#092248] [text-wrap:balance]">
                Accountability Built Around Property Operations
              </h2>
              <p className="mt-4 text-base leading-[1.5] text-[#4C5D73] sm:text-lg">
                Managing multiple trades across high-rise suites creates billing disputes and
                scheduling gaps. EverBreeze Comfort eliminates contractor hand-offs with clear rates,
                weekly supervisor audits, and round-the-clock dispatch.
              </p>
            </div>

            <div className="relative mt-7 aspect-[4/3] overflow-hidden border border-[#092248] bg-[#EFF3F6] [clip-path:polygon(3%_0,100%_0,96%_88%,92%_100%,0_100%)] lg:mt-8">
              <span className="absolute inset-y-0 left-0 z-10 w-2 bg-[#009C98]" />
              <ImageWithFallback
                src="/src/assets/images/about_property_inspection_1796626392080.jpg"
                alt="EverBreeze Comfort property manager and mechanical technician reviewing building schematics in a clean mechanical room"
                fallbackTitle="Weekly Mechanical Room & Site Inspections"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right column: individual outlined pillar cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 lg:gap-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex min-h-[230px] flex-col justify-between border-2 border-[#DCE3EA] bg-white p-5 transition-colors hover:border-[#007A77] sm:min-h-[250px] sm:p-6 [clip-path:polygon(0_0,100%_0,100%_94%,96%_100%,0_100%)]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#4C5D73]">
                    <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-sm bg-[#EFF3F6] px-1 font-mono font-bold text-[#092248] tabular-nums">
                      {pillar.number}
                    </span>
                    <span className="font-editorial text-base font-semibold text-[#092248] tabular-nums sm:text-lg">
                      {pillar.metricValue}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold leading-[0.98] tracking-tight text-[#092248] sm:text-[1.7rem]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.5] text-[#4C5D73] sm:text-base">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#DCE3EA] pt-3 text-xs font-bold uppercase tracking-wide text-[#007A77]">
                  {pillar.metricLabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
