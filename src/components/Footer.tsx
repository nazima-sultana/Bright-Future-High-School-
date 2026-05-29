import { GraduationCap, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800 text-left relative">
      {/* Scroll to Top floating button */}
      <button
        onClick={handleScrollToTop}
        className="absolute -top-6 right-8 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer z-10"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Main content grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Block */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 text-white rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-white leading-none">
              BRIGHT FUTURE
            </span>
          </div>
          <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
            Cultivating visionary thinkers, moral giants, and academic leaders within our state-of-the-art campus at Hassan Nagar since 2005. Registered under standard state education boards.
          </p>
        </div>

        {/* Quick Links Tree */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Section Directory</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer text-left">
                About Our History
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('academics')} className="hover:text-white transition-colors cursor-pointer text-left">
                Undergraduate Curriculum
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('facilities')} className="hover:text-white transition-colors cursor-pointer text-left">
                Smart Infrastructures
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('notices')} className="hover:text-white transition-colors cursor-pointer text-left">
                Bulletin Notice Board
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('admissions')} className="hover:text-white transition-colors cursor-pointer text-left">
                Enrollment inquiry
              </button>
            </li>
          </ul>
        </div>

        {/* Contact info short card */}
        <div className="lg:col-span-5 space-y-4 text-xs sm:text-sm">
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-300">Headquarters Coordinates</h4>
          <div className="space-y-3 font-medium text-slate-400">
            <div className="flex items-start space-x-3">
              <MapPin className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
              <span>Bright Future High School Campus, Main Gate, Sector 4, Hassan Nagar</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4.5 h-4.5 text-blue-500 shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4.5 h-4.5 text-blue-500 shrink-0" />
              <span>admissions@brightfuture.edu</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright block */}
      <div className="border-t border-slate-800 text-xs text-slate-500 py-6 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 Bright Future High School, Hassan Nagar. All Rights Reserved.</span>
          <span className="font-display text-[10px] tracking-wider uppercase font-semibold text-slate-600">
            Designed to Benchmark Scholastic Quality
          </span>
        </div>
      </div>
    </footer>
  );
}
