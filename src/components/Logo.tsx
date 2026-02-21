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
        {/* Outer Lens Frame */}
        <circle 
          cx="20" 
          cy="20" 
          r="18" 
          stroke="currentColor" 
          strokeWidth="3" 
        />
        {/* Inner Lens Reflection */}
        <circle 
          cx="28" 
          cy="12" 
          r="4" 
          fill="currentColor" 
          fillOpacity="0.15" 
        />
        {/* Code Brackets */}
        <path 
          d="M15 14L10 20L15 26" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
          d="M25 14L30 20L25 26" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Focus Crosshair center point */}
        <rect x="19" y="19" width="2" height="2" fill="currentColor" rx="1" />
      </svg>
    </div>
  );
}
