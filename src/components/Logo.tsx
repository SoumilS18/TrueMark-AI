import React from 'react';
import { cn } from '@/src/lib/utils';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className, size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("transition-colors duration-300", className)}
    >
      {/* Reticle Brackets - Symbolizing Detection/Scanner */}
      <path
        d="M5 3H3V5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 3H21V5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5 21H3V19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 21H21V19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Stylized 'T' / Checkmark Fusion - Symbolizing Validation */}
      {/* The horizontal bar of the T */}
      <path
        d="M7 7H17"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      
      {/* The checkmark that forms the stem of the T */}
      <path
        d="M9 13.5L12 16.5L18 7.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Subtle Scanner Line */}
      <motion.path
        d="M4 12H20"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.3"
        initial={{ y: -4 }}
        animate={{ y: 4 }}
        transition={{ 
          repeat: Infinity, 
          repeatType: "reverse", 
          duration: 2,
          ease: "easeInOut" 
        }}
      />
    </svg>
  );
};

export default Logo;
