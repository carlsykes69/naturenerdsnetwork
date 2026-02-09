
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'standard' | 'white' | 'deep';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 32, variant = 'standard' }) => {
  const colors = {
    standard: {
      leaf: '#7D9D64', // Moss Green
      veins: '#1A2F1A', // Deep Forest Green
    },
    white: {
      leaf: '#FDFBF7', // Warm Cream
      veins: '#1A2F1A',
    },
    deep: {
      leaf: '#1A2F1A',
      veins: '#FDFBF7',
    }
  };

  const currentColors = colors[variant];

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Nature Nerds Network Logo"
    >
      {/* Minimalist Leaf Silhouette */}
      <path 
        d="M50 8C50 8 18 14 14 45C10 76 34 92 50 92C66 92 90 76 86 45C82 14 50 8 50 8Z" 
        fill={currentColors.leaf}
      />
      
      {/* Central Fissure / Stem */}
      <path 
        d="M50 12V88" 
        stroke={currentColors.veins} 
        strokeWidth="5" 
        strokeLinecap="round"
      />

      {/* Symmetrical Brain Fold Patterns (Hemispheres) */}
      {/* Left Hemisphere Sulci */}
      <path 
        d="M50 22C42 22 36 16 30 20C24 24 34 32 28 40" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M50 46C38 46 28 50 24 62C20 74 36 84 46 80" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M50 66C44 66 40 72 40 78" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Hemisphere Sulci (Mirrored) */}
      <path 
        d="M50 22C58 22 64 16 70 20C76 24 66 32 72 40" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M50 46C62 46 72 50 76 62C80 74 64 84 54 80" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M50 66C56 66 60 72 60 78" 
        stroke={currentColors.veins} 
        strokeWidth="4.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Logo;
