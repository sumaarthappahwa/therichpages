
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="relative max-w-4xl mx-auto px-6 overflow-hidden">
      <div 
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${activeIdx * 100}%)` }}
      >
        {TESTIMONIALS.map((testimonial) => (
          <div key={testimonial.id} className="w-full flex-shrink-0 text-center px-4">
            <div className="flex justify-center mb-8">
              {[...Array(testimonial.rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-gold mx-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="font-serif italic text-2xl md:text-3xl text-gray-700 leading-relaxed mb-10">
              "{testimonial.text}"
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-10 h-px bg-gold/30"></div>
              <span className="uppercase tracking-[0.3em] font-semibold text-sm">{testimonial.name}</span>
              <div className="w-10 h-px bg-gold/30"></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center space-x-3 mt-12">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`w-2.5 h-2.5 rounded-full border border-gold/50 transition-all duration-300 ${idx === activeIdx ? 'bg-gold scale-125' : 'bg-transparent hover:bg-gold/20'}`}
          />
        ))}
      </div>

      <div className="mt-12 text-center">
        <div className="inline-flex items-center space-x-2 bg-white px-6 py-2 rounded-full shadow-sm border border-gray-100">
           <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-4 h-4" />
           <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">4.9/5 from 120+ Google Reviews</span>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
