import React from 'react';

interface HeroVideoProps {
  videoUrl: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({ videoUrl }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
    </div>
  );
};