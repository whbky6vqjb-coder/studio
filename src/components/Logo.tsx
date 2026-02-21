'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: LogoProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="text-current"
      >
        {/* Hexagonal Frame - Represents Engineering & Structure */}
        <path 
          d="M20 2L36 11V29L20 38L4 29V11L20 2Z" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinejoin="round" 
        />
        
        {/* Stylized Code Snippet Lines */}
        <path d="M12 14H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        <path d="M12 20H28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 26H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        
        {/* The "Scanner" Eye / Lens */}
        <g className="animate-pulse">
          <circle 
            cx="28" 
            cy="24" 
            r="8" 
            fill="white" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
          <circle 
            cx="28" 
            cy="24" 
            r="4" 
            fill="currentColor" 
          />
          {/* Scanning Beam effect */}
          <path 
            d="M22 24H34M28 18V30" 
            stroke="currentColor" 
            strokeWidth="0.5" 
            opacity="0.5"
          />
        </g>
        
        {/* Glint on Lens */}
        <path 
          d="M25 21L27 23" 
          stroke="white" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />
      </svg>
    </div>
  );
}
