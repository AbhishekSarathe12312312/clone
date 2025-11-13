import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const Player = () => {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
  } = useContext(PlayerContext);

  return (
    <div className="h-[10%] bg-gradient-to-r from-[#0f0f0f] via-[#1c1c1c] to-[#0f0f0f] backdrop-blur-md flex justify-between items-center text-white px-6 shadow-[0_0_10px_rgba(0,0,0,0.5)] border-t border-gray-700">
      {/* Track Info Section */}
      <div className="hidden lg:flex items-center gap-4 hover:scale-105 transition-all duration-300">
        <img className="w-12 rounded-md shadow-md" src={track.image} alt="" />
        <div>
          <p className="font-semibold text-sm">{track.name}</p>
          <p className="text-gray-400 text-xs">{track.desc.slice(0, 12)}</p>
        </div>
      </div>

      {/* Player Controls Section */}
      <div className="flex flex-col items-center gap-2 m-auto">
        <div className="flex gap-5 items-center">
          <img
            className="w-4 cursor-pointer hover:scale-110 transition-all duration-200"
            src={assets.shuffle_icon}
            alt="Shuffle"
          />
          <img
            onClick={previous}
            className="w-4 cursor-pointer hover:scale-110 transition-all duration-200"
            src={assets.prev_icon}
            alt="Previous"
          />
          {playStatus ? 
            <img
              onClick={pause}
              className="w-5 cursor-pointer hover:scale-110 transition-transform duration-2000"
              src={assets.pause_icon}
              alt="Pause"
            /> 
            : 
            <img
              onClick={play}
              className="w-5 cursor-pointer hover:scale-110 transition-transform duration-2000"
              src={assets.play_icon}
              alt="Play"
            />
          }
          <img
            onClick={next}
            className="w-4 cursor-pointer hover:scale-110 transition-all duration-200"
            src={assets.next_icon}
            alt="Next"
          />
          <img
            className="w-4 cursor-pointer hover:scale-110 transition-all duration-200"
            src={assets.loop_icon}
            alt="Loop"
          />
        </div>

        {/* Seek Bar */}
        <div className="flex items-center gap-4 w-full justify-center">
          <div>
            {/* Seek Bar */}
            <div className="flex items-center gap-4 w-full justify-center">
              <p className="text-xs text-gray-400">
                {time.currentTime.minute}:{time.currentTime.second}
              </p>

              <div
                ref={seekBg}
                onClick={seekSong}
                className="relative w-[60vw] max-w-[500px] h-2 bg-gray-700/60 rounded-full cursor-pointer group overflow-hidden"
              >
                {/* Background subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 opacity-50"></div>

                {/* Filled Progress Bar */}
                <div
                  ref={seekBar}
                  className="absolute top-0 left-0 h-2 w-0 bg-gradient-to-r from-green-400 via-emerald-500 to-green-700 rounded-full shadow-[0_0_8px_rgba(72,255,100,0.7)] transition-all duration-200"
                ></div>

                {/* Progress Thumb (movable dot) */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-1 h-1 bg-green-400 rounded-full shadow-[0_0_6px_rgba(72,255,100,0.7)] group-hover:scale-125 transition-transform duration-200"
                  style={{
                    left: `calc(${seekBar.current?.style.width || 0} - 6px)`,
                  }}
                ></div>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-400">
            {time.totalTime.minute}:{time.totalTime.second}
          </p>
        </div>
      </div>

      {/* Right Side Options */}
      <div className="hidden lg:flex items-center gap-3 opacity-80 hover:opacity-100 transition-all duration-300">
        <img className="w-4 hover:scale-110" src={assets.play_icon} alt="" />
        <img className="w-4 hover:scale-110" src={assets.mic_icon} alt="" />
        <img className="w-4 hover:scale-110" src={assets.queue_icon} alt="" />
        <img className="w-4 hover:scale-110" src={assets.speaker_icon} alt="" />
        <img className="w-4 hover:scale-110" src={assets.volume_icon} alt="" />
        <div className="w-24 bg-gray-500 h-1 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-green-400 to-green-700 h-1 w-3/4"></div>
        </div>
        <img
          className="w-4 hover:scale-110 transition-all duration-300"
          src={assets.mini_player_icon}
          alt=""
        />
        <img
          className="w-4 hover:scale-110 transition-all duration-300"
          src={assets.zoom_icon}
          alt=""
        />
      </div>
    </div>
  );
};

export default Player;
