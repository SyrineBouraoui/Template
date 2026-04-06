import React from "react";
export default function AboutUs() {
  return (
    <section className="relative py-20 bg-gray-900 overflow-hidden">
      {/* NETWORK BACKGROUND - Full coverage */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 1200 800" 
          preserveAspectRatio="none"
          className="opacity-60"
        >
         
        </svg>
      </div>

      {/* CONTENT CARD */}
      <div className="relative z-10 max-w-4xl mx-auto bg-gray-800/90 p-10 rounded-3xl text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          About LinkedOut 2026
        </h2>
        <p>
          LinkedOut 2026 is the premier event for professionals...
        </p>
      </div>
    </section>
  );
}