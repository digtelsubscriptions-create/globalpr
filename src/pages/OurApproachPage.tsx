import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  FileText,
  Settings,
  Play,
  Shield,
  Headphones,
  CheckCircle,
  Handshake,

} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function OurApproachPage() {
  const steps = [
    {
      id: 'consultation',
      number: 1,
      label: 'CONSULTATION',
      subtitle: 'Understanding Your Needs',
      icon: MessageSquare,
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Comprehensive assessment of your business requirements',
        'Analysis of current operations and pain points',
        'Discussion of compliance status and challenges',
        'Identification of immediate and long-term needs',
      ],
    },
    {
      id: 'solutions',
      number: 2,
      label: 'TAILORED SOLUTIONS',
      subtitle: 'Customized Service Design',
      icon: Settings,
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Design service packages aligned with your goals',
        'Provide transparent pricing and timeline estimates',
        'Recommend optimal approaches based on expertise',
        'Establish clear deliverables and success metrics',
      ],
    },
    {
      id: 'documentation',
      number: 3,
      label: 'DOCUMENTATION',
      subtitle: 'Preparation & Compliance',
      icon: FileText,
      image:
        'https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Collect and verify all required documents',
        'Ensure accuracy and completeness of paperwork',
        'Prepare applications according to regulations',
        'Review for compliance with UAE standards',
      ],
    },
    {
      id: 'execution',
      number: 4,
      label: 'EXECUTION',
      subtitle: 'Fast & Efficient Processing',
      icon: Play,
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Submit applications to relevant authorities',
        'Coordinate with government departments efficiently',
        'Follow up actively to expedite processing',
        'Resolve any issues or queries promptly',
      ],
    },
    {
      id: 'compliance',
      number: 5,
      label: 'COMPLIANCE TRACKING',
      subtitle: 'Ongoing Monitoring',
      icon: Shield,
      image:
        'https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Monitor regulatory changes and updates',
        'Track renewal dates and compliance deadlines',
        'Proactive alerts for upcoming requirements',
        'Regular compliance audits and assessments',
      ],
    },
    {
      id: 'support',
      number: 6,
      label: 'ONGOING SUPPORT',
      subtitle: 'Continuous Partnership',
      icon: Headphones,
      image:
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop',
      points: [
        'Dedicated point of contact for all queries',
        'Regular check-ins and performance reviews',
        'Advisory support for strategic decisions',
        'Scalable services as your business grows',
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const desktopScrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = desktopScrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth || 1;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const container = mobileScrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth || 1;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStepDesktop = (index: number) => {
    const container = desktopScrollRef.current;
    if (container) {
      container.scrollTo({
        left: index * container.offsetWidth,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  const scrollToStepMobile = (index: number) => {
    const container = mobileScrollRef.current;
    if (container) {
      container.scrollTo({
        left: index * container.offsetWidth,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  const goToPrevious = () => {
    if (activeIndex > 0) {
      scrollToStepDesktop(activeIndex - 1);
    }
  };

  const goToNext = () => {
    if (activeIndex < steps.length - 1) {
      scrollToStepDesktop(activeIndex + 1);
    }
  };

  const skipToNextSection = () => {
    const nextSection = document.getElementById('service-principles');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };


  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-dark min-h-screen text-white overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
          
          .scroll-container {
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          
          .scroll-container::-webkit-scrollbar {
            display: none;
          }
          
          .scroll-card {
            scroll-snap-align: start;
            scroll-snap-stop: always;
          }
        `}
      </style>

      {/* HERO - Fully Responsive */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc] border-b border-primary/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
            alt="Our approach"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="share-tech text-[0.625rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-2 sm:mb-3 uppercase">
            HOW WE WORK
          </p>
          <h1 className="share-tech text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mb-3 sm:mb-4 md:mb-5 tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em]">
            OUR APPROACH
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light px-4 sm:px-0">
            A systematic, proven methodology that ensures efficient delivery, compliance assurance,
            and exceptional results for every client engagement.
          </p>
        </div>
      </section>

      {/* 6-STEP PROCESS */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6">
            <div>
              <p className="share-tech text-[0.625rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 uppercase">
                METHODOLOGY
              </p>
              <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-3 sm:mb-4 tracking-wider">
                6-STEP PROCESS
              </h2>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl font-light">
                From the first conversation to long-term support, every step is designed to remove
                friction, reduce risk, and keep your business fully compliant in the UAE.
              </p>
            </div>

            {/* Navigation Arrows - Desktop */}
            <div className="hidden lg:flex gap-3 flex-shrink-0">
              <button
                onClick={goToPrevious}
                disabled={activeIndex === 0}
                className={`w-10 h-10 xl:w-12 xl:h-12 border rounded-sm flex items-center justify-center transition-all ${activeIndex === 0
                  ? 'border-primary/20 text-gray-700 cursor-not-allowed'
                  : 'border-white text-white hover:bg-primary hover:border-primary hover:text-white'
                  }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                onClick={goToNext}
                disabled={activeIndex === steps.length - 1}
                className={`w-10 h-10 xl:w-12 xl:h-12 border rounded-sm flex items-center justify-center transition-all ${activeIndex === steps.length - 1
                  ? 'border-primary/20 text-gray-700 cursor-not-allowed'
                  : 'border-white text-white hover:bg-primary hover:border-primary hover:text-white'
                  }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:flex">
          <div className="w-24 xl:w-32 flex-shrink-0 pl-4 sm:pl-6 flex flex-col justify-center space-y-3 xl:space-y-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => scrollToStepDesktop(index)}
                className={`share-tech text-left text-xs xl:text-sm tracking-wider transition-all duration-300 ${index === activeIndex ? 'text-primary-light scale-110' : 'text-gray-600 hover:text-gray-400'
                  }`}
              >
                {step.number < 10 ? `0${step.number}` : step.number}
              </button>
            ))}
          </div>

          <div ref={desktopScrollRef} className="flex-1 overflow-x-auto scroll-container scroll-smooth">
            <div className="flex">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="scroll-card min-w-full px-4 sm:px-6 flex items-center">
                    <div className="grid grid-cols-2 gap-6 lg:gap-8 w-full max-w-6xl">
                      <div className="flex flex-col justify-center space-y-4 lg:space-y-6">
                        <div>
                          <h3 className="share-tech text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl text-white mb-2 lg:mb-3 tracking-wider">
                            {step.label}
                          </h3>
                          <p className="text-lg lg:text-xl text-gray-400 font-light mb-4 lg:mb-6">
                            {step.subtitle}
                          </p>
                        </div>

                        <ul className="space-y-2 lg:space-y-3 text-sm lg:text-base text-gray-300 font-light">
                          {step.points.map((point, idx) => (
                            <li key={idx} className="flex items-start">
                              <CheckCircle className="h-4 w-4 lg:h-5 lg:w-5 text-primary-light mr-2 lg:mr-3 flex-shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="share-tech text-[140px] lg:text-[180px] xl:text-[200px] leading-none text-white/5 font-bold select-none">
                          {step.number < 10 ? `0${step.number}` : step.number}
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg" />
                        <img
                          src={step.image}
                          alt={step.label}
                          className="w-full h-[400px] lg:h-[450px] xl:h-[500px] object-cover rounded-lg"
                          style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 15%)' }}
                          loading="lazy"
                        />
                        <div className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8 bg-primary text-white w-12 h-12 lg:w-16 lg:h-16 rounded-sm flex items-center justify-center shadow-lg shadow-primary/20">
                          <Icon className="h-6 w-6 lg:h-8 lg:w-8" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet View */}
        <div className="lg:hidden">
          <div className="max-w-7xl mx-auto">
            <div className="overflow-x-auto pb-3 sm:pb-4 -mx-4 sm:-mx-6 mb-6 sm:mb-8 md:mb-10">
              <div className="px-4 sm:px-6 flex gap-2 sm:gap-3 min-w-max">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => scrollToStepMobile(index)}
                    className={`share-tech text-[0.625rem] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm border transition-all duration-200 whitespace-nowrap ${index === activeIndex
                      ? 'bg-primary text-white border-primary'
                      : 'border-gray-700 text-gray-400'
                      }`}
                  >
                    0{step.number} • {step.label}
                  </button>
                ))}
              </div>
            </div>

            <div ref={mobileScrollRef} className="overflow-x-auto scroll-container -mx-4 sm:-mx-6">
              <div className="flex">
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.id} className="scroll-card min-w-full px-4 sm:px-6">
                      <div className="grid grid-cols-1 gap-4 sm:gap-6">
                        <div className="bg-dark/40 border border-primary/10 p-5 sm:p-6 md:p-8 rounded-sm backdrop-blur-sm">
                          <div className="flex items-center mb-4 sm:mb-6">
                            <div className="bg-primary text-white w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-sm flex items-center justify-center share-tech text-lg sm:text-xl mr-3 sm:mr-4 flex-shrink-0">
                              {step.number}
                            </div>
                            <div>
                              <h3 className="share-tech text-lg sm:text-xl md:text-2xl text-white tracking-wider">
                                {step.label}
                              </h3>
                              <p className="text-gray-500 font-light text-[0.625rem] sm:text-xs md:text-sm mt-1">
                                {step.subtitle}
                              </p>
                            </div>
                          </div>

                          <ul className="space-y-2 sm:space-y-3 text-gray-300 font-light text-xs sm:text-sm">
                            {step.points.map((point, idx) => (
                              <li key={idx} className="flex items-start">
                                <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary-light mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="relative rounded-sm overflow-hidden border border-primary/10 h-48 sm:h-64 md:h-80">
                          <img src={step.image} alt={step.label} className="w-full h-full object-cover opacity-70" loading="lazy" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-primary text-white w-10 h-10 sm:w-12 sm:h-12 rounded-sm flex items-center justify-center shadow-lg shadow-primary/20">
                            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToStepMobile(index)}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-primary w-6 sm:w-8' : 'bg-gray-700'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8 text-center">
          <button onClick={skipToNextSection} className="share-tech text-[0.625rem] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-gray-500 hover:text-white transition-colors uppercase">
            Skip
          </button>
        </div>
      </section>

      {/* SERVICE PRINCIPLES */}
      <section id="service-principles" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.625rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 uppercase">
              HOW WE DELIVER
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wider">
              SERVICE PRINCIPLES
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-3xl mx-auto font-light px-4 sm:px-0">
              Every engagement is guided by clear principles that protect your business, your people, and your time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Handshake, title: 'CLIENT-CENTRIC', text: 'Your success drives our approach, with personalized attention to your unique requirements.' },
              { icon: CheckCircle, title: 'QUALITY FIRST', text: 'Every application, document, and process meets the highest standards of accuracy and completeness.' },
              { icon: Shield, title: 'COMPLIANCE FOCUS', text: 'Strict adherence to UAE laws and regulations in every aspect of our service delivery.' },
              { icon: MessageSquare, title: 'CLEAR COMMUNICATION', text: 'Transparent, proactive communication keeps you informed at every stage of the process.' }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-dark/40 border border-primary/10 p-6 sm:p-8 rounded-sm text-center backdrop-blur-sm">
                  <div className="bg-primary/20 border border-primary/40 w-12 h-12 sm:w-16 sm:h-16 rounded-sm flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary-light" />
                  </div>
                  <h3 className="share-tech text-white mb-2 tracking-wider text-xs sm:text-sm">{item.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <p className="share-tech text-[0.625rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-dark/60 mb-2 sm:mb-3 uppercase">
              READY TO START
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-4 sm:mb-6 tracking-wider">
              EXPERIENCE OUR APPROACH
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-dark/80 mb-8 sm:mb-10 font-light px-4 sm:px-0">
              Let's discuss how our systematic methodology can streamline your business operations and ensure compliance success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('/contact')}
                className="group bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-primary-dark active:bg-primary-dark transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 text-sm sm:text-base border border-transparent hover:border-primary-dark/20"
              >
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OurApproachPage;
