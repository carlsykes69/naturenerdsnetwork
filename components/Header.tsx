
import React, { useState, useEffect, useRef } from 'react';
import { User, PageType } from '../types';
import Logo from './Logo';

interface HeaderProps {
  user: User;
  onNavigate: (page: PageType) => void;
  toggleNotifications: () => void;
  toggleSidebar: () => void;
  onJoinClick: () => void;
  isJoined: boolean;
  onlineCount: number;
}

const Header: React.FC<HeaderProps> = ({ 
  user, 
  onNavigate, 
  toggleNotifications, 
  toggleSidebar, 
  onJoinClick,
  isJoined,
  onlineCount
}) => {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [volume, setVolume] = useState(1.0); // Slider value (0 to 1)
  
  // Audio Refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const initAudio = () => {
    if (!audioRef.current) {
      // Create audio element
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2433/2433-preview.mp3');
      audio.loop = true;
      audio.crossOrigin = "anonymous"; 
      audioRef.current = audio;

      // Initialize Web Audio API for a massive digital boost
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaElementSource(audio);
      const gainNode = ctx.createGain();
      
      // EXTREME BOOST: 10.0 multiplier allows the sound to be 10x louder than the original file
      gainNode.gain.value = volume * 10.0; 
      
      gainNodeRef.current = gainNode;

      source.connect(gainNode);
      gainNode.connect(ctx.destination);
    }
  };

  const toggleAudio = async () => {
    initAudio();

    if (isAudioOn) {
      audioRef.current?.pause();
      setIsAudioOn(false);
    } else {
      if (audioCtxRef.current?.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      
      audioRef.current?.play().catch(e => {
        console.warn("Audio interaction required:", e);
        setIsAudioOn(false);
      });
      setIsAudioOn(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (gainNodeRef.current) {
      // Apply the volume with the 10x "Nerd Master Boost"
      gainNodeRef.current.gain.setTargetAtTime(val * 10.0, audioCtxRef.current!.currentTime, 0.05);
    }
  };

  const adjustVolume = (delta: number) => {
    const newVal = Math.min(1, Math.max(0, volume + delta));
    setVolume(newVal);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(newVal * 10.0, audioCtxRef.current!.currentTime, 0.05);
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-emerald-100 px-3 md:px-8 py-2 md:py-3 flex items-center justify-between sticky top-0 z-30 h-14 md:h-16 shadow-sm">
      <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-emerald-800 hover:bg-emerald-50 rounded-xl transition-colors shrink-0"
          aria-label="Open menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 md:gap-3 group px-1 md:px-2 py-1 rounded-xl hover:bg-emerald-50 transition-all shrink-0"
          title="Back to Home"
        >
          <Logo size={28} className="md:w-8 md:h-8" />
          <span className="font-bold text-emerald-900 hidden sm:inline-block tracking-tight text-base md:text-lg">Nature Nerds</span>
        </button>

        <div className="relative w-full max-w-[140px] md:max-w-xs hidden sm:block ml-2 md:ml-4">
          <input 
            type="text" 
            placeholder="Search habitat..." 
            className="w-full pl-9 pr-4 py-1.5 md:py-2 bg-emerald-50/50 border border-emerald-100 rounded-full focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-300 transition-all text-xs md:text-sm outline-none"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs md:text-sm opacity-50">🔍</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 md:gap-4 shrink-0">
        {/* Ambient Toggle with 10x Digital Boost */}
        <div className="flex items-center gap-1 bg-emerald-50 p-1 rounded-full border border-emerald-100 shadow-inner">
          <button 
            onClick={toggleAudio}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full transition-all flex items-center gap-2 group relative overflow-hidden ${isAudioOn ? 'bg-emerald-900 text-white shadow-lg' : 'bg-white text-emerald-800 hover:bg-emerald-100'}`}
            title={isAudioOn ? "Mute Forest" : "Enable Forest Soundscape (10x Boost)"}
          >
            {isAudioOn && (
              <span className="absolute inset-0 bg-emerald-400/30 animate-pulse pointer-events-none"></span>
            )}
            <span className={`text-sm md:text-base relative z-10 ${isAudioOn ? 'animate-bounce' : ''}`}>
              {isAudioOn ? '🌿' : '🔈'}
            </span>
            <span className="hidden lg:inline text-[9px] font-black uppercase tracking-widest relative z-10">
              {isAudioOn ? 'Max Gain On' : 'Nature Audio'}
            </span>
          </button>
          
          {isAudioOn && (
            <div className="flex items-center gap-1.5 px-3 py-1 animate-in slide-in-from-left-2 fade-in">
              <button 
                onClick={() => adjustVolume(-0.1)}
                className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[10px] text-emerald-900 hover:bg-emerald-200 transition-colors shadow-sm active:scale-90"
                title="Volume Down"
              >
                −
              </button>
              <div className="relative flex items-center group/slider">
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume} 
                  onChange={handleVolumeChange}
                  className="w-12 md:w-24 h-1 bg-emerald-200 rounded-full appearance-none cursor-pointer accent-emerald-900"
                  aria-label="Nature Volume"
                />
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-emerald-900 text-white text-[8px] px-1.5 py-0.5 rounded opacity-0 group-hover/slider:opacity-100 transition-opacity pointer-events-none font-black uppercase whitespace-nowrap">
                  {Math.round(volume * 100)}% Extreme 10x Boost
                </div>
              </div>
              <button 
                onClick={() => adjustVolume(0.1)}
                className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[10px] text-emerald-900 hover:bg-emerald-200 transition-colors shadow-sm active:scale-90"
                title="Volume Up"
              >
                +
              </button>
            </div>
          )}
        </div>

        {/* Community Pulse */}
        <div className="flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-emerald-100 animate-in fade-in slide-in-from-right-4 transition-all">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700 whitespace-nowrap tabular-nums">
            <span className="hidden md:inline">{onlineCount} Nerds </span>Live
          </span>
        </div>

        {!isJoined ? (
          <button 
            onClick={onJoinClick}
            className="px-4 md:px-6 py-1.5 md:py-2 bg-emerald-900 text-white rounded-full text-[10px] md:text-sm font-bold hover:bg-emerald-800 transition-all shadow-md active:scale-95 shrink-0"
          >
            Join
          </button>
        ) : (
          <div className="flex items-center gap-1 md:gap-3">
            <button 
              onClick={toggleNotifications}
              className="relative p-2 text-emerald-800 hover:bg-emerald-50 rounded-full transition-colors shrink-0"
              title="Nature Pings"
            >
              <span className="text-sm md:text-base">🔔</span>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full border border-white"></span>
            </button>

            <button 
              onClick={() => onNavigate('habitat')}
              className="flex items-center gap-2 md:gap-3 pl-1.5 md:pl-4 border-l border-emerald-100 hover:opacity-80 transition-opacity shrink-0"
            >
              <div className="hidden lg:block text-right">
                <p className="text-[10px] md:text-xs font-bold text-emerald-900 tracking-tight truncate max-w-[100px]">{user.name}</p>
                <p className="text-[8px] md:text-[9px] text-emerald-500 uppercase font-black tracking-widest">Habitat</p>
              </div>
              <div className="relative shrink-0">
                <img src={user.avatar} alt="Profile" className="w-8 h-8 md:w-9 md:h-9 rounded-xl md:rounded-2xl object-cover border border-emerald-100 bg-white shadow-sm" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
