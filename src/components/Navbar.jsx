import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Top Navbar Section */}
      <div className="w-full backdrop-blur-md bg-black/30 flex justify-between items-center font-semibold p-3 rounded-2xl shadow-md">
        {/* Navigation Arrows */}
        <div className="flex items-center gap-2">
          <img
            onClick={() => navigate(-1)}
            className="w-8 bg-black p-2 rounded-2xl cursor-pointer hover:rotate-12 hover:bg-gray-800 transition-all duration-300"
            src={assets.arrow_left}
            alt=""
          />
          <img
            onClick={() => navigate(1)}
            className="w-8 bg-black p-2 rounded-2xl cursor-pointer hover:-rotate-12 hover:bg-gray-800 transition-all duration-300"
            src={assets.arrow_right}
            alt=""
          />
        </div>


        {/* Right Side Buttons */}
        <div className="flex items-center gap-4">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer hover:scale-105 transition-all duration-300">
            Explore Premium
          </p>
          <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer hover:bg-gray-800 transition-all duration-300">
            Install App
          </p>
          <p className="bg-gradient-to-r from-purple-500 to-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-lg hover:scale-110 transition-all duration-300">
            A
          </p>
        </div>
      </div>

      {/* Category Section */}
      <div className="flex items-center gap-3 mt-4">
        <p className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-2xl cursor-pointer shadow-md hover:scale-105 transition-all duration-300">
          All
        </p>
        <p className="bg-gray-800 text-gray-300 px-4 py-1 rounded-2xl cursor-pointer hover:bg-gray-700 hover:text-white transition-all duration-300">
          Music
        </p>
        <p className="bg-gray-800 text-gray-300 px-4 py-1 rounded-2xl cursor-pointer hover:bg-gray-700 hover:text-white transition-all duration-300">
          Podcasts
        </p>
      </div>
    </>
  );
};

export default Navbar;
