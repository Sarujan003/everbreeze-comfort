import { ArrowRight, BadgeCheck, Droplets, Fan, PhoneCall, ShieldCheck, Wind, Wrench, Zap } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteContent';
import { ImageWithFallback } from './ImageWithFallback';
import { ScrollReveal } from './ScrollReveal';
import { TestimonialsSection } from './TestimonialsSection';
import { ContactSection } from './ContactSection';

interface HomePageProps {
  onRequestService: () => void;
  onSelectService: (service: string) => void;
  preselectedService: string;
  prefilledNotes: string;
}

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  'fan-coil-maintenance': { src: '/src/assets/images/hvac-rooftop-service.jpg', alt: 'Technician servicing a rooftop HVAC unit' },
  'drain-pan-restoration': { src: '/src/assets/images/service_fancoil_hvac_1796626390107.jpg', alt: 'Technician servicing a condominium fan-coil unit' },
  'plumbing-services': { src: '/src/assets/images/plumbing-repair.jpg', alt: 'Technician repairing a condominium sink' },
  'electrical-services': { src: '/src/assets/images/electrical-panel-service.jpg', alt: 'Technician inspecting a condominium electrical panel' },
  'vent-duct-cleaning': { src: '/src/assets/images/hvac-technician.jpg', alt: 'Technician working on building HVAC equipment' },
  'building-maintenance': { src: '/src/assets/images/building-maintenance.jpg', alt: 'Technician completing general building maintenance' },
};

const SERVICE_ICONS = [Fan, Wrench, Droplets, Zap, Wind, ShieldCheck];

