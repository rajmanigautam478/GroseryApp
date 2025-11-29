import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaTwitter, FaInstagram, FaDiscord } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-16 px-4 bg-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black">Contact Us</h2>
          <p className="text-gray-700 mt-2">Any question or remarks? Just write us a message!</p>
        </div>

        {/* Main Container */}
        <div className="flex flex-col lg:flex-row bg-white shadow-lg rounded-2xl overflow-hidden">
          {/* Left Info Panel */}
          <div className="lg:w-1/3 bg-orange-500 text-white p-8 flex flex-col justify-between relative">
            <div>
              <h3 className="text-xl font-bold mb-2">Contact Information</h3>
              <p className="text-orange-100 mb-6">Say something to start a live chat!</p>

              <div className="flex items-center mb-4">
                <FaPhone className="mr-3" /> +1012 3456 789
              </div>
              <div className="flex items-center mb-4">
                <FaEnvelope className="mr-3" /> demo@gmail.com
              </div>
              <div className="flex items-start mb-6">
                <FaMapMarkerAlt className="mr-3 mt-1" /> 132 Dartmouth Street Boston, Massachusetts 02156 United States
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <FaTwitter className="w-6 h-6 cursor-pointer hover:text-orange-200" />
              <FaInstagram className="w-6 h-6 cursor-pointer hover:text-orange-200" />
              <FaDiscord className="w-6 h-6 cursor-pointer hover:text-orange-200" />
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:w-2/3 p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-1">First Name</label>
                  <input type="text" placeholder="John" className="w-full border-b border-gray-300 focus:outline-none py-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full border-b border-gray-300 focus:outline-none py-1" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-1">Email</label>
                  <input type="email" placeholder="demo@gmail.com" className="w-full border-b border-gray-300 focus:outline-none py-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Phone Number</label>
                  <input type="text" placeholder="+1 012 3456 789" className="w-full border-b border-gray-300 focus:outline-none py-1" />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold mb-2">Select Subject?</label>
                <div className="flex space-x-4">
                  {["General Inquiry", "Support", "Sales", "Other"].map((subject, idx) => (
                    <label key={idx} className="flex items-center space-x-2 text-gray-700">
                      <input type="radio" name="subject" className="form-radio text-orange-500" />
                      <span className="text-sm">{subject}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold mb-1">Message</label>
                <textarea placeholder="Write your message..." className="w-full border-b border-gray-300 focus:outline-none py-1 resize-none" rows={4}></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className="bg-orange-500 text-white py-2 px-6 rounded-full hover:bg-orange-600 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
