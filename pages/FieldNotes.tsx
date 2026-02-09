
import React, { useState } from 'react';
import { FieldNote, User } from '../types';

interface FieldNotesProps {
  notes: FieldNote[];
  currentUser: User;
  isJoined: boolean;
  onJoinClick: () => void;
  onAddNote: (note: FieldNote) => void;
}

const FieldNotes: React.FC<FieldNotesProps> = ({ notes, currentUser, isJoined, onJoinClick, onAddNote }) => {
  const [isDrafting, setIsDrafting] = useState(false);
  const [draft, setDraft] = useState({
    title: '',
    category: 'Observations',
    content: '',
  });

  const categories = ['Observations', 'Guides', 'Conservation', 'Folklore', 'Ecology'];

  const calculateReadTime = (text: string) => {
    const wpm = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wpm);
    return minutes < 1 ? '1 min read' : `${minutes} min read`;
  };

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isJoined) {
      onJoinClick();
      return;
    }
    
    if (!draft.title || !draft.content) return;

    const newNote: FieldNote = {
      id: 'fn-' + Date.now(),
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      title: draft.title,
      category: draft.category,
      readTime: calculateReadTime(draft.content),
      image: `https://images.unsplash.com/photo-${['1501854140801-50d01698950b', '1470071459604-3b5ec3a7fe05', '1441974231531-c6227db76b6e'][Math.floor(Math.random() * 3)]}?auto=format&fit=crop&q=80&w=800`,
      excerpt: draft.content.slice(0, 150) + (draft.content.length > 150 ? '...' : ''),
      content: draft.content,
      createdAt: Date.now(),
    };

    onAddNote(newNote);
    setDraft({ title: '', category: 'Observations', content: '' });
    setIsDrafting(false);
  };

  return (
    <div className="space-y-16 pb-32">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-emerald-100 pb-12">
        <div className="max-w-2xl text-center md:text-left">
          <h2 className="text-5xl font-bold text-emerald-900 mb-4 font-serif italic">Field Notes</h2>
          <p className="text-xl text-emerald-700 font-medium">The community's open-access journal for deep nature observations and scientific storytelling.</p>
        </div>
        <button 
          onClick={() => setIsDrafting(true)}
          className="px-10 py-5 bg-emerald-900 text-white rounded-2xl font-bold text-lg hover:bg-emerald-800 transition-all shadow-2xl shadow-emerald-900/20 active:scale-95 flex items-center gap-3 shrink-0"
        >
          <span className="text-2xl">✒️</span> Submit a Note
        </button>
      </div>

      {/* Drafting Desk Modal */}
      {isDrafting && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col h-[85vh] animate-in zoom-in-95">
            <div className="p-6 bg-emerald-50 border-b border-emerald-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📓</span>
                <h3 className="font-bold text-emerald-900">Contribution Desk</h3>
              </div>
              <button onClick={() => setIsDrafting(false)} className="w-10 h-10 rounded-full hover:bg-emerald-100 flex items-center justify-center text-emerald-400 font-bold transition-colors">✕</button>
            </div>
            
            <form onSubmit={handleSubmitDraft} className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Title of the Note</label>
                <input 
                  type="text" 
                  value={draft.title}
                  onChange={e => setDraft(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Mycorrhizal Networks in the Ancient Oak Forest"
                  className="w-full text-3xl font-bold text-emerald-900 placeholder:text-emerald-100 border-none outline-none bg-transparent font-serif italic"
                  required
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    type="button"
                    onClick={() => setDraft(p => ({ ...p, category: cat }))}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${draft.category === cat ? 'bg-emerald-900 text-white shadow-lg' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Your Deep Dive</label>
                <textarea 
                  value={draft.content}
                  onChange={e => setDraft(p => ({ ...p, content: e.target.value }))}
                  placeholder="Write from the heart. Share your data, your feelings, and your discoveries..."
                  className="w-full min-h-[300px] text-lg text-emerald-800 leading-relaxed border-none outline-none bg-transparent resize-none placeholder:text-emerald-50"
                  required
                />
              </div>
            </form>

            <div className="p-6 bg-emerald-50 border-t border-emerald-100 flex justify-between items-center">
               <p className="text-xs text-emerald-500 font-medium italic">Estimated {calculateReadTime(draft.content)}</p>
               <div className="flex gap-4">
                 <button onClick={() => setIsDrafting(false)} className="px-6 py-3 font-bold text-emerald-600 hover:text-emerald-800">Cancel</button>
                 <button 
                   onClick={handleSubmitDraft}
                   className="px-10 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-600/20"
                 >
                   Publish Note
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Notes Archive */}
      <div className="grid grid-cols-1 gap-20">
        {notes.map((note, idx) => (
          <article key={note.id} className="group flex flex-col md:flex-row gap-12 items-start animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[16/10] overflow-hidden rounded-[3rem] shadow-2xl shadow-emerald-900/10">
                <img 
                  src={note.image} 
                  alt={note.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                />
              </div>
              {/* Category Badge Floating */}
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-white/90 backdrop-blur shadow-sm px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-900 border border-emerald-50">
                  {note.category}
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-6 pt-4">
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
                <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                <span className="w-1 h-1 bg-emerald-200 rounded-full"></span>
                <span>{note.readTime}</span>
              </div>

              <h3 className="text-4xl md:text-5xl font-bold text-emerald-900 group-hover:text-emerald-600 transition-all leading-tight font-serif italic">
                {note.title}
              </h3>

              <div className="flex items-center gap-3">
                <img src={note.authorAvatar} alt="" className="w-8 h-8 rounded-full border border-emerald-100" />
                <p className="text-sm font-bold text-emerald-700 italic">
                  by {note.authorName}
                </p>
              </div>

              <p className="text-emerald-800 text-lg leading-relaxed line-clamp-3 md:line-clamp-4">
                {note.excerpt}
              </p>

              <button className="relative px-8 py-3 bg-emerald-50 text-emerald-900 font-bold rounded-full overflow-hidden group/btn hover:text-white transition-colors">
                <span className="relative z-10 flex items-center gap-2">Read Full Note <span>→</span></span>
                <div className="absolute inset-0 bg-emerald-900 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></div>
              </button>
            </div>
          </article>
        ))}

        {notes.length === 0 && (
          <div className="text-center py-32 space-y-6">
            <span className="text-7xl block">🪶</span>
            <h3 className="text-3xl font-bold text-emerald-900 font-serif italic">The journal awaits your ink...</h3>
            <p className="text-emerald-700 max-w-md mx-auto">Be the first contributor to our digital archive. Share your discoveries with the network.</p>
            <button 
              onClick={() => setIsDrafting(true)}
              className="px-8 py-3 bg-emerald-900 text-white rounded-full font-bold"
            >
              Start Drafting
            </button>
          </div>
        )}
      </div>

      {/* Decorative Footer Scroll */}
      <div className="flex flex-col items-center gap-4 opacity-20 py-20 pointer-events-none">
        <div className="w-px h-24 bg-emerald-900"></div>
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-900">Knowledge is Growth</span>
      </div>
    </div>
  );
};

export default FieldNotes;
