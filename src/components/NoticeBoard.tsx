import { useState } from 'react';
import { Calendar, Megaphone, Search, Bell, ChevronRight, X, AlertCircle } from 'lucide-react';
import { NOTICES } from '../data';
import { Notice } from '../types';

export default function NoticeBoard() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const categories = ['All', 'Admission', 'Academic', 'Sports', 'Event', 'General'];

  // Filter Notices
  const filteredNotices = NOTICES.filter((notice) => {
    const matchesCategory = activeCategory === 'All' || notice.category === activeCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          notice.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Admission':
        return 'bg-red-50 text-red-700 border-red-100';
      case 'Academic':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Sports':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Event':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      default:
        return 'bg-purple-50 text-purple-700 border-purple-100';
    }
  };

  return (
    <section id="notices" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-100/50 px-3 py-1.5 rounded-full inline-block">
            Notice Board & News
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Announcements & <span className="text-blue-600">Events</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Stay aligned with our weekly scholastic schedule, admission timelines, circular directives, athletic championships and innovative events.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Filters & Listings */}
          <div className="lg:col-span-8 space-y-6">
            {/* Search and Category Filter Deck */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search announcements (e.g. Admission, meeting)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-sans text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Pill filter row scrollable on mobile */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-slate-200">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-display text-xs font-extrabold uppercase tracking-wider transition-all duration-150 shrink-0 cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* List entries */}
            <div className="space-y-4">
              {filteredNotices.length > 0 ? (
                filteredNotices.map((notice) => (
                  <button
                    key={notice.id}
                    onClick={() => setSelectedNotice(notice)}
                    className={`w-full text-left bg-white hover:bg-slate-50 p-6 rounded-2xl shadow-sm border transition-all hover:scale-[1.005] cursor-pointer flex items-start space-x-4 ${
                      notice.isImportant ? 'border-l-4 border-l-red-500 border-slate-100' : 'border-slate-100'
                    }`}
                  >
                    {/* Announcement Icon Box */}
                    <div className={`p-3 rounded-xl shrink-0 ${notice.isImportant ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-600'}`}>
                      <Megaphone className="w-5 h-5 animate-bounce-slow" />
                    </div>

                    {/* Meta info & texts */}
                    <div className="flex-grow space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase tracking-wider border ${getCategoryStyles(notice.category)}`}>
                          {notice.category}
                        </span>
                        {notice.isImportant && (
                          <span className="bg-red-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded flex items-center tracking-wider shrink-0">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Urgent
                          </span>
                        )}
                        <span className="text-slate-400 font-sans text-xs flex items-center ml-auto shrink-0">
                          <Calendar className="w-3.5 h-3.5 mr-1" />
                          {notice.date}
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                        {notice.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-500 line-clamp-1 leading-relaxed">
                        {notice.description}
                      </p>
                    </div>

                    {/* Chevron prompt */}
                    <div className="self-center p-1 bg-slate-50 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg shrink-0 transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                ))
              ) : (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 shadow-sm space-y-2">
                  <Bell className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="font-sans text-slate-700 font-bold">No announcements found</p>
                  <p className="font-sans text-xs text-slate-400">Try switching filters or refining your search parameters.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right panel: Active notice highlight billboard / Calendar links */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden text-left">
              {/* background graphic */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-2xl opacity-35" />

              <div className="relative z-10 space-y-4">
                <Bell className="w-8 h-8 text-blue-300" />
                <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight">Important Alerts & Calendars</h3>
                <p className="font-sans text-blue-100 text-xs sm:text-sm leading-relaxed">
                  Parents and students are requested to check this board daily. Ensure your parent registry contact details are fully updated at the administrative main portal.
                </p>
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center justify-between p-3.5 bg-white/10 rounded-xl hover:bg-white/15 transition-all text-xs sm:text-sm font-semibold group cursor-pointer"
                  >
                    <span>Download Academic Calendar</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center justify-between p-3.5 bg-white/10 rounded-xl hover:bg-white/15 transition-all text-xs sm:text-sm font-semibold group cursor-pointer"
                  >
                    <span>Download Bus Transport Routes</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notice Detail Slide-over modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in text-left">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative">
            {/* Header branding band */}
            <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
              <span className="font-display font-extrabold text-sm tracking-wider uppercase">Circular / Bulletin</span>
              <button
                onClick={() => setSelectedNotice(null)}
                className="p-1.5 hover:bg-blue-700 rounded-lg text-white/90 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content segment */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-slate-400 font-sans text-xs">
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
                  {selectedNotice.date}
                </span>
                <span className={`px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase tracking-wider border ${getCategoryStyles(selectedNotice.category)}`}>
                  {selectedNotice.category}
                </span>
              </div>

              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                {selectedNotice.title}
              </h3>

              <div className="w-12 h-1 bg-blue-600 rounded-full" />

              <p className="font-sans text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium">
                {selectedNotice.description}
              </p>

              {/* Action notice footnote */}
              <div className="pt-6 border-t border-slate-100 text-xs text-slate-400 space-y-1">
                <span>Issued by Office of Public Communications</span>
                <span className="block italic">Bright Future High School, Hassan Nagar</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
