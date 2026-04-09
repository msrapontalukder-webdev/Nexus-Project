import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="opacity-90 w-full px-8 py-4 bg-gray-900 text-white fixed top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <div className="w-8 h-8 flex items-center justify-center border rounded-md bg-fuchsia-500">
            △
          </div>
          <span className="font-semibold text-lg">NEXUS</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
          <li
            onClick={() => scrollTo("home")}
            className="hover:text-white cursor-pointer"
          >
            Home
          </li>
          <li
            onClick={() => scrollTo("services")}
            className="hover:text-white cursor-pointer"
          >
            Services
          </li>
          <li
            onClick={() => scrollTo("work")}
            className="hover:text-white cursor-pointer"
          >
            Work
          </li>
          <li
            onClick={() => scrollTo("studio")}
            className="hover:text-white cursor-pointer"
          >
            Studio
          </li>
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm text-gray-300 hover:text-white">
            Login
          </button>

          <button className="bg-purple-500 hover:bg-gray-600 text-sm px-4 py-2 rounded-lg">
            Let’s Talk
          </button>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-gray-300 text-sm bg-gray-800 p-4 rounded-lg">
          <p onClick={() => scrollTo("home")} className="cursor-pointer">
            Home
          </p>
          <p onClick={() => scrollTo("services")} className="cursor-pointer">
            Services
          </p>
          <p onClick={() => scrollTo("work")} className="cursor-pointer">
            Work
          </p>
          <p onClick={() => scrollTo("studio")} className="cursor-pointer">
            Studio
          </p>

          <button className="text-left">Login</button>
          <button className="bg-purple-500 px-4 py-2 rounded-lg">
            Let’s Talk
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
