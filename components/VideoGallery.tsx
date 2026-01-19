
import React, { useState } from 'react';

interface VideoItem {
  id: string;
  thumb: string;
  title: string;
  videoUrl: string;
}

const VideoGallery: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const videos: VideoItem[] = [
    { 
      id: 'v1', 
      thumb: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&q=80&w=800', 
      title: 'The Royal Udaipur Wedding Film',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' 
    },
    { 
      id: 'v2', 
      thumb: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', 
      title: 'Mountain Romance in Shimla',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    { 
      id: 'v3', 
      thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800', 
      title: 'Delhi Heritage Diaries',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
  ];

  const closeModal = () => setSelectedVideo(null);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {videos.map((vid) => (
          <div 
            key={vid.id} 
            className="relative aspect-video group cursor-pointer overflow-hidden shadow-lg bg-gray-200"
            onClick={() => setSelectedVideo(vid)}
          >
            <img 
              src={vid.thumb} 
              alt={vid.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition-colors group-hover:bg-black/40">
              <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4.512 1.543a.5.5 0 01.488.017l10.977 6.403a.5.5 0 010 .866l-10.977 6.403a.5.5 0 01-.751-.433V1.976a.5.5 0 01.263-.433z" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <h4 className="text-white text-sm uppercase tracking-widest font-medium">{vid.title}</h4>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
        <button className="px-12 py-4 bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold transition-colors duration-300">
          Load More Films
        </button>
        <a href="#" className="flex items-center space-x-3 text-sm text-gray-500 hover:text-gold transition-colors group">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          <span className="group-hover:text-black tracking-widest font-medium transition-colors">Follow us on Instagram</span>
        </a>
      </div>

      {/* Video Modal Overlay */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
          onClick={closeModal}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
            onClick={closeModal}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div 
            className="w-full max-w-6xl aspect-video bg-black shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe 
              src={`${selectedVideo.videoUrl}?autoplay=1`}
              title={selectedVideo.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
            <div className="absolute -bottom-10 left-0">
              <p className="text-white font-serif text-lg md:text-xl italic">{selectedVideo.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoGallery;
