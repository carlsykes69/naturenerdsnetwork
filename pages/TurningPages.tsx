
import React, { useState, useRef } from 'react';
import { Book, User } from '../types';

interface TurningPagesProps {
  books: Book[];
  onAddBook: (book: Book) => void;
  currentUser: User;
  isJoined: boolean;
  onJoinClick: () => void;
}

const TurningPages: React.FC<TurningPagesProps> = ({ books, onAddBook, currentUser, isJoined, onJoinClick }) => {
  const [filter, setFilter] = useState<string>('All');
  const [isManaging, setIsManaging] = useState(false);
  const [joinedChallenge, setJoinedChallenge] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newBook, setNewBook] = useState<Partial<Book>>({
    title: '',
    author: '',
    category: 'Free',
    summary: '',
    price: '',
    readLink: '',
    coverImage: ''
  });

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewBook(prev => ({ ...prev, coverImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isJoined) {
      onJoinClick();
      return;
    }
    
    if (!newBook.title || !newBook.author || !newBook.coverImage) {
      alert("Please provide a title, author, and cover image.");
      return;
    }

    const book: Book = {
      id: 'b-' + Date.now(),
      title: newBook.title!,
      author: newBook.author!,
      category: newBook.category as Book['category'],
      summary: newBook.summary || '',
      price: newBook.price,
      readLink: newBook.readLink,
      coverImage: newBook.coverImage!,
      sellerId: currentUser.id,
      sellerName: currentUser.name
    };

    onAddBook(book);
    setNewBook({ title: '', author: '', category: 'Free', summary: '', price: '', readLink: '', coverImage: '' });
    setIsManaging(false);
  };

  const handleJoinChallenge = () => {
    if (!isJoined) {
      onJoinClick();
      return;
    }
    setJoinedChallenge(true);
  };

  const filteredBooks = books.filter(b => 
    filter === 'All' || 
    (filter === 'Free' && b.category === 'Free') ||
    (filter === 'For Sale' && b.category === 'For Sale') ||
    (filter === 'Classics' && b.category === 'Classic')
  );

  return (
    <div className="space-y-16 pb-40">
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border-b border-emerald-100 pb-12">
        <div className="max-w-2xl">
          <h2 className="text-6xl font-bold text-emerald-900 mb-4 font-serif italic tracking-tight">Turning Pages</h2>
          <p className="text-xl text-emerald-700 font-medium">Community curated knowledge, from ancient field guides to modern ecological manifestos.</p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="bg-emerald-50 p-1.5 rounded-2xl flex border border-emerald-100">
            {['All', 'Free', 'For Sale', 'Classics'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${filter === f ? 'bg-white text-emerald-900 shadow-md' : 'text-emerald-600 hover:bg-white/50'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsManaging(true)}
            className="px-8 py-4 bg-emerald-900 text-white rounded-2xl font-bold shadow-2xl shadow-emerald-900/20 hover:bg-emerald-800 transition-all flex items-center gap-3"
          >
            <span>📚</span> Manage My Library
          </button>
        </div>
      </div>

      {/* Listing Form Modal */}
      {isManaging && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-md">
          <div className="w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
            <div className="p-8 bg-emerald-50 border-b border-emerald-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-emerald-900 font-serif italic">The Librarian's Desk</h3>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-widest mt-1">List a title for the network</p>
              </div>
              <button onClick={() => setIsManaging(false)} className="w-10 h-10 rounded-full hover:bg-emerald-100 flex items-center justify-center font-bold text-emerald-400">✕</button>
            </div>
            
            <form onSubmit={handleAddBookSubmit} className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-12 custom-scrollbar">
              <div className="space-y-6">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative aspect-[3/4] bg-emerald-50 rounded-[2.5rem] border-4 border-dashed border-emerald-100 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-300 transition-all overflow-hidden"
                >
                  {newBook.coverImage ? (
                    <>
                      <img src={newBook.coverImage} className="w-full h-full object-cover" alt="Preview" />
                      <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-bold transition-opacity">
                        Change Cover Art
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-6xl mb-4 group-hover:scale-125 transition-transform">🖼️</span>
                      <p className="font-bold text-emerald-800">Upload Cover Art</p>
                      <p className="text-[10px] text-emerald-400 uppercase font-black tracking-widest mt-2">Portrait Orientation Best</p>
                    </>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleCoverUpload} className="hidden" accept="image/*" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Book Title</label>
                  <input 
                    type="text" 
                    value={newBook.title}
                    onChange={e => setNewBook(p => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Mycology for Beginners"
                    className="w-full p-4 bg-emerald-50/50 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 font-serif italic text-lg"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Author</label>
                  <input 
                    type="text" 
                    value={newBook.author}
                    onChange={e => setNewBook(p => ({ ...p, author: e.target.value }))}
                    placeholder="Your Name or the Original Author"
                    className="w-full p-4 bg-emerald-50/50 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Access Type</label>
                    <select 
                      value={newBook.category}
                      onChange={e => setNewBook(p => ({ ...p, category: e.target.value as Book['category'] }))}
                      className="w-full p-4 bg-emerald-50/50 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50"
                    >
                      <option value="Free">Free to Read</option>
                      <option value="For Sale">For Sale</option>
                      <option value="Classic">Classic Work</option>
                    </select>
                  </div>
                  {newBook.category === 'For Sale' ? (
                    <div className="space-y-2 animate-in slide-in-from-left-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Price</label>
                      <input 
                        type="text" 
                        value={newBook.price}
                        onChange={e => setNewBook(p => ({ ...p, price: e.target.value }))}
                        placeholder="£12.50"
                        className="w-full p-4 bg-orange-50/50 rounded-2xl outline-none border border-orange-100 text-orange-700 font-bold"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2 animate-in slide-in-from-left-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Reading Link</label>
                      <input 
                        type="url" 
                        value={newBook.readLink}
                        onChange={e => setNewBook(p => ({ ...p, readLink: e.target.value }))}
                        placeholder="Google Docs, PDF, or ePub URL"
                        className="w-full p-4 bg-blue-50/50 rounded-2xl outline-none border border-blue-100 text-blue-700 font-bold"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 ml-2">Short Summary</label>
                  <textarea 
                    value={newBook.summary}
                    onChange={e => setNewBook(p => ({ ...p, summary: e.target.value }))}
                    className="w-full h-32 p-4 bg-emerald-50/50 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 border border-emerald-50 resize-none text-sm"
                    placeholder="Tell the community what this book covers..."
                  />
                </div>
              </div>
            </form>

            <div className="p-8 bg-white border-t border-emerald-50 flex justify-end gap-4">
              <button onClick={() => setIsManaging(false)} className="px-8 py-3 font-bold text-emerald-600 hover:text-emerald-800">Cancel</button>
              <button 
                onClick={handleAddBookSubmit}
                className="px-12 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-600/20"
              >
                List Title
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Shelves */}
      <div className="space-y-24">
        {/* Featured Shelf */}
        {filter === 'All' && (
          <section className="space-y-10">
            <div className="flex items-center gap-4">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-emerald-400">Featured Stack</h3>
              <div className="flex-1 h-px bg-emerald-100"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {books.filter(b => b.category === 'Featured' || b.category === 'Classic').map(book => (
                <div key={book.id} className="group flex flex-col items-center text-center space-y-6">
                  <div className="relative perspective-1000">
                    <div className="w-56 aspect-[3/4.5] bg-white rounded-lg shadow-[20px_20px_40px_-15px_rgba(0,0,0,0.3)] overflow-hidden transform group-hover:-rotate-y-12 group-hover:scale-105 transition-all duration-700 border-l-8 border-emerald-900/10">
                      <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                    {/* Spine Shadow Effect */}
                    <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/20 to-transparent"></div>
                  </div>
                  <div className="max-w-[240px]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500 mb-2 block">{book.category}</span>
                    <h4 className="text-2xl font-bold text-emerald-900 leading-tight mb-2 font-serif italic">{book.title}</h4>
                    <p className="text-sm text-emerald-600 font-medium mb-4">by {book.author}</p>
                    <button className="px-6 py-2 bg-emerald-100 text-emerald-900 rounded-full text-xs font-bold hover:bg-emerald-900 hover:text-white transition-all">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Community Shelves */}
        <section className="space-y-10">
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-emerald-400">Community Exchange & Archive</h3>
            <div className="flex-1 h-px bg-emerald-100"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {filteredBooks.filter(b => b.category === 'Free' || b.category === 'For Sale').map(book => (
              <div key={book.id} className="bg-white rounded-[2rem] border border-emerald-100 p-6 flex flex-col shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all group">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative">
                  <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter backdrop-blur shadow-sm ${book.category === 'Free' ? 'bg-blue-500/80 text-white' : 'bg-orange-500/80 text-white'}`}>
                      {book.category === 'Free' ? 'Free Access' : book.price}
                    </span>
                  </div>
                </div>
                <h4 className="font-bold text-emerald-900 leading-tight mb-1 font-serif italic group-hover:text-emerald-600 transition-colors">{book.title}</h4>
                <p className="text-[10px] text-emerald-400 font-bold mb-4 uppercase tracking-widest">{book.author}</p>
                <p className="text-xs text-emerald-700 line-clamp-2 mb-6 leading-relaxed italic opacity-80">{book.summary}</p>
                
                <div className="mt-auto space-y-3">
                  {book.category === 'Free' ? (
                    <a 
                      href={book.readLink || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full py-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-900 hover:text-white transition-all"
                    >
                      Open Digital Copy ↗
                    </a>
                  ) : (
                    <button className="w-full py-3 bg-emerald-900 text-white text-xs font-bold rounded-xl hover:bg-emerald-800 transition-all flex items-center justify-center gap-2">
                      Contact Seller
                    </button>
                  )}
                  {book.sellerName && (
                    <p className="text-[9px] text-emerald-300 text-center font-bold uppercase">Listed by {book.sellerName}</p>
                  )}
                </div>
              </div>
            ))}
            
            {/* "Add New" Card */}
            <button 
              onClick={() => setIsManaging(true)}
              className="group border-4 border-dashed border-emerald-100 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all h-full min-h-[420px]"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                📚
              </div>
              <div>
                <h4 className="font-bold text-emerald-900">List Your Own</h4>
                <p className="text-xs text-emerald-600 mt-2 px-4">Share your field guides or sell pre-loved nature classics.</p>
              </div>
            </button>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="bg-emerald-900 rounded-[3.5rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 origin-top-right pointer-events-none"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
            <div className="space-y-4">
              <span className="px-5 py-2 bg-orange-500 text-white text-[11px] font-black uppercase tracking-widest rounded-full inline-block">Winter Challenge</span>
              <h3 className="text-5xl md:text-6xl font-bold font-serif italic leading-tight">The Migration Reading List</h3>
              <p className="text-xl text-emerald-100 leading-relaxed opacity-90 max-w-2xl mx-auto">
                Join 1,200 fellow nerds in reading three fundamental texts on avian navigation. Finish by February to earn your "Winged Words" expertise badge.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-sm space-y-6">
              <div className="flex justify-between items-end mb-2">
                <div className="text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-1">Community Goal</p>
                  <p className="text-2xl font-bold">Progress toward Collective Badge</p>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-black text-orange-400">{joinedChallenge ? '75' : '74'}%</span>
                </div>
              </div>
              
              <div className="h-6 bg-white/10 rounded-full overflow-hidden border border-white/5 p-1">
                <div 
                  className="h-full bg-orange-500 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-1000 ease-out" 
                  style={{ width: joinedChallenge ? '75%' : '74%' }}
                ></div>
              </div>
              
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-emerald-400">
                <span>0 Members</span>
                <span>2,000 Members Target</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <button 
                onClick={handleJoinChallenge}
                disabled={joinedChallenge}
                className={`px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl flex items-center gap-3 ${
                  joinedChallenge 
                  ? 'bg-emerald-500 text-white cursor-default scale-95' 
                  : 'bg-white text-emerald-900 hover:bg-emerald-50 hover:-translate-y-1 active:scale-95'
                }`}
              >
                {joinedChallenge ? (
                  <><span>✓</span> Challenge Joined!</>
                ) : (
                  <><span>📖</span> Join the Challenge</>
                )}
              </button>
              {joinedChallenge && (
                <p className="text-emerald-300 font-bold italic animate-in fade-in slide-in-from-left-4">
                  Welcome aboard! Your first reading is now in your Habitat.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Decorative Footer */}
      <div className="flex justify-center gap-12 py-10 opacity-20">
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
         <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
      </div>
    </div>
  );
};

export default TurningPages;
