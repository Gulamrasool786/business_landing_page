import React from "react";

function CTA() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 md:p-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold">
          Ready to Grow Your Business Online?
        </h2>

        <p className="text-blue-100 mt-5 max-w-2xl mx-auto">
          Start your project today and build a professional digital presence
          that attracts customers and builds trust.
        </p>

        <a
          href="mailto:contact@example.com"
          className="inline-block mt-8 bg-white text-blue-600 hover:bg-slate-200 px-8 py-3 rounded-full font-bold transition"
        >
          Contact Us Now
        </a>
      </div>
    </section>
  );
}

export default CTA;