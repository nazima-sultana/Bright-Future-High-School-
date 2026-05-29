import { Target, Eye, Shield, Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity First',
      description: 'We believe in fostering deep-rooted ethical principles, moral uprightness, and respect for other cultures in all classes.'
    },
    {
      icon: Compass,
      title: 'Curiosity & Growth',
      description: 'Inspiring collaborative problem-solving, intellectual exploration, and analytical depth through daily STEM exposure.'
    },
    {
      icon: Sparkles,
      title: 'Global Excellence',
      description: 'Striving for distinction in competitive examinations, sports metrics, artistic showcases, and humanitarian projects.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative top wave/slope */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-slate-50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">
            Our Foundation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Nurturing Potential since <span className="text-blue-600">2005</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Bright Future High School has been a beacon of quality education in Hassan Nagar for over a decade. We are committed to fostering academic brilliance and strong moral fibre.
          </p>
        </div>

        {/* Vision & Mission Double Segment grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-blue-50/50 to-blue-50/10 border border-blue-100 rounded-3xl p-8 lg:p-10 shadow-sm relative group hover:shadow-md transition-shadow">
            <div className="absolute -top-6 left-8 p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/20">
              <Target className="w-6 h-6" />
            </div>
            <div className="pt-4 space-y-4 text-left">
              <h3 className="font-display text-2xl font-bold text-slate-900">Our Strategic Mission</h3>
              <p className="font-sans text-slate-600 leading-relaxed text-sm sm:text-base">
                To cultivate child-centric learning spaces that encourage active inquiry, collaborative problem solving, and rigorous academic study. We strive to provide inclusive facilities that empower students from all walks of life to scale heights of moral integrity and scientific depth.
              </p>
              <ul className="space-y-2 mt-4 text-slate-600 text-xs sm:text-sm font-medium">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  <span>Holistic and project-based analytical teaching track</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  <span>Interactive physics, robotics, and environmental modules</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  <span>Emphasis on co-curricular community service programs</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-indigo-50/50 to-indigo-50/10 border border-indigo-100 rounded-3xl p-8 lg:p-10 shadow-sm relative group hover:shadow-md transition-shadow">
            <div className="absolute -top-6 left-8 p-4 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-600/20">
              <Eye className="w-6 h-6" />
            </div>
            <div className="pt-4 space-y-4 text-left">
              <h3 className="font-display text-2xl font-bold text-slate-900">Our Vision For Tomorrow</h3>
              <p className="font-sans text-slate-600 leading-relaxed text-sm sm:text-base">
                To serve as Hassan Nagar’s educational benchmark, recognized globally for producing principled leaders, brilliant innovators, and socially responsible citizens who possess scientific curiosity, moral humility, and standard fitness capabilities.
              </p>
              <ul className="space-y-2 mt-4 text-slate-600 text-xs sm:text-sm font-medium">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                  <span>100% digital resource classrooms by 2028</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                  <span>Global standard athletic and sports academies</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                  <span>Fostering cross-disciplinary creative thinking platforms</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Our Core Values bento cards section */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">Our Pillars of Success</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">The moral compass and standards guiding every student at Bright Future</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left hover:bg-slate-50/50 hover:border-blue-100 transition-all shadow-sm"
              >
                <div className="p-3 bg-white text-blue-600 inline-block rounded-xl shadow-sm mb-4">
                  <val.icon className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg font-bold text-slate-900 mb-2">{val.title}</h4>
                <p className="font-sans text-sm text-slate-500 leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
