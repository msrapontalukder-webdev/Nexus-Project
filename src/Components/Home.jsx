import React from "react";

const Home = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden bg-[#0B0F14] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 max-w-4xl">
        {/* Badge */}
        <div className="mb-6">
          <span className="px-4 py-1 text-sm rounded-full border border-gray-600 bg-white/5 backdrop-blur-md">
            🌟 Award-Winning Design Agency
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          We Build <br />
          <span className="text-white">Iconic Brands</span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
          A creative agency designing digital experiences for tomorrow. We blend
          high-end aesthetics with powerful strategy to craft legendary digital
          products.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex gap-4 justify-center flex-wrap">
          {/* Gradient Button */}
          <button
            className="px-6 py-3 rounded-xl text-white bg-purple-600 font-medium 
           
            hover:opacity-90 transition"
          >
            View Projects →
          </button>

          {/* Outline Button */}
          <button
            className="px-6 py-3 rounded-xl border border-gray-600 
            text-gray-300 hover:bg-white/10 transition"
          >
            Our Expertise
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
