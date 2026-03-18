import React from "react";
import Mxplayer from "../assets/Mxplayer.png";
import Millionetag from "../assets/Millionetag.png";
import Wallpaper from "../assets/Wallpaper.png";

const ThreeColumnSection = () => {
  return (
    <section className="bg-black py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6">
        
        <div className="grid grid-cols-2 items-center gap-6">
          
          <div className="text-center md:text-left">
            <img 
              src={Mxplayer} 
              alt="Mxplayer" 
              className="w-20 md:w-24 mb-4 mx-auto md:mx-0" 
            />
            
            <p className="text-gray-400 text-[11px] md:text-xs leading-snug">
              Highlight the foundation <br />
              of trust and the company's <br />
              dedication to caring for their <br />
              customer insurance needs
            </p>
          </div>

          <div className="flex justify-center">
            <img 
              src={Millionetag} 
              alt="Millionetag" 
              className="w-28 md:w-36 object-contain"
            />
          </div>

        </div>

        <div className="flex justify-center md:justify-end">
          <img 
            src={Wallpaper} 
            alt="Wallpaper" 
            className="w-full max-w-[650px] lg:max-w-[750px] object-contain rounded-xl shadow-2xl transition duration-500 hover:scale-105"
          />
        </div>

      </div>
    </section>
  );
};

export default ThreeColumnSection;