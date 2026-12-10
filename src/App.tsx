import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServicesSection } from './components/ServicesSection';
import { MaintenanceEstimator } from './components/MaintenanceEstimator';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AboutAndCareersSection } from './components/AboutAndCareersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollReveal } from './components/ScrollReveal';
import { ScrollUtilities } from './components/ScrollUtilities';
import { SERVICES } from './data/siteContent';
import { AdminQuotesPage } from './components/AdminQuotesPage';

const PAGE_PATHS = ['/','/services','/estimator','/why-us','/about','/contact','/admin','/admin/quotes','/admin/settings'];

function currentPath() {
  return window.location.pathname.replace(/\/$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(currentPath);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [quoteNotes, setQuoteNotes] = useState('');

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (path !== '/contact') return;
    const query = new URLSearchParams(window.location.search);
    setSelectedService(query.get('service') || SERVICES[0].title);
    setQuoteNotes(query.get('notes') || '');
  }, [path]);

  const navigate = (to: string, replace = false) => {
    const [pathname, search = ''] = to.split('?');
    const normalized = pathname.replace(/\/$/, '') || '/';
    const nextPath = PAGE_PATHS.includes(normalized) ? normalized : '/';
    const url = `${nextPath}${search ? `?${search}` : ''}`;
    window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    document.title = `${({ '/':'Home', '/services':'Services', '/estimator':'Scope Estimator', '/why-us':'Why Choose Us', '/about':'About & Careers', '/contact':'Contact', '/admin':'Admin Overview', '/admin/quotes':'Quote Requests', '/admin/settings':'Email Settings' } as Record<string,string>)[path] || 'Home'} | EverBreeze Comfort`;
  }, [path]);

  const openContact = (service?: string, notes?: string) => {
    const query = new URLSearchParams();
    if (service) query.set('service', service);
    if (notes) query.set('notes', notes);
    navigate(`/contact${query.size ? `?${query.toString()}` : ''}`);
  };

  const isAdmin = path === '/admin' || path === '/admin/quotes' || path === '/admin/settings';
  const page = isAdmin
    ? <AdminQuotesPage page={path === '/admin/quotes' ? 'requests' : path === '/admin/settings' ? 'settings' : 'overview'} onNavigate={(to) => navigate(to)} />
    : path === '/services'
    ? <ServicesSection onSelectServiceForQuote={(service) => openContact(service)} />
    : path === '/estimator'
      ? <MaintenanceEstimator onApplyEstimateToQuote={(notes, service) => openContact(service, notes)} />
      : path === '/why-us'
        ? <WhyChooseUsSection />
        : path === '/about'
          ? <AboutAndCareersSection />
          : path === '/contact'
            ? <ContactSection preselectedService={selectedService} prefilledNotes={quoteNotes} />
            : <HomePage
                  onRequestService={() => openContact()}
                  onSelectService={(service) => openContact(service)}
                  preselectedService={selectedService}
                  prefilledNotes={quoteNotes}
                />;
  const pageContent = path === '/' || isAdmin
    ? page
    : <ScrollReveal key={path}>{page}</ScrollReveal>;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#0B192C]">
      {!isAdmin && <Header onRequestService={() => openContact()} currentPath={path} onNavigate={navigate} />}
      <ScrollUtilities />
      <main className="flex-1">{pageContent}</main>
      {!isAdmin && <Footer />}
    </div>
  );
}
