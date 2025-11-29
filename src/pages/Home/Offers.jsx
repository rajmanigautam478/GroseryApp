import React from "react";
import freshfruit from "../../assets/fresh-fruits.png";

const Offers = () => {
  return (
    <>
      <section className="h-[50vh] w-full bg-gray-100 relative flex items-center px-20 rounded-xl overflow-hidden shadow-md">

        {/* BIGGER ROTATED 20% OFF */}
        <div className="transform -rotate-90 absolute left-10 top-1/2 -translate-y-1/2">
          <p className="text-orange-600 font-extrabold text-5xl tracking-widest">
            20% OFF
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-lg ml-52"> {/* 👈 yaha gap badaya */}
          <h1 className="text-5xl font-bold text-gray-900 leading-snug">
            First Order <br /> Discount
          </h1>

          <p className="text-gray-700 mt-3 text-base leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
            ut ex minima eaque facere sunt atque. Praesentium, error tempore
            deleniti sint aliquid.
          </p>

          <button className="bg-orange-500 text-white px-7 py-3 rounded-lg mt-5 font-semibold shadow-md">
            Get a discount
          </button>
        </div>

        {/* IMAGE RIGHT CORNER */}
        <img
          src={freshfruit}
          alt="freshfruit"
          className="absolute right-0 bottom-0 h-full object-contain"
        />
      </section>
    </>
  );
};

export default Offers;
