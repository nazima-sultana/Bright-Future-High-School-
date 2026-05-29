import { useState } from 'react';
import { BookOpen, Calendar, HelpCircle, CheckCircle, GraduationCap } from 'lucide-react';

export default function Academics() {
  const [activeTier, setActiveTier] = useState<'primary' | 'middle' | 'high'>('high');

  const tiers = {
    primary: {
      title: 'Primary School Wing',
      subtitle: 'Grades Nursery to V (Ages 3 to 10)',
      focus: 'Fostering foundational literacy, active socialization, and creative discovery.',
      quote: "Our primary program focuses on curiosity-driven discovery, building strong basic vocabulary, basic math confidence, and active empathy.",
      lead: 'Mrs. Fatima Ahmed, Primary Dean',
      subjects: ['Mathematical Thinking', 'English & Language Arts', 'Social Studies & Ethics', 'Environmental Studies', 'Creative Arts', 'Physical Co-ordination'],
      highlights: [
        'Activity-based play-way pedagogy for early developmental phases.',
        'Sensory discovery kits and visual audio-led smart classrooms.',
        'Individualized progression mapping in motor and semantic traits.',
        'Weekly creative storytelling, roleplay, and finger-painting labs.'
      ],
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100 ring-emerald-500'
    },
    middle: {
      title: 'Middle School Wing',
      subtitle: 'Grades VI to VIII (Ages 11 to 13)',
      focus: 'Bridging concrete concepts to analytical inquiry and social research.',
      quote: "We pivot students towards modular project tasks, scientific experimentation, and independent creative expression. This forms the analytical bridge to advanced High School courses.",
      lead: 'Mr. Arvind Sharma, Middle School lead',
      subjects: ['General Science (Physics/Chemistry/Biology)', 'Pre-Algebra & Geometry', 'History, Civics & Geography', 'Second Languages', 'Creative Computing & Coding', 'Standard Physical Education'],
      highlights: [
        'Introduction to hands-on dry and wet science lab experiments.',
        'Structured debate groups, speech challenges, and literacy seminars.',
        'Basic algorithmic code scripting and fundamental electronics projects.',
        'Intensive house activities and local community service exposure.'
      ],
      color: 'bg-amber-50 text-amber-700 border-amber-100 ring-amber-500'
    },
    high: {
      title: 'High School Wing',
      subtitle: 'Grades IX to XII (Ages 14 to 17)',
      focus: 'Rigorous scholarly instruction, competitive preparation, and professional path-building.',
      quote: "Our high school curriculum is meticulously calibrated to prepare young scholars for supreme success in Secondary Boards, Engineering/Medical admissions, and global universities.",
      lead: 'Dr. Joseph K., High School Director',
      subjects: ['Advanced Physics, Chemistry & Biology', 'Calculus, Trigonometry & Matrices', 'Computer Science (Java/Python)', 'Business Management & Accounting', 'Political Science & Global Economics', 'English Core & Literary Analysis'],
      highlights: [
        'Boards preparation with regular mock test feedback logs.',
        'Comprehensive stream choices: Science, Commerce, and Arts tracks.',
        'Active guidance seminars to identify career and university slots.',
        'Participation in National Olympiads, science expos, and regional sports.'
      ],
      color: 'bg-blue-50 text-blue-700 border-blue-100 ring-blue-500'
    }
  };

  return (
    <section id="academics" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-100/50 px-3 py-1.5 rounded-full inline-block">
            Curriculum & Wings
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            A Academic Roadmap to <span className="text-blue-600">Greatness</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Our multi-tiered pedagogical architecture is engineered to guide students along a seamless roadmap toward top university placements and structured leadership roles.
          </p>
        </div>

        {/* Interactive Tab Controls */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-2xl mx-auto mb-12 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <button
            onClick={() => setActiveTier('primary')}
            className={`w-full py-3.5 px-6 rounded-xl font-display text-sm font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
              activeTier === 'primary'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Primary (Pre K-V)
          </button>
          <button
            onClick={() => setActiveTier('middle')}
            className={`w-full py-3.5 px-6 rounded-xl font-display text-sm font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
              activeTier === 'middle'
                ? 'bg-amber-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Middle (VI-VIII)
          </button>
          <button
            onClick={() => setActiveTier('high')}
            className={`w-full py-3.5 px-6 rounded-xl font-display text-sm font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
              activeTier === 'high'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            High School (IX-XII)
          </button>
        </div>

        {/* Tab Detail panel view */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-6 sm:p-10 lg:p-12 text-left grid lg:grid-cols-12 gap-10 items-start">
          {/* Main textual brief */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {tiers[activeTier].title}
            </h3>
            <span className="inline-block px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono uppercase bg-slate-100 text-blue-700 tracking-wider">
              {tiers[activeTier].subtitle}
            </span>
            <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              {tiers[activeTier].focus}
            </p>

            {/* highlights bullet list */}
            <div className="space-y-3.5 pt-2">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-400">Core Highlights</h4>
              {tiers[activeTier].highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-3 text-slate-600 text-sm">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                  <span className="leading-tight">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Dean / Lead quote box */}
            <div className="bg-slate-50 rounded-2xl p-5 border-l-4 border-blue-600 relative overflow-hidden">
              <span className="absolute right-4 bottom-4 text-7xl font-serif text-blue-200/40 select-nonepointer-events-none">“</span>
              <p className="font-sans italic text-xs sm:text-sm text-slate-600 leading-relaxed relative z-10">
                "{tiers[activeTier].quote}"
              </p>
              <span className="block font-display text-xs font-extrabold text-slate-900 mt-3">
                — {tiers[activeTier].lead}
              </span>
            </div>
          </div>

          {/* Right Subject taxonomy & quick details block */}
          <div className="lg:col-span-5 space-y-6">
            {/* Subjects Grid */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="font-display text-sm font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span>Featured Disciplines</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {tiers[activeTier].subjects.map((sub, index) => (
                  <div
                    key={index}
                    className="bg-white border border-slate-100 py-3.5 px-4 rounded-xl text-left shadow-sm flex items-center justify-between group hover:border-blue-200 transition-colors"
                  >
                    <span className="font-sans text-xs sm:text-sm font-semibold text-slate-700">{sub}</span>
                    <GraduationCap className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Operational Calendar Details in side frame */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md shadow-blue-900/10 space-y-4">
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-blue-300 flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Wing Metrics</span>
              </h4>
              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-blue-200">Daily Timing</span>
                  <span className="font-bold">08:00 AM - 02:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-blue-200">Teacher Ratio</span>
                  <span className="font-bold">1 : 15 maximum</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Session cycle</span>
                  <span className="font-bold">June - March</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
