
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DESTINATIONS, COLORS } from '../constants';
import { VehicleIcon } from './VehicleIcon';

interface MapContainerProps {
  scrollProgress: number; // 0 to 1
}

export const MapContainer: React.FC<MapContainerProps> = ({ scrollProgress }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (pathRef.current && carRef.current) {
      const pathLength = pathRef.current.getTotalLength();
      const journeyProgress = Math.max(0, Math.min(1, (scrollProgress - 0.05) / 0.9));
      const point = pathRef.current.getPointAtLength(journeyProgress * pathLength);
      
      const lookAhead = Math.min(pathLength, journeyProgress * pathLength + 10);
      const nextPoint = pathRef.current.getPointAtLength(lookAhead);
      const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);

      carRef.current.setAttribute('transform', `translate(${point.x}, ${point.y}) rotate(${angle})`);
    }

    if (svgRef.current) {
      const zoomThreshold = 0.2;
      const t = Math.min(1, scrollProgress / zoomThreshold);
      // Adjusted zoom for the 40% width layout
      const scale = 1.1 + (t * 0.9); 
      const translateX = t * -130; 
      const translateY = t * -90;
      svgRef.current.style.transform = `scale(${scale}) translate(${translateX}px, ${translateY}px)`;
    }
  }, [scrollProgress]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#1a1c1e] flex items-center justify-center">
      {/* Cinematic Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(219,94,72,0.05)_100%)] pointer-events-none z-10" />
      
      <svg
        ref={svgRef}
        viewBox="0 0 800 600"
        className="w-[110%] h-[110%] transition-transform duration-1000 ease-out origin-center"
      >
        <defs>
          <filter id="landGlow" x="-20%" y="-20%" width="150%" height="150%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
            <feOffset dx="0" dy="0" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="terracottaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#db5e48" />
            <stop offset="100%" stopColor="#8b3a2a" />
          </linearGradient>

          <linearGradient id="landDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2d30" />
            <stop offset="100%" stopColor="#1e2124" />
          </linearGradient>
        </defs>

        {/* 1. Base Dark India Shape */}
        <path
          d="M320,50 L440,40 L560,70 L630,130 L670,220 L690,370 L590,550 L460,590 L310,570 L190,530 L130,410 L100,260 L150,130 L230,70 Z"
          fill="url(#landDarkGrad)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
          filter="url(#landGlow)"
        />

        {/* 2. Abstract State Network (Very Faint) */}
        <g opacity="0.05" stroke="#fff" strokeWidth="0.5" fill="none">
           <path d="M440,40 C450,150 400,180 320,180 M560,70 C540,160 500,200 440,160" />
           <path d="M150,130 C200,180 280,220 320,240 M130,410 C200,430 250,450 310,470" />
        </g>

        {/* 3. Odisha focus area (Vibrant Primary Orange) */}
        <motion.path
          d="M480,220 L585,240 L645,380 L545,470 L455,390 Z"
          animate={{ 
            fill: scrollProgress > 0.05 ? "rgba(219,94,72,0.15)" : "transparent",
            stroke: scrollProgress > 0.05 ? "#db5e48" : "rgba(255,255,255,0.1)",
            strokeWidth: scrollProgress > 0.05 ? 2 : 0.5
          }}
          transition={{ duration: 0.8 }}
        />

        {/* 4. Journey Path (Gold) */}
        <path
          ref={pathRef}
          id="journey-path"
          d="M500,260 C525,285 515,320 540,360 S580,390 600,430"
          fill="none"
          stroke={COLORS.accent}
          strokeWidth="2.5"
          strokeDasharray="1 8"
          strokeLinecap="round"
          className="opacity-40"
        />

        {/* 5. Gold & Terracotta Markers */}
        {DESTINATIONS.map((dest, i) => {
          const pathPoint = dest.pathPoint;
          const pos = pathRef.current?.getPointAtLength(pathPoint * (pathRef.current?.getTotalLength() || 0)) || { x: 0, y: 0 };
          const isActive = scrollProgress > (i / DESTINATIONS.length) - 0.1 && scrollProgress < ((i+1) / DESTINATIONS.length) + 0.1;
          
          return (
             <g key={dest.id} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>
               {/* Gold Pulse Layer */}
               {isActive && (
                 <motion.circle 
                   r={14} 
                   fill={COLORS.accent} 
                   initial={{ scale: 0.8, opacity: 0.3 }}
                   animate={{ scale: 1.8, opacity: 0 }}
                   transition={{ repeat: Infinity, duration: 1.5 }}
                 />
               )}
               
               {/* Premium Point */}
               <motion.circle
                 r={isActive ? 6 : 3}
                 fill={isActive ? COLORS.accent : "rgba(255,255,255,0.2)"}
                 stroke={isActive ? "#fff" : "transparent"}
                 strokeWidth={1}
                 className="transition-all duration-500"
                 filter={isActive ? 'url(#goldGlow)' : 'none'}
               />
               
               {/* Label (Floating in darkness) */}
               <motion.g
                 initial={{ opacity: 0 }}
                 animate={{ 
                   opacity: scrollProgress > (i / DESTINATIONS.length) - 0.1 ? 1 : 0.1,
                   y: isActive ? -20 : -14
                 }}
               >
                 <text
                   textAnchor="middle"
                   className="font-black pointer-events-none fill-white/90"
                   style={{ fontSize: '9px', letterSpacing: '0.1em' }}
                 >
                   {dest.name.toUpperCase()}
                 </text>
               </motion.g>
             </g>
          );
        })}

        {/* 6. Vehicle */}
        <g ref={carRef} style={{ display: scrollProgress > 0.05 ? 'block' : 'none' }}>
          <VehicleIcon />
        </g>
      </svg>

      {/* Floating Meta UI */}
      <div className="absolute top-12 left-8">
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: scrollProgress > 0.05 ? 1 : 0 }}
           className="bg-white/5 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 shadow-2xl flex items-center gap-3"
         >
           <div className="w-1.5 h-1.5 rounded-full bg-[#db5e48] animate-pulse" />
           <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/60">Geo-Lock: Active</span>
         </motion.div>
      </div>

      <div className="absolute bottom-12 right-8 opacity-20">
        <span className="text-[7px] font-black uppercase tracking-[0.6em] text-[#db5e48]">Terracotta Odyssey v5.0</span>
      </div>
    </div>
  );
};
