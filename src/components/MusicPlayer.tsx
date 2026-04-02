import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Radio, Hash } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "SIGNAL_01",
    artist: "VOID_RUNNER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/glitch1/400/400"
  },
  {
    id: 2,
    title: "SIGNAL_02",
    artist: "CORE_LEAK",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/glitch2/400/400"
  },
  {
    id: 3,
    title: "SIGNAL_03",
    artist: "DATA_GHOST",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/glitch3/400/400"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const handleNext = () => { setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length); setProgress(0); };
  const handlePrev = () => { setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length); setProgress(0); };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="w-full max-w-xs p-4 bg-black border-2 border-magenta/40 relative">
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-cyan" />
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-cyan" />

      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={onTimeUpdate} onEnded={handleNext} />

      <div className="flex flex-col items-center gap-4">
        {/* Album Art: Glitchy Square */}
        <div className="relative w-40 h-40 border border-cyan/20 overflow-hidden">
          <motion.img 
            animate={{ 
              x: isPlaying ? [0, -2, 2, 0] : 0,
              filter: isPlaying ? ["grayscale(0%)", "grayscale(100%)", "grayscale(0%)"] : "none"
            }}
            transition={{ repeat: Infinity, duration: 0.2 }}
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-magenta/10 mix-blend-overlay" />
        </div>

        {/* Track Info */}
        <div className="text-center w-full">
          <h3 className="text-xs font-pixel text-cyan glitch-text mb-1" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-[10px] font-pixel text-magenta/60">{currentTrack.artist}</p>
        </div>

        {/* Progress Bar: Raw & Minimal */}
        <div className="w-full space-y-1">
          <div className="h-1 w-full bg-cyan/10">
            <div 
              className="h-full bg-cyan shadow-[0_0_10px_rgba(0,255,255,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[8px] font-pixel text-cyan/40">
            <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "00:00"}</span>
            <span>{audioRef.current ? formatTime(audioRef.current.duration) : "00:00"}</span>
          </div>
        </div>

        {/* Controls: Jarring Contrast */}
        <div className="flex items-center gap-6">
          <button onClick={handlePrev} className="text-cyan/60 hover:text-cyan transition-colors">
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-magenta text-black hover:bg-cyan transition-all"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button onClick={handleNext} className="text-cyan/60 hover:text-cyan transition-colors">
            <SkipForward size={20} />
          </button>
        </div>

        {/* Machine Metadata */}
        <div className="flex justify-between w-full text-[8px] font-pixel text-cyan/30 mt-2">
          <div className="flex items-center gap-1">
            <Radio size={8} />
            <span>STREAM_ACTIVE</span>
          </div>
          <div className="flex items-center gap-1">
            <Hash size={8} />
            <span>0x{currentTrack.id}F</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const formatTime = (time: number) => {
  if (isNaN(time)) return "00:00";
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
