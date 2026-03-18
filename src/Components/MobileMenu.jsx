import React from "react";

const MobileMenu = () => {
  return (
    <div className="absolute top-16 left-0 w-full bg-black text-white flex flex-col items-center gap-6 py-6">
      <p>Features</p>
      <p>Rewards</p>
      <p>Security</p>
      <p>Support</p>
      <button className="border px-4 py-2 rounded-full">
        Download App
      </button>
    </div>
  );
};

export default MobileMenu;