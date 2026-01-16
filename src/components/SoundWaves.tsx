import React from 'react';

interface SoundWavesProps {
  isPlaying: boolean;
  className?: string;
}

export const SoundWaves: React.FC<SoundWavesProps> = ({ isPlaying, className = "" }) => {
  return (
    <div className={`flex items-center justify-center space-x-1 ${className}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 bg-white rounded-full ${
            isPlaying ? 'sound-wave' : ''
          }`}
          style={{
            height: `${Math.random() * 20 + 10}px`,
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  );
};