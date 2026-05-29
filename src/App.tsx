import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Academics from './components/Academics';
import Facilities from './components/Facilities';
import NoticeBoard from './components/NoticeBoard';
import Gallery from './components/Gallery';
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { TESTIMONIALS } from './data';
import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-blue-600 selection:text-white antialiased">
      {/* Scrollable Nav header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Foundations (About, Mission, Vision) */}
        <AboutUs />

        {/* Academics Wing Segments */}
        <Academics />

        {/* Infrastructure & Facilities Grid */}
        <Facilities />

        {/* Active Notices Board and News Dashboard */}
        <NoticeBoard />

        {/* Media Life Gallery with Overlay Zoom */}
        <Gallery />

        {/* Double-segment Parent Testimonials */}
        <section className="py-24 bg-gradient-to-b from-white to-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">
                Community Reviews
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                What Our Parents & Alumni <span className="text-blue-600">Believe</span>
              </h2>
              <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
              <p className="font-sans text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                We believe standard success is a co-authored study between parents, enthusiastic educators, and hardworking students. Read about external experiences.
              </p>
            </div>

            {/* Testimonials horizontal flex list */}
            <div className="grid md:grid-cols-3 gap-8 items-stretch text-left">
              {TESTIMONIALS.map((t) => (
                <motion.div
                  key={t.id}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-100/85 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    {/* Stars bar */}
                    <div className="flex space-x-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>

                    <p className="font-sans italic text-slate-600 text-sm leading-relaxed font-normal">
                      "{t.content}"
                    </p>
                  </div>

                  {/* Profile marker */}
                  <div className="flex items-center space-x-3.5 pt-6 border-t border-slate-50/80 mt-6">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-blue-100"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block font-display text-sm font-bold text-slate-900 leading-tight">{t.name}</span>
                      <span className="block font-sans text-[11px] text-slate-400 font-medium mt-0.5">{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Admissions Portal */}
        <Admissions />

        {/* Contact Coordinates & Maps */}
        <Contact />
      </main>

      {/* Directory Footer */}
      <Footer />
    </div>
  );
}
