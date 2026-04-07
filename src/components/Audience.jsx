import React from 'react';
import { motion } from 'framer-motion';
import { Home, FlaskConical, Briefcase, Factory, School, Globe2 } from 'lucide-react';

const audiences = [
  { icon: Home, title: "Home Gardeners", desc: "Grow fresh, organic vegetables in limited urban spaces without prior experience." },
  { icon: FlaskConical, title: "Researchers", desc: "A real-world platform for studying Smart Agriculture, IoT, and sustainable systems." },
  { icon: Briefcase, title: "SMEs", desc: "Establish vertical farms without high overhead or complex technical staffing." },
  { icon: Factory, title: "Commercial Farms", desc: "Deploy automated monitoring and analysis to reduce waste and maximize ROI." },
  { icon: School, title: "Education", desc: "A tangible STEM tool for schools and universities to bridge tech and nature." },
  { icon: Globe2, title: "Sustainability", desc: "Dedicated solutions for those reducing ecological footprint and water usage." }
];

export default function Audience() {
  return (
    <section className="py-24 bg-forest relative overflow-hidden" id="ecosystem">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-mint tracking-widest uppercase mb-4">Target Audience</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Designed for Every Grower</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((aud, idx) => {
            const Icon = aud.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[24px] p-8 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-mint/10 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="text-mint w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{aud.title}</h4>
                <p className="text-white/60 leading-relaxed text-sm">
                  {aud.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
