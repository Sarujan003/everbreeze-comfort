import { COMPANY_INFO, SERVICES } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-[#061733] text-slate-300 border-t border-[#092248]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 lg:gap-12 pb-10 border-b border-slate-800">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="inline-block bg-black rounded-md p-2.5 border border-slate-800 mb-4">
              <img
                src="/assets/aistudio/Logo2_1bff06c7.jpeg"
                alt="EverBreeze Comfort EBC logo"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              All-in-one condominium maintenance, HVAC fan-coil servicing, drain pan restoration,
              plumbing, electrical, and 24/7 emergency dispatch across the Greater Toronto Area.
            </p>
            <div className="mt-5 text-sm text-slate-400 space-y-2">
              <div>{COMPANY_INFO.address}</div>
              <div>
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {COMPANY_INFO.phone}
                </a>
                <span aria-hidden="true" className="px-1">·</span>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              Core Building Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    className="hover:text-[#7FE0DC] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation & Service Areas */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              Company &amp; GTA Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-slate-300 mb-6">
              <li>
                <a href="/" className="hover:text-[#7FE0DC] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/why-us" className="hover:text-[#7FE0DC] transition-colors">
                  Why Choose EBC
                </a>
              </li>
              <li>
                <a href="/estimator" className="hover:text-[#7FE0DC] transition-colors">
                  Scope Estimator
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#7FE0DC] transition-colors">
                  About &amp; Careers
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#7FE0DC] transition-colors">
                  24/7 Dispatch
                </a>
              </li>
            </ul>
            <p className="text-sm text-slate-400 leading-relaxed">
              Serving {COMPANY_INFO.serviceAreas.join(', ')}.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.domain}). All rights reserved.
          </div>
          <div>WSIB Covered <span aria-hidden="true">·</span> Commercial Liability Insured <span aria-hidden="true">·</span> 24/7 Emergency Support</div>
        </div>
      </div>
    </footer>
  );
}
