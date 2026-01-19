
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Portfolio from './components/Portfolio';
import VideoGallery from './components/VideoGallery';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Map from './components/Map';
import MobileCallButton from './components/MobileCallButton';
import InstagramFeed from './components/InstagramFeed';

const App: React.FC = () => {
  useEffect(() => {
    // Reveal animations or analytics can be initialized here
  }, []);

  return (
    <div className="min-h-screen bg-ivory font-sans text-gray-900 selection:bg-beige selection:text-gold">
      <Navbar />
      <MobileCallButton />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about" className="py-20 md:py-32">
          <Intro />
        </section>

        <section id="portfolio" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Signature Portfolio</h2>
              <div className="w-24 h-px bg-gold mx-auto mb-6"></div>
              <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-widest text-sm">A glimpse into the magical moments we've preserved.</p>
            </div>
            <Portfolio />
          </div>
        </section>

        <section id="films" className="py-20 bg-ivory">
          <div className="container mx-auto px-6">
             <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Cinematography</h2>
              <div className="w-24 h-px bg-gold mx-auto mb-6"></div>
              <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-widest text-sm">Visual poems of love in motion.</p>
            </div>
            <VideoGallery />
          </div>
        </section>

        <section id="services" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Our Services</h2>
              <div className="w-24 h-px bg-gold mx-auto mb-6"></div>
              <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-widest text-sm">Tailored photography solutions for every milestone.</p>
            </div>
            <Services />
          </div>
        </section>

        <section id="reviews" className="py-20 bg-ivory">
          <div className="container mx-auto px-6">
             <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Client Love</h2>
              <div className="w-24 h-px bg-gold mx-auto mb-6"></div>
            </div>
            <Testimonials />
          </div>
        </section>

        <section id="contact" className="py-20 bg-white border-t border-gray-100">
          <Contact />
        </section>

        <Map />
      </main>

      <footer className="bg-[#1a1a1a] text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <h3 className="font-serif text-2xl mb-4 italic">The Rich Pages</h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Luxury Candid & Destination Wedding Photography based in Delhi NCR. Preserving your legacy with elegance.</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="http://instagram.com/therichpagesphotography/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-gold transition-colors">Pinterest</a>
            <a href="#" className="hover:text-gold transition-colors">Vimeo</a>
          </div>
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} The Rich Pages. All rights reserved.</p>
        </div>
      </footer>
      
      <InstagramFeed />
    </div>
  );
};

export default App;
