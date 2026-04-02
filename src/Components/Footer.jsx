import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0B0F14] text-gray-400 px-8 py-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side */}
        <div className="flex flex-col items-center md:items-start gap-2">
          {/* Logo */}
          <div className="flex items-center gap-2 text-white">
            <div className="bg-purple-500 w-7 h-7 border rounded-md flex items-center justify-center">
              △
            </div>
            <span className="font-semibold text-lg">NEXUS</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © 2026 Nexus Creative Agency. All rights reserved.
          </p>
        </div>

        {/* Right Side Links */}
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-white transition">
            Twitter
          </a>
          <a href="#" className="hover:text-white transition">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition">
            Dribbble
          </a>
          <a href="#" className="hover:text-white transition">
            Behance
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
