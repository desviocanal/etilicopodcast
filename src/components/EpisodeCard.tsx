import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { SoundWaves } from './SoundWaves';
import { ShareButtons } from './ShareButtons';
import { IMAGES } from '@/assets/images';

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

interface EpisodeCardProps {
  episode: Episode;
  isCurrentlyPlaying: boolean;
  onPlay: (episode: Episode) => void;
  onPause: () => void;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({
  episode,
  isCurrentlyPlaying,
  onPlay,
  onPause
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePlayPause = () => {
    if (isCurrentlyPlaying) {
      onPause();
    } else {
      onPlay(episode);
    }
  };

  return (
    <Card 
      className="group hover:shadow-lg transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-0">
        <div className="relative">
          {/* Cover Image */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={episode.coverImage}
              alt={episode.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Sound Waves Overlay - Only when playing */}
            {isCurrentlyPlaying && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <SoundWaves isPlaying={isCurrentlyPlaying} className="scale-150" />
              </div>
            )}
            
            {/* Play/Pause Button Overlay */}
            <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
              isHovered || isCurrentlyPlaying ? 'opacity-100' : 'opacity-0'
            }`}>
              <Button
                onClick={handlePlayPause}
                size="lg"
                className="rounded-full w-16 h-16 bg-white/90 hover:bg-white text-black hover:text-black"
              >
                {isCurrentlyPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 ml-1" />
                )}
              </Button>
            </div>
            
            {/* Share Button */}
            <div className="absolute top-2 right-2">
              <ShareButtons 
                episodeTitle={episode.title}
                className="bg-black/50 hover:bg-black/70 text-white"
              />
            </div>
          </div>
          
          {/* Episode Info */}
          <div className="p-4">
            <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {episode.title}
            </h3>
            
            <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
              {episode.description}
            </p>
            
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{episode.duration}</span>
              {episode.author && <span>por {episode.author}</span>}
            </div>
            
            {episode.bookLink && (
              <div className="mt-3">
                <a
                  href={episode.bookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline"
                >
                  📚 Comprar livro
                </a>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};