import React from 'react';

export default function LoadLinkLogo({ light = false, size = 'md' }) {
  const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-10';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 48"
        className={`${heightClass} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Connecting Return-Route Loop */}
        <path
          d="M10 12C16 4 36 4 44 10"
          stroke="#2999D6"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <circle cx="10" cy="12" r="3.5" fill="#F28C28" />
        <path d="M41 6L47 10.5L40 13" stroke="#2999D6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Freight Truck Container */}
        <rect
          x="6"
          y="17"
          width="32"
          height="19"
          rx="3.5"
          fill={light ? '#FFFFFF' : '#12345A'}
        />
        {/* Cargo Box inside emblem */}
        <rect x="11" y="21" width="10" height="10" rx="1.5" fill="#F28C28" />
        <rect x="23" y="23" width="10" height="8" rx="1.5" fill="#2999D6" />

        {/* Truck Cab */}
        <path
          d="M39 21H50C52.8 21 55.2 22.9 55.8 25.6L57 31.5V36H39V21Z"
          fill="#2999D6"
        />
        <path d="M42 24H49.5C51 24 52.3 25 52.7 26.5L53.4 29H42V24Z" fill="#EBF6FC" />

        {/* Wheels */}
        <circle cx="16" cy="38" r="5" fill="#F28C28" stroke={light ? '#12345A' : '#FFFFFF'} strokeWidth="2" />
        <circle cx="48" cy="38" r="5" fill="#F28C28" stroke={light ? '#12345A' : '#FFFFFF'} strokeWidth="2" />
      </svg>
      <div className="leading-none">
        <span
          className={`text-xl font-black tracking-tight ${
            light ? 'text-white' : 'text-navy'
          }`}
        >
          LOAD<span className="text-cargo">LINK</span>
        </span>
        <span
          className={`block text-[10px] font-semibold tracking-wider uppercase ${
            light ? 'text-skybrand-soft' : 'text-skybrand'
          }`}
        >
          Smart Return Freight
        </span>
      </div>
    </div>
  );
}
