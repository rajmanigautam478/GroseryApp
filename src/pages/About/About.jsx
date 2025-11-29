import React from "react";
import { FaUsers, FaLightbulb, FaRocket } from "react-icons/fa";

const About = () => {
  return (
    <section className="py-16 px-4 bg-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black">About Us</h2>
          <p className="text-gray-700 mt-2">
            Learn more about our mission, vision, and values.
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Image or Illustration */}
          <div className="lg:w-1/2">
            <img
              src="https://i.pinimg.com/736x/4d/d8/ca/4dd8ca16d3aab895358b944024e92a08.jpg"
              alt="About Us"
              className="rounded-2xl shadow-lg h-100 w-70"
            />
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 space-y-8">
            <h3 className="text-2xl font-bold text-black">Who We Are</h3>
            <p className="text-gray-700">
              We are a passionate team dedicated to providing the best services
              to our customers. Our goal is to innovate, inspire, and deliver
              excellence in everything we do.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all text-center">
                <FaUsers className="text-orange-500 w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Teamwork</h4>
                <p className="text-gray-500 text-sm">
                  Collaboration is at the heart of our success.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all text-center">
                <FaLightbulb className="text-orange-500 w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Innovation</h4>
                <p className="text-gray-500 text-sm">
                  We constantly strive to bring new ideas to life.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all text-center">
                <FaRocket className="text-orange-500 w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Growth</h4>
                <p className="text-gray-500 text-sm">
                  Driving success for our clients and ourselves.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <button className="mt-4 bg-orange-500 text-white py-2 px-6 rounded-full hover:bg-orange-600 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
