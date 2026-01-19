
import React from 'react';
import { motion } from 'framer-motion';

export const VehicleIcon: React.FC = () => {
  return (
    <g id="car-group">
      {/* Car Shadow */}
      <ellipse cx="0" cy="5" rx="16" ry="6" fill="rgba(0,0,0,0.4)" />
      
      {/* Car Body */}
      <rect x="-12" y="-6" width="24" height="12" rx="4" fill="#111" />
      <rect x="-10" y="-5" width="20" height="10" rx="2" fill="#db5e48" />
      
      {/* Roof Detail */}
      <rect x="-6" y="-3.5" width="12" height="7" rx="1" fill="#fff" fillOpacity="0.1" />
      
      {/* Windshields */}
      <rect x="5" y="-3" width="3" height="6" rx="0.5" fill="#333" />
      <rect x="-8" y="-3" width="2" height="6" rx="0.5" fill="#333" />
      
      {/* High-Contrast Headlights */}
      <circle cx="11" cy="-3.5" r="1.5" fill="#C8A64D" />
      <circle cx="11" cy="3.5" r="1.5" fill="#C8A64D" />
      
      {/* Tail Lights */}
      <rect x="-12.5" y="-3.5" width="1" height="2" fill="#ef4444" />
      <rect x="-12.5" y="1.5" width="1" height="2" fill="#ef4444" />

      {/* Rugged Offroad Wheels */}
      <rect x="4" y="-8" width="5" height="2.5" rx="0.5" fill="#000" />
      <rect x="4" y="5.5" width="5" height="2.5" rx="0.5" fill="#000" />
      <rect x="-9" y="-8" width="5" height="2.5" rx="0.5" fill="#000" />
      <rect x="-9" y="5.5" width="5" height="2.5" rx="0.5" fill="#000" />
    </g>
  );
};
