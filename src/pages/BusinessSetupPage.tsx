import {
  CheckCircle,
  FileText,
  Phone,
  Briefcase,
  Globe,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function BusinessSetupPage() {

  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-dark min-h-screen text-white">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
        `}
      </style>

      {/* HERO */}
      <section className="relative min-h-[70vh] sm:h-[60vh] md:h-[65vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc] border-b border-primary/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Business Setup"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-12 sm:py-0">
          <p className="share-tech text-[0.6rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3 sm:mb-4 uppercase">
            MARKET ENTRY • INCORPORATION • STRATEGIC ADVISORY
          </p>
          <h1 className="share-tech text-2xl sm:text-4xl md:text-5xl lg:text-7xl text-white mb-4 sm:mb-6 tracking-[0.15em] sm:tracking-[0.22em] leading-tight">
            BUSINESS SETUP
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light mb-6 sm:mb-8 leading-relaxed px-2">
            Seamless company formation solutions across Free Zone and Mainland jurisdictions in the
            UAE, tailored to your business objectives.
          </p>
          <button
            onClick={() => handleNavigation('/contact')}
            className="inline-flex items-center bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-[0.15em] sm:tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">Start Formation</span>
          </button>
        </div>
      </section>

      {/* GATEWAY TO UAE MARKETS - NEW */}
      <section className="py-20 md:py-32 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8">
              <div>
                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                  GLOBAL OPPORTUNITY
                </p>
                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight">
                  YOUR GATEWAY TO <br />
                  <span className="text-primary-light">UAE MARKETS</span>
                </h2>
                <div className="w-20 h-1 bg-primary-light mb-8"></div>
                <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed mb-6">
                  The UAE offers a world-class business environment with unmatched infrastructure and strategic location.
                </p>
                <p className="text-gray-400 text-base leading-relaxed">
                  Choosing between Mainland and Free Zone is a critical decision that impacts your operations and market reach. Our experts guide you through the complexities of jurisdictional choices, licensing requirements, and legal structures to ensure your business starts on the strongest possible foundation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  { label: "Markets", val: "Global Access" },
                  { label: "Taxation", val: "0% Personal" },
                  { label: "Ownership", val: "Up to 100%" },
                  { label: "Timeline", val: "Fast-Track" }
                ].map((stat, i) => (
                  <div key={i} className="border-l-2 border-primary/30 pl-4 py-1">
                    <p className="share-tech text-white text-xs tracking-widest uppercase mb-1">{stat.label}</p>
                    <p className="text-primary-light text-lg font-medium tracking-tight">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop"
                  alt="Dubai Business District"
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE BUSINESS SETUP SOLUTIONS */}
      <section className="py-20 md:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="share-tech text-xs tracking-[0.3em] text-primary-light mb-3 uppercase">
              COMPANY FORMATION
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              COMPLETE BUSINESS SETUP SOLUTIONS
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto font-light">
              Whether you&apos;re establishing a Free Zone company or Mainland business, we provide
              end-to-end support for successful company formation in the UAE.
            </p>
          </div>

          {/* Free Zone & Mainland cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                title: 'FREE ZONE COMPANY',
                image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1200',
                items: ['100% foreign ownership', '0% corporate and personal tax', '100% repatriation of capital and profits', 'Simplified recruitment and visa solutions', 'Wide range of permissible business activities']
              },
              {
                title: 'MAINLAND COMPANY',
                image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200',
                items: ['Flexibility to trade across the UAE and globally', 'No restrictions on the number of visas', 'No minimum capital requirement for most activities', 'Direct government contract eligibility', 'Establish offices anywhere in the UAE']
              }
            ].map((card, idx) => (
              <div key={idx} className="group relative bg-dark/40 border border-primary/10 rounded-sm overflow-hidden backdrop-blur-sm hover:border-primary/40 transition-all duration-500 min-h-[400px]">
                <div className="absolute inset-0 z-0">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-30 group-hover:scale-110 group-hover:opacity-50 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
                </div>

                <div className="relative z-10 p-6 sm:p-8 md:p-10 h-full flex flex-col justify-end">
                  <h3 className="share-tech text-xl sm:text-2xl text-white mb-4 tracking-wider uppercase">
                    {card.title}
                  </h3>
                  <ul className="space-y-3">
                    {card.items.map((item, j) => (
                      <li key={j} className="flex items-start text-gray-300 text-xs sm:text-sm font-light">
                        <CheckCircle className="h-4 w-4 text-primary-light mr-3 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* License / Documentation / Corporate Support */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* License Services */}
            <div className="bg-dark/40 border border-primary/10 p-8 rounded-sm backdrop-blur-sm hover:bg-white/5 transition-colors group">
              <Briefcase className="h-8 w-8 text-primary-light mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="share-tech text-lg md:text-xl text-white mb-3 tracking-wider">
                LICENSE SERVICES
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm font-light">
                <li>• Trade license issuance</li>
                <li>• Professional license</li>
                <li>• Industrial license</li>
                <li>• License renewals</li>
                <li>• License amendments</li>
                <li>• Activity additions</li>
              </ul>
            </div>

            {/* Corporate Documentation */}
            <div className="bg-dark/40 border border-primary/10 p-8 rounded-sm backdrop-blur-sm hover:bg-white/5 transition-colors group">
              <FileText className="h-8 w-8 text-primary-light mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="share-tech text-lg md:text-xl text-white mb-3 tracking-wider">
                CORPORATE DOCUMENTATION
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm font-light">
                <li>• Memorandum of Association</li>
                <li>• Articles of Association</li>
                <li>• Share certificates</li>
                <li>• Board resolutions</li>
                <li>• Power of attorney</li>
                <li>• Notarization services</li>
              </ul>
            </div>

            {/* Corporate Support */}
            <div className="bg-dark/40 border border-primary/10 p-8 rounded-sm backdrop-blur-sm hover:bg-white/5 transition-colors group">
              <Globe className="h-8 w-8 text-primary-light mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="share-tech text-lg md:text-xl text-white mb-3 tracking-wider">
                CORPORATE SUPPORT
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm font-light">
                <li>• Annual compliance management</li>
                <li>• Government approvals</li>
                <li>• Corporate structuring advice</li>
                <li>• Business address services</li>
                <li>• Meeting room facilities</li>
                <li>• Mail handling services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS SETUP PROCESS */}
      <section className="py-20 md:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="share-tech text-xs tracking-[0.3em] text-primary-light mb-3 uppercase">
              PROCESS
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              BUSINESS SETUP PROCESS
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto font-light">
              Our systematic approach ensures smooth and efficient company formation from planning to
              visas and banking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'CONSULTATION & PLANNING',
                desc: 'Understand requirements and choose optimal structure.',
              },
              {
                num: '02',
                title: 'DOCUMENTATION',
                desc: 'Prepare and submit all required documents.',
              },
              {
                num: '03',
                title: 'APPROVALS & LICENSING',
                desc: 'Obtain government approvals and licenses.',
              },
              {
                num: '04',
                title: 'VISA & BANK SETUP',
                desc: 'Process visas and open corporate accounts.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-dark/40 border border-primary/10 p-8 rounded-sm text-center backdrop-blur-sm hover:border-primary/30 transition-colors"
              >
                <div className="bg-primary text-white w-12 h-12 rounded-sm flex items-center justify-center share-tech text-xl mx-auto mb-4 shadow-lg shadow-primary/20">
                  {step.num}
                </div>
                <h3 className="share-tech text-sm text-white mb-2 tracking-wider">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR FREE ZONES */}
      <section className="py-20 md:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="share-tech text-xs tracking-[0.3em] text-primary-light mb-3 uppercase">
              FREE ZONES
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              POPULAR FREE ZONES WE WORK WITH
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              'DMCC',
              'JAFZA',
              'Dubai Silicon Oasis',
              'DIFC',
              'IFZA',
              'Dubai CommerCity',
              'Dubai Airport Freezone',
              'Ajman Free Zone',
            ].map((zone) => (
              <div
                key={zone}
                className="bg-white/5 border border-primary/10 p-6 rounded-sm text-center hover:bg-white/10 transition-colors cursor-default"
              >
                <p className="share-tech text-xs md:text-sm text-white tracking-wider">
                  {zone.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <p className="share-tech text-xs tracking-[0.3em] text-primary-dark/60 mb-3 uppercase">
              READY TO LAUNCH
            </p>
            <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 tracking-wider">
              READY TO START YOUR UAE BUSINESS?
            </h2>
            <p className="text-lg md:text-xl text-primary-dark/80 mb-10 font-light">
              Contact our business setup experts for a consultation and discover the best company
              formation structure for your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('/contact')}
                className="group bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 border border-transparent hover:border-primary-dark/20"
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

export default BusinessSetupPage;
