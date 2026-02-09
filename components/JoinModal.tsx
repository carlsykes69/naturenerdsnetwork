
import React from 'react';

interface JoinModalProps {
  onClose: () => void;
  onJoin: () => void;
}

const JoinModal: React.FC<JoinModalProps> = ({ onClose, onJoin }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-emerald-950/60 backdrop-blur-md">
      <div className="w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 relative">
        {/* Navigation / Exit Row */}
        <div className="absolute top-6 left-6 right-6 z-20 flex justify-between items-center">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-white/90 hover:bg-white text-emerald-900 text-xs font-bold shadow-sm transition-all flex items-center gap-2 border border-emerald-100/50"
            aria-label="Go back"
          >
            <span>←</span> Back
          </button>
          
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white shadow-lg text-emerald-900 flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-emerald-50 group"
            aria-label="Close modal"
          >
            <span className="text-xl font-bold group-hover:rotate-90 transition-transform">✕</span>
          </button>
        </div>

        <div className="h-44 bg-emerald-900 relative">
          <img 
            src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800" 
            className="w-full h-full object-cover opacity-50" 
            alt="Nature backdrop" 
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-7xl drop-shadow-2xl">🪶</span>
          </div>
        </div>

        <div className="p-10 text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-emerald-900 mb-3">Join the Network</h2>
            <p className="text-emerald-700 leading-relaxed font-medium">
              Create your habitat, share your sightings, and connect with a global community of fellow nature nerds.
            </p>
          </div>
          
          <div className="space-y-4">
            <button 
              onClick={() => { onJoin(); onClose(); }}
              className="w-full py-4 bg-emerald-900 text-white rounded-2xl font-bold text-lg hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              <span>🏡</span> Start My Habitat
            </button>
            <button 
              onClick={onClose}
              className="w-full py-3.5 bg-white text-emerald-600 rounded-2xl font-bold border-2 border-emerald-50 hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
            >
              Cancel & Continue Browsing
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-emerald-50">
            <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-black flex items-center justify-center gap-4">
              <span>Curiosity Over Ego</span>
              <span className="w-1.5 h-1.5 bg-emerald-100 rounded-full"></span>
              <span>Kindness Always</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinModal;
