import React from "react";
import aboutImg from '../assets/aboutmodle.jpg'; // optional decorative image

const About = () => {
  return (
   <section className="py-24 px-6 md:px-20 relative overflow-hidden">
      {/* Optional decorative circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-200 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-300 rounded-full opacity-30 blur-3xl"></div>

      <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center">
          <img 
            src={aboutImg} 
            alt="About BeautyHub" 
            className="w-full max-w-md rounded-3xl shadow-2xl object-cover transform hover:scale-105 transition duration-500"
          />
        </div>

        {/* Right Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-pink-700 leading-snug">
            About BeautyHub
          </h2>
          <p className="text-pink-500 text-lg md:text-xl max-w-lg">
            At BeautyHub, we craft luxurious products that enhance natural beauty. All items are organic, cruelty-free, and designed to give your skin and hair the ultimate care.
          </p>

          {/* Feature Highlights */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4 justify-center md:justify-start">
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">
              Organic Ingredients
            </span>
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">
              Cruelty-Free
            </span>
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">
              Premium Quality
            </span>
          </div>

          {/* CTA Button */}
          <button className="mt-6 bg-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:bg-pink-800 hover:scale-105 transition transform duration-300">
            Explore Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;

