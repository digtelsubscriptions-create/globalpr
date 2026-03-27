import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Clock, Shield, Users, TrendingUp, CheckCircle, DollarSign, Target, ChevronLeft, ChevronRight } from 'lucide-react';

function ScrollableCards() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      icon: Users,
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
      title: "EXPERIENCED TEAM",
      description: "Our team of seasoned professionals brings years of experience in UAE business operations, government relations, and HR management."
    },
    {
      icon: Shield,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
      title: "UAE REGULATION EXPERTISE",
      description: "Stay ahead of regulatory changes with our in-depth knowledge of UAE labor laws, MOHRE regulations, immigration requirements, and free zone/mainland compliance standards."
    },
    {
      icon: Clock,
      image: "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&q=80",
      title: "FAST TURNAROUND",
      description: "Time is money in business. Our streamlined processes, established government relationships, and efficient workflows ensure the fastest possible turnaround times."
    },
    {
      icon: Target,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      title: "END-TO-END SUPPORT",
      description: "From initial consultation to ongoing compliance management, we provide comprehensive support at every stage."
    },
    {
      icon: CheckCircle,
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
      title: "REDUCED COMPLIANCE RISK",
      description: "Minimize the risk of penalties, fines, and business disruptions through our expert handling of compliance matters."
    },
    {
      icon: DollarSign,
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
      title: "COST-EFFECTIVE PACKAGES",
      description: "Our flexible pricing packages are designed to deliver maximum value for businesses of all sizes."
    },
    {
      icon: Award,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      title: "DEDICATED RELATIONSHIP MANAGERS",
      description: "Premium package clients receive a dedicated account manager who understands your business inside and out."
    },
    {
      icon: TrendingUp,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      title: "SCALABLE SOLUTIONS",
      description: "As your business grows, our services scale with you. Whether you're a startup or enterprise, our solutions adapt to your changing requirements."
    },
    {
      icon: Shield,
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
      title: "PROVEN TRACK RECORD",
      description: "With hundreds of satisfied clients across Dubai and the UAE, we've established ourselves as a reliable partner for business support services."
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      // Calculate card width + gap for mobile
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 768;

      let scrollAmount;
      if (isMobile) {
        scrollAmount = 296; // 280px card + 16px gap
      } else if (isTablet) {
        scrollAmount = 344; // 320px card + 24px gap
      } else {
        scrollAmount = 364; // 340px card + 24px gap
      }

      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative">
      {/* Navigation Buttons - Fully Responsive */}
      <div className="absolute right-2 sm:right-4 md:right-0 -top-12 sm:-top-14 md:-top-16 lg:-top-20 flex gap-2 sm:gap-3 z-10">
        <button
          onClick={() => scroll('left')}
          className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 border border-primary/30 rounded-sm flex items-center justify-center hover:bg-primary/10 active:bg-primary/20 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
        </button>
        <button
          onClick={() => scroll('right')}
          className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 border border-primary/30 rounded-sm flex items-center justify-center hover:bg-primary/10 active:bg-primary/20 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 -mx-4 sm:mx-0 px-4 sm:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {cards.map((card, index) => {
          return (
            <div
              key={index}
              className="relative border border-primary-light/30 hover:border-primary-light/50 transition-all w-[280px] sm:w-[320px] md:w-[340px] h-[320px] sm:h-[360px] md:h-[380px] flex-shrink-0 overflow-hidden group"
              style={{
                borderRadius: '20px',
                clipPath: 'polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%)'
              }}
            >
              {/* Background Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/60 transition-all"></div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-5 sm:p-6 md:p-7 pb-6 sm:pb-7 md:pb-8">
                <h3 className="text-base sm:text-lg text-white font-semibold mb-2 tracking-wide">
                  {card.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

export default function WhyChooseUsPage() {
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

      {/* Hero Section - Fully Responsive */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
            alt="Why choose us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="share-tech text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6 tracking-wider">
            WHY CHOOSE Global HR & PRO
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Your trusted partner for HR consulting, PRO services, and business setup solutions in
            Dubai and across the UAE.
          </p>
        </div>
      </section>

      {/* Scrollable Cards Section - Fully Responsive */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-0 sm:px-6">
          <ScrollableCards />
        </div>
      </section>

      {/* Competitive Advantages Section - Fully Responsive */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 tracking-wider">
              COMPETITIVE ADVANTAGES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "TRANSPARENCY",
                image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800",
                text: "No hidden fees, no surprise charges. We provide clear pricing, regular updates, and honest communication throughout our engagement."
              },
              {
                title: "PROACTIVE COMMUNICATION",
                image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=800",
                text: "We don't wait for you to follow up. Our team provides regular status updates, alerts you to upcoming renewals, and keeps you informed."
              },
              {
                title: "TECHNOLOGY-ENABLED",
                image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800",
                text: "We leverage technology for efficient document management, application tracking, and communication, ensuring faster processing."
              },
              {
                title: "MULTILINGUAL SUPPORT",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
                text: "Our team speaks multiple languages including English, Arabic, Hindi, and Urdu, ensuring clear communication with diverse clients."
              },
              {
                title: "STRATEGIC ADVISORY",
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800",
                text: "We provide strategic guidance on business structure, visa strategies, and HR policies to help you make informed decisions."
              },
              {
                title: "INDUSTRY NETWORK",
                image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800",
                text: "Our established relationships with government departments and free zones enable us to resolve issues quickly."
              }
            ].map((item, index) => (
              <div key={index} className="group relative bg-dark/40 border border-primary/10 rounded-sm overflow-hidden backdrop-blur-sm hover:border-primary/40 transition-all duration-500">
                <div className="absolute inset-0 z-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />
                </div>

                <div className="relative z-10 p-6 sm:p-8">
                  <h3 className="share-tech text-sm sm:text-base md:text-lg text-white mb-3 sm:mb-4 tracking-wider flex items-center">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary-light mr-2 sm:mr-3 flex-shrink-0" />
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed ml-7 sm:ml-9 font-light text-xs sm:text-sm md:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div className="bg-dark/40 border border-primary/10 p-6 sm:p-8 md:p-10 lg:p-12 rounded-sm text-left backdrop-blur-sm">
                <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-6 sm:mb-8 tracking-wider uppercase">
                  OUR COMMITMENT
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-400 mb-8 sm:mb-10 leading-relaxed font-light">
                  We are committed to being more than just a service provider. We are your strategic partner in business success, dedicated to delivering excellence, maintaining integrity, and ensuring your complete satisfaction with every interaction.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center pt-6 border-t border-primary/10">
                  <div>
                    <div className="share-tech text-2xl sm:text-3xl text-white mb-1">500+</div>
                    <p className="text-gray-500 font-light text-[0.6rem] sm:text-xs">Satisfied Clients</p>
                  </div>
                  <div>
                    <div className="share-tech text-2xl sm:text-3xl text-white mb-1">98%</div>
                    <p className="text-gray-500 font-light text-[0.6rem] sm:text-xs">Success Rate</p>
                  </div>
                  <div>
                    <div className="share-tech text-2xl sm:text-3xl text-white mb-1">24/7</div>
                    <p className="text-gray-500 font-light text-[0.6rem] sm:text-xs">Support Available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1768399659/104763_gli9ln.jpg"
                  alt="Our Commitment"
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Section - Fully Responsive */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 sm:mb-8 tracking-wider">
              GET STARTED
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-dark/80 mb-8 sm:mb-10 md:mb-12 font-light px-4 sm:px-0">
              Join hundreds of successful businesses who trust us for their HR, PRO, and business setup needs in the UAE.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('/contact')}
                className="group bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark active:bg-primary-dark transition-all border border-transparent hover:border-primary-dark/20"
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
