import React from "react";

const opportunities = [
  { title: "Networking", desc: "Meet professionals and expand your circle." },
  { title: "Learning", desc: "Gain insights from industry experts." },
  { title: "Career Growth", desc: "Discover new opportunities." },
];

export default function Opportunities() {
  return (
    <section id="opportunities" className="py-20 text-center bg-gray-900">
      <h2 className="text-3xl font-bold mb-10 text-white">Opportunities</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
        {opportunities.map((o, i) => (
          <div
            key={i}
            className="p-6 shadow-lg rounded-xl hover:scale-105 transition"
          >
            <h3 className="font-semibold mb-2">{o.title}</h3>
            <p className="text-gray-500">{o.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}