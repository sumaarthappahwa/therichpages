
import React from 'react';

const Map: React.FC = () => {
  return (
    <section id="location" className="w-full h-[450px] bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-200">
        <iframe
          title="The Rich Pages Location"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1) opacity(0.8)' }}
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5645517172023!2d77.2217822!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b71db413345!2sThe%20Rich%20Pages%20Photography!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin"
        ></iframe>
      </div>
      <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-6 shadow-2xl border border-beige/20 max-w-xs hidden md:block">
        <h3 className="font-serif text-xl mb-2">Our Studio</h3>
        <p className="text-gray-500 text-[10px] uppercase tracking-widest leading-relaxed">
          Delhi NCR, India<br />
          Available for Destinations Worldwide
        </p>
        <a 
          href="https://share.google/EWI8IOrQYjlxpjZO0" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-4 inline-block text-[9px] uppercase tracking-[0.2em] font-bold text-gold border-b border-gold/30 hover:border-gold transition-colors"
        >
          Open in Google Maps
        </a>
      </div>
    </section>
  );
};

export default Map;
