
import React, { useState, useEffect, useRef } from 'react';
import { Sighting, User, PageType, DB_NAME, Comment } from '../types';

interface WildFeedProps {
  currentUser: User;
  isJoined: boolean;
  onJoinClick: () => void;
  sightings: Sighting[];
  onAddSighting: (sighting: Sighting) => void;
  onUpdateSighting: (sighting: Sighting) => void;
  onDeleteSighting: (id: string) => void;
  friendsList: any[];
  pendingRequests: any[];
  onAcceptRequest: (id: string) => void;
  onNavigate: (page: PageType) => void;
}

interface CommunityReel {
  id: string;
  name: string;
  avatar: string;
  color: string;
  update: {
    image: string;
    caption: string;
    location: string;
  };
}

type FeedTab = 'home' | 'friends' | 'invite';

const WildFeed: React.FC<WildFeedProps> = ({ 
  currentUser, 
  isJoined, 
  onJoinClick, 
  sightings, 
  onAddSighting, 
  onUpdateSighting, 
  onDeleteSighting,
  friendsList,
  pendingRequests,
  onAcceptRequest,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<FeedTab>('home');
  const [newSightingContent, setNewSightingContent] = useState('');
  const [mediaPreview, setMediaPreview] = useState<{url: string, type: 'image' | 'video', isUrl?: boolean} | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const [isReadingMedia, setIsReadingMedia] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlField, setShowUrlField] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [currentCommentText, setCurrentCommentText] = useState('');
  
  // Reel Viewer State
  const [selectedReel, setSelectedReel] = useState<CommunityReel | null>(null);
  const [reelProgress, setReelProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);

  const communityReels: CommunityReel[] = [
    { 
      id: 'r1', 
      name: 'Fern', 
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fern', 
      color: 'border-emerald-500',
      update: {
        image: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800',
        caption: 'Rare Kingfisher spotted near the old mill! 🐦✨',
        location: 'River Lea'
      }
    },
    { 
      id: 'r2', 
      name: 'Oakley', 
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oakley', 
      color: 'border-orange-500',
      update: {
        image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=800',
        caption: 'Found an incredible cluster of Amanita today. 🍄',
        location: 'New Forest'
      }
    },
    { 
      id: 'r3', 
      name: 'Willow', 
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Willow', 
      color: 'border-blue-500',
      update: {
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
        caption: 'The mist over the valley this morning was purely magical.',
        location: 'Peak District'
      }
    },
    { 
      id: 'r4', 
      name: 'Flint', 
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Flint', 
      color: 'border-emerald-500',
      update: {
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
        caption: 'Checking the local limestone for fossils! 🔍🪨',
        location: 'Dorset Coast'
      }
    },
    { 
      id: 'r5', 
      name: 'River', 
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=River', 
      color: 'border-emerald-500',
      update: {
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
        caption: 'Summit vibes. The air is so crisp up here.',
        location: 'Snowdonia'
      }
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex(prev => (prev + 1) % wildAlerts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Reel Progress Logic
  useEffect(() => {
    let interval: any;
    if (selectedReel) {
      setReelProgress(0);
      interval = setInterval(() => {
        setReelProgress(prev => {
          if (prev >= 100) {
            setSelectedReel(null);
            return 100;
          }
          return prev + 1;
        });
      }, 50); // 5 seconds total
    }
    return () => clearInterval(interval);
  }, [selectedReel]);

  const wildAlerts = [
    "🔭 RARE: Osprey pair spotted nesting at Rutland Water",
    "🍄 ALERT: Exceptional puffball growth in New Forest",
    "🦉 LIVE: Tawny owl active early tonight in Epping",
    "🦋 UPDATE: Swallowtail migration ahead of schedule",
    "🦊 SIGHTING: Fox cubs playing in Islington garden"
  ];

  const getTimeAgo = (timestamp: number | string) => {
    const time = typeof timestamp === 'string' ? new Date(timestamp).getTime() : timestamp;
    const seconds = Math.floor((Date.now() - time) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const handleLike = (sighting: Sighting) => {
    if (!isJoined) return onJoinClick();
    onUpdateSighting({
      ...sighting,
      likes: (sighting.likes || 0) + 1
    });
  };

  const handleScientificVerify = (sighting: Sighting) => {
    if (!isJoined) return onJoinClick();
    if (sighting.content.includes('Verified')) return;
    onUpdateSighting({
      ...sighting,
      content: sighting.content + ' [Peer Verified √]',
      likes: (sighting.likes || 0) + 1
    });
  };

  const handleAddNote = (sighting: Sighting) => {
    if (!isJoined) return onJoinClick();
    if (!currentCommentText.trim()) return;

    const newComment: Comment = {
      id: 'note-' + Date.now(),
      authorName: currentUser.name,
      content: currentCommentText.trim(),
      timestamp: new Date().toISOString()
    };

    onUpdateSighting({
      ...sighting,
      comments: [...(sighting.comments || []), newComment]
    });

    setCurrentCommentText('');
    setActiveCommentId(null);
  };

  const compressImage = (dataUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 1200;
        if (width > height && width > maxDim) { height *= maxDim / width; width = maxDim; }
        else if (height > maxDim) { width *= maxDim / height; height = maxDim; }
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d')?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = dataUrl;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsReadingMedia(true);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const raw = ev.target?.result as string;
      const type = file.type.startsWith('video/') ? 'video' : 'image';
      const finalUrl = type === 'image' ? await compressImage(raw) : raw;
      setMediaPreview({ url: finalUrl, type });
      setIsReadingMedia(false);
      composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    reader.readAsDataURL(file);
  };

  const handleUrlSubmit = () => {
    if (!urlInput.trim()) return;
    const isVideo = urlInput.match(/\.(mp4|webm|ogg)$/i) || urlInput.includes('youtube.com') || urlInput.includes('vimeo.com');
    setMediaPreview({ url: urlInput, type: isVideo ? 'video' : 'image', isUrl: true });
    setUrlInput('');
    setShowUrlField(false);
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePost = () => {
    if (!isJoined) return onJoinClick();
    if (!newSightingContent.trim() && !mediaPreview) return;
    setIsPosting(true);
    setTimeout(() => {
      onAddSighting({
        id: 'post-' + Date.now(),
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorAvatar: currentUser.avatar,
        content: newSightingContent,
        image: mediaPreview?.type === 'image' ? mediaPreview.url : undefined,
        video: mediaPreview?.type === 'video' ? mediaPreview.url : undefined,
        createdAt: Date.now(),
        likes: 0,
        comments: []
      });
      setNewSightingContent('');
      setMediaPreview(null);
      setIsPosting(false);
      setActiveTab('home');
    }, 100);
  };

  const handleReelClick = () => {
    if (!isJoined) {
      onJoinClick();
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/*" className="hidden" />

      {/* Immersive Reel Viewer Modal */}
      {selectedReel && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center animate-in fade-in duration-300">
           <div className="relative w-full max-w-lg h-[80vh] bg-emerald-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col group/reel">
              {/* Progress Bar */}
              <div className="absolute top-4 left-6 right-6 z-20 flex gap-1">
                <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white transition-all duration-100 ease-linear" style={{ width: `${reelProgress}%` }}></div>
                </div>
              </div>

              {/* Header */}
              <div className="absolute top-8 left-6 right-6 z-20 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                  <img src={selectedReel.avatar} className="w-10 h-10 rounded-full border-2 border-white/30 bg-white" alt="" />
                  <div>
                    <p className="font-bold text-sm tracking-tight">{selectedReel.name}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300 flex items-center gap-1">
                      <span>📍</span> {selectedReel.update.location}
                    </p>
                  </div>
                </div>
                <button onClick={() => setSelectedReel(null)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">✕</button>
              </div>

              {/* Content */}
              <img src={selectedReel.update.image} className="flex-1 object-cover w-full h-full" alt="Reel discovery" />
              
              {/* Footer Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-20">
                 <p className="text-xl text-white font-medium leading-relaxed italic drop-shadow-md">"{selectedReel.update.caption}"</p>
                 <div className="mt-6 flex gap-4">
                    <button className="flex-1 py-3 bg-emerald-500/80 backdrop-blur-md text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all">Send Note</button>
                    <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-xl">🔭</button>
                 </div>
              </div>
           </div>
           {/* Click sides to navigate (Simulated) */}
           <button onClick={() => setSelectedReel(null)} className="absolute inset-y-0 left-0 w-1/4 z-10" />
           <button onClick={() => setSelectedReel(null)} className="absolute inset-y-0 right-0 w-1/4 z-10" />
        </div>
      )}

      {/* Live Wild Pulse Ticker */}
      <div className="bg-emerald-900 text-white py-2 px-4 rounded-2xl shadow-xl flex items-center gap-4 overflow-hidden border border-emerald-800">
        <span className="flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <div className="flex-1 whitespace-nowrap overflow-hidden relative h-4">
          <p key={tickerIndex} className="text-[10px] font-black uppercase tracking-widest animate-in slide-in-from-bottom-2 fade-in duration-500">
            {wildAlerts[tickerIndex]}
          </p>
        </div>
        <span className="text-[9px] font-bold text-emerald-400 opacity-50 uppercase tracking-widest hidden sm:block">Live Reports</span>
      </div>

      {/* Nerd Reels (Stories) */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
        <div 
          className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer" 
          onClick={handleReelClick}
        >
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-300 p-1 flex items-center justify-center bg-white group-hover:border-emerald-600 group-hover:bg-emerald-50 transition-all">
            <span className="text-xl group-hover:scale-125 transition-transform">➕</span>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 text-center">My Reel</span>
        </div>
        {communityReels.map((reel) => (
          <div 
            key={reel.id} 
            className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer"
            onClick={() => setSelectedReel(reel)}
          >
            <div className={`w-16 h-16 rounded-full border-2 ${reel.color} p-0.5 flex items-center justify-center bg-white shadow-lg group-hover:scale-105 group-active:scale-95 transition-all`}>
              <img src={reel.avatar} className="w-full h-full rounded-full object-cover" alt="" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-900">{reel.name}</span>
          </div>
        ))}
      </div>

      {/* Top Navigation Tabs */}
      <div className="bg-white p-2 rounded-[2rem] shadow-sm border border-emerald-50 flex gap-1">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'home' ? 'bg-emerald-900 text-white shadow-lg' : 'text-emerald-600 hover:bg-emerald-50'}`}
        >
          <span>🏠</span> Home
        </button>
        <button 
          onClick={() => setActiveTab('friends')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all relative ${activeTab === 'friends' ? 'bg-emerald-900 text-white shadow-lg' : 'text-emerald-600 hover:bg-emerald-50'}`}
        >
          <span>🐾</span> Friends
          {pendingRequests.length > 0 && (
            <span className="absolute top-2 right-4 w-2 h-2 bg-orange-500 rounded-full border-2 border-white animate-pulse"></span>
          )}
        </button>
        <button 
          onClick={() => setActiveTab('invite')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'invite' ? 'bg-emerald-900 text-white shadow-lg' : 'text-emerald-600 hover:bg-emerald-50'}`}
        >
          <span>🤝</span> Invite
        </button>
      </div>

      {activeTab === 'home' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Post Composer */}
          <div ref={composerRef} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-emerald-50 relative overflow-hidden group">
            <div className="flex gap-4">
              <img src={currentUser.avatar} className="w-14 h-14 rounded-full border-2 border-emerald-100 shrink-0 object-cover shadow-sm" alt="" />
              <div className="flex-1 space-y-4">
                <textarea 
                  value={newSightingContent}
                  onChange={(e) => setNewSightingContent(e.target.value)}
                  placeholder={`Share a discovery, ${currentUser.name.split(' ')[0]}...`}
                  className="w-full min-h-[120px] text-emerald-900 placeholder:text-emerald-200 outline-none resize-none text-xl font-medium bg-transparent"
                />
                
                {showUrlField && (
                  <div className="flex gap-2 animate-in slide-in-from-top-2 p-1 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <input 
                      type="text" 
                      value={urlInput} 
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="Paste any web link..."
                      className="flex-1 bg-transparent rounded-xl px-4 py-2 text-sm outline-none"
                    />
                    <button onClick={handleUrlSubmit} className="px-6 py-2 bg-emerald-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest">Link</button>
                  </div>
                )}

                {mediaPreview && (
                  <div className="relative rounded-[2rem] overflow-hidden border border-emerald-100 group shadow-lg">
                    {mediaPreview.type === 'image' ? (
                      <img src={mediaPreview.url} className="w-full h-64 object-cover" alt="Preview" />
                    ) : (
                      <video src={mediaPreview.url} className="w-full h-64 object-cover" controls />
                    )}
                    <button onClick={() => setMediaPreview(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-all">✕</button>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isReadingMedia}
                      className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center hover:bg-emerald-900 hover:text-white transition-all shadow-sm"
                      title="Upload Nature Media"
                    >
                      {isReadingMedia ? '⌛' : '📸'}
                    </button>
                    <button 
                      onClick={() => setShowUrlField(!showUrlField)}
                      className="w-12 h-12 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all shadow-sm"
                      title="Link from External Site"
                    >
                      🔗
                    </button>
                  </div>
                  <button 
                    onClick={handlePost}
                    disabled={isPosting || (!newSightingContent.trim() && !mediaPreview)}
                    className="px-10 py-4 bg-emerald-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 disabled:opacity-30 transition-all shadow-2xl active:scale-95"
                  >
                    {isPosting ? 'Publishing...' : 'Broadcast to Wild'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* The Feed */}
          <div className="space-y-8 pb-32">
            {sightings.map(sighting => (
              <article key={sighting.id} className="bg-white rounded-[2.5rem] shadow-sm border border-emerald-50 overflow-hidden group animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img src={sighting.authorAvatar} className="w-12 h-12 rounded-2xl border border-emerald-50 object-cover shadow-sm" alt="" />
                    <div>
                      <h4 className="font-bold text-emerald-900 text-sm tracking-tight">{sighting.authorName}</h4>
                      <p className="text-[10px] text-emerald-300 font-black uppercase tracking-widest">{getTimeAgo(sighting.createdAt)}</p>
                    </div>
                  </div>
                  <button onClick={() => onDeleteSighting(sighting.id)} className="p-3 text-emerald-100 hover:text-red-400 hover:bg-red-50 rounded-2xl transition-all">🗑️</button>
                </div>
                
                {sighting.content && (
                  <div className="px-6 pb-5 space-y-2">
                    <p className="text-base text-emerald-800 font-medium leading-relaxed">{sighting.content}</p>
                    {sighting.content.includes('[Peer Verified √]') && (
                      <span className="inline-block px-3 py-1 bg-emerald-900 text-emerald-300 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-800 animate-in zoom-in-75">
                         Verified Species Identity √
                      </span>
                    )}
                  </div>
                )}
                
                {sighting.image && (
                  <div className="bg-emerald-50 flex justify-center border-y border-emerald-50/50">
                    <img src={sighting.image} className="w-full max-h-[600px] object-contain group-hover:scale-[1.01] transition-transform duration-700" alt="Discovery" loading="lazy" />
                  </div>
                )}
                
                {sighting.video && (
                  <div className="bg-black flex justify-center border-y border-emerald-950">
                    <video src={sighting.video} controls className="w-full max-h-[600px]" preload="none" />
                  </div>
                )}

                <div className="p-3 space-y-3">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleLike(sighting)}
                      className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:bg-emerald-900 hover:text-white rounded-2xl transition-all shadow-sm bg-white active:scale-95"
                    >
                      🔭 {sighting.likes || 0} Wow
                    </button>
                    <button 
                      onClick={() => handleScientificVerify(sighting)}
                      className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all shadow-sm active:scale-95 ${sighting.content.includes('Verified') ? 'bg-emerald-900 text-white' : 'text-emerald-600 hover:bg-emerald-900 hover:text-white bg-white'}`}
                    >
                      🔬 Scientific
                    </button>
                    <button 
                      onClick={() => {
                        if (!isJoined) return onJoinClick();
                        setActiveCommentId(activeCommentId === sighting.id ? null : sighting.id);
                        setCurrentCommentText('');
                      }}
                      className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all shadow-sm active:scale-95 relative overflow-hidden ${activeCommentId === sighting.id ? 'bg-emerald-900 text-white' : 'text-emerald-600 hover:bg-emerald-900 hover:text-white bg-white'}`}
                    >
                      💬 Note {(sighting.comments?.length || 0) > 0 && `(${sighting.comments.length})`}
                      {(sighting.comments?.length || 0) > 0 && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>}
                    </button>
                  </div>

                  {activeCommentId === sighting.id && (
                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in slide-in-from-top-2">
                       <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={currentCommentText}
                          onChange={(e) => setCurrentCommentText(e.target.value)}
                          placeholder="Add your note to this habitat..."
                          className="flex-1 p-3 bg-white rounded-xl border border-emerald-100 outline-none text-xs text-emerald-900"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddNote(sighting);
                          }}
                        />
                        <button 
                          onClick={() => handleAddNote(sighting)}
                          className="px-4 bg-emerald-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest"
                        >
                          Post
                        </button>
                       </div>
                       <p className="text-[8px] font-bold text-emerald-400 uppercase mt-2 text-center tracking-widest">Press Enter to contribute to the Archive</p>
                    </div>
                  )}

                  {/* Comments Display (Field Thread) */}
                  {(sighting.comments?.length || 0) > 0 && (
                    <div className="mt-4 space-y-2 px-3 pb-2 border-t border-emerald-50 pt-4">
                      <p className="text-[9px] font-black uppercase tracking-widest text-emerald-300 mb-2">Field Thread</p>
                      {sighting.comments.map((comment) => (
                        <div key={comment.id} className="bg-emerald-50/40 p-3 rounded-xl border border-emerald-100/30 animate-in fade-in">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold text-emerald-900">{comment.authorName}</span>
                            <span className="text-[8px] text-emerald-400 font-bold uppercase">{getTimeAgo(comment.timestamp)}</span>
                          </div>
                          <p className="text-xs text-emerald-700 leading-relaxed italic">{comment.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}

            {sightings.length === 0 && (
              <div className="py-20 text-center space-y-4 opacity-50 grayscale">
                <span className="text-6xl">🌲</span>
                <p className="font-bold text-emerald-900">The forest is quiet... be the first to speak.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'friends' && (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
          <div className="bg-emerald-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden shadow-xl">
             <h3 className="text-3xl font-bold font-serif italic mb-2">My Circle</h3>
             <p className="text-emerald-300 font-medium">Your trusted fellow nerds and pending connections.</p>
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          </div>

          {pendingRequests.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Habitat Requests</h4>
              <div className="grid grid-cols-1 gap-4">
                {pendingRequests.map(request => (
                  <div key={request.id} className="bg-orange-50 p-6 rounded-3xl border border-orange-100 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <img src={request.avatar} alt="" className="w-14 h-14 rounded-2xl border-2 border-white shadow-sm" />
                      <div>
                        <h4 className="font-bold text-emerald-900">{request.name}</h4>
                        <p className="text-xs text-orange-600 font-bold uppercase tracking-widest">{request.tag}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => onAcceptRequest(request.id)}
                        className="px-6 py-2 bg-emerald-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-md"
                      >
                        Accept
                      </button>
                      <button 
                        onClick={() => alert(`Special Invite sent to ${request.name}!`)}
                        className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-md"
                      >
                        Send Invite
                      </button>
                      <button className="px-4 py-2 bg-white text-emerald-400 rounded-xl text-sm font-bold border border-emerald-100 hover:bg-red-50 hover:text-red-500 transition-all">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Current Friends ({friendsList.length})</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {friendsList.map(friend => (
                <div key={friend.id} className="bg-white p-5 rounded-3xl border border-emerald-50 flex items-center gap-4 group hover:shadow-lg transition-all">
                  <img src={friend.avatar} alt="" className="w-12 h-12 rounded-full border border-emerald-100 bg-emerald-50 p-0.5" />
                  <div className="flex-1 overflow-hidden">
                    <h4 className="font-bold text-emerald-900 text-sm truncate">{friend.name}</h4>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest truncate">{friend.tag}</p>
                  </div>
                  <button onClick={() => onNavigate('direct-notes')} className="text-xl opacity-0 group-hover:opacity-100 transition-opacity">✉️</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'invite' && (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
          <div className="bg-blue-900 text-white p-10 rounded-[3rem] relative overflow-hidden shadow-xl">
             <h3 className="text-3xl font-bold font-serif italic mb-2">Grow the Network</h3>
             <p className="text-blue-300 font-medium">Find new species experts and invite others to the habitat.</p>
             <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-emerald-100 shadow-sm space-y-6">
            <h4 className="text-xl font-bold text-emerald-900">Featured Nerds</h4>
            <div className="space-y-4">
              {[
                { name: 'Dr. Flora Bloom', tag: 'Botanist', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Flora' },
                { name: 'Sky High', tag: 'Ornithologist', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sky' },
                { name: 'Muddy Boots', tag: 'Trail Guide', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mud' }
              ].map((nerd, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-4">
                    <img src={nerd.avatar} alt="" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                    <div>
                      <h4 className="font-bold text-emerald-900 text-sm">{nerd.name}</h4>
                      <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">{nerd.tag}</p>
                    </div>
                  </div>
                  <button onClick={() => alert(`Now following ${nerd.name} locally!`)} className="px-6 py-2 bg-white text-emerald-900 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 hover:bg-emerald-900 hover:text-white transition-all shadow-sm">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border-4 border-dashed border-emerald-100 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-4xl mx-auto">💌</div>
            <h4 className="text-2xl font-bold text-emerald-900">Share your referral link</h4>
            <p className="text-emerald-700 max-w-sm mx-auto">When friends join using your habitat link, you both earn the "Seed Sower" community badge!</p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <input readOnly value="naturenerds.net/h/new-nerd" className="flex-1 bg-emerald-50/50 rounded-xl px-4 py-3 text-xs font-mono text-emerald-800 border border-emerald-100" />
              <button onClick={() => { navigator.clipboard.writeText("naturenerds.net/h/new-nerd"); alert("Copied!"); }} className="px-6 bg-emerald-900 text-white rounded-xl text-xs font-bold font-black uppercase tracking-widest">Copy</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WildFeed;
