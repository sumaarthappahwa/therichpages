
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      {SERVICES.map((service) => (
        <div 
          key={service.id} 
          className="group flex flex-col bg-ivory/30 p-8 border border-transparent hover:border-beige/50 transition-all duration-500 rounded-sm"
        >
          <div className="mb-8 overflow-hidden aspect-[4/3]">
            <img 
              src={service.imageUrl} 
              alt={service.title} 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
            />
          </div>
          <h3 className="font-serif text-2xl mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
          <p className="text-gray-500 text-sm font-light leading-relaxed mb-8 flex-grow">
            {service.description}
          </p>
          <a 
            href="#contact" 
            className="text-xs uppercase tracking-widest font-semibold inline-flex items-center space-x-2 group-hover:text-gold transition-colors"
          >
            <span>Learn More</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      ))}
    </div>
  );
};

export default Services;
