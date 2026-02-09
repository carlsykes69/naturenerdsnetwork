
import React from 'react';
import { Trail } from '../types';

const FindTrails: React.FC = () => {
  const trailDirectory: { category: string; trails: Partial<Trail>[] }[] = [
    {
      category: "National Trails (England & Wales)",
      trails: [
        { name: "Pennine Way", distance: "268 miles", description: "The 'backbone of England', high moorlands and rugged peaks." },
        { name: "South West Coast Path", distance: "630 miles", description: "Stunning coastal scenery from Somerset to Dorset." },
        { name: "Hadrian's Wall Path", distance: "84 miles", description: "Follow the Roman frontier through northern landscapes." },
        { name: "Cotswold Way", distance: "102 miles", description: "Rolling hills and honey-coloured limestone villages." },
        { name: "Thames Path", distance: "184 miles", description: "Follow the river from its source in the Cotswolds to London." },
        { name: "Offa's Dyke Path", distance: "177 miles", description: "The border between England and Wales through diverse terrain." },
        { name: "South Downs Way", distance: "100 miles", description: "Chalk ridges and sea views across Southern England." },
        { name: "Cleveland Way", distance: "109 miles", description: "Heather moorland meets dramatic Yorkshire coastline." },
      ]
    },
    {
      category: "The Great Outdoors (Scotland)",
      trails: [
        { name: "West Highland Way", distance: "96 miles", description: "Scotland's first long-distance route, Milngavie to Fort William." },
        { name: "The Great Glen Way", distance: "79 miles", description: "Fort William to Inverness along the Caledonian Canal." },
        { name: "Speyside Way", distance: "65 miles", description: "Follow the River Spey through the heart of whisky country." },
        { name: "Southern Upland Way", distance: "212 miles", description: "Coast-to-coast route through the rolling Southern Uplands." },
        { name: "Fife Coastal Path", distance: "117 miles", description: "Cliffs, beaches, and historic fishing villages." },
      ]
    },
    {
      category: "Regional Gems & Forest Walks",
      trails: [
        { name: "The New Forest", distance: "Various", description: "Ancient woodlands, heathlands and free-roaming ponies." },
        { name: "Sherwood Forest", distance: "Various", description: "Home of the Major Oak and legendary woodland paths." },
        { name: "Snowdonia / Eryri", distance: "Various", description: "Dramatic mountain ranges and glacial valleys." },
        { name: "Lake District Fells", distance: "Various", description: "The inspired landscape of Wainwright and Wordsworth." },
        { name: "The Broads", distance: "Various", description: "Waterways, windmills and rare wetland wildlife." },
        { name: "Epping Forest", distance: "Various", description: "London's 'Great Forest', ancient pollarded trees." },
        { name: "Cannock Chase", distance: "Various", description: "The UK's smallest AONB, beautiful pine forests." },
        { name: "Peak District (Dark Peak)", distance: "Various", description: "Wild gritstone edges and expansive peat bogs." },
        { name: "Box Hill", distance: "8 miles", description: "Iconic Surrey hills viewpoint and butterfly hotspot." },
      ]
    }
  ];

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-700">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-emerald-900 mb-2 font-serif italic">The Trail Directory</h2>
        <p className="text-emerald-700 font-medium italic">A community-curated collection of the UK's most iconic wild walks.</p>
      </div>

      <div className="space-y-12">
        {trailDirectory.map((group) => (
          <section key={group.category} className="space-y-6">
            <div className="flex items-center gap-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 whitespace-nowrap">{group.category}</h3>
              <div className="flex-1 h-px bg-emerald-100"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {group.trails.map((trail) => (
                <div key={trail.name} className="bg-white p-5 rounded-2xl border border-emerald-50 hover:border-emerald-200 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-default">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-emerald-900 text-sm leading-tight group-hover:text-emerald-600 transition-colors">{trail.name}</h4>
                    <span className="text-[9px] font-black bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full shrink-0">{trail.distance}</span>
                  </div>
                  <p className="text-[11px] text-emerald-700 leading-relaxed font-medium opacity-80">{trail.description}</p>
                  <div className="mt-4 pt-3 border-t border-emerald-50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-black text-emerald-300 uppercase tracking-widest">Explore Map</span>
                    <span className="text-xs">🗺️</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="pt-20 text-center opacity-30">
        <div className="flex justify-center gap-4">
          <div className="w-1 h-1 rounded-full bg-emerald-900"></div>
          <div className="w-1 h-1 rounded-full bg-emerald-900"></div>
          <div className="w-1 h-1 rounded-full bg-emerald-900"></div>
        </div>
        <p className="text-[10px] font-black uppercase tracking-widest text-emerald-900 mt-4">End of Directory</p>
      </div>
    </div>
  );
};

export default FindTrails;
