import { ArrowRight, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onPrimaryAction: () => void;
}

const KPI_STRIP = [
  {
    value: '24/7',
    label: 'Emergency Dispatch',
    detail: 'Direct GTA technician response',
  },
  {
    value: '6 Trades',
    label: 'Under One Roof',
    detail: 'HVAC, plumbing, electrical & upkeep',
  },
  {
    value: 'Weekly',
    label: 'Site Inspections',
    detail: 'Supervised quality & safety audits',
  },
  {
    value: '100%',
    label: 'Upfront Quotes',
    detail: 'Written rates with zero hidden fees',
  },
];

export function HeroSection({ onPrimaryAction }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-[#DCE3EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric Hero Split with equal height balance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#007A77] tracking-tight mb-4">
                Toronto &amp; Greater Toronto Area · Condominium &amp; Multi-Residential Specialists
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#092248] [text-wrap:balance] max-w-xl">
                All-in-One Building Maintenance &amp; HVAC Comfort
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#4C5D73] max-w-[58ch]">
                EverBreeze Comfort partners with condominium boards, property managers, and unit owners
                across the GTA—combining fan-coil servicing, drain pan restoration, plumbing, electrical,
                duct cleaning, and superintendent support under one accountable team.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCE3EA]">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#007A77] hover:bg-[#092248] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092248]"
                >
                  <span>Schedule Building Assessment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center px-4 py-3.5 text-sm font-semibold text-[#092248] hover:text-[#007A77] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore 6 Core Services
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#4C5D73]">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#092248] hover:text-[#007A77] transition-colors tabular-nums"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#009C98]" aria-hidden="true" />
                  <span>24/7 Emergency Line: {COMPANY_INFO.phone}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>WSIB Insured &amp; Commercial Liability Covered</span>
                <span aria-hidden="true">·</span>
                <span>{COMPANY_INFO.domain}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-lg overflow-hidden border border-[#DCE3EA] bg-[#EFF3F6]">
              <ImageWithFallback
                src="/src/assets/images/hero_condo_toronto_1796626389294.jpg"
                alt="Modern Toronto glass condominium residential towers serviced by EverBreeze Comfort"
                fallbackTitle="Toronto Condominium Building Maintenance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061733]/85 via-[#061733]/40 to-transparent p-6">
                <p className="text-xs font-medium text-[#7FE0DC] tracking-wide">
                  Greater Toronto Area Service Network
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white max-w-md">
                  Dedicated mechanical &amp; building care for Toronto, Markham, North York, Vaughan, Mississauga, Ajax &amp; Pickering.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Summary Strip below the split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DCE3EA] rounded-lg bg-[#F8FAFB] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE3EA]">
          {KPI_STRIP.map((item) => (
            <div key={item.label} className="px-6 py-5">
              <div className="font-display text-2xl font-bold text-[#092248] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0B192C]">{item.label}</div>
              <div className="mt-0.5 text-xs text-[#4C5D73]">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
