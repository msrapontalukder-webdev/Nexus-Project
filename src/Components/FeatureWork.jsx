import React from "react";

const projects = [
  {
    title: "Lumina Works",
    category: "Digital Product",
    img: "/img1.jpg",
  },
  {
    title: "Vanguard",
    category: "Mobile Experience",
    img: "/img2.jpg",
  },
  {
    title: "Krono Studio",
    category: "3D Visualization",
    img: "/img3.jpg",
  },
  {
    title: "Aether DB",
    category: "Interface Design",
    img: "/img4.jpg",
  },
  {
    title: "Nova Synth",
    category: "Brand Identity",
    img: "/img1.jpg",
  },
  {
    title: "Chronos Wear",
    category: "Interaction Design",
    img: "/img2.jpg",
  },
];

const FeaturedWork = () => {
  return (
    <section className="bg-[#0B0F14] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Work</h2>
          <p className="text-gray-400 mt-2 max-w-md">
            Explore our latest collection of premium digital products, immersive
            3D experiences, and bold brand identities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>

              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-300">{item.category}</p>
                </div>

                {/* Arrow Button */}
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500 text-white">
                  ↗
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
