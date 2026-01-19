
import React from 'react';
import { motion } from 'framer-motion';
import { Destination } from '../types';
import { COLORS } from '../constants';
import { MapPin, ArrowRight } from 'lucide-react';

interface StorySectionProps {
  destination: Destination;
  index: number;
}

export const StorySection: React.FC<StorySectionProps> = ({ destination, index }) => {
  return (
    <div className="min-h-screen flex flex-col justify-center px-10 py-32 md:px-20 lg:px-32 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="space-y-12"
      >
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-[#db5e48] flex items-center justify-center text-white font-black text-lg shadow-lg rotate-3">
            {index + 1}
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#db5e48]/40 to-transparent" />
        </div>

        <div className="space-y-4">
          <h2 className="text-8xl md:text-[10rem] font-black text-[#1a1c1e] leading-[0.8] tracking-tighter">
            {destination.name}
          </h2>
          <p className="text-xl md:text-3xl italic font-serif text-[#db5e48]">
            {destination.tagline}
          </p>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(219,94,72,0.15)] group">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1e]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-12">
             <h4 className="text-white font-bold text-4xl mb-3 tracking-tighter">{destination.name}</h4>
             <p className="text-white/80 text-lg max-w-md font-light leading-relaxed">Experience the timeless heritage and breathtaking vistas of this coastal treasure.</p>
          </div>
        </div>

        <div className="space-y-10">
          <p className="text-3xl leading-relaxed text-[#1a1c1e]/80 font-light max-w-3xl">
            {destination.description}
          </p>

          <div className="flex flex-wrap gap-4">
            {destination.details.map((detail, idx) => (
              <span
                key={idx}
                className="px-8 py-3 bg-white rounded-xl text-[12px] font-black uppercase tracking-widest text-[#1a1c1e] border border-[#db5e48]/10 shadow-sm hover:shadow-xl hover:border-[#db5e48] hover:-translate-y-1 transition-all cursor-default"
              >
                {detail}
              </span>
            ))}
          </div>
        </div>

        <motion.button 
          whileHover={{ x: 20 }}
          className="flex items-center gap-8 text-[#db5e48] font-black uppercase tracking-[0.4em] text-[12px] pt-16 border-t border-[#db5e48]/10 w-full group"
        >
          <span>Request Custom Itinerary</span>
          <ArrowRight size={24} className="transition-transform group-hover:scale-125" />
        </motion.button>
      </motion.div>
    </div>
  );
};
