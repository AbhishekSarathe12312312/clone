import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-[25%] h-full p-4 flex-col gap-3 text-white hidden lg:flex bg-gradient-to-b from-[#121212] to-[#000000] shadow-lg transition-all duration-500">
      {/* Top Section */}
      <div className="bg-[#181818] h-[15%] rounded-2xl flex flex-col justify-around shadow-md hover:shadow-xl transition-all duration-300">
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 pl-6 cursor-pointer group"
        >
          <img
            className="w-6 transition-transform group-hover:scale-110"
            src={assets.home_icon}
            alt="home"
          />
          <p className="font-semibold text-lg group-hover:text-green-400 transition-colors">
            Home
          </p>
        </div>

        <div className="flex items-center gap-3 pl-6 cursor-pointer group">
          <img
            className="w-6 transition-transform group-hover:scale-110"
            src={assets.search_icon}
            alt="search"
          />
          <p className="font-semibold text-lg group-hover:text-green-400 transition-colors">
            Search
          </p>
        </div>
      </div>

      {/* Library Section */}
      <div className="bg-[#181818] h-[85%] rounded-2xl overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center gap-3">
            <img className="w-8" src={assets.stack_icon} alt="library" />
            <p className="font-semibold text-lg">Your Library</p>
          </div>
          <div className="flex items-center gap-3">
            <img
              className="w-5 cursor-pointer hover:rotate-90 transition-transform"
              src={assets.arrow_icon}
              alt="arrow"
            />
            <img
              className="w-5 cursor-pointer hover:scale-110 transition-transform"
              src={assets.plus_icon}
              alt="plus"
            />
          </div>
        </div>

        {/* Playlist Section */}
        <div className="p-4 bg-[#242424] m-3 rounded-2xl font-semibold flex flex-col items-start justify-start gap-1 pl-4 hover:bg-[#2e2e2e] transition-all">
          <h1 className="text-[17px] font-bold">Create your first playlist</h1>
          <p className="font-light text-sm text-gray-300">
            It's easy, we’ll help you
          </p>
          <button className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 hover:bg-green-400 hover:text-white transition-all">
            Create Playlist
          </button>
        </div>

        {/* Podcast Section */}
        <div className="p-4 bg-[#242424] m-3 rounded-2xl font-semibold flex flex-col items-start justify-start gap-1 pl-4 hover:bg-[#2e2e2e] transition-all">
          <h1 className="text-[17px] font-bold">Find podcasts to follow</h1>
          <p className="font-light text-sm text-gray-300">
            We'll keep you updated on new episodes
          </p>
          <button className="px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4 hover:bg-green-400 hover:text-white transition-all">
            Browse Podcasts
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
