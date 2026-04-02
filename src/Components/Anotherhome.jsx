import React from "react";

const Anotherhome = () => {
  return (
    <section className="bg-[#0B0F14] text-white py-20 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className=""></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold">Our Capabilities</h2>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          We are a multi-disciplinary studio leveraging future-ready
          technologies to craft industry-leading platforms.
        </p>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-left hover:bg-white/10 transition">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
              🗳️
            </div>

            <h3 className="text-xl font-semibold">Digital Products</h3>

            <p className="mt-2 text-gray-400 text-sm">
              End-to-end product design and engineering. We build
              high-performance web and mobile applications with impeccable
              UI/UX.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-left hover:bg-white/10 transition">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
              🪙
            </div>

            <h3 className="text-xl font-semibold">3D & Motion</h3>

            <p className="mt-2 text-gray-400 text-sm">
              Cinematic 3D rendering and immersive animations that elevate your
              brand narrative and captivate your audience.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-left hover:bg-white/10 transition">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
              ⭐
            </div>

            <h3 className="text-xl font-semibold">Brand Strategy</h3>

            <p className="mt-2 text-gray-400 text-sm">
              Data-driven strategy to position your brand as a market leader. We
              create cohesive identities that scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Anotherhome;
