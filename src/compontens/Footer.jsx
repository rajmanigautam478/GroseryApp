
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* LOGO & INFO */}
        <div>
          <h1 className="text-2xl font-bold">
            Gr<span className="text-orange-500">O</span>cify
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Bred for a high content of beneficial substances.<br />
            Our products are all fresh and healthy.
          </p>
          <p className="text-gray-500 text-xs mt-4">2025 © All Rights Reserved</p>
        </div>

        {/* COMPANY */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Company</h2>
          <ul className="text-gray-600 space-y-1 text-sm">
            <li className="cursor-pointer hover:text-orange-500">About</li>
            <li className="cursor-pointer hover:text-orange-500">FAQ'S</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Support</h2>
          <ul className="text-gray-600 space-y-1 text-sm">
            <li className="cursor-pointer hover:text-orange-500">Support Center</li>
            <li className="cursor-pointer hover:text-orange-500">Feedback</li>
            <li className="cursor-pointer hover:text-orange-500">Contact Us</li>
          </ul>
        </div>

        {/* STAY CONNECTED */}
        <div>
          <h2 className="font-semibold text-gray-800 mb-3">Stay Connected</h2>
          <p className="text-gray-600 text-sm mb-2">
            Questions or Feedback? <br /> We'd love to hear from you.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-3 py-2 border border-gray-300 rounded-l-md outline-none"
            />
            <button className="bg-orange-500 px-4 rounded-r-md text-white font-semibold hover:bg-orange-600 transition">
              &gt;
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
