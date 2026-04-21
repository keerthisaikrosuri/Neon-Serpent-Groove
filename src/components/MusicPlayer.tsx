import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Drift (Original Mix)",
    artist: "CYBER-CORE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Static Rain",
    artist: "BIT_CRUSHER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Data Stream Horizon",
    artist: "SYNTH_GEN",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(TRACKS[0].url);
    }

    const audio = audioRef.current;
    
    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(audio.currentTime);
        setDuration(audio.duration);
      }
    };
    
    const handleEnded = () => {
      setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', () => setDuration(audio.duration));
    };
  }, []);

  useEffect(() => {
    if (audioRef.current && audioRef.current.src !== TRACKS[currentTrackIndex].url) {
      audioRef.current.src = TRACKS[currentTrackIndex].url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentTrackIndex, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current && duration) {
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/5 p-4 rounded-xl flex flex-col flex-1 gap-4">
      <h2 className="text-[10px] uppercase tracking-[0.15em] text-white/40 font-bold mb-2">Neuro-Playlist</h2>
      
      <div className="space-y-2 flex-1">
        {TRACKS.map((track, idx) => {
          const isActive = currentTrackIndex === idx;
          return (
            <div 
              key={track.id}
              onClick={() => { setCurrentTrackIndex(idx); setIsPlaying(true); }}
              className={`p-3 rounded flex flex-col gap-1 cursor-pointer transition-colors ${
                isActive 
                  ? 'bg-cyan-500/10 border-l-2 border-cyan-500' 
                  : 'hover:bg-white/5 border-l-2 border-transparent'
              }`}
            >
              <div className="flex justify-between items-center">
                <p className={`text-xs font-bold ${isActive ? 'text-white' : 'text-white/70'}`}>{track.title}</p>
                {isActive && isPlaying && <Music className="w-3 h-3 text-cyan-400 animate-pulse" />}
              </div>
              <p className={`text-[10px] ${isActive ? 'text-cyan-400' : 'text-white/30'}`}>AI Artist: {track.artist}</p>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-[#080808] border border-[rgba(255,255,255,0.05)] rounded-lg flex flex-col gap-4 mt-auto">
        <div className="flex justify-center items-center gap-6">
          <button onClick={handlePrev} className="text-white/40 hover:text-white transition-colors">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={togglePlay} 
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.8)] transition-all"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
          </button>
          <button onClick={handleNext} className="text-white/40 hover:text-white transition-colors">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-white/30 truncate w-8 text-right">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden relative group cursor-pointer border border-transparent">
            <input 
              type="range" 
              min="0" max="100" step="0.1"
              value={progress}
              onChange={handleSeek}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute top-0 left-0 h-full bg-cyan-500 transition-all duration-75 ease-linear pointer-events-none"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-[10px] font-mono text-white/30 truncate w-8">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
}
