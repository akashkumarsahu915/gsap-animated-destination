
import React, { useState, useEffect, useRef } from 'react';
import { DESTINATIONS, COLORS } from './constants';
import { StorySection } from './components/StorySection';
import { MapContainer } from './components/MapContainer';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Compass, Instagram, Twitter, Facebook, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
  const journeySectionRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  
  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeySectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(journeyProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  const [currentProgress, setCurrentProgress] = useState(0);

  useEffect(() => {
    return smoothProgress.onChange((v) => {
      setCurrentProgress(v);
      const idx = Math.min(
        DESTINATIONS.length - 1,
        Math.floor(v * DESTINATIONS.length)
      );
      setActiveIdx(idx);
    });
  }, [smoothProgress]);

  return (
    <div className="relative bg-[#fafaf9]">
      {/* Navigation Overlay */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center mix-blend-difference pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer group">
          <div className="bg-[#db5e48] p-2 rounded-lg group-hover:rotate-90 transition-transform duration-500">
            <Compass className="text-white w-6 h-6" />
          </div>
          <span className="text-white font-bold text-2xl tracking-tighter">BHARAT<span className="text-[#db5e48]">EXPLORE</span></span>
        </div>
        
        <div className="hidden md:flex gap-10 text-white/90 font-medium text-xs tracking-[0.2em] uppercase pointer-events-auto">
          <a href="#" className="hover:text-[#db5e48] transition-colors border-b border-transparent hover:border-[#db5e48] pb-1">Discover</a>
          <a href="#" className="hover:text-[#db5e48] transition-colors border-b border-transparent hover:border-[#db5e48] pb-1">Our Story</a>
          <a href="#" className="hover:text-[#db5e48] transition-colors border-b border-transparent hover:border-[#db5e48] pb-1">Plan Trip</a>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative h-[100vh] w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1628151433013-644726618e00?auto=format&fit=crop&q=80&w=2400" 
            className="w-full h-full object-cover scale-105" 
            alt="Odisha Landscape" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#fafaf9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center px-6"
        >
          <span className="text-[#db5e48] font-bold tracking-[0.4em] uppercase text-sm mb-4 block">The Eternal Coast</span>
          <h1 className="text-7xl md:text-[10rem] font-black text-white leading-[0.85] tracking-tighter mb-8 drop-shadow-2xl">
            ODYSSEY<br />
            <span className="font-serif italic font-light">through</span><br />
            ODISHA
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed backdrop-blur-sm bg-black/5 p-4 rounded-xl">
            An immersive road trip through the architectural marvels and sacred landscapes of India's golden triangle.
          </p>
          
          <div className="mt-16 flex flex-col items-center gap-4">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-px h-24 bg-gradient-to-b from-transparent via-white to-white"
            />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/60">Scroll to Explore</span>
          </div>
        </motion.div>
      </section>

      {/* 2. JOURNEY SECTION (60/40 Split) */}
      <div ref={journeySectionRef} className="relative flex flex-col md:flex-row">
        {/* Left Side: Story (Wider) */}
        <div className="w-full md:w-3/5 relative z-10">
          {DESTINATIONS.map((dest, i) => (
            <StorySection key={dest.id} destination={dest} index={i} />
          ))}
        </div>

        {/* Right Side: Sticky Map (Narrower) */}
        <div className="hidden md:block w-2/5 h-screen sticky top-0 bg-[#1a1c1e] overflow-hidden border-l border-[#db5e48]/10">
          <MapContainer scrollProgress={currentProgress} />
          
          {/* Progress Indicators */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-20">
             <div className="w-[1px] h-48 bg-white/10 relative">
               <motion.div 
                 className="absolute top-0 left-0 w-full bg-[#db5e48]"
                 style={{ height: `${currentProgress * 100}%` }}
               />
               {DESTINATIONS.map((_, i) => (
                 <div 
                  key={i} 
                  className={`absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full border border-[#db5e48]/50 bg-[#1a1c1e] transition-colors ${activeIdx >= i ? 'bg-[#db5e48]' : ''}`}
                  style={{ top: `${(i / (DESTINATIONS.length - 1)) * 100}%` }}
                 />
               ))}
             </div>
          </div>

          <motion.div 
            key={activeIdx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-10 left-8 right-8 flex justify-between items-end z-20"
          >
            <div className="bg-[#1a1c1e]/80 backdrop-blur-2xl p-6 rounded-2xl border border-white/5 shadow-2xl max-w-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#db5e48] mb-2 block">Waypoint {activeIdx + 1}</span>
              <h3 className="text-3xl font-bold text-white mb-2 leading-tight">{DESTINATIONS[activeIdx]?.name}</h3>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Active Navigation Enabled</p>
            </div>
            
            <div className="bg-[#db5e48] text-white p-4 rounded-full shadow-xl mb-2 hover:scale-110 transition-transform cursor-pointer">
              <Compass size={24} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. OUTRO SECTION */}
      <section className="relative min-h-screen w-full flex items-center justify-center bg-[#1a1c1e] text-[#fafaf9] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-[#db5e48] blur-[150px]" />
          <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-[#C8A64D] blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[#db5e48] font-bold tracking-[0.4em] uppercase text-sm mb-6 block">The Journey Continues</span>
            <h2 className="text-6xl md:text-8xl font-black mb-10 leading-tight">
              JOURNEY'S END IS<br />
              <span className="text-[#db5e48] italic font-serif font-light">just the</span> BEGINNING.
            </h2>
            <p className="text-xl opacity-70 mb-16 max-w-2xl mx-auto leading-relaxed font-light">
              Every mile explored in Odisha is a thread in the rich tapestry of Indian heritage. Your story doesn't end here; it merely waits for the next destination.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button className="w-full md:w-auto bg-[#db5e48] text-white px-12 py-6 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-[#db5e48] transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-2xl">
                Book Your Experience
              </button>
              <button className="w-full md:w-auto border border-white/20 text-white px-12 py-6 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                Download Map
              </button>
            </div>

            <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="text-[#db5e48] w-5 h-5" />
                  <span className="font-bold text-xl tracking-tighter uppercase">BharatExplore</span>
                </div>
                <p className="text-xs opacity-40 uppercase tracking-widest text-left">Curating authentic Indian adventures since 2024.</p>
              </div>
              
              <div className="flex gap-8">
                {[Instagram, Twitter, Facebook].map((Icon, idx) => (
                  <div key={idx} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#db5e48] hover:text-white transition-all cursor-pointer group">
                    <Icon size={18} className="group-hover:scale-110" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#db5e48] z-[100] origin-left"
        style={{ scaleX: journeyProgress }}
      />
    </div>
  );
};

export default App;
