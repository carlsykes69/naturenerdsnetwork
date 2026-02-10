
import React, { useState, useEffect, useRef } from 'react';
import { User, Conversation, Message } from '../types';

interface DirectNotesProps {
  currentUser: User;
  conversations: Conversation[];
  onUpdateConversations: (convs: Conversation[]) => void;
}

const DirectNotes: React.FC<DirectNotesProps> = ({ currentUser, conversations, onUpdateConversations }) => {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(conversations[0]?.id || null);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0] || null;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;
    
    const msg: Message = {
      id: 'm-' + Date.now(),
      senderId: currentUser.id,
      text: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === activeConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, msg],
          lastMessage: msg.text,
          unreadCount: 0
        };
      }
      return conv;
    });

    onUpdateConversations(updatedConversations);
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-160px)] bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden flex animate-in fade-in duration-500">
      {/* Conversation List */}
      <div className="w-80 border-r border-emerald-50 flex flex-col shrink-0">
        <div className="p-4 border-b border-emerald-50 flex items-center justify-between bg-emerald-50/30">
          <h2 className="font-bold text-emerald-900 text-sm uppercase tracking-widest">Direct Notes</h2>
          <button 
            className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 hover:bg-emerald-200 transition-all active:scale-90"
            onClick={() => alert("Searching for nerds in your area...")}
          >
            ➕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => setActiveConversationId(conv.id)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-emerald-50 transition-colors text-left border-b border-emerald-50/50 relative ${activeConversation?.id === conv.id ? 'bg-emerald-50' : ''}`}
            >
              {activeConversation?.id === conv.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-600"></div>
              )}
              <div className="relative shrink-0">
                <img src={conv.participant.avatar} alt="" className="w-12 h-12 rounded-full border border-emerald-100 bg-emerald-50" />
                {conv.participant.isOnline && (
                  <div className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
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
                <p className="text-xs text-emerald-500 truncate italic">{conv.lastMessage}</p>
              </div>
            </button>
          ))}
          {conversations.length === 0 && (
            <div className="p-12 text-center text-emerald-200 space-y-4">
              <span className="text-4xl block">📬</span>
              <p className="text-[10px] font-black uppercase tracking-widest">No Active Nestlings</p>
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      {activeConversation ? (
        <div className="flex-1 flex flex-col bg-emerald-50/10">
          <div className="p-4 bg-white border-b border-emerald-50 flex items-center justify-between shadow-sm relative z-10">
            <div className="flex items-center gap-3">
              <img src={activeConversation.participant.avatar} alt="" className="w-10 h-10 rounded-full border border-emerald-100 bg-emerald-50" />
              <div>
                <h3 className="font-bold text-emerald-900 text-sm">{activeConversation.participant.name}</h3>
                <p className="text-[10px] text-green-500 font-black uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Live in Habitat
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-xl hover:bg-emerald-50 flex items-center justify-center text-emerald-800 transition-colors" title="Audio call">📞</button>
              <button className="w-9 h-9 rounded-xl hover:bg-emerald-50 flex items-center justify-center text-emerald-800 transition-colors" title="Sighting data">📊</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar flex flex-col bg-white/50">
            <div className="text-center py-6">
              <span className="px-4 py-1.5 bg-emerald-900/5 text-emerald-400 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border border-emerald-900/5">
                Habitat Archive Initialized
              </span>
            </div>
            
            {activeConversation.messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                <div className={`max-w-[80%] p-4 rounded-[1.5rem] shadow-sm text-sm leading-relaxed ${msg.senderId === currentUser.id ? 'bg-emerald-900 text-white rounded-br-none' : 'bg-white text-emerald-900 rounded-bl-none border border-emerald-50'}`}>
                  <p>{msg.text}</p>
                  <div className={`text-[8px] mt-2 font-bold uppercase tracking-widest flex items-center gap-1 opacity-60 ${msg.senderId === currentUser.id ? 'text-emerald-100' : 'text-emerald-400'}`}>
                    <span>{msg.timestamp}</span>
                    <span>•</span>
                    <span>{msg.senderId === currentUser.id ? 'Local Vault' : 'Received'}</span>
                  </div>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-emerald-50 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
            <form onSubmit={handleSendMessage} className="flex gap-3 items-center">
              <button type="button" className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl hover:bg-emerald-900 hover:text-white transition-all text-xl flex items-center justify-center">📷</button>
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Etch a message in the Archive..." 
                className="flex-1 bg-emerald-50/50 rounded-2xl px-6 py-3.5 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:bg-white outline-none border border-emerald-50 transition-all"
              />
              <button 
                type="submit" 
                disabled={!newMessage.trim()}
                className="bg-emerald-900 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 disabled:opacity-30 transition-all shadow-xl shadow-emerald-900/10 active:scale-95"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-emerald-50/20 space-y-6">
          <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center text-6xl animate-bounce">📬</div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-emerald-900 font-serif italic">The Direct Note Nest</h3>
            <p className="text-emerald-700 max-w-sm mx-auto font-medium">Connect one-on-one with fellow observers. Your conversations are secured in your local Sanctuary Vault.</p>
          </div>
          <button 
            className="px-8 py-3 bg-emerald-900 text-white rounded-2xl font-bold shadow-xl hover:bg-emerald-800 transition-all active:scale-95"
            onClick={() => alert("Try chatting with Fern Green!")}
          >
            Start Observing Together
          </button>
        </div>
      )}
    </div>
  );
};

export default DirectNotes;
