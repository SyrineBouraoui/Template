'use client';

export default function Home() {
  return (
    <>
      {/* FIXED MOVING YELLOW DOTS BACKGROUND */}
      <div className="fixed inset-0 w-full h-screen bg-gray-900 -z-10 overflow-hidden pointer-events-none">
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 1400 900" 
          preserveAspectRatio="none"
          className="opacity-50"
        >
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

      {/* ==================== HOME SECTION ==================== */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/src/assets/image/home.JPG')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent 
                        [background-position:0_70%] [background-size:100%_130%]" />

        <div className="relative z-10 text-white px-6 max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">LinkedOut 2026</h1>
          <p className="text-2xl md:text-3xl text-gray-100 mb-10">
            Where Leaders Connect • Innovators Meet • Opportunities Begin
          </p>
          <button className="px-10 py-5 bg-[#facc15] hover:bg-[#fde047] text-black font-semibold rounded-2xl text-lg transition-all duration-300 shadow-lg">
            Secure Your Spot
          </button>
        </div>
      </section>

      {/* ==================== ABOUT US SECTION ==================== */}
      <section className="relative min-h-screen flex items-center justify-center py-24">
        <div className="max-w-4xl mx-auto px-8 text-center text-white relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-10 tracking-tight">About LinkedOut 2026</h2>
          <p className="text-2xl leading-relaxed text-gray-300 max-w-3xl mx-auto">
            LinkedOut 2026 is the premier professional networking and business development event 
            in the Sahel region. Designed for visionary leaders, entrepreneurs, and investors, 
            it creates a powerful platform for meaningful connections and strategic collaborations.
          </p>
        </div>
      </section>
      {/* ==================== EVENT OBJECTIVES SECTION ==================== */}
      <section className="relative min-h-screen flex items-center justify-center py-24 ">
        <div className="max-w-6xl mx-auto px-8 text-white relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">Event Objectives</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              To foster strategic business connections, unlock investment opportunities, 
              and accelerate economic growth across the Sahel region.
            </p>
          </div>

          {/* Event Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
  <div className="bg-white/10 border border-[#facc15] p-10 rounded-3xl text-center backdrop-blur-sm hover:border-[#fde047] transition-colors">
    <div className="text-5xl font-bold text-yellow-400 mb-3">700+</div>
    <div className="text-gray-300">Attendees</div>
  </div>

  <div className="bg-white/10 border border-[#facc15] p-10 rounded-3xl text-center backdrop-blur-sm hover:border-[#fde047] transition-colors">
    <div className="text-5xl font-bold text-yellow-400 mb-3">200+</div>
    <div className="text-gray-300">Professionals</div>
  </div>

  <div className="bg-white/10 border border-[#facc15] p-10 rounded-3xl text-center backdrop-blur-sm hover:border-[#fde047] transition-colors">
    <div className="text-5xl font-bold text-yellow-400 mb-3">30+</div>
    <div className="text-gray-300">Businesses</div>
  </div>

  <div className="bg-white/10 border border-[#facc15] p-10 rounded-3xl text-center backdrop-blur-sm hover:border-[#fde047] transition-colors">
    <div className="text-5xl font-bold text-yellow-400 mb-3">10+</div>
    <div className="text-gray-300">Partners</div>
  </div>
</div>

          {/* Venue */}
          <div className="bg-white/10 border border-[#facc15] p-12 rounded-3xl flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h3 className="text-4xl font-bold mb-6">When &amp; Where</h3>
              <p className="text-2xl text-gray-200">
                April 28, 2026<br />
                <span className="text-white font-medium">The Poly, Tunis</span>
              </p>
            </div>
            <div className="md:w-1/2 rounded-3xl overflow-hidden">
              <img 
                src="/src/assets/image/poly.JPG" 
                alt="Venue" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

      {/* ==================== SPEAKERS SECTION ==================== */}
      <section className="relative py-20 ">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12 text-white">Speakers</h2>
          <div className="grid md:grid-cols-3 gap-8 ">
            {[
              { name: "John Doe", role: "CEO", img: "/src/assets/speakers/speaker1.jpg" },
              { name: "Jane Smith", role: "Developer", img: "/src/assets/speakers/speaker2.jpg" },
              { name: "Alice Brown", role: "Entrepreneur", img: "/src/assets/speakers/speaker3.jpg" },
            ].map((speaker, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl text-center hover:scale-105 transition ">
                <img src={speaker.img} className="rounded-full w-32 h-32 mx-auto mb-6 object-cover" alt={speaker.name} />
                <h3 className="font-semibold text-xl text-white">{speaker.name}</h3>
                <p className="text-yellow-400 mt-1">{speaker.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM SECTION ==================== */}
      <section className="relative py-20 ">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12 text-white">Organizing Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Michael Lee", role: "Organizer", img: "/src/assets/team/team1.jpg" },
              { name: "Sara Kim", role: "Marketing", img: "/src/assets/team/team2.jpg" },
              { name: "David Park", role: "Logistics", img: "/src/assets/team/team3.jpg" },
            ].map((member, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl text-center hover:scale-105 transition">
                <img src={member.img} className="rounded-full w-32 h-32 mx-auto mb-6 object-cover" alt={member.name} />
                <h3 className="font-semibold text-xl text-white">{member.name}</h3>
                <p className="text-yellow-400 mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== AGENDA SECTION ==================== */}
      <section className="relative py-20 ">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12 text-white">Agenda</h2>
          <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl">
            {[
              { time: "09:00", event: "Opening Ceremony" },
              { time: "10:00", event: "Keynote Speech" },
              { time: "11:30", event: "Networking Break" },
              { time: "12:00", event: "Workshop Sessions" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between py-4 border-b border-white/10 last:border-none">
                <span className="font-semibold text-yellow-400">{item.time}</span>
                <span className="text-gray-200">{item.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== OPPORTUNITIES SECTION ==================== */}
      <section className="relative py-20 ">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12 text-white">Opportunities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Networking", desc: "Meet professionals and expand your circle .", img: "/src/assets/image/network.png" },
              { title: "Learning", desc: "Gain insights from industry experts .", img: "/src/assets/image/learning.png" },
              { title: "Career Growth", desc: "Discover new opportunities." , img: "/src/assets/image/carreer.png" },
            ].map((opp, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl text-center hover:scale-105 transition">
                <h3 className="font-semibold text-2xl text-white mb-3">{opp.title}</h3>
                <img src={opp.img} className="rounded-full w-32 h-32 mx-auto mb-6 object-cover" />
                <p className="text-gray-300">{opp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
        </div>
      </section>
    </>
  );
}