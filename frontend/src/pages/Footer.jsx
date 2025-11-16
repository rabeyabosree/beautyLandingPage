import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-pink-50 text-pink-700 relative py-12">
      <div className="container mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Brand & Copyright */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2">BeautyHub</h3>
          <p className="text-pink-600">&copy; 2025 All rights reserved.</p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-pink-700 font-medium text-center md:text-left">
          <a href="#products" className="hover:text-pink-900 transition">Products</a>
          <a href="#about" className="hover:text-pink-900 transition">About Us</a>
          <a href="#testimonials" className="hover:text-pink-900 transition">Testimonials</a>
          <a href="#contact" className="hover:text-pink-900 transition">Contact</a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 justify-center md:justify-end">
          <a href="#" className="bg-pink-700 text-white p-3 rounded-full hover:bg-pink-800 transition">
            <FaFacebookF />
          </a>
          <a href="#" className="bg-pink-700 text-white p-3 rounded-full hover:bg-pink-800 transition">
            <FaInstagram />
          </a>
          <a href="#" className="bg-pink-700 text-white p-3 rounded-full hover:bg-pink-800 transition">
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-10 text-center px-6 md:px-20">
        <p className="mb-4 font-medium text-pink-700">Subscribe to our newsletter</p>
        <div className="flex flex-col sm:flex-row justify-center gap-2 flex-wrap">
          <input 
            type="email" 
            placeholder="Your email" 
            className="px-4 py-2 rounded-full sm:rounded-l-full sm:rounded-r-none border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 flex-1"
          />
          <button className="bg-pink-700 text-white px-6 py-2 rounded-full sm:rounded-l-none sm:rounded-r-full hover:bg-pink-800 transition mt-2 sm:mt-0">
            Subscribe
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
