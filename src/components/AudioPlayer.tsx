import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { SoundWaves } from './SoundWaves';
import { ShareButtons } from './ShareButtons';

interface Episode {
  id: string;
  title: string;
  description: string;
  duration: string;
  audioUrl: string;
  coverImage: string;
  author?: string;
  bookLink?: string;
}

interface AudioPlayerProps {
  episode: Episode | null;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  episode,
  isPlaying,
  onPlay,
  onPause,
  onNext,
  onPrevious
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, [episode]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!episode) return null;

  return (
    <Card className="fixed bottom-0 left-0 right-0 z-50 rounded-none border-t podcast-player">
      <CardContent className="p-4">
        <audio
          ref={audioRef}
          src={episode.audioUrl}
          onEnded={() => onNext?.()}
        />
        
        <div className="flex items-center space-x-4">
          {/* Episode Info */}
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className="relative">
              <img
                src={episode.coverImage}
                alt={episode.title}
                className="w-12 h-12 rounded object-cover"
              />
              {isPlaying && (
                <div className="absolute inset-0 bg-black/50 rounded flex items-center justify-center">
                  <SoundWaves isPlaying={isPlaying} className="scale-75" />
                </div>
              )}
            </div>
            
            <div className="min-w-0 flex-1">
              <h4 className="font-medium text-white truncate">{episode.title}</h4>
              <p className="text-sm text-gray-300 truncate">{episode.author}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            {onPrevious && (
              <Button
                onClick={onPrevious}
                variant="ghost"
                size="sm"
                className="text-white hover:text-primary"
              >
                <SkipBack className="h-4 w-4" />
              </Button>
            )}
            
            <Button
              onClick={isPlaying ? onPause : onPlay}
              variant="ghost"
              size="sm"
              className="text-white hover:text-primary"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            
            {onNext && (
              <Button
                onClick={onNext}
                variant="ghost"
                size="sm"
                className="text-white hover:text-primary"
              >
                <SkipForward className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Progress */}
          <div className="flex items-center space-x-2 flex-1 max-w-md">
            <span className="text-xs text-gray-300 w-10">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={1}
              onValueChange={handleSeek}
              className="flex-1"
            />
            <span className="text-xs text-gray-300 w-10">
              {formatTime(duration)}
            </span>
          </div>

          {/* Volume */}
          <div className="flex items-center space-x-2">
            <Button
              onClick={toggleMute}
              variant="ghost"
              size="sm"
              className="text-white hover:text-primary"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.1}
              onValueChange={handleVolumeChange}
              className="w-20"
            />
          </div>

          {/* Share */}
          <ShareButtons 
            episodeTitle={episode.title}
            className="text-white hover:text-primary"
          />
        </div>
      </CardContent>
    </Card>
  );
};