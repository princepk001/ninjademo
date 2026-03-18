
import React from "react";
import people from "../assets/People.jpg"; 

const CardsSection = () => {
  return (
    <section className="bg-black px-6 py-16">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-10 text-white 
                        bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 
                        flex flex-col justify-between min-h-[300px]">

          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">
              Lorem ipsum dolor sit amet
            </h2>

            <p className="mt-3 text-sm text-white/80 max-w-sm">
              Lorem ipsum dolor sit amet consectetur. Aenean pharetra faucibus odio ipsum fringilla.
              tellus in in rhoncus sapien lacus est sed et. sit feugiat proin mi at nunc eu enim.
              tortor dolor nibh facilici pretium elit.
            </p>
          </div>

        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl 
                        flex flex-col justify-between min-h-[300px]">
          
          <div>
            
            <img
              src={people}
              alt="people"
              className="w-32 md:w-100 mb-8 object-contain rounded-xl"
            />

            <h2 className="text-2xl md:text-3xl font-semibold text-black leading-tight">
              <span className="block">Globally</span>
              <span className="block">Recognized</span>
              <span className="block">AI Innovation</span>
            </h2>

            <p className="mt-3 text-gray-500 text-sm max-w-sm">
              Our cutting-edge AI solutions are proven and trusted by over 
              50,000 users worldwide.
            </p>
          </div>

          <button className="mt-6 w-fit px-6 py-3 bg-black text-white rounded-full 
                             hover:opacity-80 transition">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
};

export default CardsSection;