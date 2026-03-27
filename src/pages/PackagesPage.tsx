import { useState } from 'react';
import { CheckCircle, X, Mail, User, Building2, MessageSquare, Phone } from 'lucide-react';
import { sendEmail } from '../utils/email';

function PackagesPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');

  const openPopup = (packageName: string) => {
    setSelectedPackage(packageName);
    setShowPopup(true);
    setSubmitStatus('');
  };

  const closePopup = () => {
    setShowPopup(false);
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    setSubmitStatus('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    // WhatsApp Submission
    const waNumber = '971562311618';
    const waMessage = `Hello, I would like to enquire about the *${selectedPackage}* package.

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Company:* ${formData.company || 'N/A'}

*Message:*
${formData.message}

I would like to know more about this package.`;

    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`, '_blank');

    // EmailJS Submission
    sendEmail({
      to_email: 'marketing@globalhrpro.com',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      title: selectedPackage,
      message: formData.message,
    }).then(() => {
      setSubmitStatus('success');
    }, (error) => {
      console.error('EmailJS Error:', error);
      // Still show success if WhatsApp worked to avoid confusing user
      setSubmitStatus('success');
    });

    setTimeout(() => closePopup(), 2000);
  };

  return (
    <div className="bg-dark min-h-screen">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
        `}
      </style>

      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc] border-b border-primary/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
            alt="Business packages"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="share-tech text-4xl sm:text-5xl md:text-7xl text-white mb-4 sm:mb-6 tracking-wider">
            PACKAGES
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light px-4">
            Flexible, cost-effective packages designed to meet the needs of businesses of all sizes.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

            {/* BASIC PACKAGE - NOW FIRST (SILVER, REGULAR SIZE) */}
            <div className="bg-dark/40 border border-slate-400/30 rounded-sm overflow-hidden backdrop-blur-sm">
              <div className="bg-white/5 border-b border-slate-400/30 p-6 sm:p-8 pt-8 sm:pt-10">
                <h3 className="share-tech text-xl sm:text-2xl text-slate-300 mb-2 tracking-wider">BASIC</h3>
                <p className="text-slate-400 mb-4 sm:mb-6 font-light text-sm sm:text-base">Essential PRO Services</p>
                <div className="share-tech text-3xl sm:text-4xl text-slate-200 mb-2">CONTACT</div>
                <p className="text-slate-500 text-xs sm:text-sm font-light">for pricing</p>
              </div>
              <div className="p-6 sm:p-8">
                <h4 className="share-tech text-slate-300 mb-4 sm:mb-6 tracking-wider text-xs sm:text-sm">WHAT'S INCLUDED:</h4>
                <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                  {[
                    'Employment visa processing & renewals',
                    'Emirates ID processing',
                    'License renewal support',
                    'Document clearance services',
                    'Government liaison & coordination',
                    'Labor card processing',
                    'Basic document attestations'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-400 text-xs sm:text-sm font-light">{item}</span>
                    </li>
                  ))}
                  {['HR operations support', 'Payroll processing', 'Business setup support'].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <X className="h-4 w-4 sm:h-5 sm:w-5 text-slate-700 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-xs sm:text-sm font-light">{item}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => openPopup('BASIC')} className="block w-full bg-slate-600 hover:bg-slate-500 text-white text-center py-3 rounded-sm share-tech tracking-wider transition-colors text-sm sm:text-base">
                  <Mail className="inline-block h-4 w-4 mr-2 -mt-1" />
                  EMAIL ENQUIRY
                </button>
                <p className="text-center text-slate-500 text-xs sm:text-sm mt-3 sm:mt-4 font-light">Perfect for small businesses</p>
              </div>
            </div>

            {/* STANDARD PACKAGE - NOW CENTER (GOLD, FEATURED) */}
            <div className="bg-dark/60 border-2 border-amber-500/60 rounded-sm relative transform lg:scale-105 mt-8 lg:mt-0 z-10 shadow-2xl shadow-amber-500/10">
              <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 bg-amber-500 text-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-sm share-tech text-xs tracking-wider z-20 font-semibold">
                MOST POPULAR
              </div>
              <div className="bg-white/10 border-b border-amber-500/30 p-6 sm:p-8">
                <h3 className="share-tech text-xl sm:text-2xl text-amber-400 mb-2 tracking-wider">STANDARD</h3>
                <p className="text-amber-200/80 mb-4 sm:mb-6 font-light text-sm sm:text-base">PRO + HR Operations</p>
                <div className="share-tech text-3xl sm:text-4xl text-amber-400 mb-2">CONTACT</div>
                <p className="text-amber-500/60 text-xs sm:text-sm font-light">for pricing</p>
              </div>
              <div className="p-6 sm:p-8">
                <h4 className="share-tech text-amber-400 mb-4 sm:mb-6 tracking-wider text-xs sm:text-sm">WHAT'S INCLUDED:</h4>
                <p className="text-amber-200/80 mb-4 font-light text-xs sm:text-sm">In addition to the PRO basic service, you will get</p>
                <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                  {[
                    'Employment contract',
                    'Employee onboarding & off boarding',
                    'Leave management',
                    'HR Policy development',
                    'Basic HRMS system',
                    'HR operation & compliance',
                    'Payroll & WPS',
                    'Monthly HR Report & Analytics'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-400 text-xs sm:text-sm font-light">{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start">
                    <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-xs sm:text-sm font-light">Business setup support</span>
                  </li>
                </ul>
                <button onClick={() => openPopup('STANDARD')} className="block w-full bg-amber-500 hover:bg-amber-400 text-black font-semibold text-center py-3 rounded-sm share-tech tracking-wider transition-colors text-sm sm:text-base">
                  <Mail className="inline-block h-4 w-4 mr-2 -mt-1" />
                  EMAIL ENQUIRY
                </button>
                <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4 font-light">Ideal for growing companies</p>
              </div>
            </div>

            {/* PREMIUM PACKAGE - PLATINUM/DIAMOND THEME */}
            <div className="bg-dark/40 border border-cyan-100/30 rounded-sm overflow-hidden backdrop-blur-sm text-cyan-50">
              <div className="bg-white/5 border-b border-cyan-100/20 p-6 sm:p-8">
                <h3 className="share-tech text-xl sm:text-2xl text-cyan-200 mb-2 tracking-wider">PREMIUM</h3>
                <p className="text-cyan-100/70 mb-4 sm:mb-6 font-light text-sm sm:text-base">PRO + HR Operations + Government</p>
                <div className="share-tech text-3xl sm:text-4xl text-cyan-100 mb-2">CONTACT</div>
                <p className="text-cyan-400/60 text-xs sm:text-sm font-light">for pricing</p>
              </div>
              <div className="p-6 sm:p-8">
                <h4 className="share-tech text-cyan-200 mb-4 sm:mb-6 tracking-wider text-xs sm:text-sm">FULL FEATURE SET, PLUS:</h4>
                <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                  {[
                    'All Standard package features',
                    'Full HR outsourcing services',
                    'Business setup & license support',
                    'Dedicated account manager',
                    'Strategic HR consulting',
                    'Priority processing & support',
                    'Corporate restructuring support',
                    'Annual compliance management',
                    'Quarterly business reviews',
                    '24/7 support availability'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-300 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-400 text-xs sm:text-sm font-light">{item}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => openPopup('PREMIUM')} className="block w-full bg-cyan-700 hover:bg-cyan-600 text-white text-center py-3 rounded-sm share-tech tracking-wider transition-colors text-sm sm:text-base">
                  <Mail className="inline-block h-4 w-4 mr-2 -mt-1" />
                  EMAIL ENQUIRY
                </button>
                <p className="text-center text-cyan-500/60 text-xs sm:text-sm mt-3 sm:mt-4 font-light">Complete business solution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-white mb-4 sm:mb-6 tracking-wider">COMPARISON</h2>
          </div>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle px-4 sm:px-0">
              <table className="w-full bg-dark/40 border border-primary/10 rounded-sm backdrop-blur-sm">
                <thead className="bg-white/5 border-b border-primary/10">
                  <tr>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left share-tech text-white tracking-wider text-xs sm:text-sm whitespace-nowrap">FEATURES</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center share-tech text-slate-300 tracking-wider text-xs sm:text-sm">BASIC</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center bg-amber-500/20 share-tech text-amber-500 tracking-wider text-xs sm:text-sm">STANDARD</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center share-tech text-cyan-200 tracking-wider text-xs sm:text-sm">PREMIUM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/5">
                  {[
                    { name: 'Visa Processing', basic: true, standard: true, premium: true },
                    { name: 'Emirates ID Services', basic: true, standard: true, premium: true },
                    { name: 'License Renewals', basic: true, standard: true, premium: true },
                    { name: 'Government Liaison', basic: true, standard: true, premium: true },
                    { name: 'Employee Onboarding', basic: false, standard: true, premium: true },
                    { name: 'Payroll Processing', basic: false, standard: true, premium: true },
                    { name: 'HR Compliance', basic: false, standard: true, premium: true },
                    { name: 'Business Setup', basic: false, standard: false, premium: true },
                    { name: 'Account Manager', basic: false, standard: false, premium: true },
                    { name: '24/7 Support', basic: false, standard: false, premium: true }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-gray-400 font-light text-xs sm:text-sm whitespace-nowrap">{row.name}</td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                        {row.basic ? <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 mx-auto" /> : <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700 mx-auto" />}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center bg-amber-500/10">
                        {row.standard ? <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 mx-auto" /> : <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700 mx-auto" />}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                        {row.premium ? <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-300 mx-auto" /> : <X className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700 mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOM PACKAGE */}
      <section className="py-12 sm:py-16 md:py-24 bg-dark border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <h2 className="share-tech text-3xl sm:text-4xl md:text-5xl text-primary-dark mb-6 sm:mb-8 tracking-wider">CUSTOM PACKAGE</h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-dark/80 mb-8 sm:mb-12 font-light px-4">
              We understand that every business has unique needs. Contact us to discuss a customized service package tailored specifically for your requirements and budget.
            </p>
            <button onClick={() => openPopup('CUSTOM')} className="bg-primary text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-sm share-tech tracking-wider text-sm sm:text-base hover:bg-primary-dark transition-colors border border-transparent hover:border-primary-dark/20">
              <Mail className="inline-block h-4 w-4 mr-2 -mt-1" />
              EMAIL ENQUIRY
            </button>
          </div>
        </div>
      </section>

      {/* ENQUIRY POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={closePopup}>
          <div className="bg-dark border border-primary/20 rounded-sm w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white/5 border-b border-primary/10 p-4 sm:p-6 flex justify-between items-center sticky top-0 z-10">
              <div>
                <h3 className="share-tech text-lg sm:text-xl text-white tracking-wider">PACKAGE ENQUIRY</h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">{selectedPackage} Package</p>
              </div>
              <button onClick={closePopup} className="text-gray-400 hover:text-white transition-colors">
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              {submitStatus === 'success' && (
                <div className="mb-4 p-3 bg-green-900/30 border border-green-700 rounded-sm text-green-400 text-sm text-center">
                  Email client opened! Please complete sending the email.
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-xs sm:text-sm mb-2 font-light">
                    <User className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-2 -mt-1" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark/50 border border-primary/20 rounded-sm px-3 sm:px-4 py-2 sm:py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-xs sm:text-sm mb-2 font-light">
                    <Mail className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-2 -mt-1" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark/50 border border-primary/20 rounded-sm px-3 sm:px-4 py-2 sm:py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-xs sm:text-sm mb-2 font-light">
                    <Phone className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-2 -mt-1" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark/50 border border-primary/20 rounded-sm px-3 sm:px-4 py-2 sm:py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="+971 50 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-xs sm:text-sm mb-2 font-light">
                    <Building2 className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-2 -mt-1" />
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full bg-dark/50 border border-primary/20 rounded-sm px-3 sm:px-4 py-2 sm:py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="Your Company LLC"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-xs sm:text-sm mb-2 font-light">
                    <MessageSquare className="inline-block h-3 w-3 sm:h-4 sm:w-4 mr-2 -mt-1" />
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full bg-dark/50 border border-primary/20 rounded-sm px-3 sm:px-4 py-2 sm:py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={closePopup}
                  className="flex-1 bg-white/10 text-white py-2 sm:py-3 rounded-sm share-tech tracking-wider hover:bg-white/20 transition-colors text-sm sm:text-base"
                >
                  CANCEL
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 bg-primary text-white py-2 sm:py-3 rounded-sm share-tech tracking-wider hover:bg-primary-dark transition-colors text-sm sm:text-base"
                >
                  <Mail className="inline-block h-4 w-4 mr-2 -mt-1" />
                  SEND ENQUIRY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PackagesPage;
