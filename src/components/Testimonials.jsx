import React from "react";
import { testimonials } from "../data/landingData";

function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <p className="text-blue-400 font-semibold">Testimonials</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          What Our Clients Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-3xl p-7"
          >
            <div className="text-yellow-400 mb-4">★★★★★</div>
            <p className="text-slate-300 leading-relaxed">"{item.text}"</p>

            <div className="mt-6">
              <h4 className="font-bold">{item.name}</h4>
              <p className="text-slate-400 text-sm">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;