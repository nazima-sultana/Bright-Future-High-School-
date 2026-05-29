import { useState } from 'react';
import { Maximize2, X, FolderHeart, Info } from 'lucide-react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedItem, setExpandedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Campus', 'Academics', 'Sports', 'Events'];

  const filteredItems = GALLERY.filter((item) => {
    return activeCategory === 'All' || item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-display text-xs font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">
            Campus Life
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            Bright Future Gallery <span className="text-blue-600">Visuals</span>
          </h2>
          <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full" />
          <p className="font-sans text-base sm:text-lg text-slate-500 font-normal leading-relaxed">
            Take a retrospective tour of our energetic scholastic rooms, athletic fields, creative exhibitions, annual assemblies, and science innovation fairs.
          </p>
        </div>

        {/* Categories navigation row */}
        <div className="flex justify-center items-center space-x-2 overflow-x-auto pb-6 max-w-lg mx-auto scrollbar-none mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2.5 rounded-xl font-display text-xs font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery responsive bento / grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 relative shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Media Container */}
              <div className="relative aspect-video sm:aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay with button */}
                <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setExpandedItem(item)}
                    className="p-3 bg-white text-blue-900 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Float Category Tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm shadow-sm py-1 px-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700">
                  {item.category}
                </div>
              </div>

              {/* Text detail */}
              <div className="p-4 flex-grow flex flex-col justify-between text-left">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 leading-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Zoom Overlay Lightbox */}
      {expandedItem && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-fade-in">
          <button
            onClick={() => setExpandedItem(null)}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            {/* The main picture */}
            <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-video max-h-[70vh]">
              <img
                src={expandedItem.image}
                alt={expandedItem.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Captions below image */}
            <div className="text-left text-white max-w-xl mx-auto space-y-1.5">
              <span className="inline-block bg-blue-600 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
                {expandedItem.category}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
                {expandedItem.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                {expandedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
