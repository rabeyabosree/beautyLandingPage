import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  { id: 1, name: "Sara Khan", feedback: "Amazing products! My skin feels so soft and radiant." },
  { id: 2, name: "Nadia Rahman", feedback: "I love their organic face cream. Highly recommend!" },
  { id: 3, name: "Ayesha Rahman", feedback: "The best beauty products I've ever used! Highly recommend to everyone." },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 md:px-20 bg-pink-50 relative">
      {/* Optional decorative background */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-pink-200 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-300 rounded-full opacity-30 blur-3xl"></div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-pink-700">
        What Our Customers Say
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-8 rounded-3xl shadow-2xl relative hover:scale-105 transform transition duration-500"
          >
            <FaQuoteLeft className="text-pink-300 text-3xl mb-4" />
            <p className="text-pink-600 text-base md:text-lg italic mb-4">
              "{t.feedback}"
            </p>
            <h4 className="font-bold text-pink-800 text-lg">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
