import { Phone, MapPin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-dark text-white border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img
                src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1767877300/Global_logo_kdbad9.png"
                alt="Global HR & PRO services"
                className="h-20 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Your trusted partner for HR consulting, PRO services, and business setup solutions in Dubai, UAE.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-300">
                <MapPin className="h-4 w-4 mr-2 text-primary-light" />
                <span>Dubai, United Arab Emirates</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('/')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/about')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/services')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/packages')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('/services/hr-consulting')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  HR Consulting & Outsourced HR
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/services/pro-services')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  PRO & Government Relations
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/services/business-setup')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Business Setup & Corporate Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/services/payroll-accounting')}
                  className="text-gray-400 hover:text-primary-light text-sm transition-colors"
                >
                  Payroll & Accounting Services
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact Information</h4>
            <ul className="space-y-3">
              <li>
                <div className="text-sm">
                  <p className="text-gray-300 mb-1">Amal Alwaidh</p>
                  <a
                    href="tel:+971504553117"
                    className="flex items-center text-white hover:text-primary-light transition-colors mb-1"
                  >
                    <Phone className="h-4 w-4 mr-2 text-primary-light" />
                    +971 50 455 3117
                  </a>
                  <a
                    href="mailto:amal@globalhrpro.com"
                    className="flex items-center text-white hover:text-primary-light transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2 text-primary-light" />
                    amal@globalhrpro.com
                  </a>
                </div>
              </li>
              <li>
                <div className="text-sm">
                  <p className="text-gray-300 mb-1">Jamsheer Valappil</p>
                  <a
                    href="tel:+971562311618"
                    className="flex items-center text-white hover:text-primary-light transition-colors mb-1"
                  >
                    <Phone className="h-4 w-4 mr-2 text-primary-light" />
                    +971 56 231 1618
                  </a>
                  <a
                    href="mailto:jamsheer@globalhrpro.com"
                    className="flex items-center text-white hover:text-primary-light transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2 text-primary-light" />
                    jamsheer@globalhrpro.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Global HR & PRO services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
