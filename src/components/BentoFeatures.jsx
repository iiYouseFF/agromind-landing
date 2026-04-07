import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Waves, Grid3X3, Leaf } from 'lucide-react';

export default function BentoFeatures() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="architecture" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h2 className="text-sm font-bold text-forest tracking-widest uppercase mb-4">Precision Architecture</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-forest tracking-tight">Intelligence-Driven Growth</h3>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-3 gap-6 auto-rows-min"
      >
        {/* Central Neural Node - Left Large Column spanning 2 rows */}
        <motion.div variants={item} className="md:col-span-2 md:row-span-2 glass-card p-10 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Cpu size={120} className="text-forest" />
          </div>
          <div className="relative z-10 max-w-md">
            <div className="w-16 h-16 bg-mint-light rounded-2xl flex items-center justify-center mb-8">
              <Cpu className="text-forest w-8 h-8" />
            </div>
            <h4 className="text-3xl font-bold text-forest mb-4">Central Neural Node</h4>
            <p className="text-slate-600 text-lg leading-relaxed">
              The heart of AgroMind. Processing millions of data points from high-precision sensors to automatically optimize its own environment—adjusting water flow, activating fans, and managing light cycles instantly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-12 relative z-10">
            <span className="pill-badge bg-mint text-forest">Latency {'<'} 10ms</span>
            <span className="pill-badge bg-cyan-100 text-cyan-800">Edge AI</span>
          </div>
        </motion.div>

        {/* Right Stack - Square 1 */}
        <motion.div variants={item} className="glass-card p-8 flex flex-col justify-between">
          <div className="w-12 h-12 bg-sage-dark rounded-xl flex items-center justify-center mb-6">
            <Waves className="text-forest w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-forest mb-2">Spectra-Sense</h4>
            <p className="text-slate-600 text-sm">Adaptive lighting algorithms matching perfect-day growth conditions.</p>
          </div>
        </motion.div>

        {/* Right Stack - Square 2 */}
        <motion.div variants={item} className="glass-card p-8 flex flex-col justify-between">
          <div className="w-12 h-12 bg-sage-dark rounded-xl flex items-center justify-center mb-6">
            <Grid3X3 className="text-forest w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-forest mb-2">Cascading Hydration</h4>
            <p className="text-slate-600 text-sm">Drastically reduces water consumption via sensor-based feedback loops.</p>
          </div>
        </motion.div>

        {/* Bottom Wide Card */}
        <motion.div variants={item} className="md:col-span-3 glass-card bg-gradient-to-br from-white/80 to-mint-light/30 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center shrink-0">
              <Leaf className="text-mint w-8 h-8" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-forest">Ecological Verified</h4>
              <p className="text-slate-600">Zero-Emission Operation Matrix</p>
            </div>
          </div>
          
          <div className="flex gap-6 w-full md:w-auto">
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white flex-1 min-w-[160px]">
              <div className="text-3xl font-extrabold text-forest mb-1">12.4k</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Trees Offset</div>
            </div>
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white flex-1 min-w-[160px]">
              <div className="text-3xl font-extrabold text-forest mb-1">92%</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Efficiency</div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
