import React from "react";

const partners = [
  "/src/assets/image/carreer.png",
  "/src/assets/image/carreer.png",
  "/src/assets/image/carreer.png",
  "/src/assets/image/carreer.png",
  "/src/assets/image/carreer.png",
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-10">
      {/* Scrolling partners */}
      <div className="overflow-hidden">
        <div className="flex animate-scroll gap-8">
          {partners.concat(partners).map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              alt={`Partner ${idx + 1}`}
              className="h-12 object-contain"
            />
          ))}
        </div>
      </div>

      {/* Footer text */}
      <p className="text-center text-gray-500 mt-6">
        © 2026 LinkedOut. All rights reserved.
      </p>
    </footer>
  );
}