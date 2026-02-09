
import React, { useState } from 'react';
import { User, Conversation, Message } from '../types';

interface DirectNotesProps {
  currentUser: User;
}

const DirectNotes: React.FC<DirectNotesProps> = ({ currentUser }) => {
  const [conversations] = useState<Conversation[]>([
    {
      id: 'c1',
      participant: {
        id: 'u2',
        name: 'Fern Green',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fern',
        isOnline: true,
        habitatSummary: '',
        coverImage: ''
      },
      lastMessage: 'Check out this hawk I saw!',
      unreadCount: 2,
      messages: [
        { id: 'm1', senderId: 'u2', text: `Hey ${currentUser.name.split(' ')[0]}!`, timestamp: '10:00 AM' },
        { id: 'm2', senderId: currentUser.id, text: 'Hey Fern! What is up?', timestamp: '10:05 AM' },
        { id: 'm3', senderId: 'u2', text: 'Check out this hawk I saw!', timestamp: '10:06 AM' },
      ]
    },
    {
      id: 'c2',
      participant: {
        id: 'u3',
        name: 'Oakley Ridge',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oakley',
        isOnline: false,
        habitatSummary: '',
        coverImage: ''
      },
      lastMessage: 'Thanks for the book recommendation.',
      unreadCount: 0,
      messages: []
    }
  ]);

  const [activeConversation, setActiveConversation] = useState<Conversation | null>(conversations[0]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;
    
    // In a real app, we would update state here.
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-160px)] bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden flex">
      {/* Conversation List */}
      <div className="w-80 border-r border-emerald-50 flex flex-col">
        <div className="p-4 border-b border-emerald-50 flex items-center justify-between">
          <h2 className="font-bold text-emerald-900">Direct Notes</h2>
          <button className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 hover:bg-emerald-200">
            ➕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => setActiveConversation(conv)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-emerald-50 transition-colors text-left border-b border-emerald-50/50 ${activeConversation?.id === conv.id ? 'bg-emerald-50 border-r-4 border-r-emerald-600' : ''}`}
            >
              <div className="relative shrink-0">
                <img src={conv.participant.avatar} alt="" className="w-12 h-12 rounded-full border border-emerald-100 bg-white" />
                {conv.participant.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-emerald-900 text-sm truncate">{conv.participant.name}</p>
                  {conv.unreadCount > 0 && (
                    <span className="bg-emerald-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-xs text-emerald-500 truncate">{conv.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {activeConversation ? (
        <div className="flex-1 flex flex-col bg-emerald-50/20">
          <div className="p-4 bg-white border-b border-emerald-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={activeConversation.participant.avatar} alt="" className="w-10 h-10 rounded-full border border-emerald-100" />
              <div>
                <h3 className="font-bold text-emerald-900 text-sm">{activeConversation.participant.name}</h3>
                <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">
                  {activeConversation.participant.isOnline ? 'Active Now' : 'Last seen recently'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-emerald-50 rounded-lg text-emerald-800" title="Start a Call">📞</button>
              <button className="p-2 hover:bg-emerald-50 rounded-lg text-emerald-800" title="Species Info">📖</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {activeConversation.messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm text-sm ${msg.senderId === currentUser.id ? 'bg-emerald-900 text-white rounded-br-none' : 'bg-white text-emerald-900 rounded-bl-none border border-emerald-50'}`}>
                  <p>{msg.text}</p>
                  <p className={`text-[9px] mt-1 ${msg.senderId === currentUser.id ? 'text-emerald-300' : 'text-emerald-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold animate-pulse">
              <span>🌿</span> Fern is typing...
            </div>
          </div>

          <div className="p-4 bg-white border-t border-emerald-50">
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <button type="button" className="text-2xl hover:scale-110 transition-transform">📸</button>
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Write a Direct Note..." 
                className="flex-1 bg-emerald-50 rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none border-none"
              />
              <button type="submit" className="bg-emerald-900 text-white px-6 py-2 rounded-full font-bold hover:bg-emerald-800 transition-colors">
                Send
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-emerald-50/10">
          <div className="text-6xl mb-6">📬</div>
          <h3 className="text-2xl font-bold text-emerald-900">Your Nest for Conversations</h3>
          <p className="text-emerald-700 max-w-sm">Select a fellow nerd from the list to start a private chat room about your latest sightings.</p>
        </div>
      )}
    </div>
  );
};

export default DirectNotes;
