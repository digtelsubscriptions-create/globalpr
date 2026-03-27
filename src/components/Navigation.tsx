import { useState, useEffect } from 'react';
import { Dot } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
    setHoveredItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    { id: 'hr-consulting', label: 'HR Consulting', path: '/services/hr-consulting' },
    { id: 'pro-services', label: 'PRO Services', path: '/services/pro-services' },
    { id: 'business-setup', label: 'Business Setup', path: '/services/business-setup' },
    { id: 'payroll-accounting', label: 'Payroll & Accounting', path: '/services/payroll-accounting' }
  ];

  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'our-approach', label: 'Approach', path: '/approach' },
    { id: 'services', label: 'Services', path: '/services', hasDropdown: true },
    { id: 'packages', label: 'Packages', path: '/packages' },
    { id: 'why-choose-us', label: 'Why Us', path: '/why-choose-us' }
  ];

  const isServicesRoute = currentPath.startsWith('/services');

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
          .share-tech { font-family: 'Share Tech', sans-serif; }
        `}
      </style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-dark/80 backdrop-blur-xl py-3 border-b border-primary/10'
          : 'bg-transparent py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <button
              onClick={() => handleNavigation('/')}
              className="group relative"
            >
              <img
                src="https://res.cloudinary.com/dxq0nrirt/image/upload/v1767877300/Global_logo_kdbad9.png"
                alt="Global HR & PRO services"
                className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-12">
              {navItems.map((item) => {
                const isActive =
                  currentPath === item.path ||
                  (item.hasDropdown && isServicesRoute);

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => item.hasDropdown && setHoveredItem(item.id)}
                    onMouseLeave={() => item.hasDropdown && setHoveredItem(null)}
                  >
                    <button
                      onClick={() => !item.hasDropdown && handleNavigation(item.path)}
                      className="group relative text-sm tracking-wide font-medium share-tech"
                    >
                      <span
                        className={`transition-all duration-300 ${isActive
                          ? 'text-primary-light font-medium'
                          : 'text-gray-400 hover:text-primary-light'
                          }`}
                      >
                        {item.label}
                      </span>
                      <div
                        className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-primary-light transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                          }`}
                      />
                    </button>

                    {/* Dropdown */}
                    {item.hasDropdown && hoveredItem === item.id && (
                      <div
                        className="dropdown-menu absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64"
                        onMouseEnter={() => setHoveredItem(item.id)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <div className="bg-dark/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-primary/10 overflow-hidden">
                          <div className="p-2">
                            <button
                              onClick={() => handleNavigation('/services')}
                              className="w-full text-left px-4 py-3 text-sm text-gray-200 font-medium hover:bg-white/5 rounded-xl transition-all duration-300 flex items-center gap-2 group share-tech"
                            >
                              <Dot className="h-5 w-5 -ml-1 text-primary-light" />
                              All Services
                            </button>
                            <div className="h-px bg-white/10 my-1" />
                            {services.map((service) => (
                              <button
                                key={service.id}
                                onClick={() => handleNavigation(service.path)}
                                className="w-full text-left px-4 py-3 text-sm text-gray-400 hover:text-primary-light hover:bg-white/5 rounded-xl transition-all duration-300 flex items-center gap-2 group share-tech"
                              >
                                <Dot className="h-5 w-5 -ml-1 opacity-0 group-hover:opacity-100 text-primary-light transition-opacity duration-300" />
                                {service.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Contact Button */}
              <button
                onClick={() => handleNavigation('/contact')}
                className="relative px-6 py-2.5 text-sm tracking-wide overflow-hidden group rounded-lg share-tech"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative text-white font-medium">Contact</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            >
              <div className="relative w-5 h-4">
                <span
                  className={`absolute left-0 w-full h-0.5 bg-primary-light transition-all duration-300 ${isMenuOpen ? 'top-1/2 rotate-45' : 'top-0'
                    }`}
                />
                <span
                  className={`absolute left-0 top-1/2 w-full h-0.5 bg-primary-light transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                />
                <span
                  className={`absolute left-0 w-full h-0.5 bg-primary-light transition-all duration-300 ${isMenuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'
                    }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'
          }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-dark shadow-2xl transition-transform duration-500 border-l border-primary/20 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="p-8 pt-24">
            <div className="space-y-1">
              {navItems.map((item, idx) => {
                const isActive =
                  currentPath === item.path ||
                  (item.hasDropdown && isServicesRoute);

                return (
                  <div
                    key={item.id}
                    className={`transition-all duration-500 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                      }`}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    <button
                      onClick={() => handleNavigation(item.path)}
                      className={`w-full text-left py-3 px-4 text-lg transition-all duration-300 rounded-xl share-tech ${isActive
                        ? 'text-primary-light font-medium bg-primary/10 border border-primary/20'
                        : 'text-gray-400 hover:text-primary-light hover:bg-white/5'
                        }`}
                    >
                      {item.label}
                    </button>

                    {item.hasDropdown && (
                      <div className="pl-4 mt-1 space-y-1">
                        {services.map((service) => {
                          const isServiceActive = currentPath === service.path;
                          return (
                            <button
                              key={service.id}
                              onClick={() => handleNavigation(service.path)}
                              className={`w-full text-left py-2 px-4 text-sm transition-all duration-300 rounded-xl share-tech ${isServiceActive
                                ? 'text-primary-light bg-white/5'
                                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                                }`}
                            >
                              {service.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              <div
                className={`pt-4 transition-all duration-500 ${isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                  }`}
                style={{ transitionDelay: `${navItems.length * 50}ms` }}
              >
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-3 px-4 rounded-xl text-lg font-medium hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/20 share-tech"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navigation;
