import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Info } from 'lucide-react';

export default function Hero() {
  return (
    <section id="ai-insights" className="pt-32 pb-16 lg:pt-48 lg:pb-32 px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Image + Widgets */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative rounded-[32px] overflow-hidden flex justify-center items-center shadow-2xl bg-white/50 border border-white/60 min-h-[500px]">
            <img 
              src="/agromind_tower.png" 
              alt="AgroMind Tower" 
              className="object-cover h-full w-full max-h-[600px] object-center mix-blend-multiply opacity-90"
            />
            {/* Overlay Gradient for integration */}
            <div className="absolute inset-0 bg-gradient-to-t from-sage/50 to-transparent"></div>

            {/* AI Generated Badge */}
            <div className="absolute bottom-4 left-4 bg-forest/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full flex items-center space-x-2 border border-white/20 shadow-lg">
              <Info className="w-3.5 h-3.5" />
              <span>AI Visualization</span>
            </div>
          </div>

          {/* Top Left Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute top-12 -left-6 lg:-left-12 glass-card dark px-5 py-3 flex items-center space-x-3 bg-white/70 backdrop-blur-xl border border-white/80"
          >
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </div>
            <span className="text-sm font-semibold text-forest">AI Mesh Optimization Active</span>
          </motion.div>

          {/* Bottom Right Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-12 -right-6 lg:-right-12 glass-card px-5 py-3 flex items-center space-x-3 bg-white/70 backdrop-blur-xl border border-white/80"
          >
            <div className="bg-mint-light p-2 rounded-full">
              <Zap className="w-4 h-4 text-forest" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-forest/70 font-medium">Power Source</span>
              <span className="text-sm font-bold text-forest">Photovoltaic 94%</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column - Typography & CTA */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 space-y-8"
        >
          <div className="pill-badge bg-mint text-forest inline-block shadow-sm">
            Next-Gen-Agro-Tech
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-forest leading-[1.1] tracking-tight">
            The Future of Farming, <span className="relative inline-block">
              Encoded.
              <svg className="absolute w-full h-4 -bottom-1 left-0 text-mint" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0 10 Q50 20 100 10" fill="transparent" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-lg">
            AgroMind: The Future of Autonomous Cultivation. By integrating advanced electronics, AI, and IoT into a single, unified vertical tower, we’ve created a self-managing ecosystem tailored for intelligence-driven growth.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button 
              onClick={() => document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' })}
              className="primary-btn"
            >
              Explore Ecosystem
            </button>
            <button 
              onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })}
              className="secondary-btn"
            >
              View Architecture
            </button>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
