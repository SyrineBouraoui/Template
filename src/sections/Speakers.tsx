import React from "react";

const speakers = [
  { name: "John Doe", role: "CEO", img: "/src/assets/speakers/speaker1.jpg" },
  { name: "Jane Smith", role: "Developer", img: "/src/assets/speakers/speaker2.jpg" },
  { name: "Alice Brown", role: "Entrepreneur", img: "/src/assets/speakers/speaker3.jpg" },
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-20 text-center bg-gray-900">
      <h2 className="text-3xl font-bold mb-10 text-white">Speakers</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
        {speakers.map((s, i) => (
          <div
            key={i}
            className="p-6 shadow-lg rounded-xl hover:scale-105 transition"
          >
            <img src={s.img} className="rounded-full w-24 mx-auto mb-4" />
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-gray-500">{s.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}