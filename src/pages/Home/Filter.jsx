import React, { useState } from "react";
import products from "../../Products/Product";

const Product = () => {
  const [category, setCategory] = useState("all");
  const [qty, setQty] = useState({});

  const getFilteredProducts = () => {
    if (category === "all") {
      return [
        ...products.fruits,
        ...products.vegetables,
        ...products.dairy,
        ...products.seafood,
      ].slice(0, 12); // 3 rows x 4 cards
    }
    return products[category].slice(0, 12);
  };

  const filtered = getFilteredProducts();

  const increaseQty = (index) => {
    setQty((prev) => ({ ...prev, [index]: (prev[index] || 0) + 1 }));
  };

  const decreaseQty = (index) => {
    setQty((prev) => ({
      ...prev,
      [index]: prev[index] > 0 ? prev[index] - 1 : 0,
    }));
  };

  return (
    <section className="py-10 px-4 max-w-7xl mx-auto">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-8">
        <span className="text-orange-500">Our</span> Product
      </h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {["all", "fruits", "vegetables", "dairy", "seafood"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium transition-all 
              ${
                category === cat
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-orange-400 hover:text-white"
              }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((item, index) => (
          <div
            key={index}
            className="w-full bg-white shadow-lg hover:shadow-xl transition-all rounded-2xl p-4 flex flex-col items-center"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-32 h-32 object-cover rounded-xl mb-3 transition-transform hover:scale-105"
            />

            <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>

            <p className="text-lg font-bold text-orange-600 mt-1">₹{item.price}</p>

            {/* Quantity buttons */}
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={() => decreaseQty(index)}
                className="bg-gray-200 px-3 py-1 rounded-full text-lg font-bold hover:bg-gray-300"
              >
                -
              </button>

              <span className="text-lg font-bold">{qty[index] || 0}</span>

              <button
                onClick={() => increaseQty(index)}
                className="bg-gray-200 px-3 py-1 rounded-full text-lg font-bold hover:bg-gray-300"
              >
                +
              </button>
            </div>

            {/* Shop Button */}
            <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-full hover:bg-orange-600 transition-all">
              Shop Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Product;
