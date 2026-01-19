
import React from 'react';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
      {PORTFOLIO_ITEMS.map((item) => (
        <div 
          key={item.id} 
          className="relative group overflow-hidden break-inside-avoid bg-ivory cursor-pointer"
        >
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className="w-full h-auto object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
            <span className="text-gold text-xs uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.category}</span>
            <h3 className="text-white font-serif text-xl md:text-2xl mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
            <div className="w-12 h-px bg-white/50 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Portfolio;
