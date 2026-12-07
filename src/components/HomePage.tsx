import { ArrowRight, BadgeCheck, Clock3, PhoneCall, ShieldCheck, Wrench } from 'lucide-react';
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

const HIGHLIGHTS = [
  { title: '24/7 Emergency Service', image: '/src/assets/images/about_property_inspection_1796626392080.jpg', copy: 'A live response for urgent building issues, with clear updates from dispatch through completion.' },
  { title: 'One Accountable Team', image: '/src/assets/images/service_fancoil_hvac_1796626390107.jpg', copy: 'Coordinate HVAC, plumbing, electrical, ventilation, and building care through one partner.' },
  { title: 'Built for Condominiums', image: '/src/assets/images/service_duct_ventilation_1796626390327.jpg', copy: 'Respectful suite access, organized scheduling, and documented work for residents and managers.' },
];

export function HomePage({ onRequestService, onSelectService, preselectedService, prefilledNotes }: HomePageProps) {
  return (
    <>
      <ScrollReveal>
      <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-[#092248]">
        <ImageWithFallback
          src="/src/assets/images/hero_condo_toronto_1796626389294.jpg"
          alt="Condominium buildings in Toronto"
          fallbackTitle="Condominium care across the Greater Toronto Area"
          className="hero-image-drift absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061733]/90 via-[#092248]/65 to-[#092248]/15" />
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1200px] items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#7FE0DC]">Toronto &amp; Greater Toronto Area</p>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-tight [text-wrap:balance]">
              Building care, all under one roof.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-white/90 sm:text-lg">
              HVAC, plumbing, electrical, ventilation, and condominium maintenance from one responsive team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={onRequestService} className="inline-flex items-center gap-2 rounded-md bg-[#007A77] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#009C98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Request a service <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a href={COMPANY_INFO.phoneHref} className="inline-flex items-center gap-2 rounded-md border border-white/60 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phone}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#7FE0DC]" /> 24/7 emergency dispatch</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#7FE0DC]" /> WSIB &amp; liability insured</span>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-lg border border-[#DCE3EA] bg-[#F8FAFB] p-7 sm:p-9 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#007A77]">About EverBreeze Comfort</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#092248] sm:text-3xl">A better way to care for your property.</h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#4C5D73]">
              We help condominium boards, property managers, and unit owners keep buildings comfortable and running smoothly. One coordinated team handles essential maintenance with clear scopes, reliable scheduling, and careful work inside every suite.
            </p>
            <a href="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#007A77] hover:text-[#092248]">Meet the team <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {HIGHLIGHTS.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-lg border border-[#DCE3EA] bg-white">
                <ImageWithFallback src={item.image} alt="EverBreeze building maintenance work" fallbackTitle={item.title} className="image-hover-zoom h-36 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-[#092248]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4C5D73]">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="bg-[#F8FAFB] py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#007A77]">What we do</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#092248]">Our Services</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4C5D73]">Practical building support, planned around your property and residents.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <button key={service.id} type="button" onClick={() => onSelectService(service.title)} className="group flex h-full flex-col items-start rounded-lg border border-[#DCE3EA] bg-white p-5 text-left transition-colors hover:border-[#009C98] hover:bg-[#FBFDFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009C98]">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE3EA] text-[#007A77]"><Wrench className="h-4 w-4" /></span>
                <span className="font-display text-base font-bold text-[#092248] group-hover:text-[#007A77]">{service.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-[#4C5D73]">{service.shortDesc}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#007A77]">Request a quote <ArrowRight className="h-3.5 w-3.5" /></span>
              </button>
            ))}
          </div>
          <div className="mt-7 text-center"><a href="/services" className="inline-flex items-center gap-2 rounded-md border border-[#092248] px-5 py-2.5 text-sm font-semibold text-[#092248] hover:bg-[#092248] hover:text-white">Explore all services <ArrowRight className="h-4 w-4" /></a></div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#007A77]">Here when you need us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#092248]">Support for every property partner</h2>
          </div>
          <div className="grid overflow-hidden rounded-lg border border-[#DCE3EA] md:grid-cols-2">
            <article className="group relative min-h-64 overflow-hidden bg-[#092248] p-7 text-white sm:p-9">
              <ImageWithFallback src="/src/assets/images/about_property_inspection_1796626392080.jpg" alt="Property team reviewing building maintenance" fallbackTitle="Support for property managers" className="image-hover-zoom absolute inset-0 h-full w-full object-cover opacity-25" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#7FE0DC]">For property managers &amp; boards</p>
                <h3 className="mt-2 font-display text-2xl font-bold">Plan building-wide care.</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">Get a clear scope, coordinated suite access, and documented preventative maintenance for your building.</p>
                <button type="button" onClick={onRequestService} className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#092248] hover:bg-[#7FE0DC]">Request a building quote <ArrowRight className="h-4 w-4" /></button>
              </div>
            </article>
            <article className="bg-[#EFF3F6] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#007A77]">For unit owners &amp; residents</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#092248]">Get help for your suite.</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4C5D73]">From a fan-coil issue to plumbing repairs, tell us what is happening and our team will help you with next steps.</p>
              <div className="mt-5 space-y-2 text-sm text-[#092248]">
                {['Fan-coil and thermostat service', 'Plumbing and electrical repairs', 'Dryer vent and ventilation cleaning'].map((item) => <p key={item} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-[#007A77]" />{item}</p>)}
              </div>
              <button type="button" onClick={onRequestService} className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#007A77] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#092248]">Request service <ArrowRight className="h-4 w-4" /></button>
            </article>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <TestimonialsSection variant="carousel" />
      </ScrollReveal>

      <ScrollReveal>
      <section className="border-y border-[#DCE3EA] bg-[#F8FAFB] py-10">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#007A77]">Trusted building support</p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#092248]">A dependable partner for GTA properties</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {['Condominium Boards', 'Property Managers', 'Building Superintendents', 'Unit Owners'].map((label) => <span key={label} className="rounded-md border border-[#DCE3EA] bg-white px-4 py-3 text-sm font-semibold text-[#4C5D73]">{label}</span>)}
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
      <ContactSection preselectedService={preselectedService} prefilledNotes={prefilledNotes} />
      </ScrollReveal>
    </>
  );
}
