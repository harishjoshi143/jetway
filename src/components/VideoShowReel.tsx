"use client";
import React, { useState, useRef } from "react";
import { PlayReelIcon, StopReelIcon } from "./common/Icons";

interface CursorPosition {
  x: number;
  y: number;
}

const VideoShowReel: React.FC<{ videoUrl: string }> = ({ videoUrl }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [cursorText, setCursorText] = useState<string>("Play");
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({
    x: 0,
    y: 0,
  });
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isHoveringText, setIsHoveringText] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // Handle mouse enter
  const handleMouseEnter = (): void => {
    setIsHovering(true);
    setIsVisible(true);
  };

  // Handle mouse leave
  const handleMouseLeave = (): void => {
    setIsHovering(false);
    setIsVisible(false);
  };

  // Handle mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCursorPosition({ x, y });

    // Check if cursor is over any text element
    const target = e.target as HTMLElement;
    const isOverText = target.closest('[data-hide-cursor="true"]');
    setIsHoveringText(!!isOverText);
  };

  // Handle video click
  const handleVideoClick = (): void => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
      setCursorText("Play");
    } else {
      videoRef.current.play();
      setIsPlaying(true);
      setCursorText("Pause");
    }
  };

  // Handle video ended
  const handleVideoEnded = (): void => {
    setIsPlaying(false);
    setCursorText("Play");
  };

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden flex justify-center items-center cursor-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={handleVideoClick}
    >
      <video
        ref={videoRef}
        className="aspect-video w-full h-auto"
        src={
          videoUrl ||
          "https://cdn.sanity.io/files/ww4zhm6z/production/0f48ee378d5949f2221733387d45ea2285a3188c.mp4"
        }
        playsInline
        onEnded={handleVideoEnded}
      />
      <div
        data-hide-cursor="true"
        className="absolute text-[#f3f3f3] font-avant-garde right-[5%] text-[2em] font-medium tracking-tighter"
        style={{
          zIndex: 99,
          letterSpacing: "-.04em",
        }}
      >
        Showreel
      </div>

      <div
        data-hide-cursor="true"
        className="absolute text-[#f3f3f3] font-avant-garde left-[5%] text-[2em] font-medium tracking-tighter"
        style={{
          zIndex: 99,
          letterSpacing: "-.04em",
        }}
      >
        Jetway
      </div>
      {/* Custom Cursor */}

      <div
        ref={cursorRef}
        className={`absolute pointer-events-none z-50 transition-none ${
          isVisible && !isHoveringText
            ? "opacity-100 scale-100"
            : "opacity-0 scale-75"
        }`}
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
          transform: "translate(-50%, -50%)",
          willChange: "top, left",
          mixBlendMode: "difference",
        }}
      >
        {isVisible && !isHoveringText && (
          <div className="text-[#f3f3f3] font-avant-garde px-4 py-2 rounded-full font-medium text-[2em] select-none transition-all duration-150 shadow-lg">
            {cursorText}
          </div>
        )}
      </div>
      {isPlaying ? (
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
          <div className="w-[6em]">
            <StopReelIcon />
          </div>
        </div>
      ) : (
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
          <PlayReelIcon />
        </div>
      )}
    </div>
  );
};

export default VideoShowReel;
