import { WHY_CHOOSE_PILLARS } from '../data/siteContent';
import { ImageWithFallback } from './ImageWithFallback';

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 lg:py-20 bg-white border-b border-[#DCE3EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Visual proof & editorial summary */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#007A77] tracking-wide mb-2">
                Why Property Managers Choose EBC
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#092248] [text-wrap:balance]">
                Accountability Built Around Property Operations
              </h2>
              <p className="mt-3 text-base text-[#4C5D73] leading-[1.65]">
                Managing multiple trades across high-rise suites creates billing disputes and
                scheduling gaps. EverBreeze Comfort eliminates contractor hand-offs with clear rates,
                weekly supervisor audits, and round-the-clock dispatch.
              </p>
            </div>

            <div className="mt-8 rounded-lg overflow-hidden border border-[#DCE3EA] bg-[#EFF3F6] aspect-[4/3]">
              <ImageWithFallback
                src="/src/assets/images/about_property_inspection_1796626392080.jpg"
                alt="EverBreeze Comfort property manager and mechanical technician reviewing building schematics in a clean mechanical room"
                fallbackTitle="Weekly Mechanical Room & Site Inspections"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right column: 2x2 architectural grid without nested cards or thick left bars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-[#DCE3EA] rounded-lg divide-y sm:divide-y-0 bg-[#F8FAFB]">
            {WHY_CHOOSE_PILLARS.map((pillar, index) => (
              <div
                key={pillar.number}
                className={`p-6 sm:p-7 flex flex-col justify-between bg-white ${
                  index % 2 === 0 ? 'sm:border-r sm:border-[#DCE3EA]' : ''
                } ${index < 2 ? 'sm:border-b sm:border-[#DCE3EA]' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4C5D73] mb-3">
                    <span className="font-mono font-medium text-[#007A77] tabular-nums">
                      {pillar.number}.
                    </span>
                    <span className="font-medium text-[#092248] tabular-nums">
                      {pillar.metricValue}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#092248] tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#4C5D73]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE3EA] text-xs text-[#4C5D73]">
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
