import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { FACILITIES } from '../data';

export default function Facilities() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="facilities" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">
            Our Infrastructure
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            A Smart Campus Built for <span className="text-blue-600">Growth</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            From highly equipped scientific laboratories to digital knowledge centers, our Hassan Nagar campus offers a premium atmosphere engineered for holistic learning.
          </p>
        </div>

        {/* Facilities Bento / Grid list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {FACILITIES.map((facility) => {
            // Dynamically resolve Icon from Lucide import
            const IconComponent = (Icons as any)[facility.iconName] || Icons.HelpCircle;

            return (
              <motion.div
                key={facility.id}
                variants={itemVariants}
                className="group bg-slate-50 border border-slate-100/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 text-left flex flex-col h-full"
              >
                {/* Visual Image Wrap */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Icon badge inside the photo */}
                  <div className="absolute top-4 right-4 p-3 bg-white/95 rounded-2xl shadow-md text-blue-600 backdrop-blur-sm">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {facility.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>

                  {/* Tiny clean footer action cue */}
                  <div className="pt-4 border-t border-slate-100/80 mt-4 flex items-center text-xs font-bold uppercase tracking-wider text-blue-600">
                    <span>Campus Standard Approved</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
