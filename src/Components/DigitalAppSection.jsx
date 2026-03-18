import React from "react";
import messagephone from "../assets/Messagephone.png"; 

const DigitalAppSection = () => {
  return (
    <section className="bg-black py-20">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8 overflow-visible">
        
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug">
            <span className="block">Smart, Scalable</span>
            <span className="block">
              Digital{" "}
              <span className="inline-block px-3 py-1 rounded-full border-2 border-purple-500">
                Application
              </span>
            </span>
          </h3>
          
          <p className="text-gray-600 text-sm md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </div>

        <div className="md:w-1/2 relative flex justify-center md:justify-end">
          <div className="relative -mt-12 md:-mt-16 -mb-20 md:-mb-24">
            <img 
              src={messagephone} 
              alt="messagephone" 
              className="w-64 md:w-96 lg:w-[500px] rounded-xl shadow-xl transform hover:scale-105 transition duration-500" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default DigitalAppSection;