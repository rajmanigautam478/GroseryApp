import React from "react";
import { FaRegClipboard, FaCogs, FaRocket, FaSmile } from "react-icons/fa";

const Process = () => {
  const steps = [
    {
      icon: <FaRegClipboard className="text-orange-500 w-10 h-10 mb-2" />,
      title: "Step 1: Planning",
      description: "We understand your requirements and plan the perfect solution."
    },
    {
      icon: <FaCogs className="text-orange-500 w-10 h-10 mb-2" />,
      title: "Step 2: Development",
      description: "Our team implements the plan with cutting-edge technology."
    },
    {
      icon: <FaRocket className="text-orange-500 w-10 h-10 mb-2" />,
      title: "Step 3: Launch",
      description: "We deploy the project ensuring everything runs smoothly."
    },
    {
      icon: <FaSmile className="text-orange-500 w-10 h-10 mb-2" />,
      title: "Step 4: Support",
      description: "We provide continuous support and updates for your success."
    }
  ];

  return (
    <section className="py-16 px-4 bg-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black">Our Process</h2>
          <p className="text-gray-700 mt-2">
            A simple 4-step process to get your project from idea to success.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all text-center">
              {step.icon}
              <h4 className="font-semibold mb-2">{step.title}</h4>
              <p className="text-gray-500 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
