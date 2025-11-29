import React from 'react'
import photo from '../../assets/basket-full-vegetables.png'
import { TbHandLoveYou } from "react-icons/tb";

const Value = () => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">

        {/* HEADING */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold">
            <span className="text-orange-500">Our</span> Value
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center">

          {/* LEFT SIDE CONTENT */}
          <div className="text-right md:pr-10">

            {/* ITEM 1 */}
            <div className="flex items-center justify-end gap-4 mb-12">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Trust</h2>
                <p className="text-gray-600 text-sm">
                  It is a long-established fact that a reader will be distracted.
                </p>
              </div>
              <div className="bg-orange-500 rounded-full p-3 shadow-md">
                <TbHandLoveYou className="text-black text-2xl" />
              </div>
            </div>

            {/* ITEM 2 */}
            <div className="flex items-center justify-end gap-4 mb-12">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Always Fresh</h2>
                <p className="text-gray-600 text-sm">
                  Freshness guaranteed with top-quality products every day.
                </p>
              </div>
              <div className="bg-orange-500 rounded-full p-3 shadow-md">
                <TbHandLoveYou className="text-black text-2xl" />
              </div>
            </div>

          </div>

          {/* CENTER IMAGE */}
          <div className="flex justify-center">
            <img src={photo} alt="photo" className="w-72 md:w-80 drop-shadow-lg" />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="md:pl-10">

            {/* ITEM 3 */}
            <div className="flex items-center justify-start gap-4 mb-12">
              <div className="bg-orange-500 rounded-full p-3 shadow-md">
                <TbHandLoveYou className="text-black text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Food Safety</h2>
                <p className="text-gray-600 text-sm">
                  We ensure hygiene and safety in every step of food handling.
                </p>
              </div>
            </div>

            {/* ITEM 4 */}
            <div className="flex items-center justify-start gap-4 mb-12">
              <div className="bg-orange-500 rounded-full p-3 shadow-md">
                <TbHandLoveYou className="text-black text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">100% Original</h2>
                <p className="text-gray-600 text-sm">
                  Always genuine and organic products from trusted farms.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default Value
