import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 bg-white/40 backdrop-blur-md border-b border-white/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex justify-start items-center">
            <span className="text-2xl font-bold text-forest tracking-tighter">AgroMind</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['Ecosystem', 'Sensors', 'AI Insights', 'Architecture'].map((item) => (
              <button 
                key={item} 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-forest font-medium hover:text-forest-light transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-end">
            <button 
              onClick={() => alert("Initializing Secure Console Environment... [Demo View]")}
              className="px-6 py-2.5 bg-forest text-white font-semibold rounded-full shadow-[0_0_15px_rgba(6,78,59,0.4)] hover:shadow-[0_0_25px_rgba(6,78,59,0.7)] hover:bg-forest-light transition-all duration-300"
            >
              Launch Console
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
