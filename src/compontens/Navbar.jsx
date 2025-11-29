import React from "react";
import { AiFillLike } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";
import { IoSearchCircleOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="w-full bg-white shadow-sm py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

          {/* Logo */}
          <Link to="/" className="text-3xl font-bold">
            <span className="text-black">Gr</span>
            <span className="text-orange-500">O</span>
            <span className="text-black">cify</span>
          </Link>

          {/* Nav Links */}
          <ul className="flex gap-8 text-lg font-semibold text-gray-800">
            <li>
              <Link to="/" className="hover:text-orange-500">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-orange-500">About</Link>
            </li>
            <li>
              <Link to="/process" className="hover:text-orange-500">Process</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-orange-500">Contact</Link>
            </li>
          </ul>

          {/* Search + Icons */}
          <div className="flex items-center gap-5">

            {/* Search box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="border-2 border-orange-500 rounded-full py-2 px-4 pr-10 outline-none"
              />
              <IoSearchCircleOutline
                size={28}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-orange-500 cursor-pointer"
              />
            </div>

            {/* Like icon */}
            <AiFillLike
              size={28}
              className="text-gray-800 cursor-pointer hover:text-orange-500"
            />

            {/* Cart icon */}
            <FaShoppingCart
              size={28}
              className="text-gray-800 cursor-pointer hover:text-orange-500"
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default Navbar;
