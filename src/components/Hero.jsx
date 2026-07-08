import React from "react";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center"
    >
      <div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-400/10 text-blue-300 text-sm mb-6">
          ✨ Trusted by modern businesses
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Build a Powerful Online Presence for Your Business
        </h1>

        <p className="mt-6 text-lg text-slate-300 max-w-xl">
          We create modern digital solutions that help businesses attract
          customers, build trust, and grow faster with smart technology.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="text-center bg-blue-500 hover:bg-blue-600 px-7 py-3 rounded-full font-semibold transition shadow-lg shadow-blue-500/30"
          >
            Start Your Project
          </a>

          <a
            href="#services"
            className="text-center border border-white/20 hover:bg-white/10 px-7 py-3 rounded-full font-semibold transition"
          >
            View Services
          </a>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-5 max-w-lg">
          <div>
            <h3 className="text-3xl font-bold">250+</h3>
            <p className="text-slate-400 text-sm">Projects</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">98%</h3>
            <p className="text-slate-400 text-sm">Satisfaction</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">24/7</h3>
            <p className="text-slate-400 text-sm">Support</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-30"></div>

        <div className="relative bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
          <div className="bg-slate-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-slate-400 text-sm">Monthly Growth</p>
                <h2 className="text-3xl font-bold">+64.8%</h2>
              </div>

              <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                Growing
              </div>
            </div>

            {["Website Traffic", "Lead Conversion", "Customer Trust"].map(
              (item, index) => (
                <div key={index} className="mb-5">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{item}</span>
                    <span>{75 + index * 8}%</span>
                  </div>

                  <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                      style={{ width: `${75 + index * 8}%` }}
                    ></div>
                  </div>
                </div>
              )
            )}

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Revenue</p>
                <h3 className="text-xl font-bold">$42.5K</h3>
              </div>

              <div className="bg-slate-800 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Clients</p>
                <h3 className="text-xl font-bold">1.2K</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;