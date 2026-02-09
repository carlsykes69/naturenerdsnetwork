
import React, { useState } from 'react';
import { PageType } from '../types';

interface NerdCirclesProps {
  onNavigate: (page: PageType) => void;
  isJoined: boolean;
  onJoinClick: () => void;
}

const NerdCircles: React.FC<NerdCirclesProps> = ({ onNavigate, isJoined, onJoinClick }) => {
  const [joinedCircles, setJoinedCircles] = useState<string[]>(['All Things Nature']);

  const circles = [
    { name: 'All Things Nature', members: '45.2k', type: 'General', icon: '🌍', color: 'bg-emerald-100' },
    { name: 'Bird Nerds', members: '12.4k', type: 'Expert-led', icon: '🦅', color: 'bg-sky-100' },
    { name: 'Fungi Fans', members: '8.2k', type: 'Community', icon: '🍄', color: 'bg-red-100' },
    { name: 'Bug Nerds', members: '5.1k', type: 'Active', icon: '🪲', color: 'bg-amber-100' },
    { name: 'Marine Nerds', members: '15.9k', type: 'Conservation', icon: '🐳', color: 'bg-blue-100' },
    { name: 'Rewilding Nerds', members: '24.1k', type: 'Movement', icon: '🦌', color: 'bg-emerald-200' },
    { name: 'Tree Huggers', members: '6.7k', type: 'Appreciation', icon: '🌳', color: 'bg-green-100' },
  ];

  const handleCircleAction = (circleName: string) => {
    if (!isJoined) {
      onJoinClick();
      return;
    }

    // Toggle joining logic
    const isAlreadyIn = joinedCircles.includes(circleName);
    if (!isAlreadyIn) {
      setJoinedCircles(prev => [...prev, circleName]);
      // Navigate to Habitat to show their updated profile/member card
      onNavigate('habitat');
    } else {
      setJoinedCircles(prev => prev.filter(name => name !== circleName));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-emerald-900">Nerd Circles</h2>
          <p className="text-emerald-700">Find your tribe and dive deep into your specific niche.</p>
        </div>
        <button 
          onClick={() => onNavigate('habitat')}
          className="px-6 py-2 bg-emerald-900 text-white rounded-full text-sm font-bold hover:bg-emerald-800 transition-colors"
        >
          Create New Circle
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {circles.map(circle => {
          const isJoinedInCircle = joinedCircles.includes(circle.name);
          return (
            <div key={circle.name} className="bg-white rounded-3xl p-6 border border-emerald-50 hover:shadow-lg transition-all cursor-pointer group flex flex-col">
              <div className={`w-16 h-16 ${circle.color} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-sm`}>
                {circle.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-1">{circle.name}</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{circle.type}</span>
                <span className="text-xs text-emerald-500 font-medium">
                  {isJoinedInCircle ? (parseFloat(circle.members) + 0.1).toFixed(1) + 'k' : circle.members} fellow nerds
                </span>
              </div>
              
              <div className="flex -space-x-2 mb-6 mt-auto">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${circle.name+i}`} className="w-8 h-8 rounded-full border-2 border-white object-cover bg-white shadow-sm" alt="" />
                ))}
                <div className="w-8 h-8 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-emerald-600 shadow-sm">
                  +1k
                </div>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleCircleAction(circle.name);
                }}
                className={`w-full py-3 rounded-xl font-bold transition-all shadow-sm ${
                  isJoinedInCircle 
                    ? 'bg-emerald-900 text-white hover:bg-emerald-950 ring-2 ring-emerald-900/10' 
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white'
                }`}
              >
                {isJoinedInCircle ? '✓ Joined (Go to My Habitat)' : 'Join Circle'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NerdCircles;
