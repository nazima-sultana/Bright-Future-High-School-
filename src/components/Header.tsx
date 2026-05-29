import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Phone, MapPin } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check active section
      const sections = ['home', 'about', 'academics', 'facilities', 'notices', 'gallery', 'admissions', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'notices', label: 'Notices' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticking header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Banner Contact Strips */}
      <div className="bg-blue-900 text-white text-xs py-2 px-4 flex justify-between items-center z-50 relative border-b border-blue-800">
        <div className="flex items-center space-x-4 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center hover:text-blue-200 transition-colors">
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-blue-300" />
              Hassan Nagar
            </span>
            <span className="hidden sm:flex items-center hover:text-blue-200 transition-colors">
              <Phone className="w-3.5 h-3.5 mr-1.5 text-blue-300" />
              +91 98765 43210
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="bg-red-500 hover:bg-red-600 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded animate-pulse">
              Admissions Open 2026-27
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-md py-3 text-gray-800'
            : 'bg-white/95 sm:bg-transparent text-gray-800 sm:text-white py-5'
        }`}
        style={{ transform: 'translateY(0px)', top: isScrolled ? '0' : '32px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group text-left"
          >
            <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-blue-600 text-white' : 'bg-white text-blue-900 sm:bg-blue-600 sm:text-white'}`}>
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <span className={`block font-display font-extrabold text-lg sm:text-xl lg:text-2xl tracking-tight leading-none ${isScrolled ? 'text-blue-900' : 'text-blue-900 sm:text-white'}`}>
                BRIGHT FUTURE
              </span>
              <span className={`block font-sans text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase mt-0.5 ${isScrolled ? 'text-blue-600' : 'text-blue-600 sm:text-blue-200'}`}>
                High School • Hassan Nagar
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 hover:bg-blue-50/10 cursor-pointer ${
                  activeTab === item.id
                    ? isScrolled
                      ? 'text-blue-700 font-semibold border-b-2 border-blue-700 rounded-none'
                      : 'text-blue-600 sm:text-blue-200 font-semibold border-b-2 border-blue-600 sm:border-blue-200 rounded-none'
                    : isScrolled
                    ? 'text-gray-600 hover:text-blue-700'
                    : 'text-gray-700 sm:text-white/90 sm:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('admissions')}
              className="ml-4 px-5 py-2 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Enroll Now
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors ${
                isScrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-gray-800 sm:text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 space-y-2 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg font-sans text-base font-medium transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('admissions')}
                className="block w-full text-center py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-display font-bold uppercase tracking-wider text-sm shadow-md transition-colors cursor-pointer"
              >
                Enroll Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
