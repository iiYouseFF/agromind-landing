import React from 'react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-8 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Final CTA Card */}
      <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-forest to-[#022c21] p-12 md:p-16 mb-24 shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] opacity-10 mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-xl">
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to evolve your cultivation?
          </h3>
          <p className="text-mint/70 text-lg">
            Join the precision farming revolution with AgroMind’s autonomous ecosystems.
          </p>
        </div>
        
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
          <button 
            onClick={() => alert("Redirecting to Demo Calendar System... [Demo View]")}
            className="px-8 py-4 bg-white text-forest font-bold rounded-full shadow-xl hover:scale-105 transition-transform duration-300"
          >
            Schedule Demo
          </button>
          <a 
            href="mailto:engineering@agromind.local"
            className="px-8 py-4 bg-mint/10 text-mint border border-mint/20 font-bold rounded-full hover:bg-mint/20 transition-colors duration-300 relative overflow-hidden backdrop-blur-md flex items-center justify-center"
          >
            Contact Engineering
          </a>
        </div>
      </div>

      {/* Grid Footer */}
      <div className="grid md:grid-cols-3 gap-10 items-center py-8 border-t border-forest/10">
        <div className="text-center md:text-left">
          <span className="text-2xl font-bold text-forest tracking-tighter">AgroMind</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {['Privacy', 'Node Network', 'Security', 'API'].map((link) => (
            <a key={link} href="#" className="text-sm font-medium text-slate-500 hover:text-forest transition-colors">
              {link}
            </a>
          ))}
        </div>
        
        <div className="text-center md:text-right text-sm text-slate-400">
          &copy; {new Date().getFullYear()} AgroMind OS. All rights encoded.
        </div>
      </div>
    </footer>
  );
}
