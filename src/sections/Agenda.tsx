import React from "react";

const agenda = [
  { time: "09:00", event: "Opening Ceremony" },
  { time: "10:00", event: "Keynote Speech" },
  { time: "11:30", event: "Networking Break" },
  { time: "12:00", event: "Workshop Sessions" },
];

export default function Agenda() {
  return (
    <div className=" bg-gray-900">
    <section id="agenda" className="py-20  max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10 text-white">Agenda</h2>
      <div className="space-y-6 bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
        {agenda.map((a, i) => (
          <div
            key={i}
            className="flex justify-between border-b pb-3 text-gray-700"
          >
            <span className="font-semibold">{a.time}</span>
            <span>{a.event}</span>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}