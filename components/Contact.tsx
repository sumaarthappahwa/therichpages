
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      
      if (response.ok) {
        setStatus('success');
        setFeedback(result.message || "Thank you! Our concierge will reach out soon.");
        setFormData({ name: '', email: '', date: '', message: '' });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      console.error("Form error:", error);
      setStatus('error');
      setFeedback("Apologies, we encountered an issue. Please reach out via WhatsApp.");
    }
  };

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="w-full lg:w-1/2">
          <span className="text-gold uppercase tracking-widest text-sm font-semibold mb-4 block">Connect with Us</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-8">Begin Your Journey</h2>
          <p className="text-gray-600 mb-12 text-lg font-light max-w-lg">
            We'd love to hear about your vision. Whether it's a grand destination wedding or an intimate city affair, we're here to preserve it.
          </p>
          
          <div className="space-y-8 mb-16">
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-beige flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">Call / WhatsApp</span>
                <span className="text-xl font-medium">+91 98765 43210</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-beige flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">Email Us</span>
                <span className="text-xl font-medium">hello@therichpages.com</span>
              </div>
            </div>
          </div>

          <div className="bg-ivory p-8 border border-beige/30 rounded-sm">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-4">Stay Inspired</h4>
            <p className="text-sm text-gray-500 mb-6">Join our newsletter for wedding planning tips and exclusive offers.</p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-grow bg-white border border-beige/50 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button className="bg-black text-white px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-colors">Join</button>
            </div>
          </div>
        </div>
        
        <div className="w-full lg:w-1/2 bg-ivory p-8 md:p-12 shadow-sm relative overflow-hidden">
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif text-3xl mb-4">Message Received</h3>
              <p className="text-gray-600 max-w-sm mx-auto leading-relaxed">{feedback}</p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-8 text-xs uppercase tracking-widest font-bold border-b border-gold pb-1 hover:text-gold transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Full Name</label>
                  <input 
                    required
                    disabled={status === 'submitting'}
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white border-b border-gray-200 focus:border-gold py-3 px-1 outline-none transition-colors disabled:opacity-50" 
                    placeholder="e.g. Ananya Sharma"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Wedding Date</label>
                  <input 
                    required
                    disabled={status === 'submitting'}
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white border-b border-gray-200 focus:border-gold py-3 px-1 outline-none transition-colors disabled:opacity-50" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email Address</label>
                <input 
                  required
                  disabled={status === 'submitting'}
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white border-b border-gray-200 focus:border-gold py-3 px-1 outline-none transition-colors disabled:opacity-50" 
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Tell us about your wedding</label>
                <textarea 
                  rows={5}
                  disabled={status === 'submitting'}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white border-b border-gray-200 focus:border-gold py-3 px-1 outline-none transition-colors resize-none disabled:opacity-50" 
                  placeholder="Location, number of guests, special requests..."
                ></textarea>
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-xs italic">{feedback}</p>
              )}

              <button 
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-gold text-white py-5 text-sm uppercase tracking-[0.4em] font-bold hover:bg-black transition-all duration-300 shadow-lg shadow-gold/20 disabled:bg-gray-400 disabled:shadow-none relative"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : "Send Enquiry"}
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 italic">We usually respond within 24 hours.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
