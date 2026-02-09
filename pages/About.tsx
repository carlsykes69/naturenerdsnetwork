
import React, { useState } from 'react';
import { PageType } from '../types';

interface AboutProps {
  onNavigate: (page: PageType) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const [pledged, setPledged] = useState(false);

  const pillars = [
    {
      title: 'Curiosity over Ego',
      desc: 'We are here to learn, not to lecture. Beginners are the lifeblood of conservation.',
      icon: '🔭'
    },
    {
      title: 'Evidence over Opinion',
      desc: 'Observations should be backed by sightings, data, and peer-verification.',
      icon: '🔬'
    },
    {
      title: 'Nature First',
      desc: 'The welfare of wildlife and habitats always outweighs a perfect photograph.',
      icon: '🌿'
    }
  ];

  const milestones = [
    { year: 'Early 2024', event: 'The first "Nerd Seeds" were planted—defining a sanctuary for nature lovers.' },
    { year: 'Summer 2024', event: 'Wild Vault technology deployed, ensuring local-first privacy for every nerd.' },
    { year: 'Winter 2024', event: 'Turning Pages library launched, connecting over 10k digital field guides.' },
    { year: '2025 Goal', event: 'Global Species Library Curatorial Phase—Building the first human-verified database.' }
  ];

  return (
    <div className="space-y-24 pb-40 animate-in fade-in duration-700">
      {/* Immersive Hero */}
      <section className="relative h-[60vh] md:h-[70vh] rounded-[4rem] overflow-hidden flex flex-col items-center justify-center text-center p-8">
        <div className="absolute inset-0 bg-emerald-950">
          <img 
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            alt="Forest mist"
          />
        </div>
        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="px-6 py-2 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-full shadow-2xl">Intelligence in Nature</span>
          <h1 className="text-5xl md:text-8xl font-bold text-white font-serif italic leading-tight">A Sanctuary for the Curious.</h1>
          <p className="text-xl md:text-2xl text-emerald-100/80 font-medium max-w-2xl mx-auto leading-relaxed">
            Nature Nerds Network is a community-curated social sanctuary where technology meets the wild.
          </p>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-4">
        <div className="space-y-10">
          <div>
            <h2 className="text-4xl font-bold text-emerald-900 font-serif italic mb-6">Our Manifesto</h2>
            <p className="text-lg text-emerald-700 leading-relaxed font-medium">
              The world doesn't need more social media; it needs more social <span className="text-emerald-900 font-bold">meaning</span>. 
              We built this network as a digital habitat—a place where your discoveries contribute to a larger understanding of the natural world.
            </p>
          </div>
          <div className="space-y-6">
            {pillars.map(pillar => (
              <div key={pillar.title} className="flex gap-6 group">
                <div className="w-16 h-16 bg-emerald-50 rounded-[1.5rem] flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform shadow-inner border border-emerald-100">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-900">{pillar.title}</h3>
                  <p className="text-emerald-600 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl rotate-3 lg:rotate-6">
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover"
            alt="Nature"
          />
          <div className="absolute inset-0 bg-emerald-900/10 hover:bg-transparent transition-colors"></div>
        </div>
      </section>

      {/* Local-First Tech Section */}
      <section className="bg-emerald-900 text-white rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4 pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em]">The Tech Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-bold font-serif italic">The Wild Vault: Security by Solitude.</h2>
            <p className="text-emerald-100 text-lg leading-relaxed opacity-90">
              Unlike traditional social networks, Nature Nerds doesn't live in a "Cloud." Your data—your sightings, habitat, and notes—lives exclusively in your browser's <span className="font-bold border-b border-emerald-400">Wild Vault (IndexedDB)</span>.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-2xl mb-2">🚫</p>
                <p className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">No Tracking</p>
                <p className="text-[10px] opacity-70 leading-relaxed">We don't know who you are. Your identity is a local ghost.</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-2xl mb-2">⚡</p>
                <p className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-1">Instant Speed</p>
                <p className="text-[10px] opacity-70 leading-relaxed">Zero server lag. Everything loads from your local memory.</p>
              </div>
            </div>
          </div>
          <div className="bg-emerald-800/50 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[3rem] space-y-6">
             <h3 className="text-2xl font-bold font-serif italic">Why no sync?</h3>
             <p className="text-sm text-emerald-100/70 leading-relaxed">
               By keeping your data local, we ensure that your habitat belongs to you. To use the network on another device, you simply plant a new seed (create a new profile). This creates an "Air-Gapped" community where no single server contains the keys to our collective knowledge.
             </p>
             <button 
               onClick={() => onNavigate('habitat')}
               className="w-full py-4 bg-white text-emerald-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-50 transition-all active:scale-95"
             >
               Explore My Local Vault
             </button>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-4xl mx-auto space-y-16 px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-emerald-900 font-serif italic">Our Roots</h2>
          <p className="text-emerald-600 mt-2 font-medium italic">A timeline of the sanctuary.</p>
        </div>
        <div className="space-y-12 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-emerald-100"></div>
          {milestones.map((m, idx) => (
            <div key={m.year} className={`flex flex-col md:flex-row items-center gap-8 relative z-10 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="flex-1 w-full md:text-right">
                <div className={`p-8 bg-white rounded-3xl border border-emerald-50 shadow-sm ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">{m.year}</span>
                  <p className="text-emerald-900 font-bold mt-2 leading-relaxed">{m.event}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-900 border-4 border-white shadow-lg flex items-center justify-center text-[10px] text-white shrink-0">
                {idx + 1}
              </div>
              <div className="flex-1 hidden md:block"></div>
            </div>
          ))}
        </div>
      </section>

      {/* The Pledge (Interactive Footer) */}
      <section className="bg-emerald-50 rounded-[4rem] p-12 md:p-24 text-center space-y-8 border border-emerald-100">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-6xl">🕊️</div>
          <h2 className="text-4xl font-bold text-emerald-900 font-serif italic">The Nerd's Pledge</h2>
          <p className="text-emerald-700 leading-relaxed font-medium">
            "I pledge to be curious, to protect our wild spaces, to respect fellow explorers, and to contribute my sightings for the betterment of nature intelligence."
          </p>
          <button 
            onClick={() => setPledged(true)}
            disabled={pledged}
            className={`px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl ${
              pledged 
              ? 'bg-emerald-500 text-white cursor-default scale-95' 
              : 'bg-emerald-900 text-white hover:bg-emerald-800 hover:-translate-y-1 active:scale-95'
            }`}
          >
            {pledged ? '✓ Pledge Recorded Locally' : 'Sign the Local Pledge'}
          </button>
          {pledged && (
            <p className="text-emerald-500 font-bold italic animate-in fade-in slide-in-from-bottom-4">
              Welcome to the inner circle of the sanctuary.
            </p>
          )}
        </div>
      </section>

      <div className="flex justify-center gap-12 opacity-10 py-10">
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
      </div>
    </div>
  );
};

export default About;
