
import React from 'react';
import { STATS } from '../constants';

const Intro: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-24">
        {/* Dual Founder Portraits - Using provided images */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="relative flex items-center justify-center w-full">
            {/* Shwety's Portrait (Grainy close-up) */}
            <div className="relative z-20 transform -translate-x-4 md:-translate-x-8 group">
              <div className="w-44 md:w-72 aspect-[1/1] overflow-hidden rounded-2xl shadow-2xl border-4 border-white bg-gray-100">
                <img 
                  src="./shwety.jpg" 
                  alt="Shwety - Founder" 
                  className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-700"
                  onError={(e) => {
                    // Fallback to the specific visual style if image not found locally
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>
              <div className="absolute -bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 text-[10px] uppercase tracking-widest font-bold shadow-sm">
                Shwety
              </div>
            </div>

            {/* Shubham's Portrait (Man in striped shirt) */}
            <div className="relative z-10 transform translate-x-4 md:translate-x-8 mt-16 md:mt-32 group">
              <div className="w-44 md:w-72 aspect-[1/1] overflow-hidden rounded-2xl shadow-2xl border-4 border-white bg-gray-100">
                <img 
                  src="./shubham.jpg" 
                  alt="Shubham - Founder" 
                  className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-700"
                  onError={(e) => {
                    // Fallback to the specific visual style if image not found locally
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>
              <div className="absolute -top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 text-[10px] uppercase tracking-widest font-bold shadow-sm">
                Shubham
              </div>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-md max-h-md border border-gold/10 rounded-full -z-10"></div>
          </div>
        </div>
        
        <div className="w-full lg:w-1/2">
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">The Visionaries</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Capturing love stories <br /><span className="italic">nationwide.</span></h2>
          
          <div className="space-y-6 text-gray-600 leading-relaxed font-light text-lg">
            <p>
              We are the founders of one of the best wedding photography companies, <strong>the rich pages</strong> based in Delhi NCR and have been capturing love stories nationwide. Our journey as a team started from a photography diploma from Delhi College of Photography. 
            </p>
            <p>
              From fashion photography to getting in wedding photography in 2015 was a journey of growth and learning. We saw an interest in telling stories through our lens and we believe that every couple has a special narrative, and our mission is to capture the essence of your love in every shot. 
            </p>
            <p>
              <strong>Shwety’s</strong> approach is a blend of documentary and fine art styles, while <strong>Shubham’s</strong> style is a blend of candid photography with a touch of editorial flair, aiming to produce images that are as unique as the couples we photograph.
            </p>
            <p>
              At the rich pages, we prioritise creating a comfortable and fun experience, ensuring that you feel at ease in front of the camera. We cherish the relationships we build with each couple, as they allow us to capture genuine emotions and spontaneous moments that often become the most cherished memories.
            </p>
          </div>

          <div className="mt-12 flex items-center space-x-6">
             <div className="h-px w-12 bg-gold"></div>
             <span className="font-serif text-gray-400 italic text-sm">Shwety & Shubham — The Rich Pages</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-y border-beige/30">
        {STATS.map((stat) => (
          <div key={stat.id} className="text-center group">
            <div className="font-serif text-4xl md:text-5xl text-gray-900 mb-2 group-hover:text-gold transition-colors duration-300">{stat.value}</div>
            <div className="text-xs uppercase tracking-[0.3em] text-gray-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Intro;
