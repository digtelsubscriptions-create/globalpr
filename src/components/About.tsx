import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Particle Background Component
const ParticleBackground = ({ className, count = 20 }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className={`${className} overflow-hidden pointer-events-none`}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-blue-400/20 animate-pulse"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `pulse ${p.duration}s infinite ${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const AboutPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const handleNavigation = (path) => {
    console.log('Navigate to:', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
      .share-tech { font-family: 'Share Tech', sans-serif; }
    `;
    document.head.appendChild(style);

    setIsVisible(true);

    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Initial scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const cards = [
    {
      title: 'Our HR Solutions',
      brand: 'HR',
      brandSuffix: 'Consulting',
      description:
        'Strategic HR excellence including: Policy Development, Talent & Acquisition, Performance Management, Learning & Development / including Leadership Program, Reward & Recognition framework, HR Transformation.',
      bgImage:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200',
      accentColor: 'from-blue-400 to-indigo-500',
      logoColor: 'text-blue-400',
      path: '/services/hr-consulting',
    },
    {
      title: 'Expert PRO Solutions',
      brand: 'PRO',
      brandSuffix: 'Services',
      description:
        'Complete government liaison solutions: Visa Processing, Emirates ID, Labor Relations, and License Renewals.',
      bgImage:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200',
      accentColor: 'from-emerald-400 to-teal-400',
      logoColor: 'text-emerald-400',
      path: '/services/pro-services',
    },
    {
      title: 'Launch & Growth',
      brand: 'BUSINESS',
      brandSuffix: 'Setup',
      description:
        'Seamless Free Zone and Mainland business formation across all UAE jurisdictions and compliance management.',
      bgImage:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200',
      accentColor: 'from-blue-400 to-indigo-500',
      logoColor: 'text-blue-400',
      path: '/services/business-setup',
    },
    {
      title: 'Precision & Compliance',
      brand: 'PAYROLL',
      brandSuffix: 'Accounting',
      description:
        'Precision-driven payroll management, WPS compliance, and expert accounting solutions tailored to the financial landscape of the UAE.',
      bgImage:
        'https://res.cloudinary.com/dxq0nrirt/image/upload/v1768634630/2149103940_vmzzmz.jpg',
      accentColor: 'from-blue-400 to-indigo-400',
      logoColor: 'text-blue-400',
      path: '/services/payroll-accounting',
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen share-tech overflow-x-hidden relative">
      <ParticleBackground className="absolute inset-0" count={20} />
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
        <div className="max-w-[1800px] mx-auto">
          {/* Page Title - Fully Responsive */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-16 sm:mb-20 md:mb-24">
            <div className="flex-1 space-y-8">
              <div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light leading-none">
                  Our
                </h1>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-none">
                  Specialisms
                </h1>
              </div>
              <p className="text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
                We provide end-to-end business solutions in the UAE, combining local expertise with global standards to help your organization thrive in a competitive landscape.
              </p>
            </div>
          </div>

          {/* Cards Grid - Fully Responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            {cards.map((card, index) => {
              // Staggered layout - each card starts lower than the previous
              const baseOffset = index * 60; // Each card starts 60px below the previous

              // Enhanced parallax effect - each card moves at different speeds
              const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

              // Each card has a different parallax speed (multiplier increases with index)
              const parallaxMultiplier = isMobile ? 0 : 0.08 + (index * 0.04); // 0.08, 0.12, 0.16, 0.20
              const scrollEffect = scrollY * parallaxMultiplier;

              // Dynamic maximum scroll based on card index
              const maxScroll = 100 + (index * 30); // 100, 130, 160, 190
              const parallaxY = baseOffset + Math.min(scrollEffect, maxScroll);

              return (
                <div
                  key={index}
                  className={`group relative transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    transitionDelay: `${index * 150}ms`,
                    transform: `translateY(${parallaxY}px)`,
                    willChange: 'transform',
                  }}
                >
                  <div
                    className="relative overflow-hidden bg-slate-900/50 border border-slate-800/50 hover:border-slate-700 transition-all duration-500 rounded-xl sm:rounded-2xl"
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%)',
                    }}
                  >
                    {/* Background */}
                    <div className="absolute inset-0">
                      <img
                        src={card.bgImage}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/30" />
                    </div>

                    {/* Accent Corner - Responsive Size */}
                    <div
                      className={`absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br ${card.accentColor} opacity-30`}
                      style={{
                        clipPath: 'polygon(100% 0, 100% 100%, 0 0)',
                      }}
                    />

                    {/* Card Content - Responsive Padding */}
                    <div className="relative p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between min-h-[450px] sm:min-h-[500px] md:aspect-[3/4]">
                      {/* Brand - Responsive Text */}
                      <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${card.accentColor} bg-clip-text text-transparent`}
                          >
                            ✓
                          </span>
                          <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold">
                            {card.brand}
                          </h2>
                        </div>
                        <h3
                          className={`text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-light bg-gradient-to-r ${card.accentColor} bg-clip-text text-transparent`}
                        >
                          .{card.brandSuffix}
                        </h3>
                      </div>

                      {/* Description + Button - Responsive */}
                      <div className="space-y-4 sm:space-y-6">
                        <p className="text-sm sm:text-base md:text-base text-white/90 leading-relaxed font-light">
                          {card.description}
                        </p>

                        <button
                          onClick={() => handleNavigation(card.path)}
                          className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r ${card.accentColor} text-black font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/30 hover:scale-105 active:scale-95 text-sm sm:text-base`}
                        >
                          <span className="tracking-wide">
                            LEARN MORE
                          </span>
                          <ArrowRight
                            className="w-4 h-4"
                            strokeWidth={2.5}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spacing - Responsive */}
      <div className="h-32 sm:h-48 md:h-64 lg:h-96" />
    </div>
  );
};

export default AboutPage;