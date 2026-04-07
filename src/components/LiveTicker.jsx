import React from 'react';
import { motion } from 'framer-motion';

export default function LiveTicker() {
  const stats = [
    { label: 'Humidity', value: '83.1%' },
    { label: 'Nutrient pH', value: '6.4' },
    { label: 'UV Index', value: 'Low' },
    { label: 'CO2', value: '412ppm' },
  ];

  return (
    <motion.div 
      id="sensors"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="w-full bg-forest text-white py-2 overflow-hidden border-y border-white/20"
    >
      <div className="flex justify-center items-center space-x-2 md:space-x-12 text-xs md:text-sm font-medium tracking-widest uppercase">
        <span className="text-mint/60 hidden md:inline">LIVE SENSOR DATA</span>
        <span className="hidden md:inline h-1 w-1 bg-mint rounded-full animate-pulse"></span>
        <div className="flex space-x-6 md:space-x-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <span className="text-white/70">{stat.label}:</span>
              <span className="text-mint">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
