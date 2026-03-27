
import { useState, useEffect } from 'react';
import { Target, Eye, Award, Users, Building2, TrendingUp } from 'lucide-react';

function AboutPage() {
  const journeyStages = [
    {
      id: 'foundation',
      label: 'Foundation',
      title: 'Built to Simplify UAE Business Operations',
      summary:
        'Global HR & PRO services was created with a single focus: make business operations in the UAE simpler, faster, and fully compliant.',
      details:
        'From day one, our mission has been to remove the friction from HR, PRO, and government processes. We saw how much time companies were losing on documentation, approvals, and compliance — and built a firm that treats these as its core strength, not a side function.',
    },
    {
      id: 'growth',
      label: 'Growth',
      title: 'From Support Provider to Strategic Partner',
      summary:
        'We quickly evolved from a service vendor into a trusted strategic partner for organizations across Dubai and the wider UAE.',
      details:
        'By combining regulatory expertise with a client-first mindset, we began supporting corporates, SMEs, and startups across multiple sectors. Our role expanded beyond "processing" to advising on structure, compliance risk, workforce planning, and long-term scalability.',
    },
    {
      id: 'scale',
      label: 'Scale',
      title: 'Scaling with Our Clients',
      summary:
        'As our clients grew, our solutions grew with them — in depth, scope, and sophistication.',
      details:
        'We developed end-to-end HR and PRO frameworks, optimized visa and licensing workflows, and created high-availability support models. Today, Global HR & PRO supports hundreds of clients across Dubai and the UAE with reliable, repeatable, and measurable processes.',
    },
    {
      id: 'future',
      label: 'Future',
      title: 'Future-Ready, Regulation-Led',
      summary:
        'We continue to invest in people, process, and technology to keep our clients ahead of regulatory change.',
      details:
        'The UAE business landscape moves fast. Our commitment is to stay ahead of that curve – monitoring regulatory shifts, fine-tuning our operations, and innovating how we deliver HR, PRO, and business setup services so our clients can focus on what they do best: growing their business.',
    },
  ];

  const [activeStageId, setActiveStageId] = useState(journeyStages[0].id);
  const activeStage = journeyStages.find((stage) => stage.id === activeStageId);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleNavigation = (path: string) => {
    console.log('Navigate to:', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }
          
          .animate-fadeInUp {
            animation: fadeInUp 0.8s ease-out forwards;
          }
          
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          
          .shimmer {
            background: linear-gradient(to right, transparent 0%, rgba(0,255,255,0.1) 50%, transparent 100%);
            background-size: 1000px 100%;
            animation: shimmer 3s infinite;
          }
          
          .glass-morphism {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(0, 255, 255, 0.1);
          }
          
          .card-hover {
            transition: all 0.3s ease;
          }
          
          .card-hover:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0, 255, 255, 0.15);
          }
        `}
      </style>

      {/* HERO */}
      <section className="relative h-[55vh] md:h-[60vh] flex items-center justify-center overflow-hidden border-b border-cyan-500/20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80"
            alt="Dubai skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className={`relative z-10 max-w-5xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="share-tech text-xs md:text-sm tracking-[0.3em] text-primary mb-4 uppercase animate-fadeInUp">
            DUBAI • UAE • BUSINESS SUPPORT
          </p>
          <h1 className="share-tech text-4xl md:text-6xl lg:text-7xl text-white mb-6 tracking-[0.2em] animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            HR Pro Services
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Your trusted partner for HR consulting, PRO services, and business setup solutions in
            Dubai and across the UAE.
          </p>
        </div>
      </section>

      {/* STATS STRIP (AT A GLANCE) */}
      <section className="border-b border-cyan-500/10 bg-black/70 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-morphism p-5 rounded-sm card-hover group cursor-pointer">
            <div className="share-tech text-3xl md:text-4xl text-white mb-1 group-hover:text-cyan-400 transition-colors">500+</div>
            <p className="text-cyan-400/80 text-xs md:text-sm font-light uppercase tracking-[0.2em]">
              Clients Served
            </p>
            <div className="h-0.5 w-0 group-hover:w-full bg-cyan-400 transition-all duration-500 mt-3"></div>
          </div>
          <div className="glass-morphism p-5 rounded-sm card-hover group cursor-pointer">
            <div className="share-tech text-3xl md:text-4xl text-white mb-1 group-hover:text-cyan-400 transition-colors">1000+</div>
            <p className="text-gray-500 text-xs md:text-sm font-light uppercase tracking-[0.2em]">
              Visas Processed
            </p>
            <div className="h-0.5 w-0 group-hover:w-full bg-cyan-400 transition-all duration-500 mt-3"></div>
          </div>
          <div className="glass-morphism p-5 rounded-sm card-hover group cursor-pointer">
            <div className="share-tech text-3xl md:text-4xl text-white mb-1 group-hover:text-cyan-400 transition-colors">98%</div>
            <p className="text-cyan-400/80 text-xs md:text-sm font-light uppercase tracking-[0.2em]">
              Success Rate
            </p>
            <div className="h-0.5 w-0 group-hover:w-full bg-cyan-400 transition-all duration-500 mt-3"></div>
          </div>
          <div className="glass-morphism p-5 rounded-sm card-hover group cursor-pointer">
            <div className="share-tech text-3xl md:text-4xl text-white mb-1 group-hover:text-cyan-400 transition-colors">24/7</div>
            <p className="text-cyan-400/80 text-xs md:text-sm font-light uppercase tracking-[0.2em]">
              Support
            </p>
            <div className="h-0.5 w-0 group-hover:w-full bg-cyan-400 transition-all duration-500 mt-3"></div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20 md:py-24 bg-black border-b border-cyan-500/10 relative overflow-hidden">
        {/* Background decorative element */}
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start relative z-10">
          <div className="animate-fadeInUp">
            <p className="share-tech text-xs tracking-[0.3em] text-cyan-400 mb-4 uppercase">
              ABOUT HR PRO SERVICES
            </p>
            <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-white mb-6 tracking-wider">
              WHO WE ARE
            </h2>

            {/* Add image */}
            <div className="mb-6 rounded-sm overflow-hidden border border-cyan-500/20 card-hover">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="Modern Dubai business district"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xl text-primary font-medium leading-relaxed animate-fadeInUp">
                HR Pro services is a trusted HR consulting, PRO services, and business setup advisory firm dedicated to supporting organizations across the UAE.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                At HR Pro services, we believe that strong businesses are built on solid foundations — from company formation and compliance to people, performance, and culture. We work closely with our clients to understand their business goals and operational needs, then deliver practical, compliant, and cost-effective solutions.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed font-light">
                With deep expertise in the UAE market, we combine HR advisory, PRO services, and company registration support to simplify complex processes. Our hands-on, tailored, and outcome-driven approach allows our clients to focus on growing their business while we take care of people operations, government procedures, and regulatory requirements.
              </p>
            </div>
          </div>

          <div className="space-y-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="glass-morphism p-6 rounded-sm card-hover relative overflow-hidden group">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
              <h3 className="share-tech text-sm text-cyan-400 tracking-[0.25em] mb-3 relative z-10">
                OUR CORE SERVICES
              </h3>
              <ul className="space-y-3 text-gray-300 text-sm md:text-base font-light relative z-10">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">▸</span>
                  <span>HR Consulting & Advisory – organization design, policies, performance management, compensation & rewards, and talent development.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">▸</span>
                  <span>HR Outsourcing & Operations – day-to-day HR support, employee lifecycle management, and compliance.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">▸</span>
                  <span>PRO Services – visa processing, labour contracts, Emirates ID, medicals, renewals, cancellations, and government liaison.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">▸</span>
                  <span>Company Registration & Business Setup – new company formation in Mainland and Free Zones, licensing, amendments, and renewals.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">▸</span>
                  <span>New Business Registration Support – end-to-end guidance for startups and new entities entering the UAE market.</span>
                </li>
              </ul>
            </div>

            <div className="glass-morphism p-6 rounded-sm card-hover relative overflow-hidden group">
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
              <h3 className="share-tech text-sm text-cyan-400 tracking-[0.25em] mb-3 relative z-10">
                WHY IT MATTERS
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed relative z-10">
                Every delay, resubmission, and missed update costs businesses time and momentum.
                At HR Pro Services, we simplify people, processes, and compliance, so you can focus on growing your business with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR JOURNEY (TIMELINE STYLE) */}
      <section className="py-20 md:py-24 bg-black border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="share-tech text-xs tracking-[0.3em] text-cyan-400 mb-3 uppercase">
                OUR STORY
              </p>
              <h2 className="share-tech text-3xl md:text-4xl text-white mb-3 tracking-wider">
                A JOURNEY BUILT ON COMPLIANCE & TRUST
              </h2>
              <p className="text-gray-400 max-w-2xl font-light">
                Global HR & PRO services was established with a clear purpose: to simplify the complex
                landscape of business operations in the UAE and become a long-term partner for
                organizations operating here.
              </p>
            </div>
          </div>

          {/* Tabs / Stages */}
          <div className="flex flex-wrap gap-3 mb-10">
            {journeyStages.map((stage) => (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`share-tech text-xs md:text-sm tracking-[0.18em] uppercase px-4 py-2 rounded-sm border transition-all ${activeStageId === stage.id
                  ? 'bg-cyan-500 text-white border-cyan-400'
                  : 'border-white/10 text-gray-400 hover:border-cyan-500/40 hover:text-cyan-400'
                  }`}
              >
                {stage.label}
              </button>
            ))}
          </div>

          {/* Active Stage Content */}
          {activeStage && (
            <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-10 items-start">
              <div className="glass-morphism p-8 md:p-10 rounded-sm card-hover relative overflow-hidden group">
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
                <h3 className="share-tech text-2xl md:text-3xl text-white mb-4 tracking-wider relative z-10">
                  {activeStage.title}
                </h3>
                <p className="text-gray-300 text-base md:text-lg mb-4 font-light leading-relaxed relative z-10">
                  {activeStage.summary}
                </p>
                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed relative z-10">
                  {activeStage.details}
                </p>

                {/* Progress indicator */}
                <div className="mt-6 flex gap-2 relative z-10">
                  {journeyStages.map((stage) => (
                    <div
                      key={stage.id}
                      className={`h-1 flex-1 rounded-full transition-all duration-500 ${stage.id === activeStageId ? 'bg-cyan-400' : 'bg-white/10'
                        }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass-morphism p-6 rounded-sm card-hover relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl"></div>
                  <p className="share-tech text-xs tracking-[0.25em] text-cyan-400 mb-2 uppercase relative z-10">
                    TODAY
                  </p>
                  <p className="text-gray-300 text-sm md:text-base font-light relative z-10">
                    Today, we serve hundreds of clients across Dubai and the wider UAE – from
                    ambitious startups to established corporations – with a model built on
                    transparency, regulatory expertise, and service reliability.
                  </p>
                </div>
                <div className="glass-morphism p-6 rounded-sm card-hover relative overflow-hidden group">
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl"></div>
                  <p className="share-tech text-xs tracking-[0.25em] text-cyan-400 mb-2 uppercase relative z-10">
                    GOING FORWARD
                  </p>
                  <p className="text-gray-400 text-sm md:text-base font-light relative z-10">
                    As regulations evolve, we stay ahead – so our clients don't have to. Our promise
                    is to remain the most reliable and efficient partner for HR, PRO, and business
                    setup services in the UAE.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* VISION, MISSION & VALUES */}
      <section className="py-20 md:py-24 bg-black border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="share-tech text-xs tracking-[0.3em] text-cyan-400 mb-3 uppercase">
              DIRECTION & PRINCIPLES
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              VISION & MISSION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start mb-5 relative z-10">
                <Eye className="h-8 w-8 text-cyan-400 mr-4 mt-1 group-hover:text-cyan-300 group-hover:scale-110 transition-all" />
                <div>
                  <h3 className="share-tech text-2xl text-white mb-3 tracking-wider">OUR VISION</h3>
                  <p className="text-gray-400 leading-relaxed font-light">
                    To become a leading and trusted partner for HR consulting, PRO services, and business setup, known for simplifying compliance, empowering people, and enabling business to grow with confidence and clarity.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start mb-5 relative z-10">
                <Target className="h-8 w-8 text-cyan-400 mr-4 mt-1 group-hover:text-cyan-300 group-hover:scale-110 transition-all" />
                <div>
                  <h3 className="share-tech text-2xl text-white mb-3 tracking-wider">OUR MISSION</h3>
                  <p className="text-gray-400 leading-relaxed font-light">
                    To support business by delivering integrated HR, PRO and company registration solutions that ensure compliance, strengthen people foundations, and enable sustainable growth.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start mb-5 relative z-10">
                <Award className="h-8 w-8 text-cyan-400 mr-4 mt-1 group-hover:text-cyan-300 group-hover:scale-110 transition-all" />
                <div>
                  <h3 className="share-tech text-2xl text-white mb-3 tracking-wider">OUR VALUE</h3>
                  <p className="text-gray-400 leading-relaxed font-light">
                    We offer a single point of contact for HR, PRO services, and company registration, combining senior expertise, local market knowledge, and hands-on delivery, without the cost and complexity of managing multiple service providers.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start mb-5 relative z-10">
                <TrendingUp className="h-8 w-8 text-cyan-400 mr-4 mt-1 group-hover:text-cyan-300 group-hover:scale-110 transition-all" />
                <div>
                  <h3 className="share-tech text-2xl text-white mb-3 tracking-wider">OUR COMMITMENT</h3>
                  <p className="text-gray-400 leading-relaxed font-light">
                    At HR Pro Services, we simplify people, processes, and compliance, so you can focus on growing your business with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-morphism p-10 rounded-sm card-hover relative overflow-hidden group">
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></div>
            <div className="flex items-center mb-8 relative z-10">
              <Award className="h-8 w-8 text-cyan-400 mr-3 group-hover:rotate-12 transition-transform" />
              <h3 className="share-tech text-2xl text-white tracking-wider">OUR CODE OF CONDUCT</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
              {[
                { title: 'INTEGRITY', desc: 'We act with honesty, transparency, and full compliance, we earn our client’s trust through ethical and responsible practices.' },
                { title: 'PARTNERSHIP', desc: 'We believe in long-term relationships. We work as a true extension of our clients’ teams, collaborating closely to understand their goals and support their success.' },
                { title: 'ACCOUNTABILITY', desc: 'We take ownership of our commitments and deliver on our promises. We are responsible for our actions, our outcomes, and the quality of our work.' },
                { title: 'EXCELLENCE', desc: 'We strive for the highest standards in everything we do from strategic advice to hands-on execution, delivering senior expertise, precision, and consistent quality.' },
                { title: 'CONFIDENTIALLY', desc: 'We protect our clients’ information with the highest level of discretion and professionalism. Client data and sensitive information are always handled securely and respectfully.' }
              ].map((value, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredValue(index)}
                  onMouseLeave={() => setHoveredValue(null)}
                  className={`transition-all duration-300 ${hoveredValue === index ? 'scale-105' : hoveredValue !== null ? 'opacity-50' : ''}`}
                >
                  <h4 className="share-tech text-white mb-3 tracking-wider text-sm">{value.title}</h4>
                  <p className="text-gray-500 text-sm font-light">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-20 md:py-24 bg-black border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="share-tech text-xs tracking-[0.3em] text-cyan-400 mb-3 uppercase">
              CLIENT SEGMENTS
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              WHO WE SERVE
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto font-light">
              Whether you are scaling a large enterprise or launching your first venture, our
              solutions are designed to match your pace, complexity, and compliance needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl transform group-hover:scale-150 transition-transform duration-700"></div>
              <Building2 className="h-12 w-12 text-cyan-400 mb-6 group-hover:scale-110 transition-transform relative z-10" />
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider relative z-10">
                LARGE CORPORATES
              </h3>
              <p className="text-gray-400 leading-relaxed font-light relative z-10">
                Comprehensive HR outsourcing, PRO services, and compliance management for
                established enterprises with complex requirements and large teams across multiple
                UAE locations.
              </p>
            </div>

            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl transform group-hover:scale-150 transition-transform duration-700"></div>
              <Users className="h-12 w-12 text-cyan-400 mb-6 group-hover:scale-110 transition-transform relative z-10" />
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider relative z-10">SMEs</h3>
              <p className="text-gray-400 leading-relaxed font-light relative z-10">
                Scalable solutions including HR support, visa processing, and government relations
                tailored for small and medium enterprises looking to grow efficiently in the UAE
                market.
              </p>
            </div>

            <div className="glass-morphism p-10 rounded-sm card-hover group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl transform group-hover:scale-150 transition-transform duration-700"></div>
              <TrendingUp className="h-12 w-12 text-cyan-400 mb-6 group-hover:scale-110 transition-transform relative z-10" />
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider relative z-10">STARTUPS</h3>
              <p className="text-gray-400 leading-relaxed font-light relative z-10">
                Complete business setup services, licensing support, and cost-effective HR and PRO
                packages designed specifically for new ventures establishing their presence in Dubai
                and across the UAE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STRATEGIC PARTNERS */}
      <section className="py-20 md:py-24 bg-black border-b border-cyan-500/10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-12">
          <div className="text-center">
            <p className="share-tech text-xs tracking-[0.3em] text-cyan-400 mb-3 uppercase">
              OUR NETWORK
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider uppercase">
              STRATEGIC PARTNERS
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-light">
              We work closely with the leading free zones and government entities across the UAE to ensure seamless operations for our clients.
            </p>
          </div>
        </div>

        {/* Infinite Marquee */}
        <div className="relative flex overflow-x-hidden">
          <div className="py-12 animate-marquee flex whitespace-nowrap">
            {[
              'DMCC', 'IFZA', 'MEYDAN', 'JAFZA', 'DAFZA', 'FTA',
              'MOHRE', 'DRIVE', 'RTA', 'DED', 'AMER', 'TASHEEL'
            ].map((partner, idx) => (
              <div
                key={idx}
                className="mx-8 glass-morphism px-10 py-6 rounded-sm border border-cyan-500/10 flex items-center justify-center min-w-[200px] group hover:border-cyan-500/30 transition-all duration-300"
              >
                <span className="share-tech text-2xl text-white/40 group-hover:text-cyan-400 tracking-[0.2em] font-bold transition-colors">
                  {partner}
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-0 py-12 animate-marquee2 flex whitespace-nowrap">
            {[
              'DMCC', 'IFZA', 'MEYDAN', 'JAFZA', 'DAFZA', 'FTA',
              'MOHRE', 'DRIVE', 'RTA', 'DED', 'AMER', 'TASHEEL'
            ].map((partner, idx) => (
              <div
                key={idx}
                className="mx-8 glass-morphism px-10 py-6 rounded-sm border border-cyan-500/10 flex items-center justify-center min-w-[200px] group hover:border-cyan-500/30 transition-all duration-300"
              >
                <span className="share-tech text-2xl text-white/40 group-hover:text-cyan-400 tracking-[0.2em] font-bold transition-colors">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>

        <style>{`
           @keyframes marquee {
             0% { transform: translateX(0%); }
             100% { transform: translateX(-100%); }
           }
           @keyframes marquee2 {
             0% { transform: translateX(100%); }
             100% { transform: translateX(0%); }
           }
           .animate-marquee {
             animation: marquee 30s linear infinite;
           }
           .animate-marquee2 {
             animation: marquee2 30s linear infinite;
           }
         `}</style>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 bg-dark border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <p className="share-tech text-xs tracking-[0.3em] text-primary-dark/60 mb-3 uppercase">
              LET&apos;S WORK TOGETHER
            </p>
            <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 tracking-wider">
              PARTNER WITH US
            </h2>
            <p className="text-lg md:text-xl text-primary-dark/80 mb-10 font-light">
              Experience the difference of working with a dedicated team committed to your business
              success in the UAE.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('contact')}
                className="group bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark transition-all border border-transparent hover:border-primary-dark/20"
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

export default AboutPage;
