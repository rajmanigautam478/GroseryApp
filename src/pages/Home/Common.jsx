import React from 'react'
import grosery from '../../assets/grocery.png'

const Common = () => {
  return (
   <>
   
   <section className="w-full bg-white py-16">
  <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-10">

    {/* LEFT CONTENT */}
    <div className="flex-1 space-y-6">

      {/* TOP P-TAG BOX */}
      <p className="bg-orange-500 text-white inline-block px-5 py-2 rounded-full text-lg font-semibold border border-orange-600">
        Expert Best Quantity
      </p>

      {/* HEADING */}
      <h1 className="text-6xl font-bold leading-tight text-black">
        Tasty Organic <br />
        <span className="text-orange-500">Fruit</span> &{" "}
        <span className="text-orange-500">Veggies</span> <br />
        In Your City
      </h1>

      {/* SUB TEXT */}
      <p className="text-gray-700 text-lg">
        Bred for a high content of beneficial substances. Our products are <br />
        all fresh and healthy.
      </p>

      {/* BUTTON */}
      <button className="bg-orange-500 text-white px-10 py-3 rounded-full text-lg font-semibold hover:bg-orange-600 transition">
        Shop Now
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="flex-1 flex justify-center">
      <img
        src={grosery}
        alt="grocery"
        className="w-[480px] drop-shadow-xl"
      />
    </div>

  </div>
</section>
   </>
  )
}

export default Common