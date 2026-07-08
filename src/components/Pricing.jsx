import React from "react";
import { pricingPlans } from "../data/landingData";

function Pricing() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <p className="text-blue-400 font-semibold">Pricing</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          Flexible Plans for Every Business
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-3xl p-8 border ${
              plan.popular
                ? "bg-blue-500 text-white border-blue-400 md:scale-105"
                : "bg-white/5 border-white/10"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-blue-600 px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </div>
            )}

            <h3 className="text-2xl font-bold">{plan.name}</h3>

            <p className={plan.popular ? "text-blue-100 mt-2" : "text-slate-400 mt-2"}>
              {plan.desc}
            </p>

            <div className="my-6">
              <span className="text-5xl font-extrabold">{plan.price}</span>
              <span className={plan.popular ? "text-blue-100" : "text-slate-400"}>
                /project
              </span>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span>✔</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`block text-center w-full py-3 rounded-full font-semibold transition ${
                plan.popular
                  ? "bg-white text-blue-600 hover:bg-slate-200"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              Choose Plan
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;