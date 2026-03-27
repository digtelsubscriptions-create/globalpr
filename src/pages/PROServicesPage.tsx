import {
  FileCheck,
  CheckCircle,
  CreditCard,
  FileText,
  Users,
  Globe,
  HelpCircle,
  Phone,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PROServicesPage() {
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

      <section className="relative min-h-[70vh] sm:h-[60vh] md:h-[65vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc] border-b border-primary/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80"
            alt="PRO Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-12 sm:py-0">
          <p className="share-tech text-[0.6rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3 sm:mb-4 uppercase">
            PRO SERVICES • VISA • GOVERNMENT LIAISON
          </p>
          <h1 className="share-tech text-2xl sm:text-4xl md:text-5xl lg:text-7xl text-white mb-4 sm:mb-6 tracking-[0.15em] sm:tracking-[0.22em] leading-tight">
            PRO SERVICES
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light mb-6 sm:mb-8 leading-relaxed px-2">
            Expert visa processing, government liaison, and complete PRO services to keep your
            business operations running smoothly and compliantly in the UAE.
          </p>
          <button
            onClick={() => handleNavigation('/contact')}
            className="inline-flex items-center bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-[0.15em] sm:tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">Get Support</span>
          </button>
        </div>
      </section>

      {/* LIAISON EXCELLENCE SECTION - NEW */}
      <section className="py-20 md:py-32 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=1200&auto=format&fit=crop"
                  alt="Government Liaison Excellence"
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"></div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                  SEAMLESS COMPLIANCE
                </p>
                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight">
                  GOVERNMENT LIAISON <br />
                  <span className="text-primary-light">EXCELLENCE</span>
                </h2>
                <div className="w-20 h-1 bg-primary-light mb-8"></div>
                <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed mb-6">
                  Establishing a business in the UAE requires strong relationships with local authorities.
                </p>
                <p className="text-gray-400 text-base leading-relaxed">
                  Our PRO team handles all government liaison work with efficiency and transparency. From MOHRE and ICP to various Free Zone authorities, we ensure your documentation is processed accurately, reducing lead times and ensuring 100% compliance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { title: "Fast-Track", desc: "Expedited processing" },
                  { title: "Transparent", desc: "Real-time updates" },
                  { title: "Expert Hub", desc: "Regulatory knowledge" },
                  { title: "Hassle-Free", desc: "End-to-end management" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 bg-white/5 border border-white/10 rounded-xl hover:border-primary/30 transition-colors">
                    <CheckCircle className="h-5 w-5 text-primary-light flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="share-tech text-white text-sm tracking-wider uppercase">{item.title}</h4>
                      <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE SERVICES */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              SERVICE CATEGORIES
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              COMPREHENSIVE PRO SERVICES
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto font-light px-4">
              End-to-end PRO support covering visas, Emirates ID, licensing, attestations, and
              government liaison for businesses operating in the UAE.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: Users,
                title: 'VISA PROCESSING',
                image: 'https://images.unsplash.com/photo-1574950578143-858c6fc58922?q=80&w=800',
                items: ['Employment visa processing', 'Family visa applications', 'Investor & partner visas', 'Golden Visa', 'Health Insurance / Medical Insurance', 'Visa renewals & cancellations', 'Visa status changes']
              },
              {
                icon: CreditCard,
                title: 'EMIRATES ID',
                image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800',
                items: ['New Emirates ID applications', 'Emirates ID renewals', 'Lost/damaged ID replacement', 'Biometric registration', 'ID collection & delivery']
              },
              {
                icon: FileText,
                title: 'LABOR & IMMIGRATION',
                image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800',
                items: ['Labor card processing & renewal', 'Work permit applications', 'MOHRE services & liaison', 'Immigration compliance support', 'Quota management']
              },
              {
                icon: FileCheck,
                title: 'LICENSE SERVICES',
                image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=800',
                items: ['Company Formation', 'Trade license renewals', 'License amendments & updates', 'Activity additions', 'Partner/shareholder changes', 'Company Winding up']
              },
              {
                icon: Globe,
                title: 'ATTESTATIONS',
                image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800',
                items: ['Educational certificate attestation', 'Commercial document attestation', 'Embassy attestations', 'MOFA attestation services', 'Translation & notarization']
              },
              {
                icon: FileText,
                title: 'GOVERNMENT LIAISON',
                image: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=800',
                items: ['Government department coordination', 'Permit & approval applications', 'Municipality services', 'Free zone authority liaison', 'Document submission & follow-up', 'Dubai Customs and Porth Authority Services']
              }
            ].map((card, i) => (
              <div key={i} className="group relative bg-dark/40 border border-primary/10 rounded-sm overflow-hidden backdrop-blur-sm hover:border-primary/40 transition-all duration-500">
                <div className="absolute inset-0 z-0">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />
                </div>

                <div className="relative z-10 p-5 sm:p-6 md:p-8">
                  <div className="bg-primary/20 w-10 h-10 sm:w-12 sm:h-12 rounded-sm flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/30 transition-colors">
                    <card.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary-light" />
                  </div>
                  <h3 className="share-tech text-white mb-3 sm:mb-4 tracking-wider text-xs sm:text-sm md:text-base leading-tight">
                    {card.title}
                  </h3>
                  <ul className="space-y-2 sm:space-y-3 text-gray-400 font-light text-xs sm:text-sm">
                    {card.items.map((item, j) => (
                      <li key={j} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-primary-light rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISA WORKFLOW */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              VISA WORKFLOW
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              STRUCTURED VISA PROCESS
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto font-light px-4">
              A clear, step-by-step process to ensure every visa is processed accurately and on time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {[
              { number: '01', label: 'COLLECTION', text: 'Gather required documents.' },
              { number: '02', label: 'SUBMISSION', text: 'Submit to relevant authorities.' },
              { number: '03', label: 'PROCESSING', text: 'Track progress and coordinate.' },
              { number: '04', label: 'MEDICAL & ID', text: 'Arrange medical tests & ID.' },
              { number: '05', label: 'STAMPING', text: 'Final visa stamping and completion.' },
            ].map((step) => (
              <div
                key={step.number}
                className="bg-white/5 border border-primary/10 p-5 sm:p-6 rounded-sm text-center backdrop-blur-sm"
              >
                <div className="bg-primary text-white w-10 h-10 sm:w-12 sm:h-12 rounded-sm flex items-center justify-center share-tech text-lg sm:text-xl mx-auto mb-3 sm:mb-4 shadow-lg shadow-primary/20">
                  {step.number}
                </div>
                <h3 className="share-tech text-white mb-1.5 sm:mb-2 tracking-wider text-xs sm:text-sm">
                  {step.label}
                </h3>
                <p className="text-gray-400 text-[0.65rem] sm:text-xs font-light leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              ADVANTAGES
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              WHY CHOOSE OUR PRO TEAM
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                title: 'FAST PROCESSING',
                text: 'Expedited processing through established government relationships and efficient workflows.',
              },
              {
                title: '100% COMPLIANCE',
                text: 'Expert knowledge of UAE immigration laws and regulations ensures error-free processing.',
              },
              {
                title: 'TRANSPARENT',
                text: 'Regular updates on application status and clear communication throughout the process.',
              },
              {
                title: 'DOCUMENT MANAGEMENT',
                text: 'Secure handling and organised management of all business and employee documents.',
              },
              {
                title: 'GOVERNMENT RELATIONS',
                text: 'Strong relationships with key government departments for smooth coordination.',
              },
              {
                title: 'HASSLE-FREE',
                text: 'We handle all government interactions so you can focus on operations.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-dark/40 border border-primary/10 p-5 sm:p-6 md:p-8 rounded-sm backdrop-blur-sm hover:border-primary/30 transition-colors"
              >
                <CheckCircle className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary-light mb-3 sm:mb-4" />
                <h3 className="share-tech text-base sm:text-lg md:text-xl text-white mb-2 sm:mb-3 tracking-wider leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-xs sm:text-sm md:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <HelpCircle className="h-8 w-8 sm:h-10 sm:w-10 text-primary-light mx-auto mb-3 sm:mb-4" />
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              FAQs
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {[
              {
                q: 'Do you handle visa cancellations?',
                a: 'Yes, we manage the complete visa cancellation process including clearance from immigration, labour department, and ensuring compliance with all exit requirements.',
              },
              {
                q: 'Can you expedite urgent applications?',
                a: 'Yes, we offer express processing services for urgent visa requirements. Share your timeline with us and we will provide options for expedited processing.',
              },
              {
                q: 'How long does visa processing take?',
                a: 'Standard employment visa processing typically takes 5–7 working days from document submission. Express processing options are available for urgent requirements.',
              },
              {
                q: 'What documents are required?',
                a: 'Requirements vary by visa type but typically include passport copies, photos, educational certificates, company documents, and offer letters. We provide a complete checklist based on your specific needs.',
              },
            ].map((item) => (
              <div
                key={item.q}
                className="bg-white/5 border border-primary/10 p-5 sm:p-6 md:p-8 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <h3 className="text-sm sm:text-base md:text-lg text-white mb-2 sm:mb-3 font-medium leading-snug">
                  {item.q}
                </h3>
                <p className="text-gray-400 leading-relaxed font-light text-xs sm:text-sm md:text-base">
                  {item.a}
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
              SIMPLIFY OPERATIONS
            </p>
            <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 tracking-wider">
              LET US HANDLE YOUR PRO WORK
            </h2>
            <p className="text-lg md:text-xl text-primary-dark/80 mb-10 font-light">
              Let our expert PRO team manage visa processing, government liaison, and documentation so
              your organisation stays compliant and focused on growth.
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
