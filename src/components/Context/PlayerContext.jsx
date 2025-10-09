import React, { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  const [track, setTrack] = useState(songsData[1]);
  const [playStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: {
      second: 0,
      minute: 0,
    },
    totalTime: {
      second: 0,
      minute: 0,
    },
  });

  const play = () => {
    audioRef.current.play();
    setPlayStatus(true);
  }

  const pause = () => {
    audioRef.current.pause();
    setPlayStatus(false);
  }

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track, setTrack,
    playStatus, setPlayStatus,
    time, setTime,
    play,pause
  };

  useEffect(() => {
  const interval = setInterval(() => {
    if (audioRef.current && seekBar.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 0;

      // Prevent division by 0 (before metadata loads)
      const progress = duration ? (current / duration) * 100 : 0;

      // Set the width of the green progress bar
      seekBar.current.style.width = `${progress}%`;

      // (Optional) Update displayed time
      const minutes = Math.floor(current / 60);
      const seconds = Math.floor(current % 60);
      const totalMinutes = Math.floor(duration / 60);
      const totalSeconds = Math.floor(duration % 60);

      setTime({
        currentTime: { minute: minutes, second: seconds },
        totalTime: { minute: totalMinutes, second: totalSeconds },
      });
    }
  }, 1000);

  return () => clearInterval(interval);
}, []);

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
