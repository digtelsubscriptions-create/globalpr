import {
  Users,
  CheckCircle,
  FileText,
  Clock,
  Shield,
  TrendingUp,
  HelpCircle,
  Phone,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HRConsultingPage() {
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
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80"
            alt="HR consulting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-12 sm:py-0">
          <p className="share-tech text-[0.6rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3 sm:mb-4 uppercase">
            HR CONSULTING • OUTSOURCED HR • UAE
          </p>
          <h1 className="share-tech text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-5 tracking-[0.15em] sm:tracking-[0.22em] leading-tight">
            HR CONSULTING &amp; OUTSOURCED HR
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light mb-6 sm:mb-8 leading-relaxed px-2">
            Comprehensive human resource solutions designed to streamline HR operations, ensure
            compliance, and enhance employee satisfaction across your UAE organization.
          </p>
          <button
            onClick={() => handleNavigation('/contact')}
            className="inline-flex items-center justify-center bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-[0.15em] sm:tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">Get HR Consultation</span>
          </button>
        </div>
      </section>

      {/* STRATEGIC IMPACT SECTION - NEW */}
      <section className="py-20 md:py-32 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative aspect-square sm:aspect-[4/3] md:aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1768399276/10456_b172h9.jpg"
                  alt="Strategic HR Meeting"
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"></div>

                {/* Floating Metric */}
                <div className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl animate-float">
                  <p className="text-primary-light text-2xl font-bold font-share">40%</p>
                  <p className="text-[10px] text-white/60 tracking-tighter uppercase font-share">Cost Efficiency</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                  BEYOND ADMINISTRATION
                </p>
                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight">
                  STRATEGIC HR <br />
                  <span className="text-primary-light">PARTNERSHIP</span>
                </h2>
                <div className="w-20 h-1 bg-primary-light mb-8"></div>
                <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed mb-6">
                  **we are a business partner**
                </p>
                <p className="text-gray-400 text-base leading-relaxed">
                  Global HR & PRO provides HR consulting and outsourced HR support that is regulation-led, people-centric. Our team acts as an extension of your leadership, ensuring your human capital is your greatest asset.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { title: "Talent strategy", desc: "Long-term growth support" },
                  { title: "Performance management", desc: "Optimizing results" },
                  { title: "Reward & Recognition", desc: "Incentivizing excellence" },
                  { title: "Operational Excellence", desc: "Streamlined HR systems" }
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

      {/* COMPLETE HR SERVICE PORTFOLIO */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              HR CAPABILITIES
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              Your HR Partner for Sustainable Growth
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto font-light px-4">
              Let us handle HR, so you can focus on growing your business

            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: FileText,
                title: 'HR Consulting & Services – (outsource services)',
                image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800',
                items: ['HR Setup , Policy & Compliance', ' Recruitment Performance ', ' OKRs Reward & Compensation', 'Org Design Leadership ', 'Culture HR Transformation Special Advisor']
              },
              {
                icon: Users,
                title: 'HR Setup & Compliance',
                image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800',
                items: ['HR policies & handbook', 'Contracts & compliance', 'Onboarding & offboarding', 'Monthly HR retainer', 'Payroll & WPS support', 'HR audits']
              },
              {
                icon: Clock,
                title: 'Recruitment & Talent Acquisition',
                image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800',
                items: ['End-to-end recruitment ', 'Interview & assessment', 'Offering & onboarding']
              },
              {
                icon: Shield,
                title: 'Performance Management & OKRs',
                image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800',
                items: ['OKR & KPI frameworks', 'Performance cycles', 'Rating systems', 'Manager coaching']
              },
              {
                icon: TrendingUp,
                title: 'Reward, Compensation & Benefits',
                image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800',
                items: ['Salary benchmarking', 'Pay bands & grading', 'Bonus & incentives', 'Rewards programs']
              },
              {
                icon: FileText,
                title: 'Organizational Design & Career Frameworks',
                image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800',
                items: ['Org structure design', 'Job families & JDs', 'Career paths', 'Succession planning']
              },
              {
                icon: FileText,
                title: 'Learning, Leadership & Culture',
                image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800',
                items: ['Leadership training', 'Manager development', 'Culture & values', 'Engagement programs']
              },
              {
                icon: FileText,
                title: 'HR Transformation & Digital HR',
                image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800',
                items: ['HRMS( Human Resource Management System) implementation', 'Process automation', 'Dashboards & analytics']
              },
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
                  <h3 className="share-tech text-white mb-2.5 sm:mb-3 tracking-wider text-xs sm:text-sm md:text-base leading-tight">
                    {card.title}
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm font-light">
                    {card.items.map((item, j) => (
                      <li key={j}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY OUTSOURCE HR */}
      <section className="py-20 md:py-32 bg-dark border-b border-primary/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="mb-10 lg:mb-12">
                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                  STRATEGIC VALUE
                </p>
                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight px-0">
                  WHY OUTSOURCE YOUR HR?
                </h2>
                <div className="w-20 h-1 bg-primary-light mb-8"></div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {[
                  {
                    title: 'Cost Efficiency',
                    text: 'Reduce overhead costs associated with maintaining an in-house HR department.',
                  },
                  {
                    title: 'Compliance Assurance',
                    text: 'Stay updated with UAE labor law changes and maintain full compliance.',
                  },
                  {
                    title: 'Expert Knowledge',
                    text: 'Access professionals with deep understanding of UAE employment practices.',
                  },
                  {
                    title: 'Scalability & Flexibility',
                    text: 'Scale HR services up or down based on your business needs seamlessly.',
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/5 border border-primary/10 p-5 rounded-sm hover:border-primary/30 transition-colors flex gap-4">
                    <CheckCircle className="h-5 w-5 text-primary-light flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-sm sm:text-base text-white mb-1 font-medium">{item.title}</h3>
                      <p className="text-gray-400 text-[0.7rem] sm:text-xs font-light leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1768399350/21515_nl4tbz.jpg"
                  alt="HR Team Collaboration"
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HR SERVICE PROCESS */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              DELIVERY MODEL
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
              OUR HR SERVICE PROCESS
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto font-light px-4">
              A structured approach to delivering exceptional HR services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                number: '01',
                title: 'ONGOING MANAGEMENT',
                text: 'Continuous HR support and optimization.',
              },
              {
                number: '02',
                title: 'ASSESSMENT',
                text: 'Evaluate your current HR setup and identify needs.',
              },
              {
                number: '03',
                title: 'CUSTOMISATION',
                text: 'Design tailored HR solutions for your business.',
              },
              {
                number: '04',
                title: 'IMPLEMENTATION',
                text: 'Deploy HR systems and processes seamlessly.',
              },
            ].map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center text-center group"
              >
                <div className="bg-primary text-white w-14 h-14 sm:w-16 sm:h-16 rounded-sm flex items-center justify-center share-tech text-lg sm:text-xl mb-3 sm:mb-4 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
                <h3 className="share-tech text-xs sm:text-sm text-white mb-2 tracking-wider">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm font-light max-w-xs px-2">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <HelpCircle className="h-8 w-8 sm:h-10 sm:w-10 text-primary-light mx-auto mb-3 sm:mb-4" />
            <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
              FAQs
            </p>
            <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-2 tracking-wide sm:tracking-wider leading-tight px-2">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {[
              {
                q: 'Do you handle payroll for companies of all sizes?',
                a: 'Yes, we manage payroll for startups with just a few employees to large corporations with hundreds of staff. Our systems are scalable and compliant with WPS requirements.',
              },
              {
                q: 'Can we customize the HR services package?',
                a: 'Absolutely. Every business has unique needs. We offer flexible packages and can customise services to match your specific requirements and budget.',
              },
              {
                q: 'How quickly can you onboard our company?',
                a: 'Depending on your company size and requirements, onboarding typically takes 1–2 weeks. We work efficiently to minimise disruption while ensuring a thorough transition.',
              },
              {
                q: 'How do you ensure UAE labor law compliance?',
                a: 'Our team stays constantly updated on UAE labor law changes, MOHRE regulations, and employment standards. We conduct regular compliance audits and implement policy updates proactively.',
              },
              {
                q: 'What is the difference between HR consulting and outsourced HR?',
                a: 'HR consulting involves advisory services and strategy development, while outsourced HR means we handle the day-to-day HR operations on your behalf. We offer both services and can combine them based on your needs.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-primary/10 p-4 sm:p-5 md:p-6 rounded-sm backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <h3 className="text-sm sm:text-base md:text-lg text-white mb-2 sm:mb-3 font-medium leading-snug">
                  {item.q}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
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
              TRANSFORM YOUR HR
            </p>
            <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 tracking-wider">
              TRANSFORM YOUR HR OPERATIONS
            </h2>
            <p className="text-lg md:text-xl text-primary-dark/80 mb-10 font-light">
              Partner with Global HR & PRO services for HR consulting and outsourced HR services that drive
              efficiency, compliance, and employee satisfaction.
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
