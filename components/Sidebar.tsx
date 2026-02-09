
import React from 'react';
import { PageType } from '../types';
import Logo from './Logo';

interface SidebarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  isOpen: boolean;
  onClose: () => void;
  storageInfo?: string;
  onOpenVault?: () => void;
  liveBreakdown?: {
    spotting: number;
    circles: number;
    hiking: number;
  };
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentPage, 
  onNavigate, 
  isOpen,
  onClose,
  storageInfo,
  onOpenVault,
  liveBreakdown = { spotting: 42, circles: 12, hiking: 8 }
}) => {
  const isAIConnected = !!process.env.API_KEY;

  const navItems: { id: PageType; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'wild-feed', label: 'Wild Feed', icon: '🐾' },
    { id: 'nerd-circles', label: 'Nerd Circles', icon: '🌿' },
    { id: 'species-library', label: 'Species Library', icon: '📚' },
    { id: 'field-notes', label: 'Field Notes', icon: '📝' },
    { id: 'field-trips', label: 'Field Trips', icon: '🎒' },
    { id: 'turning-pages', label: 'Turning Pages', icon: '📖' },
    { id: 'find-trails', label: 'Find Trails', icon: '🗺️' },
    { id: 'get-involved', label: 'Get Involved', icon: '🤝' },
    { id: 'about', label: 'About', icon: '🍃' },
  ];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 w-64 bg-emerald-900 text-white flex flex-col z-50 transition-transform duration-300 lg:sticky lg:translate-x-0 lg:h-screen ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      aria-label="Main Navigation"
    >
      <div className="p-6 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 group"
        >
          <Logo size={40} variant="white" className="group-hover:rotate-6 transition-transform" />
          <div className="text-left">
            <h1 className="text-lg font-bold leading-none tracking-tight">Nature Nerds</h1>
            <span className="text-[9px] uppercase font-black tracking-widest text-emerald-300 opacity-80">Network</span>
          </div>
        </button>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-emerald-200 hover:text-white"
          aria-label="Close menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-3 rounded-2xl flex items-center gap-3 transition-all ${
              currentPage === item.id 
                ? 'bg-white text-emerald-900 shadow-xl shadow-black/10' 
                : 'text-emerald-100 hover:bg-emerald-800/50 hover:pl-6'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-bold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-emerald-800/50 space-y-4 bg-emerald-950/20">
        <div className="space-y-2 px-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_5px_rgba(74,222,128,0.5)]"></span>
              <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400">Community Pulse</h4>
            </div>
            <div 
              className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${isAIConnected ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-white/10 bg-white/5'}`}
              title={isAIConnected ? "Gemini Intelligence Active" : "AI Satellite Offline"}
            >
              <span className={`text-[8px] ${isAIConnected ? 'text-emerald-400' : 'text-white/30'}`}>🛰️</span>
              <span className={`text-[7px] font-black uppercase tracking-tighter ${isAIConnected ? 'text-emerald-400' : 'text-white/30'}`}>
                {isAIConnected ? 'AI Live' : 'AI Off'}
              </span>
            </div>
          </div>
          <p className="text-[10px] text-emerald-100 font-medium italic opacity-70 tabular-nums">
            {liveBreakdown.spotting} Spotting • {liveBreakdown.circles} in Circles • {liveBreakdown.hiking} Hiking
          </p>
        </div>

        <div className="bg-emerald-900/40 p-4 rounded-2xl border border-white/5 space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              <p className="text-[9px] font-black uppercase tracking-widest text-emerald-300">Vault Health</p>
            </div>
            <button 
              onClick={onOpenVault}
              className="text-[9px] font-bold text-white hover:text-emerald-300 uppercase underline underline-offset-4"
            >
              Manage
            </button>
          </div>
          
          <div className="h-1.5 bg-emerald-950 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400/80 rounded-full w-1/4"></div>
          </div>
          
          <p className="text-[8px] font-bold text-emerald-500/80 truncate">
            {storageInfo || 'Detecting Sanctuary...'}
          </p>
        </div>

        <p className="text-[9px] text-emerald-600 text-center uppercase font-black tracking-[0.2em]">
          Community Driven • v2.0
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
