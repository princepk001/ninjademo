import React from "react";
import phoneImg from "../assets/Phone.jpg";

const Hero = () => {
  return (
    <section className="bg-black text-white px-6 py-16 overflow-hidden">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="max-w-xl">
          
          <h1 className="font-bold leading-[1.1] tracking-tight text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
            Take Control of Your Credit.
          </h1>

          <h1 className="font-bold leading-[1.1] tracking-tight mt-2 text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
            Get Rewarded For It.
          </h1>
          <p className="text-gray-400 mt-4 text-sm md:text-base max-w-md">
            Track your credit cards, pay bills on time and unlock exclusive 
            rewards designed for financially responsible users.
          </p>

          <p className="text-gray-500 mt-3 text-xs md:text-sm max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Quisquam, voluptatibus. Lorem ipsum dolor sit amet.
          </p>

          <button className="mt-6 border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300">
            See how it works
          </button>
        </div>

        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <img
            src={phoneImg}
            alt="phone"
            className="w-60 sm:w-64 md:w-80 lg:w-96 drop-shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105 transition duration-300"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;