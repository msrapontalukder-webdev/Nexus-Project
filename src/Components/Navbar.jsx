import React from "react";

const Navbar = () => {
  return (
    <nav className=" opacity-80 w-full flex items-center  text-center justify-between px-8 py-4 bg-gray-900 text-white">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 flex items-center justify-center border rounded-md bg-fuchsia-500">
          △
        </div>
        <span className="font-semibold text-lg gap-2">NEXUS</span>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        <li className="hover:text-white cursor-pointer">Work</li>
        <li className="hover:text-white cursor-pointer">Services</li>
        <li className="hover:text-white cursor-pointer">Studio</li>
        <li className="hover:text-white cursor-pointer">Insights</li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button className="text-sm text-gray-300 hover:text-white">
          Login
        </button>

        <button className="bg-purple-500 hover:bg-gray-600 text-sm px-4 py-2 rounded-lg">
          Let’s Talk
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
