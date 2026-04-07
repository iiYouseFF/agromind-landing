import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveTicker from './components/LiveTicker';
import BentoFeatures from './components/BentoFeatures';
import Audience from './components/Audience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-sage selection:bg-mint selection:text-forest text-slate-800 font-sans">
      <Navbar />
      <main>
        <Hero />
        <LiveTicker />
        <BentoFeatures />
        <Audience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
