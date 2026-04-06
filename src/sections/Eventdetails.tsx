import React from "react";

export default function EventDetails() {
  return (
    <section id="event-details" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 space-y-16">

        {/* Event Objective Card */}
        <div className="bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-6">Event Objectives</h3>
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            LinkedOut is designed to foster strategic business connections and drive economic growth across the Sahel region. 
            The event connects businesses, startups, and investors to spark partnerships, unlock funding opportunities, and promote innovation across multiple sectors.
          </p>
        </div>

        {/* Event Numbers Card */}
        <div className="bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-8">Event Numbers</h3>
          <div className="flex justify-center gap-10 flex-wrap">
            <div className="bg-white/10 p-6 rounded-xl min-w-[120px]">
              <p className="text-3xl font-bold text-cyan-400">700+</p>
              <p className="mt-2">Attendees</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl min-w-[120px]">
              <p className="text-3xl font-bold text-cyan-400">200+</p>
              <p className="mt-2">Professionals</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl min-w-[120px]">
              <p className="text-3xl font-bold text-cyan-400">30+</p>
              <p className="mt-2">Businesses</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl min-w-[120px]">
              <p className="text-3xl font-bold text-cyan-400">10+</p>
              <p className="mt-2">SSOs & Enablers</p>
            </div>
          </div>
        </div>

        {/* Event Venue Card */}
        <div className="bg-gradient-to-r white p-10 rounded-3xl shadow-2xl text-white flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Event Venue</h3>
            <p className="text-lg md:text-xl leading-relaxed">
              Taking place on <span className="font-semibold text-cyan-300">April 28, 2026</span>, LinkedOut will be hosted at the poly, 
              offering state-of-the-art facilities perfect for professional networking and business development.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/src/assets/image/poly.JPG"
              alt="Event Venue"
              className="rounded-2xl shadow-xl w-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}