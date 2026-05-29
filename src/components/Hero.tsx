import { motion } from 'motion/react';
import { ArrowRight, Award, ShieldCheck, Users, GraduationCap } from 'lucide-react';

const schoolHero = '/src/assets/images/school_hero_1780059342003.png';

export default function Hero() {
  const scrollToSection = (id: string) => {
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
    <section id="home" className="relative pt-24 sm:pt-0 min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 text-white">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
        {/* Subtle grid mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Main Structural Split Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Messaging Column */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-blue-500/15 border border-blue-400/20 px-3 py-1.5 rounded-full text-blue-300 text-xs font-semibold tracking-wider uppercase"
          >
            <Award className="w-4 h-4 text-blue-400" />
            <span>Top-Ranked High School in Hassan Nagar</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none"
          >
            Empowering Minds <br />
            <span className="text-blue-400">Inspiring Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-blue-100/90 max-w-xl font-normal leading-relaxed"
          >
            At Bright Future High School, we combine academic excellence, innovative STEM training, and athletic distinction within a nurturing environment to cultivate tomorrow’s visionary global leaders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={() => scrollToSection('admissions')}
              className="px-8 py-4 rounded-xl font-display font-extrabold tracking-wider uppercase text-sm bg-blue-500 hover:bg-blue-600 shadow-lg hover:shadow-blue-500/20 transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
            >
              <span>Admissions 2026-27</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 rounded-xl font-display font-extrabold tracking-wider uppercase text-sm border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center active:scale-95 cursor-pointer"
            >
              Contact Office
            </button>
          </motion.div>

          {/* Core Trust Indicators inside Hero */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10"
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-300">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold leading-none">1200+</span>
                <span className="text-[11px] sm:text-xs text-blue-200">Enrolled Students</span>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-300">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold leading-none">100%</span>
                <span className="text-[11px] sm:text-xs text-blue-200">Board Exam Pass</span>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold leading-none">18+</span>
                <span className="text-[11px] sm:text-xs text-blue-200">Sports & Arts Clubs</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Graphical Column (High School generated Photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          {/* Main frame */}
          <div className="relative rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-gradient-to-br from-blue-900 to-indigo-950 aspect-[4/3] sm:aspect-video lg:aspect-square">
            <img
              src={schoolHero}
              alt="Bright Future High School Campus Building"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Overlapping Badge card */}
          <div className="absolute -bottom-6 -left-6 sm:bottom-6 sm:left-6 bg-white text-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center space-x-3 max-w-xs">
            <div className="p-3 bg-blue-100 rounded-xl text-blue-700">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="block font-display font-bold text-sm text-gray-900 leading-tight">Excellent Facilities</span>
              <span className="block font-sans text-xs text-gray-500">Hassan Nagar's benchmark learning campus</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
