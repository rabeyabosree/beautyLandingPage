import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full  shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center p-6 md:px-20">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-pink-700 cursor-pointer">
          BeautyHub
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-pink-700 font-medium">
          <li className="hover:text-pink-500 transition cursor-pointer">Home</li>
          <li className="hover:text-pink-500 transition cursor-pointer">Products</li>
          <li className="hover:text-pink-500 transition cursor-pointer">About</li>
          <li className="hover:text-pink-500 transition cursor-pointer">Contact</li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} className="text-pink-700" /> : <FaBars size={24} className="text-pink-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center gap-6 bg-pink-50 py-6 shadow-md">
          <li className="hover:text-pink-500 transition cursor-pointer">Home</li>
          <li className="hover:text-pink-500 transition cursor-pointer">Products</li>
          <li className="hover:text-pink-500 transition cursor-pointer">About</li>
          <li className="hover:text-pink-500 transition cursor-pointer">Contact</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
