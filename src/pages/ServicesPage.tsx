import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function MethodologySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const steps = [
    {
      number: 1,
      title: "CONSULTATION",
      description: "We begin by understanding your specific business needs, challenges, and compliance requirements.",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=80",
      alt: "Consultation"
    },
    {
      number: 2,
      title: "TAILORED SOLUTIONS",
      description: "Our experts design customized service packages that align perfectly with your operational goals.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
      alt: "Tailored Solutions"
    },
    {
      number: 3,
      title: "DOCUMENTATION",
      description: "We handle all paperwork, ensuring accuracy and compliance with UAE regulations and standards.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=80",
      alt: "Documentation"
    },
    {
      number: 4,
      title: "EXECUTION",
      description: "Swift processing and efficient government liaison ensure fast turnaround times for all services.",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1000&q=80",
      alt: "Execution"
    },
    {
      number: 5,
      title: "COMPLIANCE TRACKING",
      description: "Ongoing monitoring and proactive updates keep your business compliant with changing regulations.",
      image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1000&q=80",
      alt: "Compliance Tracking"
    },
    {
      number: 6,
      title: "ONGOING SUPPORT",
      description: "Continuous assistance and dedicated relationship management ensure your long-term success.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&q=80",
      alt: "Ongoing Support"
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  const step = steps[currentIndex];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <p className="share-tech text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 uppercase">
            PROCESS
          </p>
          <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-3 sm:mb-4">
            Our Working
            <span className="block text-white/80 font-light">Methodology</span>
          </h2>
        </div>

        {/* Navigation - Mobile & Desktop */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <button
            type="button"
            onClick={handlePrev}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 text-base sm:text-lg text-white border-2 border-primary-light/70 rounded-lg hover:bg-primary-light hover:text-black active:bg-primary transition-all duration-300"
          >
            ←
          </button>
          <span className="text-white/60 text-sm sm:text-base share-tech px-4 min-w-[80px] sm:min-w-[100px] text-center">
            {currentIndex + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 text-base sm:text-lg text-white border-2 border-primary-light/70 rounded-lg hover:bg-primary-light hover:text-black active:bg-primary transition-all duration-300"
          >
            →
          </button>
        </div>

        {/* Single Card Display with Fade Animation */}
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border-2 border-primary-light/40 bg-dark/40 shadow-2xl shadow-primary/10 min-h-[450px] sm:min-h-[500px] md:min-h-[550px]"
            style={{ clipPath: 'polygon(0 0, 90% 0, 100% 10%, 100% 100%, 0 100%)' }}>
            {/* Background Image */}
            <img
              key={step.number}
              src={step.image}
              alt={step.alt}
              className="absolute inset-0 w-full h-full object-cover opacity-70 animate-fadeIn"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-end h-full p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="flex items-center gap-4 sm:gap-5 mb-4 sm:mb-5 animate-slideUp">
                <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 text-lg sm:text-xl md:text-2xl font-bold text-white bg-gradient-to-br from-primary-light to-primary rounded-xl shadow-lg flex-shrink-0">
                  {step.number}
                </div>
                <h3 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-wider">
                  {step.title}
                </h3>
              </div>
              <p className="text-base sm:text-lg md:text-xl text-gray-100 leading-relaxed font-light max-w-3xl animate-slideUp" style={{ animationDelay: '0.1s' }}>
                {step.description}
              </p>

              {/* Progress Dots */}
              <div className="flex gap-2 mt-8 sm:mt-10 animate-slideUp" style={{ animationDelay: '0.2s' }}>
                {steps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex
                      ? 'w-12 sm:w-16 bg-primary-light'
                      : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Step Pills - Mobile Alternative */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6 sm:mt-8 md:hidden">
            {steps.map((s, idx) => (
              <button
                key={s.number}
                onClick={() => setCurrentIndex(idx)}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm share-tech tracking-wider transition-all duration-300 ${idx === currentIndex
                  ? 'bg-primary-light text-white'
                  : 'bg-dark/60 text-gray-400 hover:bg-dark/80'
                  }`}
              >
                {s.number}. {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 0.7; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}

function ServicesPage() {
  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-dark min-h-screen overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
        `}
      </style>

      {/* Hero Section - Enhanced with Overlay & Breadcrumb style */}
      <section className="relative h-[60vh] sm:h-[65vh] md:h-[70vh] flex items-center overflow-hidden bg-[#fcfbfc]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop"
            alt="Premium Services UAE"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 backdrop-blur-md rounded-full border border-primary/20 text-primary text-xs sm:text-sm share-tech mb-6 animate-fadeIn">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Professional UAE Solutions
            </div>
            <h1 className="share-tech text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 tracking-tight leading-[0.9] animate-slideUp">
              OUR <span className="text-primary font-bold">SERVICES</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed animate-slideUp" style={{ animationDelay: '0.1s' }}>
              We provide strategic HR consulting, end-to-end PRO services, and seamless business formation across all UAE jurisdictions, helping you focus on what matters most: growing your business.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-primary-light to-transparent"></div>
        </div>
      </section>

      {/* Services Cards Section - Fully Responsive */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 tracking-wider">
              COMPLETE SOLUTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 sm:gap-20">
            {/* HR CONSULTING SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div
                className="order-2 lg:order-1 relative group cursor-pointer overflow-hidden rounded-2xl aspect-[16/10] lg:aspect-square"
                onClick={() => handleNavigation('hr-consulting')}
              >
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop"
                  alt="HR Consulting Excellence"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <div className="share-tech text-primary-light text-sm tracking-[0.3em] uppercase">Strategic Excellence</div>
                <h3 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">HR CONSULTING</h3>
                <p className="text-gray-300 text-lg sm:text-xl leading-relaxed font-light">
                  Tailored HR strategies including Policy Development, Onboarding, Payroll Management, Compliance Support and Employee Relations designed for the UAE market.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400 share-tech">
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Payroll Outsourcing</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Policy Audits</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Talent Strategy</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Labor Law Advisory</li>
                </ul>
                <button
                  onClick={() => handleNavigation('hr-consulting')}
                  className="group inline-flex items-center gap-3 text-white share-tech tracking-widest hover:text-primary-light transition-colors"
                >
                  EXPLORE SOLUTIONS <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>

            {/* PRO SERVICES SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="share-tech text-primary-light text-sm tracking-[0.3em] uppercase">Operational Efficiency</div>
                <h3 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">PRO SERVICES</h3>
                <p className="text-gray-300 text-lg sm:text-xl leading-relaxed font-light">
                  Complete government liaison solutions: Visa Processing, Emirates ID, Labor Relations, License Renewals, and expert Attestation services.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400 share-tech">
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Residence Visas</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Document Clearing</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Chamber of Commerce</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> MOFA Attestations</li>
                </ul>
                <button
                  onClick={() => handleNavigation('pro-services')}
                  className="group inline-flex items-center gap-3 text-white share-tech tracking-widest hover:text-primary-light transition-colors"
                >
                  LEARN MORE <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
              <div
                className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-[16/10] lg:aspect-square border border-white/5 shadow-2xl"
                onClick={() => handleNavigation('pro-services')}
              >
                <img
                  src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
                  alt="PRO Services Dubai"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
            </div>

            {/* BUSINESS SETUP SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div
                className="order-2 lg:order-1 relative group cursor-pointer overflow-hidden rounded-2xl aspect-[16/10] lg:aspect-square"
                onClick={() => handleNavigation('business-setup')}
              >
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
                  alt="Business Setup UAE"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <div className="share-tech text-primary-light text-sm tracking-[0.3em] uppercase">Launch & Grow</div>
                <h3 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">BUSINESS SETUP</h3>
                <p className="text-gray-300 text-lg sm:text-xl leading-relaxed font-light">
                  From Free Zone formations to Mainland license issuance, we handle the complexity of corporate setup and compliance management.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400 share-tech">
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Mainland Formation</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Free Zone Setup</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Legal Structuring</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Bank Account Assistance</li>
                </ul>
                <button
                  onClick={() => handleNavigation('business-setup')}
                  className="group inline-flex items-center gap-3 text-white share-tech tracking-widest hover:text-primary-light transition-colors"
                >
                  START YOUR BUSINESS <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>

            {/* PAYROLL & ACCOUNTING SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="share-tech text-primary-light text-sm tracking-[0.3em] uppercase">Financial Integrity</div>
                <h3 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">PAYROLL & ACCOUNTING</h3>
                <p className="text-gray-300 text-lg sm:text-xl leading-relaxed font-light">
                  Precision-driven payroll management, WPS compliance, and expert accounting solutions tailored to the financial landscape of the UAE.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-400 share-tech">
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> WPS Processing</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> VAT Filing & Advisory</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Monthly Bookkeeping</li>
                  <li className="flex items-center gap-2"><span className="text-primary-light">✓</span> Corporate Tax Support</li>
                </ul>
                <button
                  onClick={() => handleNavigation('payroll-accounting')}
                  className="group inline-flex items-center gap-3 text-white share-tech tracking-widest hover:text-primary-light transition-colors"
                >
                  LEARN MORE <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
              <div
                className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-[16/10] lg:aspect-square border border-white/5 shadow-2xl"
                onClick={() => handleNavigation('payroll-accounting')}
              >
                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop"
                  alt="Payroll and Accounting UAE"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <MethodologySection />

      {/* Get Started Section - Fully Responsive */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 sm:mb-8 tracking-wider">
              GET STARTED
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-dark/80 mb-8 sm:mb-10 md:mb-12 font-light px-4 sm:px-0">
              Choose your service area and let our expert team handle the rest. Contact us today for a consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('/contact')}
                className="group bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark active:bg-primary-dark transition-all border border-transparent hover:border-primary-dark/20"
              >
                CONTACT US
              </button>
              {/* <button
                  onClick={() => handleNavigation('packages')}
                  className="border border-white text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-white hover:text-black active:bg-white/90 transition-all"
                >
                  VIEW PACKAGES
                </button> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
