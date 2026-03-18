import React from "react";

const SpecialOffer = () => {
  return (
    <section className="bg-black py-16 md:py-20 px-4 md:px-6">
      
      <div className="max-w-6xl mx-auto 
                      grid grid-cols-1 
                      md:grid-cols-[60%_40%] 
                      lg:grid-cols-[75%_25%] 
                      items-center gap-8 md:gap-10">
        
        <div className="text-white text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                         font-medium leading-tight md:leading-[1.05] tracking-tight">
            
            <span className="block">Where function meet</span>
            <span className="block">aesthetics</span>

          </h2>
        </div>

        <div className="w-full">
          <div className="bg-white rounded-xl p-4 sm:p-5 
                          w-full max-w-[200px] sm:max-w-[220px] 
                          text-center shadow-xl 
                          mx-auto md:ml-auto">
            
            <p className="text-xs text-gray-500">Special Offer</p>
            
            <h3 className="mt-1 text-base sm:text-lg font-semibold text-black">
              Save upto 30% on
            </h3>
            
            <p className="text-gray-600 text-xs mt-1">
              All Invest
            </p>

            <button className="mt-3 px-4 py-1.5 text-xs sm:text-sm 
                               bg-black text-white rounded-full 
                               hover:scale-105 transition">
              Learn More
            </button>

          </div>
        </div>

      </div>

    </section>
  );
};

export default SpecialOffer;