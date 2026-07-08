import React from "react";
import { features } from "../data/landingData";

function Features() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center"
    >
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-slate-900/70 p-4 rounded-xl"
            >
              <span className="text-green-400 text-xl">✔</span>
              <p className="text-slate-300">{feature}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-blue-400 font-semibold">Why Choose Us</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          Designed for Performance, Trust, and Conversion
        </h2>
        <p className="text-slate-400 mt-5 leading-relaxed">
          A business landing page should not only look beautiful. It should
          explain your value clearly, build customer trust, and guide visitors
          toward action.
        </p>

        <a
          href="#pricing"
          className="inline-block mt-8 bg-white text-slate-950 hover:bg-slate-200 px-7 py-3 rounded-full font-semibold transition"
        >
          Explore Plans
        </a>
      </div>
    </section>
  );
}

export default Features;