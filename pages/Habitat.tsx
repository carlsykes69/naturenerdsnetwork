
import React, { useState, useEffect, useRef } from 'react';
import { User, PageType } from '../types';

interface HabitatProps {
  user: User;
  isNewUser?: boolean;
  onSave?: (updatedUser: User) => void;
  onNavigate?: (page: PageType) => void;
}

const Habitat: React.FC<HabitatProps> = ({ user, isNewUser = false, onSave, onNavigate }) => {
  const [isEditing, setIsEditing] = useState(isNewUser);
  const [formData, setFormData] = useState<User>({ ...user });
  const [newSpecies, setNewSpecies] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync internal form data when the user prop changes
  useEffect(() => {
    if (!isEditing) {
      setFormData({ ...user });
    }
  }, [user, isEditing]);

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    setIsEditing(false);
  };

  const addSpecies = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newSpecies.trim();
    if (!trimmed) return;
    
    setFormData(prev => ({
      ...prev,
      speciesOfInterest: [...(prev.speciesOfInterest || []), trimmed]
    }));
    setNewSpecies('');
  };

  const removeSpecies = (species: string) => {
    setFormData(prev => ({
      ...prev,
      speciesOfInterest: prev.speciesOfInterest?.filter(s => s !== species)
    }));
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImageLoading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setFormData(prev => ({
          ...prev,
          avatar: result
        }));
      }
      setIsImageLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    reader.onerror = () => {
      alert("Failed to read image. Please try another file.");
      setIsImageLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    reader.readAsDataURL(file);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {isNewUser && (
        <div className="bg-emerald-900 text-white p-10 rounded-[2.5rem] shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-4 right-6">
            <button 
              onClick={() => onNavigate?.('home')}
              className="text-emerald-300 hover:text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-colors"
            >
              Skip <span>✕</span>
            </button>
          </div>
          <h2 className="text-4xl font-bold mb-2">Welcome!</h2>
          <p className="text-emerald-100 italic">Let's create your Member Card for this device.</p>
        </div>
      )}

      {/* Explicitly accept standard web image formats */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleAvatarUpload} 
        accept="image/*" 
        className="hidden" 
      />

      <div className="relative rounded-[2.5rem] overflow-hidden shadow-lg border border-emerald-100 bg-white">
        <div className="h-48 md:h-64 bg-emerald-800 relative group">
          <img src={formData.coverImage} alt="Cover" className="w-full h-full object-cover opacity-60" />
          {isEditing && (
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white gap-2 backdrop-blur-[2px]">
               <span className="text-3xl">🖼️</span>
               <p className="text-sm font-bold">Background</p>
               <button 
                 onClick={() => setFormData(p => ({ ...p, coverImage: `https://images.unsplash.com/photo-${['1501854140801-50d01698950b', '1441974231531-c6227db76b6e', '1470071459604-3b5ec3a7fe05', '1464822759023-fed622ff2c3b'][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&q=80&w=1200` }))}
                 className="text-[10px] bg-white/20 px-3 py-1 rounded-full uppercase font-bold hover:bg-white/30"
               >
                 Shuffle
               </button>
            </div>
          )}
        </div>
        
        <div className="px-6 md:px-8 pb-8 flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 -mt-16 md:-mt-16 relative z-10 text-center md:text-left">
          <div className="relative group">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl bg-white relative flex items-center justify-center">
              {isImageLoading ? (
                <div className="absolute inset-0 bg-emerald-50 flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                </div>
              ) : (
                <img src={formData.avatar} alt={formData.name} className="w-full h-full object-cover" />
              )}
              {isEditing && !isImageLoading && (
                <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                  <button onClick={triggerFileUpload} className="w-full py-1 bg-white/20 hover:bg-white/40 text-white text-[9px] font-bold rounded uppercase">Upload</button>
                  <button onClick={() => setFormData(p => ({ ...p, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`}))} className="w-full py-1 bg-white/20 hover:bg-white/40 text-white text-[9px] font-bold rounded uppercase">Avatar</button>
                </div>
              )}
            </div>
            <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-white"></span>
          </div>
          
          <div className="flex-1 pb-2 w-full">
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Display Name</p>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                    className="text-xl md:text-2xl font-bold text-white bg-emerald-900/90 px-4 py-2 rounded-2xl border-b-4 border-emerald-400 outline-none focus:border-white w-full placeholder:text-white/40 transition-all shadow-lg text-center md:text-left"
                    placeholder="Wanderer..."
                  />
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-900">{formData.name}</h2>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                  <p className="text-emerald-600 font-medium text-sm">Fellow Nerd</p>
                  <span className="text-emerald-200">•</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300">Member ID: #{user.id.slice(-4)}</span>
                </div>
              </>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pb-2 w-full md:w-auto">
            {isEditing ? (
              <>
                <button 
                  onClick={handleSave}
                  className="w-full md:w-auto px-8 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="w-full md:w-auto px-6 py-2 bg-emerald-100 text-emerald-700 rounded-full font-bold hover:bg-emerald-200 transition-all">Edit Habitat</button>
            )}
          </div>
        </div>
      </div>

      {/* Info Callout for Local First */}
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-start gap-3">
        <span className="text-xl shrink-0">🛡️</span>
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-900 mb-1">Local Sanctuary Vault</h4>
          <p className="text-xs text-blue-700 leading-relaxed">
            Your data is stored locally in this browser for maximum privacy. It does not sync to other devices. To use your profile on mobile, simply create it again there!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-emerald-50 shadow-sm">
            <h3 className="font-bold text-emerald-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider"><span>🏡</span> Habitat Summary</h3>
            {isEditing ? (
              <textarea 
                value={formData.habitatSummary}
                onChange={(e) => setFormData(p => ({ ...p, habitatSummary: e.target.value }))}
                className="w-full h-40 p-3 text-sm bg-emerald-50/30 border border-emerald-100/50 rounded-xl focus:ring-2 focus:ring-emerald-500/30 outline-none resize-none"
                placeholder="Describe your local patch..."
              />
            ) : (
              <p className="text-sm text-emerald-800 leading-relaxed">{formData.habitatSummary}</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-50 shadow-sm">
            <h3 className="font-bold text-emerald-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider"><span>🧬</span> Species Focus</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.speciesOfInterest?.map((species, idx) => (
                <span key={`${species}-${idx}`} className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-100 flex items-center gap-2">
                  {species}
                  {isEditing && <button onClick={() => removeSpecies(species)} className="text-red-400 hover:text-red-600 font-bold ml-1">✕</button>}
                </span>
              ))}
            </div>
            {isEditing && (
              <form onSubmit={addSpecies} className="flex gap-2">
                <input type="text" value={newSpecies} onChange={(e) => setNewSpecies(e.target.value)} placeholder="e.g. Owls" className="flex-1 text-xs p-2 bg-emerald-50/30 border border-emerald-100/50 rounded-lg outline-none" />
                <button type="submit" className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">➕</button>
              </form>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-emerald-50 shadow-sm relative overflow-hidden">
            {isEditing && <div className="absolute top-0 right-0 p-3 bg-orange-100 text-orange-700 text-[10px] font-bold uppercase rounded-bl-xl">Draft Mode</div>}
            <h3 className="font-bold text-emerald-900 mb-6 border-b border-emerald-50 pb-4 text-sm uppercase tracking-wider">My Activity</h3>
            <div className="p-6 md:p-12 text-center space-y-4 bg-emerald-50/20 rounded-2xl">
              <span className="text-4xl md:text-5xl block">🔭</span>
              <h4 className="text-lg md:text-xl font-bold text-emerald-900">Your sightings will appear here</h4>
              <p className="text-xs md:text-sm text-emerald-600 max-w-xs mx-auto">Head to the Wild Feed to document your first encounter with the natural world.</p>
              <button onClick={() => onNavigate && onNavigate('wild-feed')} className="px-6 py-2 bg-emerald-900 text-white rounded-full font-bold hover:bg-emerald-800 transition-colors text-sm">Open Feed</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Habitat;
