import React from "react";

export default function OurProcess() {
  const steps = [
    {
      id: 1,
      title: "Sourcing",
      desc: "It is a long established fact that a reader",
      icon: "🍃",
    },
    {
      id: 2,
      title: "Manufacturing",
      desc: "It is a long established fact that a reader",
      icon: "🏭",
    },
    {
      id: 3,
      title: "Quality Control",
      desc: "It is a long established fact that a reader",
      icon: "🎖️",
    },
    {
      id: 4,
      title: "Logistics",
      desc: "It is a long established fact that a reader",
      icon: "🚚",
    },
  ];

  return (
    <div className="w-full px-6 py-16">
      
      <h1 className="text-4xl font-bold text-center mb-16">
       <span className="text-orange-500"> Our Product</span>  Chain
      </h1>

      <div className="grid grid-cols-2 gap-y-20 gap-x-20 place-items-center">

        {steps.map((step) => (
          <div key={step.id} className="text-center relative">
            
            {/* Number Circle */}
            <div className="flex justify-center">
              <div className="w-20 h-20 flex items-center justify-center 
              text-3xl font-bold border-4 border-dotted rounded-full">
                {step.id}
              </div>
            </div>

            {/* Icon + Title + Description */}
            <div className="flex items-start gap-4 mt-4">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-2xl">
                {step.icon}
              </div>

              <div className="text-left">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
