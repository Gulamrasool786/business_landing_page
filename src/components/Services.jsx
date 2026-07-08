import React from "react";
import { services } from "../data/landingData";

function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <p className="text-blue-400 font-semibold">Our Services</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          Solutions That Help Businesses Grow
        </h2>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
          We combine strategy, design, and technology to create powerful
          business solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition duration-300"
          >
            <div className="text-5xl mb-6">{service.icon}</div>
            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
            <p className="text-slate-400 leading-relaxed">{service.desc}</p>

            <button className="mt-6 text-blue-400 font-semibold group-hover:translate-x-2 transition">
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;