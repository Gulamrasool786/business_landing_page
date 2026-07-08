import React from "react";
import { faqs } from "../data/landingData";

function FAQ() {
  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-blue-400 font-semibold">FAQ</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-5">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold">{faq.q}</h3>
            <p className="text-slate-400 mt-3">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;