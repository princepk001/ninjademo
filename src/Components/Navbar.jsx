import React, { useState } from "react";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white sticky top-0 z-50">
      
      <div
        className="text-lg md:text-xl font-medium px-4 py-1.5 border border-white/20 rounded-full cursor-pointer 
                   hover:bg-white hover:text-black hover:scale-105 transition duration-300"
      >
        Website
      </div>

      <ul className="hidden md:flex gap-6 text-gray-300">
        <li className="hover:text-white cursor-pointer transition">Features</li>
        <li className="hover:text-white cursor-pointer transition">Rewards</li>
        <li className="hover:text-white cursor-pointer transition">Security</li>
        <li className="hover:text-white cursor-pointer transition">Support</li>
        <li className="hover:text-white cursor-pointer transition">Contact Us</li>
      </ul>

      <div className="flex items-center gap-4">
        
        <button
          className="hidden md:block border border-white/30 px-4 py-2 rounded-full 
                     hover:bg-white hover:text-black hover:scale-105 transition duration-300"
        >
          Download App
        </button>

        <div
          className="md:hidden cursor-pointer text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </div>

      {open && <MobileMenu />}
    </nav>
  );
};

export default Navbar;