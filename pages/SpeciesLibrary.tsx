
import React, { useState } from 'react';
import { searchSpecies } from '../services/geminiService';

interface SpeciesData {
  commonName: string;
  scientificName: string;
  conservationStatus: string;
  description: string;
  nerdFacts: string[];
  habitatType: string;
}

const SpeciesLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [result, setResult] = useState<SpeciesData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAIConnected = !!process.env.API_KEY;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    // If key is missing, provide a friendly "Simulation" result for testing the UI
    if (!isAIConnected) {
      setTimeout(() => {
        setResult({
          commonName: searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1),
          scientificName: "Incognita species",
          conservationStatus: "Status Unknown (Simulation Mode)",
          description: `You've discovered a ${searchQuery}! In this local simulation mode, real-time taxonomic data is unavailable. To unlock the full intelligence of the Global Bio-Archive, an AI Satellite connection (API Key) is required.`,
          nerdFacts: [
            "Privacy: Nature Nerds stores all your sightings 100% locally in your Wild Vault.",
            "Technology: Real-time ID is powered by the Gemini 3 Flash multimodal engine.",
            "Community: Once identified, you can broadcast this to your local Wild Feed."
          ],
          habitatType: "Digital Sanctuary"
        });
        setIsLoading(false);
      }, 1200);
      return;
    }

    const data = await searchSpecies(searchQuery);
    
    if (data) {
      setResult(data);
    } else {
      setError("The sanctuary's AI couldn't find that species. Try a more specific common or scientific name.");
    }
    setIsLoading(false);
  };

  const futureCollections = [
    { name: 'Mammal Tracks', icon: '🐾', count: 'Coming Soon' },
    { name: 'Avian Vocalizations', icon: '🎵', count: 'Coming Soon' },
    { name: 'Native Flora', icon: '🌿', count: 'Coming Soon' },
    { name: 'Fungal Networks', icon: '🍄', count: 'Coming Soon' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-in fade-in duration-700">
      <div className="text-center bg-emerald-900 text-white p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden group">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0,50 Q25,30 50,50 T100,50" stroke="white" fill="none" strokeWidth="0.5" />
             <path d="M0,60 Q25,40 50,60 T100,60" stroke="white" fill="none" strokeWidth="0.5" />
          </svg>
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-4xl backdrop-blur-sm border border-white/20 shadow-inner group-hover:scale-110 transition-transform">
              🏷️
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif italic">Species Library</h2>
          <p className="text-emerald-100 text-lg max-w-xl mx-auto opacity-90 font-medium">
            Search our AI-powered Field Guide for deep ecological intelligence.
          </p>

          {!isAIConnected && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-emerald-400 backdrop-blur-md">
               <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
               AI Satellite Offline • Simulation Active
            </div>
          )}
          
          <form onSubmit={handleSearch} className="max-w-md mx-auto relative group/input">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Species (e.g. Red Fox)..."
              className="w-full pl-6 pr-16 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl outline-none focus:bg-white focus:text-emerald-900 focus:ring-8 focus:ring-emerald-500/10 transition-all text-emerald-100 placeholder:text-emerald-300"
            />
            <button 
              disabled={isLoading}
              className="absolute right-2 top-2 bottom-2 px-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all disabled:opacity-50 shadow-lg"
            >
              {isLoading ? '...' : 'ID'}
            </button>
          </form>
        </div>
      </div>

      {isLoading && (
        <div className="py-20 text-center space-y-4 animate-pulse">
           <div className="w-16 h-16 border-4 border-emerald-900 border-t-emerald-200 rounded-full animate-spin mx-auto shadow-xl"></div>
           <p className="text-emerald-900 font-black uppercase tracking-[0.3em] text-[10px]">
             {isAIConnected ? 'Consulting the Global Bio-Archive...' : 'Running Local Search Simulation...'}
           </p>
        </div>
      )}

      {error && (
        <div className="p-8 bg-red-50 border border-red-100 rounded-[2rem] text-center text-red-600 font-medium animate-in slide-in-from-top-4 shadow-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white rounded-[3rem] border border-emerald-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
           <div className="p-8 md:p-12 space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 border-b border-emerald-50 pb-8">
                <div>
                  <h3 className="text-4xl md:text-5xl font-bold text-emerald-900 font-serif italic">{result.commonName}</h3>
                  <p className="text-xl text-emerald-500 font-medium mt-1 italic opacity-80">{result.scientificName}</p>
                </div>
                <div className="text-right">
                  <span className={`px-5 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-full border shadow-sm transition-all ${!isAIConnected ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                    {result.conservationStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                <div className="space-y-8">
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-300">Bio-Description</h4>
                    <p className="text-emerald-800 leading-relaxed text-xl font-medium">{result.description}</p>
                  </div>
                  <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 shadow-inner group">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">Primary Habitat</p>
                    <p className="text-emerald-900 font-bold text-lg group-hover:text-emerald-600 transition-colors">{result.habitatType || 'Terrestrial/Global'}</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-300">Nerd Facts</h4>
                  <div className="space-y-4">
                    {result.nerdFacts.map((fact, i) => (
                      <div key={i} className="flex gap-5 items-start p-5 bg-white rounded-3xl border border-emerald-50 hover:border-emerald-200 transition-all shadow-sm group">
                        <span className="w-10 h-10 rounded-2xl bg-emerald-900 text-white flex items-center justify-center text-xs font-black shrink-0 group-hover:rotate-6 transition-transform shadow-lg">{i+1}</span>
                        <p className="text-sm text-emerald-700 font-medium italic leading-relaxed">"{fact}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
           </div>
           <div className={`p-6 text-center text-[10px] font-black uppercase tracking-[0.2em] shadow-inner ${!isAIConnected ? 'bg-orange-600 text-white' : 'bg-emerald-900 text-white/50'}`}>
             {isAIConnected ? 'Peer-Verified AI Data • Source: Nature Nerds Sanctuary' : 'Simulation Mode • Professional Connection Required for Live Data'}
           </div>
        </div>
      )}

      <section className="space-y-10">
        <div className="flex items-center gap-6">
          <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-400">Archive Progress</h3>
          <div className="flex-1 h-px bg-emerald-100"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {futureCollections.map(item => (
            <div key={item.name} className="bg-white p-8 rounded-[2.5rem] border border-emerald-50 text-center space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all opacity-60 grayscale hover:grayscale-0 hover:opacity-100 group">
               <div className="text-5xl group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
               <div>
                 <h4 className="font-bold text-emerald-900">{item.name}</h4>
                 <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300 mt-2">{item.count}</p>
               </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-emerald-50/50 p-12 md:p-20 rounded-[4rem] border border-emerald-100 flex flex-col items-center text-center gap-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 blur-3xl rounded-full"></div>
         <h4 className="text-3xl font-bold text-emerald-900 font-serif italic relative z-10">Help Curate the Library</h4>
         <p className="text-emerald-700 max-w-lg font-medium leading-relaxed text-lg relative z-10">
           Our sanctuary grows with every unique sighting. By sharing your field notes, you help build a global database of nature intelligence.
         </p>
         <div className="h-px w-32 bg-emerald-200"></div>
         <p className="text-[11px] text-emerald-400 font-black uppercase tracking-[0.3em]">Intelligence in Nature • v2.1 (Production)</p>
      </div>
    </div>
  );
};

export default SpeciesLibrary;
