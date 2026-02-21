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
        {/* Hexagonal Outer Frame - Represents structure and engineering */}
        <path 
          d="M20 2L36 11V29L20 38L4 29V11L20 2Z" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinejoin="round" 
        />
        
        {/* Stylized Code Lines - Representing the codebase */}
        <path d="M12 14H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        <path d="M12 20H28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 26H18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        
        {/* The "Lens" / Scanning Element */}
        <circle 
          cx="26" 
          cy="24" 
          r="7" 
          fill="white" 
          stroke="currentColor" 
          strokeWidth="2" 
        />
        <circle 
          cx="26" 
          cy="24" 
          r="3" 
          fill="currentColor" 
        />
        
        {/* Scanning Glint */}
        <path 
          d="M23 21L29 27" 
          stroke="white" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />
      </svg>
    </div>
  );
}
