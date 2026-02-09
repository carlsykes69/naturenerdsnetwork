
import React from 'react';

const GetInvolved: React.FC = () => {
  const pillars = [
    {
      title: 'Local Volunteering',
      icon: '🤝',
      description: 'Find local conservation groups looking for hands-on help with tree planting, trail maintenance, and habitat restoration.',
      action: 'Find Opportunities',
      color: 'emerald'
    },
    {
      title: 'Citizen Science',
      icon: '🔬',
      description: 'Contribute to global research by logging your sightings. Your data helps scientists track species migration and climate impact.',
      action: 'Start Surveying',
      color: 'blue'
    },
    {
      title: 'Direct Conservation',
      icon: '🌳',
      description: 'Support verified projects that buy and protect land for rewilding. Every contribution helps secure a wilder future.',
      action: 'Support Projects',
      color: 'orange'
    }
  ];

  const organizations = [
    { 
      name: 'RSPB', 
      desc: 'Protecting birds and nature across the UK and beyond.', 
      url: 'https://www.rspb.org.uk', 
      icon: '🦉' 
    },
    { 
      name: 'The Wildlife Trusts', 
      desc: 'Grassroots conservation for a wilder future in your area.', 
      url: 'https://www.wildlifetrusts.org', 
      icon: '🦊' 
    },
    { 
      name: 'Woodland Trust', 
      desc: 'Protecting, restoring, and creating woodland for wildlife.', 
      url: 'https://www.woodlandtrust.org.uk', 
      icon: '🌳' 
    },
    { 
      name: 'WWF', 
      desc: 'Building a future in which people and nature thrive.', 
      url: 'https://www.worldwildlife.org', 
      icon: '🐼' 
    },
    { 
      name: 'Conservation International', 
      desc: 'Protecting nature for the benefit of humanity.', 
      url: 'https://www.conservation.org', 
      icon: '🌍' 
    },
    { 
      name: 'National Trust', 
      desc: 'Caring for our historic houses and wild coastlines.', 
      url: 'https://www.nationaltrust.org.uk', 
      icon: '🏛️' 
    }
  ];

  return (
    <div className="space-y-20 pb-40">
      {/* Editorial Header */}
      <div className="max-w-3xl">
        <h2 className="text-5xl md:text-6xl font-bold text-emerald-900 mb-6 font-serif italic tracking-tight">Get Involved</h2>
        <p className="text-xl text-emerald-700 leading-relaxed font-medium">
          Nature isn't just something to watch—it's something to nurture. Explore how you can make a tangible difference today.
        </p>
      </div>

      {/* The Three Core Pillar Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {pillars.map(pillar => (
          <div key={pillar.title} className="bg-white rounded-[3rem] p-10 border border-emerald-50 shadow-sm hover:shadow-2xl hover:border-emerald-100 transition-all group flex flex-col h-full">
            <div className={`w-20 h-20 bg-${pillar.color}-50 rounded-[2rem] flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform shadow-inner`}>
              {pillar.icon}
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-4">{pillar.title}</h3>
            <p className="text-emerald-700 leading-relaxed mb-10 flex-1">{pillar.description}</p>
            <button className={`w-full py-4 bg-emerald-900 text-white rounded-2xl font-bold hover:bg-emerald-800 transition-all active:scale-95 shadow-lg`}>
              {pillar.action}
            </button>
          </div>
        ))}
      </div>

      {/* Important Links Section */}
      <section className="space-y-12 bg-emerald-50/50 p-12 md:p-20 rounded-[4rem] border border-emerald-100">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h3 className="text-3xl font-bold text-emerald-900 font-serif italic">Wild Alliances</h3>
          <p className="text-emerald-600 font-medium">We're stronger together. Connect with the organizations doing the heavy lifting for global conservation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map(org => (
            <a 
              key={org.name}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-[2rem] border border-emerald-100/50 flex flex-col gap-4 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">{org.icon}</span>
                <span className="text-emerald-300 group-hover:text-emerald-600 transition-colors">↗</span>
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 text-lg mb-1">{org.name}</h4>
                <p className="text-xs text-emerald-500 leading-relaxed font-medium">{org.desc}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="pt-10 flex justify-center">
          <div className="px-6 py-2 bg-white/50 backdrop-blur rounded-full border border-emerald-100 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
            Partner Directory • Updated Monthly
          </div>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="flex justify-center gap-12 py-10 opacity-20">
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
      </div>
    </div>
  );
};

export default GetInvolved;
