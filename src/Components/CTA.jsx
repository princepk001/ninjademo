import React from "react";

const CTA = () => {
  return (
    <section className="bg-black py-20 px-6">
      
      <div className="max-w-4xl mx-auto bg-white rounded-3xl py-16 px-6 text-center shadow-lg">
        
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Ready to take your
        </h2>
        <h2 className="text-3xl md:text-4xl font-bold text-black mt-2">
          Brand to the next level ?
        </h2>

        <p className="text-sm text-gray-600 mt-4 mb-4">
          Let's collaborate to create digital solutions that drive growth,<br />
          elevate your brand, and deliver measurable results.
        </p>

        <button className="mt-2 px-6 py-3 bg-black text-white rounded-full 
                           hover:scale-105 transition">
          Download App
        </button>

      </div>

    </section>
  );
};

export default CTA;