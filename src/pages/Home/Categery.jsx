import React from 'react'
import meat from '../../assets/meat-and-seafood.png'
import dairy from '../../assets/dairy-and-eggs.png'
import fruit from '../../assets/pineapple.png'

const data = [
  {
    img: fruit,
    heading: "Fruit and Veggies",
    para: "Fresh organic products sourced daily from local farms. Explore a wide range of vegetables.",
    btn: "See All"
  },
  {
    img: dairy,
    heading: "Dairy and Eggs",
    para: "Fresh dairy essentials sourced daily. Enjoy milk, cheese, butter, and quality eggs.",
    btn: "See All"
  },
  {
    img: meat,
    heading: "Meat and Fish",
    para: "Fresh meat and seafood sourced daily. Discover quality cuts and fresh fish.",
    btn: "See All"
  }
]

const Categery = () => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-14">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold">
            <span className="text-orange-500">Shop</span> by Category
          </h1>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-xl border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-2xl transition min-h-[350px]"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.heading}
                className="w-28 mb-5"
              />

              {/* Heading */}
              <h2 className="text-2xl font-bold mb-3">
                <span className="text-orange-500">{item.heading.split(" ")[0]}</span>{" "}
                {item.heading.split(" ").slice(1).join(" ")}
              </h2>

              {/* Paragraph */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                {item.para}
              </p>

              {/* Button — always bottom */}
              <button className="bg-orange-500 text-white px-8 py-2 rounded-full font-medium hover:bg-orange-600 transition mt-auto">
                {item.btn}
              </button>
            </div>
          ))}

        </div>

      </section>
    </>
  )
}

export default Categery
