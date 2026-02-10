
import React, { useState, useEffect, useCallback } from 'react';
import { PageType, User, Sighting, FieldNote, Book, Conversation, DB_NAME, STORE_NAME } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ActiveNerdsSidebar from './components/ActiveNerdsSidebar';
import Home from './pages/Home';
import WildFeed from './pages/WildFeed';
import NerdCircles from './pages/NerdCircles';
import SpeciesLibrary from './pages/SpeciesLibrary';
import FindTrails from './pages/FindTrails';
import TurningPages from './pages/TurningPages';
import FieldNotes from './pages/FieldNotes';
import FieldTrips from './pages/FieldTrips';
import GetInvolved from './pages/GetInvolved';
import Habitat from './pages/Habitat';
import About from './pages/About';
import DirectNotes from './pages/DirectNotes';
import Notifications from './components/Notifications';
import JoinModal from './components/JoinModal';
import Footer from './components/Footer';

// --- IndexedDB Logic ---
const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const dbGet = async (key: string): Promise<any> => {
  const db = await initDB();
  return new Promise((resolve) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
};

const dbSet = async (key: string, value: any): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(value, key);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

const STORAGE_KEYS = {
  USER: 'nnn_currentUser_v3',
  JOINED: 'nnn_isJoined_v3',
  SIGHTINGS: 'nnn_sightings_v3',
  FIELD_NOTES: 'nnn_fieldNotes_v3',
  BOOKS: 'nnn_books_v3',
  CONVERSATIONS: 'nnn_conversations_v3',
  ONBOARDED: 'nnn_hasOnboarded_v3'
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showStorageManager, setShowStorageManager] = useState(false);
  const [dbReady, setDbReady] = useState(false);
  const [estimatedSpace, setEstimatedSpace] = useState<string>('Unlimited');

  // --- Live Census State (Simulated Real-time) ---
  const [liveCensus, setLiveCensus] = useState({
    total: 142,
    spotting: 42,
    circles: 12,
    hiking: 8
  });

  // --- Census Fluctuator ---
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCensus(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const subChange = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        
        return {
          total: Math.max(120, prev.total + change),
          spotting: Math.max(20, prev.spotting + subChange),
          circles: Math.max(5, prev.circles + (Math.random() > 0.9 ? change : 0)),
          hiking: Math.max(2, prev.hiking + (Math.random() > 0.8 ? subChange : 0))
        };
      });
    }, 5000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  // --- Persistent States ---
  const [isJoined, setIsJoined] = useState<boolean>(false);
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'user-' + Date.now(),
    name: 'New Nerd',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=new-nerd',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200',
    isOnline: true,
    habitatSummary: 'Welcome! Click edit to describe your nature habitat...',
    speciesOfInterest: []
  });
  const [allSightings, setAllSightings] = useState<Sighting[]>([]);
  const [allFieldNotes, setAllFieldNotes] = useState<FieldNote[]>([]);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [allConversations, setAllConversations] = useState<Conversation[]>([]);

  // --- Initial Load from IndexedDB ---
  useEffect(() => {
    const loadData = async () => {
      const savedUser = await dbGet(STORAGE_KEYS.USER);
      const savedJoined = await dbGet(STORAGE_KEYS.JOINED);
      const savedSightings = await dbGet(STORAGE_KEYS.SIGHTINGS);
      const savedFieldNotes = await dbGet(STORAGE_KEYS.FIELD_NOTES);
      const savedBooks = await dbGet(STORAGE_KEYS.BOOKS);
      const savedConversations = await dbGet(STORAGE_KEYS.CONVERSATIONS);
      const savedOnboarded = await dbGet(STORAGE_KEYS.ONBOARDED);

      if (savedUser) setCurrentUser(savedUser);
      if (savedJoined !== null) setIsJoined(savedJoined);
      if (savedSightings) setAllSightings(savedSightings);
      if (savedFieldNotes) setAllFieldNotes(savedFieldNotes);
      if (savedBooks) setAllBooks(savedBooks);
      if (savedOnboarded !== null) setHasOnboarded(savedOnboarded);
      
      // Default conversations if none exist
      if (savedConversations && savedConversations.length > 0) {
        setAllConversations(savedConversations);
      } else {
        setAllConversations([
          {
            id: 'c1',
            participant: {
              id: 'u-fern',
              name: 'Fern Green',
              avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fern',
              isOnline: true,
              habitatSummary: '',
              coverImage: ''
            },
            lastMessage: 'Welcome to the network!',
            unreadCount: 0,
            messages: [
              { id: 'm-init', senderId: 'u-fern', text: 'Welcome to the network! Feel free to share your sightings.', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
            ]
          }
        ]);
      }
      
      setDbReady(true);
    };
    loadData();
  }, []);

  // Sync back to DB whenever states change
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.USER, currentUser); }, [currentUser, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.JOINED, isJoined); }, [isJoined, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.SIGHTINGS, allSightings); }, [allSightings, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.FIELD_NOTES, allFieldNotes); }, [allFieldNotes, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.BOOKS, allBooks); }, [allBooks, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.CONVERSATIONS, allConversations); }, [allConversations, dbReady]);
  useEffect(() => { if (dbReady) dbSet(STORAGE_KEYS.ONBOARDED, hasOnboarded); }, [hasOnboarded, dbReady]);

  useEffect(() => {
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(estimate => {
        const used = (estimate.usage || 0) / (1024 * 1024);
        const quota = (estimate.quota || 0) / (1024 * 1024);
        setEstimatedSpace(`${Math.round(used)}MB of ${Math.round(quota / 1024)}GB used`);
      });
    }
  }, [allSightings, allConversations]);

  const [friends, setFriends] = useState([
    { id: 'u-fern', name: 'Fern Green', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fern', tag: 'Expert Birder', mutuals: 12 },
    { id: 'u-oakley', name: 'Oakley Ridge', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oakley', tag: 'Trail Scout', mutuals: 5 },
  ]);

  const [pendingRequests, setPendingRequests] = useState([
    { id: 'req-1', name: 'Willow Bark', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Willow', tag: 'Arborist', mutuals: 3 },
    { id: 'req-2', name: 'Flint Stone', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Flint', tag: 'Geology Nerd', mutuals: 8 },
  ]);

  const handleAcceptRequest = (requestId: string) => {
    const request = pendingRequests.find(r => r.id === requestId);
    if (request) {
      setFriends(prev => [...prev, { ...request, id: 'u-' + Date.now() }]);
      setPendingRequests(prev => prev.filter(r => r.id !== requestId));
    }
  };

  const navigate = (page: PageType) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const handleJoinNetwork = () => {
    setIsJoined(true);
    navigate('habitat');
  };

  if (!dbReady) return (
    <div className="min-h-screen bg-emerald-950 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-emerald-500 border-t-white rounded-full animate-spin mx-auto"></div>
        <p className="text-emerald-100 font-bold uppercase tracking-widest text-[10px]">Opening the Sanctuary...</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FDFBF7] selection:bg-emerald-100 selection:text-emerald-900">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={navigate} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        storageInfo={estimatedSpace}
        onOpenVault={() => setShowStorageManager(true)}
        liveBreakdown={liveCensus}
      />

      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <Header 
          user={currentUser} 
          onNavigate={navigate} 
          toggleNotifications={() => setShowNotifications(!showNotifications)}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onJoinClick={() => setShowJoinModal(true)}
          isJoined={isJoined}
          onlineCount={liveCensus.total}
        />
        
        <div className="flex flex-1 flex-col lg:flex-row">
          <div className="flex-1 flex flex-col">
            <main className={`flex-1 p-4 md:p-8 ${['home', 'wild-feed', 'nerd-circles'].includes(currentPage) ? 'lg:max-w-5xl' : 'max-w-7xl'} mx-auto w-full transition-all`}>
              {currentPage === 'home' && <Home onNavigate={navigate} />}
              {currentPage === 'wild-feed' && (
                <WildFeed 
                  currentUser={currentUser} 
                  isJoined={isJoined} 
                  onJoinClick={() => setShowJoinModal(true)}
                  sightings={allSightings}
                  onAddSighting={(s) => setAllSightings(p => [s, ...p])}
                  onUpdateSighting={(s) => setAllSightings(p => p.map(os => os.id === s.id ? s : os))}
                  onDeleteSighting={(id) => setAllSightings(p => p.filter(s => s.id !== id))}
                  friendsList={friends}
                  pendingRequests={pendingRequests}
                  onAcceptRequest={handleAcceptRequest}
                  onNavigate={navigate}
                />
              )}
              {currentPage === 'nerd-circles' && <NerdCircles onNavigate={navigate} isJoined={isJoined} onJoinClick={() => setShowJoinModal(true)} />}
              {currentPage === 'species-library' && <SpeciesLibrary />}
              {currentPage === 'find-trails' && <FindTrails />}
              {currentPage === 'get-involved' && <GetInvolved />}
              {currentPage === 'about' && <About onNavigate={navigate} />}
              {currentPage === 'turning-pages' && (
                <TurningPages books={allBooks} onAddBook={(b) => setAllBooks(p => [b, ...p])} currentUser={currentUser} isJoined={isJoined} onJoinClick={() => setShowJoinModal(true)} />
              )}
              {currentPage === 'field-notes' && (
                <FieldNotes notes={allFieldNotes} currentUser={currentUser} isJoined={isJoined} onJoinClick={() => setShowJoinModal(true)} onAddNote={(n) => setAllFieldNotes(p => [n, ...p])} />
              )}
              {currentPage === 'field-trips' && <FieldTrips />}
              {currentPage === 'habitat' && (
                <Habitat user={currentUser} isNewUser={!hasOnboarded} onSave={(u) => { setCurrentUser(u); setHasOnboarded(true); }} onNavigate={navigate} />
              )}
              {currentPage === 'direct-notes' && (
                <DirectNotes 
                  currentUser={currentUser} 
                  conversations={allConversations} 
                  onUpdateConversations={(convs) => setAllConversations([...convs])}
                />
              )}
            </main>
            <Footer />
          </div>

          {['home', 'wild-feed', 'nerd-circles'].includes(currentPage) && (
            <ActiveNerdsSidebar onStartChat={() => navigate('direct-notes')} onSendRequest={(n) => console.log(n)} friendsIds={friends.map(f => f.id)} />
          )}
        </div>
      </div>

      {showNotifications && <Notifications onClose={() => setShowNotifications(false)} />}
      {showJoinModal && <JoinModal onClose={() => setShowJoinModal(false)} onJoin={handleJoinNetwork} />}
      
      {showStorageManager && (
        <div className="fixed inset-0 z-[100] bg-emerald-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 border border-emerald-100">
            <div className="p-10 bg-emerald-900 text-white flex justify-between items-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,50 Q25,30 50,50 T100,50" stroke="white" fill="none" />
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold font-serif italic">The Wild Vault</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mt-2">Professional Capacity Management</p>
              </div>
              <button onClick={() => setShowStorageManager(false)} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center relative z-10 transition-all">✕</button>
            </div>
            <div className="p-10 space-y-8">
              <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-xs font-black uppercase text-emerald-900">Health Status</p>
                  <p className="text-[10px] font-bold text-emerald-600">{estimatedSpace}</p>
                </div>
                <div className="h-6 bg-white rounded-full p-1 border border-emerald-200">
                  <div className="h-full bg-emerald-500 rounded-full w-[2%] transition-all duration-1000"></div>
                </div>
                <p className="text-[11px] text-emerald-700 italic leading-relaxed text-center">
                  Your browser has allocated a massive "Sanctuary Vault" for this app. You can store thousands of sightings without worry.
                </p>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Vault Maintenance</h4>
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                     <p className="text-xl mb-1">🔗</p>
                     <p className="text-[10px] font-bold text-blue-900 uppercase">Use Links</p>
                     <p className="text-[8px] text-blue-600 mt-1 uppercase">Saves Space</p>
                   </div>
                   <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 text-center">
                     <p className="text-xl mb-1">📦</p>
                     <p className="text-[10px] font-bold text-orange-900 uppercase">Auto-Squeeze</p>
                     <p className="text-[8px] text-orange-600 mt-1 uppercase">Always On</p>
                   </div>
                </div>
              </div>

              <div className="pt-6 flex flex-col gap-3">
                <button 
                  onClick={() => { if(confirm("This will permanently delete your entire local habitat archive. Continue?")) { localStorage.clear(); indexedDB.deleteDatabase(DB_NAME); window.location.reload(); }}}
                  className="w-full py-5 bg-emerald-50 text-emerald-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-50 hover:text-red-600 transition-all border border-emerald-100"
                >
                  Clear Archive & Reset
                </button>
                <button 
                  onClick={() => setShowStorageManager(false)}
                  className="w-full py-5 bg-emerald-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-emerald-800 transition-all"
                >
                  Return to Habitat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isSidebarOpen && <div className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm z-40 lg:hidden animate-in fade-in" onClick={() => setIsSidebarOpen(false)} />}
    </div>
  );
};

export default App;
