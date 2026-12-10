import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteContent';
import { supabase } from '../lib/supabase';

interface ContactSectionProps {
  preselectedService: string;
  prefilledNotes: string;
}

export function ContactSection({ preselectedService, prefilledNotes }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [urgency, setUrgency] = useState<'standard' | 'emergency'>('standard');
  const [details, setDetails] = useState(prefilledNotes || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketId, setTicketId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledNotes) {
      setDetails(prefilledNotes);
    }
  }, [prefilledNotes]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please complete your full name, email address, and phone number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (for example, name@company.ca).');
      return;
    }

    const digitsCount = phone.replace(/\D/g, '').length;
    if (digitsCount < 10) {
      setErrorMsg('Please enter a valid 10-digit North American phone number.');
      return;
    }

    if (!supabase) {
      setErrorMsg('Quote request submission is not configured yet. Please contact us by phone or email.');
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke('send-quote-request', {
      body: { name: name.trim(), organization: organization.trim() || null, email: email.trim(),
        phone: phone.trim(), service, urgency, details: details.trim() || null },
    });
    setSubmitting(false);
    if (error) { setErrorMsg('We could not submit your request. Please try again or call us directly.'); return; }
    setTicketId(data.reference as string);
  };

  const resetForm = () => {
    setTicketId('');
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setDetails('');
    setUrgency('standard');
    setErrorMsg('');
  };

  return (
    <section id="contact" className="bg-[#F8FAFB] py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Dispatch, Office Hours & Location */}
          <div className="space-y-6 lg:col-span-5 lg:pt-2">
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#007A77]">
                <span className="h-1.5 w-5 -skew-x-12 bg-[#009C98]" />
                Contact &amp; 24/7 Emergency Dispatch
              </p>
              <h2 className="font-editorial text-[clamp(2.5rem,4vw,3.6rem)] font-extrabold leading-[0.94] tracking-tight text-[#092248] [text-wrap:balance]">
                Request an Upfront Quote or Immediate Service
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-[1.35] text-[#4C5D73]">
                Speak directly with our Toronto operations desk for condominium maintenance
                proposals, in-suite fan-coil repairs, or urgent 24/7 dispatch.
              </p>
            </div>

            <div className="divide-y divide-[#DCE3EA] border border-[#092248] border-l-[6px] border-l-[#009C98] bg-white [clip-path:polygon(3%_0,100%_0,100%_100%,0_100%)]">
              <div className="flex items-start gap-3.5 p-5 sm:p-6">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#007A77]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#4C5D73]">
                    Phone &amp; 24/7 Emergency Dispatch
                  </div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-editorial text-2xl font-bold text-[#092248] transition-colors hover:text-[#007A77] tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5 sm:p-6">
                <Mail className="w-5 h-5 text-[#007A77] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#4C5D73]">Email Proposals Desk</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-sm text-[#092248] hover:text-[#007A77] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5 sm:p-6">
                <MapPin className="w-5 h-5 text-[#007A77] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-[#4C5D73]">Toronto Office</div>
                  <div className="text-sm font-medium text-[#092248]">{COMPANY_INFO.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5 sm:p-6">
                <Clock className="w-5 h-5 text-[#007A77] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <div className="text-xs font-medium text-[#4C5D73] mb-2">Working Hours</div>
                  <dl className="space-y-1.5 text-xs">
                    {COMPANY_INFO.hours.map((row) => (
                      <div key={row.day} className="flex justify-between gap-4">
                        <dt className="text-[#4C5D73]">{row.day}</dt>
                        <dd className="font-semibold text-[#092248] tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture & Service Request Form */}
          <div className="border border-[#092248] border-t-4 border-t-[#009C98] bg-white p-5 shadow-sm sm:p-8 lg:col-span-7 lg:p-9 [clip-path:polygon(2%_0,100%_0,100%_96%,98%_100%,0_100%,0_8%)]">
            {ticketId ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#007A77]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Service Request Logged</span>
                </div>
                <h3 className="mt-2 font-editorial text-3xl font-bold text-[#092248]">
                  Reference #{ticketId}
                </h3>
                <p className="mt-2 text-sm text-[#4C5D73] leading-relaxed">
                  Thank you, <strong className="text-[#092248]">{name}</strong>. Your inquiry for{' '}
                  <strong className="text-[#092248]">{service}</strong> ({urgency === 'emergency' ? '24/7 Priority Dispatch' : 'Standard Estimate'}) has been routed to our GTA dispatch desk.
                </p>

                <div className="mt-5 p-4 rounded-md bg-[#F8FAFB] border border-[#DCE3EA] text-xs space-y-1.5 text-[#4C5D73]">
                  <div>
                    <span className="font-semibold text-[#092248]">Contact Phone:</span>{' '}
                    <span className="tabular-nums">{phone}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#092248]">Confirmation Sent To:</span>{' '}
                    {email}
                  </div>
                  {urgency === 'emergency' && (
                    <div className="pt-1 font-medium text-[#007A77]">
                      For active water leaks or no-heat emergencies requiring immediate shut-off, also call {COMPANY_INFO.phone} directly.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 px-5 py-2.5 text-sm font-semibold text-[#092248] bg-[#EFF3F6] hover:bg-[#DCE3EA] rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCE3EA]">
                  <h3 className="font-editorial text-2xl font-bold text-[#092248]">
                    Service &amp; Quote Request Form
                  </h3>
                  <span className="text-xs text-[#4C5D73]">Upfront written estimate</span>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Priority Toggle */}
                <div>
                  <span className="block text-xs font-semibold text-[#092248] mb-2">
                    Request Priority
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFF3F6] rounded-md">
                    <button
                      type="button"
                      onClick={() => setUrgency('standard')}
                      className={`py-2 px-3 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        urgency === 'standard'
                          ? 'bg-white text-[#092248] shadow-xs'
                          : 'text-[#4C5D73] hover:text-[#092248]'
                      }`}
                    >
                      Standard Estimate / Inspection
                    </button>
                    <button
                      type="button"
                      onClick={() => setUrgency('emergency')}
                      className={`py-2 px-3 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                        urgency === 'emergency'
                          ? 'bg-[#092248] text-white'
                          : 'text-[#4C5D73] hover:text-[#092248]'
                      }`}
                    >
                      24/7 Emergency Dispatch
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#092248] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Blake"
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#092248] mb-1.5"
                    >
                      Condo Corp / Property Management
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="MTCC 1402 or Suite #"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#092248] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="manager@condoproperty.ca"
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#092248] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(416) 555-0192"
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-[#092248] mb-1.5"
                  >
                    Primary Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.number}. {item.title}
                      </option>
                    ))}
                    <option value="Full Multi-Trade Building Contract">
                      Full Multi-Trade Building Contract
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold text-[#092248] mb-1.5"
                  >
                    Building Details / Issue Description
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share suite count, building address/municipality, fan-coil unit symptoms, or preferred inspection dates..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#4C5D73]">
                    Upfront pricing with zero hidden fees or unauthorized work.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-[#007A77] hover:bg-[#092248] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092248]"
                  >
                    {submitting ? 'Submitting…' : 'Submit Service Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
