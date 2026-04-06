import React from "react";

const team = [
  { name: "Michael Lee", role: "Organizer", img: "/src/assets/team/team1.jpg" },
  { name: "Sara Kim", role: "Marketing", img: "/src/assets/team/team2.jpg" },
  { name: "David Park", role: "Logistics", img: "/src/assets/team/team3.jpg" },
];

export default function Team() {
  return (
    <section id="team" className="py-20 text-center  bg-gray-900">
      <h2 className="text-3xl font-bold mb-10 text-white">Organizing Team</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
        {team.map((t, i) => (
          <div
            key={i}
            className="p-6 shadow-lg rounded-xl hover:scale-105 transition"
          >
            <img src={t.img} className="rounded-full w-24 mx-auto mb-4" />
            <h3 className="font-semibold">{t.name}</h3>
            <p className="text-gray-500">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}