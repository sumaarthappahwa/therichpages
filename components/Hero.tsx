
import React, { useState, useEffect } from 'react';

const images = [
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=2070',
  'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&q=80&w=2069',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2070'
];

const Hero: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Slider */}
      {images.map((img, idx) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${idx === currentIdx ? 'opacity-100 scale-105 transition-transform duration-[10000ms]' : 'opacity-0 scale-100'}`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <span className="block text-white uppercase tracking-[0.5em] text-xs md:text-sm font-medium mb-6 animate-pulse">
          Exquisite Photography Experiences
        </span>
        <h1 className="font-serif text-white text-5xl md:text-8xl leading-tight mb-8">
          Luxury Candid & Destination <br />
          <span className="italic">Wedding Photography</span>
        </h1>
        <p className="text-white/90 font-light text-lg md:text-xl tracking-wide mb-12 max-w-2xl mx-auto">
          Crafting timeless visual legacies for discerning couples in Delhi NCR and beyond.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a
            href="#contact"
            className="w-full sm:w-auto px-10 py-4 bg-gold text-white uppercase tracking-[0.2em] text-xs font-semibold hover:bg-white hover:text-black transition-all duration-300"
          >
            Check Availability
          </a>
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-10 py-4 border border-white/40 text-white uppercase tracking-[0.2em] text-xs font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
          >
            View Portfolios
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIdx ? 'bg-gold w-8' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
