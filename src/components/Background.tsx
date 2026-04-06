// src/components/Background.tsx
export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full bg-gray-900 z-[-999] overflow-hidden pointer-events-none">
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 1400 900" 
        preserveAspectRatio="none"
        className="opacity-50"
      >
        {/* Moving Yellow Dots - same as before */}
        <circle cx="150" cy="180" r="5.5" fill="#facc15">
          <animate attributeName="cx" values="150;230;150" dur="38s" repeatCount="indefinite" />
          <animate attributeName="cy" values="180;130;180" dur="29s" repeatCount="indefinite" />
          <animate attributeName="r" values="5.5;7;5.5" dur="11s" repeatCount="indefinite" />
        </circle>

        <circle cx="520" cy="340" r="6" fill="#facc15">
          <animate attributeName="cx" values="520;610;520" dur="45s" repeatCount="indefinite" />
          <animate attributeName="cy" values="340;390;340" dur="36s" repeatCount="indefinite" />
          <animate attributeName="r" values="6;8;6" dur="13s" repeatCount="indefinite" />
        </circle>

        <circle cx="950" cy="160" r="4.8" fill="#facc15">
          <animate attributeName="cx" values="950;1020;950" dur="33s" repeatCount="indefinite" />
          <animate attributeName="cy" values="160;210;160" dur="41s" repeatCount="indefinite" />
          <animate attributeName="r" values="4.8;6.5;4.8" dur="10s" repeatCount="indefinite" />
        </circle>

        <circle cx="280" cy="620" r="5.5" fill="#facc15">
          <animate attributeName="cx" values="280;360;280" dur="50s" repeatCount="indefinite" />
          <animate attributeName="cy" values="620;570;620" dur="34s" repeatCount="indefinite" />
          <animate attributeName="r" values="5.5;7.2;5.5" dur="14s" repeatCount="indefinite" />
        </circle>

        <circle cx="780" cy="480" r="5.2" fill="#facc15">
          <animate attributeName="cx" values="780;850;780" dur="31s" repeatCount="indefinite" />
          <animate attributeName="cy" values="480;530;480" dur="39s" repeatCount="indefinite" />
          <animate attributeName="r" values="5.2;6.8;5.2" dur="12s" repeatCount="indefinite" />
        </circle>

        <circle cx="1180" cy="680" r="5" fill="#facc15">
          <animate attributeName="cx" values="1180;1110;1180" dur="47s" repeatCount="indefinite" />
          <animate attributeName="cy" values="680;720;680" dur="28s" repeatCount="indefinite" />
          <animate attributeName="r" values="5;7;5" dur="15s" repeatCount="indefinite" />
        </circle>

        {/* Smaller dots */}
        <circle cx="380" cy="120" r="3.2" fill="#fde047">
          <animate attributeName="cx" values="380;420;380" dur="55s" repeatCount="indefinite" />
          <animate attributeName="cy" values="120;85;120" dur="42s" repeatCount="indefinite" />
        </circle>

        <circle cx="1050" cy="290" r="3.8" fill="#fde047">
          <animate attributeName="cx" values="1050;1100;1050" dur="40s" repeatCount="indefinite" />
          <animate attributeName="cy" values="290;330;290" dur="48s" repeatCount="indefinite" />
        </circle>

        <circle cx="650" cy="760" r="3" fill="#fde047">
          <animate attributeName="cx" values="650;700;650" dur="52s" repeatCount="indefinite" />
          <animate attributeName="cy" values="760;720;760" dur="35s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}