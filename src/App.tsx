import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import HRConsultingPage from './pages/HRConsultingPage';
import PROServicesPage from './pages/PROServicesPage';
import BusinessSetupPage from './pages/BusinessSetupPage';
import PackagesPage from './pages/PackagesPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';
import OurApproachPage from './pages/OurApproachPage';
import ContactPage from './pages/ContactPage';
import PayrollAccountingPage from './pages/PayrollAccountingPage';
import SEO from './components/SEO';
import IOSCursor from './components/IOSCursor';
import ParticleBackground from './components/ParticleBackground';
import WhatsAppButton from './components/WhatsAppButton';

type SeoConfig = {
  title: string;
  description: string;
  keywords: string;
};

const seoConfigByPath: Record<string, SeoConfig> = {
  '/': {
    title:
      'Global HR & PRO services | HR Consulting, PRO Services & Business Setup in Dubai, UAE',
    description:
      'Leading HR consulting, PRO services, outsourced HR, visa processing, and business setup solutions in Dubai, UAE. Fast, compliant, cost-effective corporate support.',
    keywords:
      'HR consulting UAE, PRO services UAE, business setup Dubai, visa processing UAE, PRO services Dubai, company formation Dubai',
  },
  '/about': {
    title:
      "About Us | Global HR & PRO services - UAE Corporate Services & HR Consulting",
    description:
      "Learn about Global HR & PRO services, Dubai's trusted partner for HR consulting, PRO services, and business setup. Our vision, mission, and commitment to excellence.",
    keywords:
      'HR consulting Dubai, corporate services UAE, PRO company Dubai, business support UAE, HR consultants Dubai',
  },
  '/services': {
    title:
      'Our Services | HR Consulting, PRO & Business Setup | Global HR & PRO services',
    description:
      'Comprehensive HR consulting, PRO services, outsourced HR, visa processing, government relations, and business setup solutions across Dubai and UAE.',
    keywords:
      'HR outsourcing UAE, PRO services Dubai, business setup services, visa services Dubai, government relations UAE',
  },
  '/services/hr-consulting': {
    title:
      'HR Consulting & Outsourced HR Services in Dubai, UAE | GLOBAL PR',
    description:
      'Expert HR consulting, payroll services, HR compliance, employee onboarding, and full outsourced HR solutions for businesses in Dubai and UAE.',
    keywords:
      'HR outsourcing UAE, payroll services Dubai, HR consultants UAE, HR compliance Dubai, employee onboarding UAE, outsourced HR Dubai',
  },
  '/services/pro-services': {
    title:
      'PRO Services & Government Relations in Dubai, UAE | Visa Processing',
    description:
      'Professional PRO services including visa processing, Emirates ID, labor relations, license renewal, attestations, and government liaison in Dubai, UAE.',
    keywords:
      'PRO services Dubai, visa processing UAE, government liaison UAE, Emirates ID services, labor card UAE, PRO visa services Dubai',
  },
  '/services/business-setup': {
    title:
      'Business Setup & Company Formation in Dubai, UAE | Free Zone & Mainland',
    description:
      'Complete business setup services in Dubai: Free Zone and Mainland company formation, license issuance, renewals, and corporate compliance support.',
    keywords:
      'business setup Dubai, UAE company formation, corporate services UAE, free zone company Dubai, mainland business setup UAE',
  },
  '/services/payroll-accounting': {
    title:
      'Payroll & Accounting Services Dubai, UAE | WPS & VAT Compliance',
    description:
      'Precision-driven payroll management, WPS compliance, accounting, bookkeeping, and VAT services for UAE businesses. Expert financial support and corporate tax advisory.',
    keywords:
      'payroll processing Dubai, WPS compliance UAE, accounting services Dubai, VAT filing UAE, bookkeeping UAE, corporate tax Dubai',
  },
  '/packages': {
    title:
      'Service Packages & Pricing | PRO & HR Services Dubai | GLOBAL PR',
    description:
      'Flexible PRO and HR service packages: Basic, Standard, and Premium plans tailored for your business needs in Dubai, UAE. Cost-effective corporate solutions.',
    keywords:
      'PRO retainer Dubai, HR outsourcing packages UAE, PRO services pricing, corporate packages Dubai',
  },
  '/why-choose-us': {
    title:
      'Why Choose GLOBAL PR | Leading HR & PRO Services Provider in Dubai, UAE',
    description:
      'Experience UAE regulation expertise, fast turnaround, end-to-end support, and compliance assurance. Your trusted partner for HR and PRO services in Dubai.',
    keywords:
      'best HR consultants Dubai, reliable PRO services UAE, corporate services Dubai, business support UAE',
  },
  '/approach': {
    title:
      'Our Approach | How We Deliver PRO & HR Services | Global HR & PRO services Dubai',
    description:
      'Our proven 6-step approach: Consultation, tailored solutions, documentation, execution, compliance tracking, and ongoing support for your business success.',
    keywords:
      'PRO services process, HR consulting approach, business setup process Dubai',
  },
  '/contact': {
    title:
      'Contact Us | Global HR & PRO services Dubai | HR & PRO Services UAE',
    description:
      'Get in touch with Global HR & PRO services for HR consulting, PRO services, and business setup in Dubai, UAE. Call +971 50 455 3117 or +971 56 231 1618.',
    keywords:
      'HR consultancy UAE, PRO services contact Dubai, business setup inquiry Dubai, corporate services contact UAE',
  },
};

const AppContent: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const seoData = seoConfigByPath[location.pathname] || seoConfigByPath['/'];

  return (
    <>
      <div className="cursor-none"> {/* Hide default cursor */}
        <IOSCursor />
      </div>
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
      />
      <div className="min-h-screen bg-white flex flex-col">
        <Navigation />
        <main className="flex-grow relative">
          <WhatsAppButton />
          {location.pathname !== '/' && <ParticleBackground />}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Services */}
            <Route path="/services" element={<ServicesPage />} />
            <Route
              path="/services/hr-consulting"
              element={<HRConsultingPage />}
            />
            <Route
              path="/services/pro-services"
              element={<PROServicesPage />}
            />
            <Route
              path="/services/business-setup"
              element={<BusinessSetupPage />}
            />
            <Route
              path="/services/payroll-accounting"
              element={<PayrollAccountingPage />}
            />

            {/* Other pages */}
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
            <Route path="/approach" element={<OurApproachPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
