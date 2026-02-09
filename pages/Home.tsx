
import React from 'react';
import { PageType } from '../types';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const quickLinks = [
    { name: 'RSPB', url: 'https://www.rspb.org.uk', icon: '🦅' },
    { name: 'Wildlife Trusts', url: 'https://www.wildlifetrusts.org', icon: '🦊' },
    { name: 'National Trust', url: 'https://www.nationaltrust.org.uk', icon: '🏰' },
    { name: 'WWF', url: 'https://www.worldwildlife.org', icon: '🐼' }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] bg-emerald-900 text-white p-8 md:p-16 shadow-2xl">
        {/* Animated Nature Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-emerald-300/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 20}s`
              }}
            />
          ))}
        </div>

        {/* Background Leaf Graphic */}
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-30 pointer-events-none flex items-center justify-center translate-x-1/4">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-white scale-125">
            <path d="M44.7,-76.4C58.1,-69.2,69.5,-57.4,77.3,-43.8C85.1,-30.2,89.2,-15.1,88.4,-0.4C87.7,14.3,82.1,28.6,73.4,40.8C64.7,53,53,63.1,39.8,71.2C26.5,79.2,11.8,85.2,-2.7,89.9C-17.2,94.6,-31.4,98,-44.6,92.8C-57.8,87.6,-70,73.8,-78.6,59.3C-87.2,44.8,-92.3,29.5,-92.3,14.6C-92.3,-0.3,-87.2,-14.9,-79.8,-28.4C-72.4,-41.9,-62.7,-54.3,-50.2,-62C-37.7,-69.7,-22.4,-72.7,-6.2,-61.9C10.1,-51.1,20.2,-58.5,31.4,-71.4C42.6,-84.3,55,-102.7,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="relative z-20 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-[1.1]">Where Nature Nerds Gather</h2>
            <p className="text-xl text-emerald-100 mb-10 leading-relaxed font-medium">
              Share sightings, learn together, and protect what you love. Join a community of thousands exploring the wild world.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12 lg:mb-0">
              <button 
                onClick={() => onNavigate('wild-feed')}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                Join the Network
              </button>
              <button 
                onClick={() => onNavigate('wild-feed')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur text-white rounded-2xl font-bold text-lg transition-all active:scale-95"
              >
                Explore as Guest
              </button>
            </div>
          </div>

          <div className="hidden lg:flex flex-col gap-4 w-72 shrink-0">
            <div className="px-2">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-300 mb-4 opacity-80 text-right">Quick Ally Access</p>
            </div>
            {quickLinks.map(link => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 px-6 py-4 rounded-[1.5rem] flex items-center justify-between gap-6 transition-all group shadow-2xl hover:-translate-x-2"
              >
                <div className="flex flex-col">
                  <span className="text-[11px] font-black text-emerald-300 uppercase tracking-widest mb-0.5 opacity-60">Partner</span>
                  <span className="text-sm font-bold text-white">{link.name}</span>
                </div>
                <div className="relative">
                   <span className="text-2xl group-hover:scale-125 transition-transform block relative z-10">{link.icon}</span>
                   <div className="absolute inset-0 bg-white/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform"></div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:hidden mt-12 relative z-20">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-300 mb-6 opacity-60 text-center">Important Wildlife Links</p>
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 mask-fade-edges">
            {quickLinks.map(link => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-lg border border-white/20 px-5 py-3 rounded-2xl flex items-center gap-4 shrink-0 shadow-lg active:scale-95 transition-all"
              >
                <span className="text-xl">{link.icon}</span>
                <span className="text-xs font-bold whitespace-nowrap">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-emerald-50 hover:shadow-xl hover:border-emerald-100 transition-all group">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-inner">🦆</div>
          <h3 className="text-xl font-bold mb-2 text-emerald-900">Today's Sightings</h3>
          <p className="text-sm text-emerald-700 mb-6 leading-relaxed">See what the community has spotted in the wild today. Local and global updates.</p>
          <button onClick={() => onNavigate('wild-feed')} className="text-emerald-600 font-bold text-sm hover:underline flex items-center gap-2">
            Check the Feed <span className="text-lg">→</span>
          </button>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-emerald-50 hover:shadow-xl hover:border-emerald-100 transition-all group">
          <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-inner">🔍</div>
          <h3 className="text-xl font-bold mb-2 text-emerald-900">Find Local Trails</h3>
          <p className="text-sm text-emerald-700 mb-6 leading-relaxed">Discover hidden woodland walks and nature reserves near your current location.</p>
          <button onClick={() => onNavigate('find-trails')} className="text-orange-600 font-bold text-sm hover:underline flex items-center gap-2">
            Open Scout Agent <span className="text-lg">→</span>
          </button>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-emerald-50 hover:shadow-xl hover:border-emerald-100 transition-all group">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-inner">🍄</div>
          <h3 className="text-xl font-bold mb-2 text-emerald-900">Trending Circles</h3>
          <p className="text-sm text-emerald-700 mb-6 leading-relaxed">Join active groups like 'Fungi Fans' or 'Rewilding Nerds' to nerd out together.</p>
          <button onClick={() => onNavigate('nerd-circles')} className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-2">
            Browse Circles <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      <section className="bg-emerald-50 p-10 rounded-[3rem] border border-emerald-100 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-emerald-900 mb-6">Our Community Values</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-emerald-800 font-medium">
            <li className="flex items-center gap-3"><span className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center text-[10px]">✓</span> Be curious, not preachy</li>
            <li className="flex items-center gap-3"><span className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center text-[10px]">✓</span> No shaming beginners</li>
            <li className="flex items-center gap-3"><span className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center text-[10px]">✓</span> Evidence over ego</li>
            <li className="flex items-center gap-3"><span className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center text-[10px]">✓</span> Respect wildlife above all</li>
          </ul>
        </div>
        <div className="w-full md:w-auto">
          <button onClick={() => onNavigate('about')} className="w-full md:w-auto px-10 py-4 bg-emerald-900 text-white rounded-2xl font-bold hover:bg-emerald-800 transition-colors shadow-lg">
            Read Full Guidelines
          </button>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-100vh) translateX(20vw); opacity: 0; }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}} />
    </div>
  );
};

export default Home;
