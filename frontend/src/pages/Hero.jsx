import React from "react";
import img from '../assets/beautymodel-removebg-preview.png';

const Hero = () => {
  return (
    <section className="py-24 bg-pink-50">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-0 gap-10">
        
        {/* Left side text */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pink-700 leading-snug">
            Glow Naturally Every Day <br /> With Our Premium Beauty Products
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-pink-500 max-w-md mx-auto md:mx-0">
            At BeautyHub, we combine nature and science to bring you skincare and cosmetics that enhance your natural charm. Organic, cruelty-free, and tailored for all skin types.
          </p>

          {/* Feature badges */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4 justify-center md:justify-start flex-wrap">
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">Organic & Natural</span>
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">Cruelty-Free</span>
            <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full font-medium text-sm shadow">Premium Quality</span>
          </div>

          {/* CTA buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-pink-700 text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition transform duration-300">
              Shop Now
            </button>
            <button className="bg-white text-pink-700 px-8 py-3 rounded-full shadow hover:scale-105 transition transform duration-300 border border-pink-700">
              Learn More
            </button>
          </div>
        </div>

        {/* Right side image */}
        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <img 
            src={img} 
            alt="Beauty Model" 
            className="w-full max-w-xs sm:max-w-sm md:max-w-lg object-cover rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
