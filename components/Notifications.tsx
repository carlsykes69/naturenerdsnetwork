
import React from 'react';

interface NotificationsProps {
  onClose: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ onClose }) => {
  const pings = [
    { id: 1, type: 'like', user: 'Fern Green', action: 'liked your sighting', time: '2m ago', icon: '🌿' },
    { id: 2, type: 'circle', user: 'Bird Nerds', action: 'posted a new Field Trip', time: '1h ago', icon: '🦅' },
    { id: 3, type: 'mention', user: 'Oakley', action: 'mentioned you in a Note', time: '3h ago', icon: '💬' },
    { id: 4, type: 'system', user: 'Network', action: 'Your expertise badge was verified!', time: '1d ago', icon: '🏆' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end p-4 pointer-events-none">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-emerald-100 flex flex-col pointer-events-auto overflow-hidden animate-in slide-in-from-right-10 duration-300">
        <div className="p-4 border-b border-emerald-50 flex justify-between items-center bg-emerald-900 text-white">
          <h3 className="font-bold">Nature Pings</h3>
          <button onClick={onClose} className="p-1 hover:bg-emerald-800 rounded-full">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {pings.map(ping => (
            <div key={ping.id} className="p-4 border-b border-emerald-50 hover:bg-emerald-50 transition-colors cursor-pointer flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-xl shrink-0">
                {ping.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm text-emerald-900">
                  <span className="font-bold">{ping.user}</span> {ping.action}
                </p>
                <p className="text-[10px] text-emerald-400 mt-1 font-bold uppercase tracking-wider">{ping.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-emerald-50 text-center">
          <button className="text-xs font-bold text-emerald-700 hover:underline">Mark all as read</button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
