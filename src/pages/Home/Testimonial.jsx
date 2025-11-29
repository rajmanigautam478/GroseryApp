import React from 'react';
import { Star } from 'lucide-react'; 

const data = [
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Priya Sharma",
    "profession": "Digital Marketer",
    "rating": 5,
    "review": "Bohot badhiya service hai bhai! 15 din mein hi website top pe aa gayi. Team bahut cooperative hai."
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Rohan Kapoor",
    "profession": "Gym Owner",
    "rating": 5,
    "review": "New website ke baad inquiries 3x ho gayi! Design ekdum clean aur premium lagta hai. Paisa vasool 100%"
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Ayesha Khan",
    "profession": "Fashion Boutique Owner",
    "rating": 5,
    "review": "Sabse best baat – payment ke baad bhi support milta hai. 6 mahine se regularly help kar rahe hain."
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Vikram Singh",
    "profession": "Real Estate Agent",
    "rating": 4,
    "review": "Kaam achha hai, thoda time laga delivery mein lekin final result zabardast hai. Satisfied!"
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Neha Gupta",
    "profession": "Online Coach",
    "rating": 5,
    "review": "Mera course selling portal banaya – ab automated payment aur certificates jaate hain. Life easy ho gayi!"
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Arjun Patel",
    "profession": "Restaurateur",
    "rating": 5,
    "review": "Online ordering system lagwaya, ab Zomato-Swiggy ke alawa direct orders bhi aa rahe hain. Profit badh gaya!"
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Dr. Sneha Malhotra",
    "profession": "Dermatologist",
    "rating": 5,
    "review": "Professional website bani hai, patients ab Google se direct appointment book kar lete hain. Highly recommended!"
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Karan Mehra",
    "profession": "CA & Tax Consultant",
    "rating": 5,
    "review": "Pura branding – logo, website, visiting card sab ek hi jagah banwaya. Ekdum premium look aaya."
  },
  {
    "img": "https://img.freepik.com/free-photo/designer-working-3d-model_23-2149371896.jpg?semt=ais_hybrid&w=740&q=80",
    "name": "Riya Verma",
    "profession": "Interior Designer",
    "rating": 5,
    "review": "Portfolio website itna sundar bana hai ki clients khud message karte hain. Thank you so much team!"
  },
  
];

const Testimonial = () => {
  // Function to render stars
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
          Our Customers Are Saying
        </h2>

        {/* Desktop: Grid | Mobile: Horizontal Scroll */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-indigo-100"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.profession}</p>
                </div>
              </div>

              <div className="flex mb-4">{renderStars(item.rating)}</div>

              <p className="text-gray-700 leading-relaxed">"{item.review}"</p>
            </div>
          ))}
        </div>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-6 px-2" style={{ width: 'max-content' }}>
            {data.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 min-w-[85vw] sm:min-w-[70vw]"
              >
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.profession}</p>
                  </div>
                </div>

                <div className="flex mb-3">{renderStars(item.rating)}</div>

                <p className="text-gray-700 text-sm leading-relaxed">"{item.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Optional: Hide scrollbar but keep functionality */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Testimonial;