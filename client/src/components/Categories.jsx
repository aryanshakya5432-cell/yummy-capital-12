import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EMOJI = {
  All: '🍽️', Biryani: '🍛', Pizza: '🍕', Burgers: '🍔', Chinese: '🥡',
  'South Indian': '🥘', Desserts: '🍮', Beverages: '🥤', Kebabs: '🍢',
  Pasta: '🍝', 'Ice Cream': '🍦', Rolls: '🌯'
};

export default function Categories({ categories, active, onSelect }) {
  const scrollRef = useRef();

  const scroll = (dir) => {
    scrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
  };

  return (
    <div className="relative max-w-7xl mx-auto px-4 mb-8">
      <button
        onClick={() => scroll(-1)}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-grayDark border border-white/10 rounded-full flex items-center justify-center hover:border-accent/50 transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-8"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
              active === cat
                ? 'bg-accent text-primary shadow-lg'
                : 'bg-secondary text-gray-300 border border-white/10 hover:border-accent/30 hover:text-accent'
            }`}
            style={active === cat ? { boxShadow: '0 0 15px rgba(255,215,0,0.4)' } : {}}
          >
            <span>{EMOJI[cat] || '🍴'}</span>
            <span>{cat}</span>
          </button>
        ))}
      </div>
      <button
        onClick={() => scroll(1)}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-grayDark border border-white/10 rounded-full flex items-center justify-center hover:border-accent/50 transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
