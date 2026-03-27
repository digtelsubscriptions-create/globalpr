import {
    FileText,
    CheckCircle,
    TrendingUp,
    HelpCircle,
    Phone,
    Calculator,
    PieChart,
    ShieldCheck,
    BarChart3,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PayrollAccountingPage() {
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
                        src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&q=80"
                        alt="Payroll and Accounting"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/80"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-12 sm:py-0">
                    <p className="share-tech text-[0.6rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3 sm:mb-4 uppercase">
                        PAYROLL • ACCOUNTING • VAT • UAE
                    </p>
                    <h1 className="share-tech text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-5 tracking-[0.15em] sm:tracking-[0.22em] leading-tight">
                        PAYROLL &amp; ACCOUNTING
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light mb-6 sm:mb-8 leading-relaxed px-2">
                        Precision-driven payroll management, WPS compliance, and expert accounting solutions designed to provide financial clarity and regulatory peace of mind for UAE businesses.
                    </p>
                    <button
                        onClick={() => handleNavigation('/contact')}
                        className="inline-flex items-center justify-center bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-[0.15em] sm:tracking-[0.2em] text-[0.65rem] sm:text-xs md:text-sm uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                        <span className="whitespace-nowrap">Get Financial Support</span>
                    </button>
                </div>
            </section>

            {/* STRATEGIC IMPACT SECTION */}
            <section className="py-20 md:py-32 bg-dark relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            <div className="relative aspect-square sm:aspect-[4/3] md:aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80"
                                    alt="Financial Strategy"
                                    className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"></div>

                                {/* Floating Metric */}
                                <div className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl animate-float">
                                    <p className="text-primary-light text-2xl font-bold font-share">99.9%</p>
                                    <p className="text-[10px] text-white/60 tracking-tighter uppercase font-share">Compliance Accuracy</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                                    FINANCIAL EXCELLENCE
                                </p>
                                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight">
                                    STRATEGIC FINANCIAL <br />
                                    <span className="text-primary-light">PARTNERSHIP</span>
                                </h2>
                                <div className="w-20 h-1 bg-primary-light mb-8"></div>
                                <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed mb-6">
                                    Modern business demands more than just bookkeeping. It requires strategic financial oversight and 100% regulatory compliance.
                                </p>
                                <p className="text-gray-400 text-base leading-relaxed">
                                    At Global HR & PRO services, we simplify the complexities of UAE financial regulations. From ensuring your staff are paid correctly through WPS to maintaining audit-ready books and navigating VAT requirements, we provide the financial foundation your business needs to thrive.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                                {[
                                    { title: "Payroll and WPS", desc: "Guaranteed salary transfers" },
                                    { title: "VAT and Corporate Tax Preparedness", desc: "Expert tax representation" },
                                    { title: "Bookkeeping", desc: "Real-time financial tracking" },
                                    { title: "Audit and Liquidation", desc: "Professional winding up services" }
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

            {/* SERVICE PORTFOLIO */}
            <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-dark border-b border-primary/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 sm:mb-12 md:mb-14">
                        <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-primary-light mb-2 sm:mb-3 uppercase">
                            OUR CAPABILITIES
                        </p>
                        <h2 className="share-tech text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4 tracking-wide sm:tracking-wider leading-tight px-2">
                            Comprehensive Financial Solutions
                        </h2>
                        <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-3xl mx-auto font-light px-4">
                            End-to-end financial support to keep your business compliant and your growth on track.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                        {[
                            {
                                icon: Calculator,
                                title: 'WPS Payroll Processing',
                                image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=800',
                                items: ['Salary calculation & WPS file generation', 'Wages Protection System (WPS) compliance', 'End-of-service (EOSB) calculations', 'Employee pay slip generation']
                            },
                            {
                                icon: PieChart,
                                title: 'Accounting & Bookkeeping',
                                image: 'https://res.cloudinary.com/dxq0nrirt/image/upload/v1768633671/339_pnjmqt.jpg',
                                items: ['Daily transaction recording', 'Bank & credit card reconciliation', 'Accounts payable & receivable', 'Fixed asset management']
                            },
                            {
                                icon: BarChart3,
                                title: 'VAT Services & Filing',
                                image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800',
                                items: ['VAT registration & deregistration', 'Quarterly VAT return filing', 'VAT audit support', 'FTA correspondence & advisory']
                            },
                            {
                                icon: TrendingUp,
                                title: 'Financial Reporting',
                                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
                                items: ['Profit & Loss statements', 'Balance sheet preparation', 'Cash flow analysis', 'Monthly management reports']
                            },
                            {
                                icon: ShieldCheck,
                                title: 'Audit & Compliance Support',
                                image: 'https://res.cloudinary.com/dxq0nrirt/image/upload/v1768634263/1527_m50dks.jpg',
                                items: ['Internal audit assistance', 'External audit coordination', 'Corporate Tax preparation', 'Regulatory compliance checks']
                            },
                            {
                                icon: FileText,
                                title: 'Corporate Tax Advisory',
                                image: 'https://res.cloudinary.com/dxq0nrirt/image/upload/v1768634324/20042005_td7z4j.jpg',
                                items: ['Tax registration support', 'Strategic tax planning', 'Compliance with new UAE tax laws', 'Financial structure optimization']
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

            {/* WHY CHOOSE OUR FINANCIAL SERVICES */}
            <section className="py-20 md:py-32 bg-dark border-b border-primary/10 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="mb-10 lg:mb-12">
                                <p className="share-tech text-[0.6rem] sm:text-xs tracking-[0.3em] text-primary-light mb-4 uppercase font-medium">
                                    THE VALUE ADD
                                </p>
                                <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-6 tracking-wide leading-tight px-0">
                                    ACCURACY MEETS <br /> COMPLIANCE
                                </h2>
                                <div className="w-20 h-1 bg-primary-light mb-8"></div>
                            </div>

                            <div className="space-y-4 sm:space-y-6">
                                {[
                                    {
                                        title: 'Precision & Accuracy',
                                        text: 'Eliminate errors in salary processing and financial tracking with our expert systems.',
                                    },
                                    {
                                        title: 'Strategic Readiness',
                                        text: 'Stay ahead of UAE tax changes, including Corporate Tax and VAT amendments.',
                                    },
                                    {
                                        title: 'Data Confidentiality',
                                        text: 'Your financial data is handled with the highest level of security and discretion.',
                                    },
                                    {
                                        title: 'Financial Oversight',
                                        text: 'Gain real insights into your business performance with professional reporting.',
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
                                    src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1768634499/2150377139_fy2wxd.jpg"
                                    alt="Financial Analysis"
                                    className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60"></div>
                            </div>
                        </div>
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
                            FINANCIAL SERVICES FAQ
                        </h2>
                    </div>

                    <div className="space-y-4 sm:space-y-6">
                        {[
                            {
                                q: 'What is WPS compliance and why is it mandatory?',
                                a: 'The Wages Protection System (WPS) is an electronic salary transfer system that allows institutions to pay wages via banks and exchange houses. It is mandatory for all private sector companies to ensure timely and full payment of wages.',
                            },
                            {
                                q: 'Can you assist with VAT for small and medium businesses?',
                                a: 'Yes, we handle the entire VAT lifecycle, from determining registration thresholds to quarterly filings and managing any correspondence with the Federal Tax Authority (FTA).',
                            },
                            {
                                q: 'How frequently will I receive financial reports?',
                                a: 'We provide monthly management reports, including Profit & Loss and Balance Sheets, to ensure you have consistent visibility into your financial health.',
                            },
                            {
                                q: 'Do you provide software for accounting?',
                                a: 'We work with leading cloud-based platforms like Xero and QuickBooks, ensuring your financial records are secure, accessible, and integrated with modern business tools.',
                            },
                            {
                                q: 'How do you handle corporate tax registration?',
                                a: 'We guide you through the new UAE Corporate Tax registration process, ensuring your financial structure is optimized and compliant with the latest Ministry of Finance guidelines.',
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
                            SECURE YOUR FINANCES
                        </p>
                        <h2 className="share-tech text-3xl md:text-4xl lg:text-5xl text-primary-dark mb-6 tracking-wider">
                            READY FOR FINANCIAL CLARITY?
                        </h2>
                        <p className="text-lg md:text-xl text-primary-dark/80 mb-10 font-light">
                            Partner with Global HR & PRO services for professional payroll, accounting, and tax advisory solutions that drive business transparency and growth.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4 sm:px-0">
                            <button
                                onClick={() => handleNavigation('/contact')}
                                className="group bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 border border-transparent hover:border-primary-dark/20"
                            >
                                CONTACT OUR TAX EXPERTS
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
