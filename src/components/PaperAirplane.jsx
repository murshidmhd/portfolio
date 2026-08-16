"use client";

import React from "react";

export default function PaperAirplane() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      <div className="absolute animate-glide pointer-events-auto cursor-pointer group">
        {/* Origami Paper Airplane SVG */}
        <svg
          viewBox="0 0 100 50"
          className="w-10 h-6 text-[var(--accent)] drop-shadow-sm transition-transform duration-700 ease-out group-hover:rotate-[360deg] group-hover:scale-125"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main wing */}
          <path d="M0 25 L85 10 L45 35 Z" fill="currentColor" fillOpacity="0.9" />
          {/* Fold side */}
          <path d="M0 25 L85 10 L35 20 Z" fill="currentColor" fillOpacity="0.7" />
          {/* Crease shadow */}
          <path d="M35 20 L85 10 L45 35 Z" fill="currentColor" fillOpacity="0.85" />
          {/* Underbelly fold */}
          <path d="M45 35 L55 42 L65 30 Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </div>
    </div>
  );
}