export function HomePage({ onRequestService, onSelectService, preselectedService, prefilledNotes }: HomePageProps) {
  return (
    <>
      <ScrollReveal>
        <section className="overflow-hidden bg-white pb-10 sm:pb-14">
          <div className="mx-auto w-full px-0 pt-0">
            <div className="relative isolate overflow-hidden bg-[#092248] lg:h-[calc(100svh-4rem)] lg:min-h-[620px] lg:max-h-[900px]">
              <div className="grid h-[260px] grid-cols-2 overflow-hidden sm:h-[320px] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[58%]">
                <div className="relative z-[1] overflow-hidden border-r-2 border-white bg-[#EFF3F6] lg:-mr-6 lg:border-r-0 lg:[clip-path:polygon(0_0,100%_0,94%_100%,0_100%)]">
                  <ImageWithFallback src="/src/assets/images/plumbing-repair.jpg" alt="Technician repairing plumbing beneath a condominium sink" fallbackTitle="Condominium plumbing repair" className="h-full w-full object-cover object-[center_38%] sm:object-[center_44%] lg:object-[center_48%]" />
                </div>
                <div className="relative z-[2] overflow-hidden bg-[#EFF3F6] lg:-ml-6 lg:[clip-path:polygon(6%_0,100%_0,100%_100%,0_100%)]">
                  <ImageWithFallback src="/src/assets/images/hvac-rooftop-service.jpg" alt="Technician servicing a rooftop HVAC unit" fallbackTitle="Condominium HVAC maintenance" className="h-full w-full object-cover object-[center_38%] sm:object-[center_44%] lg:object-[center_48%]" />
                </div>
              </div>

              <div className="relative z-10 -mt-20 bg-[linear-gradient(to_top,#092248_65%,rgba(9,34,72,0.92)_82%,transparent_100%)] px-5 pb-7 pt-12 text-white [clip-path:polygon(0_12%,100%_0,100%_91%,0_100%)] sm:-mt-28 sm:px-8 sm:pb-10 sm:pt-16 lg:absolute lg:inset-x-0 lg:top-[48%] lg:bottom-0 lg:m-0 lg:flex lg:min-h-0 lg:items-center lg:justify-between lg:gap-5 lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:pb-10 lg:pt-12">
                <div className="max-w-full lg:max-w-none lg:translate-y-2">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#7FE0DC] sm:text-sm">Reliable facilities support</p>
                  <h1 className="mt-2 font-editorial text-[clamp(2.5rem,5.4vw,4.5rem)] font-black uppercase leading-[0.88] tracking-[-0.025em] sm:leading-[0.92] lg:text-[clamp(3.8rem,5.8vw,6.4rem)] lg:whitespace-nowrap">
                    Facilities for every building.
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 lg:mt-5">
                    <button type="button" onClick={onRequestService} className="inline-flex items-center gap-2 rounded-md bg-[#007A77] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#009C98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-4 sm:text-base">
                      Request a service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="max-w-xs text-xs leading-relaxed text-white/90">HVAC, plumbing, electrical, and building care from one responsive team.</p>
                  </div>
                </div>
                <div className="mt-4 flex w-fit max-w-full shrink-0 items-center gap-3 lg:absolute lg:bottom-10 lg:right-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:mt-0">
                  <a href={COMPANY_INFO.phoneHref} aria-label={`Call EverBreeze Comfort at ${COMPANY_INFO.phone}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#007A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <div className="text-xs leading-tight"><span className="block text-white/75">24/7 emergency line</span><span className="mt-1 block font-semibold text-[#7FE0DC]">{COMPANY_INFO.phone}</span></div>
                </div>
              </div>

            </div>

            <div className="mx-auto mt-7 grid max-w-[1200px] grid-cols-2 gap-3 px-4 sm:mt-9 sm:grid-cols-4 sm:gap-4 sm:px-6 lg:px-8">
              {[
                { value: '6', label: 'Core trades', icon: Wrench },
                { value: '24/7', label: 'Emergency response', icon: PhoneCall },
                { value: 'GTA', label: 'Service area', icon: BadgeCheck },
                { value: '1', label: 'Accountable team', icon: ShieldCheck },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex min-h-20 items-center gap-3 border-l-2 border-[#009C98] bg-[#F8FAFB] px-4 py-3 sm:px-5">
                  <Icon className="h-5 w-5 shrink-0 text-[#007A77]" aria-hidden="true" />
                  <div><p className="font-display text-xl font-extrabold leading-none tracking-tight text-[#092248] sm:text-2xl">{value}</p><p className="mt-1 text-xs font-medium leading-snug text-[#4C5D73] sm:text-sm">{label}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="bg-[#F8FAFB] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007A77]"><span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />What we do</p>
                <h2 className="font-editorial text-4xl font-extrabold leading-[0.95] tracking-tight text-[#092248] sm:text-5xl">Services built around your property.</h2>
              </div>
              <a href="/services" className="inline-flex w-fit items-center gap-2 border-b-2 border-[#009C98] pb-1 text-sm font-bold text-[#092248] hover:text-[#007A77]">Explore all services <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, index) => {
                const image = SERVICE_IMAGES[service.id];
                const Icon = SERVICE_ICONS[index] ?? Wrench;
                return (
                  <button key={service.id} type="button" onClick={() => onSelectService(service.title)} className="group flex h-full flex-col overflow-hidden rounded-md border border-[#DCE3EA] border-b-4 border-b-[#009C98] bg-white text-left transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#007A77] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
                    <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#EFF3F6] [clip-path:polygon(0_0,100%_0,100%_82%,0_100%)] sm:h-56">
                      <ImageWithFallback src={image.src} alt={image.alt} fallbackTitle={service.title} className="image-hover-zoom h-full w-full object-cover object-center" />
                      <span className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#092248] text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    </div>
                    <div className="-mt-7 flex flex-1 flex-col px-4 pb-4 pt-8 sm:px-5 sm:pb-5">
                      <h3 className="font-editorial text-xl font-extrabold leading-[1.02] text-[#092248] group-hover:text-[#007A77]">{service.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-snug text-[#4C5D73]">{service.shortDesc}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold uppercase text-[#092248]">Request a quote <ArrowRight className="h-4 w-4 text-[#007A77]" /></span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="bg-white py-12 font-rounded lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007A77]"><span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />Here when you need us</p>
              <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.2rem)] font-extrabold leading-none tracking-tight text-[#092248] [text-wrap:balance]">Support for every property partner</h2>
            </div>
            <div className="grid overflow-hidden rounded-lg border border-[#DCE3EA] bg-white shadow-sm md:grid-cols-[1.05fr_1fr]">
              <article className="group relative z-10 min-h-[390px] overflow-hidden bg-[#092248] p-7 font-editorial text-white sm:p-10 md:-mr-[12%] md:[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)] lg:min-h-[460px] lg:p-12">
                <ImageWithFallback src="/src/assets/images/electrical-panel-service.jpg" alt="Technician inspecting a building electrical panel" fallbackTitle="Support for property managers" className="image-hover-zoom absolute inset-0 h-full w-full object-cover opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#061733]/40 to-[#092248]/35" />
                <div className="relative flex h-full max-w-lg flex-col justify-center py-4 md:pr-14 lg:pr-16">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7FE0DC]">For property managers &amp; boards</p>
                  <h3 className="mt-3 font-editorial text-3xl font-extrabold leading-[0.95] sm:text-4xl">Plan building-wide care.</h3>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90">Get a clear scope, coordinated suite access, and documented preventative maintenance for your building.</p>
                  <button type="button" onClick={onRequestService} className="mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-[#007A77] px-5 py-3 text-sm font-bold text-white hover:bg-[#009C98]">Request a building quote <ArrowRight className="h-4 w-4" /></button>
                </div>
              </article>
              <article className="flex min-h-[390px] flex-col justify-center bg-white p-7 font-rounded sm:p-10 md:pl-[14%] lg:min-h-[460px] lg:p-12 lg:pl-[15%]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007A77]">For unit owners &amp; residents</p>
                <h3 className="mt-3 font-rounded text-3xl font-extrabold leading-tight text-[#092248] sm:text-4xl">Get help for your suite.</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C5D73]">From a fan-coil issue to plumbing repairs, tell us what is happening and our team will help you with next steps.</p>
                <div className="mt-6 space-y-3 text-base text-[#0B192C]">
                  {['Fan-coil and thermostat service', 'Plumbing and electrical repairs', 'Dryer vent and ventilation cleaning'].map((item) => <p key={item} className="flex items-center gap-3"><BadgeCheck className="h-5 w-5 shrink-0 text-[#007A77]" />{item}</p>)}
                </div>
                <button type="button" onClick={onRequestService} className="mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-[#092248] px-5 py-3 text-sm font-bold text-white hover:bg-[#007A77]">Request service <ArrowRight className="h-4 w-4" /></button>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal><TestimonialsSection variant="carousel" /></ScrollReveal>
      <ScrollReveal>
        <section className="relative overflow-hidden border-y border-[#DCE3EA] bg-[#F8FAFB] py-14 sm:py-16 [clip-path:polygon(0_8%,100%_0,100%_100%,0_100%)]">
          <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#007A77]">Trusted building support</p>
            <h2 className="mt-2 font-editorial text-3xl font-extrabold leading-none tracking-tight text-[#092248] sm:text-4xl">A dependable partner for GTA properties</h2>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{['Condominium Boards', 'Property Managers', 'Building Superintendents', 'Unit Owners'].map((label) => <span key={label} className="border border-[#092248] border-t-4 border-t-[#009C98] bg-white px-4 py-4 text-base font-bold text-[#092248] shadow-sm sm:py-5">{label}</span>)}</div>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal><ContactSection preselectedService={preselectedService} prefilledNotes={prefilledNotes} /></ScrollReveal>
    </>
  );
}
