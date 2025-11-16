import React from "react";
import { products } from "../products";

const Products = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-pink-50">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14 text-pink-700">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:-translate-y-3 hover:scale-105 transition duration-500"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-72 object-cover"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-pink-700 text-white px-3 py-1 rounded-full text-sm font-semibold shadow">
                  New
                </span>
              )}
            </div>

            <div className="p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-pink-800 mb-2">{product.name}</h3>
                <p className="text-pink-500 mb-2 text-sm md:text-base">{product.description}</p>
                <p className="text-pink-600 font-bold text-lg">{product.price}</p>
              </div>
              <button className="mt-4 bg-pink-700 text-white px-6 py-2 rounded-full shadow-lg hover:bg-pink-800 hover:scale-105 transition transform duration-300">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
