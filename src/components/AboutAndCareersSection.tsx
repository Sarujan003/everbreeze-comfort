import { useState, type FormEvent } from 'react';
import { Briefcase, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { CAREER_ROLES, COMPANY_INFO } from '../data/siteContent';

export function AboutAndCareersSection() {
  const [selectedRole, setSelectedRole] = useState<string>(CAREER_ROLES[0].title);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [licenseNotes, setLicenseNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!applicantName.trim() || !applicantEmail.trim() || !applicantPhone.trim()) {
      setFormError('Please enter your full name, email address, and phone number.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim());
    if (!emailOk) {
      setFormError('Please provide a valid email address.');
      return;
    }

    const refId = `EBC-HR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setLicenseNotes('');
  };

  return (
    <section id="about" className="py-16 lg:py-20 bg-[#F8FAFB] border-b border-[#DCE3EA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* About Us Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#007A77] tracking-wide mb-2">
              About EverBreeze Comfort
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#092248] [text-wrap:balance]">
              Built for Greater Toronto Area Condominiums
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#4C5D73]">
              <p>
                EverBreeze Comfort is a Toronto-based building maintenance and mechanical services
                provider built specifically around the operational realities of condominium
                corporations, multi-tenant residential properties, and commercial facilities.
              </p>
              <p>
                Instead of coordinating separate fan-coil technicians, restoration specialists,
                plumbers, electricians, duct cleaners, and relief superintendents, property managers
                rely on EverBreeze Comfort as a single accountable partner backed by full commercial
                liability insurance and active WSIB coverage.
              </p>
            </div>

            {/* Dark Brand Emblem Card featuring Logo2 */}
            <div className="mt-7 rounded-lg bg-black border border-[#092248] p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-44 shrink-0 overflow-hidden rounded-sm bg-black">
                <img
                  src="/assets/aistudio/Logo2_1bff06c7.jpeg"
                  alt="EverBreeze Comfort dark emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="text-left">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7FE0DC]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>WSIB &amp; Commercial Liability Insured</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  Every technician follows a strict workplace code of ethics, suite cleanliness
                  protocol, and weekly site-manager review.
                </p>
              </div>
            </div>

            {/* Service Municipalities */}
            <div className="mt-7 pt-6 border-t border-[#DCE3EA]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#092248] mb-2.5">
                <MapPin className="w-4 h-4 text-[#007A77]" aria-hidden="true" />
                <span>Primary GTA Municipalities Served</span>
              </div>
              <p className="text-sm text-[#4C5D73] leading-relaxed">
                {COMPANY_INFO.serviceAreas.join(' · ')}
              </p>
            </div>
          </div>

          {/* Careers & Technician Recruitment Column */}
          <div className="lg:col-span-6 bg-white border border-[#DCE3EA] rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DCE3EA]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#007A77]">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>Careers at EverBreeze Comfort</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#092248]">
                  Join Our GTA Field Operations Team
                </h3>
              </div>
              <span className="text-xs font-mono text-[#4C5D73] tabular-nums shrink-0">
                3 Open Roles
              </span>
            </div>

            <p className="mt-4 text-sm text-[#4C5D73] leading-relaxed">
              We reward technical craftsmanship and integrity through performance-based incentives,
              consistent GTA routes, and supportive dispatch coordination.
            </p>

            <div className="mt-5 divide-y divide-[#DCE3EA] border border-[#DCE3EA] rounded-md">
              {CAREER_ROLES.map((role) => {
                const isSelected = selectedRole === role.title && showApplyForm;
                return (
                  <div key={role.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-display text-sm font-semibold text-[#092248]">
                        {role.title}
                      </div>
                      <div className="mt-1 text-xs text-[#4C5D73]">
                        {role.license} <span aria-hidden="true">·</span> {role.schedule}{' '}
                        <span aria-hidden="true">·</span> {role.location}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole(role.title);
                        setShowApplyForm(true);
                        setSubmittedRef('');
                        setFormError('');
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#007A77] text-white'
                          : 'bg-[#EFF3F6] text-[#092248] hover:bg-[#092248] hover:text-white'
                      }`}
                    >
                      Apply Now
                    </button>
                  </div>
                );
              })}
            </div>

            {showApplyForm && (
              <div className="mt-6 pt-6 border-t border-[#DCE3EA]">
                {submittedRef ? (
                  <div className="p-4 rounded-md bg-[#EFF3F6] border border-[#009C98]/40 text-sm text-[#092248]">
                    <div className="flex items-center gap-2 font-semibold text-[#007A77]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Application Received ({submittedRef})</span>
                    </div>
                    <p className="mt-1 text-xs text-[#4C5D73]">
                      Our hiring lead will review your credentials for <strong>{selectedRole}</strong> and follow up within two business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-3" noValidate>
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-sm font-semibold text-[#092248]">
                        Applying for: {selectedRole}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setShowApplyForm(false)}
                        className="text-xs text-[#4C5D73] hover:text-[#092248] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    {formError && (
                      <p className="text-xs font-medium text-red-700" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number *"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                        required
                      />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Trade License # / Years of Condo Experience"
                      value={licenseNotes}
                      onChange={(e) => setLicenseNotes(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#DCE3EA] rounded-md bg-white text-[#0B192C] focus:outline-none focus:border-[#009C98]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#007A77] hover:bg-[#092248] rounded-md transition-colors cursor-pointer"
                    >
                      Submit Technician Application
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
