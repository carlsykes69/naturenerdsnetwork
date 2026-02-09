
import React, { useState } from 'react';

interface ActiveNerdsSidebarProps {
  onStartChat: () => void;
  onSendRequest: (nerd: any) => void;
  friendsIds: string[];
}

const ActiveNerdsSidebar: React.FC<ActiveNerdsSidebarProps> = ({ onStartChat, onSendRequest, friendsIds }) => {
  const [sentRequests, setSentRequests] = useState<string[]>([]);

  const activeNerds = [
    { id: 'u-fern', name: 'Fern Green', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fern', status: 'Spotting Birds' },
    { id: 'u-oakley', name: 'Oakley Ridge', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oakley', status: 'Hiking Peak Dist.' },
    { id: 'u-willow', name: 'Willow Bark', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Willow', status: 'Online' },
    { id: 'u-flint', name: 'Flint Stone', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Flint', status: 'In Nerd Circle' },
    { id: 'u-river', name: 'River Flow', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=River', status: 'Online' },
    { id: 'u-brook', name: 'Brook Trout', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Brook', status: 'Reading Field Notes' },
  ];

  const handleRequest = (nerd: any) => {
    onSendRequest(nerd);
    setSentRequests(prev => [...prev, nerd.id]);
  };

  return (
    <aside className="hidden xl:block w-72 border-l border-emerald-100 p-6 h-[calc(100vh-64px)] sticky top-16 bg-white/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-emerald-900 text-sm uppercase tracking-wider">Nerd's Active Now</h3>
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
      </div>

      <div className="space-y-4">
        {activeNerds.map((nerd) => {
          const isFriend = friendsIds.includes(nerd.id);
          const hasSent = sentRequests.includes(nerd.id);

          return (
            <div 
              key={nerd.id}
              className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-emerald-50 transition-colors group text-left"
            >
              <button 
                onClick={onStartChat}
                className="flex items-center gap-3 flex-1 overflow-hidden"
              >
                <div className="relative shrink-0">
                  <img src={nerd.avatar} alt="" className="w-10 h-10 rounded-full border border-emerald-100 bg-white" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-emerald-900 truncate group-hover:text-emerald-700">{nerd.name}</p>
                  <p className="text-[10px] text-emerald-500 truncate">{nerd.status}</p>
                </div>
              </button>

              {!isFriend && (
                <button 
                  onClick={() => !hasSent && handleRequest(nerd)}
                  disabled={hasSent}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    hasSent 
                    ? 'bg-emerald-50 text-emerald-300 cursor-default' 
                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-900 hover:text-white active:scale-90'
                  }`}
                  title={hasSent ? "Request Pending" : "Add Nerd to Habitat"}
                >
                  {hasSent ? '⏳' : '➕'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 p-4 bg-emerald-900 rounded-2xl text-white shadow-xl shadow-emerald-900/10">
        <h4 className="text-xs font-bold mb-2 uppercase opacity-80">Community Discovery</h4>
        <p className="text-[11px] leading-relaxed opacity-90">
          Click the ➕ icon to invite a fellow nerd to your local habitat circle!
        </p>
      </div>
    </aside>
  );
};

export default ActiveNerdsSidebar;
