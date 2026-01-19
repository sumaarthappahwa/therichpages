
import React from 'react';

const InstagramFeed: React.FC = () => {
  const posts = [
    { id: 1, url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=400&h=400&fit=crop' },
    { id: 2, url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=400&h=400&fit=crop' },
    { id: 3, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=400&h=400&fit=crop' },
    { id: 4, url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=400&h=400&fit=crop' },
    { id: 5, url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=400&h=400&fit=crop' },
    { id: 6, url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=400&h=400&fit=crop' },
  ];

  return (
    <section id="instagram-feed" className="bg-white py-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 space-y-4 md:space-y-0">
           <div className="flex items-center space-x-4">
             <div className="w-12 h-12 rounded-full border border-gold p-1">
               <div className="w-full h-full rounded-full bg-ivory flex items-center justify-center overflow-hidden">
                 <span className="font-serif text-[10px] font-bold tracking-tighter">TRP</span>
               </div>
             </div>
             <div>
               <h4 className="font-serif text-lg italic leading-tight text-gray-900">@therichpagesphotography</h4>
               <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-medium">Capture the moment • Share the love</p>
             </div>
           </div>
           <a 
             href="http://instagram.com/therichpagesphotography/" 
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] font-bold text-black group"
           >
             <span className="border-b border-black/10 group-hover:border-gold transition-colors">Follow the Journey</span>
             <svg className="w-4 h-4 text-gold transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
             </svg>
           </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((post) => (
            <a 
              key={post.id} 
              href="http://instagram.com/therichpagesphotography/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden group block shadow-sm"
            >
              <img 
                src={post.url} 
                alt="Instagram story frame" 
                className="w-full h-full object-cover grayscale brightness-95 transition-all duration-[1.2s] ease-in-out group-hover:grayscale-0 group-hover:scale-110 group-hover:brightness-105" 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                 <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <svg className="w-8 h-8 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                   </svg>
                 </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
