import { useState, ChangeEvent, FormEvent } from 'react';
import { Send, Phone, Mail, MessageSquare, MapPin, Clock } from 'lucide-react';
import { sendEmail } from '../utils/email';

type SubmitStatus = 'idle' | 'success' | 'error';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // WhatsApp Submission
    const waNumber = '971562311618';
    const waMessage = `Hello, I would like to get in touch regarding *${formData.service || 'General Inquiry'}*.

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Company:* ${formData.company || 'N/A'}

*Message:*
${formData.message}

I would like to know more about this service.`;

    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`, '_blank');

    // EmailJS Submission
    try {
      await sendEmail({
        to_email: 'marketing@globalhrpro.com',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        title: formData.service,
        message: formData.message,
      }, import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID);
      setSubmitStatus('success');
    } catch (error) {
      console.error('EmailJS Error:', error);
      // Still show success if WhatsApp worked to avoid confusing user, or show specific error
      setSubmitStatus('success');
    }

    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
    });

    setTimeout(() => {
      setSubmitStatus('idle');
    }, 5000);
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
      <section className="relative h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden bg-[#fcfbfc] border-b border-primary/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="share-tech text-xs md:text-sm tracking-[0.3em] text-primary mb-4 uppercase">
            GET IN TOUCH
          </p>
          <h1 className="share-tech text-4xl md:text-5xl lg:text-6xl text-white mb-5 tracking-[0.22em]">
            CONTACT US
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Your trusted partner for HR consulting, PRO services, and business setup solutions in
            Dubai and across the UAE.
          </p>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      {/* CONTACT INFO CARDS */}
      <section className="py-16 md:py-20 bg-black border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-6 md:mb-12">
            {/* Contact Info */}
            <div className="bg-gray-900/80 border border-gray-800 p-8 rounded-sm">
              <div className="bg-white text-black w-12 h-12 rounded-sm flex items-center justify-center mb-5">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider">
                CONTACT INFO
              </h3>
              <div className="space-y-6 text-sm md:text-base">
                <div>
                  <p className="text-gray-400 mb-1">Amal Alwaidh</p>
                  <a
                    href="tel:+971504553117"
                    className="block text-white hover:text-gray-300 transition-colors mb-1"
                  >
                    +971 50 455 3117
                  </a>
                  <a
                    href="mailto:amal@globalhrpro.com"
                    className="flex items-center text-white hover:text-gray-300 transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    amal@globalhrpro.com
                  </a>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Jamsheer Valappil</p>
                  <a
                    href="tel:+971562311618"
                    className="block text-white hover:text-gray-300 transition-colors mb-1"
                  >
                    +971 56 231 1618
                  </a>
                  <a
                    href="mailto:jamsheer@globalhrpro.com"
                    className="flex items-center text-white hover:text-gray-300 transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    jamsheer@globalhrpro.com
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-gray-900/80 border border-gray-800 p-8 rounded-sm">
              <div className="bg-white text-black w-12 h-12 rounded-sm flex items-center justify-center mb-5">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider">
                WHATSAPP
              </h3>
              <p className="text-gray-400 mb-4 text-sm md:text-base font-light">
                Quick response via WhatsApp for urgent queries and support.
              </p>
              <div className="space-y-3">
                <a
                  href="https://wa.me/971504553117"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white text-black px-4 py-2 rounded-sm text-center share-tech text-xs tracking-[0.18em] uppercase hover:bg-gray-200 transition-colors"
                >
                  Chat with Amal
                </a>
                <a
                  href="https://wa.me/971562311618"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white text-black px-4 py-2 rounded-sm text-center share-tech text-xs tracking-[0.18em] uppercase hover:bg-gray-200 transition-colors"
                >
                  Chat with Jamsheer
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="bg-gray-900/80 border border-gray-800 p-8 rounded-sm">
              <div className="bg-white text-black w-12 h-12 rounded-sm flex items-center justify-center mb-5">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="share-tech text-xl text-white mb-4 tracking-wider">
                OUR LOCATION
              </h3>
              <p className="text-gray-300 mb-4 text-sm md:text-base font-light">
                Global HR & PRO services
                <br />
                Dubai, United Arab Emirates
              </p>
              <div className="flex items-start text-gray-400 text-xs md:text-sm">
                <Clock className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-300">Business Hours:</p>
                  <p>Sunday – Thursday: 9:00 AM – 6:00 PM</p>
                  <p>Friday – Saturday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM + MAP / WHY CONTACT */}
      <section className="py-16 md:py-20 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <p className="share-tech text-xs tracking-[0.3em] text-gray-500 mb-3 uppercase">
                CONTACT FORM
              </p>
              <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
                SEND US A MESSAGE
              </h2>
              <p className="text-gray-400 mb-8 font-light text-sm md:text-base">
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm transition-all"
                    placeholder="Your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm transition-all"
                      placeholder="+971 XX XXX XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm transition-all"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                  >
                    Service of Interest *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="hr-consulting">
                      HR Consulting &amp; Outsourced HR
                    </option>
                    <option value="pro-services">PRO &amp; Government Relations</option>
                    <option value="business-setup">
                      Business Setup &amp; Corporate Support
                    </option>
                    <option value="packages">Service Packages</option>
                    <option value="other">Other / General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs md:text-sm font-medium text-gray-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark/50 border border-primary/20 rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-transparent outline-none text-sm resize-none transition-all"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="bg-green-900/40 border border-green-600 text-green-200 px-4 py-3 rounded-sm text-sm">
                    Thank you for your message. Our team will get back to you within 24 hours.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-900/40 border border-red-600 text-red-200 px-4 py-3 rounded-sm text-sm">
                    There was an error submitting your message. Please try again or call us
                    directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-4 px-6 rounded-sm share-tech tracking-[0.2em] text-xs md:text-sm uppercase hover:bg-primary-dark transition-colors disabled:bg-gray-400 disabled:text-gray-900 disabled:cursor-not-allowed inline-flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map + Why Contact */}
            <div>
              <h2 className="share-tech text-2xl md:text-3xl text-white mb-6 tracking-wider">
                OUR LOCATION
              </h2>
              <div className="bg-dark/50 border border-primary/10 rounded-sm overflow-hidden h-80 mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6828485119!2d54.947630999999995!3d25.076280999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Global HR & PRO services Location"
                ></iframe>
              </div>

              <div className="bg-dark/40 border border-primary/10 text-white p-8 rounded-sm backdrop-blur-sm">
                <h3 className="share-tech text-xl mb-4 tracking-wider">
                  WHY CONTACT US?
                </h3>
                <ul className="space-y-3 text-sm md:text-base text-gray-300 font-light">
                  <li className="flex items-start">
                    <span className="text-primary-light mr-2">✓</span>
                    <span>Free initial consultation and assessment.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-light mr-2">✓</span>
                    <span>Transparent pricing with no hidden fees.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-light mr-2">✓</span>
                    <span>Fast response time within 24 hours.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-light mr-2">✓</span>
                    <span>Expert guidance on optimal solutions.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-light mr-2">✓</span>
                    <span>Customised packages to fit your budget and needs.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-dark border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="share-tech text-xs tracking-[0.3em] text-gray-500 mb-3 uppercase">
              FAQs
            </p>
            <h2 className="share-tech text-3xl md:text-4xl text-white mb-4 tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-dark/40 border border-primary/10 p-6 rounded-sm backdrop-blur-sm">
              <h3 className="text-base md:text-lg text-white mb-3 font-medium">
                Do you offer free consultations?
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-light">
                Yes, we provide free initial consultations to understand your needs and recommend
                the best solutions.
              </p>
            </div>

            <div className="bg-dark/40 border border-primary/10 p-6 rounded-sm backdrop-blur-sm">
              <h3 className="text-base md:text-lg text-white mb-3 font-medium">
                Can you help with business setup?
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-light">
                Yes, we provide complete business setup services for both Free Zone and Mainland
                company formation in Dubai and across the UAE.
              </p>
            </div>

            <div className="bg-dark/40 border border-primary/10 p-6 rounded-sm backdrop-blur-sm">
              <h3 className="text-base md:text-lg text-white mb-3 font-medium">
                How quickly can you process a visa?
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-light">
                Standard employment visa processing takes 5–7 working days. Express options are
                available for urgent requirements.
              </p>
            </div>

            <div className="bg-dark/40 border border-primary/10 p-6 rounded-sm backdrop-blur-sm">
              <h3 className="text-base md:text-lg text-white mb-3 font-medium">
                What are your payment terms?
              </h3>
              <p className="text-gray-400 text-sm md:text-base font-light">
                We offer flexible payment terms and transparent pricing. Contact us for detailed
                package pricing and payment options.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
